const root = "/fin-de-chantier/";

function image(name: string, width: number, height: number, alt: string, caption: string) {
  return { src: root + name + ".webp", width, height, alt, caption };
}

export const photos = {
  aspiration: image("aspiration-poussiere-chantier-vitrix", 1536, 1152, "Aspiration des poussières de chantier sur le sol d’un séjour", "Illustration du dépoussiérage après travaux"),
  machine: image("nettoyage-sol-monobrosse-fin-chantier-vitrix", 1536, 961, "Nettoyage mécanisé d’un sol à la monobrosse", "Illustration du lavage mécanisé"),
  team: image("equipe-vitrix-nettoyage-fin-de-chantier", 1109, 1536, "Équipe en tenue VITRIX devant une villa", "Illustration du service en villa"),
  building: image("villa-avant-nettoyage-fin-de-chantier", 1152, 1536, "Séjour de villa en travaux avec du matériel devant une baie vitrée", "Intérieur en travaux avant nettoyage"),
  visit: image("visite-technique-vitrages-apres-travaux-vitrix", 1536, 1161, "Visite technique VITRIX devant une baie vitrée après travaux", "Visite technique VITRIX avant devis"),
  industrial: image("nettoyage-sol-industriel-monobrosse", 1152, 1536, "Nettoyage mécanisé d’un sol en environnement industriel", "Exemple de matériel en milieu industriel"),
  pole: image("nettoyage-interieur-villa-perche", 1536, 1152, "Utilisation d’une perche dans un séjour de villa", "Exemple de nettoyage intérieur à la perche"),
  villa: image("avant-apres-nettoyage-fin-chantier-villa", 1404, 1536, "Comparaison illustrée du sol et des vitrages d’une villa avant et après nettoyage", "Sol et baies vitrées"),
  gris: image("avant-apres-sol-gris-apres-travaux", 1404, 1536, "Montage avant et après d’une pièce au sol gris", "Carrelage et seuils"),
  chambre: image("avant-apres-chambre-renovation", 1404, 1536, "Montage avant et après d’une chambre rénovée", "Chambre après rénovation"),
};

export const films = [
  { name: "terrasse", file: "avant-apres-nettoyage-terrasse-vitrix", title: "Terrasse · 26 s", description: "Le carrelage de la terrasse est montré avant puis après le nettoyage." },
  { name: "sol", file: "nettoyage-sol-local-professionnel-vitrix", title: "Sol professionnel · 8 s", description: "La caméra montre le matériel et le sol humide dans un local professionnel." },
];
