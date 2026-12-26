/**
 * src/data/capabilities.ts — Feature pillars, scenarios, and technical doc links.
 *
 * CALLING SPEC:
 *   FEATURE_PILLARS: 6 cohesive capability domains with deep technical bullets and mapped screenshots.
 *   SCENARIOS: 4 real-world deployment environments for LanMind.
 *   DOC_LINKS: direct links to upstream technical manuals in bspeng922/lanmind.
 *   Side effects: None.
 */
import type { DocLinkItem, FeaturePillar, ScenarioCard } from '../types/site';
import { ALL_SCREENSHOTS } from './screenshots';
import { REPO_URL } from './releases';

const byId = (ids: readonly string[]) =>
  ids
    .map((id) => ALL_SCREENSHOTS.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

export const FEATURE_PILLARS: readonly FeaturePillar[] = [
  {
    id: 'tasks-calendar',
    badge: { zh: '排期与桌面效率', en: 'Planning & Desktop' },
    title: { zh: '多维任务排期与桌面壁纸日历', en: 'Multi-View Planning & Desktop Calendar' },
    subtitle: {
      zh: '列表、看板、月/周/日历与 7/14 天时间线四视图无缝联动；独立透明日历直嵌系统桌面底层，Win+D 不隐藏、双击单元格即刻记事。',
      en: 'List, Kanban, Calendar, and 7/14-day Timeline views backed by an OS-wallpaper-pinned translucent desktop calendar.',
    },
    iconKey: 'kanban',
    specTag: 'P1–P4 · 5 State Groups · 30-Day Bin',
    bullets: [
      {
        zh: 'P1–P4 优先级、自定义项目状态、独立子任务与内联检查清单，支持同维度「或」/跨维度「且」多选筛选',
        en: 'P1–P4 priorities, custom project states, subtasks, inline checklists, and multi-dimensional filters',
      },
      {
        zh: '结构化循环规则（按天/周/月/年及月末对齐），完成当期自动推进，逾期不堆积历史幽灵任务',
        en: 'Structured recurrence rules (day/week/month/year with month-end snapping) without overdue ghost clutter',
      },
      {
        zh: 'Win32 Shell Window / macOS kCGDesktopWindowLevel 常驻桌面层，融合农历节气与法定调休，支持 Ctrl/Cmd+K 全局命令面板',
        en: 'Native desktop layer anchoring on Windows & macOS with Lunar solar terms, holidays & Ctrl/Cmd+K command palette',
      },
      {
        zh: '30 天任务回收站支持单项与整组级联恢复，近 50 次导出审计与版本化归档 + 附件资源健康扫描',
        en: '30-day Recycle Bin with cascade restore, versioned JSON/CSV export history & missing attachment audits',
      },
    ],
    screenshots: byId([
      'kanban-board',
      'tasks-list',
      'calendar-view',
      'timeline-view',
      'desktop-calendar',
      'recycle-bin',
    ]),
  },
  {
    id: 'wiki-knowledge',
    badge: { zh: '团队沉淀与知识', en: 'Wiki & Knowledge' },
    title: { zh: '本地优先 Wiki 知识库与历史对比', en: 'Local-First Wiki & Revision Diffs' },
    subtitle: {
      zh: '所见即所得与 Markdown 源码即时切换，内置技术图表渲染、版本差异对比与带附件 ZIP 归档，知识随项目增量同步到每位成员本机。',
      en: 'Instant WYSIWYG/Markdown switching, technical diagrams, revision diffs, AI polish, and attachment-bundled ZIP archives.',
    },
    iconKey: 'book',
    specTag: 'LaTeX · Mermaid · PlantUML · ECharts',
    bullets: [
      {
        zh: '多级嵌套页面树、全文检索、实时标题大纲与全宽/居中阅读模式切换',
        en: 'Nested page tree, full-text search, live heading outline, and centered/full-width reading modes',
      },
      {
        zh: '原生渲染 LaTeX 数学公式、Mermaid、Flowchart、PlantUML、Markmap 思维导图与 ECharts 图表',
        en: 'Native rendering for LaTeX math, Mermaid, Flowchart, PlantUML, Markmap mindmaps & ECharts',
      },
      {
        zh: '支持 AI 划词/全文润色与差异采纳、未发布草稿冲突保护、历史版本对比回退及页面评论',
        en: 'AI inline/full-doc polish with diff acceptance, draft conflict guard, revision comparison & page comments',
      },
      {
        zh: '支持含 assets/ 附件目录的完整 ZIP 批量导出与受控局域网网页分享',
        en: 'Full ZIP archive export with assets/ attachments and controlled LAN web page sharing',
      },
    ],
    screenshots: byId(['wiki-kb']),
  },
  {
    id: 'lan-p2p',
    badge: { zh: '零服务器协同', en: 'Zero-Server P2P' },
    title: { zh: '局域网自动发现、增量同步与加密通讯', en: 'LAN Auto-Discovery, Sync & Encrypted Chat' },
    subtitle: {
      zh: '无需部署服务器或账号系统。同网段设备通过 UDP 45991 自动发现，签名握手后建立加密 TCP 增量同步通道与实时办公通讯。',
      en: 'Zero servers required. Peers discover via UDP 45991 and exchange signed, encrypted incremental logs & chat over TCP.',
    },
    iconKey: 'network',
    specTag: 'UDP 45991 · ChaCha20-Poly1305 · 2 GB Share',
    bullets: [
      {
        zh: '本地编辑后立即唤醒在线设备同步。离线时可继续工作，重连后自动补传变更。',
        en: 'Local edits wake online peers for sync. Keep working offline and catch up automatically on reconnect.',
      },
      {
        zh: '支持广播、项目频道、群聊与单聊。进入会话直接查看最近消息，向上滚动加载历史。',
        en: 'Use broadcasts, project channels, groups, or direct messages. See recent messages on entry and scroll up for history.',
      },
      {
        zh: '内置桌面截图涂鸦标注、消息一键转任务，以及 1 MiB 分块、SHA-256 校验与 ChaCha20-Poly1305 加密文件传输',
        en: 'Built-in screenshot markup, 1-click chat-to-task conversion, and 1 MiB chunked SHA-256 + ChaCha20-Poly1305 transfers',
      },
      {
        zh: '工作区级实时共享目录（cap-std 沙箱约束防路径穿越），支持只读/只增可写模式与单文件 2 GB 断点下载',
        en: 'Real-time workspace shared folders (cap-std path confinement) with resumable transfers up to 2 GB per file',
      },
    ],
    screenshots: byId(['lan-chat', 'llm-settings']),
  },
  {
    id: 'ai-workspace',
    badge: { zh: '私有智能工作台', en: 'Private AI & Reports' },
    title: { zh: '多模型 AI 智能体、追问交互与 PPTX 汇报', en: 'Multi-Model AI Agent & 16:9 PPTX Reports' },
    subtitle: {
      zh: '按需连接内网 Ollama / vLLM / SGLang 或云端 OpenAI / Anthropic 接口；会话仅存本机不上传，助你拆解任务、处理文件并一键生成周报 PPTX。',
      en: 'Connect local Ollama, vLLM, SGLang, OpenAI, or Anthropic endpoints. Chats stay local; generate tasks, docs & 16:9 PPTX decks.',
    },
    iconKey: 'bot',
    specTag: 'Ollama · vLLM · SGLang · 16:9 PPTX',
    bullets: [
      {
        zh: '按对话、Agent、快速解析、汇报四大用途独立路由默认模型，API 密钥由系统凭据库安全保管',
        en: 'Per-purpose model routing (Chat, Agent, Quick Parse, Reports) with OS-credential-protected API keys',
      },
      {
        zh: '面对模糊指令时主动弹出结构化追问卡片（分组单选/多选 + 补充说明），结果一键转为任务或 Wiki',
        en: 'Structured clarification cards (grouped choices + notes) for ambiguous prompts, turning answers into tasks or Wiki pages',
      },
      {
        zh: '支持授权目录读写审批与加密备份恢复、PDF/DOCX/XLSX 文本提取导出、沙箱 JS 脚本与定时只读巡检任务',
        en: 'Explicitly approved directory tools with backup rollback, PDF/DOCX/XLSX text extraction, sandboxed JS & scheduled jobs',
      },
      {
        zh: '按周期汇总任务，导出 CSV 或 JSON 任务清单，也可编辑提示词生成工作汇报或 16:9 PPTX。',
        en: 'Summarize tasks by reporting period, export the task list as CSV or JSON, or edit the prompt to generate a report or a 16:9 PPTX deck.',
      },
    ],
    screenshots: byId(['ai-agent', 'report-studio']),
  },
  {
    id: 'airgap-security',
    badge: { zh: '物理隔离与零知识安全', en: 'Air-Gap & Zero-Knowledge' },
    title: { zh: 'LMFT/1 光学隔空传文件与独立加密密码库', en: 'LMFT/1 Optical Transfer & Zero-Knowledge Vault' },
    subtitle: {
      zh: '在没有网络甚至物理断网的涉密交付现场，通过动态二维码单向高速传输文件；配合 Argon2id 零知识密码库守住每份凭据与 SSH 密钥。',
      en: 'Cross physical air-gaps via RaptorQ animated QR streams and protect credentials & SSH keys inside an Argon2id local vault.',
    },
    iconKey: 'shield',
    specTag: 'Zstd + AES-256-GCM + RaptorQ · Argon2id',
    bullets: [
      {
        zh: 'LMFT/1 光学传输协议：本地 Zstandard 压缩、可选 AES-256-GCM 加密与 RaptorQ 前向纠错编码，中途切入可自动补包',
        en: 'LMFT/1 optical protocol: Zstd compression, optional AES-256-GCM encryption & RaptorQ FEC for mid-stream capture recovery',
      },
      {
        zh: '附带独立离线 PWA 接收器，支持手机/电脑摄像头实时扫码、录像与照片序列单向还原并持久化断点进度',
        en: 'Ships an offline PWA receiver decoding live camera feeds, recorded video, or images with persistent resume progress',
      },
      {
        zh: '独立密码库插件：Argon2id 密钥派生 + XChaCha20-Poly1305 本地加密快照，支持 30 秒剪贴板自动清理与一次性恢复密钥',
        en: 'Zero-knowledge Vault: Argon2id + XChaCha20-Poly1305 encryption, 30s clipboard auto-clear & one-time recovery key',
      },
      {
        zh: '支持 Ed25519 / RSA SSH 密钥管理、Bitwarden/CSV 导入、.lmvault 加密备份及一对一聊天端到端密文分享',
        en: 'Manages Ed25519/RSA SSH keys, Bitwarden/CSV imports, .lmvault encrypted backups & 1-on-1 encrypted chat sharing',
      },
    ],
    screenshots: byId(['optical-transfer', 'password-vault']),
  },
  {
    id: 'workspace-extensibility',
    badge: { zh: '组织隔离与开放生态', en: 'Isolation & Ecosystem' },
    title: { zh: '多工作区加密隔离、双向 MCP 与网页插件中心', en: 'Workspace Isolation, MCP & Web Plugins' },
    subtitle: {
      zh: '每个工作区拥有独立的同步边界与本地凭据；同时通过 Streamable HTTP MCP 与受限 WebView 插件体系连接外部工具链。',
      en: 'Cryptographically separated workspaces paired with bidirectional MCP (25 tools) and signed .lmpk web plugins.',
    },
    iconKey: 'layers',
    specTag: 'MCP Port 45992 · 25 Tools · .lmpk Sandbox',
    bullets: [
      {
        zh: '14 张业务表强制工作区隔离，切区即重建网络运行时并失效旧上下文请求，支持所有者/管理员/成员/访客四级角色与组织树',
        en: '14 workspace-scoped SQLite tables; switching workspaces tears down stale network contexts and enforces RBAC roles',
      },
      {
        zh: '内置 Streamable HTTP MCP Server（端口 45992，256-bit Bearer Token 鉴权），向 Claude Code / Cursor 等暴露 19 只读 + 6 写入工具',
        en: 'Built-in Streamable HTTP MCP Server (port 45992, 256-bit Bearer Token) exposing 19 read + 6 write workspace tools',
      },
      {
        zh: '内置 MCP Client 支持表单或 JSON 接入外部 Streamable HTTP 及可信 stdio MCP 服务，无缝拓展 Agent 能力边界',
        en: 'Built-in MCP Client integrates external Streamable HTTP and trusted stdio MCP servers directly into the AI Agent',
      },
      {
        zh: '支持签名 .lmpk 网页插件与局域网插件市场分发，运行在独立受限 WebView 沙箱并支持双人局域网实时插件会话',
        en: 'Distribute signed .lmpk web plugins across the LAN marketplace inside sandboxed WebViews with 2-player LAN sessions',
      },
    ],
    screenshots: byId(['workspace-settings', 'llm-settings']),
  },
];

export const SCENARIOS: readonly ScenarioCard[] = [
  {
    id: 'lan-team',
    iconKey: 'users',
    title: { zh: '同网络研发与办公团队', en: 'Co-Located Teams on Shared LAN' },
    summary: {
      zh: '同一办公室或园区内网下开箱即用，告别公有云 SaaS 订阅成本与私有化服务器运维负担。',
      en: 'Instant teamwork across any office or campus LAN without SaaS subscriptions or server maintenance.',
    },
    highlights: [
      { zh: '打开客户端即通过 UDP 自动发现同事节点', en: 'Automatic UDP peer discovery on launch' },
      { zh: '项目任务、Wiki 文档、群聊与共享目录一键对齐', en: 'Tasks, Wiki, chat & shared folders sync seamlessly' },
      { zh: '桌面日历壁纸层常驻，随时跟进今日待办', en: 'Always-visible desktop calendar widget for daily focus' },
    ],
  },
  {
    id: 'airgap-intranet',
    iconKey: 'lock',
    title: { zh: '涉密隔离内网与数据合规环境', en: 'Air-Gapped & Regulated Intranets' },
    summary: {
      zh: '任务和文档可离线使用，AI 可接入内网模型。无法连接 GitHub 时自动隐藏更新入口。',
      en: 'Work on tasks and documents offline and connect to local AI models. Update controls disappear when GitHub is unreachable.',
    },
    highlights: [
      { zh: '无任何遥测上报或必须连接的外部业务后端', en: 'Zero external telemetry or mandatory cloud endpoints' },
      { zh: 'LMFT/1 动态二维码跨物理隔离单向传输文件', en: 'LMFT/1 animated QR transfers across physical air-gaps' },
      { zh: 'MSI 中英文静默安装包适配内网批量分发', en: 'Silent MSI installers built for managed intranet rollouts' },
    ],
  },
  {
    id: 'field-delivery',
    iconKey: 'wifiOff',
    title: { zh: '断网现场支持与跨设备交付', en: 'Offline Field Engineering & Delivery' },
    summary: {
      zh: '出差高铁、无网机房或客户现场仍可全功能办公，回到局域网后自动合并期间变更。',
      en: 'Keep full workflow velocity in disconnected server rooms or transit; auto-reconcile upon reconnect.',
    },
    highlights: [
      { zh: 'SQLite WAL 本地持久化，离线新建任务与 Wiki 不受限', en: 'Local SQLite WAL storage keeps tasks & Wiki editable offline' },
      { zh: '增量游标断点续传与幂等操作日志防冲突丢失', en: 'Cursor-resumed incremental op-logs prevent lost edits' },
      { zh: '支持离线 PWA 接收器跨手机/电脑单向收发交付包', en: 'Offline PWA receiver handles cross-device QR delivery' },
    ],
  },
  {
    id: 'ai-reporting',
    iconKey: 'sparkles',
    title: { zh: '私有 AI 赋能与自动化汇报', en: 'Private AI Copilot & Executive Reporting' },
    summary: {
      zh: '结合企业内网 vLLM/Ollama 算力与真实任务事实库，将日常碎片沟通与排期沉淀为高质量交付。',
      en: 'Pair private vLLM/Ollama inference with verified task data to automate summaries and 16:9 PPTX decks.',
    },
    highlights: [
      { zh: '结构化追问卡片把模糊需求变成可执行计划', en: 'Clarification cards turn rough ideas into concrete tasks' },
      { zh: '真实任务指标驱动日/周/月/年报与 16:9 PPTX 导出', en: 'Fact-grounded daily-to-annual reports & 16:9 PPTX export' },
      { zh: '25 项 MCP 工具打通外部 AI 编程与自动化工作流', en: '25 MCP tools bridge LanMind with external AI workflows' },
    ],
  },
];

export const DOC_LINKS: readonly DocLinkItem[] = [
  {
    id: 'readme',
    title: { zh: '项目总览 (README)', en: 'Project Overview (README)' },
    description: {
      zh: '完整功能清单、环境依赖、构建命令与多平台安装说明',
      en: 'Full capability overview, prerequisites, build & install steps',
    },
    url: `${REPO_URL}/blob/main/README.md`,
  },
  {
    id: 'arch',
    title: { zh: '系统架构说明 (ARCHITECTURE)', en: 'Architecture Spec' },
    description: {
      zh: 'SQLite 数据层、工作区凭据隔离、P2P 同步语义与窗口生命周期',
      en: 'SQLite layer, workspace isolation, P2P sync semantics & desktop lifecycle',
    },
    url: `${REPO_URL}/blob/main/docs/ARCHITECTURE.md`,
  },
  {
    id: 'optical',
    title: { zh: 'LMFT/1 光学传输协议规格', en: 'LMFT/1 Optical Protocol' },
    description: {
      zh: 'Zstd 分块压缩、AES-256-GCM 加密与 RaptorQ 前向纠错格式规范',
      en: 'Zstd chunking, AES-256-GCM encryption & RaptorQ FEC framing spec',
    },
    url: `${REPO_URL}/blob/main/docs/OPTICAL_TRANSFER_PROTOCOL.md`,
  },
  {
    id: 'mcp',
    title: { zh: 'MCP 局域网生态接入', en: 'MCP Server & Client Guide' },
    description: {
      zh: 'Streamable HTTP MCP Server 25 项工具列表与外部 Client 配置指南',
      en: '25 Streamable HTTP MCP tools and external MCP Client setup',
    },
    url: `${REPO_URL}/blob/main/docs/MCP.md`,
  },
  {
    id: 'vault',
    title: { zh: '零知识密码库手册', en: 'Password Vault Manual' },
    description: {
      zh: 'Argon2id 密钥派生、XChaCha20-Poly1305 快照、SSH 密钥与备份恢复',
      en: 'Argon2id key derivation, XChaCha20-Poly1305 vault, SSH keys & backups',
    },
    url: `${REPO_URL}/blob/main/docs/password-vault.md`,
  },
  {
    id: 'plugins',
    title: { zh: '网页插件与局域网插件中心', en: 'Web Plugins & Marketplace' },
    description: {
      zh: '.lmpk 签名打包、沙箱权限模型、局域网市场分发与双人会话接口',
      en: 'Signed .lmpk packaging, sandbox permissions, LAN catalog & 2P sessions',
    },
    url: `${REPO_URL}/blob/main/docs/web-plugins.md`,
  },
];
