/**
 * src/components/DownloadSection.tsx — OS-aware installer matrix and source build commands.
 *
 * CALLING SPEC:
 *   <DownloadSection locale={locale} device={device} release={release} isLiveRelease={isLive} />
 *   Side effects: Writes selected shell commands to navigator.clipboard on Copy button click.
 */
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  ExternalLink,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { SOURCE_BUILD_COMMANDS } from '../data/releases';
import { SITE_COPY } from '../data/siteCopy';
import { formatBytes, getPlatformDisplayName, pickText } from '../tools/formatters';
import { pickPrimaryAsset } from '../tools/releaseMapper';
import type { DesktopDevice, Locale, PlatformId, ReleaseSnapshot } from '../types/site';

interface DownloadSectionProps {
  readonly locale: Locale;
  readonly device: DesktopDevice | null;
  readonly release: ReleaseSnapshot;
  readonly isLiveRelease: boolean;
}

export function DownloadSection({
  locale,
  device,
  release,
  isLiveRelease,
}: DownloadSectionProps) {
  const [activeBuildTab, setActiveBuildTab] = useState<PlatformId>(device?.platform ?? 'windows');
  const [copied, setCopied] = useState(false);

  const primaryAsset = pickPrimaryAsset(release, device);
  const platforms: PlatformId[] = ['windows', 'linux', 'macos'];
  if (device) {
    platforms.splice(platforms.indexOf(device.platform), 1);
    platforms.unshift(device.platform);
  }
  const platformGroups = platforms.map((id) => ({
    id, items: release.assets.filter((item) => item.platform === id),
  })).filter((group) => group.items.length > 0);

  const activeRecipe = SOURCE_BUILD_COMMANDS[activeBuildTab];

  const handleCopyCommands = async () => {
    try {
      await navigator.clipboard.writeText(activeRecipe.commands.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="download" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
            {pickText(SITE_COPY.download.eyebrow, locale)}
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl">
            {pickText(SITE_COPY.download.title, locale)}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-sub)] sm:text-base">
            {pickText(SITE_COPY.download.subtitle, locale)}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs">
            {device && <span className="rounded-full border border-[var(--border-main)] bg-[var(--bg-card)] px-3 py-1 font-medium text-[var(--text-sub)]">
              {pickText(SITE_COPY.download.detectedPrefix, locale)}{' '}
              <strong className="text-[var(--text-main)]">
                {getPlatformDisplayName(device.platform, locale)}
                {device.architecture && ` · ${device.architecture}`}
              </strong>
            </span>}
            <span className="rounded-full border border-[var(--border-main)] bg-[var(--accent-subtle)] px-3 py-1 font-mono font-medium text-[var(--accent-text)]">
              {pickText(SITE_COPY.download.liveReleaseTag, locale)}: {release.tagName}
              {isLiveRelease ? ' · Live' : ''}
            </span>
            {release.sourceVersion !== release.tagName && (
              <span className="rounded-full border border-[var(--border-main)] bg-[var(--bg-card)] px-3 py-1 font-mono text-[var(--text-muted)]">
                {pickText(SITE_COPY.download.sourceVersionLabel, locale)}: {release.sourceVersion}
              </span>
            )}
          </div>
        </div>

        {/* Binary Installer Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {platformGroups.map((group) => {
            const isDetectedGroup = group.id === primaryAsset?.platform;
            return (
              <div
                key={group.id}
                className={`surface-card rounded-2xl p-6 ${
                  isDetectedGroup ? 'border-[var(--accent)]/60' : ''
                }`}
              >
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                  <h3 className="text-base font-bold text-[var(--text-main)]">{getPlatformDisplayName(group.id, locale)}</h3>
                  {isDetectedGroup && (
                    <span className="rounded-full bg-[var(--accent-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-text)]">
                      {pickText(SITE_COPY.download.recommendedTag, locale)}
                    </span>
                  )}
                </div>

                <div className="mt-4 space-y-3">
                  {group.items.map((asset) => (
                    <div
                      key={asset.downloadUrl}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-[var(--text-main)]">
                            {pickText(asset.label, locale)}
                          </span>
                          <span className="rounded bg-[var(--bg-card)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--accent-text)]">
                            {asset.format}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[var(--text-sub)]">
                          {pickText(asset.note, locale)}
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                          {asset.version !== release.version && `v${asset.version} · `}
                          {asset.fileName}
                          {asset.sizeBytes > 0 ? ` · ${formatBytes(asset.sizeBytes)}` : ''}
                        </p>
                      </div>

                      <a
                        href={asset.downloadUrl}
                        className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold ${
                          asset === primaryAsset ? 'btn-primary' : 'btn-secondary'
                        }`}
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>{locale === 'zh' ? '下载' : 'Download'}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Upgrade notice and release notes */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-main)] bg-[var(--warning-subtle)] p-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--warning)]" />
            <p className="text-xs leading-relaxed text-[var(--text-main)] sm:text-sm">
              {pickText(SITE_COPY.download.upgradeNote, locale)}
            </p>
          </div>
          <a
            href={release.releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
          >
            <span>{pickText(SITE_COPY.download.releaseNotesCta, locale)}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Source Build & macOS Panel */}
        <div className="surface-card mt-8 overflow-hidden rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-main)]">
              <Terminal className="h-4 w-4 text-[var(--accent-text)]" />
              <span>{pickText(SITE_COPY.download.buildHeading, locale)}</span>
            </div>

            <div className="flex items-center gap-1.5">
              {(['windows', 'linux', 'macos'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveBuildTab(tab)}
                  className={`rounded-lg px-3 py-1 text-xs font-medium uppercase ${
                    activeBuildTab === tab
                      ? 'bg-[var(--accent)] text-white'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-sub)] hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  {tab === 'macos' ? 'macOS' : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-[var(--text-main)]">
                  {pickText(activeRecipe.title, locale)}
                </h4>
                <p className="mt-1 text-xs text-[var(--text-sub)]">
                  {pickText(activeRecipe.prerequisite, locale)}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyCommands}
                className="btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--success)]" />
                    <span>{pickText(SITE_COPY.download.copiedLabel, locale)}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{pickText(SITE_COPY.download.copyLabel, locale)}</span>
                  </>
                )}
              </button>
            </div>

            <pre className="mt-4 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)] p-4 font-mono text-xs leading-6 text-slate-200">
              <code>{activeRecipe.commands.join('\n')}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
