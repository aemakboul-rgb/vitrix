"use client";
import {useEffect,useRef,useState} from "react";
import {Estimate} from "./estimate";
import s from "./style.module.css";

function track(event:string,placement:string){
  const w=window as Window & {dataLayer?:unknown[]};
  (w.dataLayer??=[]).push({event,placement,service:"nettoyage-hauteur",landing_page:location.pathname});
}

const groups=[
 ["Votre demande","Ville et quartier","Prestation souhaitée"],
 ["Bâtiment et dimensions","Type de bâtiment","Surface et matériau","Hauteur de travail approximative (m)","Nombre d’étages"],
 ["Organisation","Salissures","Accès extérieur","Stationnement","Fréquence","Date souhaitée","Informations complémentaires"],
 ["Coordonnées","Nom","Société","Téléphone","E-mail"]
];
export function Quote({title}:{title:string}){
 const started=useRef(false);
 const [message,setMessage]=useState("");
 useEffect(()=>{
  function click(e:MouseEvent){
   const link=e.target instanceof Element?e.target.closest<HTMLAnchorElement>("main a"):null;
   if(!link)return;
   const event=link.pathname.endsWith(".pdf")?"quote_example_click":link.href.startsWith("tel:")?"phone_click":link.href.startsWith("https://wa.me/")?"whatsapp_click":link.hash==="#demande"?"quote_request_click":link.hash==="#devis"?"calculator_click":link.hash==="#prix"?"pricing_click":link.protocol==="mailto:"?"email_click":"navigation_click";
   track(event,link.closest(".mobile-sticky")?"mobile-sticky":link.closest("section")?.id||"navigation");
  }
  document.addEventListener("click",click);
  return ()=>document.removeEventListener("click",click);
 },[]);
 return <form className={s.form} onInput={()=>{setMessage("");if(!started.current){track("quote_form_start","devis");started.current=true}}}
 onSubmit={e=>{
  e.preventDefault();
  const calc=e.currentTarget.querySelector("fieldset");
  if(calc?.querySelector('[aria-invalid="true"]')||(!new FormData(e.currentTarget).get("Estimation")&&calc?.querySelector("input[required]"))){
    calc?.querySelector<HTMLInputElement>("input")?.focus();return;
  }
  const lines=["Bonjour VITRIX, je souhaite une étude pour ce projet.",title];
  new FormData(e.currentTarget).forEach((v,k)=>{if(String(v).trim())lines.push(k+" : "+String(v).trim())});
  setMessage(lines.join("\n"));track("quote_draft_prepared","devis");
 }}>
 <Estimate start={()=>track("calculator_start","surface")} reset={()=>setMessage("")}/>
 <h2 id="demande">Recevoir une étude personnalisée</h2>
 <p>Seuls la localisation et le besoin sont obligatoires. Laissez vides les dimensions inconnues.</p>
 {groups.map(([legend,...fields],i)=><details key={legend} open={i===0 || undefined} onInvalidCapture={e=>{e.currentTarget.open=true}}>
 <summary>{legend}</summary><div>{fields.map((label,j)=>{
 const type=i===1&&j>=2?"number":label==="E-mail"?"email":label==="Téléphone"?"tel":label==="Date souhaitée"?"date":"text";
 const required=i===0;
 return <label key={label}>{label}{required?" *":""}<input name={label} type={type} min={type==="number"?(label==="Nombre d’étages"?0:0.01):undefined} step={label==="Nombre d’étages"?1:"any"} maxLength={100} required={required} pattern={type==="tel"?"(?=(?:[^0-9]*[0-9]){8})[+0-9 ]{8,20}":required?".*\\S.*":undefined}/></label>
 })}</div></details>)}
 <button type="submit">Préparer ma demande</button>
 <div aria-live="polite">{message&&<><p style={{whiteSpace:"pre-line"}}>{message}</p><a className={s.cta} href={"https://wa.me/212705540864?text="+encodeURIComponent(message)} target="_blank" rel="noreferrer">Continuer sur WhatsApp</a></>}</div>
 <p>Rien n’est envoyé automatiquement. Ajoutez vos photos dans WhatsApp et confirmez l’envoi.</p>
 </form>
}
