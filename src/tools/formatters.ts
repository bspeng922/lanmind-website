/**
 * src/tools/formatters.ts — Pure localization, byte formatting, and OS detection utilities.
 *
 * CALLING SPEC:
 *   pickText(text, locale) -> string
 *   formatBytes(bytes) -> string
 *   detectPlatform(userAgent) -> PlatformId
 *   getPlatformDisplayName(platform, locale) -> string
 */
import type { BilingualText, DesktopDevice, Locale, PlatformId } from '../types/site';

const PLATFORM_NAMES: Record<PlatformId, BilingualText> = {
  windows: { zh: 'Windows', en: 'Windows' },
  linux: { zh: 'Linux', en: 'Linux' },
  macos: { zh: 'macOS', en: 'macOS' },
};

/**
 * Resolve localized text for the active UI language.
 *
 * TOOL CONTRACT:
 *   Input: BilingualText pair, Locale ('zh' | 'en')
 *   Output: localized string
 *   Side effects: None
 *   Deterministic: same input -> same output
 */
export function pickText(text: BilingualText, locale: Locale): string {
  return locale === 'zh' ? text.zh : text.en;
}

/**
 * Format raw byte size into human-readable MB/KB string.
 *
 * TOOL CONTRACT:
 *   Input: non-negative integer bytes
 *   Output: formatted string (e.g. "15.7 MB", "91.5 MB", "0 B")
 *   Side effects: None
 *   Deterministic: same input -> same output
 */
export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return '0 B';
  }
  const units = ['B', 'KB', 'MB', 'GB'] as const;
  let value = bytes;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  return unitIndex === 0 ? `${Math.round(value)} B` : `${value.toFixed(1)} ${units[unitIndex]}`;
}

/**
 * Infer desktop platform from a navigator user-agent string.
 *
 * TOOL CONTRACT:
 *   Input: userAgent string (or empty string in SSR/Node)
 *   Output: desktop platform or null
 *   Side effects: None
 *   Deterministic: same input -> same output
 */
export function detectPlatform(userAgent: string, touchPoints = 0): PlatformId | null {
  const normalized = userAgent.toLowerCase();
  if (/android|iphone|ipad|ipod|mobile|cros/.test(normalized)) return null;
  if (normalized.includes('mac os') || normalized.includes('macintosh')) {
    return touchPoints > 1 ? null : 'macos';
  }
  if (normalized.includes('linux') && !normalized.includes('android')) {
    return 'linux';
  }
  return normalized.includes('windows nt') ? 'windows' : null;
}

export function detectArchitecture(value: string): DesktopDevice['architecture'] {
  if (/\b(?:aarch64|arm64)\b/i.test(value)) return 'arm64';
  if (/(?:^|[^a-z0-9])(?:x86_64|x64|amd64|win64|wow64)(?=$|[^a-z0-9])/i.test(value)) return 'x64';
  if (/(?:^|[^a-z0-9])(?:i[3-6]86|x86|win32)(?=$|[^a-z0-9])/i.test(value)) return 'x86';
  if (/\b(?:armv[5-8]l?|armhf|armel|arm)\b/i.test(value)) return 'arm';
  if (/\buniversal(?:2)?\b/i.test(value)) return 'universal';
  return null;
}

/**
 * Return human-readable display name for a platform ID.
 *
 * TOOL CONTRACT:
 *   Input: PlatformId, Locale
 *   Output: platform display label
 *   Side effects: None
 *   Deterministic: same input -> same output
 */
export function getPlatformDisplayName(platform: PlatformId, locale: Locale): string {
  return pickText(PLATFORM_NAMES[platform], locale);
}
