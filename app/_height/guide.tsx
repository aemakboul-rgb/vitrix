import {pages} from "./content";
import prices from "./prices.json";
import Link from "next/link";
import s from "./style.module.css";

export function Guide({index}:{index:number}){
 const p=pages[index];
 const destinations=pages.filter((x,i)=>!x.draft&&i!==index&&(i===0||index===0||x.topic===p.topic||index===8||index===3||index===11));
 return <>
 <section id="perimetre"><h2>Ce que le devis doit distinguer</h2>
 <div className={s.grid}>{[
 [["Vitrages","Baies fixes, murs-rideaux et profils à décrire par face."],["Bardages","Séparer l’Alucobond des tôles peintes et préciser les finitions."],["Enseignes","Isoler les supports en saillie et les contraintes de circulation."]],
 [["Vitrage","Préciser les faces à laver et les films à préserver avant tout essai."],["Encadrements","Détailler les montants, les joints et les habillages composites."],["Après travaux","Faire inventorier les colles et projections avant de valider le périmètre."]],
 [["Enveloppe","Indiquer le relief et les finitions du bardage métallique."],["Éléments sensibles","Repérer les grilles, les vitrages et les enseignes à protéger."],["Exploitation","Faire préciser les fenêtres d’arrêt et la gestion des eaux de lavage."]]
 ][p.topic].map(([name,text])=><article key={name}><h3>{name}</h3>{text}</article>)}</div>

 </section>
 {index===8&&<section id="comparatif"><h2>Comparer les postes du devis</h2><div className={s.table}><table><caption>Grille de consultation pour un bâtiment professionnel</caption><thead><tr>{["Poste","Périmètre","Variable","Montant"].map(x=><th scope="col" key={x}>{x}</th>)}</tr></thead>
 <tbody>{prices.map(x=><tr key={x.item}><th scope="row">{x.item}</th><td>{x.scope}</td><td>{x.factor}</td><td>{x.approved&&x.amount!==null?x.amount:"Sur devis"}</td></tr>)}</tbody></table></div>
 <h3>Exemple de consultation sans montant</h3><p>Pour un bâtiment avec une façade sur rue et une cour, demandez une option pour la rue seule et une seconde pour les deux faces. Vérifiez si le déplacement du camion entre les deux zones impose une nouvelle mobilisation et si les frais sont déjà comptés.</p></section>}
 <nav aria-label="Prestations et secteurs liés">{destinations.map(x=><Link href={"/"+x.slug} key={x.slug}>{x.title}</Link>)}</nav>
 </>
}
