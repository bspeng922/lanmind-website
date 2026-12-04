/**
 * src/components/ArchitectureSection.tsx — 7-layer architecture diagram & cryptographic specification cards.
 *
 * CALLING SPEC:
 *   <ArchitectureSection locale={locale} />
 *   Side effects: None.
 */
import { Cpu, Database, Lock, Radio, ShieldAlert } from 'lucide-react';
import { ARCHITECTURE_LAYERS, SECURITY_FACTS } from '../data/architecture';
import { SITE_COPY } from '../data/siteCopy';
import { pickText } from '../tools/formatters';
import type { Locale } from '../types/site';

interface ArchitectureSectionProps {
  readonly locale: Locale;
}

export function ArchitectureSection({ locale }: ArchitectureSectionProps) {
  return (
    <section id="architecture" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
            {pickText(SITE_COPY.architecture.eyebrow, locale)}
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl">
            {pickText(SITE_COPY.architecture.title, locale)}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-sub)] sm:text-base">
            {pickText(SITE_COPY.architecture.subtitle, locale)}
          </p>
        </div>

        {/* Topology Flow Summary */}
        <div className="surface-card mt-12 rounded-2xl p-5 sm:p-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-text)]">
                <Database className="h-4 w-4" />
                <span>{locale === 'zh' ? '1. 本机真相数据库' : '1. Local SQLite Truth'}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-sub)]">
                {locale === 'zh'
                  ? '每台设备独立运行 SQLite WAL，14 张业务表强制工作区隔离，离线全功能可用。'
                  : 'Every machine owns its SQLite WAL store across 14 workspace-scoped tables with full offline access.'}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--success)]">
                <Radio className="h-4 w-4" />
                <span>{locale === 'zh' ? '2. 局域网 P2P 对等网' : '2. Encrypted LAN Mesh'}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-sub)]">
                {locale === 'zh'
                  ? 'UDP 45991 自动发现 + 设备公钥 TOFU 固定 + 加密 TCP 按游标拉取增量日志。'
                  : 'UDP 45991 discovery + TOFU device key pinning + cursor-verified encrypted TCP log sync.'}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--warning)]">
                <Cpu className="h-4 w-4" />
                <span>{locale === 'zh' ? '3. 按需私有 AI & MCP' : '3. Optional Private AI & MCP'}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-sub)]">
                {locale === 'zh'
                  ? '按需接入内网 Ollama/vLLM/SGLang 或云端模型；AI 会话只存本地，同时内置 MCP 双向服务。'
                  : 'Connect private Ollama/vLLM/SGLang or cloud APIs on demand; AI chats remain local alongside MCP.'}
              </p>
            </div>
          </div>
        </div>

        {/* Split: 7 Layers + Security Specs */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-[var(--text-main)]">
              <ShieldAlert className="h-4 w-4 text-[var(--accent-text)]" />
              {pickText(SITE_COPY.architecture.layerHeading, locale)}
            </h3>
            <div className="space-y-2.5">
              {ARCHITECTURE_LAYERS.map((item, index) => (
                <div
                  key={item.id}
                  className="surface-card flex flex-col gap-1.5 rounded-xl p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        0{index + 1}
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-main)]">
                        {pickText(item.layer, locale)}
                      </span>
                      <span className="rounded-md bg-[var(--accent-subtle)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-text)]">
                        {item.stack}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-sub)]">
                      {pickText(item.responsibility, locale)}
                    </p>
                  </div>
                  <code className="shrink-0 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] text-[var(--text-muted)]">
                    {item.pathHint}
                  </code>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-[var(--text-main)]">
              <Lock className="h-4 w-4 text-[var(--accent-text)]" />
              {pickText(SITE_COPY.architecture.stackHeading, locale)}
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {SECURITY_FACTS.map((fact) => (
                <div key={fact.id} className="surface-card rounded-xl p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {pickText(fact.label, locale)}
                    </span>
                    <span className="font-mono text-sm font-bold text-[var(--accent-text)]">
                      {fact.value}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-sub)]">
                    {pickText(fact.detail, locale)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
