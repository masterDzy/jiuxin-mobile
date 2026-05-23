# CLAUDE.md

> AI/Agent 每次对话前必读此文件

---

## 🔴 核心设计约束（每次必读）

本项目是 H5 移动应用，**不是桌面网站**。所有视觉必须对标微信/小红书/抖音级别的原生 App 体验。

### ⚠️ 第一性原则

**移动端展示效果 > 其他一切考量**

- ✅ Flex/Grid 流式布局（不固定坐标）
- ✅ iOS/Android/鸿蒙 三端适配
- ✅ 安全区域适配（刘海屏、全面屏）
- ✅ CSS Animation 优先（不用 GSAP CDN）
- ❌ 不做绝对定位（px 坐标）

### 移动端字体规范

#### 适配方案：postcss-px-to-viewport
- **配置**: `viewportWidth: 375`（设计稿基准）
- **原理**: px 自动转为 vw，实现物理像素级一致性
- **验证**: 在 320px~768px 屏幕宽度内保持阅读一致性

#### 字体系统（App 基准 18px）

| Token | 设计稿值 | vw 值 | 用途 |
|-------|---------|-------|------|
| xs | 13px | 3.467vw | 辅助文字（最小允许值） |
| sm | 14px | 3.733vw | 次要文字、说明 |
| base | 18px | 4.8vw | 正文基准 |
| lg | 20px | 5.333vw | 小标题 |
| xl | 24px | 6.4vw | 标题 |
| 2xl | 28px | 7.467vw | 大标题 |
| 3xl | 32px | 8.533vw | 页面标题 |

#### 阅读舒适度配置
- **行高**: 正文 1.8，标题 1.3
- **字间距**: 中文正文 0.02em，标题 0
- **段落间距**: 1em
- **最小字号**: 13px（xs），不允许小于此值

### 布局规范
- 所有字号 ≥ 13px，低于 13px 一律不允许
- 按钮最小高度 44px（Apple HIG 标准）
- 卡片内边距 ≥ 16px
- 触摸热区最小 44×44px
- 使用 viewport 适配，不缩放文字

### 视觉基调
- 以线条为主视觉元素
- 点缀色克制使用
- **页面基础背景色：#fafafa**，所有页面内容区默认使用此色
- 非特殊情况不使用纯白色背景（纯白仅用于需要突出内容的卡片/弹窗）
- 舒适阅读的文字排版
- 主色调：红色 #da5342 / #D94E3D + 绿色 #A6BA43 点缀

### 执行规则
**在任何页面/组件中，禁止出现以下行为：**
- ❌ 使用 text-xs、text-sm 等 Tiny 字号（除非 caption 场景）
- ❌ 使用小于 14px 的硬编码字号
- ❌ 用 transform: scale() 缩放文字来适配屏幕
- ❌ 按钮高度小于 44px

---

## 项目概述

**项目名称**: 玄学人文服务平台 (Jiuxin M Platform) - 移动端

**项目类型**: 面向C端用户的玄学/人文内容服务平台移动端H5展示

**核心业务**:
- 运势内容展示
- 人文知识类文章/视频内容展示
- 营销落地页

---

## 技术栈

| 层级 | 技术 | 说明 |
|------|------|------|
| **前端** | Next.js (App Router) + Tailwind CSS v4 | 移动端H5展示 |
| **后端** | FastAPI + SQLAlchemy 2.0 (async) | API服务 |

---

## 项目结构

```
mobile/
├── src/
│   ├── app/
│   │   ├── page.tsx      # 首页
│   │   ├── services/     # 我们的服务页面（静态页面）
│   │   ├── booking/      # 预约页面（静态页面）
│   │   ├── knowledge/     # 知识页面（静态页面）
│   │   ├── shop/         # 商城页面（静态页面）
│   │   ├── yunshi/       # 运势页面（静态页面）
│   │   ├── user/         # 用户模块（login/profile）
│   │   └── p/[slug]/    # 动态页面（运营内容）
│   └── components/       # 组件
├── docs/pages/           # 页面需求文档
├── public/              # 静态资源
│   └── assets/
│       └── images/     # 背景图通过软链接指向 shared/assets/images/backgrounds
├── package.json
└── next.config.ts        # 代理到后端 :8008
```

### 路由架构：「静态页面 + 动态组件」

**固定页面（静态路由）**：页面骨架固定，内容从 API 加载
- `/services` — 我们的服务
- `/booking` — 预约
- `/knowledge` — 知识
- `/yunshi` — 运势
- `/shop` — 商城
- `/user/login` — 登录
- `/user/profile` — 个人中心

**动态页面（/p/[slug]）**：页面结构和内容从页面搭建器获取
- `/p/[slug]` — 运营落地页（如 `/p/qimen`）

### 测试目录 `app/test/`

所有测试内容（图片、组件、字体等）统一存放在此目录，禁止散落在其他位置。

```
app/test/
├── 图片测试/         # 图片资源测试
├── 组件测试/         # 组件 demo 测试
└── 字体测试/         # 字体效果测试
```

---

## 服务地址

| 服务 | 地址 |
|------|------|
| 移动端H5 | http://localhost:3006 |
| 后端API（代理） | http://localhost:3006/api/v1 |
| 管理后台 | http://localhost:3005/admin |

---

## 双库隔离

- **Mobile 端** 只允许从 `jiuxin_mobile` 读取页面内容
- **页面读取**：`GET /api/v1/pages/content/:slug` → `get_db_mobile` → `jiuxin_mobile.published_pages`
- **禁止**从 `jiuxin_admin` 读取页面数据
- **产品数据（services）不受隔离约束**：services 表在 `jiuxin_admin` 库中，**多端共享**，移动端直接读取 admin 库

---

## 开发命令

```bash
cd mobile
bun install
bun run dev        # 开发服务器 http://localhost:3006
bun run build      # 生产构建
```

---

## 核心约定

| 类型 | 规则 | 示例 |
|------|------|------|
| API路由 | `snake_case` | `/api/v1/pages/content/:slug` |
| 组件 | `PascalCase` | `H5Page.tsx` |
| Git提交 | Conventional Commits | `feat(mobile): add page renderer` |

---

## 页面渲染

### 我们的服务 `/services`

**路径**: `app/services/page.tsx`

**接口**: 调用 `/api/v1/mobile/services/categories` 和 `/api/v1/mobile/services`

**布局**: `JmOursHeader` + 分类列表 + 服务卡片轮播

**卡片模式**: 点击分类进入卡片模式，显示服务详情、翻页按钮（上一个/下一个）、返回目录按钮、民俗化标签快捷入口

### 页面渲染

- 移动端通过 `p/[slug]/page.tsx` 渲染已发布的页面
- 路由格式：`/p/{slug}`（如 `/p/qimen`）
- 调用后端 API `/api/v1/pages/content/{slug}` 获取页面内容（从 `jiuxin_mobile` 读取）
- 无需认证（公开内容）

---

## jmaui 组件库

九信阁移动端组件库位于 `src/components/jmaui/components/`。

### 目录结构

```
jmaui/components/
├── content/          # 内容组件
│   ├── JmBrandBadge/   # 品牌徽章（九信—时运伙伴）
│   ├── JmHeroBanner/   # 英雄横幅
│   ├── JmServiceCard/   # 服务产品卡片
│   ├── JmServiceCarousel/ # 服务卡片走马灯
│   └── JmTextBlock/    # 文本块
├── functional/        # 功能组件
│   └── JmLunarDate/    # 万年历（lunar-javascript 驱动）
├── navigation/       # 导航组件
│   ├── JmFooter/       # 页脚
│   ├── JmHeader/       # 页头
│   └── JmOursHeader/   # "我们的服务"专用页眉（含玫红竖线装饰）
└── visual/           # 视觉组件
    ├── BgGraphics/      # 背景图形
    ├── JmAnimatedGraphic/ # 动画图形（预定义 SVG 变体）
    ├── JmLeafLogo/      # 浮叶 Logo（九信品牌图形）
    └── JmNinePalace/    # 九宫格（3×3 策略展示舞台）
```

### 组件详情

#### JmServiceCard / JmServiceCarousel
- **JmServiceItem 类型**: 完整服务数据结构，含 name/slug/price/origin/description/content_items/consultation_mode/duration 等
- **用途**: 服务产品卡片展示（单个）和横向滚动展示（走马灯）
- **翻页功能**: 内置上下翻页按钮（sv-prev/sv-next/sv-count），支持 total/currentIndex/onPrev/onNext props

#### JmSer_jLab（民俗化标签）
- **用途**: 将服务名称民俗化显示（如"起名"→"取个名"）
- **映射数据**: `src/lib/service-labels.ts` 硬编码
- **颜色**: rose/vermilion/cyan/gold/green

### 组件规范

- **命名**: `Jm` 前缀（Jiuxin Mobile），PascalCase
- **文件结构**: 每组件独立目录，含 `index.tsx` + `props.ts` + `styles.css`
- **Export 方式**: 统一使用 `export default`（页面级引用）或 `export`（library 级引用），不得混用
- **安全区**: 页面级容器必须同时设置 `paddingTop` 和 `paddingBottom` 为 `env(safe-area-inset-top/bottom)`
- **字体**: 品牌字 cwTeXMing（衬线），正文字 Noto Sans SC（无衬线）

### info1 页面（入境页 / Splash）

**路径**: `app/page.tsx`（根路径）

**组件构成**:
- `<JmLeafLogo />` — 浮叶 SVG 动画 Logo
- `<JmBrandBadge />` — 品牌徽章（九信—时运伙伴！）
- `<JmNinePalace />` — 3×3 九宫格策略展示（7宫有内容，2宫为空）
- `<JmLunarDate />` — 右下角固定定位万年历（极简一行式：5月5日 · 己卯日 · 宜嫁娶）

**九宫格数据**（固定，非动态）:
```
庚(格局透视/时机推演)  乙(局势研判/策略定制)  壬(空间诊断/能量优化)
癸(决策前瞻/前瞻指引)  空宫                    丁己(风险预警/避坑指南)
戊丙(人脉经营/资源整合) 辛(突破方向/执行路径) 空宫
```

**安全区**: 页面容器已设置上下安全区 padding，九宫格下方留白 70px

**JmNinePalace 尺寸**: 241×241px（每格 80px），文字尺寸 symbol 18px / main 12px / sub 10px

---

## 重要提醒

1. **每次对话前请先读此文件**
2. **使用 Conventional Commits 规范提交**
3. **任务完成后必须仔细测试验证**
