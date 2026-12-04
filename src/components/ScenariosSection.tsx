/**
 * src/components/ScenariosSection.tsx — Four target deployment scenarios for LanMind.
 *
 * CALLING SPEC:
 *   <ScenariosSection locale={locale} />
 *   Side effects: None.
 */
import { CheckCircle2, Lock, Sparkles, Users, WifiOff, type LucideIcon } from 'lucide-react';
import { SCENARIOS } from '../data/capabilities';
import { SITE_COPY } from '../data/siteCopy';
import { pickText } from '../tools/formatters';
import type { Locale, ScenarioCard } from '../types/site';

interface ScenariosSectionProps {
  readonly locale: Locale;
}

const SCENARIO_ICONS: Record<ScenarioCard['iconKey'], LucideIcon> = {
  users: Users,
  lock: Lock,
  wifiOff: WifiOff,
  sparkles: Sparkles,
};

export function ScenariosSection({ locale }: ScenariosSectionProps) {
  return (
    <section
      id="scenarios"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
            {pickText(SITE_COPY.scenarios.eyebrow, locale)}
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl">
            {pickText(SITE_COPY.scenarios.title, locale)}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-sub)] sm:text-base">
            {pickText(SITE_COPY.scenarios.subtitle, locale)}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SCENARIOS.map((item) => {
            const Icon = SCENARIO_ICONS[item.iconKey];
            return (
              <article key={item.id} className="surface-card flex flex-col rounded-2xl p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-subtle)] text-[var(--accent-text)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-main)]">
                    {pickText(item.title, locale)}
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-sub)]">
                  {pickText(item.summary, locale)}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
                  {item.highlights.map((point) => (
                    <li
                      key={point.en}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-sub)] sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                      <span>{pickText(point, locale)}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
