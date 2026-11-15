import Link from "next/link";
import type { SiteContent } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { serviceLinks, groupServiceLinks } from "@/lib/content/serviceLinks";
import { resourceArticles } from "@/lib/content/resources";
import Reveal from "./Reveal";

function LinkCard({ href, label, delay }: { href: string; label: string; delay: number }) {
  return (
    <Reveal as="li" delay={delay}>
      <Link
        href={href}
        className="group flex h-full items-center justify-between gap-3 rounded-card border border-line bg-paper-raised px-5 py-4 text-sm font-medium text-ink/75 transition-colors hover:border-blue/30 hover:text-ink"
      >
        {label}
        <svg
          viewBox="0 0 20 20"
          className="h-4 w-4 shrink-0 text-ink/30 transition-transform group-hover:translate-x-0.5 group-hover:text-blue rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
          fill="none"
        >
          <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </Reveal>
  );
}

export default function SeoLinks({
  content,
  locale,
}: {
  content: SiteContent;
  locale: Locale;
}) {
  const groups = groupServiceLinks(
    locale,
    serviceLinks[locale].filter((l) => l.href !== "ressources")
  );
  if (groups.length === 0) return null;

  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-kicker text-blue">
            {content.seoLinks.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-[2rem]">
            {content.seoLinks.headline}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/60">
            {content.seoLinks.body}
          </p>
        </Reveal>

        {groups.map((group) => (
          <div key={group.group} className="mt-10">
            {groups.length > 1 && (
              <p className="font-mono text-[11px] uppercase tracking-kicker text-ink/45">
                {group.label}
              </p>
            )}
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.links.map((link, i) => (
                <LinkCard key={link.href} href={`/${locale}/${link.href}`} label={link.label} delay={i * 40} />
              ))}
            </ul>
          </div>
        ))}

        {locale === "fr" && (
          <div className="mt-10">
            <p className="font-mono text-[11px] uppercase tracking-kicker text-ink/45">Guides pratiques</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {resourceArticles.map((article, i) => (
                <LinkCard
                  key={article.slug}
                  href={`/${locale}/ressources/${article.slug}`}
                  label={article.title}
                  delay={i * 40}
                />
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
