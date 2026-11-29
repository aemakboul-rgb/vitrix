"use client";

import Script from "next/script";
import { ExternalLink, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./realisations.module.css";

const reels = [
  { id: "DcnJ9Eqslo5", title: "Première vidéo VITRIX", url: "https://www.instagram.com/vitrix.ma/reel/DcnJ9Eqslo5/" },
  { id: "Ddr51OkMrsb", title: "Deuxième vidéo VITRIX", url: "https://www.instagram.com/vitrix.ma/reel/Ddr51OkMrsb/" },
] as const;

function processInstagramEmbeds() {
  const instagram = (window as Window & { instgrm?: { Embeds?: { process: () => void } } }).instgrm;
  instagram?.Embeds?.process();
}

function InstagramEmbed({ reel }: { reel: (typeof reels)[number] }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const post = document.createElement("blockquote");
    post.className = "instagram-media";
    post.dataset.instgrmPermalink = `https://www.instagram.com/reel/${reel.id}/`;
    post.dataset.instgrmVersion = "14";
    const link = document.createElement("a");
    link.href = reel.url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = "Si la vidéo ne s’affiche pas, ouvrez-la sur Instagram.";
    post.append(link);

    // Instagram replaces this blockquote. React only manages its parent.
    host.replaceChildren(post);
    processInstagramEmbeds();
    return () => host.replaceChildren();
  }, [reel]);

  return (
    <>
      <div ref={hostRef} className={styles.embed} />
      <Script src="https://www.instagram.com/embed.js" strategy="afterInteractive" onReady={processInstagramEmbeds} />
    </>
  );
}

export function Realisations() {
  const [activeReel, setActiveReel] = useState<string | null>(null);

  return (
    <section className={`section ${styles.section}`} id="realisations" aria-labelledby="realisations-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="realisations-title">Nos réalisations en vidéo</h2>
        </div>
        <div className={styles.grid}>
          {reels.map((reel) => {
            const isActive = activeReel === reel.id;
            const playerId = `realisation-${reel.id}`;

            return (
              <article key={reel.id} className={styles.card}>
                <div className={styles.header}>
                  <div><p>Reel Instagram</p><h3>{reel.title}</h3></div>
                  <button
                    className={styles.play}
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={playerId}
                    aria-label={`${isActive ? "Masquer" : "Afficher"} : ${reel.title}`}
                    onClick={() => setActiveReel(isActive ? null : reel.id)}
                  >
                    {isActive ? "Masquer" : <><Play size={18} aria-hidden="true" /> Voir la vidéo</>}
                  </button>
                </div>
                <div id={playerId} hidden={!isActive}>
                  {isActive && <InstagramEmbed reel={reel} />}
                </div>
                <a
                  className={styles.link}
                  href={reel.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Ouvrir sur Instagram : ${reel.title}`}
                >
                  Ouvrir sur Instagram <ExternalLink size={15} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
