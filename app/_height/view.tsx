import {Equipment, Rates, Study} from "./study";
import {commercial} from "./area";
import {Guide} from "./guide";
import Link from "next/link";
import Image from "next/image";
import {Building2, Layers, CalendarDays, MessageCircle, Phone} from "lucide-react";
import {pages,faq} from "./content";
import {Quote} from "./quote";
import s from "./style.module.css";
const origin="https://www.vitres.online";
export function meta(i:number){
 const p=pages[i],url=origin+"/"+p.slug,title=p.title+" | VITRIX";
 return {title:{absolute:title},description:p.intro,alternates:{canonical:url},robots:{index:!p.draft,follow:true},openGraph:{title,description:p.intro,url,locale:"fr_MA",type:"website" as const},twitter:{card:"summary" as const,title,description:p.intro}};
}
const links=[
 ["nettoyage-vitres-casablanca","Vitres à Casablanca"],["nettoyage-vitres-bureaux-casablanca","Bureaux et cloisons"],["nettoyage-vitrines-magasins-casablanca","Vitrines commerciales"],["nettoyage-enseignes-magasins-casablanca","Enseignes"],["nettoyage-facades-alucobond-casablanca","Façades Alucobond"],["nettoyage-fin-de-chantier","Après travaux"],["notre-entreprise","Notre entreprise"],["societe-de-nettoyage-bouskoura","Services à Bouskoura"],["societe-de-nettoyage-dar-bouazza","Services à Dar Bouazza"]
];
export function HeightPage({index}:{index:number}){
 const p=pages[index],url=origin+"/"+p.slug;
 const crumbs=[["Accueil",origin+"/"],...(index?[[pages[0].title,origin+"/"+pages[0].slug]]:[]),[p.title,url]];
 const graph={"@context":"https://schema.org","@graph":[
 {"@type":"Service",name:p.h1,url,description:p.intro,provider:{"@type":"Organization","@id":origin+"/#organization",name:"VITRIX",url:origin+"/",telephone:"+212705540864"}},
 {"@type":"BreadcrumbList",itemListElement:crumbs.map(([name,item],i)=>({"@type":"ListItem",position:i+1,name,item}))}]};
 const questions=[p.question,...(index===0?faq:([ [2,7,9,15],[0,6,11,12],[5,8,10,15] ][p.topic].map(i=>faq[i])))];
 return <main><div className={s.page}>
 {<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph)}}/>}
 <header><Link href="/"><Image src="/vitrix-logo-transparent.png" alt="VITRIX" width={148} height={27} priority/></Link><a href="tel:+212705540864">07 05 54 08 64</a></header>
 <nav aria-label="Fil d’Ariane">{crumbs.map(([label,href],i)=>i===crumbs.length-1?<span key={href} aria-current="page">{label}</span>:<Link key={href} href={href}>{label} ›</Link>)}</nav>
 <section id="presentation" className={s.hero}>
 <div><strong>VITRIX   /   Services aux professionnels</strong><h1>{p.h1}</h1><p>{p.intro}</p><p className={s.base}>Dès {commercial.base} DH/m² pour les prestations éligibles · sur étude</p>
 <a href="#devis" className={s.cta}>Demander une étude</a> <a href="#devis">Calculer ma surface</a></div>
 <Equipment glass={p.topic===1}/></section>
 <section id="etude"><h2>Préparer votre intervention</h2><div className={s.grid}>{p.sections.map(({heading,text},i)=>{const Icon=[Layers,Building2,CalendarDays][i];return <article key={heading}><Icon/><h3>{heading}</h3><p>{text}</p></article>})}</div></section>
 {index===0&&<section id="surfaces"><h2>Quel entretien pour votre bâtiment ?</h2><p id="vitres">Sur un mur-rideau ou des baies fixes, distinguez le lavage courant des vitrages et le retrait de projections après travaux. <Link href={"/"+pages[1].slug}>Étudier une façade vitrée</Link></p>
 <p id="bardage">Pour les panneaux composites, faites identifier la finition avant de choisir le traitement. <Link href="/nettoyage-facades-alucobond-casablanca">Entretien de l’Alucobond</Link></p>
 <p id="batiments">Pour les hangars et entrepôts, séparez le lavage du bardage du dépoussiérage des structures, à valider spécifiquement. <Link href={"/"+pages[2].slug}>Préparer un chantier industriel</Link></p></section>}
 <Guide index={index}/><section id="acces"><h2>Visite technique et sécurité</h2><p>Avant confirmation, une visite doit établir la faisabilité. Le choix du moyen d’accès dépend du sol, du recul, des obstacles, des réseaux électriques et de la météo. Si un camion nacelle est retenu, il est loué auprès d’un fournisseur externe.</p><p>Les qualifications, contrôles du matériel, assurances, autorisations, protections des passants et modalités de secours sont à vérifier avant intervention. Sans validation, le chantier reste en attente.</p></section>
 <section id="prix"><h2>Comment est établi le tarif ?</h2><Rates topic={p.topic}/><p>Demandez une proposition ponctuelle ou un contrat précisant les zones, la fréquence, les exclusions et le contrôle des finitions.</p><a href="#devis">Demander une visite technique →</a></section>
 <Study expanded={[0,1,3,5,8].includes(index)}/><section id="questions"><h2>Questions fréquentes</h2>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
 <section id="devis"><h2>Parlez-nous du bâtiment</h2><Quote title={p.title}/></section>
 <section id="services"><h2>Autres prestations et contacts VITRIX</h2><nav>{links.map(([slug,label])=><Link key={slug} href={"/"+slug} prefetch={false}>{label}</Link>)}</nav><a href="mailto:devis@vitres.online">devis@vitres.online</a></section>
 </div>
 <nav className="mobile-sticky" aria-label="Contact rapide">
   <a id="whatsapp_click_sticky" href={"https://wa.me/212705540864?text="+encodeURIComponent("Bonjour VITRIX, je souhaite un devis pour ce service. "+p.title)} target="_blank" rel="noreferrer">
     <MessageCircle size={20} aria-hidden="true"/> Devis WhatsApp
   </a>
   <a id="phone_click_sticky" href="tel:+212705540864"><Phone size={19} aria-hidden="true"/> Appeler</a>
 </nav>
 </main>
}
