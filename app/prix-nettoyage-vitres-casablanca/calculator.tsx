"use client";

import { useRef, useState, type ReactNode } from "react";
import { amountTtc, estimateTtc, fields, plans, pricing, quoteUrl, type Selection } from "./options";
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
  const estimate = complete ? estimateTtc(selection) : null;
  return <>
    <section id="forfaits">
      <h2>Six formules de nettoyage de vitres</h2>
      <p>Les formules couvrent l’entretien courant des faces intérieures et extérieures accessibles, selon le périmètre confirmé au devis.</p>
      <div className={styles.grid}>{plans.map((plan, index) => <article className={styles.card} key={plan.id}>
        {images[index]}
        <div><h3>{plan.name}</h3><p>{plan.description}</p><p><strong>À partir de {amountTtc(pricing.base[plan.id])}</strong></p>
          <button type="button" className="button button-white" onClick={() => {
            setSelection(previous => ({ ...previous, plan: plan.id }));
            first.current?.focus();
          }}>Choisir {plan.name}</button>
        </div>
      </article>)}</div>
    </section>
    <section className={styles.quote} id="demande">
      <h2>Préparer mon estimation</h2>
      <p>Renseignez les cinq étapes pour obtenir une estimation TTC. Les avantages liés à la fréquence restent à confirmer sur devis.</p>
      <div className={styles.fields}>{fields.map(({ key, title, options }, index) => <label key={key}>
        {index + 1}. {title}
        <select ref={index === 0 ? first : undefined} value={selection[key]} onChange={event => setSelection({ ...selection, [key]: event.target.value })}>
          <option value="">Sélectionner</option>
          {options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>)}
      {selection.zone === "other" && <label>Votre ville<input autoComplete="address-level2" value={locality} maxLength={100} onChange={event => setLocality(event.target.value)} /></label>}</div>
      <p role="status">{complete ? (estimate === null ? "Cette demande nécessite une étude personnalisée." : <><strong>Estimation indicative : {amountTtc(estimate)}</strong>. Montant à confirmer selon le volume et les conditions réelles.</>) : "Renseignez les cinq étapes pour préparer votre demande."}</p>
      {complete && <a id="whatsapp_click_tarifs" className="button button-green" href={quoteUrl(selection, locality)} onClick={trackQuoteClick} target="_blank" rel="noreferrer">Confirmer mon devis sur WhatsApp</a>}
      <p>Joignez quelques photos des vitrages dans WhatsApp, prises depuis un endroit sûr, pour confirmer le périmètre et le prix.</p>
    </section>
  </>;
}
