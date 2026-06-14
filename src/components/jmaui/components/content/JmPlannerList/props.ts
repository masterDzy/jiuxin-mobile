export interface PlannerItem {
  id: number
  name: string
  specialty: string
  description: string
  single_price: number
  full_price: number
  avatar_url: string | null
  sort_order: number
}

export interface JmPlannerListProps {
  /**
   * 主题色：CSS 变量透传，影响价格强调色 / 按钮字色
   * 默认 'var(--jm-color-brand-vermilion, #D94E3D)'
   */
  themeColor?: string
  /**
   * 立即预约回调（不传则不渲染按钮）
   * 本版本：仅 console.log + alert 提示
   * 后续业务接入待定
   */
  onBookNow?: (planner: PlannerItem) => void
  className?: string
}
