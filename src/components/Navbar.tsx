/**
 * src/components/Navbar.tsx — Sticky navigation header with bilingual & theme controls.
 *
 * CALLING SPEC:
 *   <Navbar locale={locale} theme={theme} releaseTag={tag} onToggleLocale={...} onToggleTheme={...} />
 *   Side effects: None directly; delegates toggle callbacks to parent.
 */
import { Download, Github, Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { REPO_URL } from '../data/releases';
import { SITE_COPY } from '../data/siteCopy';
import { pickText } from '../tools/formatters';
import type { Locale, ThemeMode } from '../types/site';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  readonly locale: Locale;
  readonly theme: ThemeMode;
  readonly releaseTag: string;
  readonly onToggleLocale: () => void;
  readonly onToggleTheme: () => void;
}

export function Navbar({
  locale,
  theme,
  releaseTag,
  onToggleLocale,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#features', label: pickText(SITE_COPY.nav.features, locale) },
    { href: '#gallery', label: pickText(SITE_COPY.nav.gallery, locale) },
    { href: '#architecture', label: pickText(SITE_COPY.nav.architecture, locale) },
    { href: '#scenarios', label: pickText(SITE_COPY.nav.scenarios, locale) },
    { href: '#docs', label: pickText(SITE_COPY.nav.docs, locale) },
  ];

  return (
    <header className="glass-surface sticky top-0 z-40 border-b border-[var(--border-subtle)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 text-left">
          <BrandMark size={34} className="shrink-0 drop-shadow-sm" />
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-[var(--text-main)]">
                {pickText(SITE_COPY.brand.name, locale)}
              </span>
              {locale === 'zh' && (
                <span className="hidden text-xs font-medium text-[var(--text-muted)] sm:inline">
                  LanMind
                </span>
              )}
              <span className="rounded-full border border-[var(--border-main)] bg-[var(--accent-subtle)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-text)]">
                {releaseTag}
              </span>
            </div>
            <p className="hidden text-[11px] text-[var(--text-muted)] md:block">
              {pickText(SITE_COPY.brand.tagline, locale)}
            </p>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--text-sub)] hover:text-[var(--text-main)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={locale === 'zh' ? 'Switch to English' : '切换为简体中文'}
            className="btn-secondary flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium"
          >
            <Languages className="h-3.5 w-3.5 text-[var(--accent-text)]" />
            <span>{locale === 'zh' ? 'EN' : '中文'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="btn-secondary flex h-9 w-9 items-center justify-center rounded-lg"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Repository"
            className="btn-secondary hidden h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-medium sm:inline-flex"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href="#download"
            className="btn-primary hidden h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{pickText(SITE_COPY.nav.download, locale)}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="btn-secondary flex h-9 w-9 items-center justify-center rounded-lg lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-sub)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-main)]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2 border-t border-[var(--border-subtle)] pt-3">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="#download"
                onClick={() => setMobileOpen(false)}
                className="btn-primary flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold"
              >
                <Download className="h-4 w-4" />
                {pickText(SITE_COPY.nav.download, locale)}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
