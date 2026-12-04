import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./service.module.css";

const links = [
  ["/", "Accueil"],
  ["/#nos-services", "Services"],
  ["#realisations", "Réalisations"],
  ["#demande", "Contact"],
] as const;

export const phone = "tel:+212705540864";
export const whatsapp = "https://wa.me/212705540864?text=" + encodeURIComponent("Bonjour VITRIX, je souhaite un devis pour un nettoyage de vitres.");
export const reviews = "https://maps.app.goo.gl/xduL87J6SuBMxeX58";

function Navigation({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav aria-label={mobile ? "Navigation mobile" : "Navigation principale"} className={mobile ? undefined : "home-nav"}>
      {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
    </nav>
  );
}

function Brand() {
  return <a href="/" className="brand" aria-label="Accueil VITRIX"><Image src="/vitrix-logo-transparent.png" className="brand-logo" width={900} height={166} alt="VITRIX" /></a>;
}

export function ServiceLayout({ children }: { children: ReactNode }) {
  return (
    <main className={styles.page}>
      <header className={`topbar shell home-topbar ${styles.header}`}>
        <Brand />
        <Navigation />
        <details className={styles.mobileMenu}><summary><span aria-hidden="true">☰</span> Menu</summary><Navigation mobile /></details>
        <div className="header-actions">
          <a className="phone-link" href={phone}>07 05 54 08 64</a>
          <a className="button button-sm button-green" href={whatsapp} target="_blank" rel="noreferrer">Devis WhatsApp</a>
        </div>
      </header>
      {children}
      <footer><div className="shell footer-inner"><Brand /><p>Nettoyage professionnel pour particuliers et entreprises.</p><a href="/conseils-nettoyage-casablanca">Préparer un devis de nettoyage</a></div></footer>
      <nav className="mobile-sticky" aria-label="Contact rapide"><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a><a href={phone}>Appeler</a></nav>
    </main>
  );
}

export function ServiceSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className={styles.section} id={id} aria-labelledby={id + "-title"}>
      <div className="shell">
        <h2 id={id + "-title"}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function ServiceImage({ photo, caption, enlarge = false }: { photo: { src: string; alt: string }; caption: string; enlarge?: boolean }) {
  const image = <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 599px) 92vw, (max-width: 1023px) 47vw, 380px" loading="lazy" />;
  return (
    <figure className={styles.figure}>
      {enlarge ? <a className={styles.photo} href={photo.src} target="_blank" rel="noreferrer" aria-label={`Agrandir : ${caption} (nouvel onglet)`}>{image}</a> : <div className={styles.photo}>{image}</div>}
      <figcaption>{caption}{enlarge && <span> · Agrandir</span>}</figcaption>
    </figure>
  );
}
