/**
 * src/data/screenshots.ts — Catalog of all 14 real 1440x900 product screenshots and hero tabs.
 *
 * CALLING SPEC:
 *   HERO_TABS: quick-switch preview showcase in the Hero window frame.
 *   ALL_SCREENSHOTS: complete 14-view visual tour mapped to public/screenshots/*.png.
 *   Side effects: None.
 */
import type { HeroScreenshotTab, ScreenshotItem } from '../types/site';

export const HERO_TABS: readonly HeroScreenshotTab[] = [
  {
    id: 'kanban',
    label: { zh: '多维看板', en: 'Kanban Board' },
    caption: {
      zh: '暗色 Obsidian Carbon 主题 · 状态流转、项目色标与优先级',
      en: 'Obsidian Carbon dark theme · Drag-and-drop status lanes & project badges',
    },
    imagePath: '/screenshots/01_kanban_view.png',
  },
  {
    id: 'timeline',
    label: { zh: '时间线 · 明亮玻璃', en: 'Timeline · Light Glass' },
    caption: {
      zh: '7/14 天跨度排期 · 钛白明亮 Crisp Studio 主题与液态玻璃效果',
      en: '7/14-day timeline schedule · Crisp Studio light theme with Liquid Glass',
    },
    imagePath: '/screenshots/13_timeline_view.png',
  },
  {
    id: 'desktop-cal',
    label: { zh: '桌面日历挂件', en: 'Desktop Calendar' },
    caption: {
      zh: 'Win+D 不最小化 / macOS 壁纸层常驻 · 农历节气与 3 日日程流',
      en: 'Pinned to OS desktop wallpaper layer · Lunar calendar & 3-day agenda flow',
    },
    imagePath: '/screenshots/06_desktop_calendar.png',
  },
  {
    id: 'wiki',
    label: { zh: 'Wiki 知识库', en: 'Wiki Knowledge' },
    caption: {
      zh: '嵌套页面树、所见即所得 & Markdown、LaTeX/Mermaid 与版本历史',
      en: 'Nested page tree, WYSIWYG/Markdown, LaTeX, Mermaid & revision diffs',
    },
    imagePath: '/screenshots/09_wiki_knowledge_base.png',
  },
  {
    id: 'lan-chat',
    label: { zh: '局域网加密聊天', en: 'LAN Encrypted Chat' },
    caption: {
      zh: '零服务器自动发现 · 广播/项目频道/单聊、任务引用与 1 MiB 分块传输',
      en: 'Zero-server UDP discovery · Broadcast, project channels, DMs & encrypted file chunks',
    },
    imagePath: '/screenshots/07_lan_chat.png',
  },
  {
    id: 'ai-agent',
    label: { zh: 'AI 智能体工作台', en: 'AI Agent Workspace' },
    caption: {
      zh: '支持 Ollama / vLLM / SGLang / OpenAI / Anthropic · 结构化追问卡片',
      en: 'Ollama, vLLM, SGLang, OpenAI & Anthropic · Structured clarification cards',
    },
    imagePath: '/screenshots/10_ai_agent_workspace.png',
  },
  {
    id: 'optical',
    label: { zh: '光学隔空传输', en: 'Optical Air-Gap' },
    caption: {
      zh: 'LMFT/1 协议 · Zstd + AES-256-GCM + RaptorQ 动态二维码单向物理隔离交付',
      en: 'LMFT/1 · Zstd + AES-256-GCM + RaptorQ animated QR for physical air-gaps',
    },
    imagePath: '/screenshots/08_optical_transfer.png',
  },
];

export const ALL_SCREENSHOTS: readonly ScreenshotItem[] = [
  {
    id: 'kanban-board',
    number: '01',
    title: { zh: '看板视图 (Kanban Board)', en: 'Kanban Board' },
    description: {
      zh: '按状态组或项目自定义状态自动成列，支持拖拽流转、工作项编号与项目色标、负责人头像、标签与 P1-P4 优先级展示。',
      en: 'Auto-grouped columns by state group or custom project workflow with drag-and-drop transitions, issue keys, assignees, and priorities.',
    },
    imagePath: '/screenshots/01_kanban_view.png',
    category: 'workspace',
  },
  {
    id: 'tasks-list',
    number: '02',
    title: { zh: '现代任务卡片与列表视图', en: 'Task Cards & List View' },
    description: {
      zh: '支持标准/紧凑密度记忆；卡片内联展开格式化正文、提前提醒、循环规则、独立子任务、检查事项与本地附件清单。',
      en: 'Standard/compact density memory with inline Markdown descriptions, reminders, recurrence rules, subtasks, checklists, and local attachments.',
    },
    imagePath: '/screenshots/02_tasks_list.png',
    category: 'workspace',
  },
  {
    id: 'calendar-view',
    number: '03',
    title: { zh: '月度日历排期', en: 'Calendar Schedule' },
    description: {
      zh: '集中呈现月/周/日维度的任务到期节点、循环任务未来排期，并融合中国农历、二十四节气与法定节假日角标。',
      en: 'Month, week, and day task views showcasing due dates, recurring projections, lunar calendar dates, solar terms, and holidays.',
    },
    imagePath: '/screenshots/03_calendar_view.png',
    category: 'workspace',
  },
  {
    id: 'timeline-view',
    number: '04',
    title: { zh: '时间线视图与钛白明亮主题', en: 'Timeline · Crisp Studio Light' },
    description: {
      zh: '支持 7/14 天跨度切换、跨期起止进度条、状态着色、休息日底纹、未排期任务区与全球液态玻璃效果。',
      en: '7/14-day timeline span with progress bars, status colors, weekend shading, unscheduled backlog tray, and Liquid Glass.',
    },
    imagePath: '/screenshots/13_timeline_view.png',
    category: 'workspace',
  },
  {
    id: 'desktop-calendar',
    number: '05',
    title: { zh: '半透明桌面日历挂件', en: 'Desktop Calendar Widget' },
    description: {
      zh: '独立透明窗口常驻桌面底层，Windows Win+D 不隐藏、macOS 跨桌面驻留，支持月历与 3 日日程流切换及双击快捷录入。',
      en: 'Transparent widget anchored to desktop wallpaper layer; survives Win+D and macOS Spaces with double-click quick task creation.',
    },
    imagePath: '/screenshots/06_desktop_calendar.png',
    category: 'workspace',
  },
  {
    id: 'recycle-bin',
    number: '06',
    title: { zh: '任务回收站与防误删保护', en: 'Task Recycle Bin' },
    description: {
      zh: '删除确认可选保留子任务或一并移入，记录保留 30 天，支持按项目/关键词筛选、只读预览、单项恢复与整组级联恢复。',
      en: '30-day soft-delete vault with parent/subtask cascade controls, filtering, read-only preview, and atomic group restoration.',
    },
    imagePath: '/screenshots/12_task_recycle_bin.png',
    category: 'workspace',
  },
  {
    id: 'wiki-kb',
    number: '07',
    title: { zh: 'Wiki 知识库与版本历史', en: 'Wiki Knowledge Base' },
    description: {
      zh: '多级页面树与标签管理，所见即所得与源码切换、实时标题大纲、LaTeX/Mermaid/PlantUML 图表、AI 润色、版本对比与带附件 ZIP 导出。',
      en: 'Nested pages, live WYSIWYG/Markdown editing, outline, LaTeX/Mermaid/PlantUML diagrams, AI polish, diff history, and ZIP export.',
    },
    imagePath: '/screenshots/09_wiki_knowledge_base.png',
    category: 'knowledge',
  },
  {
    id: 'ai-agent',
    number: '08',
    title: { zh: '多模型智能体与 AI 追问交互', en: 'AI Agent & Clarification Cards' },
    description: {
      zh: '本地 SQLite 存储会话，支持流式回答与分支切换、结构化追问卡片、授权目录读写、沙箱 JS 脚本与一键转任务或 Wiki。',
      en: 'Local SQLite chat history with branching, structured ask-user cards, approved directory tools, sandboxed JS, and 1-click task conversion.',
    },
    imagePath: '/screenshots/10_ai_agent_workspace.png',
    category: 'knowledge',
  },
  {
    id: 'report-studio',
    number: '09',
    title: { zh: 'AI 工作汇报工作室', en: 'AI Report Studio & PPTX' },
    description: {
      zh: '按日/周/月/季/半年/年自动汇总真实任务事实与完成度指标，生成结构化汇报并支持自定义主题导出 16:9 PPTX 演示文档。',
      en: 'Aggregates verified task metrics across day to year spans, drafting structured reports and exporting 16:9 themed PPTX decks.',
    },
    imagePath: '/screenshots/04_report_studio.png',
    category: 'knowledge',
  },
  {
    id: 'lan-chat',
    number: '10',
    title: { zh: '局域网即时通讯', en: 'LAN Instant Messaging' },
    description: {
      zh: '全员广播、项目频道、群组与点对点单聊；支持组织树在线列表、引用回复、@ 提醒、任务引用、截图涂鸦与 1 MiB 分块加密传输。',
      en: 'Broadcasts, project channels, groups & DMs with org-tree presence, quoted replies, @mentions, task refs, screenshot markup & encrypted files.',
    },
    imagePath: '/screenshots/07_lan_chat.png',
    category: 'network',
  },
  {
    id: 'optical-transfer',
    number: '11',
    title: { zh: '光学文件传输 (LMFT/1)', en: 'Optical Air-Gap Transfer' },
    description: {
      zh: '本地完成 Zstandard 分块压缩、可选 AES-256-GCM 加密与 RaptorQ 前向纠错编码，循环播放动态二维码并通过离线 PWA 单向还原。',
      en: 'Zstd chunk compression, optional AES-256-GCM encryption & RaptorQ FEC animated QR codes decoded by an offline PWA receiver.',
    },
    imagePath: '/screenshots/08_optical_transfer.png',
    category: 'security',
  },
  {
    id: 'password-vault',
    number: '12',
    title: { zh: '独立零知识密码库', en: 'Zero-Knowledge Password Vault' },
    description: {
      zh: 'Argon2id + XChaCha20-Poly1305 加密本地快照，支持登录凭据与 Ed25519/RSA SSH 密钥、恢复密钥、.lmvault 备份及单聊密文分享。',
      en: 'Argon2id + XChaCha20-Poly1305 local credential vault with SSH keys, recovery key, .lmvault backup, and encrypted 1-to-1 sharing.',
    },
    imagePath: '/screenshots/14_password_vault.png',
    category: 'security',
  },
  {
    id: 'llm-settings',
    number: '13',
    title: { zh: '系统全域配置与模型中心', en: 'Settings & AI Provider Hub' },
    description: {
      zh: '统一管理主题与液态玻璃、插件启停、数据导入导出、多模型供应商（Ollama/vLLM/SGLang/OpenAI/Anthropic）、Skills、MCP 与定时任务。',
      en: 'Central control for themes, Liquid Glass, plugins, data audits, multi-provider AI routing, Skills, MCP Server/Client, and scheduled tasks.',
    },
    imagePath: '/screenshots/05_llm_settings.png',
    category: 'network',
  },
  {
    id: 'workspace-settings',
    number: '14',
    title: { zh: '组织架构与工作区隔离管理', en: 'Workspace Isolation & Org Tree' },
    description: {
      zh: '多工作区独立存储与凭据隔离、多级组织架构树维护，以及所有者/管理员/成员/访客角色分配与跨模块权限联动。',
      en: 'Cryptographically isolated multi-workspace credentials, hierarchical org trees, and role-based member access across modules.',
    },
    imagePath: '/screenshots/11_workspace_settings.png',
    category: 'security',
  },
];
