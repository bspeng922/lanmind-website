/**
 * src/components/DocsAndFooter.tsx — Technical documentation directory and minimalist footer.
 *
 * CALLING SPEC:
 *   <DocsAndFooter locale={locale} releaseTag={tag} />
 *   Side effects: None.
 */
import { ArrowUpRight, BookMarked, Cloud, Github } from 'lucide-react';
import { DOC_LINKS } from '../data/capabilities';
import { REPO_URL, WEBSITE_REPO_URL } from '../data/releases';
import { SITE_COPY } from '../data/siteCopy';
import { pickText } from '../tools/formatters';
import type { Locale } from '../types/site';
import { BrandMark } from './BrandMark';

interface DocsAndFooterProps {
  readonly locale: Locale;
  readonly releaseTag: string;
}

export function DocsAndFooter({ locale, releaseTag }: DocsAndFooterProps) {
  return (
    <>
      <section
        id="docs"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/45 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
              {pickText(SITE_COPY.docs.eyebrow, locale)}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl">
              {pickText(SITE_COPY.docs.title, locale)}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-sub)] sm:text-base">
              {pickText(SITE_COPY.docs.subtitle, locale)}
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DOC_LINKS.map((doc) => (
              <a
                key={doc.id}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card group flex flex-col justify-between rounded-2xl p-5 hover:border-[var(--accent)]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-subtle)] text-[var(--accent-text)]">
                      <BookMarked className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-[var(--text-main)]">
                    {pickText(doc.title, locale)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-sub)]">
                    {pickText(doc.description, locale)}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[var(--bg-canvas)] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-center">
            <div className="flex items-start gap-3">
              <BrandMark size={32} className="mt-0.5 shrink-0" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[var(--text-main)]">
                    {pickText(SITE_COPY.brand.name, locale)} (LanMind)
                  </span>
                  <span className="font-mono text-xs text-[var(--accent-text)]">{releaseTag}</span>
                </div>
                <p className="mt-1 max-w-xl text-xs leading-relaxed text-[var(--text-sub)]">
                  {pickText(SITE_COPY.footer.summary, locale)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-medium"
              >
                <Github className="h-3.5 w-3.5" />
                <span>bspeng922/lanmind</span>
              </a>
              <a
                href={WEBSITE_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-medium"
              >
                <Github className="h-3.5 w-3.5" />
                <span>lanmind-website</span>
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
            <p>© 2026 LanMind Team · {pickText(SITE_COPY.footer.licenseNote, locale)}</p>
            <p className="inline-flex items-center gap-1.5">
              <Cloud className="h-3.5 w-3.5 text-[var(--accent-text)]" />
              <span>{pickText(SITE_COPY.footer.deployHint, locale)}</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
