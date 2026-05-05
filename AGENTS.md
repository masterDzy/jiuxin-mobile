<!-- Parent: ../../AGENTS.md -->
<!-- Generated: 2026-04-20 -->

# AGENTS.md - AI Coding Agent Reference

> High-signal, repo-specific guidance for AI agents. See also: [CLAUDE.md](./CLAUDE.md).

---

## Project Overview

**Jiuxin Mobile** - 移动端 H5 展示 (Next.js 16)

```
mobile/
├── src/
│   ├── app/
│   │   ├── page.tsx      # 首页
│   │   └── [slug]/       # 动态页面路由
│   └── components/       # 组件
├── public/
│   └── assets/           # 静态资源
├── package.json
└── next.config.ts        # API proxy to backend :8008
```

---

## Service Addresses

| Service | URL |
|---------|-----|
| Mobile H5 | http://localhost:3006 |
| Backend API | http://localhost:8008 |
| Admin Dashboard | http://localhost:3005/admin |

---

## Build & Run Commands

```bash
cd mobile
bun install
bun run dev          # Dev server at http://localhost:3006
bun run build        # Production build
bun run lint        # eslint
```

---

## Tech Stack

- **Framework**: Next.js 16.2.3 (App Router)
- **Styling**: Tailwind CSS 4
- **Package Manager**: bun

---

## Key Conventions

| Type | Rule | Example |
|------|------|---------|
| API Routes | snake_case | `/api/v1/pages/content/:slug` |
| Components | PascalCase | `H5Page.tsx` |
| Git Commits | Conventional Commits | `feat(mobile): add page renderer` |

---

## Page Rendering

- Dynamic route `[slug]/page.tsx` renders published pages
- Fetches content from backend API `/api/v1/pages/content/{slug}`
- Public access (no authentication required)
- Pages must have `status: "published"` to be visible
