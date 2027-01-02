"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { trackAdsAction } from "../ads-tracking";

export function GlassExperience({children}: {children: ReactNode}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const page = root.current!;
    const find = <T extends HTMLElement = HTMLElement>(selector: string) => page.querySelector<T>(selector)!;
    const controller = new AbortController();
    const { signal } = controller;
    const actions = find("#contact");
    const dock = actions.cloneNode(true) as HTMLElement;
    dock.removeAttribute("id");
    dock.classList.add("dock");
    dock.hidden = true;
    page.append(dock);
    const observer = new IntersectionObserver(([entry]) => {
      dock.hidden = entry.boundingClientRect.bottom > 0;
    });
    observer.observe(actions);

    const slider = find<HTMLInputElement>(".compare input");
    function compare() {
      const value = Number(slider.value);
      slider.parentElement!.style.setProperty("--split", value + "%");
      slider.setAttribute("aria-valuetext", value + " % avant, " + (100-value) + " % après");
      find(".compare .left").hidden = value < 16;
      find(".compare .right").hidden = value > 84;
    }
    slider.addEventListener("input",compare,{signal});
    compare();

    const dialog = find<HTMLDialogElement>("dialog");
    const zoom = find(".zoom");
    const title = find("#mediaTitle");
    const description = find(".description");
    function clearMedia() {
      zoom.querySelector("video")?.pause();
      zoom.replaceChildren();
    }
    dialog.addEventListener("close",clearMedia,{signal});
    page.addEventListener("click",event=>{
      if (!(event.target instanceof Element)) return;
      const target = event.target;
      const link = target.closest("a");
      if (link && (link.protocol === "tel:" || link.hostname === "wa.me")) {
        const placement = link.closest("header") ? "header" : link.closest(".dock") ? "sticky" :
          link.closest("#tarifs") ? "pricing" : link.closest("footer") ? "final" : "hero";
        trackAdsAction(link.protocol === "tel:" ? "phone_click" : "whatsapp_click",
          "nettoyage-vitres", "/ads/nettoyage-vitres", placement);
      }
      const choice = target.closest<HTMLButtonElement>(".choice button");
      if (choice) {
        for (const item of page.querySelectorAll<HTMLButtonElement>(".choice button")) {
          item.setAttribute("aria-pressed", String(item === choice));
          find("#"+item.dataset.kind).hidden = item !== choice;
        }
        const home = choice.dataset.kind === "villa" ? "ma villa" : "mon appartement";
        const url = "https://wa.me/212705540864?text="+encodeURIComponent("Bonjour VITRIX, je souhaite un devis pour les vitres de "+home+".");
        find<HTMLAnchorElement>(".custom").href = url;
        find<HTMLAnchorElement>(".dock .whats").href = url;
      }
      if (target.closest(".close") || (target===dialog && !dialog.matches(":hover"))) dialog.close();
      const button = target.closest<HTMLButtonElement>(".gallery button");
      if (!button) return;
      const id = button.dataset.id;
      dialog.classList.toggle("cinema", !id);
      description.textContent = "";
      if (id) {
        const alt = button.querySelector("img")!.alt;
        title.textContent = alt;
        for (const [suffix,label] of [["avant","Avant"],["apres","Après"]]) {
          const cell = document.createElement("span");
          const image = new Image();
          image.alt = alt+" "+label.toLowerCase()+" nettoyage";
          image.src = "/media/ads-vitres/"+id+"-"+suffix+".webp";
          const badge = document.createElement("strong");
          badge.textContent = label;
          cell.append(image,badge);
          zoom.append(cell);
        }
        if (id==="baie") description.textContent = "Même baie vitrée, photographiée sous deux angles différents.";
      } else {
        title.textContent = "Nettoyage en villa";
        const video = document.createElement("video");
        video.controls = video.playsInline = video.muted = true;
        video.setAttribute("aria-label","Lavage des vitres à la raclette et à la perche, puis vue de la vitre nettoyée.");
        video.src = "/media/ads-vitres/vitrix.mp4";
        zoom.append(video);
        void video.play().catch(()=>{ video.controls=true; });
      }
      dialog.showModal();
    },{signal});
    return () => {
      controller.abort();
      observer.disconnect();
      clearMedia();
      dock.remove();
    };
  },[]);
  return <div id="vitrixGlass" ref={root}>{children}</div>;
}
