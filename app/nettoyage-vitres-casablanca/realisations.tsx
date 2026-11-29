"use client";

import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./realisations.module.css";

const reels = [
  { id: "DcnJ9Eqslo5", title: "Première vidéo VITRIX" },
  { id: "Ddr51OkMrsb", title: "Deuxième vidéo VITRIX" },
];

export function Realisations() {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    function update() {
      if (!element) return;
      const start = element.scrollLeft <= 2;
      const end = element.scrollWidth - element.clientWidth - element.scrollLeft <= 2;
      setEdges(previous => previous.start === start && previous.end === end ? previous : { start, end });
    }
    const resize = new ResizeObserver(update);
    resize.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, []);

  function scrollToReel(index: number) {
    const element = track.current;
    const card = element?.children[index];
    if (!element || !card) return;
    const left = element.scrollLeft + card.getBoundingClientRect().left - element.getBoundingClientRect().left;
    element.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <section className={`section ${styles.section}`} id="realisations" aria-labelledby="realisations-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="realisations-title">Nos réalisations en vidéo</h2>
        </div>
        <div ref={track} id="galerie-reels" className={styles.track} role="region" aria-labelledby="realisations-title" tabIndex={0}>
          {reels.map(reel => (
            <article key={reel.id} className={styles.card} aria-label={reel.title}>
              <iframe
                className={styles.player}
                src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                title={reel.title}
                loading="lazy"
                allow="encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              />
              <a className={styles.link} href={`https://www.instagram.com/vitrix.ma/reel/${reel.id}/`} target="_blank" rel="noreferrer" aria-label={`${reel.title} sur Instagram`}>
                Instagram <ExternalLink size={15} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        {!(edges.start && edges.end) && (
          <div className={styles.controls}>
            <button type="button" aria-controls="galerie-reels" aria-label="Vidéo précédente" disabled={edges.start} onClick={() => scrollToReel(0)}><ChevronLeft aria-hidden="true" /></button>
            <button type="button" aria-controls="galerie-reels" aria-label="Vidéo suivante" disabled={edges.end} onClick={() => scrollToReel(reels.length - 1)}><ChevronRight aria-hidden="true" /></button>
          </div>
        )}
      </div>
    </section>
  );
}
