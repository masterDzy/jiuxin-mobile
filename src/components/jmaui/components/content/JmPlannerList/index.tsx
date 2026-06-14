'use client'

import { useEffect, useState } from 'react'
import { JmPlannerListProps, PlannerItem } from './props'
import { plannerAPI } from '@/lib/mobile-api'

const formatPrice = (n: number): string => {
  return n > 0 ? `¥${Math.round(n)}` : '价格待定'
}

export function JmPlannerList({
  themeColor = 'var(--jm-color-brand-vermilion, #D94E3D)',
  onBookNow,
  className = '',
}: JmPlannerListProps) {
  const [planners, setPlanners] = useState<PlannerItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [avatarFailed, setAvatarFailed] = useState<Set<number>>(new Set())

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    ;(async () => {
      try {
        const res = await plannerAPI.getPlanners()
        if (cancelled) return
        if (res.error || !res.data) {
          throw new Error(res.message || '策划师接口返回异常')
        }
        setPlanners(res.data.planners)
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : String(e))
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, [])

  return (
    <div
      className={`jm-pl ${className}`}
      style={{ '--pl-color': themeColor } as React.CSSProperties}
    >
      {loading && (
        <div className="jm-pl__loading" role="status" aria-live="polite">
          <div className="jm-pl__spinner" />
          <span>策划师加载中...</span>
        </div>
      )}

      {!loading && error && (
        <div className="jm-pl__error" role="alert">
          <p>策划师加载失败：{error}</p>
          <button
            type="button"
            className="jm-pl__retry"
            onClick={() => {
              setError(null)
              setPlanners([])
              setLoading(true)
            }}
          >
            重试
          </button>
        </div>
      )}

      {!loading && !error && planners.length === 0 && (
        <div className="jm-pl__empty">暂无策划师</div>
      )}

      {!loading && !error && planners.length > 0 && (
        <div className="jm-pl__list">
          {planners.map(p => {
            const placeholderChar = p.name.trim().charAt(0) || '?'
            const showPlaceholder = !p.avatar_url || avatarFailed.has(p.id)
            return (
              <div key={p.id} className="jm-pl__card">
                <div className="jm-pl__avatar">
                  {showPlaceholder ? (
                    <div className="jm-pl__placeholder" aria-hidden>{placeholderChar}</div>
                  ) : (
                    <img
                      src={p.avatar_url!}
                      alt={p.name}
                      loading="lazy"
                      onError={() => {
                        setAvatarFailed(prev => {
                          const next = new Set(prev)
                          next.add(p.id)
                          return next
                        })
                      }}
                    />
                  )}
                </div>

                <div className="jm-pl__body">
                  <div className="jm-pl__name">{p.name}</div>
                  <div className="jm-pl__specialty">{p.specialty}</div>
                  <div className="jm-pl__desc">{p.description}</div>
                  <div className="jm-pl__prices">
                    <span className="jm-pl__price-single">
                      <span className="jm-pl__price-label">单次答疑</span>
                      <span className="jm-pl__price-num">{formatPrice(p.single_price)}</span>
                    </span>
                    <span className="jm-pl__price-sep" aria-hidden>·</span>
                    <span className="jm-pl__price-full">
                      <span className="jm-pl__price-label">全案策划</span>
                      <span className="jm-pl__price-num">{formatPrice(p.full_price)}</span>
                    </span>
                  </div>
                </div>

                {onBookNow && (
                  <button
                    type="button"
                    className="jm-pl__book"
                    onClick={() => {
                      onBookNow(p)
                      // eslint-disable-next-line no-alert
                      alert(`即将为「${p.name}」开启预约（演示）`)
                    }}
                    aria-label={`${p.name} - 立即预约`}
                  >
                    立即预约
                  </button>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default JmPlannerList
