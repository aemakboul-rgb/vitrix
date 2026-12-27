"use client";
import {useState} from "react";
import {commercial,format,measure,methods,type Zone} from "./area";
import s from "./style.module.css";

function empty(method=0):Zone{return {method,values:methods[method].slice(1).map(()=>"")}}
export function Estimate({reset}:{reset:()=>void}){
 const [zones,set]=useState<Zone[]>([empty()]);
 function change(next:Zone[]){set(next);reset()}
 const areas=zones.map(measure);
 const total=areas.reduce<number>((a,b)=>a+(b??0),0);
 const valid=areas.every(Boolean);
 const summary=valid?["Zones : "+zones.length,...zones.map((z,i)=>methods[z.method][0]+" : "+z.values.join(" × ")+" = "+format(areas[i]!)+" m²"),"Surface totale : "+format(total)+" m²","Base indicative à "+commercial.base+" DH/m² : "+format(total*commercial.base)+" DH, sous réserve d’éligibilité et d’étude."].join("\n"):"";
 return <fieldset className={s.estimate}>
 <legend>Calculer la surface et la base indicative</legend>
 <p>Facultatif. Ajoutez une zone par façade ou par partie distincte. Mesurez uniquement les surfaces à inclure, sans double comptage.</p>
 {zones.map((z,i)=><div key={i} className={s.zone}>
 <label>Zone {i+1} · Méthode<select value={z.method} onChange={e=>change(zones.map((x,j)=>i===j?empty(Number(e.target.value)):x))}>{methods.map(([m],k)=><option key={m} value={k}>{m}</option>)}</select></label>
 {methods[z.method].slice(1).map((label,k)=><label key={label}>{label}<input type="number" inputMode={z.method===2&&k<2?"numeric":"decimal"} min={z.method===2&&k<2?1:0.0001} step={z.method===2&&k<2?1:"any"} required={zones.length>1||z.values.some(Boolean)} value={z.values[k]} onChange={e=>change(zones.map((x,j)=>i===j?{...x,values:x.values.map((v,n)=>k===n?e.target.value:v)}:x))}/></label>)}
 {areas[i]&&<strong>{z.values.join(" × ")} = {format(areas[i]!)} m²</strong>}
 {z.method===2&&areas[i]&&<div aria-hidden className={s.glass} style={{backgroundSize:100/Number(z.values[0])+"% "+100/Number(z.values[1])+"%"}}/>}
 {zones.length>1&&<button type="button" onClick={()=>change(zones.filter((_,n)=>n!==i))}>Retirer la zone {i+1}</button>}
 </div>)}
 <button type="button" onClick={()=>change([...zones,empty()])}>+ Ajouter une façade</button>
 <output aria-live="polite">{valid?format(total)+" m² × "+commercial.base+" DH/m² = "+format(total*commercial.base)+" DH": "Renseignez les dimensions ou laissez la zone vide pour une étude sans calcul."}</output>
 <p>Base indicative pour les prestations éligibles. La hauteur, le support, les accès, l’état et le matériel restent à étudier. Seul le devis précise le montant définitif.</p>
 <input type="hidden" name="Estimation" value={summary}/>
 </fieldset>
}
