"use client";

import type { ReactNode } from "react";

type ContactEvent = "whatsapp_click" | "phone_click";
type AdsEvent = ContactEvent | "quote_submit";

export function trackAdsAction(event: AdsEvent, service: string, landingPage: string, placement: string) {
  const analytics = window as Window & { dataLayer?: Record<string, string>[] };
  (analytics.dataLayer ??= []).push({ event, service, landing_page: landingPage, placement });
}

export function AdsTracking({ event, service, landingPage, placement, href, className, children, label }: {
  event: ContactEvent;
  service: string;
  landingPage: string;
  placement: string;
  href: string;
  className: string;
  children: ReactNode;
  label?: string;
}) {
  return (
    <a href={href} className={className} aria-label={label}
      target={event === "whatsapp_click" ? "_blank" : undefined}
      rel={event === "whatsapp_click" ? "noopener noreferrer" : undefined}
      onClick={() => trackAdsAction(event, service, landingPage, placement)}>
      {children}
    </a>
  );
}
