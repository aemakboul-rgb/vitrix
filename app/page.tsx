"use client";
/* eslint-disable @next/next/no-img-element */

import { useState, type FormEvent } from "react";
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

const PHONE_DISPLAY = "07 05 54 08 64";
const PHONE_LINK = "+212705540864";
const WHATSAPP_MESSAGE =
  "Bonjour VITRIX, je souhaite recevoir un devis pour un service de nettoyage.";
const WHATSAPP_URL = `https://wa.me/${PHONE_LINK.replace(/\D/g, "")}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
const SERVICE_CARD_IMAGE_SIZES = "(max-width: 760px) calc(100vw - 28px), (max-width: 1200px) 50vw, 560px";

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

const heroServices = [
  {
    id: "menage",
    tabTitle: "Ménage & entretien",
    icon: House,
    badgeTop: "Particuliers & professionnels",
    badgeBottom: "Ponctuel ou régulier",
    image: "/femme-menage-vitrix.png",
    alt: "Professionnelle VITRIX réalisant un ménage dans une villa",
    width: 1122,
    height: 1402,
    stats: "Ménage & entretien",
    statsSub: "Maisons, villas et locaux",
  },
  {
    id: "vitrines",
    tabTitle: "Vitres & vitrines",
    icon: Store,
    badgeTop: "Vitres, baies & vitrines",
    badgeBottom: "Commerces & villas",
    image: "/nettoyage-baie-vitree-villa-vitrix.webp",
    alt: "Technicien VITRIX nettoyant la baie vitrée d’une villa",
    width: 1254,
    height: 1254,
    stats: "Vitres & vitrines",
    statsSub: "Commerces et logements",
  },
  {
    id: "facades",
    tabTitle: "Façades & enseignes",
    icon: Building2,
    badgeTop: "Nettoyage de devantures",
    badgeBottom: "Alucobond & enseignes",
    image: "/service-facades-alucobond.jpg",
    alt: "Nettoyage de façade alucobond et enseignes à Casablanca",
    width: 1200,
    height: 896,
    stats: "Façades & enseignes",
    statsSub: "Commerces et locaux",
  },
  {
    id: "solaire",
    tabTitle: "Panneaux solaires",
    icon: Sun,
    badgeTop: "Entretien photovoltaïque",
    badgeBottom: "Villas & Entreprises",
    image: "/service-panneaux-solaires.jpg",
    alt: "Nettoyage de panneaux solaires photovoltaïques à Casablanca",
    width: 1200,
    height: 896,
    stats: "Eau pure",
    statsSub: "Entretien des panneaux",
  },
];

const services: CardItem[] = [
  {
    title: "Nettoyage de vitres",
    description: "Fenêtres, baies vitrées, cloisons et surfaces vitrées de logements ou de locaux professionnels.",
    icon: Store,
    tag: "Particuliers & professionnels",
    tagType: "blue",
    links: [{ href: "/nettoyage-vitres-casablanca", label: "Voir le service" }],
  },
  {
    title: "Nettoyage de panneaux solaires",
    description: "Entretien des modules photovoltaïques selon leur état, leur nombre et les conditions d’accès.",
    icon: Sun,
    tag: "Villas & sites professionnels",
    tagType: "amber",
    accent: true,
    links: [{ href: "/nettoyage-panneaux-solaires-casablanca", label: "Voir le service" }],
  },
  {
    title: "Nettoyage de fin de chantier",
    description: "Remise en propreté après travaux pour préparer un logement, une villa ou un local avant son utilisation.",
    icon: FileCheck2,
    tag: "Sur devis",
    tagType: "green",
    links: [{ href: "#devis", label: "Demander un devis" }],
  },
  {
    title: "Grand ménage",
    description: "Nettoyage approfondi ponctuel d’une maison, d’un appartement ou d’une villa selon les pièces prioritaires.",
    icon: Sparkles,
    tag: "Intervention ponctuelle",
    tagType: "green",
    links: [{ href: "/femme-de-menage-casablanca", label: "Voir le ménage à domicile" }],
  },
  {
    title: "Canapés, tapis et moquettes",
    description: "Demande de nettoyage textile étudiée selon le type de support, ses dimensions et son état.",
    icon: GalleryVerticalEnd,
    tag: "Sur devis",
    tagType: "blue",
    links: [{ href: "#devis", label: "Décrire mon besoin" }],
  },
  {
    title: "Nettoyage et entretien de villas",
    description: "Entretien intérieur et besoins complémentaires d’une villa, avec périmètre défini avant l’intervention.",
    icon: House,
    tag: "Villas & résidences",
    tagType: "green",
    links: [{ href: "/femme-de-menage-casablanca", label: "Voir le ménage à domicile" }],
  },
  {
    title: "Mise à disposition de femmes de ménage",
    description: "Ménage à domicile ponctuel ou régulier pour maisons, appartements et villas.",
    icon: House,
    tag: "Ponctuel ou régulier",
    tagType: "green",
    links: [{ href: "/femme-de-menage-casablanca", label: "Voir le service" }],
  },
  {
    title: "Entretien de bureaux et locaux professionnels",
    description: "Passages planifiés selon les espaces, les tâches demandées et les contraintes de votre activité.",
    icon: RefreshCw,
    tag: "Entretien régulier",
    tagType: "green",
    links: [{ href: "#devis", label: "Demander un devis" }],
  },
  {
    title: "Nettoyage de façades et Alucobond",
    description: "Entretien de façades commerciales, bardages et panneaux Alucobond selon le revêtement et l’accès.",
    icon: Building2,
    tag: "Commerces & bâtiments",
    tagType: "blue",
    links: [{ href: "/nettoyage-facades-alucobond-casablanca", label: "Voir le service" }],
  },
  {
    title: "Vitrines et enseignes commerciales",
    description: "Nettoyage de vitrines, devantures, enseignes et logos pour magasins, showrooms et restaurants.",
    icon: ShoppingBag,
    tag: "Commerces",
    tagType: "blue",
    links: [
      { href: "/nettoyage-vitrines-magasins-casablanca", label: "Voir les vitrines" },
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
  const [activeHeroTab, setActiveHeroTab] = useState<number>(0);
  const ActiveHeroIcon = heroServices[activeHeroTab].icon;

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
      <header className="topbar shell">
        <Brand />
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
        <div className="hero-glow" aria-hidden="true" />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <div className="badge">Particuliers • Professionnels • Casablanca et environs</div>
            <h1 id="hero-title">
              Entreprise de nettoyage professionnel <em>à Casablanca et ses environs</em>
            </h1>
            <p className="hero-lead">
              VITRIX accompagne les particuliers et les professionnels pour le ménage, l’entretien des locaux, la fin de chantier, les vitres, les façades et les panneaux solaires.
            </p>
            <div className="hero-tags">
              <a className="hero-tag" href="/femme-de-menage-casablanca"><House size={14} /> Ménage & villas</a>
              <a className="hero-tag" href="#devis"><FileCheck2 size={14} /> Fin de chantier</a>
              <a className="hero-tag" href="/nettoyage-vitres-casablanca"><Store size={14} /> Vitres & vitrines</a>
              <a className="hero-tag highlight" href="/nettoyage-panneaux-solaires-casablanca"><Sun size={14} /> Panneaux solaires</a>
            </div>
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
              <a
                id="services_click_hero"
                className="button button-secondary"
                href="#nos-services"
              >
                Découvrir nos services
              </a>
            </div>
            <div className="trust-row" aria-label="Nos engagements">
              <span><Timer size={17} /> Créneau confirmé selon disponibilité</span>
              <span><ShieldCheck size={17} /> Particuliers et professionnels</span>
              <span><Check size={17} /> Besoin ponctuel ou entretien régulier</span>
            </div>
            <div className="hero-proof" aria-label="Points forts VITRIX">
              <span><strong>Maison</strong><small>Ménage, villas et textiles</small></span>
              <span><strong>Entreprise</strong><small>Bureaux, locaux et commerces</small></span>
              <span><strong>Sur devis</strong><small>Selon les surfaces et l’accès</small></span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-tabs" role="tablist" aria-label="Choisir un service à afficher">
              {heroServices.map((item, idx) => {
                const TabIcon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeHeroTab === idx}
                    className={`hero-tab-btn ${activeHeroTab === idx ? "active" : ""} ${item.id === "solaire" ? "tab-solaire" : ""}`}
                    onClick={() => setActiveHeroTab(idx)}
                  >
                    <TabIcon size={15} />
                    <span>{item.tabTitle}</span>
                  </button>
                );
              })}
            </div>

            <div className="image-frame">
              <Image
                key={heroServices[activeHeroTab].image}
                src={heroServices[activeHeroTab].image}
                alt={heroServices[activeHeroTab].alt}
                width={heroServices[activeHeroTab].width}
                height={heroServices[activeHeroTab].height}
                sizes="(max-width: 760px) calc(100vw - 28px), (max-width: 1200px) 50vw, 560px"
                loading="eager"
                fetchPriority={activeHeroTab === 0 ? "high" : "auto"}
                decoding="async"
              />
              <div className="image-shine" aria-hidden="true" />
              <div className="visual-badge visual-badge-top">
                {heroServices[activeHeroTab].badgeTop}
              </div>
              <div className={`visual-badge visual-badge-bottom ${heroServices[activeHeroTab].id === "solaire" ? "badge-amber" : ""}`}>
                {heroServices[activeHeroTab].badgeBottom}
              </div>
            </div>
            <div className="floating-card">
              <span className={`floating-icon ${heroServices[activeHeroTab].id === "solaire" ? "amber" : heroServices[activeHeroTab].id === "facades" ? "navy" : ""}`}>
                <ActiveHeroIcon size={20} />
              </span>
              <span>
                <strong>{heroServices[activeHeroTab].stats}</strong>
                <small>{heroServices[activeHeroTab].statsSub}</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Services phares illustrés avec les médias VITRIX existants */}
      <section className="pillars section" id="nos-services" aria-labelledby="pillars-title">
        <div className="shell">
          <div className="section-heading centered">
            <p className="eyebrow blue">SERVICES PHARES</p>
            <h2 id="pillars-title">Le nettoyage de vos espaces, du sol aux surfaces extérieures</h2>
            <p>Des prestations pour votre logement, votre commerce, vos bureaux ou vos équipements.</p>
          </div>

          <div className="pillars-grid">
            <article className="pillar-card">
              <div className="pillar-img-wrap">
                <Image
                  src="/femme-menage-vitrix.png"
                  alt="Professionnelle VITRIX réalisant un ménage dans une villa"
                  width={1122}
                  height={1402}
                  sizes={SERVICE_CARD_IMAGE_SIZES}
                />
                <span className="pillar-badge">Ménage à domicile</span>
              </div>
              <div className="pillar-body">
                <div className="pillar-header"><span className="icon-box green"><House size={22} /></span><h3>Femme de ménage</h3></div>
                <p>Ménage ponctuel ou régulier pour votre maison, appartement ou villa, avec des tâches définies avant le passage.</p>
                <ul className="pillar-features"><li><Check size={16} /> Ménage ponctuel ou régulier</li><li><Check size={16} /> Choisissez votre ville</li><li><Check size={16} /> Devis adapté à votre logement</li></ul>
                <a className="button button-sm button-green pillar-btn" href="/femme-de-menage-casablanca">Découvrir le ménage à domicile</a>
              </div>
            </article>
            {/* Service 1: Vitrines & Baies Vitrées */}
            <article className="pillar-card">
              <div className="pillar-img-wrap">
                <Image
                  src="/nettoyage-baie-vitree-villa-vitrix.webp"
                  alt="Technicien VITRIX nettoyant la baie vitrée d’une villa"
                  width={1254}
                  height={1254}
                  sizes={SERVICE_CARD_IMAGE_SIZES}
                />
                <span className="pillar-badge">Vitrines & Verres</span>
              </div>
              <div className="pillar-body">
                <div className="pillar-header">
                  <span className="icon-box"><Store size={22} /></span>
                  <h3>Nettoyage de vitres & vitrines</h3>
                </div>
                <p>Lavage des vitrines de magasins, des cloisons de bureaux et des baies vitrées de villas. Précisez les faces à nettoyer et les conditions d&apos;accès pour le devis.</p>
                <ul className="pillar-features">
                  <li><Check size={16} /> Vitrines de boutiques & commerces</li>
                  <li><Check size={16} /> Baies vitrées et cloisons vitrées</li>
                  <li><Check size={16} /> Passage ponctuel ou entretien régulier</li>
                </ul>
                <div className="pillar-actions">
                  <a className="button button-sm button-primary" href="/nettoyage-vitres-casablanca">Voir le service vitres</a>
                  <a
                    className="button button-sm button-secondary"
                    href={`https://wa.me/${PHONE_LINK.replace(/\D/g, "")}?text=${encodeURIComponent("Bonjour VITRIX, je souhaite un devis pour le nettoyage de mes vitrines / vitres.")}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={16} /> Devis vitres sur WhatsApp
                  </a>
                </div>
              </div>
            </article>

            {/* Service 2: Façades & Enseignes */}
            <article className="pillar-card">
              <div className="pillar-img-wrap">
                <Image
                  src="/service-facades-alucobond.jpg"
                  alt="Façade commerciale en Alucobond et enseigne"
                  width={1200}
                  height={896}
                  sizes={SERVICE_CARD_IMAGE_SIZES}
                />
                <span className="pillar-badge badge-navy">Façades & Enseignes</span>
              </div>
              <div className="pillar-body">
                <div className="pillar-header">
                  <span className="icon-box"><Building2 size={22} /></span>
                  <h3>Façades Alucobond & Logos</h3>
                </div>
                <p>Décrassage et rénovation complète des panneaux Alucobond, enseignes lumineuses, caissons et logos de magasins pour valoriser votre image de marque.</p>
                <ul className="pillar-features">
                  <li><Check size={16} /> Panneaux Alucobond & bardages métalliques</li>
                  <li><Check size={16} /> Enseignes lumineuses et logos 3D</li>
                  <li><Check size={16} /> Élimination des traces de pollution</li>
                </ul>
                <div className="pillar-actions">
                  <a className="button button-sm button-primary" href="/nettoyage-facades-alucobond-casablanca">Voir le nettoyage de façades</a>
                  <a
                    className="button button-sm button-secondary"
                    href={`https://wa.me/${PHONE_LINK.replace(/\D/g, "")}?text=${encodeURIComponent("Bonjour VITRIX, je souhaite un devis pour le nettoyage de ma façade commerciale / enseigne.")}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={16} /> Devis façade sur WhatsApp
                  </a>
                </div>
              </div>
            </article>

            {/* Service 3: Panneaux Solaires */}
            <article className="pillar-card pillar-card-highlight">
              <div className="pillar-img-wrap">
                <Image
                  src="/service-panneaux-solaires.jpg"
                  alt="Modules photovoltaïques installés sur un toit"
                  width={1200}
                  height={896}
                  sizes={SERVICE_CARD_IMAGE_SIZES}
                />
                <span className="pillar-badge badge-amber">Entretien photovoltaïque</span>
              </div>
              <div className="pillar-body">
                <div className="pillar-header">
                  <span className="icon-box amber"><Sun size={22} /></span>
                  <h3>Nettoyage de panneaux solaires</h3>
                </div>
                <p>Lavage à l&apos;eau pure pour retirer les poussières, le sable et les fientes, selon l&apos;état et l&apos;accès à l&apos;installation.</p>
                <ul className="pillar-features">
                  <li><Check size={16} /> Villas résidentielles, fermes & hangars</li>
                  <li><Check size={16} /> Eau déminéralisée sans produits abrasifs</li>
                  <li><Check size={16} /> Devis selon le nombre de panneaux et l&apos;accès</li>
                </ul>
                <div className="pillar-actions">
                  <a className="button button-sm button-primary" href="/nettoyage-panneaux-solaires-casablanca">Voir le nettoyage solaire</a>
                  <a
                    className="button button-sm button-secondary"
                    href={`https://wa.me/${PHONE_LINK.replace(/\D/g, "")}?text=${encodeURIComponent("Bonjour VITRIX, je souhaite un devis pour le nettoyage de mes panneaux solaires.")}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={16} /> Devis solaire sur WhatsApp
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="value-strip">
        <div className="shell value-inner">
          <p className="eyebrow">PARTICULIERS & PROFESSIONNELS</p>
          <h2>Un seul contact pour plusieurs besoins de nettoyage.</h2>
          <p>Chaque demande est étudiée selon les espaces, les surfaces, les tâches et les conditions d’accès.</p>
        </div>
      </section>

      <section className="services section" aria-labelledby="services-title">
        <div className="shell">
          <div className="section-heading section-heading-row">
            <p className="eyebrow blue">NOS SERVICES</p>
            <h2 id="services-title">Nos services de nettoyage pour particuliers et professionnels</h2>
            <p>Choisissez votre besoin. Les services disposant d’une page dédiée sont accessibles directement.</p>
          </div>
          <div className="service-grid">
            {services.map(({ title, description, icon: Icon, tag, tagType, accent, links }) => (
              <article className={`service-card ${accent ? "service-card-accent" : ""}`} key={title}>
                <div>
                  <span className={`icon-box ${tagType === "amber" ? "amber" : tagType === "green" ? "green" : ""}`}>
                    <Icon size={24} strokeWidth={1.8} />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                {tag && (
                  <span className={`service-tag ${tagType || "blue"}`}>
                    {tag}
                  </span>
                )}
                {links && (
                  <div className="service-links">
                    {links.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
                  </div>
                )}
              </article>
            ))}
          </div>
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

      <footer>
        <div className="shell footer-inner">
          <Brand />
          <p>Entreprise de nettoyage pour particuliers et professionnels à Casablanca et dans les villes environnantes.</p>
          <a href="/conseils-nettoyage-casablanca">Préparer un devis de nettoyage</a>
        </div>
      </footer>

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
