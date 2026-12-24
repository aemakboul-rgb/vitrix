"use client";
import {useEffect,useRef,useState} from "react";
import s from "./style.module.css";

function track(event:string,placement:string){
  const w=window as Window & {dataLayer?:unknown[]};
  (w.dataLayer??=[]).push({event,placement,service:"nettoyage-hauteur",landing_page:location.pathname});
}

const groups=[
 ["Votre site","Ville et quartier","Type de bâtiment","Prestation souhaitée","Surface et matériau","Surface approximative (m²)","Hauteur approximative (m)","Nombre d’étages"],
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
   const event=link.href.startsWith("tel:")?"phone_click":link.href.startsWith("https://wa.me/")?"whatsapp_click":link.hash==="#devis"?"quote_request_click":link.hash==="#prix"?"pricing_click":"service_click";
   track(event,link.closest("section")?.id||"navigation");
  }
  document.addEventListener("click",click);
  return ()=>document.removeEventListener("click",click);
 },[]);
 return <form className={s.form} onInput={()=>{setMessage("");if(!started.current){track("quote_form_start","devis");started.current=true}}}
 onSubmit={e=>{
  e.preventDefault();
  const lines=["Bonjour VITRIX, je souhaite une étude pour ce projet.",title];
  new FormData(e.currentTarget).forEach((v,k)=>{if(String(v).trim())lines.push(k+" : "+String(v).trim())});
  setMessage(lines.join("\n"));track("quote_draft_prepared","devis");
 }}>
 <p>Seuls la localisation et le besoin sont obligatoires. Laissez vides les dimensions inconnues.</p>
 {groups.map(([legend,...fields],i)=><details key={legend} open={i===0 || undefined} onInvalidCapture={e=>{e.currentTarget.open=true}}>
 <summary>{legend}</summary><div>{fields.map((label,j)=>{
 const type=i===0&&j>=4?"number":label==="E-mail"?"email":label==="Téléphone"?"tel":label==="Date souhaitée"?"date":"text";
 const required=i===0&&(j===0||j===2);
 return <label key={label}>{label}{required?" *":""}<input name={label} type={type} min={type==="number"?0:undefined} step={label==="Nombre d’étages"?1:"any"} maxLength={100} required={required} pattern={required?".*\\S.*":undefined}/></label>
 })}</div></details>)}
 <button type="submit">Préparer ma demande</button>
 <div aria-live="polite">{message&&<><p style={{whiteSpace:"pre-line"}}>{message}</p><a className={s.cta} href={"https://wa.me/212705540864?text="+encodeURIComponent(message)} target="_blank" rel="noreferrer">Continuer sur WhatsApp</a></>}</div>
 <p>Rien n’est envoyé automatiquement. Ajoutez vos photos dans WhatsApp et confirmez l’envoi.</p>
 </form>
}
