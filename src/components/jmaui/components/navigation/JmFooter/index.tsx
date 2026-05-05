'use client'

import type { JmFooterProps } from './props'
import './styles.css'

/**
 * JmFooter 页脚组件
 * 用于页面底部的导航栏
 */
export function JmFooter({
  className = '',
  style,
  tabs = [],
  layoutStyle = 'icon-top-text-bottom',
  backgroundColor = '#ffffff',
  textColor = '#6b6b6b',
  iconColor = '#6b6b6b',
}: JmFooterProps) {
  return (
    <footer
      className={`jm-footer jm-footer--${layoutStyle} ${className}`}
      style={{ backgroundColor, ...style }}
    >
      {tabs.map((tab, index) => (
        <a
          key={index}
          href={tab.url}
          className="jm-footer__tab"
        >
          <span
            className="jm-footer__tab-icon"
            style={{ color: iconColor }}
          >
            {tab.icon}
          </span>
          <span
            className="jm-footer__tab-label"
            style={{ color: textColor }}
          >
            {tab.label}
          </span>
        </a>
      ))}
    </footer>
  )
}
