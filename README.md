# 智域协同（LanMind）官方主页

[LanMind 主项目仓库](https://github.com/bspeng922/lanmind) 的官方展示与下载站点，基于 **React 19 + TypeScript + Vite + Tailwind CSS v4** 构建，可部署至 **Cloudflare Workers** 或 **Cloudflare Pages**。

## 特性

- **双语切换与双主题**：完整支持简体中文 / English 实时切换，以及与桌面客户端一致的 **Obsidian Carbon（暗色）** 与 **Crisp Studio（亮色）** 双主题。
- **14 张实机界面全景**：涵盖看板、现代任务卡片、日历、时间线、桌面壁纸日历挂件、任务回收站、Wiki 知识库、AI 智能体追问、AI 汇报工作室、局域网即时通讯、LMFT/1 光学传输、零知识密码库与工作区隔离。
- **动态版本感知下载**：默认内置已核验的 `v0.2.4` 安装包清单与文件大小，同时在客户端自动同步 `GitHub Releases (latest)` 并按访客操作系统优先推荐对应安装包。
- **Cloudflare Workers** 通过 `wrangler.jsonc` 部署 `dist/`，构建时会将 `public/_headers` 复制到产物目录。

## 本地开发与验证

```bash
npm install
npm run dev      # 启动本地开发服务器
npm test         # 运行纯函数工具单元测试
npm run lint     # TypeScript 严格类型检查
npm run build    # 构建生产静态资源至 dist/
npm run preview  # 本地预览生产包
```

## 在 Cloudflare Workers 部署

连接 GitHub 仓库后，打开 Worker 的 **Settings → Build**。

| 设置 | 值 |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | 直接连接 `bspeng922/lanmind-website` 时使用仓库根目录 |

也可以在本地构建并手动部署。

```bash
npm ci
npm run build
npx wrangler deploy
```

## 在 Cloudflare Pages 部署

### 方式一：连接 GitHub 仓库自动部署（推荐）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**。
2. 选择仓库 `bspeng922/lanmind-website`。
3. 配置构建参数：
   - **Framework preset**：`Vite`
   - **Production branch**：`main`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **Environment variables**（如未使用 `.node-version`）：`NODE_VERSION=22`
4. 点击 **Save and Deploy**，每次推送至 `main` 分支后自动触发增量构建与全球 CDN 分发。

### 方式二：通过 Wrangler CLI 手动部署

```bash
npm ci
npm run build
npx wrangler pages deploy dist --project-name=lanmind-website
```
