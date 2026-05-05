'use client'
interface TextBlockProps {
  className?: string
}
export default function TextBlock({ className }: TextBlockProps) {
  return <div className={className}>TextBlock</div>
}
