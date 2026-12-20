"use client";

import Image from "next/image";
import { useId, useState } from "react";
import styles from "./evidence.module.css";

export function EvidenceClip({ title, caption, poster, source, width, height }: {
  title: string;
  caption: string;
  poster: string;
  source: string;
  width: number;
  height: number;
}) {
  const captionId = useId();
  const [playerVisible, setPlayerVisible] = useState(false);
  return (
    <figure className={width < height ? styles.clipPortrait : styles.clip}>
      <div className={styles.clipMedia} style={{ aspectRatio: width + " / " + height }}>
        {playerVisible ? (
          <video src={source} poster={poster} controls playsInline preload="none" muted width={width} height={height}
            aria-label={title} aria-describedby={captionId} />
        ) : (
          <button type="button" onClick={() => setPlayerVisible(true)} aria-label={"Afficher la vidéo. " + title}>
            <Image src={poster} alt="" fill sizes="(max-width: 760px) 90vw, 450px" loading="lazy" />
            <span className={styles.play}>▶ <span>Afficher la vidéo</span></span>
          </button>
        )}
      </div>
      <figcaption id={captionId}>{caption}</figcaption>
    </figure>
  );
}
