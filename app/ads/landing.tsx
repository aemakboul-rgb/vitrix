import Image from "next/image";
import { ArrowUpRight, Camera, CheckCircle2, ClipboardCheck, CalendarCheck, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { phone, reviews } from "../nettoyage-vitres-casablanca/service-layout";
import { type Landing, residentialPlans } from "./content";
import { AdsTracking } from "./ads-tracking";
import s from "./landing.module.css";

function Contact({ page, placement, call = false, label }: {
  page: Landing; placement: string; call?: boolean; label?: string;
}) {
  const href = call ? phone : "https://wa.me/" + phone.slice(5).replace("+", "") + "?text=" + encodeURIComponent(page.message.join("\n"));
  const Icon = call ? Phone : MessageCircle;
  return <AdsTracking href={href} event={call ? "phone_click" : "whatsapp_click"}
    service={page.service} landingPage={page.path} placement={placement}
    className={call ? s.call : s.whatsapp}>
    <Icon size={19} aria-hidden="true" />{label ?? (call ? "Appeler VITRIX" : page.action)}
  </AdsTracking>;
}

function AdsHeader({ page }: { page: Landing }) {
  return <header className={s.header}><div className={s.shell}>
    <Image src="/vitrix-logo-transparent.png" alt="VITRIX" width={900} height={166} className={s.logo} sizes="124px" />
    <Contact page={page} placement="header" call label="Appeler" />
  </div></header>;
}

function AdsHero({ page }: { page: Landing }) {
  return <section className={s.hero} aria-labelledby="ads-title"><div className={s.shell}>
    <div>
      <h1 id="ads-title">{page.title}</h1>
      <p className={s.hook}>{page.hook}</p>
      <p>{page.description}</p>
      {page.showPlans && <p className={s.heroPrice}>À partir de <strong>{residentialPlans[0].price}</strong></p>}
      <div className={s.actions}><Contact page={page} placement="hero" /><Contact page={page} placement="hero" call /></div>
      <ul className={s.benefits}>{page.benefits.map(item => <li key={item}><CheckCircle2 size={17} aria-hidden="true" />{item}</li>)}</ul>
    </div>
    <figure>
      <div className={s.heroPhoto}><Image src={page.hero.src} alt={page.hero.alt} fill preload sizes="(min-width: 1152px) 510px, (min-width: 800px) 43vw, 92vw" style={{ objectPosition: page.hero.position }} /></div>
      <figcaption>{page.hero.caption}</figcaption>
    </figure>
  </div></section>;
}

function AdsTrust({ page }: { page: Landing }) {
  return <section className={s.trust}><div className={s.shell}>
    <h2>VITRIX à Casablanca et environs</h2>
    <div className={s.links}>
      <a href={reviews} target="_blank" rel="noopener noreferrer"><Star size={18} aria-hidden="true" /> Lire les avis Google <ArrowUpRight size={15} aria-hidden="true" /></a>
      {page.gallery && <a href="#avant-apres"><Camera size={18} aria-hidden="true" /> Voir le résultat avant/après</a>}
    </div>
  </div></section>;
}

function AdsServices({ page }: { page: Landing }) {
  return <section className={s.section}><div className={s.shell}>
    <h2>{page.showPlans ? "Quels vitrages pouvons-nous nettoyer ?" : "La remise en état après vos travaux"}</h2>
    <div className={page.services.length === 4 ? s.four : s.three}>
      {page.services.map(({ title, text, icon: Icon }) => <article className={s.card} key={title}>
        <Icon size={24} aria-hidden="true" /><h3>{title}</h3><p>{text}</p>
      </article>)}
    </div>
  </div></section>;
}

function AdsGallery({ gallery }: { gallery: NonNullable<Landing["gallery"]> }) {
  return <section className={s.tinted} id="avant-apres"><div className={s.shell}>
    <h2>Une baie vitrée avant et après nettoyage</h2>
    <p>Deux vues de la même baie, prises sous des angles différents lors d’une intervention VITRIX.</p>
    <div className={s.gallery}>{gallery.map((photo, i) => <figure key={photo.src}>
      <div><Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 800px) 360px, 44vw" /></div>
      <figcaption>{i === 0 ? "Avant le nettoyage" : "Après le nettoyage"}</figcaption>
    </figure>)}</div>
  </div></section>;
}

function AdsPricing({ page }: { page: Landing }) {
  return <section className={s.section}><div className={s.shell}>
    <h2>{page.showPlans ? "Les forfaits appartements et villas" : "Comment votre devis est calculé"}</h2>
    {page.showPlans ? <>
      <p>Entretien courant des faces accessibles. Le devis confirme le prix selon le volume, l’état, la zone et l’accès.</p>
      <div className={s.four}>{residentialPlans.map(plan => <article key={plan.id} className={s.card}>
        <h3>{plan.name}</h3><p className={s.planPrice}>À partir de <strong>{plan.price}</strong></p><p>{plan.description}</p>
      </article>)}</div>
    </> : <p>{page.pricingNote}</p>}
    <div className={s.actions}><Contact page={page} placement="pricing" /></div>
  </div></section>;
}

function AdsProcess({ page }: { page: Landing }) {
  const steps = [
    { title: "Envoyez vos photos", Icon: Camera },
    { title: "Recevez votre devis", Icon: ClipboardCheck },
    { title: "Réservez l’intervention", Icon: CalendarCheck },
  ];
  return <section className={s.tinted}><div className={s.shell}>
    <h2>Votre devis en trois étapes</h2>
    <ol className={s.three}>{steps.map(({ title, Icon }, i) => <li className={s.card} key={title}>
      <div className={s.step}><Icon size={24} aria-hidden="true" /><span>0{i + 1}</span></div><h3>{title}</h3><p>{page.process[i]}</p>
    </li>)}</ol>
  </div></section>;
}

function AdsFAQ({ page }: { page: Landing }) {
  return <section className={s.section}><div className={s.shell}>
    <h2>Questions fréquentes</h2>
    {page.faq.map(([question, answer]) => <details className={s.faq} key={question}>
      <summary>{question}</summary><p>{answer}</p>
    </details>)}
  </div></section>;
}

function AdsFooter() {
  return <footer className={s.footer}><div className={s.shell}>
    <p><strong>VITRIX</strong> · Entreprise de nettoyage à Casablanca</p>
    <details><summary>Informations légales</summary><p>Youssef Makboul · Auto-entrepreneur · ICE 003727121000092</p>
      <p>Identifiant fiscal 66282093 · Taxe professionnelle 32702639 · N° de dossier AE-250403-688758</p></details>
    <a href="mailto:contact@vitres.online">contact@vitres.online</a>
  </div></footer>;
}

function AdsContactBar({ page }: { page: Landing }) {
  return <nav className={s.bar} aria-label="Contacter VITRIX">
    <Contact page={page} placement="sticky" call label="Appeler" />
    <Contact page={page} placement="sticky" label="WhatsApp" />
  </nav>;
}

export function AdsLanding({ page }: { page: Landing }) {
  return <div className={s.landing} data-ads-landing>
    <AdsHeader page={page} />
    <main>
      <AdsHero page={page} />
      <AdsTrust page={page} />
      <AdsServices page={page} />
      {page.gallery && <AdsGallery gallery={page.gallery} />}
      <AdsPricing page={page} />
      <AdsProcess page={page} />
      <section className={s.section}><div className={s.shell}>
        <h2>Zones d’intervention</h2>
        <ul className={s.areas}>{["Casablanca", "Dar Bouazza", "Bouskoura"].map(city => <li key={city}><MapPin size={18} aria-hidden="true" />{city}</li>)}</ul>
        <p>Dans les environs, indiquez votre quartier pour confirmer les conditions de déplacement.</p>
      </div></section>
      <AdsFAQ page={page} />
      <section className={s.final}><div className={s.shell}>
        <h2>Parlons de votre besoin</h2><p>Indiquez votre quartier et envoyez quelques photos pour préparer votre devis gratuit.</p>
        <div className={s.actions}><Contact page={page} placement="final" /><Contact page={page} placement="final" call /></div>
      </div></section>
    </main>
    <AdsFooter />
    <AdsContactBar page={page} />
  </div>;
}
