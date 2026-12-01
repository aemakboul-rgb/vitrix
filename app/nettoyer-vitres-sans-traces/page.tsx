import type { Metadata } from "next";

const path = "/nettoyer-vitres-sans-traces";
const title = "Comment nettoyer ses vitres sans laisser de traces ? | VITRIX";
const description = "La méthode pour laver une fenêtre ou une baie accessible à la raclette, sécher les bords et comprendre pourquoi des traces réapparaissent.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "article", title, description, url: path },
};

export default function Page() {
  return (
    <main className="shell section" style={{ maxWidth: 760, lineHeight: 1.75 }}>
      <nav aria-label="Fil d’Ariane"><a href="/">Accueil VITRIX</a> / Conseils vitres</nav>
      <article>
        <h1>Comment nettoyer ses vitres sans laisser de traces ?</h1>
        <p>Choisissez une fenêtre accessible depuis le sol et attendez que le verre soit à l’ombre. Sur une baie chaude, l’eau sèche parfois avant que la raclette arrive en bas. Si la baie est large, lavez un panneau à la fois.</p>
        <h2>Du cadre jusqu’au dernier passage de raclette</h2>
        <ol>
          <li><strong>Commencez par le cadre.</strong> Enlevez la poussière du haut de la fenêtre et des rebords avec un chiffon réservé à cet usage. Gardez une microfibre propre et sèche pour les finitions.</li>
          <li><strong>Mouillez le verre.</strong> Pour un vitrage ordinaire, passez un mouilleur ou un chiffon doux avec de l’eau et un peu de liquide vaisselle. Si le verre porte un film ou un traitement, suivez les consignes de son fabricant.</li>
          <li><strong>Tirez la raclette de haut en bas.</strong> Essuyez sa lame entre deux passages et faites légèrement chevaucher les bandes pour reprendre le filet d’eau qui reste sur le bord.</li>
          <li><strong>Séchez les bords.</strong> Passez un coin sec de la microfibre le long du joint, puis sur le rebord inférieur où l’eau s’accumule. Regardez la vitre de côté une fois sèche.</li>
        </ol>
        <h2>Une trace revient toujours au même endroit ?</h2>
        <p>Une ligne fine qui suit chaque passage peut venir d’une saleté sur la lame. Rincez-la et vérifiez son bord. Si un voile apparaît sur toute la surface, essayez un second passage à l’eau claire sur une petite zone, avec une microfibre propre. Une coulure qui part du haut invite plutôt à vérifier le joint et le cadre encore humides.</p>
        <h2>Et pour une baie fixe en hauteur ?</h2>
        <p>Limitez le lavage aux surfaces que vous atteignez en gardant les pieds au sol. Pour demander un devis, indiquez les faces à laver, le nombre de panneaux et l’accès extérieur. Une photo d’ensemble prise depuis le sol aide à situer la baie.</p>
        <p>VITRIX intervient notamment à Casablanca, Dar Bouazza et Bouskoura. <a href="/nettoyage-vitres-casablanca">Nettoyage de vitres à Casablanca et alentours</a>.</p>
        <a className="button button-primary" href="/nettoyage-vitres-casablanca#demande">Demander un devis pour mes vitres</a>
      </article>
    </main>
  );
}
