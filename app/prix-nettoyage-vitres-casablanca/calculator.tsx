"use client";

import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Building2, Check, Grid2X2, House, MapPin, MessageCircle, RotateCw, Store } from "lucide-react";
import { amountTtc, estimateTtc, fields, plans, pricing, quoteUrl, type Selection } from "./options";
import styles from "./page.module.css";

const planIcons = { essentiel: Building2, confort: Building2, villa: House, prestige: House, bureau: Building2, vitrine: Store };
const inclusions = ["Entretien courant du verre", "Face intérieure accessible", "Face extérieure accessible"];

function trackQuoteClick() {
  const analytics = window as Window & { dataLayer?: Record<string, string>[] };
  (analytics.dataLayer ??= []).push({ event: "whatsapp_click", placement: "glass_pricing_calculator" });
}

// The query provides a default only. A customer’s explicit choice always wins.
const subscribeToPlan = () => () => {};
function planFromUrl() {
  const requested = new URLSearchParams(window.location.search).get("formule");
  return plans.find(plan => plan.id === requested)?.id ?? "";
}

export function Calculator({ images }: { images: ReactNode[] }) {
  const [choices, setSelection] = useState<Selection>({ plan: "", zone: "casa", condition: "", access: "", frequency: "" });
  const [locality, setLocality] = useState("");
  const requestedPlan = useSyncExternalStore(subscribeToPlan, planFromUrl, () => "");
  const selection = { ...choices, plan: choices.plan || requestedPlan };

  const heading = useRef<HTMLHeadingElement>(null);
  const complete = fields.every(({ key }) => selection[key]) && (selection.zone !== "other" || locality.trim());
  const estimate = complete ? estimateTtc(selection) : null;
  const travel = Object.entries(pricing.travel).find(([zone]) => zone === selection.zone)?.[1];
  const included = pricing.includedZones.some(zone => zone === selection.zone);
  const saving = Object.entries(pricing.potentialSavings).find(([frequency]) => frequency === selection.frequency)?.[1];
  const update = (key: keyof Selection, value: string) => setSelection(previous => ({ ...previous, [key]: value }));

  return <>
    <section id="forfaits" aria-labelledby="forfaits-title">
      <div className={styles.sectionHeading}><h2 id="forfaits-title">Choisissez votre formule</h2>
        <p>Six forfaits pour l’entretien courant des vitrages accessibles, selon le périmètre confirmé au devis.</p></div>
      <div className={styles.grid}>{plans.map((plan, index) => <article className={styles.card} id={`formule-${plan.id}`} key={plan.id}>
        {images[index]}
        <div className={styles.cardBody}>
          <h3>{plan.name}</h3>
          <p className={styles.price}><span>À partir de</span><strong>{pricing.base[plan.id]}</strong> DH TTC</p>
          <p>{plan.description}</p>
          <ul className={styles.checklist}>{inclusions.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
          <button type="button" className="button button-primary" onClick={() => {
            update("plan", plan.id);
            heading.current?.focus({ preventScroll: true });
            heading.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
          }}>Choisir {plan.name}</button>
        </div>
      </article>)}</div>
    </section>
    <section className={styles.calculator} id="demande" aria-labelledby="calculator-title">
      <div className={styles.sectionHeading}>
        <h2 id="calculator-title" ref={heading} tabIndex={-1}>Estimez votre tarif</h2>
        <p>Renseignez les cinq étapes pour obtenir une estimation TTC ou préparer un devis personnalisé.</p>
      </div>
      <div className={styles.calculatorGrid}>
        <div className={styles.fields}>{fields.map(({ key, title, options }, index) => <fieldset key={key} id={key === "frequency" ? "tarif-frequence" : undefined}>
          <legend><span>{index + 1}</span> {title}</legend>
          {key === "zone" ? <div className={styles.city}>
            <label htmlFor="tarif-zone">Ville ou zone d’intervention</label>
            <select id="tarif-zone" value={selection.zone} onChange={event => update(key, event.target.value)}>
              <option value="">Sélectionner</option>
              {options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
            {selection.zone === "other" && <label>Votre ville<input autoComplete="address-level2" value={locality} maxLength={100} onChange={event => setLocality(event.target.value)} /></label>}
          </div> : <div className={styles.choices}>{options.map(([value, label]) => {
            const Icon = key === "plan" ? (planIcons[value as keyof typeof planIcons] ?? Grid2X2) : null;
            return <label className={styles.choice} key={value}>
              <input type="radio" name={key} value={value} checked={selection[key] === value} onChange={() => update(key, value)} />
              {Icon && <Icon size={18} aria-hidden="true" />}
              <span>{label}</span>
            </label>;
          })}</div>}
        </fieldset>)}</div>
        <aside className={styles.summary} aria-labelledby="summary-title">
          <h3 id="summary-title">Votre estimation</h3>
          <div aria-live="polite" aria-atomic="true">
            {estimate !== null ? <p className={styles.result}><span>Estimation indicative</span><strong>{amountTtc(estimate)}</strong></p>
              : <p className={styles.result}><strong>{complete ? "Devis personnalisé" : "À estimer"}</strong><span>{complete ? "Cette demande nécessite une étude personnalisée." : "Complétez les cinq étapes pour afficher votre estimation."}</span></p>}
          </div>
          <ul className={styles.summaryDetails}>
            <li><MapPin size={18} aria-hidden="true" />{included ? "Déplacement inclus" : travel ? `Déplacement : +${amountTtc(travel)}` : selection.zone ? "Déplacement sur devis" : "Déplacement selon votre ville"}</li>
            <li><RotateCw size={18} aria-hidden="true" />{saving ? `Fidélité : jusqu’à ${saving} % selon devis` : "Avantage fidélité selon la fréquence"}</li>
          </ul>
          <p>Le montant est confirmé selon le volume et les conditions réelles. Les avantages fidélité sont validés au devis.</p>
          {complete && <a id="whatsapp_click_tarifs" className="button button-green" href={quoteUrl(selection, locality)} onClick={trackQuoteClick} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> Confirmer mon devis sur WhatsApp</a>}
          <p>Joignez des photos prises depuis un endroit sûr pour préciser les surfaces.</p>
        </aside>
      </div>
    </section>
  </>;
}
