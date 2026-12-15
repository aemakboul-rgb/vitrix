import Image from "next/image";
import { ServiceSection } from "./service-layout";
import styles from "./intervention-gallery.module.css";

const methods = [
  ["lavage-perche-hauteur", "Perche déployée depuis le sol sur une haute façade vitrée", "Atteindre les vitres hautes depuis le sol"],
  ["lavage-grande-baie", "Lavage d’une grande baie coulissante depuis la terrasse", "Laver les grands panneaux vitrés"],
  ["vitrage-interieur-professionnel", "Laveur de vitres sur un escabeau dans un couloir vitré", "Entretenir les vitrages intérieurs des bureaux"],
  ["baie-raclette-terrasse", "Raclette sur une baie savonnée côté terrasse", "Retirer l’eau à la raclette"],
];

const pairs = [
  ["vitre-haute", "Grande vitre intérieure au-dessus de la porte"],
  ["facade-vitree", "Façade vitrée côté palmier"],
  ["villa", "Baie vitrée d’angle d’une villa"],
];

function Photo({ file, alt, caption }: { file: string; alt: string; caption: string }) {
  const source = "/vitres-casablanca/" + file + ".webp";
  return <figure>
    <a href={source} target="_blank" rel="noreferrer" aria-label={`Agrandir la photo – ${alt} (nouvel onglet)`}>
      <Image src={source} alt={alt} fill loading="lazy" sizes="(max-width: 760px) 46vw, 300px" />
    </a>
    <figcaption>{caption}</figcaption>
  </figure>;
}

export function InterventionGallery() {
  return <>
    <ServiceSection id="realisations" title="Nos méthodes en intervention">
      <div className={styles.methods}>
        {methods.map(([file, alt, caption]) => <Photo key={file} {...{ file, alt, caption }} />)}
      </div>
    </ServiceSection>
    <ServiceSection id="avant-apres" title="Nos résultats avant et après nettoyage">
      <p>Chaque paire montre le même vitrage sous des angles légèrement différents. Sélectionnez une photo pour l’agrandir.</p>
      <div className={styles.results}>
        {pairs.map(([file, title]) => <article key={file}>
          <h3>{title}</h3>
          <div className={styles.pair}>
            <Photo file={file + "-avant"} alt={title + " avant le lavage"} caption="Avant" />
            <Photo file={file + "-apres"} alt={title + " après le lavage"} caption="Après" />
          </div>
        </article>)}
      </div>
    </ServiceSection>
    <ServiceSection id="video" title="Découvrez VITRIX en pleine intervention">
      <div className={styles.video}>
        <video controls playsInline preload="none" width="720" height="1280" aria-label="Intervention VITRIX sur des baies vitrées et des vitres en hauteur" aria-describedby="video-description"
          poster="/vitres-casablanca/intervention-vitrix.webp" src="/vitres-casablanca/intervention-vitrix.mp4" />
        <div>
          <p id="video-description">Dans cette vidéo sans son, suivez le lavage d’une baie coulissante côté terrasse, puis le passage de la perche sur un vitrage en hauteur. Les dernières vues montrent les reflets des palmiers sur la façade vitrée.</p>
          <a href="#demande">Demander un devis pour mes vitres →</a>
          <p>Sur Instagram · <a href="https://www.instagram.com/reel/DcnJ9Eqslo5/">Première intervention</a> · <a href="https://www.instagram.com/reel/Ddr51OkMrsb/">Deuxième intervention</a></p>
        </div>
      </div>
    </ServiceSection>
  </>;
}
