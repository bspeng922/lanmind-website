/**
 * src/components/HeroSection.tsx — Above-the-fold hero with OS-aware download CTA and interactive window showcase.
 *
 * CALLING SPEC:
 *   <HeroSection locale={locale} theme={theme} device={device} release={release} onInspectImage={...} />
 *   Side effects: None.
 */
import { ArrowRight, CheckCircle2, Download, Expand, Monitor, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { HERO_TABS } from '../data/screenshots';
import { SITE_COPY } from '../data/siteCopy';
import { formatBytes, getPlatformDisplayName, pickText } from '../tools/formatters';
import { pickPrimaryAsset } from '../tools/releaseMapper';
import type { DesktopDevice, Locale, ReleaseSnapshot, ThemeMode } from '../types/site';

interface HeroSectionProps {
  readonly locale: Locale;
  readonly theme: ThemeMode;
  readonly device: DesktopDevice | null;
  readonly release: ReleaseSnapshot;
  readonly onInspectImage: (imagePath: string, title: string, description: string) => void;
}

export function HeroSection({
  locale,
  theme,
  device,
  release,
  onInspectImage,
}: HeroSectionProps) {
  const [selectedTabId, setSelectedTabId] = useState<string | null>(null);

  const effectiveTabId = selectedTabId ?? (theme === 'light' ? 'timeline' : HERO_TABS[0].id);
  const activeTab = HERO_TABS.find((tab) => tab.id === effectiveTabId) ?? HERO_TABS[0];
  const displayImage = activeTab.imagePath;
  const primaryAsset = pickPrimaryAsset(release, device);

  return (
    <section id="top" className="hero-backdrop relative overflow-hidden border-b border-[var(--border-subtle)] pt-14 pb-20 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-[var(--border-main)] bg-[var(--bg-card)]/90 px-3.5 py-1.5 text-xs font-medium text-[var(--text-sub)] shadow-sm">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-text)]" />
              <span>{pickText(SITE_COPY.hero.eyebrow, locale)}</span>
            </span>
            <span className="font-mono text-[var(--accent-text)]">
              {release.tagName}
              {release.sourceVersion !== release.tagName && ` (${release.sourceVersion} dev)`}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-5xl lg:text-[52px] lg:leading-[1.16]" style={{ textWrap: 'balance' }}>
            <span className="block">{pickText(SITE_COPY.hero.headlineStart, locale)}</span>
            <span className="text-gradient mt-1 block">{pickText(SITE_COPY.hero.headlineHighlight, locale)}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[var(--text-sub)] sm:text-lg">
            {pickText(SITE_COPY.hero.subheadline, locale)}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            {primaryAsset ? (
              <a
                href={primaryAsset.downloadUrl}
                className="btn-primary inline-flex flex-wrap items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold sm:px-6"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>
                  {pickText(SITE_COPY.hero.primaryCta, locale)} · {getPlatformDisplayName(primaryAsset.platform, locale)} · {primaryAsset.architecture}
                  {primaryAsset.version !== release.version && ` (v${primaryAsset.version})`}
                </span>
                {primaryAsset.sizeBytes > 0 && (
                  <span className="shrink-0 whitespace-nowrap rounded-md bg-white/18 px-1.5 py-0.5 font-mono text-[11px]">
                    {formatBytes(primaryAsset.sizeBytes)}
                  </span>
                )}
              </a>
            ) : (
              <a
                href="#download"
                className="btn-primary inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold"
              >
                <Download className="h-4 w-4" />
                <span>{pickText(SITE_COPY.hero.primaryCta, locale)}</span>
              </a>
            )}

            <a
              href="#gallery"
              className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold"
            >
              <span>{pickText(SITE_COPY.hero.secondaryCta, locale)}</span>
              <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
            </a>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[var(--text-muted)]">
            <Monitor className="h-3.5 w-3.5" />
            <span>{pickText(SITE_COPY.hero.platformsNote, locale)}</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {SITE_COPY.hero.badges.map((badge) => (
              <span
                key={badge.en}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1.5 text-xs font-medium text-[var(--text-sub)]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                {pickText(badge, locale)}
              </span>
            ))}
          </div>
        </div>

        {/* Desktop Application Showcase Frame */}
        <div className="mx-auto mt-12 max-w-6xl">
          <div
            className="overflow-hidden rounded-2xl border border-[var(--border-main)] bg-[var(--bg-card)]"
            style={{ boxShadow: 'var(--shadow-frame)' }}
          >
            {/* Window Chrome Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono text-xs text-[var(--text-muted)]">
                  LanMind {release.sourceVersion} · {pickText(activeTab.label, locale)}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onInspectImage(
                    displayImage,
                    pickText(activeTab.label, locale),
                    pickText(activeTab.caption, locale)
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-main)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-medium text-[var(--text-sub)] hover:text-[var(--text-main)]"
              >
                <Expand className="h-3.5 w-3.5" />
                <span>{pickText(SITE_COPY.gallery.zoomHint, locale)}</span>
              </button>
            </div>

            {/* Active Real Screenshot */}
            <div
              role="button"
              tabIndex={0}
              onClick={() =>
                onInspectImage(
                  displayImage,
                  pickText(activeTab.label, locale),
                  pickText(activeTab.caption, locale)
                )
              }
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onInspectImage(
                    displayImage,
                    pickText(activeTab.label, locale),
                    pickText(activeTab.caption, locale)
                  );
                }
              }}
              className="group relative cursor-zoom-in bg-[#0f1115]"
            >
              <img
                src={displayImage}
                alt={pickText(activeTab.label, locale)}
                className="aspect-[16/10] w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-5 pt-10 pb-3.5 opacity-95">
                <p className="text-xs font-medium text-slate-200 sm:text-sm">
                  {pickText(activeTab.caption, locale)}
                </p>
              </div>
            </div>

            {/* Quick View Switcher */}
            <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-3">
              <div className="flex flex-wrap items-center justify-center gap-2">
                {HERO_TABS.map((tab) => {
                  const isActive = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSelectedTabId(tab.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                        isActive
                          ? 'bg-[var(--accent)] text-white shadow-sm'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-sub)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      {pickText(tab.label, locale)}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-center text-[11px] text-[var(--text-muted)]">
                {pickText(SITE_COPY.hero.previewHint, locale)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
