import { adsMetadata, glass } from "../content";
import { GlassExperience } from "./experience";
import "./glass.css";

export const metadata = adsMetadata({
  ...glass,
  description: "Fenêtres et baies vitrées à Casablanca, Dar Bouazza et Bouskoura. Appartement à partir de 290 DH TTC, villa à partir de 490 DH TTC. Devis gratuit par téléphone ou WhatsApp.",
  hero: { ...glass.hero, src: "/media/ads-vitres/entree-apres.webp", alt: "Vitre après nettoyage" },
});

export default function Page() {
  return <GlassExperience>

<svg xmlns="http://www.w3.org/2000/svg" style={{display:"none"}} aria-hidden="true">
<symbol id="tel" viewBox="0 0 24 24"><path d="M5.3 3h3l2 5-2.2 2.1a15 15 0 0 0 6 6l2.1-2.2 5 2v3c0 1.4-1.2 2.6-2.6 2.4A18 18 0 0 1 2.8 5.6C2.6 4.2 3.9 3 5.3 3Z"/></symbol>
<symbol id="wa" viewBox="0 0 24 24"><path d="M3.9 17.3a9.8 9.8 0 1 1 3.1 3L2 22Z"/><path stroke="none" fill="currentColor" d="M8.2 6.8c.4-.2 1.2-.2 1.4.2l1 2.4q.1.4-.9 1.5c.7 1.6 2.2 2.8 3.7 3.4l1.1-1.3q.2-.3.7-.1l2.3 1.1c.3.2.2 1.5-.3 2.1-1.4 1.7-3.6 1.3-6.5-.7C7.5 13 5.3 9 8.2 6.8Z"/></symbol>
<symbol id="pin" viewBox="0 0 24 24"><path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></symbol>
<symbol id="check" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="m8 12 2.8 2.8L16.5 9"/></symbol>
<symbol id="expand" viewBox="0 0 24 24"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/></symbol>
<symbol id="apt" viewBox="0 0 24 24"><path d="M2 21h20M4 21V3h11v18m0-12h5v12M8 7h.1m3 0h.1M8 11h.1m3 0h.1M8 15h.1m3 0h.1M9 21v-2"/></symbol>
<symbol id="home" viewBox="0 0 24 24"><path d="M2 11 12 3l10 8M4 10v11h16V10M10 21v-7h4v7"/></symbol>
</svg>
<header><div className="wrap top">
<img src="/media/ads-vitres/logo.png" width="128" height="24" alt="VITRIX" />
<nav aria-label="Navigation principale">
<a href="#tarifs">Tarifs</a>
<a href="#faq">Questions fréquentes</a>
<a href="#realisations">Réalisations</a><a className="avis" href="#avis"><svg viewBox="0 0 24 24" aria-hidden="true" className="g"><path fill="#4285f4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6a5.1 5.1 0 0 1-2.2 3.4l3.5 2.7c2.1-2 3.3-4.7 3.3-8.1Z"/><path fill="#34a853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-3.9 2.6-8.5.6-9.9-3.5l-3.7 2.8A11 11 0 0 0 12 23Z"/><path fill="#fbbc05" d="M5.9 14.1a6.7 6.7 0 0 1 0-4.2L2.2 7.1a11 11 0 0 0 0 9.8Z"/><path fill="#ea4335" d="M5.9 9.9c1.4-4.2 6.5-5.9 10-2.6L19.1 4C13.5-1.2 5.4.9 2.2 7.1Z"/></svg>Avis clients</a>
</nav>
<a className="headtel" href="tel:+212705540864"><svg><use href="#tel"/></svg>07 05 54 08 64</a>
</div></header>
<main>
<section className="wrap hero" aria-labelledby="titre">
<div className="intro">
<p className="place"><svg><use href="#pin"/></svg>Casablanca <b>·</b> Dar Bouazza <b>·</b> Bouskoura</p>
<h1 id="titre">Nettoyage de vitres <span>à domicile</span></h1>
<p className="desc">Lavage des deux faces accessibles de vos fenêtres et baies vitrées.</p>
<a href="#avis" className="score"><svg viewBox="0 0 24 24" aria-hidden="true" className="g"><path fill="#4285f4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6a5.1 5.1 0 0 1-2.2 3.4l3.5 2.7c2.1-2 3.3-4.7 3.3-8.1Z"/><path fill="#34a853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-3.9 2.6-8.5.6-9.9-3.5l-3.7 2.8A11 11 0 0 0 12 23Z"/><path fill="#fbbc05" d="M5.9 14.1a6.7 6.7 0 0 1 0-4.2L2.2 7.1a11 11 0 0 0 0 9.8Z"/><path fill="#ea4335" d="M5.9 9.9c1.4-4.2 6.5-5.9 10-2.6L19.1 4C13.5-1.2 5.4.9 2.2 7.1Z"/></svg><b>4,9/5</b><span className="stars" aria-hidden="true">★★★★★</span><span>32 avis Google</span></a>
</div>
<figure>
<div className="compare">
<img className="clean" src="/media/ads-vitres/entree-apres.webp" width="564" height="890" alt="Vue dégagée sur le ciel après le nettoyage de la vitre au-dessus de la porte" fetchPriority="high" />
<img className="dirty" src="/media/ads-vitres/entree-avant.webp" width="564" height="890" alt="Traces sur la même vitre avant le passage de VITRIX" fetchPriority="high" />
<span className="label left">Avant</span><span className="label right">Après</span>
<div className="divider" aria-hidden="true"><i><svg viewBox="0 0 24 24"><path d="m9 7-5 5 5 5m6-10 5 5-5 5"/></svg></i></div>
<input type="range" min="0" max="100" defaultValue="50" aria-label="Comparer la vitre avant et après nettoyage" aria-describedby="hint" />
</div>
<figcaption id="hint">Faites glisser le curseur pour comparer</figcaption>
</figure>
<div className="offer">
<div className="prices">
<div><p><svg><use href="#apt"/></svg>Appartement</p><span className="from">À partir de</span> <strong>290 DH</strong> TTC</div>
<div><p><svg><use href="#home"/></svg>Villa</p><span className="from">À partir de</span> <strong>490 DH</strong> TTC</div>
</div>
<div className="actions" id="contact">
<a className="call" href="tel:+212705540864"><svg><use href="#tel"/></svg><span>Appeler<span className="long"> maintenant</span></span></a>
<a className="whats" href="https://wa.me/212705540864?text=Bonjour%20VITRIX%2C%20je%20souhaite%20un%20devis%20gratuit%20pour%20le%20nettoyage%20de%20mes%20vitres%20%C3%A0%20domicile." target="_blank" rel="noopener"><svg><use href="#wa"/></svg><span><span className="long">Devis </span>WhatsApp</span></a>
</div>
<p className="free"><svg><use href="#check"/></svg>Devis gratuit et sans engagement</p>

</div>
</section>
<section className="reviews" id="avis" aria-labelledby="retours"><div className="wrap">
<div className="review-head"><h2 id="retours">Les avis de nos clients</h2><div className="score"><svg viewBox="0 0 24 24" aria-hidden="true" className="g"><path fill="#4285f4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6a5.1 5.1 0 0 1-2.2 3.4l3.5 2.7c2.1-2 3.3-4.7 3.3-8.1Z"/><path fill="#34a853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-3.9 2.6-8.5.6-9.9-3.5l-3.7 2.8A11 11 0 0 0 12 23Z"/><path fill="#fbbc05" d="M5.9 14.1a6.7 6.7 0 0 1 0-4.2L2.2 7.1a11 11 0 0 0 0 9.8Z"/><path fill="#ea4335" d="M5.9 9.9c1.4-4.2 6.5-5.9 10-2.6L19.1 4C13.5-1.2 5.4.9 2.2 7.1Z"/></svg><b>4,9/5</b><span className="stars" aria-hidden="true">★★★★★</span><span>32 avis Google</span></div></div>
<div className="quotes">
<div className="review"><div className="person"><i aria-hidden="true">H</i><div><h3>HaRka Ilyass</h3><div className="stars" role="img" aria-label="5 étoiles sur 5">★★★★★</div></div><svg viewBox="0 0 24 24" aria-hidden="true" className="g"><path fill="#4285f4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6a5.1 5.1 0 0 1-2.2 3.4l3.5 2.7c2.1-2 3.3-4.7 3.3-8.1Z"/><path fill="#34a853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-3.9 2.6-8.5.6-9.9-3.5l-3.7 2.8A11 11 0 0 0 12 23Z"/><path fill="#fbbc05" d="M5.9 14.1a6.7 6.7 0 0 1 0-4.2L2.2 7.1a11 11 0 0 0 0 9.8Z"/><path fill="#ea4335" d="M5.9 9.9c1.4-4.2 6.5-5.9 10-2.6L19.1 4C13.5-1.2 5.4.9 2.2 7.1Z"/></svg></div><blockquote>«&nbsp;Bonne expérience avec VITRIX pour le nettoyage de vitres à Ville Verte. J’ai apprécié le professionnalisme et le rapport qualité-prix.&nbsp;»</blockquote></div>
<div className="review"><div className="person"><i aria-hidden="true">F</i><div><h3>Fatima Sadek</h3><div className="stars" role="img" aria-label="5 étoiles sur 5">★★★★★</div></div><svg viewBox="0 0 24 24" aria-hidden="true" className="g"><path fill="#4285f4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6a5.1 5.1 0 0 1-2.2 3.4l3.5 2.7c2.1-2 3.3-4.7 3.3-8.1Z"/><path fill="#34a853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-3.9 2.6-8.5.6-9.9-3.5l-3.7 2.8A11 11 0 0 0 12 23Z"/><path fill="#fbbc05" d="M5.9 14.1a6.7 6.7 0 0 1 0-4.2L2.2 7.1a11 11 0 0 0 0 9.8Z"/><path fill="#ea4335" d="M5.9 9.9c1.4-4.2 6.5-5.9 10-2.6L19.1 4C13.5-1.2 5.4.9 2.2 7.1Z"/></svg></div><blockquote>«&nbsp;Très content du nettoyage de mes vitres à Dar Bouazza. Une prestation professionnelle à un prix raisonnable.&nbsp;»</blockquote></div>
<div className="review"><div className="person"><i aria-hidden="true">W</i><div><h3>Wafaa Jaouhar</h3><div className="stars" role="img" aria-label="5 étoiles sur 5">★★★★★</div></div><svg viewBox="0 0 24 24" aria-hidden="true" className="g"><path fill="#4285f4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6a5.1 5.1 0 0 1-2.2 3.4l3.5 2.7c2.1-2 3.3-4.7 3.3-8.1Z"/><path fill="#34a853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-3.9 2.6-8.5.6-9.9-3.5l-3.7 2.8A11 11 0 0 0 12 23Z"/><path fill="#fbbc05" d="M5.9 14.1a6.7 6.7 0 0 1 0-4.2L2.2 7.1a11 11 0 0 0 0 9.8Z"/><path fill="#ea4335" d="M5.9 9.9c1.4-4.2 6.5-5.9 10-2.6L19.1 4C13.5-1.2 5.4.9 2.2 7.1Z"/></svg></div><blockquote>«&nbsp;Très gentil, et très professionnel, l’heure du rdv a été respectée, je recommande vivement.&nbsp;»</blockquote></div>
</div>
<a className="see" href="https://maps.app.goo.gl/xduL87J6SuBMxeX58" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true" className="g"><path fill="#4285f4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6a5.1 5.1 0 0 1-2.2 3.4l3.5 2.7c2.1-2 3.3-4.7 3.3-8.1Z"/><path fill="#34a853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-3.9 2.6-8.5.6-9.9-3.5l-3.7 2.8A11 11 0 0 0 12 23Z"/><path fill="#fbbc05" d="M5.9 14.1a6.7 6.7 0 0 1 0-4.2L2.2 7.1a11 11 0 0 0 0 9.8Z"/><path fill="#ea4335" d="M5.9 9.9c1.4-4.2 6.5-5.9 10-2.6L19.1 4C13.5-1.2 5.4.9 2.2 7.1Z"/></svg> Voir tous les avis sur Google</a>
</div></section>
<section className="wrap projects" id="realisations" aria-labelledby="portfolio">
<h2 id="portfolio">Notre équipe sur le terrain</h2>
<div className="gallery">
<button className="movie" type="button" aria-haspopup="dialog" aria-label="Voir la vidéo du nettoyage en villa, 12 secondes"><img loading="lazy" src="/media/ads-vitres/perche.webp" alt="Lavage à la perche des vitres en hauteur d’une villa" /><span className="play"><svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7Z" fill="currentColor"/></svg></span><span className="caption"><small>Vidéo · 12 s</small>Vitres en hauteur</span></button>
<button type="button" className="example" aria-haspopup="dialog" data-id="baie" aria-label="Voir avant et après · Baie vitrée sur piscine"><img loading="lazy" src="/media/ads-vitres/baie-apres.webp" alt="Baie vitrée d’une villa vue du salon" /><span className="expand"><svg><use href="#expand"/></svg></span><span className="caption"><small>Avant / Après</small>Baie vitrée sur piscine</span></button>
<button type="button" className="example" aria-haspopup="dialog" data-id="facade" aria-label="Voir avant et après · Façade vitrée"><img loading="lazy" src="/media/ads-vitres/facade-apres.webp" alt="Façade vitrée de bureaux" /><span className="expand"><svg><use href="#expand"/></svg></span><span className="caption"><small>Avant / Après</small>Façade vitrée</span></button>
</div>
</section>
<section className="pricing" id="tarifs"><div className="wrap lower">
<img className="work" loading="lazy" src="/media/ads-vitres/equipe.webp" alt="Un membre de l’équipe VITRIX nettoie une grande vitre à la raclette" />
<div><h2>Quel tarif pour chez vous&nbsp;?</h2>
<p>Choisissez votre logement pour voir les forfaits d’entretien courant.</p>
<div role="group" aria-label="Votre logement" className="choice">
<button type="button" aria-pressed="true" data-kind="appartement"><svg><use href="#apt"/></svg>Appartement</button>
<button type="button" aria-pressed="false" data-kind="villa"><svg><use href="#home"/></svg>Villa</button>
</div>
<div aria-live="polite" className="rates">
<div id="appartement">
<article><h3>Essentiel</h3><strong><span className="from">À partir de</span> 290 DH TTC</strong><p>Fenêtres accessibles pour un lavage courant.</p></article>
<article><h3>Confort</h3><strong><span className="from">À partir de</span> 390 DH TTC</strong><p>Plusieurs fenêtres ou une baie vitrée sur balcon.</p></article>
</div>
<div id="villa" hidden>
<article><h3>Confort</h3><strong><span className="from">À partir de</span> 490 DH TTC</strong><p>Fenêtres et baies accessibles de votre villa.</p></article>
<article><h3>Prestige</h3><strong><span className="from">À partir de</span> 690 DH TTC</strong><p>Grandes baies ou plusieurs pièces vitrées.</p></article>
</div>
</div>
<p className="quote">Pour préciser le prix, indiquez votre quartier et envoyez quelques photos de vos vitres sur WhatsApp.</p>
<a className="whats custom" href="https://wa.me/212705540864?text=Bonjour%20VITRIX%2C%20je%20souhaite%20un%20devis%20pour%20les%20vitres%20de%20mon%20appartement." target="_blank" rel="noopener"><svg><use href="#wa"/></svg>Demander mon devis gratuit</a>
</div>
</div></section>
<section className="wrap faq" id="faq">
<h2>Questions fréquentes</h2>
<details><summary>Comment connaître le prix exact&nbsp;?</summary><p>Le tarif dépend du nombre de vitres, de leurs dimensions, de leur état, de l’accès et de votre quartier. Appelez-nous ou envoyez vos photos sur WhatsApp pour obtenir un devis avant de réserver.</p></details>
<details><summary>Le nettoyage extérieur est-il compris&nbsp;?</summary><p>Oui, les deux faces accessibles sont incluses. Si certaines vitres sont difficiles à atteindre, précisez-le lors de votre demande pour que nous puissions évaluer l’accès.</p></details>
<details><summary>Vous déplacez-vous dans mon quartier&nbsp;?</summary><p>Nous intervenons à Casablanca, Dar Bouazza et Bouskoura. Pour les environs, indiquez-nous votre quartier afin de vérifier les possibilités de déplacement.</p></details>
<details><summary>Et pour des vitres après travaux&nbsp;?</summary><p>La peinture, la colle et le ciment demandent un traitement particulier. Un devis personnalisé est nécessaire pour ces résidus.</p></details>
</section>
</main>
<footer><div className="wrap"><b>VITRIX</b><a href="tel:+212705540864">07 05 54 08 64</a><a href="mailto:contact@vitres.online">contact@vitres.online</a><details><summary>Informations légales</summary><p>Youssef Makboul · Auto-entrepreneur<br />ICE 003727121000092 · IF 66282093<br />Taxe professionnelle 32702639<br />Dossier AE-250403-688758</p></details></div></footer>
<dialog aria-labelledby="mediaTitle"><button type="button" aria-label="Fermer" className="close">×</button><h2 id="mediaTitle"></h2><div className="zoom"></div><p className="description"></p></dialog>

  </GlassExperience>;
}
