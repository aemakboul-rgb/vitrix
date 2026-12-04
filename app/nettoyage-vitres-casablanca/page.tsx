import type { Metadata } from "next";
import Image from "next/image";
import { CalendarCheck, Check, ClipboardList, ShieldCheck } from "lucide-react";
import { GlassQuoteForm } from "./quote-form";
import { ServiceImage, ServiceLayout, ServiceSection, phone, reviews, whatsapp } from "./service-layout";
import { visuals } from "./visuals";
import styles from "./service.module.css";

const url = "https://www.vitres.online/nettoyage-vitres-casablanca";
const title = "Nettoyage de vitres à Casablanca et environs | VITRIX";
const description = "VITRIX, service de nettoyage de vitres à Casablanca, Bouskoura et Dar Bouazza. Fenêtres, baies vitrées, bureaux et vitrines commerciales. Demandez votre devis.";
const heading = "Nettoyage de vitres professionnel à Casablanca";
const cities = ["Casablanca", "Bouskoura", "Dar Bouazza", "Tamaris", "Nouaceur", "Mohammédia", "Médiouna", "Tit Mellil", "Aïn Harrouda", "Daroua"];

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "fr_MA", siteName: "VITRIX", title, description, url, images: [{ url: visuals[0].src, alt: visuals[0].alt, width: 1587, height: 991 }] },
};

const features = [
  { title: "Fenêtres de maisons et appartements", text: "Précisez le nombre de fenêtres, les faces à laver et l’accès extérieur, notamment pour les châssis fixes.", photo: visuals[2] },
  { title: "Baies vitrées de villas", text: "Le devis tient compte des dimensions, des panneaux fixes ou coulissants et de l’accès depuis le jardin ou la terrasse.", photo: visuals[1], href: "/nettoyage-vitres-dar-bouazza", link: "Lavage de baies à Dar Bouazza" },
  { title: "Vitres et cloisons de bureaux", text: "Identifiez les portes vitrées, cloisons et fenêtres à traiter, puis indiquez les créneaux compatibles avec votre activité.", photo: visuals[3], href: "/nettoyage-vitres-bureaux-casablanca", link: "Nettoyage des vitres de bureaux" },
  { title: "Vitrines et locaux professionnels", text: "Indiquez la largeur de la devanture, les portes vitrées et les horaires d’ouverture du commerce ou du cabinet.", photo: visuals[4], href: "/nettoyage-vitrines-magasins-casablanca", link: "Entretien des vitrines de magasins" },
  { title: "Vitrages difficiles d’accès", text: "Une perche peut convenir selon la hauteur, le dégagement au sol et la configuration. L’accès est évalué avant de confirmer la prestation.", photo: visuals[5] },
  { title: "Entretien ponctuel ou régulier", text: "Un passage ponctuel répond à un besoin précis. Pour une vitrine ou des bureaux, convenez d’une fréquence selon l’exposition et l’usage.", href: "#demande", link: "Préciser la fréquence souhaitée" },
];

const faq = [
  ["Quel est le prix d’un nettoyage de vitres à Casablanca ?", "Le devis dépend du nombre de vitrages, de leurs dimensions, des faces à laver, de l’état du verre, de la hauteur, de l’accès et de la fréquence souhaitée."],
  ["Nettoyez-vous les vitres intérieures et extérieures ?", "Vous pouvez demander une face ou les deux. Nous confirmons les surfaces et l’accès lors de l’évaluation."],
  ["Intervenez-vous dans les villas et appartements ?", "Oui. Distinguez les fenêtres ouvrantes, les baies coulissantes et les vitrages fixes, et précisez l’étage."],
  ["Proposez-vous le nettoyage régulier des vitrines commerciales ?", "Oui. Indiquez la fréquence souhaitée, les horaires d’ouverture et les surfaces à entretenir."],
  ["Pouvez-vous nettoyer les vitrages difficiles d’accès ?", "Cela dépend de la hauteur et de l’espace disponible pour intervenir en sécurité. Envoyez une photo d’ensemble prise depuis un endroit sûr."],
  ["Le nettoyage des rails et encadrements est-il inclus ?", "Précisez les rails, rebords ou encadrements concernés. Le devis indique les éléments pris en compte."],
  ["Dans quelles villes intervenez-vous ?", "VITRIX intervient à Casablanca et dans les zones indiquées sur cette page, selon le quartier et l’accès."],
  ["Comment obtenir un devis de nettoyage de vitres ?", "Remplissez le formulaire avec votre ville, votre quartier et une description des surfaces. Vous pourrez ajouter vos photos dans WhatsApp."],
];

const related = [
  ["/nettoyage-panneaux-solaires-casablanca", "Nettoyage de panneaux solaires", "/services/nettoyage-panneaux-solaires.webp", "Brosse sur des modules photovoltaïques"],
  ["/nettoyage-facades-alucobond-casablanca", "Nettoyage de façades et Alucobond", "/services/nettoyage-facades-alucobond.webp", "Illustration du lavage d’une façade en panneaux composites"],
  ["/nettoyage-enseignes-magasins-casablanca", "Nettoyage de vitrines et enseignes", "/services/nettoyage-vitrines-enseignes-commerciales.webp", "Illustration du lavage d’une vitrine et de son enseigne"],
] as const;

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", "@id": url + "#service", url, name: heading, serviceType: "Nettoyage de vitres, vitrines et baies vitrées", description, provider: { "@id": "https://www.vitres.online/#organization" }, areaServed: cities.map(name => ({ "@type": "Place", name })) },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.vitres.online/" },
      { "@type": "ListItem", position: 2, name: "Nettoyage de vitres", item: url },
    ] },
  ],
};

function ServiceHero() {
  return (
    <section className={styles.hero} aria-labelledby="vitres-title">
      <div className={`shell ${styles.split}`}>
        <div>
          <nav className={styles.breadcrumb} aria-label="Fil d’Ariane"><a href="/">Accueil</a> / <span aria-current="page">Nettoyage de vitres</span></nav>
          <h1 id="vitres-title">{heading}</h1>
          <p>VITRIX assure le nettoyage professionnel de vos fenêtres, baies vitrées, vitrines commerciales et cloisons vitrées à Casablanca et ses environs. Nous intervenons auprès des particuliers et des professionnels pour des prestations ponctuelles ou régulières, adaptées à vos surfaces et à vos besoins.</p>
          <div className={styles.actions}>
            <a className="button button-primary" href="#demande">Demander un devis</a>
            <a className="button button-green" href={whatsapp} target="_blank" rel="noreferrer">Nous contacter sur WhatsApp</a>
          </div>
          <a className={styles.textLink} href={reviews} target="_blank" rel="noreferrer">Lire les avis clients sur Google</a>
        </div>
        <figure className={styles.figure}>
          <Image className={styles.heroImage} {...visuals[0]} width={1587} height={991} sizes="(max-width: 760px) 94vw, (max-width: 1200px) 48vw, 570px" loading="eager" fetchPriority="high" />
          <figcaption>Illustration du service de nettoyage de vitres</figcaption>
        </figure>
      </div>
    </section>
  );
}

function ServiceFeatures() {
  return (
    <ServiceSection id="prestations" title="Nos prestations de nettoyage de vitres">
      <div className={styles.grid}>
        {features.map(item => (
          <article key={item.title} className={styles.card}>
            {item.photo && <ServiceImage photo={item.photo} caption="Illustration de la prestation" />}
            <div className={styles.cardBody}>
              <h3>{item.title}</h3><p>{item.text}</p>
              {item.href && <a className={styles.textLink} href={item.href}>{item.link}</a>}
            </div>
          </article>
        ))}
      </div>
    </ServiceSection>
  );
}

export default function Page() {
  return (
    <ServiceLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ServiceHero />
      <ServiceFeatures />
      <ServiceSection id="methodes" title="Notre matériel et nos méthodes">
        <div className={styles.split}>
          <ServiceImage photo={visuals[6]} caption="Illustration du matériel de nettoyage de vitres" />
          <div>
            <p>Selon la surface et l’accès, le lavage intérieur ou extérieur peut associer mouilleur, raclette et microfibres. Une perche télescopique peut être utilisée pour certains vitrages hauts.</p>
            <p>Signalez les films, traitements ou dépôts particuliers. Le devis précise les faces concernées et, selon la prestation, le nettoyage des encadrements et des rails. Les finitions se concentrent sur les bords et les coulures.</p>
            <a className={styles.textLink} href="/nettoyer-vitres-sans-traces">Comment laver une vitre sans laisser de traces</a>
          </div>
        </div>
      </ServiceSection>
      <ServiceSection id="confiance" title="Pourquoi choisir VITRIX ?">
        <ul className={styles.highlights}>
          <li><ShieldCheck aria-hidden="true" /> Particuliers et professionnels</li>
          <li><Check aria-hidden="true" /> Matériel adapté aux vitrages</li>
          <li><CalendarCheck aria-hidden="true" /> Passages ponctuels ou réguliers</li>
          <li><ClipboardList aria-hidden="true" /> Devis selon les surfaces et l’accès</li>
        </ul>
      </ServiceSection>
      <ServiceSection id="realisations" title="Nos réalisations de nettoyage de vitres">
        <p>La même baie vitrée avant et après lavage, photographiée sous deux angles. La troisième photo montre le passage de la raclette en cours d’intervention.</p>
        <div className={`${styles.grid} ${styles.gallery}`}>
          <ServiceImage photo={visuals[7]} caption="Avant — traces visibles sur la baie d’angle" enlarge />
          <ServiceImage photo={visuals[8]} caption="Après — la baie d’angle vue depuis le salon" enlarge />
          <ServiceImage photo={visuals[9]} caption="Pendant — passage de la raclette sur la terrasse" enlarge />
        </div>
        <div className={styles.actions}>
          <a className="button button-secondary" href="https://www.instagram.com/vitrix.ma/reel/DcnJ9Eqslo5/" target="_blank" rel="noreferrer">Première vidéo sur Instagram</a>
          <a className="button button-secondary" href="https://www.instagram.com/vitrix.ma/reel/Ddr51OkMrsb/" target="_blank" rel="noreferrer">Deuxième vidéo sur Instagram</a>
        </div>
      </ServiceSection>
      <ServiceSection id="intervention" title="Comment se déroule une intervention ?">
        <ol className={styles.highlights}>
          <li>Décrivez votre besoin et joignez des photos si vous en avez.</li>
          <li>Nous évaluons les surfaces, les dimensions et les accès.</li>
          <li>Nous convenons du devis et du créneau avec vous.</li>
          <li>L’équipe réalise le nettoyage convenu.</li>
        </ol>
      </ServiceSection>
      <GlassQuoteForm cities={cities} />
      <ServiceSection id="zones" title="Zones d’intervention autour de Casablanca">
        <p>VITRIX se déplace à {cities.join(", ")} selon le quartier, l’accès et les disponibilités.</p>
        <div className={styles.actions}>
          <a className={styles.textLink} href="/nettoyage-vitres-bouskoura">Nettoyage de vitres à Bouskoura</a>
          <a className={styles.textLink} href="/nettoyage-vitres-dar-bouazza">Nettoyage de vitres à Dar Bouazza</a>
        </div>
      </ServiceSection>
      <ServiceSection id="avis" title="Les avis clients VITRIX">
        <p>Retrouvez les avis publiés par les clients sur la fiche Google de VITRIX.</p>
        <a className={styles.textLink} href={reviews} target="_blank" rel="noreferrer">Consulter la fiche Google</a>
      </ServiceSection>
      <ServiceSection id="questions" title="Questions fréquentes sur le nettoyage de vitres">
        <div className={styles.faq}>
          {faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </ServiceSection>
      <ServiceSection id="autres-services" title="Découvrez également nos services">
        <div className={styles.grid}>
          {related.map(([href, label, src, alt]) => (
            <article key={href} className={styles.card}>
              <ServiceImage photo={{ src, alt }} caption="Illustration du service" />
              <div className={styles.cardBody}><h3><a className={styles.textLink} href={href}>{label}</a></h3></div>
            </article>
          ))}
        </div>
      </ServiceSection>
      <section className="final-cta section">
        <div className="shell final-inner">
          <h2>Besoin d’un nettoyage professionnel de vos vitres ?</h2>
          <div className={styles.actions}>
            <a className="button button-white" href="#demande">Demander un devis</a>
            <a className="button button-green" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
            <a className="button button-outline-white" href={phone}>Appeler</a>
          </div>
        </div>
      </section>
    </ServiceLayout>
  );
}
