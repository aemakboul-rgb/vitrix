"use client";

import type { FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import styles from "./service.module.css";

export function GlassQuoteForm({ cities, defaultCity = "", title = "Prix d’un nettoyage de vitres à Casablanca", messageIntro = "Bonjour VITRIX, je souhaite un devis pour un nettoyage de vitres." }: { cities: string[]; defaultCity?: string; title?: string; messageIntro?: string }) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const details = String(fields.get("details") ?? "").trim();
    const message = [
      messageIntro,
      `Ville : ${fields.get("ville")}`,
      `Quartier : ${fields.get("quartier")}`,
      `Nom : ${fields.get("nom")}`,
      `Téléphone : ${fields.get("telephone")}`,
      ...(details ? [`Précisions : ${details}`] : []),
    ].join("\n");
    window.open(`https://wa.me/212705540864?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    (window as Window & { gtag_report_conversion?: () => void }).gtag_report_conversion?.();
  }

  return (
    <section id="demande" className="section" aria-labelledby="devis-vitres">
      <div className="shell quote-grid">
        <div className="quote-copy">
          <h2 id="devis-vitres" className={defaultCity ? styles.localQuoteHeading : undefined}>{title}</h2>
          <p>Le tarif dépend du nombre et des dimensions des vitrages, des faces à laver, de l’état du verre, de la hauteur, des accès et de la fréquence souhaitée.</p>
          <p>Indiquez où se trouvent les vitres. Vous pourrez ajouter des photos et envoyer votre demande dans WhatsApp.</p>
        </div>
        <form className="quote-form" method="post" onSubmit={submit}>
          <div className="field-row">
            <label>Ville
              <select name="ville" required defaultValue={defaultCity} autoComplete="address-level2">
                <option value="" disabled>Choisissez votre ville</option>
                {cities.map(city => <option key={city}>{city}</option>)}
              </select>
            </label>
            <label>Quartier<input name="quartier" required maxLength={100} placeholder="Votre quartier" /></label>
          </div>
          <div className="field-row">
            <label>Nom<input name="nom" required autoComplete="name" maxLength={100} /></label>
            <label>Téléphone<input name="telephone" type="tel" required autoComplete="tel" maxLength={32} /></label>
          </div>
          <label>Précisions (facultatif)
            <textarea name="details" rows={3} maxLength={600} placeholder="Nombre de vitres, faces à nettoyer, hauteur…" />
          </label>
          <button className="button button-primary form-submit" type="submit">Continuer sur WhatsApp <MessageCircle size={18} aria-hidden="true" /></button>
        </form>
      </div>
    </section>
  );
}
