"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./google-selection.module.css";

function move(direction: number) {
  const list = document.getElementById("avis-google");
  if (!list || list.children.length < 2) return;
  const step = list.children[1].getBoundingClientRect().left - list.children[0].getBoundingClientRect().left;
  const end = list.scrollWidth - list.clientWidth;
  let left = list.scrollLeft + direction * step;
  if (direction > 0 && list.scrollLeft >= end - 1) left = 0;
  if (direction < 0 && list.scrollLeft <= 1) left = end;
  list.scrollTo({ left });
}

export function ReviewControls() {
  return <div className={styles.controls}>
    <button type="button" aria-controls="avis-google" aria-label="Avis précédent" onClick={() => move(-1)}><ArrowLeft /></button>
    <button type="button" aria-controls="avis-google" aria-label="Avis suivant" onClick={() => move(1)}><ArrowRight /></button>
  </div>;
}
