import { caseStudies, type CaseId } from "./cases";
import styles from "../nettoyage-fin-de-chantier/works.module.css";
import shared from "../nettoyage-vitres-casablanca/service.module.css";

export function CaseStudies({
  ids,
  currentPath,
  title = "Exemples d’interventions VITRIX",
}: {
  ids: readonly CaseId[];
  currentPath: string;
  title?: string;
}) {
  return (
    <section className={shared.section} id="exemples-vitrix" aria-labelledby="exemples-vitrix-title">
      <div className="shell">
        <h2 id="exemples-vitrix-title">{title}</h2>
        <p>Les montants correspondent aux interventions décrites. Votre devis dépend du bien, de son état et des tâches demandées.</p>
        <div className={styles.cases}>
          {ids.map(id => {
            const study = caseStudies[id];
            return (
              <article className={shared.card} key={id} id={"vitrix-" + id.toLowerCase()}>
                <h3>{study.title}</h3>
                {"place" in study && <p><strong>{study.place}</strong></p>}
                <p>{study.summary}</p>
                <p><strong>Montant historique</strong> · {study.historical}</p>
                {study.link.href !== currentPath && (
                  <p><a className={styles.call} href={study.link.href}>{study.link.label}</a></p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
