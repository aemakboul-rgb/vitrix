import { ArticleLayout, ArticleSteps, articleMetadata } from "../editorial/article-layout";
import styles from "../editorial/article.module.css";

const data = {
  path: "/nettoyer-vitres-sans-traces",
  title: "Comment nettoyer les vitres sans traces ? | VITRIX",
  headline: "Comment nettoyer les vitres sans laisser de traces ?",
  description: "Découvrez comment nettoyer vos vitres sans traces : matériel, produits, méthode à la raclette, astuces et erreurs à éviter. Guide pratique VITRIX.",
  image: {
    src: "/vitres-casablanca/baie-vitree-raclette.webp",
    alt: "Passage de la raclette sur une baie vitrée savonnée, depuis la terrasse",
    width: 774,
    height: 1450,
  },
  imageCaption: "Passage de la raclette lors d’une intervention VITRIX.",
  dateModified: "2026-12-06",
};

const contents = [
  ["traces", "Pourquoi les traces restent"],
  ["materiel", "Le matériel et les produits"],
  ["methode", "La méthode à la raclette"],
  ["sans-raclette", "Nettoyer une vitre sans raclette"],
  ["baie-vitree", "Nettoyer une grande baie vitrée"],
  ["depots", "Enlever les traces persistantes"],
  ["erreurs", "Les erreurs à éviter"],
  ["frequence", "À quelle fréquence laver les vitres"],
  ["professionnel", "Quand faire appel à un professionnel"],
  ["faq", "Questions fréquentes"],
] as const;

const faq = [
  ["Comment nettoyer des vitres très sales sans traces ?", "Faites deux passes. Retirez d’abord la poussière et les grains avec de l’eau propre et un chiffon doux, sans frotter à sec. Changez l’eau et rincez le mouilleur avant de laver à nouveau puis de sécher les bords."],
  ["Quel produit utiliser pour laver les vitres ?", "Pour du verre ordinaire, utilisez de l’eau tiède avec une petite quantité de liquide vaisselle doux, ou un produit compatible avec le vitrage. Suivez la notice du fabricant pour les revêtements et films."],
  ["Peut-on nettoyer les vitres avec du vinaigre blanc ?", "Sur du verre ordinaire, seulement si la notice l’autorise. Sur un vitrage traité, un film de protection ou un support inconnu, utilisez le produit recommandé par le fabricant. Ne mélangez jamais le vinaigre à de l’eau de Javel."],
  ["Pourquoi ma raclette laisse-t-elle des traces ?", "Une ligne qui revient au même endroit signale souvent une saleté ou une entaille sur la lame. Rincez-la, contrôlez le bord et remplacez la lame si elle est abîmée. Essuyez-la entre les passages."],
  ["Pourquoi éviter de laver les vitres en plein soleil ?", "Sur un verre chaud, la solution sèche avant d’être retirée et laisse des marques. Attendez que la vitre soit à l’ombre et refroidisse, puis travaillez par panneaux."],
  ["Comment nettoyer une baie vitrée difficilement accessible ?", "Nettoyez seulement les faces accessibles depuis une surface stable. Si une face exige de vous pencher dehors, de franchir un garde-corps ou de travailler en hauteur, faites évaluer l’accès par un professionnel."],
] as const;

export const metadata = articleMetadata(data);

export default function Page() {
  return (
    <ArticleLayout data={data} intro="Pour laver une vitre sans traces, travaillez sur du verre frais, utilisez peu de produit et retirez l’eau avant qu’elle sèche. Voici comment adapter cette méthode à une fenêtre, une grande baie ou un vitrage protégé." contents={contents}>
      <section id="traces">
        <h2>Pourquoi des traces restent sur les vitres</h2>
        <p>Un voile uniforme peut venir d’un excès de produit ou d’une eau de lavage sale. Des lignes répétées indiquent souvent une lame encrassée. Une coulure qui repart du haut après le lavage peut venir du cadre ou du joint resté mouillé.</p>
      </section>
      <section id="materiel">
        <h2>Le matériel et les produits à utiliser</h2>
        <h3>Raclette, mouilleur, microfibres et seau</h3>
        <p>Choisissez une raclette dont la lame est souple et intacte, un mouilleur doux et un seau d’eau propre. Gardez une microfibre pour les cadres et une autre, sèche, pour les finitions. Un chiffon doux peut remplacer le mouilleur sur une petite vitre.</p>
        <h3>Choisir un produit compatible</h3>
        <p>Sur un vitrage ordinaire, commencez par de l’eau tiède et un peu de liquide vaisselle doux. Pour un film de protection, un verre traité ou un film récemment posé, vérifiez le produit et les outils autorisés, ainsi que le délai d’entretien indiqué. Les <a href="https://parts.andersenwindows.com/items_Care_GlassClean.html">conseils d’entretien des vitrages Andersen</a> et les <a href="https://multimedia.3m.com/mws/media/421084O/prestige-spec-data-sheet-csi-format.pdf#page=2">consignes pour les films 3M Prestige</a> illustrent pourquoi il faut consulter la notice propre au support.</p>
      </section>
      <section id="methode">
        <h2>La méthode à la raclette en quatre étapes</h2>
        <ArticleSteps steps={[
          ["Préparez le cadre", "Dépoussiérez le cadre et le rebord avec un chiffon dédié. Retirez les grains visibles sur le verre en les humidifiant, sans les faire glisser sous la lame."],
          ["Mouillez un panneau à la fois", "Répartissez la solution sur toute la surface avec le mouilleur. Limitez la zone de travail à ce que vous pouvez essuyer avant séchage."],
          ["Passez la raclette du haut vers le bas", "Maintenez une pression légère et régulière. Faites légèrement chevaucher les bandes et essuyez la lame entre les passages."],
          ["Séchez les bordures", "Passez une microfibre sèche le long des joints, puis sur le rebord du bas. Vérifiez la vitre de côté une fois sèche."],
        ]} />
        <aside className={styles.tip}><strong>Conseil VITRIX</strong><p>Pliez la microfibre en quatre et changez de face dès qu’elle est humide. Vous éviterez de remettre l’eau des bords sur le verre.</p></aside>
      </section>
      <section id="sans-raclette">
        <h2>Comment nettoyer une vitre sans raclette</h2>
        <p>Sur une petite surface accessible, lavez avec une microfibre légèrement humide et retirez l’eau avec une seconde microfibre sèche. Retournez le chiffon dès qu’il s’humidifie et changez-le s’il commence à étaler l’eau.</p>
      </section>
      <section id="baie-vitree">
        <h2>Comment nettoyer une grande baie vitrée</h2>
        <p>Travaillez depuis un sol stable, panneau par panneau. Commencez par le haut des surfaces que vous atteignez facilement, puis par les faces accessibles côté intérieur et terrasse. Posez un chiffon au pied de la baie pour recueillir l’eau et séchez le rail en dernier.</p>
      </section>
      <section id="depots">
        <h2>Comment enlever les traces persistantes</h2>
        <p>Pour un voile de savon, testez un rinçage à l’eau claire sur une petite zone. Des auréoles minérales, un résidu d’adhésif et une rayure demandent des réponses différentes. Si le dépôt résiste, identifiez le support et consultez sa notice avant de changer de produit. Évitez les lames, éponges abrasives et poudres à récurer.</p>
      </section>
      <section id="erreurs">
        <h2>Les erreurs courantes et leurs solutions</h2>
        <div className={styles.tableWrap}><table className={styles.table}>
          <thead><tr><th scope="col">Erreur</th><th scope="col">Solution</th></tr></thead>
          <tbody>
            <tr><td>Laver une vitre chaude en plein soleil</td><td>Attendre l’ombre et le refroidissement du verre.</td></tr>
            <tr><td>Utiliser trop de produit</td><td>Réduire la dose et renouveler l’eau lorsqu’elle se trouble.</td></tr>
            <tr><td>Réutiliser le chiffon des cadres sur le verre</td><td>Réserver une microfibre propre au vitrage.</td></tr>
            <tr><td>Frotter un dépôt à sec</td><td>Humidifier les grains et suivre les consignes du fabricant.</td></tr>
          </tbody>
        </table></div>
      </section>
      <section id="frequence">
        <h2>À quelle fréquence nettoyer ses vitres</h2>
        <p>Adaptez la fréquence aux dépôts visibles et à l’usage. Une porte manipulée chaque jour et une baie exposée aux embruns peuvent se salir plus vite qu’une fenêtre abritée. Si vous gérez un commerce, séparez les retouches sur les portes du <a href="/nettoyage-vitrines-magasins-casablanca">lavage complet des vitrines</a>.</p>
      </section>
      <section id="professionnel">
        <h2>Quand faire appel à une entreprise professionnelle</h2>
        <p>Faites évaluer les vitrages fixes à l’étage, les faces extérieures inaccessibles ou les dépôts persistants sur un support fragile. Pour un devis, indiquez le nombre de panneaux, les faces à traiter et l’accès. Une photo prise depuis le sol aide à situer la difficulté. Renseignez les conditions d’accès pour <a href="/prix-nettoyage-vitres-casablanca#demande">estimer le prix de votre nettoyage</a>.</p>
        <p>Consultez nos interventions de <a href="/nettoyage-vitres-casablanca">nettoyage de vitres à Casablanca</a>, <a href="/nettoyage-vitres-bouskoura">à Bouskoura</a> et <a href="/nettoyage-vitres-dar-bouazza">à Dar Bouazza</a>, ou revenez au <a href="/conseils-nettoyage-casablanca">guide de préparation d’un devis de nettoyage</a>.</p>
      </section>
      <section id="faq" className={styles.faq}>
        <h2>Questions fréquentes</h2>
        {faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>
    </ArticleLayout>
  );
}
