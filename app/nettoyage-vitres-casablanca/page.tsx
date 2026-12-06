import type { Metadata } from "next";
import Image from "next/image";
import { CalendarCheck, Check, ClipboardList, ShieldCheck } from "lucide-react";
import { GlassQuoteForm } from "./quote-form";
import { ServiceCTA, ServiceFAQ, ServiceImage, ServiceLayout, ServiceSection, reviews, whatsapp } from "./service-layout";
import { visuals } from "./visuals";
import styles from "./service.module.css";

const url = "https://www.vitres.online/nettoyage-vitres-casablanca";
const title = "Nettoyage de vitres à Casablanca | VITRIX";
const description = "VITRIX, entreprise de nettoyage de vitres à Casablanca. Fenêtres, baies vitrées, villas, bureaux et vitrines. Demandez votre devis personnalisé.";
const heading = "Nettoyage de vitres professionnel à Casablanca";
const cities = ["Casablanca", "Bouskoura", "Dar Bouazza", "Tamaris", "Nouaceur", "Mohammédia", "Médiouna", "Tit Mellil", "Aïn Harrouda", "Daroua"];

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "fr_MA", siteName: "VITRIX", title, description, url, images: [{ url: visuals[0].src, alt: visuals[0].alt, width: 1587, height: 991 }] },
};

const features = [
  { title: "Nettoyage de fenêtres de maisons et appartements", text: "Le lavage retire les traces de pluie et les marques sur les faces accessibles. Pour les fenêtres fixes ou à l’étage, nous vérifions l’accès à l’extérieur avant de confirmer ce qui peut être nettoyé.", photo: visuals[2] },
  { title: "Nettoyage de baies vitrées de villas", text: "Le lavage des panneaux fixes et coulissants dégage la vue vers le jardin ou la terrasse. Indiquez les faces à laver et, si besoin, les rails à inclure dans le devis.", photo: visuals[1], href: "/nettoyage-vitres-dar-bouazza", link: "Lavage de baies à Dar Bouazza et Tamaris" },
  { title: "Vitres et cloisons de bureaux", text: "Le lavage des portes, des cloisons de salles de réunion et des fenêtres retire les traces de passage. Le créneau tient compte des salles occupées et des consignes d’accès au bâtiment.", photo: visuals[3], href: "/nettoyage-vitres-bureaux-casablanca", link: "Nettoyage des vitres de bureaux" },
  { title: "Vitrines et locaux professionnels", text: "Le lavage des vitrines et des portes vitrées retire les traces de passage et les dépôts extérieurs. Le créneau tient compte des horaires d’ouverture.", photo: { src: "/services/nettoyage-vitrines-enseignes-commerciales.webp", alt: "Illustration du lavage d’une devanture vitrée" }, href: "/nettoyage-vitrines-magasins-casablanca", link: "Entretien des vitrines de magasins" },
  { title: "Vitrages difficiles d’accès", text: "Une perche peut convenir selon la hauteur, le dégagement au sol et la configuration. L’accès est évalué avant de confirmer la prestation.", photo: visuals[5] },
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
          <p>VITRIX est une entreprise de nettoyage de vitres à Casablanca. Notre service couvre les fenêtres et baies vitrées de villas et d’appartements, ainsi que les vitrines, portes et cloisons vitrées des locaux professionnels. Le lavage de vitres peut être ponctuel ou régulier, selon les surfaces et leur accès.</p>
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
      <p>Les visuels de cette section illustrent les prestations.</p>
      <div className={styles.grid}>
        {features.map(item => (
          <article key={item.title} className={styles.card}>
            <ServiceImage photo={item.photo} />
            <div className={styles.cardBody}>
              <h3>{item.title}</h3><p>{item.text}</p>
              {item.href && <a className={styles.textLink} href={item.href}>{item.link}</a>}
            </div>
          </article>
        ))}
      </div>
      <article className={`${styles.card} ${styles.cardBody} ${styles.frequency}`}>
        <h3>Entretien ponctuel ou régulier des vitrages</h3>
        <p>Un passage ponctuel convient à une remise en propreté. Pour une devanture très fréquentée ou des bureaux, nous pouvons convenir d’un rythme selon l’exposition, les traces de passage et les horaires.</p>
        <p>Pour une salle ou une terrasse vitrée, consultez le <a className={styles.textLink} href="/nettoyage-vitres-restaurants-cafes-casablanca">nettoyage de vitres pour restaurants et cafés</a>, qui tient compte des tables, des pare-vent et des heures de service.</p>
      </article>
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
          <ServiceImage photo={visuals[6]} caption="Illustration du matériel de nettoyage de vitres" sizes="(max-width: 760px) 94vw, (max-width: 1200px) 48vw, 560px" />
          <div>
            <p>Le lavage intérieur et extérieur peut être demandé dans le même devis. Selon le verre et l’accès, le nettoyage peut associer mouilleur, raclette et microfibres. Pour les vitrages hauts, l’accès est évalué avant de confirmer la méthode.</p>
            <p>Le devis précise les faces, les encadrements et les rails à inclure. Signalez les films et traitements du verre ainsi que les dépôts particuliers. Pour comparer les forfaits TTC, consultez le <a href="/prix-nettoyage-vitres-casablanca">prix du nettoyage de vitres à Casablanca</a>.</p>
            <p>Pour les fenêtres et baies de votre appartement ou villa, découvrez le <a href="/nettoyage-vitres-domicile-casablanca">nettoyage de vitres à domicile à Casablanca</a>.</p>
            <h3>Vitrages après travaux</h3>
            <p>Si les vitres portent des traces de peinture, de colle ou de ciment, indiquez la nature et l’étendue des résidus. Des photos prises depuis un endroit sûr aident à évaluer le verre et à confirmer ce qui peut être traité.</p>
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
          <div className={styles.comparison} role="group" aria-label="Baie d’angle avant et après le lavage">
            <ServiceImage photo={visuals[7]} caption="Avant — traces visibles sur la baie d’angle" enlarge />
            <ServiceImage photo={visuals[8]} caption="Après — la même baie vue depuis le salon" enlarge />
          </div>
          <ServiceImage photo={visuals[9]} caption="Passage de la raclette sur une baie depuis la terrasse" badge="En cours" enlarge />
        </div>
        <div className={styles.reels}>
          <iframe src="https://www.instagram.com/reel/DcnJ9Eqslo5/embed/" title="Nettoyage de vitres VITRIX — vidéo Instagram" loading="lazy" allowFullScreen />
          <iframe src="https://www.instagram.com/reel/Ddr51OkMrsb/embed/" title="Autre intervention VITRIX — vidéo Instagram" loading="lazy" allowFullScreen />
        </div>
      </ServiceSection>
      <ServiceSection id="intervention" title="Comment se déroule une intervention ?">
        <ol className={`${styles.highlights} ${styles.process}`}>
          <li><ClipboardList aria-hidden="true" /><strong>Description du besoin</strong><p>Indiquez les surfaces et joignez des photos si vous en avez.</p></li>
          <li><ShieldCheck aria-hidden="true" /><strong>Évaluation des vitrages et des accès</strong><p>Nous vérifions les dimensions, la hauteur et les accès.</p></li>
          <li><CalendarCheck aria-hidden="true" /><strong>Validation du devis et du créneau</strong><p>Nous convenons avec vous du périmètre et de la date.</p></li>
          <li><Check aria-hidden="true" /><strong>Réalisation de la prestation</strong><p>L’équipe lave les surfaces convenues.</p></li>
        </ol>
      </ServiceSection>
      <GlassQuoteForm cities={cities} />
      <ServiceSection id="zones" title="Zones d’intervention autour de Casablanca">
        <p>VITRIX se déplace à {cities.join(", ")} selon le quartier, l’accès et les disponibilités.</p>
        <p>Pour une demande à Casablanca, indiquez le quartier exact. Par exemple, distinguez Maârif et Centre Maârif, ou Anfa et Casa Anfa. Pour Aïn Diab, Californie, Sidi Maârouf, Oulfa, Hay Hassani, Palmier, Oasis, Anoual, Ziraoui et Aïn Sebaâ, le quartier et les conditions d’accès permettent de confirmer la possibilité d’intervention.</p>
        <div className={styles.actions}>
          <a className={styles.textLink} href="/nettoyage-vitres-bouskoura">Vitres de villas à Bouskoura et Ville Verte</a>
          <a className={styles.textLink} href="/nettoyage-vitres-dar-bouazza">Nettoyage des vitrages à Dar Bouazza et Tamaris</a>
        </div>
      </ServiceSection>
      <ServiceSection id="avis" title="Les avis clients VITRIX">
        <p>Retrouvez les avis publiés par les clients sur la fiche Google de VITRIX.</p>
        <a className={styles.textLink} href={reviews} target="_blank" rel="noreferrer">Consulter la fiche Google</a>
      </ServiceSection>
      <ServiceFAQ items={faq.map(([q, a]) => [q, a])} />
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
      <ServiceCTA />
    </ServiceLayout>
  );
}
