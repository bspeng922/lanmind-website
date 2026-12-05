/**
 * src/hooks/useLatestRelease.ts — Client-side release sync with GitHub Releases API.
 *
 * CALLING SPEC:
 *   useLatestRelease() -> { release: ReleaseSnapshot, isLive: boolean }
 *   Starts immediately with verified FALLBACK_RELEASE, updates asynchronously if GitHub API responds.
 *   Side effects: Single GET request to GitHub public releases endpoint on mount.
 */
import { useEffect, useState } from 'react';
import { FALLBACK_RELEASE, LATEST_RELEASE_API } from '../data/releases';
import { mapGitHubRelease } from '../tools/releaseMapper';
import type { ReleaseSnapshot } from '../types/site';

export function useLatestRelease(): { readonly release: ReleaseSnapshot; readonly isLive: boolean } {
  const [release, setRelease] = useState<ReleaseSnapshot>(FALLBACK_RELEASE);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function syncRelease() {
      try {
        const response = await fetch(LATEST_RELEASE_API, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!response.ok) return;
        const json: unknown = await response.json();
        const mapped = mapGitHubRelease(json, FALLBACK_RELEASE);
        setRelease(mapped);
        setIsLive(mapped !== FALLBACK_RELEASE);
      } catch {
        // Keep verified fallback snapshot offline or when rate-limited
      }
    }

    void syncRelease();
    return () => controller.abort();
  }, []);

  return { release, isLive };
}
