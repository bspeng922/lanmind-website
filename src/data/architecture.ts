/**
 * src/data/architecture.ts — Architectural layers and verified cryptographic/network specifications.
 *
 * CALLING SPEC:
 *   ARCHITECTURE_LAYERS: 7-layer breakdown matching lanmind/README.md & docs/ARCHITECTURE.md.
 *   SECURITY_FACTS: verifiable protocol ports, ciphers, and isolation guarantees.
 *   Side effects: None.
 */
import type { ArchitectureLayer, SecurityFact } from '../types/site';

export const ARCHITECTURE_LAYERS: readonly ArchitectureLayer[] = [
  {
    id: 'ui',
    layer: { zh: '渲染交互层', en: 'Presentation UI' },
    stack: 'React 19 · TypeScript · Vite · Tailwind CSS v4',
    pathHint: 'lanmind/src/',
    responsibility: {
      zh: '多视图工作台、Wiki 编辑器、AI 工作台、聊天、暗/亮双主题与液态玻璃渲染',
      en: 'Multi-view workspace, Wiki editor, AI Agent, LAN chat, dark/light themes & Liquid Glass',
    },
  },
  {
    id: 'ipc',
    layer: { zh: 'IPC 业务门面', en: 'IPC & Service Facade' },
    stack: 'Tauri IPC · HTTP Web Fallback',
    pathHint: 'src/services/api.ts',
    responsibility: {
      zh: '封装工作区上下文 {workspaceId, userId, revision} 校验与前后端统一 camelCase JSON 契约',
      en: 'Enforces workspace context checks and typed camelCase JSON contracts between UI & Rust',
    },
  },
  {
    id: 'core',
    layer: { zh: '桌面组合根', en: 'Desktop Core Runtime' },
    stack: 'Tauri 2 · Rust 2021',
    pathHint: 'src-tauri/src/lib.rs',
    responsibility: {
      zh: '窗口生命周期、Win32/macOS 桌面日历底层钉附、系统托盘、全局热键、应用锁与 MCP/Web 伺服',
      en: 'Multi-window lifecycle, OS desktop calendar pinning, tray, global hotkeys, lock & MCP/Web servers',
    },
  },
  {
    id: 'db',
    layer: { zh: '本地数据层', en: 'Local Persistence' },
    stack: 'SQLite (WAL + FK)',
    pathHint: 'src-tauri/src/db.rs',
    responsibility: {
      zh: '每台设备独立持久化 14 张工作区隔离表，事务化写入单调操作日志、权限投影与报表数据集',
      en: 'Per-device SQLite WAL storage with 14 workspace-isolated tables, monotonic op-logs & analytics',
    },
  },
  {
    id: 'p2p',
    layer: { zh: '局域网 P2P 与共享层', en: 'LAN P2P & File Mesh' },
    stack: 'UDP 45991 · ChaCha20-Poly1305 · cap-std',
    pathHint: 'src-tauri/src/network.rs · shared_files.rs',
    responsibility: {
      zh: '子网广播/组播节点发现、TOFU 设备公钥固定握手、增量分页续传、1 MiB 分块传输与 2 GB 目录共享',
      en: 'UDP discovery, TOFU key-pinned handshakes, cursor-resumed sync, 1 MiB encrypted files & 2 GB shares',
    },
  },
  {
    id: 'ai',
    layer: { zh: 'AI 运行时与自动化', en: 'AI & Automation Runtime' },
    stack: 'Multi-Provider · Sandboxed JS · MCP',
    pathHint: 'src-tauri/src/ai_*.rs',
    responsibility: {
      zh: 'Ollama/vLLM/SGLang/OpenAI/Anthropic 路由、结构化追问、目录审批工具循环与定时只读任务',
      en: 'Multi-provider routing, clarification cards, approved folder tool loops & scheduled read-only jobs',
    },
  },
  {
    id: 'plugins',
    layer: { zh: '安全工具与插件扩展', en: 'Security & Plugin Sandbox' },
    stack: 'LMFT/1 WASM · Argon2id · .lmpk WebView',
    pathHint: 'plugins/ · src-tauri/src/plugins/',
    responsibility: {
      zh: '光学传输编码与离线 PWA、零知识密码库及签名 .lmpk 网页插件沙箱和局域网双人会话',
      en: 'Optical QR encoding & offline PWA, zero-knowledge vault, signed .lmpk sandbox & LAN 2P sessions',
    },
  },
];

export const SECURITY_FACTS: readonly SecurityFact[] = [
  {
    id: 'discovery-port',
    label: { zh: '零服务器发现协议', en: 'Zero-Server Discovery' },
    value: 'UDP 45991',
    detail: {
      zh: '子网广播 + 239.255.45.91 组播自动发现 + TOFU 设备公钥固定',
      en: 'Subnet broadcast + 239.255.45.91 multicast + TOFU device key pinning',
    },
  },
  {
    id: 'p2p-cipher',
    label: { zh: '传输与分块加密', en: 'Transport & File Cipher' },
    value: 'ChaCha20-Poly1305',
    detail: {
      zh: '同工作区 v5 节点签名握手，1 MiB 文件分块校验与断点续传',
      en: 'Signed v5 workspace sessions with 1 MiB SHA-256 verified file chunks',
    },
  },
  {
    id: 'vault-cipher',
    label: { zh: '密码库零知识算法', en: 'Vault Zero-Knowledge' },
    value: 'Argon2id + XChaCha20',
    detail: {
      zh: '主密码派生密钥，支持 Ed25519/RSA SSH 密钥与 30 秒剪贴板清理',
      en: 'Argon2id KDF + XChaCha20-Poly1305 snapshots, SSH keys & 30s clipboard wipe',
    },
  },
  {
    id: 'optical-fec',
    label: { zh: '物理隔离光学传输', en: 'Air-Gap Optical Protocol' },
    value: 'Zstd + AES-256 + RaptorQ',
    detail: {
      zh: 'LMFT/1 前向纠错动态二维码流，支持离线 PWA 摄像头中途接入还原',
      en: 'LMFT/1 forward error correction QR stream decoded by offline PWA receiver',
    },
  },
  {
    id: 'mcp-server',
    label: { zh: '内置 MCP 服务接口', en: 'Built-in MCP Server' },
    value: 'Port 45992 · 25 Tools',
    detail: {
      zh: 'Streamable HTTP (19 只读 + 6 写入) + 256-bit Bearer Token 鉴权',
      en: 'Streamable HTTP (19 read + 6 write) secured by 256-bit Bearer Token',
    },
  },
  {
    id: 'license',
    label: { zh: '本地数据与开源协议', en: 'Local Ownership & License' },
    value: 'SQLite + MIT',
    detail: {
      zh: '100% 本机独立存储、无强制云后端、MIT 自由开源协议',
      en: '100% local SQLite source of truth, zero mandatory cloud, MIT licensed',
    },
  },
];
