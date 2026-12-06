/**
 * src/tools/tools.test.ts — Unit tests for pure utility tools.
 *
 * CALLING SPEC:
 *   Run via `npm test` (`node --experimental-strip-types --test src/tools/*.test.ts`).
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { FALLBACK_RELEASE } from '../data/releases.ts';
import { detectPlatform, formatBytes, getPlatformDisplayName, pickText } from './formatters.ts';
import { mapGitHubRelease, matchAssetRule, pickPrimaryAsset } from './releaseMapper.ts';

test('pickText selects Chinese or English text deterministically', () => {
  const pair = { zh: '智域协同', en: 'LanMind' };
  assert.equal(pickText(pair, 'zh'), '智域协同');
  assert.equal(pickText(pair, 'en'), 'LanMind');
});

test('formatBytes formats zero, kilobytes, and megabytes accurately', () => {
  assert.equal(formatBytes(0), '0 B');
  assert.equal(formatBytes(-10), '0 B');
  assert.equal(formatBytes(512), '512 B');
  assert.equal(formatBytes(16483909), '15.7 MB');
  assert.equal(formatBytes(95984120), '91.5 MB');
});

test('detectPlatform identifies Windows, macOS, and desktop Linux', () => {
  assert.equal(detectPlatform('Mozilla/5.0 (Windows NT 10.0; Win64; x64)'), 'windows');
  assert.equal(detectPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5)'), 'macos');
  assert.equal(detectPlatform('Mozilla/5.0 (X11; Ubuntu; Linux x86_64)'), 'linux');
  assert.equal(detectPlatform('Mozilla/5.0 (Linux; Android 14)'), null);
  assert.equal(detectPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)'), null);
  assert.equal(detectPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)'), 'macos');
  assert.equal(detectPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)', 5), null);
  assert.equal(detectPlatform(''), null);
  assert.equal(getPlatformDisplayName('linux', 'en'), 'Linux');
});

test('matchAssetRule classifies official installers and ignores signature files', () => {
  assert.equal(matchAssetRule('LanMind_0.2.4_x64-setup.exe')?.id, 'win-nsis');
  assert.equal(matchAssetRule('LanMind_0.2.4_x64_zh-CN.msi')?.id, 'win-msi-zh');
  assert.equal(matchAssetRule('LanMind_0.2.4_amd64.deb')?.id, 'linux-deb');
  assert.equal(matchAssetRule('LanMind_0.2.4_amd64.AppImage')?.id, 'linux-appimage');
  assert.equal(matchAssetRule('LanMind-0.2.4-1.x86_64.rpm')?.id, 'linux-rpm');
  assert.equal(matchAssetRule('LanMind_0.2.5_aarch64.dmg')?.id, 'mac-dmg-arm64');
  assert.equal(matchAssetRule('LanMind_0.2.5_x64.dmg')?.id, 'mac-dmg-x64');
  assert.equal(matchAssetRule('LanMind_0.2.4_x64-setup.exe.sig'), null);
});

test('mapGitHubRelease parses valid API responses and falls back on malformed input', () => {
  assert.deepEqual(mapGitHubRelease(null, FALLBACK_RELEASE), FALLBACK_RELEASE);
  assert.deepEqual(mapGitHubRelease({ tag_name: 'v0.2.5', assets: [] }, FALLBACK_RELEASE), FALLBACK_RELEASE);

  const mapped = mapGitHubRelease(
    {
      tag_name: 'v0.2.5',
      html_url: 'https://github.com/bspeng922/lanmind/releases/tag/v0.2.5',
      published_at: '2026-12-05T10:00:00Z',
      assets: [
        {
          name: 'LanMind_0.2.5_x64-setup.exe',
          size: 17000000,
          browser_download_url: 'https://github.com/bspeng922/lanmind/releases/download/v0.2.5/LanMind_0.2.5_x64-setup.exe',
        },
        {
          name: 'LanMind_0.2.5_amd64.deb',
          size: 21500000,
          browser_download_url: 'https://github.com/bspeng922/lanmind/releases/download/v0.2.5/LanMind_0.2.5_amd64.deb',
        },
        {
          name: 'LanMind_0.2.5_aarch64.dmg',
          size: 20000000,
          browser_download_url: 'https://github.com/bspeng922/lanmind/releases/download/v0.2.5/LanMind_0.2.5_aarch64.dmg',
        },
        {
          name: 'LanMind_0.2.5_x64.dmg',
          size: 21000000,
          browser_download_url: 'https://github.com/bspeng922/lanmind/releases/download/v0.2.5/LanMind_0.2.5_x64.dmg',
        },
      ],
    },
    FALLBACK_RELEASE
  );

  assert.equal(mapped.version, '0.2.5');
  assert.equal(mapped.tagName, 'v0.2.5');
  assert.equal(mapped.publishedAt, '2026-12-05');
  assert.equal(mapped.assets.length, 4);
  assert.equal(pickPrimaryAsset(mapped, { platform: 'windows', architecture: 'x64' })?.id, 'LanMind_0.2.5_x64-setup.exe');
  assert.equal(pickPrimaryAsset(mapped, { platform: 'linux', architecture: 'x64' })?.id, 'LanMind_0.2.5_amd64.deb');
  assert.equal(pickPrimaryAsset(mapped, { platform: 'macos', architecture: 'arm64' })?.fileName, 'LanMind_0.2.5_aarch64.dmg');
  assert.equal(pickPrimaryAsset(mapped, { platform: 'macos', architecture: 'x64' })?.fileName, 'LanMind_0.2.5_x64.dmg');
});

test('a partial release retains verified downloads and recommends only compatible architectures', () => {
  const names = ['LanMind_0.3.0_aarch64-setup.exe', 'LanMind_0.3.0_x64-setup.exe', 'LanMind_0.3.0_universal.dmg'];
  const assets = names.map(name => ({ name, browser_download_url: `https://example.com/${name}` }));
  const mapped = mapGitHubRelease({ tag_name: 'v0.3.0', assets }, FALLBACK_RELEASE);
  assert.equal(new Set(mapped.assets.map(item => item.id)).size, mapped.assets.length);
  assert.equal(pickPrimaryAsset(mapped, { platform: 'windows', architecture: 'arm64' })?.fileName, names[0]);
  assert.equal(pickPrimaryAsset(mapped, { platform: 'windows', architecture: 'x64' })?.fileName, names[1]);
  assert.equal(pickPrimaryAsset(mapped, { platform: 'macos', architecture: 'arm64' })?.fileName, names[2]);
  assert.equal(pickPrimaryAsset(mapped, { platform: 'linux', architecture: 'x64' })?.version, FALLBACK_RELEASE.version);
  assert.equal(pickPrimaryAsset(mapped, { platform: 'linux', architecture: 'arm64' }), undefined);
  assert.equal(pickPrimaryAsset(mapped, null), undefined);
});
