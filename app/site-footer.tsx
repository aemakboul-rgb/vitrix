import Image from "next/image";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { phone, reviews } from "./nettoyage-vitres-casablanca/service-layout";
import styles from "./site-footer.module.css";

const whatsapp = "https://wa.me/212705540864?text=" + encodeURIComponent("Bonjour VITRIX, je souhaite recevoir un devis pour un service de nettoyage.");

const serviceColumns = [
  [
    { label: "Grand ménage" },
    { label: "Nettoyage de villas et appartements" },
    { label: "Nettoyage de fin de chantier" },
    { label: "Nettoyage et entretien de bureaux" },
    { label: "Services de femme de ménage", href: "/femme-de-menage-casablanca" },
  ],
  [
    { label: "Nettoyage de vitres et baies vitrées", href: "/nettoyage-vitres-casablanca" },
    { label: "Nettoyage de vitrines et enseignes commerciales", links: [
      { label: "Nettoyage de vitrines", href: "/nettoyage-vitrines-magasins-casablanca" },
      { label: "enseignes commerciales", href: "/nettoyage-enseignes-magasins-casablanca" },
    ] },
    { label: "Nettoyage de panneaux solaires", href: "/nettoyage-panneaux-solaires-casablanca" },
    { label: "Nettoyage de façades Alucobond", href: "/nettoyage-facades-alucobond-casablanca" },
    { label: "Nettoyage de canapés, tapis et moquettes" },
  ],
] satisfies { label: string; href?: string; links?: { label: string; href: string }[] }[][];

const legalRoutes: { about?: string; legal?: string; privacy?: string } = {};

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="shell">
        <section className={styles.quote} aria-labelledby="footer-quote-title">
          <div><h2 id="footer-quote-title">Demandez votre devis de nettoyage</h2><p>Indiquez-nous la prestation souhaitée et votre quartier pour recevoir un devis gratuit.</p></div>
          <div className={styles.actions}>
            <a id="whatsapp_click_footer" className="button button-green" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> Demander un devis sur WhatsApp</a>
            <a className="button button-white" href={phone}><Phone size={18} aria-hidden="true" /> Appeler le 07 05 54 08 64</a>
          </div>
        </section>
        <div className={styles.blocks}>
          <section aria-label="VITRIX">
            <a href="/" className={styles.brand}><Image src="/vitrix-logo-transparent.png" alt="VITRIX" width={900} height={166} sizes="150px" /></a>
            <p>VITRIX est une entreprise de nettoyage professionnel à Casablanca. Nous intervenons également à Bouskoura, à Dar Bouazza et dans les environs. Du grand ménage d’une villa à l’entretien régulier de bureaux, nous proposons aux particuliers, aux entreprises et aux commerces des prestations adaptées à leurs locaux.</p>
            <div className={styles.legal}>
              <h2>Informations légales de VITRIX</h2>
              <p>L’entreprise est dirigée par Youssef Makboul, qui exerce sous le statut d’auto-entrepreneur.</p>
              <dl>
                <div><dt>ICE</dt><dd>003727121000092</dd></div>
                <div><dt>Identifiant fiscal</dt><dd>66282093</dd></div>
                <div><dt>Taxe professionnelle</dt><dd>32702639</dd></div>
                <div><dt>N° de dossier d’inscription</dt><dd>AE-250403-688758</dd></div>
              </dl>
              {legalRoutes.about && <a href={legalRoutes.about}>En savoir plus sur VITRIX <ArrowRight size={15} aria-hidden="true" /></a>}
            </div>
          </section>
          <section aria-labelledby="footer-contact">
            <h2 id="footer-contact">Contact et suivi</h2>
            <dl className={styles.contacts}>
              <div><dt>Téléphone et WhatsApp</dt><dd><a href={phone}>07 05 54 08 64</a> · <a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></dd></div>
              <div><dt>Renseignements</dt><dd><a href="mailto:contact@vitres.online">contact@vitres.online</a></dd></div>
              <div><dt>Demande de devis</dt><dd><a href="mailto:devis@vitres.online">devis@vitres.online</a></dd></div>
              <div><dt>Suivi après intervention</dt><dd><a href="mailto:qualite@vitres.online">qualite@vitres.online</a></dd></div>
            </dl>
          </section>
          <section className={styles.services} aria-labelledby="footer-services">
            <h2 id="footer-services">Nos services</h2>
            <div className={styles.serviceColumns}>{serviceColumns.map(column => <ul key={column[0].label}>
              {column.map(({ label, href, links }) => <li key={label}>{href
                ? <a href={href}>{label}</a>
                : links ? <><a href={links[0].href}>{links[0].label}</a> et <a href={links[1].href}>{links[1].label}</a></> : label}</li>)}
            </ul>)}</div>
          </section>
          <section aria-labelledby="footer-areas">
            <h2 id="footer-areas">Zones d’intervention</h2>
            <p>Casablanca · Bouskoura · Dar Bouazza</p>
            <p>Nous intervenons également à Tamaris, Nouaceur, Médiouna, Tit Mellil, Mohammedia et Aïn Harrouda.</p>
            <ul>
              <li><a href="/nettoyage-vitres-casablanca">Nettoyage de vitres à Casablanca</a></li>
              <li><a href="/nettoyage-vitres-bouskoura">Nettoyage de vitres à Bouskoura</a></li>
              <li><a href="/nettoyage-vitres-dar-bouazza">Nettoyage de vitres à Dar Bouazza</a></li>
            </ul>
          </section>
        </div>
        <div className={styles.bottom}>
          <span>© 2026 VITRIX</span>
          {legalRoutes.legal ? <a href={legalRoutes.legal}>Mentions légales</a> : <span>Mentions légales</span>}
          {legalRoutes.privacy ? <a href={legalRoutes.privacy}>Politique de confidentialité</a> : <span>Politique de confidentialité</span>}
          {reviews && <a href={reviews} target="_blank" rel="noreferrer">Lire nos avis sur Google <ArrowRight size={15} aria-hidden="true" /></a>}
          <a href="/#tarifs">Tarifs de nettoyage</a>
          <a href="/conseils-nettoyage-casablanca">Préparer un devis de nettoyage</a>
        </div>
      </div>
    </footer>
  );
}
