import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRight, CalendarDays, Check, ClipboardList, ListChecks, MessageCircle, type LucideIcon } from "lucide-react";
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

type Related = readonly { href: string; title: string; description: string; category: string }[];

function ContentsLinks({ contents }: { contents: Contents }) {
  return <ul>{contents.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>;
}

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

export function ArticleLayout({ data, intro, contents, children, takeaways, related, wideCover = false, cta = glassCta }: { data: ArticleData; intro: string; contents?: Contents; children: ReactNode; takeaways?: readonly string[]; related?: Related; wideCover?: boolean; cta?: typeof glassCta & { quoteLabel?: string } }) {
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
          <div className={styles.byline}>
            <span className={styles.authorMark} aria-hidden="true">V</span>
            <div><strong>VITRIX</strong>{data.dateModified && <span><CalendarDays size={15} aria-hidden="true" /> Mis à jour le <time dateTime={data.dateModified}>{new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(data.dateModified))}</time></span>}</div>
          </div>
        </header>
        <figure className={!wideCover && data.image.height > data.image.width ? `${styles.cover} ${styles.portrait}` : styles.cover}>
          <Image {...data.image} sizes={!wideCover && data.image.height > data.image.width ? "(max-width: 420px) calc(100vw - 32px), 380px" : "(max-width: 1180px) calc(100vw - 32px), 1148px"} preload />
          {data.imageCaption && <figcaption>{data.imageCaption}</figcaption>}
        </figure>
        <div className={contents ? styles.readingGrid : undefined}>
          {contents && <aside className={styles.sidebar}>
            <nav aria-label="Sommaire" className={styles.contents}><h2><ListChecks size={18} aria-hidden="true" /> Sommaire</h2><ContentsLinks contents={contents} /></nav>
            <details className={styles.contentsMobile}><summary>Sommaire</summary><nav aria-label="Sommaire"><ContentsLinks contents={contents} /></nav></details>
          </aside>}
          <div className={styles.body}>
            {takeaways && <aside className={styles.takeaways} aria-labelledby="article-essentiel"><h2 id="article-essentiel">L’essentiel à retenir</h2><ul>{takeaways.map(item => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}</ul></aside>}
            {children}
          </div>
        </div>
        {related && <section className={styles.related} aria-labelledby="article-related"><h2 id="article-related">À lire et à découvrir</h2><div>{related.map(item => <article key={item.href}>
          <p className={styles.category}>{item.category}</p><h3><a href={item.href}>{item.title} <ArrowUpRight size={17} aria-hidden="true" /></a></h3><p>{item.description}</p>
        </article>)}</div></section>}
        <section id="demande" className={styles.cta} aria-labelledby="article-devis">
          <h2 id="article-devis">{cta.heading}</h2>
          <div>
            <a className="button button-white" href={cta.serviceHref}>{cta.serviceLabel}</a>
            <a className="button button-green" href={cta.quoteHref}>{cta.quoteHref.startsWith("https://wa.me/") && <MessageCircle size={18} aria-hidden="true" />}{cta.quoteLabel ?? "Demander un devis"}</a>
          </div>
        </section>
      </article>
    </ServiceLayout>
  );
}

export function ArticleSteps({ steps }: { steps: readonly (readonly [string, string, LucideIcon?])[] }) {
  return <ol className={styles.steps} role="list">{steps.map(([title, text, Icon = ClipboardList], index) => <li key={title}>
    <span className={styles.stepIcon} aria-hidden="true">{String(index + 1).padStart(2, "0")}<Icon size={18} /></span>
    <div><h3>{title}</h3><p>{text}</p></div>
  </li>)}</ol>;
}
