import { CaseStudies } from "../company/case-studies";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bath, Camera, Check, ChevronRight, ClipboardCheck, House, Layers, MapPin, MessageCircle, PanelsTopLeft, Phone, Ruler, Sparkles } from "lucide-react";
import { ServiceLayout, ServiceSection, phone, reviews } from "../nettoyage-vitres-casablanca/service-layout";
import shared from "../nettoyage-vitres-casablanca/service.module.css";
import { base, cities, pages, type WorkPage } from "./content";
import { films, photos } from "./media";
import { WorksQuote } from "./quote";
import styles from "./works.module.css";

const origin = "https://www.vitres.online";
const sizes = "(max-width: 760px) 94vw, (max-width: 1200px) 47vw, 556px";

export function metadataFor(page: WorkPage): Metadata {
  const { title, description } = page;
  const url = origin + page.path;
  const { src, width, height, alt } = photos[page.hero];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: "website", siteName: "VITRIX", locale: "fr_MA", url, title, description, images: [{ url: origin + src, width, height, alt }] },
    twitter: { card: "summary_large_image", title, description, images: [origin + src] },
  };
}

function Photo({ id, hero = false }: { id: keyof typeof photos; hero?: boolean }) {
  const { src, alt, width, height, caption } = photos[id];
  return <figure className={styles.figure}>
    <Image src={src} alt={alt} width={width} height={height} sizes={sizes}
      className={id === "team" ? styles.team : undefined}
      loading={hero ? "eager" : "lazy"} fetchPriority={hero ? "high" : undefined} />
    <figcaption>{caption}</figcaption>
  </figure>;
}

const tasks = [
  [Sparkles, "Dépoussiérage approfondi", "Nous dépoussiérons les rebords, les portes, les plinthes et les menuiseries accessibles. L’aspiration des angles et des sols précède le lavage pour éviter de transformer la poussière fine en traces."],
  [Layers, "Sols, carrelages et revêtements", "Nous adaptons le lavage à la finition du sol. Sur le marbre, la pierre ou un carrelage neuf, nous vérifions la compatibilité de la méthode avant d’intervenir."],
  [PanelsTopLeft, "Vitrages, cadres et rails", "Nous retirons les dépôts dans les rails et sur les cadres, puis lavons les faces accessibles retenues au devis. Nous contrôlons ensuite les bords du verre et les seuils."],
  [Bath, "Cuisines et sanitaires", "Nous nettoyons les plans de travail dégagés, éviers, vasques, parois et faïences. Si vous souhaitez inclure l’intérieur des placards, prévoyez de les vider avant le passage."],
] as const;

const reasons = [
  [ClipboardCheck, "Un devis adapté à vos travaux", "Nous détaillons les pièces, les surfaces et les finitions avec vous. Vous savez si le lavage des vitres inclut les cadres et si les sols voisins sont pris en charge."],
  [Layers, "Du matériel adapté au support", "Nous examinons les revêtements et les traces avant de choisir le matériel professionnel. Pour un sol fragile, nous vérifions si un lavage manuel est préférable à la monobrosse."],
  [Phone, "Un contact direct jusqu’aux finitions", "Vous convenez du créneau et des accès directement avec VITRIX. Nous contrôlons les finitions avant livraison. Si un point demande un suivi après notre passage, envoyez-nous une photo."],
] as const;

function Gallery({ page }: { page: WorkPage }) {
  const comparison = photos[page.comparison];
  return <ServiceSection id="realisations" title="Avant et après le nettoyage">
    <p>Le montage illustre les finitions recherchées. Les deux vidéos sans son montrent des exemples de nettoyage, sans attribution à un chantier précis.</p>
    <div className={styles.gallery}>
      <figure>
        <a href={comparison.src} target="_blank" rel="noreferrer" aria-label="Agrandir le montage avant et après dans un nouvel onglet">
          <Image src={comparison.src} alt={comparison.alt} width={comparison.width} height={comparison.height} sizes={sizes} loading="lazy" />
        </a>
        <figcaption><strong>{comparison.caption}</strong>Montage illustratif · Avant / Après</figcaption>
      </figure>
      {films.map(film => <figure key={film.name}>
        <video controls playsInline preload="none" width="480" height="854" poster={`/fin-de-chantier/poster-${film.name}.webp`}
          src={`/fin-de-chantier/${film.file}.mp4`} aria-label={film.title} aria-describedby={film.name + "-description"} />
        <figcaption id={film.name + "-description"}><strong>{film.title}</strong>{film.description}</figcaption>
      </figure>)}
    </div>
  </ServiceSection>;
}

export function WorkPageView({ page }: { page: WorkPage }) {
  const { city, heading, path } = page;
  const url = origin + path;
  const location = city ? " à " + city : "";
  const contact = "https://wa.me/212705540864?text=" + encodeURIComponent("Bonjour VITRIX, je souhaite un devis de nettoyage après travaux" + location + ". Je peux vous envoyer la superficie et des photos.");
  const crumbs = [["Accueil", "/"], ["Fin de chantier", base], ...(city ? [[city, path]] : [])];
  const schema = {
    "@context": "https://schema.org", "@graph": [
      { "@type": "Service", "@id": url + "#service", url, name: heading, description: page.description,
        serviceType: "Nettoyage de fin de chantier", image: origin + photos[page.hero].src,
        provider: { "@id": origin + "/#organization" },
        areaServed: (city ? (city === "Dar Bouazza" ? [city, "Tamaris"] : [city]) : cities).map(name => ({ "@type": "Place", name })) },
      { "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, href], index) => ({
        "@type": "ListItem", name, position: index + 1, item: origin + href,
      })) },
    ],
  };
  const glass = city ? "/nettoyage-vitres-" + path.slice(base.length + 1) : "/nettoyage-vitres-casablanca";
  return <ServiceLayout contact={contact}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section id="presentation" className={styles.hero}>
      <div className={`shell ${shared.split}`}>
        <div>
          <nav className={styles.crumbs} aria-label="Fil d’Ariane">{crumbs.map(([name, href]) => href === path
            ? <span key={href} aria-current="page">{name}</span>
            : <span key={href}><Link prefetch={false} href={href}>{name}</Link><ChevronRight size={14} aria-hidden="true" /></span>)}</nav>
          <h1>{heading}</h1>
          <p>{page.intro}</p>
          <div className={shared.actions}>
            <a href="#demande" className="button button-primary">Demander un devis <ArrowRight size={17} aria-hidden="true" /></a>
            <a className="button button-green" href={contact} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> WhatsApp</a>
          </div>
          <div className={styles.trust}><Check size={17} aria-hidden="true" /> Devis gratuit <a href={reviews} target="_blank" rel="noreferrer">Lire les avis Google</a></div>
        </div>
        <Photo id={page.hero} hero />
      </div>
    </section>
    <ServiceSection id="prestations" title={page.focus}>
      <div className={styles.cases}>{page.cases.map(([title, body], i) => {
        const Icon = [House, PanelsTopLeft, ClipboardCheck][i];
        return <article key={title} className={shared.card}><Icon size={24} aria-hidden="true" /><h3>{title}</h3><p>{body}</p></article>;
      })}</div>
    </ServiceSection>
    <ServiceSection id="surfaces" title="Quelles surfaces faut-il nettoyer ?">
      <div className={shared.split}>
        <div className={styles.tasks}>
          <p><strong>Prestations sur devis</strong> · Nous définissons avec vous les pièces et les tâches à inclure parmi les prestations suivantes.</p>
          {tasks.map(([Icon, title, body]) => (
            <div key={title}>
              <Icon aria-hidden="true" size={22} />
              <div><h3>{title}</h3><p>{body}</p></div>
            </div>
          ))}
        </div>
        <div>
          <Photo id={page.extra} />
          <p className={styles.note}><strong>À évaluer séparément</strong> · Les traces de plâtre, de peinture, de ciment ou de colle peuvent nécessiter un essai sur une petite zone et un devis complémentaire. Nous distinguons les dépôts à retirer des rayures ou des altérations permanentes.</p>
        </div>
      </div>
    </ServiceSection>
    <ServiceSection id="preparation" title="Préparer le chantier et le devis">
      <div className={shared.split}>
        <Photo id="visit" />
        <ol className={styles.steps}>
          <li><h3>Montrez les pièces à nettoyer</h3><p>{page.advice}</p></li>
          <li><h3>Évaluez les accès avec VITRIX</h3><p>{page.assessment}</p></li>
          <li><h3>Validez le périmètre avant le passage</h3><p>Convenez des pièces, des résidus à traiter et du créneau. Après le nettoyage, vérifiez les finitions prévues au devis, notamment les angles, rails et seuils.</p></li>
        </ol>
      </div>
    </ServiceSection>
    <ServiceSection id="pourquoi-vitrix" title="Pourquoi choisir VITRIX ?">
      <div className={styles.cases}>
        {reasons.map(([Icon, title, description]) => (
          <article key={title} className={shared.card}>
            <Icon size={24} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </ServiceSection>
    <Gallery page={page} />
    {city && <CaseStudies ids={city === "Casablanca" ? ["C01"] : city === "Bouskoura" ? ["C02"] : ["C02", "C03"]} currentPath={path} title={city === "Bouskoura" ? "Exemple régional à Dar Bouazza" : undefined} />}
    <ServiceSection id="demande" title={`Prix du nettoyage de fin de chantier${location}`}>
      <div className={styles.quote}>
        <div>
          <h3>Quel tarif au m² après travaux ?</h3>
          <p>VITRIX établit un devis personnalisé. La superficie en m² ne suffit pas à déterminer le prix.</p>
          <p>{page.cost}</p>
          <ul className={styles.factors}>
            <li><House aria-hidden="true" /> Type de bien, superficie et état des pièces</li>
            <li><Camera aria-hidden="true" /> Surfaces, nature et étendue des résidus</li>
            <li><Ruler aria-hidden="true" /> Conditions d’accès et matériel nécessaire</li>
            <li><ClipboardCheck aria-hidden="true" /> Nombre d’intervenants et durée prévue</li>
          </ul>
          <a className={styles.call} href={phone}><Phone size={17} aria-hidden="true" /> Parler du chantier au 07 05 54 08 64</a>
        </div>
        <WorksQuote city={city} cities={cities} />
      </div>
    </ServiceSection>
    <ServiceSection id="zones" title={city ? "Votre chantier à " + city : "Où se situe votre chantier ?"}>
      <p>{page.areas}</p>
      <nav aria-label="Nettoyage après travaux par zone" className={styles.links}>
        {Object.values(pages).filter(other => other.path !== path).map(other =>
          <a key={other.path} href={other.path}><MapPin size={17} aria-hidden="true" />{other.city ? "Après travaux à " + other.city : "Toutes les zones desservies"}</a>)}
      </nav>
      {!city && <p>Nous intervenons également à Mohammedia, Nouaceur, Daroua, Médiouna, Tit Mellil et Aïn Harrouda. Indiquez votre quartier pour confirmer les accès.</p>}
      <h3 className={styles.related}>Pour aller plus loin</h3>
      <div className={styles.relatedLinks}>
        {city === "Bouskoura" && <a href="/societe-de-nettoyage-bouskoura">Autres services de nettoyage à Bouskoura</a>}
        {city === "Dar Bouazza" && <a href="/societe-de-nettoyage-dar-bouazza">Autres services à Dar Bouazza et Tamaris</a>}
        {city === "Casablanca" && <Link href="/" prefetch={false}>Services de nettoyage à Casablanca</Link>}
        <a href={glass}>Nettoyage de vitres{location || " à Casablanca"}</a>
        <a href="/femme-de-menage-casablanca">Ménage à domicile après installation</a>
        <a href="/conseils-nettoyage-casablanca">Comparer les devis de nettoyage</a>
      </div>
    </ServiceSection>
    <ServiceSection id="questions" title={"Questions sur le nettoyage après travaux" + location}>
      <div className={shared.faq}>{page.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      <div className={styles.final}><strong>Vous avez des photos du chantier ?</strong>
        <a className="button button-green" href={contact} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> Demander un devis sur WhatsApp</a>
      </div>
    </ServiceSection>
  </ServiceLayout>;
}
