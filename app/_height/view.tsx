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
 const groups=[[2,3,7,9,15,16],[0,6,11,12],[5,8,10,15],[6,9,14],[6,7,15],[1,2,10],[5,12,13],[2,6,7],[1,9,10,15],[5,7,14],[2,6,9],[8,13,15],[1,12,14],[6,8,15],[6,12,14],[2,6,9],[8,10,15],[2,6,7],[0,2,9],[7,11,14],[8,10,13],[7,12,15]];
 const questions=[p.question,...groups[index].map(i=>faq[i])];
 const related=[[0,1,4,6],[0,1,5],[4,3,5]][p.topic];
 const study=[0,1,3,5,8].includes(index);
 return <main><div className={s.page}>
 {<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph)}}/>}
 <header><Link href="/"><Image src="/vitrix-logo-transparent.png" alt="VITRIX" width={148} height={27} loading="eager"/></Link><a href="tel:+212705540864">07 05 54 08 64</a></header>
 <nav aria-label="Fil d’Ariane">{crumbs.map(([label,href],i)=>i===crumbs.length-1?<span key={href} aria-current="page">{label}</span>:<Link key={href} href={href}>{label} ›</Link>)}</nav>
 <section id="presentation" className={s.hero}>
 <div><strong className={s.label}>VITRIX · Entretien de bâtiments</strong><h1>{p.h1}</h1><p>{p.intro}</p><p className={s.base}>Dès {commercial.base} DH/m² pour les prestations éligibles · sur étude</p>
 <a href="#demande" className={s.cta}>Demander un devis</a> <a href="#devis">Calculer ma surface ↓</a>
 <div className={s.quick}><a href="#prix">Tarifs</a><a href="#acces">Visite technique</a><a href="#questions">Questions</a></div></div>
 <Equipment glass={p.topic===1}/></section>
 <section id="etude"><h2>{p.benefit}</h2><p>{p.advice}</p><div className={s.grid}>{p.sections.map(({heading,text},i)=>{const Icon=[Layers,Building2,CalendarDays][i];return <article key={heading}><Icon/><h3>{heading}</h3><p>{text}</p></article>})}</div></section>
 {index===0&&<section id="surfaces"><h2>Quel entretien pour votre bâtiment ?</h2><p id="vitres">Sur un mur-rideau ou des baies fixes, distinguez le lavage courant des vitrages et le retrait de projections après travaux. <Link href={"/"+pages[1].slug}>Étudier une façade vitrée</Link></p>
 <p id="bardage">Pour les panneaux composites, faites identifier la finition avant de choisir le traitement. <Link href="/nettoyage-facades-alucobond-casablanca">Entretien de l’Alucobond</Link></p>
 <p id="batiments">Pour les hangars et entrepôts, séparez le lavage du bardage du dépoussiérage des structures, à valider spécifiquement. <Link href={"/"+pages[2].slug}>Préparer un chantier industriel</Link></p></section>}
 <Guide index={index}/><section id="acces"><h2>Visite technique et sécurité</h2><p>Avant confirmation, une visite doit établir la faisabilité. Le choix du moyen d’accès dépend du sol, du recul, des obstacles, des réseaux électriques et de la météo. La portance du sol et la place nécessaire au déploiement conditionnent le recours à un camion nacelle.</p><p>Les qualifications, contrôles du matériel, assurances, autorisations, protections des passants et modalités de secours sont à vérifier avant intervention. Après validation, convenez des accès à protéger et des surfaces à contrôler avec votre représentant en fin d’intervention.</p></section>
 <section id="prix"><h2>Comment est établi le tarif ?</h2><Rates topic={p.topic} expanded={index===8}/><p>Demandez une proposition ponctuelle ou un contrat précisant les zones, la fréquence, les exclusions et le contrôle des finitions.</p><a href="#demande">Organiser une visite →</a></section>
 {study?<Study expanded={index===3||index===8}/>:<p><Link href="/nettoyage-en-hauteur-casablanca#etude-as05">Voir le détail d’un devis de façade vitrée à Aïn Sebaâ →</Link></p>}<section id="questions"><h2>Questions fréquentes</h2>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
 <section id="devis"><h2>Quelle surface souhaitez-vous nettoyer ?</h2><Quote title={p.title}/></section>
 <section id="services"><h2>Autres prestations et contacts VITRIX</h2><nav>{[...new Set([...related,6,...(index===11?[7]:[12,21].includes(index)?[8]:[])])].map(i=>links[i]).map(([slug,label])=><Link key={slug} href={"/"+slug} prefetch={false}>{label}</Link>)}</nav><a href="mailto:devis@vitres.online">devis@vitres.online</a></section>
 </div>
 <nav className="mobile-sticky" aria-label="Contact rapide">
   <a id="whatsapp_click_sticky" href={"https://wa.me/212705540864?text="+encodeURIComponent("Bonjour VITRIX, je souhaite un devis pour ce service. "+p.title)} target="_blank" rel="noreferrer">
     <MessageCircle size={20} aria-hidden="true"/> Devis WhatsApp
   </a>
   <a id="phone_click_sticky" href="tel:+212705540864"><Phone size={19} aria-hidden="true"/> Appeler</a>
 </nav>
 </main>
}
