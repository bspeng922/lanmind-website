/**
 * src/data/releases.ts — Verified static fallback release snapshot and source build recipes.
 *
 * CALLING SPEC:
 *   REPO_OWNER / REPO_NAME: upstream desktop repository coordinates on GitHub.
 *   FALLBACK_RELEASE: verified v0.2.6 release metadata & asset sizes from GitHub Releases.
 *   SOURCE_BUILD_COMMANDS: exact verified commands per OS from lanmind/README.md.
 *   Side effects: None (pure immutable data).
 */
import type { PlatformId, ReleaseSnapshot } from '../types/site';

export const REPO_OWNER = 'bspeng922';
export const REPO_NAME = 'lanmind';
export const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
export const WEBSITE_REPO_URL = `https://github.com/${REPO_OWNER}/lanmind-website`;
export const LATEST_RELEASE_API = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases/latest`;

export const FALLBACK_RELEASE: ReleaseSnapshot = {
  version: '0.2.6',
  tagName: 'v0.2.6',
  sourceVersion: 'v0.2.6',
  releaseUrl: `${REPO_URL}/releases/tag/v0.2.6`,
  publishedAt: '2026-12-26',
  assets: [
    {
      id: 'win-nsis',
      platform: 'windows',
      architecture: 'x64',
      version: '0.2.6',
      label: { zh: 'Windows 安装向导 (NSIS)', en: 'Windows Installer (NSIS)' },
      format: '.exe · x64',
      fileName: 'LanMind_0.2.6_x64-setup.exe',
      downloadUrl: `${REPO_URL}/releases/download/v0.2.6/LanMind_0.2.6_x64-setup.exe`,
      sizeBytes: 17141012,
      note: {
        zh: '推荐个人桌面安装，含桌面日历与托盘支持',
        en: 'Recommended desktop wizard with tray & desktop calendar support',
      },
      recommended: true,
    },
    {
      id: 'win-msi-zh',
      platform: 'windows',
      architecture: 'x64',
      version: '0.2.6',
      label: { zh: 'Windows 中文静默包 (MSI)', en: 'Windows MSI (zh-CN)' },
      format: '.msi · x64',
      fileName: 'LanMind_0.2.6_x64_zh-CN.msi',
      downloadUrl: `${REPO_URL}/releases/download/v0.2.6/LanMind_0.2.6_x64_zh-CN.msi`,
      sizeBytes: 20221952,
      note: {
        zh: '适用于内网组策略或命令行批量静默分发',
        en: 'Ideal for enterprise intranet silent MSI deployment',
      },
    },
    {
      id: 'win-msi-en',
      platform: 'windows',
      architecture: 'x64',
      version: '0.2.6',
      label: { zh: 'Windows 英文安装包 (MSI)', en: 'Windows MSI (en-US)' },
      format: '.msi · x64',
      fileName: 'LanMind_0.2.6_x64_en-US.msi',
      downloadUrl: `${REPO_URL}/releases/download/v0.2.6/LanMind_0.2.6_x64_en-US.msi`,
      sizeBytes: 20226048,
      note: {
        zh: '英文界面安装向导 MSI 安装包',
        en: 'English-language MSI installer for enterprise rollouts',
      },
    },
    {
      id: 'linux-deb',
      platform: 'linux',
      architecture: 'x64',
      version: '0.2.6',
      label: { zh: 'Ubuntu / Debian 安装包', en: 'Ubuntu / Debian Package' },
      format: '.deb · x86_64',
      fileName: 'LanMind_0.2.6_amd64.deb',
      downloadUrl: `${REPO_URL}/releases/download/v0.2.6/LanMind_0.2.6_amd64.deb`,
      sizeBytes: 22142852,
      note: {
        zh: '适配 Ubuntu / Debian 系发行版，支持 apt 安装',
        en: 'Native Debian package for Ubuntu & Debian derivatives',
      },
      recommended: true,
    },
    {
      id: 'linux-appimage',
      platform: 'linux',
      architecture: 'x64',
      version: '0.2.6',
      label: { zh: 'Linux 便携镜像', en: 'Linux Portable Image' },
      format: '.AppImage · x86_64',
      fileName: 'LanMind_0.2.6_amd64.AppImage',
      downloadUrl: `${REPO_URL}/releases/download/v0.2.6/LanMind_0.2.6_amd64.AppImage`,
      sizeBytes: 99871224,
      note: {
        zh: '免安装单文件运行，赋予执行权限即可启动',
        en: 'Portable single-file runtime; chmod +x and launch',
      },
    },
    {
      id: 'linux-rpm',
      platform: 'linux',
      architecture: 'x64',
      version: '0.2.6',
      label: { zh: 'Fedora / RHEL 安装包', en: 'Fedora / RHEL Package' },
      format: '.rpm · x86_64',
      fileName: 'LanMind-0.2.6-1.x86_64.rpm',
      downloadUrl: `${REPO_URL}/releases/download/v0.2.6/LanMind-0.2.6-1.x86_64.rpm`,
      sizeBytes: 22144159,
      note: {
        zh: '适用于 Fedora、CentOS Stream 与 RHEL 系桌面',
        en: 'RPM bundle for Fedora, RHEL, and CentOS Stream',
      },
    },
    {
      id: 'mac-dmg-arm64',
      platform: 'macos',
      architecture: 'arm64',
      version: '0.2.6',
      label: { zh: 'macOS（Apple 芯片）', en: 'macOS (Apple silicon)' },
      format: '.dmg · arm64',
      fileName: 'LanMind_0.2.6_aarch64.dmg',
      downloadUrl: `${REPO_URL}/releases/download/v0.2.6/LanMind_0.2.6_aarch64.dmg`,
      sizeBytes: 19996177,
      note: { zh: '打开镜像后将应用拖入“应用程序”', en: 'Open the image and drag the app to Applications' },
      recommended: true,
    },
    {
      id: 'mac-dmg-x64',
      platform: 'macos',
      architecture: 'x64',
      version: '0.2.6',
      label: { zh: 'macOS（Intel）', en: 'macOS (Intel)' },
      format: '.dmg · x64',
      fileName: 'LanMind_0.2.6_x64.dmg',
      downloadUrl: `${REPO_URL}/releases/download/v0.2.6/LanMind_0.2.6_x64.dmg`,
      sizeBytes: 21178499,
      note: { zh: '打开镜像后将应用拖入“应用程序”', en: 'Open the image and drag the app to Applications' },
      recommended: true,
    },
  ],
};

export const SOURCE_BUILD_COMMANDS: Record<
  PlatformId,
  {
    readonly title: { zh: string; en: string };
    readonly prerequisite: { zh: string; en: string };
    readonly commands: readonly string[];
  }
> = {
  windows: {
    title: { zh: 'Windows 源码构建', en: 'Build on Windows' },
    prerequisite: {
      zh: '需要 Node.js 22+、Rust stable、VS C++ 生成工具与 WebView2 Runtime',
      en: 'Requires Node.js 22+, Rust stable, VS C++ Build Tools & WebView2 Runtime',
    },
    commands: [
      'git clone https://github.com/bspeng922/lanmind.git',
      'cd lanmind/lanmind && npm ci',
      'npm run desktop        # 启动桌面开发模式',
      'npm run desktop:build  # 打包 NSIS .exe 与 .msi',
    ],
  },
  linux: {
    title: { zh: 'Linux 源码构建', en: 'Build on Linux' },
    prerequisite: {
      zh: '需要 Node.js 22+、Rust stable 及 libwebkit2gtk-4.1-dev / libayatana-appindicator3-dev 等系统库',
      en: 'Requires Node.js 22+, Rust stable, and WebKit2GTK 4.1 / AppIndicator3 dev packages',
    },
    commands: [
      'git clone https://github.com/bspeng922/lanmind.git',
      'cd lanmind/lanmind && npm ci',
      'npm run desktop:unix        # 启动桌面开发模式',
      'npm run desktop:build:unix  # 打包 .deb / .AppImage / .rpm',
    ],
  },
  macos: {
    title: { zh: 'macOS 源码构建 (.dmg / .app)', en: 'Build on macOS (.dmg / .app)' },
    prerequisite: {
      zh: '从源码构建需要 Node.js 22+、Rust stable 和 Xcode 命令行工具',
      en: 'Requires Node.js 22+, Rust stable, and Xcode Command Line Tools',
    },
    commands: [
      'xcode-select --install',
      'git clone https://github.com/bspeng922/lanmind.git',
      'cd lanmind/lanmind && npm ci',
      'npm run desktop:build:unix  # 输出 .dmg 与 .app 安装包',
    ],
  },
};
