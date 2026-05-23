import { JmServiceItem } from '../JmServiceCarousel/props'

export interface JmServiceCardProps {
  service: JmServiceItem
  isActive?: boolean
  className?: string
  style?: React.CSSProperties
  // 翻页相关
  total?: number
  currentIndex?: number
  onPrev?: () => void
  onNext?: () => void
}
