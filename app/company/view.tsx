import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ClipboardCheck, Layers, MapPin, MessageCircle, Phone } from "lucide-react";
import { ServiceLayout, ServiceSection, phone, reviews } from "../nettoyage-vitres-casablanca/service-layout";
import shared from "../nettoyage-vitres-casablanca/service.module.css";
import styles from "../nettoyage-fin-de-chantier/works.module.css";
import { companyPages } from "./content";
import { CaseStudies } from "./case-studies";
import { CompanyQuote } from "./quote";

type PageKey = keyof typeof companyPages;
const casesByPage = {
  "notre-entreprise": ["C02", "C03", "C04"],
  "societe-de-nettoyage-bouskoura": ["C01", "C02"],
  "societe-de-nettoyage-dar-bouazza": ["C02", "C03"],
} as const;
const origin = "https://www.vitres.online";
const organization = origin + "/#organization";
const portrait = "/vitres-casablanca/youssef-responsable-vitrix.webp";
const gallery = "/nettoyage-vitres-casablanca#realisations";
const visuals = {
  "notre-entreprise": [portrait, "Youssef Makboul, responsable VITRIX", "Portrait du responsable de VITRIX", false],
  "societe-de-nettoyage-bouskoura": ["/vitres-casablanca/baie-vitree-raclette.webp", "Raclette passée sur une grande baie vitrée lors d’une intervention VITRIX", "Nettoyage d’une baie vitrée en cours. Photographie d’intervention VITRIX, sans localisation précisée.", false],
  "societe-de-nettoyage-dar-bouazza": ["/fin-de-chantier/villa-avant-nettoyage-fin-de-chantier.webp", "Séjour de villa avec les matériaux présents avant le nettoyage de fin de chantier", "État du séjour avant une intervention de remise en état à Dar Bouazza.", false],
} as const;
const realizationVisuals = {
  "notre-entreprise": ["/vitres-casablanca/baie-vitree-apres.webp", "Baie vitrée d’angle côté piscine après le lavage", "Baie vitrée après lavage. Photographie d’intervention VITRIX."],
  "societe-de-nettoyage-bouskoura": ["/vitres-casablanca/baie-vitree-apres.webp", "Baie vitrée d’angle côté piscine après le lavage", "Baie vitrée après lavage. Photographie d’intervention VITRIX, sans localisation précisée."],
  "societe-de-nettoyage-dar-bouazza": ["/vitres-casablanca/baie-raclette-terrasse.webp", "Raclette sur une baie vitrée savonnée pendant le nettoyage", "Passage de la raclette sur une baie vitrée. Photographie d’intervention VITRIX, sans localisation précisée."],
} as const;

const specialty = [
  ["/nettoyage-vitres-casablanca", "Vitres et baies vitrées à Casablanca"],
  ["/nettoyage-vitres-bouskoura", "Vitres à Bouskoura"],
  ["/nettoyage-vitres-dar-bouazza", "Vitres à Dar Bouazza et Tamaris"],
  ["/nettoyage-vitres-domicile-casablanca", "Vitres à domicile"],
  ["/nettoyage-vitrines-magasins-casablanca", "Vitrines de magasins"],
  ["/nettoyage-enseignes-magasins-casablanca", "Enseignes commerciales"],
  ["/nettoyage-vitres-bureaux-casablanca", "Vitres de bureaux"],
  ["/nettoyage-vitres-restaurants-cafes-casablanca", "Vitres de restaurants et cafés"],
  ["/nettoyage-panneaux-solaires-casablanca", "Entretien des panneaux solaires"],
  ["/nettoyage-facades-alucobond-casablanca", "Façades Alucobond"],
  ["/nettoyage-fin-de-chantier", "Nettoyage de fin de chantier"],
  ["/nettoyage-fin-de-chantier-casablanca", "Après travaux à Casablanca"],
  ["/nettoyage-fin-de-chantier-bouskoura", "Après construction à Bouskoura"],
  ["/nettoyage-fin-de-chantier-dar-bouazza", "Après rénovation à Dar Bouazza"],
  ["/femme-de-menage-casablanca", "Service de femme de ménage"],
] as const;

export function companyMetadata(key: PageKey): Metadata {
  const { title, description } = companyPages[key];
  const url = origin + "/" + key;
  const [src, alt] = visuals[key];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", locale: "fr_MA", siteName: "VITRIX", images: [{ url: origin + src, alt }] },
    twitter: { card: "summary_large_image", title, description, images: [origin + src] },
  };
}

export function CompanyPage({ pageKey }: { pageKey: PageKey }) {
  const page = companyPages[pageKey];
  const url = origin + "/" + pageKey;
  const [src, alt, caption, illustration] = visuals[pageKey];
  const [realizationSrc, realizationAlt, realizationCaption] = realizationVisuals[pageKey];
  const contact = "https://wa.me/212705540864?text=" + encodeURIComponent("Bonjour VITRIX, je souhaite un devis pour un nettoyage" + (page.city ? " à " + page.city : "") + ".");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      page.city
        ? { "@type": "Service", "@id": url + "#service", url, name: page.heading, description: page.description, provider: { "@id": organization }, areaServed: (page.city === "Dar Bouazza" ? [page.city, "Tamaris"] : [page.city]).map(name => ({ "@type": "Place", name })) }
        : { "@type": "AboutPage", "@id": url + "#webpage", url, name: page.heading, description: page.description, mainEntity: { "@id": organization } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: origin + "/" },
        { "@type": "ListItem", position: 2, name: page.name, item: url },
      ] },
    ],
  };
  const icons = [ClipboardCheck, Layers, MapPin];
  return (
    <ServiceLayout contact={contact}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className={styles.hero} aria-labelledby="presentation-title">
        <div className={`shell ${shared.split}`}>
          <div>
            <nav className={styles.crumbs} aria-label="Fil d’Ariane"><Link href="/" prefetch={false}>Accueil</Link><span aria-current="page">{page.name}</span></nav>
            <h1 id="presentation-title">{page.heading}</h1>
            <p>{page.intro}</p>
            <div className={shared.actions}>
              <a href="#demande" className="button button-primary">Demander un devis</a>
              <a href={contact} className="button button-green" target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> WhatsApp</a>
            </div>
          </div>
          <figure className={shared.figure}>
            <div className={shared.photo}>
              <Image src={src} alt={illustration ? "Illustration. " + alt : alt} fill sizes="(max-width: 760px) 94vw, 48vw" loading="eager" fetchPriority="high" style={src === portrait ? { objectFit: "contain", background: "#e8f4fc" } : undefined} />
            </div>
            <figcaption>{caption}</figcaption>
          </figure>
        </div>
      </section>
      <ServiceSection id="prestations" title={page.focus}>
        <div className={styles.cases}>{page.services.map(([title, body], i) => {
          const Icon = icons[i];
          return <article className={shared.card} key={title}><Icon size={24} aria-hidden="true" /><h3>{title}</h3><p>{body}</p></article>;
        })}</div>
      </ServiceSection>
      <ServiceSection id="methode" title="Comment VITRIX organise une intervention">
        <ol className={styles.steps}>{page.method.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
      </ServiceSection>
      <ServiceSection id="realisations" title="Réalisations, avis et suivi">
        <div className={shared.split}>
          <figure className={shared.figure}>
            <div className={shared.photo}>
              <Image src={realizationSrc} alt={realizationAlt} fill sizes="(max-width: 760px) 94vw, 48vw" />
            </div>
            <figcaption>{realizationCaption}</figcaption>
          </figure>
          <div>
            <p>Consultez les interventions de lavage de vitres documentées dans notre galerie, puis retrouvez les avis sur la fiche Google de VITRIX.</p>
            <div className={styles.links}>
              <a href={gallery}>Voir les interventions de nettoyage de vitres</a>
              <a href={reviews} target="_blank" rel="noreferrer">Lire les avis Google</a>
            </div>
            <p><Check size={16} aria-hidden="true" /> Pour toute question après un passage, contactez <a href="mailto:qualite@vitres.online">qualite@vitres.online</a>.</p>
          </div>
        </div>
      </ServiceSection>
      <CaseStudies ids={casesByPage[pageKey]} currentPath={"/" + pageKey} title={page.city === "Bouskoura" ? "Exemples dans la région de Casablanca" : undefined} />
      <ServiceSection id="demande" title={page.city ? "Votre devis de nettoyage à " + page.city : "Votre devis de nettoyage avec VITRIX"}>
        <div className={styles.quote}>
          <div>
            <h3>Les éléments qui déterminent le prix</h3>
            <p>{page.pricing}</p>
            <a className={styles.call} href={phone}><Phone size={18} aria-hidden="true" /> 07 05 54 08 64</a>
          </div>
          <CompanyQuote city={page.city} />
        </div>
      </ServiceSection>
      <ServiceSection id="zones" title="Zones desservies et services spécialisés">
        <p>{page.areas}</p>
        <div className={styles.links}>{Object.entries(companyPages).filter(([key]) => key !== pageKey).map(([key, target]) => <a href={"/" + key} key={key}>{target.name}</a>)}</div>
        <h3 className={styles.related}>Accéder à une prestation</h3>
        <div className={styles.relatedLinks}>{specialty.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</div>
      </ServiceSection>
      <ServiceSection id="questions" title="Vos questions sur nos prestations">
        <div className={shared.faq}>{page.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        <div className={styles.final}><strong>Décrivez-nous les lieux à nettoyer</strong><a className="button button-green" href={contact} target="_blank" rel="noreferrer">Parler à VITRIX sur WhatsApp</a></div>
      </ServiceSection>
    </ServiceLayout>
  );
}
