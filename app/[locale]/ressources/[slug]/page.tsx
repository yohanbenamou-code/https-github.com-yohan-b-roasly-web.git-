import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getContent } from "@/lib/content";
import { resourceArticles } from "@/lib/content/resources";
import { serviceLinks, relatedLabel } from "@/lib/content/serviceLinks";
import { siteUrl, assertValidLocale } from "@/lib/i18n";
import Header from "@/components/Header";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import ArticleArt from "@/components/ArticleArt";
import ArticleVisual from "@/components/ArticleVisuals";
import { articleExtras } from "@/lib/content/resourceVisuals";

export function generateStaticParams() {
  return resourceArticles.map((article) => ({ slug: article.slug }));
}

function getArticle(slug: string) {
  return resourceArticles.find((a) => a.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  assertValidLocale(locale);
  if (locale !== "fr") return {};
  const article = getArticle(slug);
  if (!article) return {};

  const url = `${siteUrl}/${locale}/ressources/${slug}`;
  return {
    title: `${article.title} | Roasly`,
    description: article.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: article.title, description: article.metaDescription, url, siteName: "Roasly", type: "article" },
  };
}

export default async function ResourceArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  assertValidLocale(locale);
  if (locale !== "fr") notFound();
  const article = getArticle(slug);
  if (!article) notFound();

  const content = getContent(locale);
  const url = `${siteUrl}/${locale}/ressources/${slug}`;
  const related = serviceLinks[locale].filter((link) => article.relatedLinks?.includes(link.href));

  const extras = articleExtras[article.slug];
  const blocksAfter = (heading: string) => extras?.blocks.filter((b) => heading.startsWith(b.after)) ?? [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedDate,
    dateModified: article.updatedDate ?? article.publishedDate,
    author: { "@id": `${siteUrl}/#organization` },
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntityOfPage: url,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header locale={locale} content={content} />
      <main>
        <section className="relative overflow-hidden bg-ink text-paper">
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              background:
                "radial-gradient(circle at 10% 10%, #2F9E6E 0%, transparent 40%), radial-gradient(circle at 90% 30%, #E8A33D 0%, transparent 35%)",
            }}
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-6 py-16 md:grid-cols-[3fr_2fr] md:py-24">
            <div>
            <Link href={`/${locale}/ressources`} className="font-mono text-xs uppercase tracking-kicker text-amber hover:underline">
              Ressources
            </Link>
            <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/75">{article.intro}</p>
            </div>
            {extras && <ArticleArt kind={extras.art} />}
          </div>
        </section>

        <section className="bg-paper">
          <div className="mx-auto max-w-3xl px-6 py-16">
            {extras && (
              <div className="mb-12 rounded-xl2 border border-blue/30 bg-paper-mist p-6">
                <p className="font-mono text-xs uppercase tracking-kicker text-blue-deep">À retenir</p>
                <ul className="mt-4 space-y-2.5">
                  {extras.keyPoints.map((point) => (
                    <li key={point} className="flex gap-3 text-base leading-relaxed text-ink/80">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="space-y-12">
              {article.body.map((section) => (
                <div key={section.heading}>
                  <h2 className="font-display text-2xl font-bold">{section.heading}</h2>
                  {section.paragraphs.map((paragraph, i) => (
                    <p key={i} className="mt-3 text-base leading-relaxed text-ink/70">
                      {paragraph}
                    </p>
                  ))}
                  {section.list &&
                    (() => {
                      const List = section.list.ordered ? "ol" : "ul";
                      return (
                        <List className={`mt-3 space-y-2 pl-5 text-base leading-relaxed text-ink/70 ${section.list.ordered ? "list-decimal" : "list-disc"}`}>
                          {section.list.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </List>
                      );
                    })()}
                  {blocksAfter(section.heading).map((block, i) => (
                    <div key={i}>
                      {block.heading && <h2 className="mt-12 font-display text-2xl font-bold">{block.heading}</h2>}
                      {block.paragraphs?.map((paragraph) => (
                        <p key={paragraph} className="mt-3 text-base leading-relaxed text-ink/70">{paragraph}</p>
                      ))}
                      {block.visual && <ArticleVisual visual={block.visual} />}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="bg-paper-raised">
            <div className="mx-auto max-w-3xl px-6 py-12">
              <p className="font-mono text-xs uppercase tracking-kicker text-ink/50">
                {relatedLabel[locale]}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {related.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={`/${locale}/${link.href}`}
                      className="rounded-full border border-ink/15 bg-paper px-4 py-2 text-sm text-ink/70 transition-colors hover:border-ink/30 hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="bg-paper">
          <div className="mx-auto max-w-3xl px-6 py-12">
            <p className="font-mono text-xs uppercase tracking-kicker text-ink/50">Autres guides</p>
            <ul className="mt-4 space-y-3">
              {resourceArticles
                .filter((other) => other.slug !== article.slug)
                .map((other) => (
                  <li key={other.slug}>
                    <Link href={`/${locale}/ressources/${other.slug}`} className="text-base text-ink/70 transition-colors hover:text-ink">
                      {other.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </section>

        <FinalCta content={content} />
      </main>
      <Footer locale={locale} content={content} />
    </>
  );
}
