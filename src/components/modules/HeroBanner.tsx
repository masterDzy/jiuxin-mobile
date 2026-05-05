'use client'
interface HeroBannerProps {
  className?: string
}
export default function HeroBanner({ className }: HeroBannerProps) {
  return <div className={className}>HeroBanner</div>
}
