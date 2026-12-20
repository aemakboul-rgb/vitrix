import { CaseStudies } from "../company/case-studies";
import type { CaseId } from "../company/cases";
import Image from "next/image";
import Link from "next/link";
import { Building2, CalendarCheck, Check, ClipboardList, Ruler, ShieldCheck } from "lucide-react";
import { GlassQuoteForm } from "./quote-form";
import { ServiceCTA, ServiceFAQ, ServiceImage, ServiceLayout, ServiceSection, reviews } from "./service-layout";
import { visuals } from "./visuals";
import styles from "./service.module.css";

const serviceLinks = [
  { href: "/conseils-nettoyage-casablanca", label: "Conseils et préparation du devis" },
  { href: "/femme-de-menage-casablanca", label: "Femme de ménage à domicile" },
  { href: "/nettoyage-facades-alucobond-casablanca", label: "Nettoyage de façades Alucobond" },
  { href: "/nettoyage-panneaux-solaires-casablanca", label: "Nettoyage de panneaux solaires" },
  { href: "/nettoyage-enseignes-magasins-casablanca", label: "Nettoyage d’enseignes" },
  { href: "/nettoyage-vitrines-magasins-casablanca", label: "Nettoyage de vitrines" },
  { href: "/nettoyage-vitres-bureaux-casablanca", label: "Nettoyage des vitres de bureaux" },
];

type LocalGlassPageProps = {
  city: string;
  path: string;
  title: string;
  description: string;
  intro: string;
  sectionTitle?: string;
  quoteTitle?: string;
  quoteMessage?: string;
  quoteCities?: string[];
  photoDimensions?: { width: number; height: number };
  photo: { src: string; alt: string };
  areas: string[];
  featurePhotos: readonly { src: string; alt: string }[];
  details: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  caseIds?: readonly CaseId[];
  relatedLinks: { href: string; label: string }[];
};

const illustratedServices = [
  ["/nettoyage-panneaux-solaires-casablanca", "Nettoyage de panneaux solaires", "/services/nettoyage-panneaux-solaires.webp", "Brosse sur des modules photovoltaïques"],
  ["/femme-de-menage-casablanca", "Ménage à domicile, maisons et villas", "/services/nettoyage-entretien-villas.webp", "Illustration de l’entretien d’un salon de villa"],
  ["/nettoyage-facades-alucobond-casablanca", "Nettoyage de façades Alucobond", "/services/nettoyage-facades-alucobond.webp", "Illustration du lavage d’une façade en panneaux composites"],
] as const;

const reassurance = [
  { label: "Logements et locaux professionnels", icon: Building2 },
  { label: "Matériel adapté au vitrage", icon: ShieldCheck },
  { label: "Passage ponctuel ou régulier", icon: CalendarCheck },
  { label: "Devis selon les surfaces et les accès", icon: ClipboardList },
];

const steps = [
  { title: "Décrire les surfaces", text: "Indiquez les fenêtres, baies ou vitrines à laver.", icon: ClipboardList },
  { title: "Évaluer les accès", text: "Nous tenons compte de la hauteur et du dégagement.", icon: Ruler },
  { title: "Confirmer le devis", text: "Nous convenons du périmètre et du créneau.", icon: CalendarCheck },
  { title: "Nettoyer les vitrages", text: "L’équipe réalise les tâches convenues.", icon: Check },
];

export function LocalGlassPage({ city, path, title, description, intro, sectionTitle = `Vos vitrages à ${city}`, quoteTitle = `Prix d’un nettoyage de vitres à ${city}`, quoteMessage = `Bonjour VITRIX, je souhaite un devis pour le nettoyage de mes vitres à ${city}.`, photoDimensions = { width: 1280, height: 853 }, photo, areas, quoteCities = areas, featurePhotos, details, faqs, relatedLinks, caseIds }: LocalGlassPageProps) {
  const origin = "https://www.vitres.online";
  const url = origin + path;
  const supplementaryLinks = serviceLinks.filter(link =>
    link.href !== path && !relatedLinks.some(local => local.href === link.href) && !illustratedServices.some(([href]) => href === link.href)
  );
  const contact = "https://wa.me/212705540864?text=" + encodeURIComponent(quoteMessage);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": url + "#service", url, name: title, description, provider: { "@id": origin + "/#organization" }, areaServed: areas.map(name => ({ "@type": "Place", name })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: origin + "/" },
        { "@type": "ListItem", position: 2, name: "Nettoyage de vitres", item: origin + "/nettoyage-vitres-casablanca" },
        { "@type": "ListItem", position: 3, name: city, item: url },
      ] },
    ],
  };
  return <ServiceLayout contact={contact} gallery="/nettoyage-vitres-casablanca#realisations">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className={styles.hero} aria-labelledby="local-glass-title">
      <div className={`shell ${styles.split}`}>
        <div>
          <nav className={styles.breadcrumb} aria-label="Fil d’Ariane"><Link href="/" prefetch={false}>Accueil</Link> / <a href="/nettoyage-vitres-casablanca">Nettoyage de vitres</a> / <span aria-current="page">{city}</span></nav>
          <h1 id="local-glass-title">{title}</h1>
          <p>{intro}</p>
          <div className={styles.actions}>
            <a className="button button-primary" href="#demande">Demander un devis</a>
            <a className="button button-green" href={contact} target="_blank" rel="noreferrer">Nous contacter sur WhatsApp</a>
          </div>
          <a className={styles.textLink} href={reviews} target="_blank" rel="noreferrer">Lire les avis clients sur Google</a>
        </div>
        <figure className={styles.figure}>
          <Image {...photo} {...photoDimensions} className={styles.heroImage} sizes="(max-width: 760px) 94vw, (max-width: 1200px) 48vw, 570px" loading="eager" fetchPriority="high" />
          <figcaption>Illustration du service de nettoyage de vitres</figcaption>
        </figure>
      </div>
    </section>
    <ServiceSection id="prestations" title={sectionTitle}>
      <p>Visuels d’illustration des prestations.</p>
      <div className={styles.localGrid}>
        {details.map((detail, index) => <article key={detail.title} className={styles.card}>
          <ServiceImage photo={featurePhotos[index]} />
          <div className={styles.cardBody}><h3>{detail.title}</h3><p>{detail.text}</p></div>
        </article>)}
      </div>
    </ServiceSection>
    <ServiceSection id="methodes" title="Matériel et méthodes">
      <div className={styles.split}>
        <ServiceImage photo={visuals[6]} caption="Illustration du matériel de nettoyage" sizes="(max-width: 760px) 94vw, 560px" />
        <p>Mouilleur, raclette et microfibres permettent de travailler les surfaces et les bords. Une perche peut être envisagée selon l’accès. Le devis précise les faces, les rails et les encadrements à inclure.</p>
      </div>
    </ServiceSection>
    <ServiceSection id="confiance" title="Pourquoi choisir VITRIX ?">
      <ul className={styles.highlights}>
        {reassurance.map(({ label, icon: Icon }) => <li key={label}><Icon size={22} aria-hidden="true" /><strong>{label}</strong></li>)}
      </ul>
    </ServiceSection>
    <ServiceSection id="realisations" title="Voir les réalisations VITRIX">
      <div className={styles.split}>
        <ServiceImage photo={visuals[9]} caption="Passage de la raclette lors d’une intervention VITRIX" />
        <div><p>Découvrez en images le savoir-faire de VITRIX à travers nos interventions et nos résultats avant/après.</p>
          <a className="button button-primary" href="/nettoyage-vitres-casablanca#realisations">Voir la galerie des interventions</a></div>
      </div>
    </ServiceSection>
    {caseIds && <CaseStudies ids={caseIds} currentPath={path} />}
    <ServiceSection id="intervention" title="Déroulement de l’intervention">
      <ol className={`${styles.highlights} ${styles.localProcess}`} role="list">
        {steps.map(({ title, text, icon: Icon }, index) => <li key={title}>
          <div className={styles.stepMarker}><span>{String(index + 1).padStart(2, "0")}</span><Icon size={22} aria-hidden="true" /></div>
          <h3>{title}</h3><p>{text}</p>
        </li>)}
      </ol>
    </ServiceSection>
    <GlassQuoteForm cities={quoteCities} defaultCity={city} title={quoteTitle} messageIntro={quoteMessage} />
    <ServiceSection id="zones" title="Zones d’intervention">
      <p>Les demandes à {areas.join(" et ")} sont étudiées selon votre quartier, l’accès et les disponibilités.</p>
      <ul className={styles.highlights}>{areas.map(area => <li key={area}>{area}</li>)}</ul>
      <div className={styles.actions}>{relatedLinks.map(link => <a className={styles.textLink} key={link.href} href={link.href}>{link.label}</a>)}</div>
    </ServiceSection>
    <ServiceFAQ items={faqs.map(({ q, a }) => [q, a])} />
    <ServiceSection id="autres-services" title="Autres prestations et conseils VITRIX">
      <p>Illustrations des services.</p>
      <div className={styles.grid}>{illustratedServices.map(([href, label, src, alt]) => (
        <article key={href} className={styles.card}><ServiceImage photo={{ src, alt }} /><div className={styles.cardBody}><h3><a className={styles.textLink} href={href}>{label}</a></h3></div></article>
      ))}</div>
      <ul className={styles.secondaryLinks}>{supplementaryLinks.map(link => <li key={link.href}><a className={styles.textLink} href={link.href}>{link.label}</a></li>)}</ul>
    </ServiceSection>
    <ServiceCTA contact={contact} />
  </ServiceLayout>;
}
