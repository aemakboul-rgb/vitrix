import Image from "next/image";
import { MessageSquare, Star } from "lucide-react";
import { ReviewControls } from "./review-controls";
import styles from "./google-selection.module.css";

type Review = { author: string; text: string; arabic?: boolean; photo?: string };

// Add only approved texts here. Photo permission is separate.
const approved: Review[] = [];
const writeReview = "https://search.google.com/local/writereview?placeid=ChIJ9c6XsD4Qa2wRFrtkcU4667g";

export function GoogleSelection({ reviewsUrl }: { reviewsUrl: string }) {
  return <div className={styles.panel}>
    <div className={styles.top}>
      <span><MessageSquare aria-hidden="true" />{approved.length ? "Sélection d’avis Google" : "Avis clients sur Google"}</span>
      {approved.length > 1 && <ReviewControls />}
    </div>
    {approved.length > 0 ? <div id="avis-google" className={styles.cards} role="region" aria-label="Avis Google" tabIndex={0}>
      {approved.map(({ author, text, arabic, photo }) => (
        <figure key={author}>
          <figcaption>
            <span className={styles.avatar} aria-hidden="true">{author.split(" ").map(word => word[0]).join("").toUpperCase()}</span>
            <div><strong>{author}</strong><small>Google</small></div>
          </figcaption>
          <div className={styles.stars} role="img" aria-label="5 sur 5">
            {[1,2,3,4,5].map(i => <Star key={i} size={18} fill="currentColor" aria-hidden="true" />)}
          </div>
          <blockquote lang={arabic ? "ar" : "fr"} dir={arabic ? "rtl" : "ltr"}>{text}</blockquote>
          {photo && <Image src={photo} width={900} height={397} sizes="(min-width: 900px) 360px, 92vw"
            loading="lazy" alt="Photographie de vitrages publiée par un client VITRIX." />}
        </figure>
      ))}
    </div> : <p>Découvrez les expériences de nos clients ou partagez votre avis après une intervention.</p>}
    <div className={styles.actions}>
      <a className="button button-primary" href={reviewsUrl} target="_blank" rel="noreferrer">Voir tous nos avis Google</a>
      <a className="button button-white" href={writeReview} target="_blank" rel="noreferrer">Laisser un avis</a>
    </div>
  </div>;
}
