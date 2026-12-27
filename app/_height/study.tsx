import Image from "next/image";
import {commercial,measure,example,format} from "./area";
import s from "./style.module.css";
export function Equipment({glass}:{glass:boolean}){
 return <figure className={s.equipment}>
 <Image src={"/hauteur/"+(glass?"nacelle":"camion")+".webp"} alt={glass?"Panier d’une nacelle devant les vitrages supérieurs d’un bâtiment":"Camion nacelle déployé au pied d’une façade commerciale"} width={960} height={1280} sizes="(max-width:719px) 92vw, 430px" priority/>
 <figcaption>Intervention par camion nacelle selon la configuration du bâtiment et les conditions d’accès. Photo d’illustration autorisée, sans référence client.</figcaption></figure>
}
const services=[
 ["Vitres en hauteur","Faces accessibles et nombre d’ouvrants"],
 ["Façades vitrées","Trame, profils et retraits"],
 ["Bardages","Revêtement, relief et compatibilité"],
 ["Façades industrielles","Quais, arrêt d’activité et protections"],
 ["Enseignes","Saillie, faces et accès au passage"],
 ["Entretien périodique","Zones par passage et calendrier"],
 ["Après travaux","Résidus et essais préalables"]
];
export function Rates({topic,expanded}:{topic:number,expanded:boolean}){
 const first=[4,1,3][topic];
 return <><p className={s.rate}>Nettoyage en hauteur à partir de <strong>{commercial.base} DH/m²</strong>, selon la surface, la hauteur, le support, l’accessibilité et les moyens nécessaires.</p>
 <p>Cette base est réservée aux prestations éligibles. Elle ne garantit pas le prix d’un chantier particulier.</p>
 <div className={s.samples}>{[50,100,200,500].map(m=><div key={m}>{m} m² × {commercial.base} DH<b>{format(m*commercial.base)} DH</b></div>)}</div><p>Simulations théoriques sans engagement. Le devis tient compte de l’accès et du temps de mobilisation.</p><details open={expanded}><summary>Comparer les sept prestations</summary><div className={s.table}><table><caption>Critères à préciser pour obtenir un prix adapté</caption><thead><tr><th scope="col">Prestation</th><th scope="col">Critères</th><th scope="col">Éligibilité à la base indicative</th><th scope="col">Chiffrage</th></tr></thead><tbody>
 {[services[first],...services.filter((_,i)=>i!==first)].map(([name,factor])=><tr key={name}><th scope="row">{name}</th><td>{factor}</td><td>{["Accès validé et entretien courant","Modules et profils identifiés","Essai compatible avec la finition","Circulation et protections étudiées","Support et accès vérifiés","Périmètre par passage défini","Résidus identifiés après examen"][services.findIndex(row=>row[0]===name)]} à confirmer</td><td>Sur devis après étude</td></tr>)}
 </tbody></table></div></details></>
}
export function Study({expanded}:{expanded:boolean}){
 const surface=measure(example)!;
 return <section id="etude-as05">
 <strong>ÉTUDE DE DEVIS · AÏN SEBAÂ, CASABLANCA</strong>
 <h2>Comment chiffrer 180 vitrages extérieurs ?</h2>
 <p>Après visite technique, VITRIX a établi le devis DV-261222-AS05 le 22 décembre 2026 pour retirer la poussière sur la face extérieure du vitrage principal. Cet exemple ne vaut ni acceptation ni preuve de réalisation.</p>
 <div className={s.figures}>
 <figure><Image src="/hauteur/facade.webp" alt="Façade étudiée à Aïn Sebaâ avec bandeaux encadrant le vitrage bleu" width={900} height={1200} sizes="(max-width:719px) 88vw, 310px" /><figcaption>Bâtiment étudié lors de la visite.</figcaption></figure>
 <figure><a href="/hauteur/annexe.webp" target="_blank" rel="noreferrer"><Image src="/hauteur/annexe.webp" alt="Plan du devis, 12 colonnes et 15 rangées, deux bandeaux et une bande latérale en jaune" width={1900} height={1219} sizes="(max-width:719px) 88vw, 700px" /></a><figcaption><a href="/hauteur/annexe.webp" target="_blank" rel="noreferrer">Agrandir le schéma</a>. Les trois zones jaunes étaient offertes uniquement dans cette proposition.</figcaption></figure>
 </div>
 <div className={s.numbers}><span>12 × 15 vitres <b>{surface} m²</b></span><span>Prix proposé <b>43 DH/m²</b></span><span>Total du devis <b>{format(surface*43)} DH</b></span></div>
 <details open={expanded}><summary>Vérifier le calcul et les conditions de ce devis</summary>
 <p>Chaque vitre mesure environ 1 m × 0,80 m. Les 180 panneaux représentent 144 m². Le prix unitaire proposé inclut main-d’œuvre, produits, déplacement, matériel et moyens d’accès.</p>
 <div className={s.table}><table><caption>Périmètre de la proposition du 22 décembre</caption><tbody>
 {["Vitrage principal extérieur","Bandeau supérieur Alucobond","Bandeau inférieur Alucobond","Bande vitrée verticale à droite"].map((x,i)=><tr key={x}><th scope="row">{x}</th><td>{i?"Offert dans ce devis":"144 m² × 43 DH = 6 192 DH"}</td></tr>)}
 </tbody></table></div>
 <p>Durée estimée de 1 à 2 jours. Après accord, coordination des accès selon la météo, balisage et lavage extérieur, puis contrôle avec le représentant du client et retouches sur les zones prévues.</p>
 <p>Faces intérieures, autres parties et réparations exclues. Aucun acompte et règlement à réception uniquement pour cette offre, valable jusqu’au 6 janvier 2027.</p></details>
 <a href="/hauteur/devis-as05.pdf" target="_blank" rel="noreferrer">Consulter le devis anonymisé (PDF)</a> · <a href="#demande">Demander une étude similaire</a>
 </section>
}
