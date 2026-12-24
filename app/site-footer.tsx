import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { phone, reviews } from "./nettoyage-vitres-casablanca/service-layout";
import styles from "./site-footer.module.css";

const whatsapp = "https://wa.me/212705540864?text=" + encodeURIComponent("Bonjour VITRIX, je souhaite recevoir un devis pour un service de nettoyage.");

const legalRoutes: { about?: string; legal?: string; privacy?: string } = { about: "/notre-entreprise" };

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
            <Link href="/" prefetch={false} className={styles.brand}><Image src="/vitrix-logo-transparent.png" alt="VITRIX" width={900} height={166} sizes="150px" /></Link>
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
            <a href="/nettoyage-en-hauteur-casablanca">Nettoyage en hauteur</a>
            <div className={styles.serviceColumns}>
              <ul>
                <li>Grand ménage</li>
                <li>
                  Nettoyage de villas et appartements
                  <a href="/nettoyage-vitres-domicile-casablanca">Vitres à domicile</a>
                </li>
                <li><a href="/nettoyage-fin-de-chantier">Nettoyage de fin de chantier</a></li>
                <li>
                  Nettoyage et entretien de bureaux
                  <a href="/nettoyage-vitres-bureaux-casablanca">Vitres de bureaux</a>
                </li>
                <li><a href="/femme-de-menage-casablanca">Services de femme de ménage</a></li>
              </ul>
              <ul>
                <li>
                  <a href="/nettoyage-vitres-casablanca">Nettoyage de vitres et baies vitrées</a>
                  <a href="/nettoyage-vitres-restaurants-cafes-casablanca">Vitres de restaurants et cafés</a>
                </li>
                <li>
                  <a href="/nettoyage-vitrines-magasins-casablanca">Nettoyage de vitrines de magasins</a>
                  <a href="/nettoyage-enseignes-magasins-casablanca">Nettoyage d’enseignes commerciales</a>
                </li>
                <li><a href="/nettoyage-panneaux-solaires-casablanca">Nettoyage de panneaux solaires</a></li>
                <li><a href="/nettoyage-facades-alucobond-casablanca">Nettoyage de façades Alucobond</a></li>
                <li>Nettoyage de canapés, tapis et moquettes</li>
              </ul>
            </div>
          </section>
          <section aria-labelledby="footer-areas">
            <h2 id="footer-areas">Zones d’intervention</h2>
            <p>Casablanca · Bouskoura · Dar Bouazza</p>
            <p>Nous intervenons également à Tamaris, Nouaceur, Médiouna, Tit Mellil, Mohammedia et Aïn Harrouda.</p>
            <ul>
              <li><a href="/nettoyage-vitres-casablanca">Nettoyage de vitres à Casablanca</a></li>
              <li><a href="/societe-de-nettoyage-bouskoura">Entreprise de nettoyage à Bouskoura</a></li>
              <li><a href="/societe-de-nettoyage-dar-bouazza">Entreprise de nettoyage à Dar Bouazza et Tamaris</a></li>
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
          <Link href="/#tarifs" prefetch={false}>Tarifs de nettoyage</Link>
          <a href="/prix-nettoyage-vitres-casablanca">Tarifs du nettoyage de vitres</a>
          <a href="/conseils-nettoyage-casablanca">Préparer un devis de nettoyage</a>
        </div>
      </div>
    </footer>
  );
}
