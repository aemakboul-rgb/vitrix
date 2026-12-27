// Offline component test. No Next server, no requests to analytics or WhatsApp.
const es=require("esbuild"),fs=require("fs"),assert=require("node:assert/strict");
const pages=require("../../app/_height/pages.json");
const map=fs.readFileSync("public/sitemap.xml","utf8");
const pw=require(process.env.PW_MODULE);
(async()=>{
assert.equal(pages.length,22);
for(const k of ["h1","title","intro","slug"])assert.equal(new Set(pages.map(p=>p[k])).size,22);
const output=await es.build({stdin:{contents:`
import {createRoot} from 'react-dom/client';
import {HeightPage,meta} from './app/_height/view';
const root=createRoot(document.getElementById("root"));
window.renderPage=i=>{root.render(<HeightPage key={i} index={i}/>);return meta(i)};
`,resolveDir:process.cwd(),loader:"tsx"},jsx:"automatic",plugins:[{name:"isolated-next",setup(b){
 b.onResolve({filter:/^next\/(link|image)$/},a=>({path:a.path,namespace:"standin"}));
 b.onLoad({filter:/.*/,namespace:"standin"},a=>({resolveDir:process.cwd(),loader:"jsx",contents:a.path==="next/link"?"export default function Link({prefetch,...p}){return <a {...p}/>}":"export default function Image({priority,...p}){return <img {...p}/>}" }))
}}],bundle:true,write:false,outfile:"out.js",loader:{".css":"local-css"},define:{"process.env.NODE_ENV":'"production"'}});
const browser=await pw.chromium.launch({headless:true,channel:"msedge"});
try{
const tab=await browser.newPage();
tab.setDefaultTimeout(60000);
await tab.route("**/*",r=>r.request().resourceType()==="image"?r.fulfill({path:"public"+new URL(r.request().url()).pathname}):r.abort());
await tab.setContent('<!doctype html><html lang="fr"><head><base href="https://test.invalid/"><style>:root{--font-geist-sans:Arial}*{box-sizing:border-box}body{font:16px Arial;margin:0}button,input{font:inherit}</style></head><body><div id="root"></div></body></html>');
await tab.addStyleTag({content:fs.readFileSync("app/globals.css","utf8").replace(/@import[^;]+;/g,"")});
tab.on("pageerror",err=>console.error(err.message.slice(0,180))); await tab.evaluate(()=>{window.process={env:{}}}); for(const file of output.outputFiles)await (file.path.endsWith(".css")?tab.addStyleTag({content:file.text}):tab.addScriptTag({content:file.text}));
for(const [i,p] of pages.entries()){
 const meta=await tab.evaluate(i=>window.renderPage(i),i);
 await tab.waitForFunction(h=>document.querySelector("h1")?.textContent===h,p.h1);
 assert.equal(meta.alternates.canonical,"https://www.vitres.online/"+p.slug);
 assert.equal(meta.robots.index,!p.draft);
 assert.equal(map.includes("<loc>"+meta.alternates.canonical+"</loc>"),!p.draft);
 assert.doesNotMatch(await tab.locator("main").textContent(),/Ã|â€|Â²|Â©|�/);
 assert.equal(await tab.locator("h1").count(),1);
 if(!i)assert.equal(await tab.locator("#etude-as05").count(),1);
 if([0,1,3,5,8].includes(i))assert.ok((await tab.locator("#etude-as05").innerText()).replace(/\s/g,"").includes("6192DH"));
 assert.equal(await tab.locator("#questions details").count()>1,true);
 assert.equal(await tab.locator("form").count(),1);
 assert.equal(await tab.locator("fieldset select").count(),1);
 await tab.evaluate(()=>Promise.all([...document.images].map(img=>{img.loading="eager";return img.decode()})));
 const graph=JSON.parse(await tab.locator('script[type="application/ld+json"]').textContent())["@graph"];
 assert.equal(graph[0].url,meta.alternates.canonical);assert.equal(graph[1].itemListElement.at(-1).item,graph[0].url);
 for(const href of await tab.locator("a").evaluateAll(a=>a.map(x=>x.getAttribute("href")))){
 if(href.startsWith("/hauteur/"))assert.ok(fs.existsSync("public"+href));else if(href.startsWith("/"))assert.ok(map.includes("https://www.vitres.online"+href.split("#")[0]+"</loc>"),href);
 if(href.startsWith("#"))assert.equal(await tab.locator(href).count(),1);
 }
 for(const width of [320,375,390,768,1024,1440]){
 await tab.setViewportSize({width,height:850});
 const bar=tab.locator(".mobile-sticky");
 assert.equal(await bar.isVisible(),width<=760);
 if(width<=760){
   assert.ok(await bar.evaluate(b=>getComputedStyle(b).position==="fixed" && b.getBoundingClientRect().bottom===innerHeight));
   assert.equal(await bar.locator("a").last().getAttribute("href"),"tel:+212705540864");
   assert.ok((await bar.locator("a").first().getAttribute("href")).startsWith("https://wa.me/212705540864?"));
 }
 assert.ok(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),p.slug+" "+width);
 if(!process.env.SKIP_SHOTS && [390,1440].includes(width))await tab.screenshot({animations:"disabled",path:"../V4/"+p.slug+"-"+width+".png",fullPage:true});
 }
}
assert.equal(await tab.locator("form > details input").count(),16);
await tab.locator("form button[type=submit]").click();
assert.equal(await tab.locator("form a[href^=https]").count(),0);
await tab.locator("input[required]").first().fill("Test prive");
await tab.locator("input[required]").nth(1).fill("Vitrage");
const method=tab.locator("fieldset select").first();
const values=tab.locator("fieldset input[type=text]");
for(const invalid of ["0","-2","900000000","abc"]){
 await values.first().fill(invalid);assert.equal(await values.first().getAttribute("aria-invalid"),"true");
}
await values.first().fill("144");
assert.match(await tab.locator("output").innerText(),/144 m²/);
await method.selectOption("1");
await values.first().fill("10");await values.nth(1).fill("20");
assert.match(await tab.locator("output").innerText(),/200 m²/);
await values.first().fill("12");await values.nth(1).fill("12");
assert.match(await tab.locator("output").innerText(),/144 m²/);
await method.selectOption("2");
for(const [k,v] of ["12","15","1","0.80"].entries())await values.nth(k).fill(v);
assert.ok((await tab.locator("output").innerText()).replace(/\s/g,"").endsWith((3600).toLocaleString("fr-FR").replace(/\s/g,"")+"DH"));
await values.last().fill("0,80");assert.match(await tab.locator("output").innerText(),/144 m²/);
await tab.getByText("+ Ajouter une façade").click();
await values.last().fill("6");
assert.match(await tab.locator("output").innerText(),/150 m²/);
await tab.setViewportSize({width:390,height:850});
await tab.locator("fieldset").screenshot({path:"../V4/Calcul.png"});
await tab.locator("#prix summary").click();
await tab.locator("#prix").screenshot({path:"../V4/Tarifs.png"});
await tab.locator("#questions summary").first().press("Enter");
await tab.locator("#questions").screenshot({path:"../V4/FAQ.png"});
await tab.locator("form button[type=submit]").click();
const link=await tab.locator("form a[href^=https]").getAttribute("href");
assert.ok(new URL(link).searchParams.get("text").includes("Test prive"));
assert.ok(new URL(link).searchParams.get("text").includes("150 m²"));assert.ok(link.startsWith("https://wa.me/212705540864?"));
await tab.evaluate(()=>{document.addEventListener("click",e=>e.preventDefault(),true);document.querySelector("form a[href^=https]").click();document.querySelector("header a[href^=tel]").click()});
const events=await tab.evaluate(()=>window.dataLayer);
assert.ok(!JSON.stringify(events).includes("Test prive"));
for(const key of ["quote_form_start","quote_draft_prepared","phone_click","whatsapp_click"])assert.equal(events.filter(x=>x.event===key).length,1,key);
assert.equal(events.filter(x=>x.event==="calculator_start").length,1);
await tab.locator("form").screenshot({path:"../V4/Formulaire.png"});
await tab.getByText("Réinitialiser").click();
assert.equal(await values.count(),1);assert.equal(await values.first().inputValue(),"");
console.log("OK 22 pages x 6 widths, metadata, schema, links, form, tracking")
}finally{await browser.close()}
})().catch(e=>{console.error(e.message.slice(0,500),e.stack.split("\n").slice(-3));process.exitCode=1})
