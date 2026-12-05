import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { ServiceLayout } from "../nettoyage-vitres-casablanca/service-layout";
import styles from "./article.module.css";

const origin = "https://www.vitres.online";
const service = "/nettoyage-vitres-casablanca";

type ArticleData = {
  path: string;
  title: string;
  headline: string;
  description: string;
  image: { src: string; alt: string; width: number; height: number };
  imageCaption?: string;
  dateModified?: string;
};

type Contents = readonly (readonly [string, string])[];

export function articleMetadata({ path, title, description, image, dateModified }: ArticleData): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { type: "article", modifiedTime: dateModified, title, description, url: path, images: [{ url: image.src, alt: image.alt, width: image.width, height: image.height }] },
  };
}

const glassCta = {
  heading: "Besoin d’aide pour vos vitrages ?",
  serviceHref: service,
  serviceLabel: "Découvrir le service vitres",
  quoteHref: service + "#demande",
};

export function ArticleLayout({ data, intro, contents, children, cta = glassCta }: { data: ArticleData; intro: string; contents?: Contents; children: ReactNode; cta?: typeof glassCta & { quoteLabel?: string } }) {
  const url = origin + data.path;
  const guide = "/conseils-nettoyage-casablanca";
  const breadcrumbs = [
    { name: "Accueil", href: "/" },
    ...(data.path === guide ? [] : [{ name: "Conseils de nettoyage", href: guide }]),
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BlogPosting", "@id": url + "#article", headline: data.headline, description: data.description, image: origin + data.image.src, mainEntityOfPage: url, inLanguage: "fr-MA", dateModified: data.dateModified, author: { "@type": "Organization", name: "VITRIX", url: origin }, publisher: { "@id": origin + "/#organization" } },
      { "@type": "BreadcrumbList", itemListElement: [
        ...breadcrumbs.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: origin + item.href })),
        { "@type": "ListItem", position: breadcrumbs.length + 1, name: data.headline, item: url },
      ] },
    ],
  };

  return (
    <ServiceLayout gallery={service + "#realisations"} contact="https://wa.me/212705540864">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className={styles.article}>
        <header className={styles.header}>
          <nav aria-label="Fil d’Ariane">
            {breadcrumbs.map(item => <span key={item.href}><a href={item.href}>{item.name}</a><span aria-hidden="true"> / </span></span>)}
            <span aria-current="page">Article</span>
          </nav>
          <h1>{data.headline}</h1>
          <p>{intro}</p>
          {data.dateModified && <p className={styles.date}>Mis à jour le <time dateTime={data.dateModified}>{new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(data.dateModified))}</time> · VITRIX</p>}
        </header>
        <figure className={data.image.height > data.image.width ? `${styles.cover} ${styles.portrait}` : styles.cover}>
          <Image {...data.image} sizes={data.image.height > data.image.width ? "(max-width: 420px) calc(100vw - 32px), 380px" : "(max-width: 900px) calc(100vw - 32px), 860px"} loading="eager" fetchPriority="high" />
          {data.imageCaption && <figcaption>{data.imageCaption}</figcaption>}
        </figure>
        {contents && <nav aria-label="Sommaire" className={styles.contents}>
          <h2>Sommaire</h2>
          <ul>{contents.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
        </nav>}
        <div className={styles.body}>{children}</div>
        <section id="demande" className={styles.cta} aria-labelledby="article-devis">
          <h2 id="article-devis">{cta.heading}</h2>
          <div>
            <a className="button button-white" href={cta.serviceHref}>{cta.serviceLabel}</a>
            <a className="button button-green" href={cta.quoteHref}>{cta.quoteLabel ?? "Demander un devis"}</a>
          </div>
        </section>
      </article>
    </ServiceLayout>
  );
}

export function ArticleSteps({ steps }: { steps: readonly (readonly [string, string])[] }) {
  return <ol className={styles.steps} role="list">{steps.map(([title, text], index) => <li key={title}>
    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
    <div><h3>{title}</h3><p>{text}</p></div>
  </li>)}</ol>;
}
