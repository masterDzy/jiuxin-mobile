/**
 * JmFooter Props
 * 页脚组件属性定义
 */

export type JmFooterStyle = 'icon-top-text-bottom' | 'icon-left-text-right'

export interface JmFooterTab {
  /** 图标（SVG path 或 emoji） */
  icon: string
  /** 标签文字 */
  label: string
  /** 跳转链接 */
  url: string
}

export interface JmFooterProps {
  /** 自定义类名 */
  className?: string
  /** 内联样式 */
  style?: React.CSSProperties
  /** Tab 列表 */
  tabs?: JmFooterTab[]
  /** 布局风格 */
  layoutStyle?: JmFooterStyle
  /** 背景色 */
  backgroundColor?: string
  /** 文字颜色 */
  textColor?: string
  /** 图标颜色 */
  iconColor?: string
}
