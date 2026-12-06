/**
 * src/tools/releaseMapper.ts — Pure transformation from GitHub Release API payloads to ReleaseSnapshot.
 *
 * CALLING SPEC:
 *   inferAssetMetadata(fileName) -> AssetDescriptor | null
 *   mapGitHubRelease(payload, fallback) -> ReleaseSnapshot
 *   pickPrimaryAsset(snapshot, platform) -> ReleaseAsset | undefined
 */
import type { BilingualText, DesktopDevice, PlatformId, ReleaseAsset, ReleaseSnapshot } from '../types/site';
import { detectArchitecture } from './formatters.ts';

export interface GitHubReleaseAssetRaw {
  readonly name?: unknown;
  readonly size?: unknown;
  readonly browser_download_url?: unknown;
}

export interface GitHubReleaseRaw {
  readonly tag_name?: unknown;
  readonly html_url?: unknown;
  readonly published_at?: unknown;
  readonly assets?: unknown;
}

interface AssetRule {
  readonly suffix: string;
  readonly id: string;
  readonly platform: PlatformId;
  readonly format: string;
  readonly label: BilingualText;
  readonly note: BilingualText;
  readonly recommended?: boolean;
}

const ASSET_RULES: readonly AssetRule[] = [
  {
    suffix: '-setup.exe',
    id: 'win-nsis',
    platform: 'windows',
    format: '.exe · x64',
    label: { zh: 'Windows 安装向导 (NSIS)', en: 'Windows Installer (NSIS)' },
    note: {
      zh: '推荐个人桌面安装，含桌面日历与托盘支持',
      en: 'Recommended desktop wizard with tray & desktop calendar support',
    },
    recommended: true,
  },
  {
    suffix: '_zh-cn.msi',
    id: 'win-msi-zh',
    platform: 'windows',
    format: '.msi · x64',
    label: { zh: 'Windows 中文静默包 (MSI)', en: 'Windows MSI (zh-CN)' },
    note: {
      zh: '适用于内网组策略或命令行批量静默分发',
      en: 'Ideal for enterprise intranet silent MSI deployment',
    },
  },
  {
    suffix: '_en-us.msi',
    id: 'win-msi-en',
    platform: 'windows',
    format: '.msi · x64',
    label: { zh: 'Windows 英文安装包 (MSI)', en: 'Windows MSI (en-US)' },
    note: {
      zh: '英文界面安装向导 MSI 安装包',
      en: 'English-language MSI installer for enterprise rollouts',
    },
  },
  {
    suffix: '.deb',
    id: 'linux-deb',
    platform: 'linux',
    format: '.deb · x86_64',
    label: { zh: 'Ubuntu / Debian 安装包', en: 'Ubuntu / Debian Package' },
    note: {
      zh: '适配 Ubuntu / Debian 系发行版，支持 apt 安装',
      en: 'Native Debian package for Ubuntu & Debian derivatives',
    },
    recommended: true,
  },
  {
    suffix: '.appimage',
    id: 'linux-appimage',
    platform: 'linux',
    format: '.AppImage · x86_64',
    label: { zh: 'Linux 便携镜像', en: 'Linux Portable Image' },
    note: {
      zh: '免安装单文件运行，赋予执行权限即可启动',
      en: 'Portable single-file runtime; chmod +x and launch',
    },
  },
  {
    suffix: '.rpm',
    id: 'linux-rpm',
    platform: 'linux',
    format: '.rpm · x86_64',
    label: { zh: 'Fedora / RHEL 安装包', en: 'Fedora / RHEL Package' },
    note: {
      zh: '适用于 Fedora、CentOS Stream 与 RHEL 系桌面',
      en: 'RPM bundle for Fedora, RHEL, and CentOS Stream',
    },
  },
  {
    suffix: '_aarch64.dmg',
    id: 'mac-dmg-arm64',
    platform: 'macos',
    format: '.dmg',
    label: { zh: 'macOS（Apple 芯片）', en: 'macOS (Apple silicon)' },
    note: { zh: '打开镜像后将应用拖入“应用程序”', en: 'Open the image and drag the app to Applications' },
    recommended: true,
  },
  {
    suffix: '_x64.dmg',
    id: 'mac-dmg-x64',
    platform: 'macos',
    format: '.dmg',
    label: { zh: 'macOS（Intel）', en: 'macOS (Intel)' },
    note: { zh: '打开镜像后将应用拖入“应用程序”', en: 'Open the image and drag the app to Applications' },
    recommended: true,
  },
  {
    suffix: '.dmg',
    id: 'mac-dmg',
    platform: 'macos',
    format: '.dmg',
    label: { zh: 'macOS 安装镜像', en: 'macOS Disk Image' },
    note: { zh: '打开镜像后将应用拖入“应用程序”', en: 'Open the image and drag the app to Applications' },
    recommended: true,
  },
];

/**
 * Match a release filename against known desktop installer suffixes.
 *
 * TOOL CONTRACT:
 *   Input: fileName string
 *   Output: matching AssetRule or null for unrecognized artifacts (e.g. .sig)
 *   Side effects: None
 *   Deterministic: same input -> same output
 */
export function matchAssetRule(fileName: string): AssetRule | null {
  const lower = fileName.trim().toLowerCase();
  return ASSET_RULES.find((rule) => lower.endsWith(rule.suffix)) ?? null;
}

/**
 * Transform an untrusted GitHub Releases API JSON object into a typed ReleaseSnapshot.
 * Falls back safely to `fallback` whenever required fields or assets are invalid.
 *
 * TOOL CONTRACT:
 *   Input: unknown JSON payload, verified ReleaseSnapshot fallback
 *   Output: valid ReleaseSnapshot
 *   Side effects: None
 *   Deterministic: same input -> same output
 */
export function mapGitHubRelease(payload: unknown, fallback: ReleaseSnapshot): ReleaseSnapshot {
  if (!payload || typeof payload !== 'object') {
    return fallback;
  }

  const raw = payload as GitHubReleaseRaw;
  const tagName = typeof raw.tag_name === 'string' && raw.tag_name.trim() ? raw.tag_name.trim() : '';
  const releaseUrl =
    typeof raw.html_url === 'string' && raw.html_url.startsWith('https://')
      ? raw.html_url
      : fallback.releaseUrl;

  if (!tagName || !Array.isArray(raw.assets)) {
    return fallback;
  }

  const version = tagName.replace(/^v/i, '');
  const mappedAssets = new Map<string, ReleaseAsset>();
  for (const entry of raw.assets) {
    if (!entry || typeof entry !== 'object') continue;
    const item = entry as GitHubReleaseAssetRaw;
    if (
      typeof item.name !== 'string' ||
      typeof item.browser_download_url !== 'string' ||
      !item.browser_download_url.startsWith('https://')
    ) {
      continue;
    }

    const rule = matchAssetRule(item.name);
    const architecture = detectArchitecture(item.name.replaceAll('_', '-').replace(/x86-64/gi, 'x86_64'));
    if (!rule || !architecture) continue;

    mappedAssets.set(item.name, {
      id: item.name,
      platform: rule.platform,
      architecture,
      version,
      label: rule.label,
      format: `${rule.format.split(' · ')[0]} · ${architecture}`,
      fileName: item.name,
      downloadUrl: item.browser_download_url,
      sizeBytes: typeof item.size === 'number' && item.size > 0 ? item.size : 0,
      note: rule.note,
      recommended: rule.recommended,
    });
  }

  if (mappedAssets.size === 0) {
    return fallback;
  }

  const publishedAt =
    typeof raw.published_at === 'string' && raw.published_at.length >= 10
      ? raw.published_at.slice(0, 10)
      : fallback.publishedAt;

  const assets = [...mappedAssets.values()];
  const available = new Set(assets.map((asset) => `${asset.platform}:${asset.architecture}`));
  return {
    version,
    tagName,
    sourceVersion: fallback.sourceVersion,
    releaseUrl,
    publishedAt,
    assets: [...assets, ...fallback.assets.filter((asset) => !available.has(`${asset.platform}:${asset.architecture}`))],
  };
}

/**
 * Select the best recommended downloadable asset for a target OS platform.
 *
 * TOOL CONTRACT:
 *   Input: ReleaseSnapshot, DesktopDevice or null
 *   Output: primary compatible ReleaseAsset or undefined
 *   Side effects: None
 *   Deterministic: same input -> same output
 */
export function pickPrimaryAsset(snapshot: ReleaseSnapshot, device: DesktopDevice | null): ReleaseAsset | undefined {
  if (!device) return undefined;
  const candidates = snapshot.assets.filter((asset) => asset.platform === device.platform
    && (asset.architecture === 'universal' || asset.architecture === device.architecture));
  const current = candidates.filter((asset) => asset.version === snapshot.version);
  const compatible = current.length ? current : candidates;
  return compatible.find((asset) => asset.recommended) ?? compatible[0];
}
