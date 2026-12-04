/**
 * src/components/LightboxModal.tsx — Accessible full-resolution screenshot viewer modal.
 *
 * CALLING SPEC:
 *   <LightboxModal item={activeLightboxItem} items={ALL_SCREENSHOTS} locale={locale} onClose={...} onSelect={...} />
 *   Side effects: Registers keydown listener for Escape / ArrowLeft / ArrowRight while open.
 */
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { pickText } from '../tools/formatters';
import type { Locale, ScreenshotItem } from '../types/site';

export interface LightboxPayload {
  readonly imagePath: string;
  readonly title: string;
  readonly description: string;
}

interface LightboxModalProps {
  readonly payload: LightboxPayload | null;
  readonly galleryItems: readonly ScreenshotItem[];
  readonly locale: Locale;
  readonly onClose: () => void;
  readonly onChangePayload: (next: LightboxPayload) => void;
}

export function LightboxModal({
  payload,
  galleryItems,
  locale,
  onClose,
  onChangePayload,
}: LightboxModalProps) {
  const currentIndex = payload
    ? galleryItems.findIndex((item) => item.imagePath === payload.imagePath)
    : -1;

  const stepImage = (delta: number) => {
    if (galleryItems.length === 0) return;
    const base = currentIndex >= 0 ? currentIndex : 0;
    const nextIdx = (base + delta + galleryItems.length) % galleryItems.length;
    const nextItem = galleryItems[nextIdx];
    onChangePayload({
      imagePath: nextItem.imagePath,
      title: pickText(nextItem.title, locale),
      description: pickText(nextItem.description, locale),
    });
  };

  useEffect(() => {
    if (!payload) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') stepImage(-1);
      if (event.key === 'ArrowRight') stepImage(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!payload) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={payload.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#12151b] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
          <div>
            <h3 className="text-sm font-semibold text-white sm:text-base">{payload.title}</h3>
            <p className="mt-0.5 text-xs text-slate-400">{payload.description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#0b0d11] p-2 sm:p-4">
          <img
            src={payload.imagePath}
            alt={payload.title}
            className="max-h-[75vh] w-auto rounded-lg object-contain"
          />

          <button
            type="button"
            onClick={() => stepImage(-1)}
            aria-label="Previous screenshot"
            className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:bg-black"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => stepImage(1)}
            aria-label="Next screenshot"
            className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:bg-black"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
