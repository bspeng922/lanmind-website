/**
 * src/types/site.ts — Strict TypeScript schemas for the LanMind official website.
 *
 * CALLING SPEC:
 *   Pure type definitions only. Zero runtime logic or side effects.
 *   Used across data registries, pure helper tools, and UI components.
 */

export type Locale = 'zh' | 'en';
export type ThemeMode = 'dark' | 'light';
export type PlatformId = 'windows' | 'linux' | 'macos';
export type Architecture = 'x64' | 'arm64' | 'x86' | 'arm';
export interface DesktopDevice {
  readonly platform: PlatformId;
  readonly architecture: Architecture | 'universal' | null;
}

export interface BilingualText {
  readonly zh: string;
  readonly en: string;
}

export interface HeroScreenshotTab {
  readonly id: string;
  readonly label: BilingualText;
  readonly caption: BilingualText;
  readonly imagePath: string;
}

export interface FeaturePillar {
  readonly id: string;
  readonly badge: BilingualText;
  readonly title: BilingualText;
  readonly subtitle: BilingualText;
  readonly iconKey:
    | 'kanban'
    | 'calendar'
    | 'book'
    | 'network'
    | 'bot'
    | 'shield'
    | 'layers';
  readonly bullets: readonly BilingualText[];
  readonly specTag: string;
  readonly screenshots: readonly ScreenshotItem[];
}

export interface ScreenshotItem {
  readonly id: string;
  readonly number: string;
  readonly title: BilingualText;
  readonly description: BilingualText;
  readonly imagePath: string;
  readonly category: 'workspace' | 'knowledge' | 'network' | 'security';
}

export interface ArchitectureLayer {
  readonly id: string;
  readonly layer: BilingualText;
  readonly stack: string;
  readonly pathHint: string;
  readonly responsibility: BilingualText;
}

export interface SecurityFact {
  readonly id: string;
  readonly label: BilingualText;
  readonly value: string;
  readonly detail: BilingualText;
}

export interface ScenarioCard {
  readonly id: string;
  readonly iconKey: 'users' | 'lock' | 'wifiOff' | 'sparkles';
  readonly title: BilingualText;
  readonly summary: BilingualText;
  readonly highlights: readonly BilingualText[];
}

export interface ReleaseAsset {
  readonly id: string;
  readonly platform: PlatformId;
  readonly architecture: Architecture | 'universal';
  readonly version: string;
  readonly label: BilingualText;
  readonly format: string;
  readonly fileName: string;
  readonly downloadUrl: string;
  readonly sizeBytes: number;
  readonly note: BilingualText;
  readonly recommended?: boolean;
}

export interface ReleaseSnapshot {
  readonly version: string;
  readonly tagName: string;
  readonly sourceVersion: string;
  readonly releaseUrl: string;
  readonly publishedAt: string;
  readonly assets: readonly ReleaseAsset[];
}

export interface DocLinkItem {
  readonly id: string;
  readonly title: BilingualText;
  readonly description: BilingualText;
  readonly url: string;
}
