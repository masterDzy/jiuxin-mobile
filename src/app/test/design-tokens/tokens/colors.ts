/**
 * Design Token - 颜色系统
 * 九信阁移动端配色方案
 */

export const colors = {
  // 品牌主色
  brand: {
    primary: '#D94E3D',      // 明朱红（主色）
    secondary: '#da2e75',     // 粉色（次要色）
    accent: '#ffad4f',       // 橙色（点缀色）
  },

  // 扩展品牌色
  brandExt: {
    coral: '#F06050',         // 珊瑚朱红
    gold: '#D4AF37',          // 金色
    teal: '#2F748A',         // 青蓝
    pink: '#DA2E75',          // 粉红
    orange: '#FFAD4F',        // 橙色
    lime: '#B4C561',          // 青柠
    red: '#CF5D45',          // 红褐
    cream: '#F5E6D3',         // 奶油色
  },

  // 灰度系统
  gray: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    950: '#0A0A0A',
  },

  // 背景色
  background: {
    primary: '#fafafa',     // 页面主背景
    secondary: '#FFFFFF',   // 卡片/内容区背景
    tertiary: '#F5F5F5',    // 次要区域
    card: '#FFFFFF',        // 卡片背景
  },

  // 文字色
  text: {
    primary: '#171717',
    secondary: '#525252',
    tertiary: '#737373',
    disabled: '#A3A3A3',
    inverse: '#FFFFFF',
  },

  // 线条色
  line: {
    light: '#E8E8E8',
    default: '#D4D4D4',
    strong: '#A3A3A3',
  },

  // 功能色
  functional: {
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
} as const;

export type Colors = typeof colors;
