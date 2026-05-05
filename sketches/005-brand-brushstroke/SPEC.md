# 品牌组画笔涂抹测试 — SPEC v1

> 文件: `sketches/005-brand-brushstroke/index.html`
> 范围: 仅品牌组（不含舞台动画）

---

## 一、视觉意图

模拟毛笔蘸灰墨在宣纸上涂抹一横的触感：
- 起笔处饱满（左侧全宽）
- 收笔处变窄（右侧逐渐收敛）
- 底色 `#f7f7f7`，质感靠颗粒纹理呈现
- 颗粒中含有金色微粒，为下方鎏金徽章埋下过渡

---

## 二、Logo

- 沿用首页浮叶 SVG，尺寸 **60px**（首页 75px 的 80%）
- `viewBox="0 0 132 147"`
- leaf 动画：CSS `@keyframes leafFloat`（scale 0.90↔1, 2.5s infinite alternate）
- leaf class 加在索引 14/15/16 的 `<g>` 上

---

## 三、品牌组核心

### 3.1 形状 — clip-path 画笔涂抹

```
┌──────────────────┐
│  九信  时运伙伴    \    ← 上边缘从 100% 收窄到 92%
│                    │
│  九信  时运伙伴    /    ← 下边缘从 100% 收窄到 92%
└──────────────────┘
```

```css
clip-path: polygon(
  0% 0%,       /* 左上：满宽 */
  88% 3%,      /* 右上段：开始收窄 */
  94% 50%,     /* 右中点：最窄处 */
  88% 97%,     /* 右下段：对称收窄 */
  0% 100%      /* 左下：满宽 */
);
```

- 右端收窄约 6-12%，具体微调
- 全直角（`border-radius: 0`），不额外加圆角
- 无边框、无阴影

### 3.2 纹理 — 双层 SVG feTurbulence 颗粒

**层1：灰色颗粒（画笔触感）**

| 参数 | 值 | 效果 |
|------|-----|------|
| baseFrequency | 0.7 | 中等细密颗粒 |
| numOctaves | 3 | 3层细节，不过度 |
| opacity | 0.18 | 可见但不抢眼 |

**层2：金色微粒（过渡铺垫）**

| 参数 | 值 | 效果 |
|------|-----|------|
| baseFrequency | 0.12 | 大颗粒（稀疏） |
| numOctaves | 1 | 单层即可 |
| opacity | 0.12 | 隐约可见金色闪烁 |

**叠合方式：** 两层 `<svg>` data URI 通过 `background-image` 叠在 `#f7f7f7` 底上。

```css
background-color: #f7f7f7;
background-image:
  url("data:image/svg+xml,...grayGrain..."),
  url("data:image/svg+xml,...goldFleck...");
background-blend-mode: normal;
```

或采用单一 `<svg>` 内嵌双 filter 再 data URI 化。

### 3.3 文字样式

| 元素 | 字体 | 字号 | 颜色 |
|------|------|------|------|
| "九信" | `'cwTeXMing','Noto Serif SC',serif` | **20px** bold | `#2a2a2a` |
| "—" | `system-ui` | 12px | `#666` | (不要太大) |
| "时运伙伴！" | `'Noto Sans SC','PingFang SC',sans-serif` | 14px | `#666` | (带感叹号) |

### 3.4 内边距（光学居中补偿）

"九信" 2字 vs "时运伙伴！" 5字 → 视觉重心偏右。
不对称 padding 补偿：

```
padding: 6px 16px 6px 28px;
```

- 左 28px（给"九信"留余白）
- 右 16px（"时运伙伴"字多，不需太多空白）
- 上下 6px

---

## 四、页面布局（纯测试）

```
┌──────────────────────┐
│                        │
│    [logo 60px]        │ → marginTop: 36px, marginX: auto
│                        │
│   ┌ 九信—时运伙伴 ┐    │ → marginTop: 14px, marginX: auto
│   │ [灰底+金颗粒]   │   │
│   └┬──────────────┬┘   │   ← clip-path 收窄效果
│    右端略窄            │
│                        │
│    [下方留空]          │ → flex: 1
│                        │
│   5月4日 · 丙午日 · 宜出行 │ → footer（万年历信息）
└──────────────────────┘
```

背景色 `#fafafa`（与首页一致）。

---

## 五、CC 任务说明

### 层级：Tier 1-2 (Express → Designer)

**单步任务**：创建 `sketches/005-brand-brushstroke/index.html`

写入内容：

1. DOCTYPE + meta viewport (width=375)
2. Logo SVG（60px，居中，leaf 动画）
3. 品牌组 div（inline-block 居中）：
   - `background-color: #f7f7f7`
   - `background-image`: 双层 data URI（灰颗粒 + 金微粒）
   - `clip-path`: polygon 画笔涂抹形状
   - 文字：九信—时运伙伴！
   - 光学居中 padding
4. 留白 + 底部万年历信息（非版权）："5月4日 · 丙午日 · 宜出行"

### 已知坑点

- `clip-path` 要应用到包裹文字和外边距的内层容器，外侧容器做居中定位
- SVG data URI 中 `#` 必须编码为 `%23`
- 金色微粒 opacity 不宜过高（>0.12 会变成黄斑而非金闪烁）
- 若双层 background-image 渲染顺序不对，交换两层顺序测试

---

## 六、验收标准

- [ ] logo 60px，leaf 动画流畅
- [ ] 品牌组右侧明显比左侧窄（笔触收束感）
- [ ] 颗粒感可见，不刺眼
- [ ] 金色微粒在光照或滚动时隐约闪烁
- [ ] "九信"和"时运伙伴！"视觉居中
- [ ] 整体在 375px 宽度下各元素不溢出
