/**
 * src/App.tsx — Slim top-level orchestrator for the LanMind official homepage.
 *
 * CALLING SPEC:
 *   <App /> -> full interactive landing page with theme, locale, live release sync & screenshot lightbox.
 *   Side effects: Syncs data-theme & lang attributes on <html> and persists preferences in localStorage.
 */
import { useEffect, useState } from 'react';
import { ArchitectureSection } from './components/ArchitectureSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { DocsAndFooter } from './components/DocsAndFooter';
import { DownloadSection } from './components/DownloadSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LightboxModal, type LightboxPayload } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { ScenariosSection } from './components/ScenariosSection';
import { ALL_SCREENSHOTS } from './data/screenshots';
import { useLatestRelease } from './hooks/useLatestRelease';
import { detectArchitecture, detectPlatform } from './tools/formatters';
import type { DesktopDevice, Locale, ThemeMode } from './types/site';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
  }
  return 'dark';
}

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'zh';
  try {
    const saved = localStorage.getItem('lanmind-website-locale');
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {
    // ignore storage failures
  }
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'zh';
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);
  const [device, setDevice] = useState<DesktopDevice | null>(() => {
    const platform = detectPlatform(navigator.userAgent, navigator.maxTouchPoints);
    return platform ? { platform, architecture: detectArchitecture(navigator.userAgent) } : null;
  });
  useEffect(() => {
    const hints = (navigator as Navigator & {
      userAgentData?: {
        mobile: boolean;
        getHighEntropyValues(hints: string[]): Promise<{ architecture?: string; bitness?: string }>;
      };
    }).userAgentData;
    if (!hints) return;
    if (hints.mobile) { setDevice(null); return; }
    let active = true;
    void hints.getHighEntropyValues(['architecture', 'bitness']).then(({ architecture, bitness }) => {
      if (!active) return;
      const detected = architecture === 'x86' && bitness === '64' ? 'x64'
        : architecture === 'arm' && bitness === '64' ? 'arm64'
        : bitness === '32' ? detectArchitecture(architecture ?? '') : null;
      if (detected) setDevice((current) => current && { ...current, architecture: detected });
    }).catch(() => {});
    return () => { active = false; };
  }, []);
  const { release, isLive } = useLatestRelease();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#f3f4f6' : '#0f1115');
    }
    try {
      localStorage.setItem('lanmind-website-theme', theme);
    } catch {
      // ignore storage failures
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
    try {
      localStorage.setItem('lanmind-website-locale', locale);
    } catch {
      // ignore storage failures
    }
  }, [locale]);

  const inspectImage = (imagePath: string, title: string, description: string) => {
    setLightbox({ imagePath, title, description });
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-main)]">
      <Navbar
        locale={locale}
        theme={theme}
        releaseTag={release.tagName}
        onToggleLocale={() => setLocale((prev) => (prev === 'zh' ? 'en' : 'zh'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        <HeroSection
          locale={locale}
          theme={theme}
          device={device}
          release={release}
          onInspectImage={inspectImage}
        />
        <CapabilitiesSection locale={locale} onInspectImage={inspectImage} />
        <GallerySection locale={locale} onInspectImage={inspectImage} />
        <ArchitectureSection locale={locale} />
        <ScenariosSection locale={locale} />
        <DownloadSection
          locale={locale}
          device={device}
          release={release}
          isLiveRelease={isLive}
        />
        <DocsAndFooter locale={locale} releaseTag={release.tagName} />
      </main>

      <LightboxModal
        payload={lightbox}
        galleryItems={ALL_SCREENSHOTS}
        locale={locale}
        onClose={() => setLightbox(null)}
        onChangePayload={setLightbox}
      />
    </div>
  );
}
