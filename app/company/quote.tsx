"use client";

import { useEffect, useState, type FormEvent } from "react";
import styles from "../nettoyage-fin-de-chantier/works.module.css";

type Analytics = Window & {
  dataLayer?: Record<string, string>[];
  gtag_report_conversion?: () => void;
};

function track(event: string, placement: string) {
  const browser = window as Analytics;
  (browser.dataLayer ??= []).push({ event, placement, service: "nettoyage-professionnel", landing_page: browser.location.pathname });
}

export function CompanyQuote({ city }: { city: string }) {
  const [draft, setDraft] = useState("");
  useEffect(() => {
    function onContact(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("main a") : null;
      const href = link?.getAttribute("href");
      if (!link || !href) return;
      const placement = link.closest("header") ? "header" : link.closest("section")?.id ?? "contact-rapide";
      if (href.startsWith("tel:")) track("phone_click", placement);
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", placement);
    }
    document.addEventListener("click", onContact);
    return () => document.removeEventListener("click", onContact);
  }, []);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = ["Bonjour VITRIX, je souhaite un devis de nettoyage."];
    for (const [label, value] of data.entries()) {
      const answer = String(value).trim();
      if (answer) lines.push(label + " : " + answer);
    }
    lines.push("Je peux joindre des photos des surfaces à nettoyer.");
    const url = "https://wa.me/212705540864?text=" + encodeURIComponent(lines.join("\n"));
    setDraft(url);
    window.open(url, "_blank", "noopener,noreferrer");
    track("quote_submit", "demande");
    (window as Analytics).gtag_report_conversion?.();
  }

  return (
    <form className={`quote-form ${styles.form}`} method="post" onSubmit={prepare} onChange={() => setDraft("")}>
      <div className="field-row">
        <label>Nom<input name="Nom" autoComplete="name" required maxLength={80} pattern=".*\S.*" /></label>
        <label>Téléphone<input name="Téléphone" type="tel" autoComplete="tel" required minLength={8} maxLength={24} /></label>
      </div>
      <div className="field-row">
        <label>Ville<input name="Ville" autoComplete="address-level2" defaultValue={city} required maxLength={80} pattern=".*\S.*" /></label>
        <label>Quartier<input name="Quartier" autoComplete="address-level3" required maxLength={100} pattern=".*\S.*" /></label>
      </div>
      <label>Prestation souhaitée<select name="Prestation" required defaultValue="">
        <option value="" disabled>Choisir la prestation</option>
        {["Grand ménage", "Entretien de bureaux", "Vitres et baies", "Après travaux", "Canapés et tapis", "Autre prestation"].map(service => <option key={service}>{service}</option>)}
      </select></label>
      <label>Surfaces et précisions<textarea name="Précisions" rows={3} maxLength={500} placeholder="Type de bien, superficie, accès ou date souhaitée" /></label>
      <button type="submit" className="button button-green">Préparer mon devis sur WhatsApp</button>
      <small>Vous pourrez relire le brouillon avant de l’envoyer.</small>
      {draft && <a href={draft} target="_blank" rel="noreferrer">Ouvrir mon brouillon WhatsApp</a>}
    </form>
  );
}
