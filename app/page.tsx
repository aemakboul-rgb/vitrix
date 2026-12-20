"use client";

import { CaseStudies } from "./company/case-studies";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, type FormEvent } from "react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  Building2,
  CalendarCheck,
  Check,
  Clock3,
  Coffee,
  Dumbbell,
  FileCheck2,
  GalleryVerticalEnd,
  House,
  Images,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Sun,
  Timer,
} from "lucide-react";

import { amountTtc, pricing } from "./prix-nettoyage-vitres-casablanca/options";
import tariffStyles from "./home-tariffs.module.css";

const PHONE_DISPLAY = "07 05 54 08 64";
const PHONE_LINK = "+212705540864";
const WHATSAPP_MESSAGE =
  "Bonjour VITRIX, je souhaite recevoir un devis pour un service de nettoyage.";
const WHATSAPP_URL = `https://wa.me/${PHONE_LINK.replace(/\D/g, "")}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

type CardItem = {
  title: string;
  description?: string;
  icon: LucideIcon;
  tag?: string;
  tagType?: "blue" | "green" | "amber";
  accent?: boolean;
  links?: { href: string; label: string }[];
};

type GoogleAdsWindow = Window & {
  gtag_report_conversion?: (url?: string) => boolean;
};

type ServiceCard = {
  title: string;
  description: string;
  icon: LucideIcon;
  photo: { src: string; alt: string };
  quotePath?: string;
  tariff?: { fromTtc: number; href: string };
  links: { href: string; label: string }[];
};

const services: ServiceCard[] = [
  {
    title: "Nettoyage de vitres",
    tariff: { fromTtc: pricing.base.essentiel, href: "/prix-nettoyage-vitres-casablanca" },
    photo: { src: "/services/nettoyage-vitres.webp", alt: "Raclette passée sur une grande fenêtre depuis un escabeau" },
    description: "Fenêtres, baies vitrées, cloisons et surfaces vitrées de logements ou de locaux professionnels.",
    icon: Store,
    links: [{ href: "/nettoyage-vitres-casablanca", label: "Nettoyage de vitres à Casablanca" }],
  },
  {
    title: "Nettoyage de panneaux solaires",
    photo: { src: "/services/nettoyage-panneaux-solaires.webp", alt: "Brosse de lavage rouge sur des modules photovoltaïques" },
    description: "Entretien des modules photovoltaïques selon leur état, leur nombre et les conditions d’accès.",
    icon: Sun,
    links: [{ href: "/nettoyage-panneaux-solaires-casablanca", label: "Découvrir le service" }],
  },
  {
    title: "Nettoyage de fin de chantier",
    quotePath: "/nettoyage-fin-de-chantier#demande",
    photo: { src: "/services/nettoyage-fin-chantier.webp", alt: "Monobrosse utilisée sur le sol d’un logement après travaux" },
    description: "Remise en propreté après travaux pour préparer un logement, une villa ou un local avant son utilisation.",
    icon: FileCheck2,
    links: [{ href: "/nettoyage-fin-de-chantier", label: "Nettoyage après travaux" }],
  },
  {
    title: "Grand ménage",
    photo: { src: "/services/grand-menage.webp", alt: "Équipe nettoyant les vitrages, le salon et la terrasse d’une maison" },
    description: "Nettoyage approfondi ponctuel d’une maison, d’un appartement ou d’une villa selon les pièces prioritaires.",
    icon: Sparkles,
    links: [{ href: "#devis", label: "Demander un devis" }],
  },
  {
    title: "Canapés, tapis et moquettes",
    photo: { src: "/services/nettoyage-canapes-tapis-moquettes.webp", alt: "Embout d’injection-extraction sur l’assise d’un canapé en tissu" },
    description: "Demande de nettoyage textile étudiée selon le type de support, ses dimensions et son état.",
    icon: GalleryVerticalEnd,
    links: [{ href: "#devis", label: "Demander un devis" }],
  },
  {
    title: "Nettoyage et entretien de villas",
    photo: { src: "/services/nettoyage-entretien-villas.webp", alt: "Dépoussiérage du mobilier et aspiration du tapis dans un salon de villa" },
    description: "Entretien intérieur et besoins complémentaires d’une villa, avec périmètre défini avant l’intervention.",
    icon: House,
    links: [{ href: "#devis", label: "Demander un devis" }],
  },
  {
    title: "Mise à disposition de femmes de ménage",
    photo: { src: "/services/femmes-de-menage.webp", alt: "Personne essuyant une table basse avec un chiffon en microfibre" },
    description: "Ménage à domicile ponctuel ou régulier pour maisons, appartements et villas.",
    icon: House,
    links: [{ href: "/femme-de-menage-casablanca", label: "Découvrir le service" }],
  },
  {
    title: "Entretien de bureaux et locaux professionnels",
    photo: { src: "/services/entretien-bureaux-locaux-professionnels.webp", alt: "Équipe nettoyant un poste de travail, le sol et les cloisons d’un bureau" },
    description: "Passages planifiés selon les espaces, les tâches demandées et les contraintes de votre activité.",
    icon: RefreshCw,
    links: [{ href: "#devis", label: "Demander un devis" }],
  },
  {
    title: "Nettoyage de façades et Alucobond",
    photo: { src: "/services/nettoyage-facades-alucobond.webp", alt: "Nettoyage à la brosse d’une façade en panneaux composites depuis une nacelle" },
    description: "Entretien de façades commerciales, bardages et panneaux Alucobond selon le revêtement et l’accès.",
    icon: Building2,
    links: [{ href: "/nettoyage-facades-alucobond-casablanca", label: "Découvrir le service" }],
  },
  {
    title: "Vitrines et enseignes commerciales",
    photo: { src: "/services/nettoyage-vitrines-enseignes-commerciales.webp", alt: "Lavage à la raclette d’une vitrine et brossage de l’enseigne d’un commerce" },
    description: "Nettoyage de vitrines, devantures, enseignes et logos pour magasins, showrooms et restaurants.",
    icon: ShoppingBag,
    links: [
      { href: "/nettoyage-vitrines-magasins-casablanca", label: "Découvrir le service" },
      { href: "/nettoyage-enseignes-magasins-casablanca", label: "Voir les enseignes" },
    ],
  },
];

const serviceAreas = [
  "Casablanca",
  "Bouskoura",
  "Dar Bouazza",
  "Tamaris",
  "Nouaceur",
  "Médiouna",
  "Tit Mellil",
  "Mohammédia",
  "Aïn Harrouda",
  "Daroua",
];

const businessTypes: CardItem[] = [
  { title: "Maisons & Appartements", icon: House },
  { title: "Villas & Résidences", icon: ShieldCheck },
  { title: "Magasins & Boutiques", icon: ShoppingBag },
  { title: "Bureaux & Locaux Pro", icon: Building2 },
  { title: "Restaurants & Cafés", icon: Coffee },
  { title: "Fin de chantier", icon: FileCheck2 },
  { title: "Salles de sport & Cliniques", icon: Dumbbell },
  { title: "Sites photovoltaïques", icon: Sun },
];

const seoLinks = [
  { href: "/femme-de-menage-casablanca", title: "Femme de ménage à domicile", text: "Ménage pour maison, appartement ou villa : demandez votre devis." },
  { href: "/nettoyage-panneaux-solaires-casablanca", title: "Nettoyage de panneaux solaires à Casablanca", text: "Lavage photovoltaïque, entretien et devis selon l'installation." },
  { href: "/nettoyage-facades-alucobond-casablanca", title: "Façades Alucobond Casablanca", text: "Nettoyage de panneaux composites, bardages et devantures." },
  { href: "/nettoyage-enseignes-magasins-casablanca", title: "Enseignes & Logos Magasin", text: "Lavage d'enseignes lumineuses, caissons et lettres 3D." },
  { href: "/nettoyage-vitres-casablanca", title: "Nettoyage Vitres Casablanca", text: "Service complet pour vitres, vitrines et baies vitrées sans traces." },
  { href: "/nettoyage-vitrines-magasins-casablanca", title: "Vitrines Magasins & Showrooms", text: "Nettoyage de vitrines commerciales avant ouverture." },
  { href: "/nettoyage-vitres-bureaux-casablanca", title: "Vitres de Bureaux & Agences", text: "Sièges d'entreprises, cloisons vitrées et locaux professionnels." },
  { href: "/nettoyage-vitres-bouskoura", title: "Bouskoura (Villas & Solaire)", text: "Grandes baies vitrées de villas et demandes pour panneaux photovoltaïques." },
  { href: "/nettoyage-vitres-dar-bouazza", title: "Dar Bouazza & Tamaris", text: "Baies vitrées exposées aux embruns, au sable et aux dépôts extérieurs." },
  { href: "/nettoyage-vitres-restaurants-cafes-casablanca", title: "Restaurants & Cafés CHR", text: "Façades vitrées propres pour terrasses et salles de restauration." },
];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="VITRIX - accueil">
      <img
        className="brand-logo"
        src="/vitrix-logo-transparent.png"
        alt="VITRIX - Entreprise de nettoyage professionnel"
        width="900"
        height="166"
      />
    </a>
  );
}

export default function Home() {
  const serviceGrid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = serviceGrid.current;
    if (!grid || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("service-card-enter");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });

    for (const card of grid.children) observer.observe(card);
    return () => observer.disconnect();
  }, []);

  function handleQuoteSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    (window as GoogleAdsWindow).gtag_report_conversion?.();
    const data = new FormData(event.currentTarget);
    const lines = [
      WHATSAPP_MESSAGE,
      "",
      `🎯 Service : ${data.get("service") || "Non précisé"}`,
      `👤 Nom : ${data.get("name") || ""}`,
      `📞 Téléphone / WhatsApp : ${data.get("phone") || ""}`,
      `🏢 Établissement / Propriété : ${data.get("business") || ""}`,
      `🌍 Ville : ${data.get("city") || ""}`,
      `📍 Quartier / Localisation : ${data.get("location") || ""}`,
      data.get("message") ? `💬 Détails : ${data.get("message")}` : "",
    ].filter(Boolean);
    const url = `https://wa.me/${PHONE_LINK.replace(/\D/g, "")}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <main id="top">
      <header className="topbar shell home-topbar">
        <Brand />
        <nav className={`home-nav ${tariffStyles.navigation}`} aria-label="Navigation principale">
          <a href="#top">Accueil</a>
          <a href="#nos-services">Services</a>
          <a href="#tarifs">Tarifs</a>
          <details className={tariffStyles.companyMenu}>
            <summary>VITRIX</summary>
            <div>
              <a href="/notre-entreprise">Notre entreprise</a>
              <a href="/societe-de-nettoyage-bouskoura">Nettoyage à Bouskoura</a>
              <a href="/societe-de-nettoyage-dar-bouazza">Nettoyage à Dar Bouazza</a>
            </div>
          </details>
          <a href="#difference-title">Réalisations</a>
          <a href="#devis">Contact</a>
        </nav>
        <details className="home-mobile-menu">
          <summary>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            Menu
          </summary>
          <nav aria-label="Navigation mobile" onClick={(event) => {
            if (event.target instanceof HTMLAnchorElement) event.currentTarget.closest("details")?.removeAttribute("open");
          }}>
            <a href="#top">Accueil</a>
            <a href="#nos-services">Services</a>
          <a href="#tarifs">Tarifs</a>
            <a href="/notre-entreprise">Notre entreprise</a>
            <a href="/societe-de-nettoyage-bouskoura">Nettoyage à Bouskoura</a>
            <a href="/societe-de-nettoyage-dar-bouazza">Nettoyage à Dar Bouazza</a>
            <a href="#difference-title">Réalisations</a>
            <a href="#devis">Contact</a>
          </nav>
        </details>
        <div className="header-actions">
          <a
            id="phone_click_header"
            className="phone-link"
            href={`tel:${PHONE_LINK}`}
            aria-label={`Appeler le ${PHONE_DISPLAY}`}
          >
            <Phone size={17} aria-hidden="true" />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <a
            id="whatsapp_click_header"
            className="button button-sm button-green"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} aria-hidden="true" />
            <span><span className="header-cta-prefix">Devis </span>WhatsApp</span>
          </a>
        </div>
      </header>

      <section className="hero section" aria-labelledby="hero-title">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title">
              Entreprise de nettoyage professionnel <em>à Casablanca</em>
            </h1>
            <p className="hero-lead">
              VITRIX accompagne les particuliers, les commerces et les professionnels de Casablanca pour le nettoyage de leurs logements et locaux. Nous préparons chaque intervention selon les surfaces, les accès et l’état des lieux, du lavage des vitres à la remise en état après travaux.
            </p>
            <div className="hero-actions">
              <a
                id="quote_click_hero"
                className="button button-primary"
                href="#devis"
              >
                Demander un devis
              </a>
              <a
                id="whatsapp_click_hero"
                className="button button-green"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={20} aria-hidden="true" />
                Nous contacter sur WhatsApp
              </a>
            </div>
            <a id="services_click_hero" className="hero-services-link" href="#nos-services">
              Découvrir nos services <span aria-hidden="true">↓</span>
            </a>
            <a className="hero-reviews" href="https://maps.app.goo.gl/xduL87J6SuBMxeX58" target="_blank" rel="noreferrer">
              Lire les avis clients de VITRIX sur Google
            </a>
            <div className="trust-row" aria-label="Nos engagements">
              <span><Timer size={17} /> Créneau confirmé selon disponibilité</span>
              <span><Check size={17} /> Besoin ponctuel ou entretien régulier</span>
            </div>
          </div>

          <figure className="hero-visual hero-illustration">
            <Image
              src="/entreprise-nettoyage-professionnel-vitrix.webp"
              alt="Illustration d’une équipe de nettoyage avec raclette, aspirateur et chariot dans un salon"
              width={1600}
              height={900}
              sizes="(max-width: 620px) calc(100vw - 28px), (max-width: 900px) 620px, (max-width: 1200px) 49vw, 570px"
              loading="eager"
              fetchPriority="high"
            />
            <figcaption>Illustration des services VITRIX</figcaption>
          </figure>
        </div>
      </section>

      <section className="services section home-services" id="nos-services" aria-labelledby="services-title">
        <div className="shell">
          <div className="section-heading">
            <h2 id="services-title">Nos services de nettoyage</h2>
            <p>Des prestations ponctuelles ou régulières pour votre logement, votre commerce ou vos locaux professionnels.</p>
            <small>Visuels d’illustration des services</small>
          </div>
          <div className="service-grid" ref={serviceGrid}>
            {services.map(({ title, description, photo, links }) => (
              <article className="service-card" key={title}>
                <div className="service-media">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 599px) calc(100vw - 28px), (max-width: 1023px) 50vw, (max-width: 1200px) 33vw, 375px"
                  />
                </div>
                <div className="service-content">
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="service-links">
                    {links.map(({ href, label }) => (
                      <a href={href} key={href} aria-label={`${label} – ${title}`}>{label}</a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={tariffStyles.section} id="tarifs" aria-labelledby="tarifs-title">
        <div className="shell">
          <div className={tariffStyles.heading}>
            <h2 id="tarifs-title">Nos tarifs de nettoyage à Casablanca</h2>
            <p>Le montant du devis dépend des surfaces, de leur état et des conditions d’accès.</p>
          </div>
          <div className={tariffStyles.grid}>
            {services.map(({ title, icon: Icon, tariff, quotePath }) => (
              <article key={title} className={tariff ? `${tariffStyles.card} ${tariffStyles.featured}` : tariffStyles.card}>
                <div className={tariffStyles.icon}><Icon size={19} aria-hidden="true" /></div>
                <h3>{title}</h3>
                <p className={tariffStyles.rate}>{tariff ? <><span>À partir de</span> <strong>{amountTtc(tariff.fromTtc)}</strong></> : "Sur devis"}</p>
                <a className={tariffStyles.link} href={tariff?.href ?? quotePath ?? "#devis"} aria-label={tariff ? `Voir les tarifs – ${title}` : `Demander un devis – ${title}`}>
                  {tariff ? "Voir les tarifs" : "Demander un devis"}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="value-strip">
        <div className="shell value-inner">
          <p className="eyebrow">PARTICULIERS & PROFESSIONNELS</p>
          <h2>Nettoyage des bureaux et locaux professionnels</h2>
          <p>Chaque demande est étudiée selon les espaces, les surfaces, les tâches et les conditions d’accès.</p>
        </div>
      </section>

      <section className="impact section" aria-labelledby="impact-title">
        <div className="shell">
          <div className="section-heading centered">
            <p className="eyebrow blue">POURQUOI CHOISIR VITRIX ?</p>
            <h2 id="impact-title">Une demande claire, adaptée à votre espace</h2>
            <p>Nous réunissons plusieurs prestations de nettoyage pour les logements, les commerces et les locaux professionnels.</p>
          </div>
          <div className="impact-grid">
            <article className="impact-card solar">
              <span className="icon-box amber"><FileCheck2 size={24} /></span>
              <h3>Un devis basé sur votre besoin</h3>
              <p>Le service, les surfaces, l’état, la fréquence et l’accès sont précisés avant de confirmer la prestation.</p>
            </article>
            <article className="impact-card facade">
              <span className="icon-box"><House size={24} /></span>
              <h3>Particuliers et professionnels</h3>
              <p>Villas, appartements, commerces, bureaux et autres locaux peuvent faire l’objet d’une demande adaptée.</p>
            </article>
            <article className="impact-card quality">
              <span className="icon-box green"><ShieldCheck size={24} /></span>
              <h3>Des informations vérifiées avant le passage</h3>
              <p>Les photos, le quartier et les conditions d’accès nous aident à délimiter les tâches et à préparer l’intervention.</p>
            </article>
          </div>
        </div>
      </section>

      <CaseStudies ids={["C01", "C03", "C04"]} currentPath="/" />

      <section className="difference section" aria-labelledby="difference-title">
        <div className="shell difference-grid">
          <div className="difference-image">
            <img
              src="/before-after-glass.webp"
              alt="Illustration d’une vitrine avant et après un nettoyage"
              width="1500"
              height="844"
              loading="lazy"
              decoding="async"
            />
            <span className="before-label">AVANT</span>
            <span className="after-label">APRÈS</span>
            <span className="split-line" aria-hidden="true" />
          </div>
          <div className="difference-copy">
            <p className="eyebrow blue">NOS RÉALISATIONS</p>
            <h2 id="difference-title">Découvrez le travail VITRIX en images</h2>
            <p className="difference-lead">Cette illustration présente le type de résultat recherché. Nos vidéos montrent des interventions VITRIX sur des surfaces vitrées.</p>
            <div className="promise-grid">
              {[
                { title: "Photos utiles pour préparer le devis", icon: Images },
                { title: "Périmètre défini avant le passage", icon: FileCheck2 },
                { title: "Créneau confirmé selon disponibilité", icon: Clock3 },
                { title: "Besoin ponctuel ou régulier", icon: RefreshCw },
              ].map(({ title, icon: Icon }) => (
                <span key={title}><Icon size={18} /><strong>{title}</strong></span>
              ))}
            </div>
            <a className="button button-primary" href="/nettoyage-vitres-casablanca#realisations">
              Voir les réalisations en vidéo
            </a>
          </div>
        </div>
      </section>

      <section className="process section" aria-labelledby="process-title">
        <div className="shell">
          <div className="section-heading centered process-heading">
            <p className="eyebrow blue">SIMPLE ET RAPIDE</p>
            <h2 id="process-title">Comment ça marche&nbsp;?</h2>
            <p>Décrivez le service, la ville et les surfaces concernées. Des photos peuvent aider à préparer la demande.</p>
          </div>
          <ol className="steps">
            <li><span>01</span><div><strong>Décrivez votre besoin</strong><p>Choisissez le service et indiquez la ville, le type d’espace et les tâches attendues.</p></div></li>
            <li><span>02</span><div><strong>Ajoutez les informations utiles</strong><p>Dimensions, photos ou conditions d’accès permettent de préciser la demande.</p></div></li>
            <li><span>03</span><div><strong>Confirmez la prestation</strong><p>Le périmètre et le créneau sont confirmés selon votre demande et les disponibilités.</p></div></li>
          </ol>
          <div className="process-action">
            <a id="whatsapp_click_process" className="button button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <MessageCircle size={19} /> Décrire mon besoin sur WhatsApp
            </a>
          </div>
          <div className="audience-wrap" aria-labelledby="businesses-title">
            <div>
              <p className="eyebrow blue">SECTEURS COUVERTS</p>
              <h3 id="businesses-title">Pour qui intervenons-nous&nbsp;?</h3>
            </div>
            <div className="audience-chips">
              {businessTypes.map(({ title, icon: Icon }) => (
                <span key={title}><Icon size={17} /><strong>{title}</strong></span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="recurring section" aria-labelledby="recurring-title">
        <div className="shell recurring-card">
          <div className="recurring-icon"><CalendarCheck size={38} /></div>
          <div>
            <p className="eyebrow">FORMULES D&apos;ENTRETIEN</p>
            <h2 id="recurring-title">Planifiez l’entretien régulier de vos espaces</h2>
            <p>Indiquez les locaux, les tâches et la fréquence souhaitée pour étudier une formule adaptée à votre activité ou à votre logement.</p>
          </div>
          <a id="whatsapp_click_recurring" className="button button-white" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            Demander une offre d&apos;entretien
          </a>
        </div>
      </section>

      <section className="local-pages section" aria-labelledby="local-pages-title">
        <div className="shell">
          <div className="section-heading centered">
            <p className="eyebrow blue">ZONES D&apos;INTERVENTION</p>
            <h2 id="local-pages-title">Casablanca et les villes environnantes</h2>
            <p>VITRIX se déplace selon le service demandé, le quartier et les disponibilités.</p>
          </div>
          <div className="area-grid">
            {serviceAreas.map((area) => <span key={area}><MapPin size={17} aria-hidden="true" />{area}</span>)}
          </div>
          <p className="area-note">Ces villes correspondent à des zones d’intervention. Elles ne représentent pas des agences physiques VITRIX.</p>
          <h3 className="local-links-title">Services et pages locales disponibles</h3>
          <div className="seo-link-grid">
            {seoLinks.map((item) => (
              <a href={item.href} key={item.href}>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="reviews section" aria-labelledby="reviews-title">
        <div className="shell reviews-card">
          <div>
            <p className="eyebrow blue">AVIS CLIENTS AUTHENTIQUES</p>
            <h2 id="reviews-title">Consultez les avis publiés sur Google</h2>
            <p>Les avis et informations publiques de VITRIX sont consultables directement sur sa fiche Google Maps.</p>
          </div>
          <a className="button button-secondary" href="https://maps.app.goo.gl/xduL87J6SuBMxeX58" target="_blank" rel="noreferrer">
            Ouvrir la fiche Google Maps
          </a>
        </div>
      </section>

      <section className="quote section" id="devis" aria-labelledby="quote-title">
        <div className="shell quote-grid">
          <div className="quote-copy">
            <p className="eyebrow blue">DEMANDE DE DEVIS</p>
            <h2 id="quote-title">Décrivez votre besoin de nettoyage</h2>
            <p>Indiquez vos besoins ci-dessous. Vous pourrez relire et envoyer votre demande dans WhatsApp.</p>
            <div className="direct-contact">
              <a id="whatsapp_click_form_side" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <MessageCircle size={21} />
                <span><small>Écrire directement sur</small><strong>WhatsApp</strong></span>
              </a>
              <a id="phone_click_form_side" href={`tel:${PHONE_LINK}`}>
                <Phone size={21} />
                <span><small>Appelez-nous au</small><strong>{PHONE_DISPLAY}</strong></span>
              </a>
            </div>
          </div>
          <form id="quote_form" className="quote-form" onSubmit={handleQuoteSubmit}>
            <div className="field-row">
              <label>Nom
                <input name="name" type="text" placeholder="Votre nom" autoComplete="name" required />
              </label>
              <label>Téléphone / WhatsApp
                <input name="phone" type="tel" placeholder="06 XX XX XX XX" autoComplete="tel" required />
              </label>
            </div>
            <label>Service souhaité
              <select name="service" defaultValue="" required>
                <option value="" disabled>Choisissez un service</option>
                <option value="Nettoyage de vitres">Nettoyage de vitres</option>
                <option value="Nettoyage de panneaux solaires">Nettoyage de panneaux solaires</option>
                <option value="Nettoyage de fin de chantier">Nettoyage de fin de chantier</option>
                <option value="Grand ménage">Grand ménage</option>
                <option value="Nettoyage de canapés, tapis et moquettes">Nettoyage de canapés, tapis et moquettes</option>
                <option value="Nettoyage et entretien de villas">Nettoyage et entretien de villas</option>
                <option value="Mise à disposition de femmes de ménage">Mise à disposition de femmes de ménage</option>
                <option value="Entretien régulier de bureaux et locaux">Entretien régulier de bureaux et locaux professionnels</option>
                <option value="Nettoyage de façades et Alucobond">Nettoyage de façades et Alucobond</option>
                <option value="Nettoyage de vitrines et enseignes commerciales">Nettoyage de vitrines et enseignes commerciales</option>
              </select>
            </label>
            <label>Type d&apos;établissement / Propriété
              <select name="business" defaultValue="" required>
                <option value="" disabled>Sélectionnez</option>
                <option>Magasin / Boutique commerciale</option>
                <option>Villa / Résidence</option>
                <option>Maison / Appartement</option>
                <option>Chantier / Logement après travaux</option>
                <option>Showroom / Espace commercial</option>
                <option>Restaurant / Café</option>
                <option>Bureau / Siège d&apos;entreprise</option>
                <option>Toiture solaire industrielle / Hangar</option>
                <option>Clinique / Salle de sport</option>
                <option>Autre établissement</option>
              </select>
            </label>
            <label>Ville
              <select name="city" defaultValue="" required autoComplete="address-level2">
                <option value="" disabled>Choisissez votre ville</option>
                {serviceAreas.map((area) => <option key={area}>{area}</option>)}
                <option>Autre ville à proximité</option>
              </select>
            </label>
            <label>Quartier / Localisation
              <input name="location" type="text" placeholder="Ex. Maârif, Sidi Maârouf, Ville Verte…" required autoComplete="address-level3" />
            </label>
            <label>Message / Précisions <small>(facultatif)</small>
              <textarea name="message" rows={3} placeholder="Surface, pièces, tâches, fréquence, dimensions ou conditions d’accès…" />
            </label>
            <button id="quote_form_submit" className="button button-primary form-submit" type="submit">
              Recevoir mon devis sur WhatsApp <Send size={18} />
            </button>
            <p className="form-note">
              <ShieldCheck size={14} /> Vous pourrez relire le message avant de l’envoyer dans WhatsApp.
            </p>
          </form>
        </div>
      </section>

      <section className="faq section" aria-labelledby="faq-title">
        <div className="shell">
          <div className="section-heading centered">
            <p className="eyebrow blue">QUESTIONS FRÉQUENTES</p>
            <h2 id="faq-title">Questions sur les services VITRIX</h2>
            <p>Les informations utiles avant de demander une prestation de nettoyage.</p>
          </div>
          <div className="faq-grid">
            <article>
              <h3>Quels services de nettoyage propose VITRIX ?</h3>
              <p>Vous pouvez demander un ménage, une fin de chantier, un entretien de villa ou de locaux, ainsi que le nettoyage de vitres, façades, enseignes, textiles et panneaux solaires.</p>
            </article>
            <article>
              <h3>Dans quelles villes intervenez-vous ?</h3>
              <p>Les demandes sont étudiées à Casablanca, Bouskoura, Dar Bouazza, Tamaris, Nouaceur, Médiouna, Tit Mellil, Mohammédia, Aïn Harrouda et Daroua, selon le service et les disponibilités.</p>
            </article>
            <article>
              <h3>Que faut-il envoyer pour un devis ?</h3>
              <p>Indiquez votre ville, le service demandé et les dimensions approximatives. Si l’accès est compliqué, envoyez une photo prise depuis un endroit sûr. Consultez le <a href="/conseils-nettoyage-casablanca">guide de préparation du devis</a> pour les détails propres à chaque service.</p>
            </article>
            <article>
              <h3>Peut-on demander un passage ponctuel ou régulier ?</h3>
              <p>Oui. Indiquez la fréquence souhaitée dans votre demande. VITRIX vous confirme ensuite les tâches, le périmètre et les possibilités de passage.</p>
            </article>
            <article>
              <h3>Où consulter les avis clients ?</h3>
              <p>Les avis authentiques sont disponibles sur la <a href="https://maps.app.goo.gl/xduL87J6SuBMxeX58" target="_blank" rel="noreferrer">fiche Google Maps de VITRIX</a>.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="final-cta section">
        <div className="shell final-inner">
          <div>
            <p className="eyebrow">CASABLANCA ET ENVIRONS</p>
            <h2>Un besoin de nettoyage pour votre logement ou votre activité&nbsp;?</h2>
          </div>
          <div className="final-actions">
            <a id="whatsapp_click_final" className="button button-green" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <MessageCircle size={20} /> Devis WhatsApp
            </a>
            <a id="phone_click_final" className="button button-outline-white" href={`tel:${PHONE_LINK}`}>
              <Phone size={19} /> Appeler maintenant
            </a>
          </div>
        </div>
      </section>


      <nav className="mobile-sticky" aria-label="Contact rapide">
        <a id="whatsapp_click_sticky" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          <MessageCircle size={20} /> Devis WhatsApp
        </a>
        <a id="phone_click_sticky" href={`tel:${PHONE_LINK}`}>
          <Phone size={19} /> Appeler
        </a>
      </nav>
    </main>
  );
}
