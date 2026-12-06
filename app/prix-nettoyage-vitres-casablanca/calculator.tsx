"use client";

import { useRef, useState, type ReactNode } from "react";
import { fields, plans, quoteUrl, type Selection } from "./options";
import styles from "./page.module.css";

function trackQuoteClick() {
  const analytics = window as Window & { dataLayer?: Record<string, string>[] };
  (analytics.dataLayer ??= []).push({ event: "whatsapp_click", placement: "glass_pricing_calculator" });
}

export function Calculator({ images }: { images: ReactNode[] }) {
  const [selection, setSelection] = useState<Selection>({ plan: "", zone: "", condition: "", access: "", frequency: "" });
  const [locality, setLocality] = useState("");
  const first = useRef<HTMLSelectElement>(null);
  const complete = fields.every(({ key }) => selection[key]) && (selection.zone !== "other" || locality.trim());
  const custom = selection.plan === "other" || selection.zone === "other" || selection.condition === "works" || selection.access === "hard";
  return <>
    <section id="forfaits">
      <h2>Six formules de nettoyage de vitres</h2>
      <p>Les formules couvrent l’entretien courant des faces intérieures et extérieures accessibles, selon le périmètre confirmé au devis.</p>
      <div className={styles.grid}>{plans.map((plan, index) => <article className={styles.card} key={plan.id}>
        {images[index]}
        <div><h3>{plan.name}</h3><p>{plan.description}</p>
          <button type="button" className="button button-white" onClick={() => {
            setSelection(previous => ({ ...previous, plan: plan.id }));
            first.current?.focus();
          }}>Choisir {plan.name}</button>
        </div>
      </article>)}</div>
    </section>
    <section className={styles.quote} id="demande">
      <h2>Préparer mon estimation</h2>
      <p>Les montants sont communiqués sur devis. Décrivez votre besoin pour préparer votre message WhatsApp.</p>
      <div className={styles.fields}>{fields.map(({ key, title, options }, index) => <label key={key}>
        {index + 1}. {title}
        <select ref={index === 0 ? first : undefined} value={selection[key]} onChange={event => setSelection({ ...selection, [key]: event.target.value })}>
          <option value="">Sélectionner</option>
          {options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>)}
      {selection.zone === "other" && <label>Votre ville<input value={locality} maxLength={100} onChange={event => setLocality(event.target.value)} /></label>}</div>
      <p role="status">{complete ? (custom ? "Cette demande nécessite une étude personnalisée." : "Votre demande est prête à être envoyée.") : "Renseignez les cinq étapes pour préparer votre demande."}</p>
      {complete && <a id="whatsapp_click_tarifs" className="button button-green" href={quoteUrl(selection, locality)} onClick={trackQuoteClick} target="_blank" rel="noreferrer">Confirmer mon devis sur WhatsApp</a>}
      <p>Joignez quelques photos des vitrages dans WhatsApp, prises depuis un endroit sûr, pour confirmer le périmètre et le prix.</p>
    </section>
  </>;
}
