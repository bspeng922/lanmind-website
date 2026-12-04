/**
 * src/components/GallerySection.tsx — Filterable showcase of all 14 official product screenshots.
 *
 * CALLING SPEC:
 *   <GallerySection locale={locale} onInspectImage={...} />
 *   Side effects: None.
 */
import { Expand } from 'lucide-react';
import { useState } from 'react';
import { ALL_SCREENSHOTS } from '../data/screenshots';
import { SITE_COPY } from '../data/siteCopy';
import { pickText } from '../tools/formatters';
import type { Locale, ScreenshotItem } from '../types/site';

type GalleryFilter = 'all' | ScreenshotItem['category'];

interface GallerySectionProps {
  readonly locale: Locale;
  readonly onInspectImage: (imagePath: string, title: string, description: string) => void;
}

export function GallerySection({ locale, onInspectImage }: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryFilter>('all');

  const filters: ReadonlyArray<{ id: GalleryFilter; label: string }> = [
    { id: 'all', label: pickText(SITE_COPY.gallery.filterAll, locale) },
    { id: 'workspace', label: pickText(SITE_COPY.gallery.filterWorkspace, locale) },
    { id: 'knowledge', label: pickText(SITE_COPY.gallery.filterKnowledge, locale) },
    { id: 'network', label: pickText(SITE_COPY.gallery.filterNetwork, locale) },
    { id: 'security', label: pickText(SITE_COPY.gallery.filterSecurity, locale) },
  ];

  const visibleItems =
    filter === 'all'
      ? ALL_SCREENSHOTS
      : ALL_SCREENSHOTS.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/45 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
            {pickText(SITE_COPY.gallery.eyebrow, locale)}
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl">
            {pickText(SITE_COPY.gallery.title, locale)}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-sub)] sm:text-base">
            {pickText(SITE_COPY.gallery.subtitle, locale)}
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {filters.map((item) => {
            const active = item.id === filter;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium ${
                  active
                    ? 'bg-[var(--accent)] text-white shadow-sm'
                    : 'border border-[var(--border-main)] bg-[var(--bg-card)] text-[var(--text-sub)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-main)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Screenshot Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const title = pickText(item.title, locale);
            const description = pickText(item.description, locale);

            return (
              <article
                key={item.id}
                className="surface-card group flex flex-col overflow-hidden rounded-2xl transition hover:border-[var(--border-strong)]"
              >
                <button
                  type="button"
                  onClick={() => onInspectImage(item.imagePath, title, description)}
                  className="relative cursor-zoom-in overflow-hidden bg-[#0f1115] text-left"
                >
                  <img
                    src={item.imagePath}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-md bg-black/75 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-200 backdrop-blur-sm">
                    {item.number}
                  </span>
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                    <Expand className="h-3 w-3" />
                    {pickText(SITE_COPY.gallery.zoomHint, locale)}
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-sm font-semibold text-[var(--text-main)]">{title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-sub)]">
                    {description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
