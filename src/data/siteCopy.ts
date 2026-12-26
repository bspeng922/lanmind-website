/**
 * src/data/siteCopy.ts — Top-level bilingual UI labels for navigation, hero, sections, and footer.
 *
 * CALLING SPEC:
 *   SITE_COPY: structured copy dictionary keyed by section.
 *   Side effects: None.
 */
import type { BilingualText } from '../types/site';

interface SiteCopySchema {
  readonly brand: {
    readonly name: BilingualText;
    readonly englishName: string;
    readonly tagline: BilingualText;
  };
  readonly nav: {
    readonly features: BilingualText;
    readonly gallery: BilingualText;
    readonly architecture: BilingualText;
    readonly scenarios: BilingualText;
    readonly download: BilingualText;
    readonly docs: BilingualText;
  };
  readonly hero: {
    readonly eyebrow: BilingualText;
    readonly headlineStart: BilingualText;
    readonly headlineHighlight: BilingualText;
    readonly subheadline: BilingualText;
    readonly primaryCta: BilingualText;
    readonly secondaryCta: BilingualText;
    readonly previewHint: BilingualText;
    readonly platformsNote: BilingualText;
    readonly badges: readonly BilingualText[];
  };
  readonly gallery: {
    readonly eyebrow: BilingualText;
    readonly title: BilingualText;
    readonly subtitle: BilingualText;
    readonly filterAll: BilingualText;
    readonly filterWorkspace: BilingualText;
    readonly filterKnowledge: BilingualText;
    readonly filterNetwork: BilingualText;
    readonly filterSecurity: BilingualText;
    readonly zoomHint: BilingualText;
  };
  readonly architecture: {
    readonly eyebrow: BilingualText;
    readonly title: BilingualText;
    readonly subtitle: BilingualText;
    readonly layerHeading: BilingualText;
    readonly stackHeading: BilingualText;
  };
  readonly scenarios: {
    readonly eyebrow: BilingualText;
    readonly title: BilingualText;
    readonly subtitle: BilingualText;
  };
  readonly download: {
    readonly eyebrow: BilingualText;
    readonly title: BilingualText;
    readonly subtitle: BilingualText;
    readonly detectedPrefix: BilingualText;
    readonly recommendedTag: BilingualText;
    readonly liveReleaseTag: BilingualText;
    readonly sourceVersionLabel: BilingualText;
    readonly upgradeNote: BilingualText;
    readonly releaseNotesCta: BilingualText;
    readonly buildHeading: BilingualText;
    readonly copyLabel: BilingualText;
    readonly copiedLabel: BilingualText;
  };
  readonly docs: {
    readonly eyebrow: BilingualText;
    readonly title: BilingualText;
    readonly subtitle: BilingualText;
  };
  readonly footer: {
    readonly summary: BilingualText;
    readonly licenseNote: BilingualText;
    readonly deployHint: BilingualText;
  };
}

export const SITE_COPY: SiteCopySchema = {
  brand: {
    name: { zh: '智域协同', en: 'LanMind' },
    englishName: 'LanMind',
    tagline: { zh: '本地优先 · 局域网去中心化协作', en: 'Local-First Decentralized LAN Workspace' },
  },
  nav: {
    features: { zh: '核心能力', en: 'Features' },
    gallery: { zh: '界面预览', en: 'Gallery' },
    architecture: { zh: '技术架构', en: 'Architecture' },
    scenarios: { zh: '适用场景', en: 'Scenarios' },
    download: { zh: '下载安装', en: 'Download' },
    docs: { zh: '文档', en: 'Docs' },
  },
  hero: {
    eyebrow: { zh: '开源桌面协作平台 · MIT License', en: 'Open-Source Desktop Suite · MIT License' },
    headlineStart: { zh: '无需中心服务器', en: 'Local-First Collaboration' },
    headlineHighlight: { zh: '局域网里的全能协作大脑', en: 'Zero Central Server Required' },
    subheadline: {
      zh: '智域协同（LanMind）将多维任务排期、桌面壁纸日历、Wiki 知识库、局域网加密 P2P 通讯、光学隔空传输、零知识密码库与多模型 AI 智能体集成在一个跨平台客户端中。每台设备本机 SQLite 独立存储，连入局域网即刻自动发现与增量加密同步。',
      en: 'Unify task scheduling, an OS-pinned desktop calendar, Wiki knowledge base, encrypted LAN P2P chat & file sync, optical air-gap transfer, zero-knowledge password vault, and multi-model AI agents in one Tauri 2 + SQLite desktop app.',
    },
    primaryCta: { zh: '免费下载安装包', en: 'Download Installer' },
    secondaryCta: { zh: '浏览 14 张实机界面', en: 'Explore 14 Screenshots' },
    previewHint: {
      zh: '点击下方标签实时切换真实桌面截图（1440×900 夹具渲染）',
      en: 'Switch tabs below to inspect real 1440×900 desktop renders',
    },
    platformsNote: {
      zh: 'Windows x64 · macOS（Apple 芯片 / Intel）· Linux x86_64',
      en: 'Windows x64 · macOS (Apple silicon / Intel) · Linux x86_64',
    },
    badges: [
      { zh: 'Tauri 2 + React 19 + SQLite', en: 'Tauri 2 + React 19 + SQLite' },
      { zh: 'UDP 45991 零服务器发现', en: 'UDP 45991 Zero-Server Sync' },
      { zh: 'Ollama / vLLM / OpenAI / Claude', en: 'Ollama / vLLM / OpenAI / Claude' },
      { zh: '暗色碳黑 & 钛白液态玻璃', en: 'Obsidian Carbon & Crisp Liquid Glass' },
    ],
  },
  gallery: {
    eyebrow: { zh: '实机界面全景', en: 'Real Interface Showcase' },
    title: { zh: '14 个真实核心视图，暗亮双主题与液态玻璃一镜到底', en: '14 Real App Views Across Dark, Light & Liquid Glass' },
    subtitle: {
      zh: '全部截图均由客户端内置渲染夹具在 1440×900 分辨率下直接生成，点击任意卡片可放大浏览高清细节。',
      en: 'Every preview is rendered directly at 1440×900 from the live application UI. Click any card to inspect full-size.',
    },
    filterAll: { zh: '全部视图 (14)', en: 'All Views (14)' },
    filterWorkspace: { zh: '任务与日历', en: 'Tasks & Calendar' },
    filterKnowledge: { zh: 'Wiki 与 AI 汇报', en: 'Wiki & AI' },
    filterNetwork: { zh: '通讯与配置', en: 'LAN & Settings' },
    filterSecurity: { zh: '隔离与安全', en: 'Air-Gap & Security' },
    zoomHint: { zh: '点击放大预览', en: 'Click to inspect' },
  },
  architecture: {
    eyebrow: { zh: '可验证的工程底座', en: 'Verifiable Engineering' },
    title: { zh: '七层本地优先架构，端到端加密与工作区隔离', en: '7-Layer Local-First Architecture & Cryptographic Boundaries' },
    subtitle: {
      zh: 'React 渲染层与 Rust 受信任桌面核心打包在统一进程内，本地 SQLite 是唯一事实来源；所有网络同步、文件共享与扩展运行均在显式边界内执行。',
      en: 'React UI and Rust core run side-by-side inside Tauri 2 with SQLite as local source of truth and explicit security boundaries.',
    },
    layerHeading: { zh: '端侧分层职责', en: 'Client Architecture Layers' },
    stackHeading: { zh: '密码学与协议参数', en: 'Protocols & Crypto Specs' },
  },
  scenarios: {
    eyebrow: { zh: '典型应用现场', en: 'Built For Real Environments' },
    title: { zh: '从同室协作到物理断网，始终保持完整工作流', en: 'From Open Offices to Air-Gapped Vaults' },
    subtitle: {
      zh: '无论是在高协同度的研发办公室，还是不允许接通公网的合规内网或交付现场，智域协同都能稳定运转。',
      en: 'Engineered to stay productive across daily office LANs, disconnected customer sites, and strict air-gapped intranets.',
    },
  },
  download: {
    eyebrow: { zh: '获取智域协同', en: 'Get LanMind' },
    title: { zh: '跨平台桌面安装与源码构建', en: 'Cross-Platform Installers & Source Builds' },
    subtitle: {
      zh: 'Windows、macOS 和 Linux AppImage 支持后台下载并验证更新签名，确认后自动安装。DEB 和 RPM 请通过系统包管理器升级。',
      en: 'Windows, macOS, and Linux AppImage builds download and verify signed updates in the background. Installation starts after you confirm. Update DEB and RPM builds through your package manager.',
    },
    detectedPrefix: { zh: '已识别当前系统：', en: 'Detected OS:' },
    recommendedTag: { zh: '推荐', en: 'Recommended' },
    liveReleaseTag: { zh: '最新发布版本', en: 'Latest Release' },
    sourceVersionLabel: { zh: '主干源码版本', en: 'Source Version' },
    upgradeNote: {
      zh: '升级前请退出应用，备份完整数据目录（含 SQLite 数据库和加密密钥）。局域网协议 v6 与 v5 不互通，请将同一工作区的所有设备一起升级。v0.2.5 及更早版本需手动安装。',
      en: 'Quit LanMind and back up the full data folder, including the SQLite database and encryption keys. LAN protocols v6 and v5 cannot sync. Upgrade all devices in a workspace together. Install manually from v0.2.5 or earlier.',
    },
    releaseNotesCta: { zh: '查看本版本更新说明', en: 'View Release Notes' },
    buildHeading: { zh: '本地开发与源码打包', en: 'Build From Source' },
    copyLabel: { zh: '复制命令', en: 'Copy' },
    copiedLabel: { zh: '已复制', en: 'Copied' },
  },
  docs: {
    eyebrow: { zh: '深入技术文档', en: 'Technical Documentation' },
    title: { zh: '协议规范、安全边界与插件开发指南', en: 'Specs, Security Boundaries & Extension Guides' },
    subtitle: {
      zh: '所有同步协议、LMFT/1 光学传输格式、MCP 工具清单与密码库实现均提供完整开源文档。',
      en: 'Every sync protocol, LMFT/1 optical spec, MCP tool contract, and vault design is documented in the open.',
    },
  },
  footer: {
    summary: {
      zh: '智域协同（LanMind）— 面向办公室、项目现场与隔离内网团队的本地优先去中心化协作桌面平台。',
      en: 'LanMind — Local-first, zero-server team collaboration desktop suite built with Tauri 2, React 19, Rust, and SQLite.',
    },
    licenseNote: { zh: '基于 MIT License 开源', en: 'Open Source under MIT License' },
    deployHint: { zh: 'Cloudflare Pages 就绪 · 静态边缘分发', en: 'Cloudflare Pages Ready · Edge Static Delivery' },
  },
};
