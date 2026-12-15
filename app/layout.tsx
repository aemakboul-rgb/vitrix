import { SiteFooter } from "./site-footer";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://www.vitres.online";
const GOOGLE_TAG_MANAGER_ID = "GTM-TSSNX4JW";
const GOOGLE_ADS_CONVERSION_ID = "AW-18384169283";
const SEO_TITLE =
  "Entreprise de nettoyage à Casablanca et environs | VITRIX";
const SEO_DESCRIPTION =
  "VITRIX, entreprise de nettoyage à Casablanca, Bouskoura et Dar Bouazza : vitres, panneaux solaires, fin de chantier, ménage et entretien professionnel.";

const SERVICE_AREAS = [
  "Casablanca",
  "Bouskoura",
  "Dar Bouazza",
  "Tamaris",
  "Nouaceur",
  "Médiouna",
  "Tit Mellil",
  "Mohammédia",
  "Aïn Harrouda",
  "Daroua",
];

const SERVICE_CATALOG: { name: string; path?: string }[] = [
  { name: "Nettoyage de vitres", path: "/nettoyage-vitres-casablanca" },
  { name: "Nettoyage de panneaux solaires", path: "/nettoyage-panneaux-solaires-casablanca" },
  { name: "Nettoyage de fin de chantier" },
  { name: "Grand ménage", path: "/femme-de-menage-casablanca" },
  { name: "Nettoyage de canapés, tapis et moquettes" },
  { name: "Nettoyage et entretien de villas", path: "/femme-de-menage-casablanca" },
  { name: "Mise à disposition de femmes de ménage", path: "/femme-de-menage-casablanca" },
  { name: "Entretien régulier de bureaux et locaux professionnels" },
  { name: "Nettoyage de façades et Alucobond", path: "/nettoyage-facades-alucobond-casablanca" },
  { name: "Nettoyage de vitrines et enseignes commerciales", path: "/nettoyage-vitrines-magasins-casablanca" },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: "VITRIX",
      url: SITE_URL,
      logo: `${SITE_URL}/vitrix-logo-transparent.png`,
      image: `${SITE_URL}/nettoyage-baie-vitree-villa-vitrix.webp`,
      description: SEO_DESCRIPTION,
      telephone: "+212705540864",
      areaServed: SERVICE_AREAS.map((name) => ({ "@type": "Place", name })),
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+212705540864",
        contactType: "service commercial",
        availableLanguage: ["fr", "ar"],
        areaServed: "MA",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "VITRIX",
      inLanguage: "fr-MA",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service`,
      name: "Services de nettoyage à Casablanca et alentours",
      serviceType: "Nettoyage professionnel pour particuliers et entreprises",
      url: SITE_URL,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: SERVICE_AREAS.map((name) => ({ "@type": "Place", name })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services de nettoyage VITRIX",
        itemListElement: SERVICE_CATALOG.map(({ name, path }) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name,
            ...(path ? { url: SITE_URL + path } : {}),
          },
        })),
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  applicationName: "VITRIX",
  category: "services professionnels",
  authors: [{ name: "VITRIX" }],
  creator: "VITRIX",
  publisher: "VITRIX",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: SITE_URL,
    siteName: "VITRIX",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [
      {
        url: "/nettoyage-baie-vitree-villa-vitrix.webp",
        width: 1254,
        height: 1254,
        alt: "Technicien VITRIX nettoyant la baie vitrée d’une villa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/nettoyage-baie-vitree-villa-vitrix.webp"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#082b4f",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr-MA">
      <head>
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GOOGLE_TAG_MANAGER_ID}');
function gtag_report_conversion(url) {
  window.dataLayer = window.dataLayer || [];
  var callback = function () {
    if (typeof url !== 'undefined') {
      window.location = url;
    }
  };
  window.dataLayer.push({
    'event': 'quote_form_submit',
    'send_to': '${GOOGLE_ADS_CONVERSION_ID}/Ofj9CMORg-AcEMPSoL5E',
    'value': 1.0,
    'currency': 'MAD',
    'event_callback': callback,
    'event_timeout': 2000
  });
  return false;
}`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GOOGLE_TAG_MANAGER_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
