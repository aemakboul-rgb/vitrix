import Image from "next/image";
import { EvidenceClip } from "./evidence-clip";
import { caseStudies, type CaseId } from "./cases";
import shared from "../nettoyage-vitres-casablanca/service.module.css";
import styles from "./evidence.module.css";

type Evidence = {
  image?: { src: string; alt: string; caption: string };
  document?: string;
};

const evidence: Record<CaseId, Evidence> = {
  C01: { document: "exemple-reconstitue-bureau-ain-sebaa.pdf" },
  C02: {
    image: { src: "/fin-de-chantier/villa-avant-nettoyage-fin-de-chantier.webp", alt: "Séjour de villa avec des outils et des résidus avant le nettoyage", caption: "État du séjour avant intervention." },
    document: "exemple-reconstitue-villa-dar-bouazza.pdf",
  },
  C03: {
    image: { src: "/preuves-vitrix/vitrage-visite-technique-villa.webp", alt: "Baie vitrée encrassée et seuil lors d’une visite technique", caption: "Vitrages examinés lors de la visite technique." },
    document: "exemple-reconstitue-vitrages-dar-bouazza.pdf",
  },
  C04: {
    image: { src: "/preuves-vitrix/installation-photovoltaique.webp", alt: "Rangées de panneaux photovoltaïques sur une toiture", caption: "Installation concernée par l’intervention." },
  },
};

export function CaseStudies({
  ids,
  currentPath,
  title = "Exemples de prestations et tarifs réalisés",
}: {
  ids: readonly CaseId[];
  currentPath: string;
  title?: string;
}) {
  return (
    <section className={shared.section} id="exemples-vitrix" aria-labelledby="exemples-vitrix-title">
      <div className="shell">
        <h2 id="exemples-vitrix-title">{title}</h2>
        <p className={styles.intro}>Les montants correspondent aux interventions décrites. Votre devis dépend du bien, de son état et des tâches demandées.</p>
        {ids.some(id => evidence[id].document) && <p className={styles.intro}>Les PDF sont des documents reconstitués à titre illustratif à partir de prestations historiques. Ils ne constituent ni des devis originaux signés, ni des factures, ni des engagements tarifaires.</p>}
        <div className={styles.cards}>
          {ids.map(id => {
            const study = caseStudies[id];
            const { image, document } = evidence[id];
            const terrace = id === "C02" && currentPath === "/societe-de-nettoyage-dar-bouazza";
            return (
              <article className={styles.card} key={id} id={"vitrix-" + id.toLowerCase()}>
                {terrace ? (
                  <EvidenceClip title="Terrasse de la villa à Dar Bouazza"
                    caption="Vue de la terrasse documentée dans le dossier de la villa. Extrait sans son."
                    poster="/preuves-vitrix/terrasse-villa-couverture.webp"
                    source="/preuves-vitrix/terrasse-villa-extrait.mp4"
                    width={640} height={262} />
                ) : image && <figure>
                  <div className={styles.caseMedia}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 94vw, (max-width: 960px) 47vw, 380px" loading="lazy" /></div>
                  <figcaption className={styles.caption}>{image.caption}</figcaption>
                </figure>}
                <div>
                  <h3>{study.title}</h3>
                  {"place" in study && <p className={styles.place}>{study.place}</p>}
                  <p>{study.summary}</p>
                  <p className={styles.amount}><strong>Montant historique</strong> · {study.historical}</p>
                  <div className={styles.links}>
                    {document && <a href={"/preuves-vitrix/" + document} aria-label={"Consulter l’exemple reconstitué (PDF) : " + study.title}>Voir l’exemple reconstitué (PDF)</a>}
                    {study.link.href !== currentPath && <a href={study.link.href}>{study.link.label}</a>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
