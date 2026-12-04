/**
 * src/tools/formatters.ts — Pure localization, byte formatting, and OS detection utilities.
 *
 * CALLING SPEC:
 *   pickText(text, locale) -> string
 *   formatBytes(bytes) -> string
 *   detectPlatform(userAgent) -> PlatformId
 *   getPlatformDisplayName(platform, locale) -> string
 */
import type { BilingualText, Locale, PlatformId } from '../types/site';

const PLATFORM_NAMES: Record<PlatformId, BilingualText> = {
  windows: { zh: 'Windows (x64)', en: 'Windows (x64)' },
  linux: { zh: 'Linux (x86_64)', en: 'Linux (x86_64)' },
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
 *   Output: 'windows' | 'linux' | 'macos' (defaults to 'windows')
 *   Side effects: None
 *   Deterministic: same input -> same output
 */
export function detectPlatform(userAgent: string): PlatformId {
  const normalized = userAgent.toLowerCase();
  if (normalized.includes('mac os') || normalized.includes('macintosh')) {
    return 'macos';
  }
  if (normalized.includes('linux') && !normalized.includes('android')) {
    return 'linux';
  }
  return 'windows';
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
