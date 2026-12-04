/**
 * src/components/CapabilitiesSection.tsx — 6-pillar capability showcase with live preview thumbnails.
 *
 * CALLING SPEC:
 *   <CapabilitiesSection locale={locale} onInspectImage={...} />
 *   Side effects: None.
 */
import {
  BookOpen,
  Bot,
  Calendar,
  Check,
  Expand,
  KanbanSquare,
  Layers,
  Network,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import { FEATURE_PILLARS } from '../data/capabilities';
import { pickText } from '../tools/formatters';
import type { FeaturePillar, Locale } from '../types/site';

interface CapabilitiesSectionProps {
  readonly locale: Locale;
  readonly onInspectImage: (imagePath: string, title: string, description: string) => void;
}

const PILLAR_ICONS: Record<FeaturePillar['iconKey'], LucideIcon> = {
  kanban: KanbanSquare,
  calendar: Calendar,
  book: BookOpen,
  network: Network,
  bot: Bot,
  shield: ShieldCheck,
  layers: Layers,
};

export function CapabilitiesSection({ locale, onInspectImage }: CapabilitiesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(FEATURE_PILLARS[0].id);
  const [shotIndex, setShotIndex] = useState<number>(0);

  const activePillar =
    FEATURE_PILLARS.find((item) => item.id === selectedId) ?? FEATURE_PILLARS[0];
  const activeShot =
    activePillar.screenshots[shotIndex] ?? activePillar.screenshots[0];
  const ActiveIcon = PILLAR_ICONS[activePillar.iconKey];

  const handleSelectPillar = (id: string) => {
    setSelectedId(id);
    setShotIndex(0);
  };

  return (
    <section id="features" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
            {locale === 'zh' ? '全栈一体化能力矩阵' : 'Unified Capability Matrix'}
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl">
            {locale === 'zh'
              ? '把团队真正高频使用的协作工具装进同一个本地客户端'
              : 'Six Core Modules Built Into One Fast Local Client'}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-sub)] sm:text-base">
            {locale === 'zh'
              ? '拒绝割裂的网页标签页与云端锁死。从日程排期、知识沉淀、局域网即时沟通到物理隔离传输与私有 AI，全部围绕工作区上下文原生打通。'
              : 'No fragmented browser tabs or vendor lock-in. Tasks, Wiki, LAN messaging, air-gap optical transfer, vault & AI share one unified workspace context.'}
          </p>
        </div>

        {/* Interactive Pillar Selector Tabs */}
        <div className="mt-12 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {FEATURE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.iconKey];
            const isSelected = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => handleSelectPillar(pillar.id)}
                className={`flex flex-col items-start gap-2 rounded-xl border p-3.5 text-left transition ${
                  isSelected
                    ? 'border-[var(--accent)] bg-[var(--accent-subtle)] shadow-sm'
                    : 'border-[var(--border-main)] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)]'
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${
                    isSelected ? 'text-[var(--accent-text)]' : 'text-[var(--text-muted)]'
                  }`}
                />
                <span className="text-xs font-semibold text-[var(--text-main)]">
                  {pickText(pillar.badge, locale)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Deep Dive */}
        <div className="surface-card mt-6 grid gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-main)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent-text)]">
              <ActiveIcon className="h-3.5 w-3.5" />
              <span>{activePillar.specTag}</span>
            </div>

            <h3 className="mt-4 text-xl font-bold text-[var(--text-main)] sm:text-2xl">
              {pickText(activePillar.title, locale)}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-sub)] sm:text-base">
              {pickText(activePillar.subtitle, locale)}
            </p>

            <ul className="mt-6 space-y-3">
              {activePillar.bullets.map((bullet) => (
                <li key={bullet.en} className="flex items-start gap-3 text-sm text-[var(--text-sub)]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--success-subtle)] text-[var(--success)]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="leading-relaxed">{pickText(bullet, locale)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            {activeShot && (
              <div className="overflow-hidden rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)]">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    onInspectImage(
                      activeShot.imagePath,
                      pickText(activeShot.title, locale),
                      pickText(activeShot.description, locale)
                    )
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onInspectImage(
                        activeShot.imagePath,
                        pickText(activeShot.title, locale),
                        pickText(activeShot.description, locale)
                      );
                    }
                  }}
                  className="group relative cursor-zoom-in bg-[#0f1115]"
                >
                  <img
                    src={activeShot.imagePath}
                    alt={pickText(activeShot.title, locale)}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-top transition duration-300 group-hover:scale-[1.01]"
                  />
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-md bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    <Expand className="h-3 w-3" />
                    {locale === 'zh' ? '放大' : 'Zoom'}
                  </span>
                </div>

                <div className="border-t border-[var(--border-subtle)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[var(--text-main)]">
                      {pickText(activeShot.title, locale)}
                    </p>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      #{activeShot.number}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-sub)]">
                    {pickText(activeShot.description, locale)}
                  </p>

                  {activePillar.screenshots.length > 1 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {activePillar.screenshots.map((shot, idx) => (
                        <button
                          key={shot.id}
                          type="button"
                          onClick={() => setShotIndex(idx)}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-medium ${
                            idx === shotIndex
                              ? 'bg-[var(--accent)] text-white'
                              : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-sub)] hover:bg-[var(--bg-hover)]'
                          }`}
                        >
                          {pickText(shot.title, locale)}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
