import type { Metadata } from "next";
import Script from "next/script";
import { Heebo, JetBrains_Mono, Sora } from "next/font/google";
import "../globals.css";
import { locales, localeTags, isRtl, siteUrl, assertValidLocale, type Locale } from "@/lib/i18n";
import { getContent } from "@/lib/content";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import WhatsAppButton from "@/components/WhatsAppButton";

const heebo = Heebo({
  subsets: ["latin", "hebrew"],
  variable: "--font-heebo",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = (await params).locale;
  assertValidLocale(locale);
  const content = getContent(locale);

  const languages: Record<string, string> = {};
  locales.forEach((l) => {
    languages[localeTags[l]] = `${siteUrl}/${l}`;
  });
  languages["x-default"] = `${siteUrl}/${locales[0]}`;

  return {
    metadataBase: new URL(siteUrl),
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages,
    },
    openGraph: {
      title: content.meta.title,
      description: content.meta.description,
      url: `${siteUrl}/${locale}`,
      siteName: "Roasly",
      locale: localeTags[locale],
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale;
  assertValidLocale(locale);
  const dir = isRtl(locale) ? "rtl" : "ltr";
  const content = getContent(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#organization`,
        name: "Roasly",
        alternateName: "Roasly Ads",
        description: content.meta.description,
        url: `${siteUrl}/${locale}`,
        image: `${siteUrl}/${locale}/opengraph-image`,
        logo: `${siteUrl}/${locale}/icon`,
        telephone: "+972-58-741-8789",
        email: "yohan.b@roaslyads.com",
        priceRange: "$$",
        areaServed: [
          { "@type": "Country", name: "Israel" },
          { "@type": "City", name: "Tel Aviv" },
          { "@type": "City", name: "Jerusalem" },
          { "@type": "City", name: "Netanya" },
          { "@type": "City", name: "Haifa" },
          { "@type": "City", name: "Ashdod" },
        ],
        serviceType: [
          "Agence de marketing digital",
          "Google Ads",
          "Meta Ads",
          "Bing Ads",
          "TikTok Ads",
        ],
        knowsLanguage: ["fr", "es", "he"],
        knowsAbout: [
          "Marketing digital Israël",
          "Agence marketing digital Israël",
          "Campagnes de marketing digital Israël",
          "Agence marketing digital Tel Aviv",
          "Agence marketing digital Jérusalem",
          "Google Ads",
          "Meta Ads",
          "Bing Ads",
          "TikTok Ads",
          "Acquisition de leads",
          "Génération de leads",
          "Génération de leads énergie France",
          "Marketing digital pour avocats",
          "Marketing digital immobilier",
          "Marketing digital pour cliniques dentaires",
          "Marketing digital pour traiteurs",
          "Marketing digital pour médecins et thérapeutes",
          "Marketing digital pour experts-comptables",
          "Marketing digital pour coachs et formateurs",
          "Marketing digital pour artisans et services locaux",
          "Marketing digital pour SaaS et startups",
          "Publicité en hébreu pour entrepreneurs francophones",
        ],
        founder: {
          "@type": "Person",
          name: "Yohan Benamou",
          jobTitle: content.team.members[0]?.role ?? "Fondateur",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tel Aviv",
          addressCountry: "IL",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+972-58-741-8789",
          email: "yohan.b@roaslyads.com",
          contactType: "sales",
          areaServed: "IL",
          availableLanguage: ["French", "Spanish", "Hebrew"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Roasly",
        inLanguage: localeTags[locale],
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };

  return (
    <html lang={localeTags[locale]} dir={dir} className={`${heebo.variable} ${sora.variable} ${mono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-W85VQ4K1KP" strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-W85VQ4K1KP');
          `}
        </Script>
      </head>
      <body className="font-body antialiased">
        {children}
        <WhatsAppButton content={content} />
        <AnalyticsEvents />
      </body>
    </html>
  );
}
