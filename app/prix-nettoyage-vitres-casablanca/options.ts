export const plans = [
  { id: "essentiel", name: "Appartement Essentiel", description: "Lavage courant des fenêtres accessibles d’un appartement.", photo: 2 },
  { id: "confort", name: "Appartement Confort", description: "Pour un appartement avec plusieurs fenêtres ou une baie donnant sur le balcon.", photo: 0 },
  { id: "villa", name: "Villa Confort", description: "Entretien intérieur et extérieur des fenêtres et baies accessibles d’une villa.", photo: 1 },
  { id: "prestige", name: "Villa Prestige", description: "Pour une villa avec de grandes baies ou plusieurs pièces vitrées, selon le volume.", photo: 9 },
  { id: "bureau", name: "Bureau Pro", description: "Pour les fenêtres, portes vitrées et cloisons accessibles de vos bureaux.", photo: 3 },
  { id: "vitrine", name: "Vitrine Business", description: "Entretien de la devanture et des portes vitrées accessibles d’un commerce.", photo: 4 },
] as const;

export const pricing = {
  base: { essentiel: 290, confort: 390, villa: 490, prestige: 690, bureau: 390, vitrine: 350 },
  includedZones: ["casa", "bouskoura", "dar", "tamaris", "nouaceur", "mediouna", "tit"],
  travel: { mohammedia: 30, harrouda: 30 },
  conditionPercent: { regular: 0, dirty: 20 },
  accessPercent: { easy: 0, high: 20 },
  potentialSavings: { once: 0, monthly: 5, twice: 10, weekly: 15 },
  roundTo: 10,
} as const;

export function amountTtc(amount: number) {
  return amount + " DH TTC";
}

export const fields = [
  { key: "plan", title: "Type de logement ou local", options: [...plans.map(({ id, name }) => [id, name]), ["other", "Autre type de local"]] },
  { key: "zone", title: "Localisation", options: [["casa", "Casablanca"], ["bouskoura", "Bouskoura"], ["dar", "Dar Bouazza"], ["tamaris", "Tamaris"], ["nouaceur", "Nouaceur"], ["mediouna", "Médiouna"], ["tit", "Tit Mellil"], ["mohammedia", `Mohammedia (+${amountTtc(pricing.travel.mohammedia)})`], ["harrouda", `Aïn Harrouda (+${amountTtc(pricing.travel.harrouda)})`], ["other", "Autre zone"]] },
  { key: "condition", title: "État des vitrages", options: [["regular", "Entretien courant"], ["dirty", `Très sales ou calcaire important (+${pricing.conditionPercent.dirty} %)`], ["works", "Après travaux, peinture, ciment ou colle"]] },
  { key: "access", title: "Accessibilité", options: [["easy", "Vitres accessibles"], ["high", `En hauteur, avec matériel adapté (+${pricing.accessPercent.high} %)`], ["hard", "Accès particulièrement difficile"]] },
  { key: "frequency", title: "Fréquence", options: [["once", "Ponctuelle"], ["monthly", `Mensuelle (jusqu’à ${pricing.potentialSavings.monthly} % sur devis)`], ["twice", `Deux passages par mois (jusqu’à ${pricing.potentialSavings.twice} % sur devis)`], ["weekly", `Hebdomadaire (jusqu’à ${pricing.potentialSavings.weekly} % sur devis)`]] },
] as const;

export type Selection = Record<(typeof fields)[number]["key"], string>;

function lookup(values: Readonly<Record<string, number>>, key: string) {
  return Object.hasOwn(values, key) ? values[key] : undefined;
}

export function estimateTtc(selection: Selection) {
  const base = lookup(pricing.base, selection.plan);
  const travel = pricing.includedZones.some(zone => zone === selection.zone)
    ? 0
    : lookup(pricing.travel, selection.zone);
  const condition = lookup(pricing.conditionPercent, selection.condition);
  const access = lookup(pricing.accessPercent, selection.access);
  if (base === undefined || travel === undefined || condition === undefined || access === undefined
    || lookup(pricing.potentialSavings, selection.frequency) === undefined) return null;

  const cents = base * (100 + condition + access) + travel * 100;
  return Math.ceil(cents / (100 * pricing.roundTo)) * pricing.roundTo;
}

export function quoteUrl(selection: Selection, locality = "") {
  const estimate = estimateTtc(selection);
  const details = fields.map(({ key, title, options }) => {
    const label = options.find(([value]) => value === selection[key])?.[1] ?? "À préciser";
    return `${title} : ${label}${key === "zone" && selection.zone === "other" && locality.trim() ? " — " + locality.trim() : ""}`;
  });
  return "https://wa.me/212705540864?text=" + encodeURIComponent([
    "Bonjour VITRIX, je souhaite un devis personnalisé pour mes vitrages.",
    ...details,
    estimate === null ? "Demande de devis personnalisé." : `Estimation indicative : ${amountTtc(estimate)}, à confirmer selon le volume et les conditions réelles.`,
    "Je peux joindre des photos prises depuis un endroit sûr pour confirmer le devis.",
  ].join("\n"));
}
