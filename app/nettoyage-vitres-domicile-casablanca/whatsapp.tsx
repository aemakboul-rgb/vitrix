"use client";

import { MessageCircle } from "lucide-react";
import styles from "./page.module.css";

export function ResidentialWhatsApp({ placement, href }: { href: string; placement: "residential_hero" | "residential_final" }) {
  return <a className={`button button-green ${styles.whatsapp}`} href={href} target="_blank" rel="noreferrer" onClick={() => {
    const analytics = window as Window & { dataLayer?: Record<string, string>[] };
    (analytics.dataLayer ??= []).push({ event: "whatsapp_click", placement });
  }}><MessageCircle size={18} aria-hidden="true" /> Demander un devis sur WhatsApp</a>;
}
