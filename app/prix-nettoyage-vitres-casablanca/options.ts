export const plans = [
  { id: "essentiel", name: "Appartement Essentiel", description: "Fenêtres d’un appartement, pour un entretien courant.", photo: 2 },
  { id: "confort", name: "Appartement Confort", description: "Appartement avec plusieurs fenêtres ou une baie vitrée.", photo: 0 },
  { id: "villa", name: "Villa Confort", description: "Fenêtres et baies accessibles d’une villa.", photo: 1 },
  { id: "prestige", name: "Villa Prestige", description: "Villa avec plusieurs grandes surfaces vitrées.", photo: 9 },
  { id: "bureau", name: "Bureau Pro", description: "Fenêtres et cloisons vitrées de locaux professionnels.", photo: 3 },
  { id: "vitrine", name: "Vitrine Business", description: "Vitrine et portes vitrées de magasin.", photo: 4 },
] as const;

export const fields = [
  { key: "plan", title: "Type de logement ou local", options: [...plans.map(({ id, name }) => [id, name]), ["other", "Autre type de local"]] },
  { key: "zone", title: "Localisation", options: [["casa", "Casablanca"], ["bouskoura", "Bouskoura"], ["dar", "Dar Bouazza"], ["tamaris", "Tamaris"], ["nouaceur", "Nouaceur"], ["mediouna", "Médiouna"], ["tit", "Tit Mellil"], ["mohammedia", "Mohammedia"], ["harrouda", "Aïn Harrouda"], ["other", "Autre zone"]] },
  { key: "condition", title: "État des vitrages", options: [["regular", "Entretien courant"], ["dirty", "Très sales ou calcaire important"], ["works", "Après travaux, peinture, ciment ou colle"]] },
  { key: "access", title: "Accessibilité", options: [["easy", "Vitres accessibles"], ["high", "En hauteur, avec matériel adapté"], ["hard", "Accès particulièrement difficile"]] },
  { key: "frequency", title: "Fréquence", options: [["once", "Ponctuelle"], ["monthly", "Mensuelle"], ["twice", "Deux passages par mois"], ["weekly", "Hebdomadaire"]] },
] as const;

export type Selection = Record<(typeof fields)[number]["key"], string>;

export function quoteUrl(selection: Selection, locality = "") {
  const details = fields.map(({ key, title, options }) => {
    const label = options.find(([value]) => value === selection[key])?.[1] ?? "À préciser";
    return `${title} : ${label}${key === "zone" && selection.zone === "other" && locality.trim() ? " — " + locality.trim() : ""}`;
  });
  return "https://wa.me/212705540864?text=" + encodeURIComponent([
    "Bonjour VITRIX, je souhaite un devis personnalisé pour mes vitrages.",
    ...details,
    "Je peux joindre des photos prises depuis un endroit sûr pour confirmer le devis.",
  ].join("\n"));
}
