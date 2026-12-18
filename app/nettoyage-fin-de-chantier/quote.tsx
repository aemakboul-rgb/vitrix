"use client";

import { useEffect, useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import styles from "./works.module.css";

type Analytics = Window & {
  dataLayer?: Record<string, string>[];
  gtag_report_conversion?: () => void;
};

function track(event: string, placement: string) {
  const client = window as Analytics;
  (client.dataLayer ??= []).push({
    event, service: "fin-de-chantier", landing_page: window.location.pathname, placement,
  });
}

export function WorksQuote({ city, cities }: { city: string; cities: string[] }) {
  const [fallback, setFallback] = useState("");
  useEffect(() => {
    function contact(e: MouseEvent) {
      const link = e.target instanceof Element ? e.target.closest("main a") : null;
      const href = link?.getAttribute("href");
      if (!link || !href) return;
      const placement = link.closest("header") ? "header" : link.closest("section")?.id || "mobile";
      if (href.startsWith("tel:")) track("phone_click", placement);
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", placement);
    }
    document.addEventListener("click", contact);
    return () => document.removeEventListener("click", contact);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = ["Bonjour VITRIX, je souhaite un devis de nettoyage de fin de chantier."];
    for (const [label, value] of data.entries()) {
      if (String(value).trim()) lines.push(label + " : " + String(value).trim());
    }
    lines.push("Je peux joindre les photos du chantier ici.");
    const url = "https://wa.me/212705540864?text=" + encodeURIComponent(lines.join("\n"));
    setFallback(url);
    window.open(url, "_blank", "noopener,noreferrer");
    track("quote_submit", "demande");
    (window as Analytics).gtag_report_conversion?.();
  }

  return (
    <form className={`quote-form ${styles.form}`} method="post" onSubmit={submit} onChange={() => setFallback("")}>
      <div className="field-row">
        <label>Nom<input name="Nom" autoComplete="name" maxLength={80} required pattern=".*\S.*" /></label>
        <label>Téléphone<input name="Téléphone" type="tel" autoComplete="tel" required maxLength={24} minLength={8} /></label>
      </div>
      <div className="field-row">
        <label>Ville<select name="Ville" defaultValue={city} autoComplete="address-level2" required>
          <option value="" disabled>Choisir</option>
          {cities.map(name => <option key={name}>{name}</option>)}
        </select></label>
        <label>Quartier<input name="Quartier" required maxLength={100} autoComplete="address-level3" pattern=".*\S.*" /></label>
      </div>
      <div className="field-row">
        <label>Type de bien<select name="Bien" required defaultValue="">
          <option value="" disabled>Choisir</option>
          {["Appartement", "Villa ou maison", "Bureaux", "Commerce ou showroom", "Immeuble ou résidence", "Autre local"].map(name => <option key={name}>{name}</option>)}
        </select></label>
        <label>Superficie estimée (m²)<input type="number" min="1" step="any" name="Surface (m²)" placeholder="Si connue" /></label>
      </div>
      <div className="field-row">
        <label>État du chantier<select name="État" required defaultValue="">
          <option value="" disabled>Choisir</option>
          <option>Travaux en cours</option><option>Dernières finitions</option><option>Travaux terminés</option>
        </select></label>
        <label>Délai souhaité<input name="Délai souhaité" maxLength={80} placeholder="Date ou période" /></label>
      </div>
      <label>Prestations souhaitées<input name="Prestations" required pattern=".*\S.*" maxLength={240} placeholder="Sols, vitres, cuisine…" /></label>
      <label>Précisions facultatives<textarea name="Précisions" rows={2} maxLength={500} placeholder="Accès, résidus, surfaces fragiles…" /></label>
      <button type="submit" className="button button-green"><MessageCircle size={18} aria-hidden="true" />Préparer mon devis sur WhatsApp</button>
      <small>Vous pourrez relire le message et joindre vos photos avant de l’envoyer.</small>
      {fallback && <a href={fallback} target="_blank" rel="noreferrer">WhatsApp ne s’ouvre pas ? Retrouver mon message</a>}
    </form>
  );
}
