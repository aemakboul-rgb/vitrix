import Image from "next/image";
import { Building2, ClipboardList, House, MapPin, MessageCircle } from "lucide-react";
import { amountTtc, plans, pricing } from "../prix-nettoyage-vitres-casablanca/options";
import { ArticleLayout, ArticleSteps, articleMetadata } from "../editorial/article-layout";
import styles from "../editorial/article.module.css";

const data = {
  path: "/conseils-nettoyage-casablanca",
  title: "Devis de nettoyage à Casablanca : conseils pratiques | VITRIX",
  headline: "Comment préparer et comparer un devis de nettoyage à Casablanca ?",
  description: "Découvrez comment préparer un devis de nettoyage à Casablanca : surfaces, accès, photos, prestations, fréquence et critères de prix.",
  image: {
    src: "/vitres-casablanca/baie-vitree-apres.webp",
    alt: "Baie vitrée d’angle donnant sur une piscine, après le lavage, vue depuis le salon",
    width: 845,
    height: 1450,
  },
  imageCaption: "Baie vitrée après le lavage, photographiée lors d’une intervention VITRIX.",
  dateModified: "2026-12-06",
};

const contents = [
  ["preparer", "Informations à préparer"],
  ["devis-vitres", "Préparer un devis pour les vitres"],
  ["fenetres-et-vitrines", "Fenêtres, baies vitrées et vitrines"],
  ["acces", "Accès et vitrages en hauteur"],
  ["prix", "Critères qui influencent le prix"],
  ["autres-prestations", "Panneaux solaires et ménage"],
  ["comparer", "Comparer plusieurs devis"],
  ["verifier-le-devis", "Questions avant de confirmer"],
  ["message-whatsapp", "Exemple de message WhatsApp"],
  ["faq", "Questions fréquentes"],
] as const;

const tariffs = "/prix-nettoyage-vitres-casablanca";
const takeaways = [
  "Envoyez la zone, les surfaces, les accès et des photos prises en sécurité.",
  "Comparez les devis sur les mêmes tâches, les mêmes faces et le même nombre de passages.",
  "Vérifiez le montant total et les éléments à confirmer avant de choisir un créneau.",
] as const;
const related = [
  { href: "/nettoyer-vitres-sans-traces", title: "Nettoyer les vitres sans traces", description: "Matériel, technique à la raclette et erreurs courantes.", category: "Guide pratique" },
  { href: "/nettoyage-vitres-casablanca", title: "Nettoyage professionnel des vitres", description: "Fenêtres, baies et vitrages accessibles de logements ou de locaux professionnels.", category: "Service" },
  { href: tariffs, title: "Tarifs et calculateur vitres", description: "Six forfaits TTC et une estimation selon vos conditions.", category: "Tarifs" },
] as const;

const message = "Bonjour VITRIX, je souhaite un devis pour [prestation] à [ville, quartier]. Il s’agit de [type de lieu, surfaces ou pièces]. Je souhaite [un passage ponctuel ou une fréquence]. L’accès se fait par [étage, côté intérieur ou extérieur, contraintes]. Je peux joindre des photos et je suis disponible [créneaux]. Pouvez-vous préciser les tâches comprises et me dire si une visite est nécessaire ?";

const faq = [
  ["Quelles informations envoyer pour obtenir un devis ?", "Indiquez la ville et le quartier, la prestation, les surfaces ou pièces concernées, les accès et le rythme souhaité. Ajoutez des photos d’ensemble si vous pouvez les prendre en sécurité."],
  ["Comment est calculé un devis de nettoyage de vitres ?", "Le devis tient compte du nombre et de la taille des vitrages, des faces à laver, de l’état du verre et de l’accès. Les rails, cadres et interventions sur plusieurs étages doivent être précisés dans le périmètre."],
  ["Peut-on demander un devis à partir de photos ?", "Des photos nettes et des dimensions approximatives permettent de commencer l’évaluation. Faites préciser si le montant est confirmé ou s’il dépend encore de l’accès et de l’état des surfaces."],
  ["Quelle différence entre nettoyage ponctuel et régulier ?", "Le ponctuel concerne un passage défini. Pour un entretien régulier, vérifiez la fréquence, les tâches prévues à chaque visite et si le montant indiqué couvre un passage ou une période."],
  ["Comment comparer deux devis de nettoyage ?", "Alignez d’abord les surfaces, les faces, les tâches et la fréquence. Comparez ensuite le montant pour ce même périmètre, les options, les exclusions et les conditions d’intervention."],
  ["Faut-il prévoir une visite avant l’intervention ?", "Une visite peut être nécessaire si les photos ne suffisent pas à apprécier les dimensions, l’état ou les accès. Demandez si elle est requise, à quelles conditions et quand le montant pourra être confirmé."],
] as const;

export const metadata = articleMetadata(data);

export default function Page() {
  return (
    <ArticleLayout data={data} contents={contents} takeaways={takeaways} related={related} wideCover
      intro="Un devis de nettoyage se compare plus facilement quand chaque entreprise reçoit les mêmes informations. Ce guide vous aide à décrire les surfaces, les accès et le résultat attendu, puis à vérifier ce qui est compris avant de réserver."
      cta={{ heading: "Envoyer votre demande à VITRIX", serviceHref: "#message-whatsapp", serviceLabel: "Relire le modèle de message", quoteHref: "https://wa.me/212705540864?text=" + encodeURIComponent(message), quoteLabel: "Demander un devis sur WhatsApp" }}>
      <section id="preparer">
        <h2>Les informations à préparer avant de demander un devis</h2>
        <ul>
          <li>Ville, quartier et type de lieu, par exemple un appartement, une villa ou un local professionnel.</li>
          <li>Surfaces ou pièces à traiter, tâches prioritaires et état visible.</li>
          <li>Dimensions approximatives, photos d’ensemble et détails des zones difficiles.</li>
          <li>Étage, accès, horaires possibles et passage ponctuel ou fréquence souhaitée.</li>
        </ul>
        <ArticleSteps steps={[
          ["Décrivez le lieu", "Indiquez le quartier et les surfaces ou pièces qui comptent le plus.", MapPin],
          ["Précisez le périmètre", "Notez les faces à laver, la fréquence et les conditions d’accès.", ClipboardList],
          ["Joignez les photos", "Prenez une vue d’ensemble et montrez les zones difficiles depuis un endroit sûr.", MessageCircle],
        ]} />
      </section>
      <section id="devis-vitres">
        <h2>Comment préparer un devis de nettoyage de vitres</h2>
        <p>Comptez les panneaux par pièce ou par étage, notez leurs dimensions approximatives et indiquez les faces intérieure et extérieure à nettoyer. Précisez si les rails et cadres doivent être inclus. Signalez les films de protection et les résidus visibles, comme le calcaire ou la colle.</p>
        <p>Les pages de <a href="/nettoyage-vitres-casablanca">nettoyage de vitres à Casablanca</a>, <a href="/nettoyage-vitres-bouskoura">à Bouskoura</a> et <a href="/nettoyage-vitres-dar-bouazza">à Dar Bouazza</a> détaillent les prestations selon votre zone.</p>
      </section>
      <section id="fenetres-et-vitrines">
        <h2>Fenêtres, baies vitrées et vitrines commerciales</h2>
        <p>Pour des fenêtres et baies, distinguez les panneaux fixes des ouvrants. Pour une <a href="/nettoyage-vitrines-magasins-casablanca">vitrine de magasin</a>, comptez aussi les portes vitrées et indiquez vos heures d’ouverture. Pour des <a href="/nettoyage-vitres-bureaux-casablanca">cloisons de bureaux</a>, précisez les salles, étages et règles d’accès. En <a href="/nettoyage-vitres-restaurants-cafes-casablanca">restaurant ou café</a>, signalez les pare-vent, le mobilier et les heures de service.</p>
        <figure className={styles.figure}>
          <Image src="/vitres-casablanca/materiel-nettoyage-vitres.webp" width={1280} height={801} alt="Raclette, mouilleur et microfibres disposés près d’un vitrage" sizes="(max-width: 790px) calc(100vw - 32px), 810px" loading="lazy" />
          <figcaption>Illustration du matériel de lavage des vitres.</figcaption>
        </figure>
        <p>Pour un logement, vérifiez aussi les conditions du <a href="/nettoyage-vitres-domicile-casablanca">nettoyage des vitres à domicile</a>, notamment pour les baies et les fenêtres en hauteur.</p>
        <p>Pour les surfaces accessibles entre deux passages, consultez le <a href="/nettoyer-vitres-sans-traces">guide pour nettoyer les vitres sans traces</a>.</p>
      </section>
      <section id="acces">
        <h2>Les contraintes d’accès et les vitrages en hauteur</h2>
        <p>Indiquez l’étage, les faces accessibles et l’espace disponible au pied du vitrage. Signalez les obstacles, les badges ou les restrictions de circulation. Pour une baie fixe en hauteur, prenez une photo depuis un endroit sûr et laissez l’entreprise évaluer l’accès.</p>
      </section>
      <section id="prix">
        <h2>Les critères qui influencent le prix</h2>
        <p>La quantité de travail, l’état des surfaces, l’accès et la fréquence influencent le prix. Une baie à laver sur deux faces avec des rails à nettoyer demande un périmètre différent d’un passage sur la face intérieure seule. Demandez comment les options et les tâches supplémentaires sont chiffrées. Pour les vitrages, vous pouvez aussi <a href="/prix-nettoyage-vitres-casablanca#forfaits">consulter les forfaits VITRIX</a> avant de comparer les périmètres.</p>
        <div className={styles.rates}>
          {plans.filter(plan => plan.id === "essentiel" || plan.id === "confort" || plan.id === "villa" || plan.id === "prestige").map(plan => {
            const Icon = plan.id === "villa" || plan.id === "prestige" ? House : Building2;
            return <article key={plan.id}><Icon size={22} aria-hidden="true" /><h3>{plan.name}</h3><p className={styles.ratePrice}>À partir de <strong>{amountTtc(pricing.base[plan.id])}</strong></p><p>{plan.description}</p></article>;
          })}
        </div>
        <aside className={styles.tip}><strong>Prix de départ pour l’entretien courant</strong><p>Les montants TTC concernent les faces accessibles, selon le périmètre convenu. L’état du verre et l’accès peuvent modifier le devis.</p><a className="button button-primary" href={tariffs + "#demande"}>Estimer le prix de mon nettoyage</a></aside>
      </section>
      <section id="autres-prestations">
        <h2>Les informations utiles pour les autres prestations</h2>
        <h3 id="panneaux-solaires">Panneaux solaires</h3>
        <p>Pour un <a href="/nettoyage-panneaux-solaires-casablanca">devis de nettoyage des panneaux solaires</a>, indiquez le nombre de modules, leur emplacement et les conditions d’accès. Prenez les photos depuis un endroit sûr.</p>
        <h3 id="menage">Ménage à domicile</h3>
        <p>Pour une <a href="/femme-de-menage-casablanca#demande">demande de ménage à domicile</a>, indiquez les pièces, les tâches prioritaires, la fréquence et les éventuelles consignes sur le matériel ou les produits.</p>
      </section>
      <section id="comparer">
        <h2>Comment comparer plusieurs devis de nettoyage</h2>
        <div className={styles.tableWrap}><table className={styles.table}>
          <thead><tr><th scope="col">Point à comparer</th><th scope="col">Ce qu’il faut vérifier</th></tr></thead>
          <tbody>
            <tr><td>Périmètre</td><td>Mêmes pièces, surfaces, faces et tâches. Demandez de préciser les options et exclusions.</td></tr>
            <tr><td>Fréquence</td><td>Prix par passage ou pour une période donnée. Comparez le même nombre d’interventions.</td></tr>
            <tr><td>Organisation</td><td>Créneaux, conditions d’accès, matériel et produits à prévoir.</td></tr>
            <tr><td>Montant et conditions</td><td>Total à payer, taxes applicables, durée de validité et points restant à confirmer.</td></tr>
          </tbody>
        </table></div>
      </section>
      <section id="verifier-le-devis">
        <h2>Les questions à poser avant de confirmer</h2>
        <ul>
          <li>Quelles tâches seront réalisées et lesquelles sont en option ?</li>
          <li>Qui apporte le matériel et qui prépare les accès ?</li>
          <li>Quel est le créneau prévu et comment reporter un passage si nécessaire ?</li>
          <li>Le montant est-il confirmé ou dépend-il encore d’une visite ou d’un accès à vérifier ?</li>
        </ul>
      </section>
      <section id="message-whatsapp">
        <h2>Exemple de message WhatsApp pour demander un devis</h2>
        <blockquote className={styles.tip}>{message}</blockquote>
      </section>
      <section id="faq" className={styles.faq}>
        <h2>Questions fréquentes</h2>
        {faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>
    </ArticleLayout>
  );
}
