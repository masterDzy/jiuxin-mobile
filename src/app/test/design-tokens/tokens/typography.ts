/**
 * Design Token - 字体系统
 *
 * 适配方案: postcss-px-to-viewport (viewportWidth: 375)
 * 效果: px 自动转为 vw，在 320px~768px 屏幕宽度内保持阅读一致性
 */

export const typography = {
  fontFamily: {
    sans: 'var(--font-sans)',
    mono: 'ui-monospace, monospace',
  },
  // 字体大小 (设计稿基准 375px)
  fontSize: {
    xs: '13px',    // 3.467vw - 辅助文字
    sm: '14px',    // 3.733vw - 次要文字
    base: '18px',   // 4.8vw - 正文基准
    lg: '20px',    // 5.333vw - 小标题
    xl: '24px',    // 6.4vw - 标题
    '2xl': '28px', // 7.467vw - 大标题
    '3xl': '32px', // 8.533vw - 页面标题
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: '1.3',   // 标题
    normal: '1.6',  // 次要场景
    relaxed: '1.8',  // 正文阅读
  },
  letterSpacing: {
    tight: '0em',      // 标题
    normal: '0.01em',  // 次要
    relaxed: '0.02em', // 正文
  },
} as const;

/**
 * 阅读舒适度配置
 */
export const readingComfort = {
  body: {
    fontSize: '18px',
    lineHeight: '1.8',
    letterSpacing: '0.02em',
    marginBottom: '1em',
  },
  heading: {
    lineHeight: '1.3',
    letterSpacing: '0em',
  },
  caption: {
    fontSize: '14px',
    lineHeight: '1.6',
  },
} as const;
