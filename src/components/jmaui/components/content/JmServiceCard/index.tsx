'use client'

import { JmServiceCardProps } from './props'

const formatPrice = (price: number) => {
  if (price >= 10000) {
    return `${(price / 10000).toFixed(1)}万`
  }
  return price.toLocaleString()
}

const JmServiceCard: React.FC<JmServiceCardProps> = ({
  service,
  isActive = false,
  className,
  style,
  total,
  currentIndex,
  onPrev,
  onNext,
}) => {
  if (!service) {
    return (
      <div className={`service-card ${className || ''}`} style={style}>
        <div style={{ padding: '24px 20px', color: '#999', fontSize: '13px', textAlign: 'center' }}>
          暂无服务数据
        </div>
      </div>
    )
  }

  const hasHot = service.is_hot

  return (
    <div
      className={`service-card ${isActive ? 'active' : ''} ${className || ''}`}
      style={{
        width: '82vw',
        maxWidth: '320px',
        minWidth: '270px',
        height: 'auto',
        background: '#ffffff',
        borderRadius: '4px',
        border: '1px solid #da2e75',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 20px 16px',
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden',
        transform: isActive ? 'scale(1.02)' : 'scale(0.97)',
        transition: 'all 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        transformOrigin: 'center center',
        ...style,
      }}
    >

      {/* 热门角标 */}
      {hasHot && (
        <div
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            zIndex: 2,
          }}
        >
          <span
            style={{
              fontSize: '9px',
              color: '#ffffff',
              background: '#E10C6C',
              padding: '2px 6px',
              borderRadius: '2px',
              letterSpacing: '0.05em',
            }}
          >
            热门
          </span>
        </div>
      )}

      {/* 分类标签 */}
      <div
        style={{
          marginBottom: '9px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <div
          className="sc-l-c"
          style={{
            width: '12px',
            height: '1px',
            background: '#da2e75',
            opacity: isActive ? 0.8 : 0.4,
            transition: 'opacity 500ms',
          }}
        />
        <span
          className="sc-l-ct"
          style={{
            fontSize: '16px',
            color: '#da2e75',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          {service.category || '服务'}
        </span>
      </div>

      {/* 服务名称 */}
      <div style={{ marginTop: '5px', marginBottom: '12px' }}>
        <h2
          style={{
            fontSize: '18px',
            fontWeight: 500,
            color: '#1a1a1a',
            margin: 0,
            lineHeight: 1.4,
            letterSpacing: '0.04em',
            fontFamily: '"Noto Serif SC", "Songti SC", "SimSun", Georgia, serif',
          }}
        >
          <span className="svnl" style={{
            background: 'rgba(0,0,0,0.05)',
            padding: '5px 7px',
            borderRadius: '4px',
          }}>
            {service.name}
          </span>
        </h2>
      </div>

      {/* 缘起 */}
      {service.origin && (
        <div style={{ marginBottom: '10px' }}>
          <div
            className="sc-l-o"
            style={{
              fontSize: '11px',
              color: '#da2e75',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '4px',
              opacity: isActive ? 0.8 : 0.5,
              transition: 'opacity 400ms',
            }}
          >
            缘起
          </div>
          <p
            style={{
              fontSize: '12px',
              color: '#666',
              lineHeight: 1.8,
              margin: 0,
              letterSpacing: '0.01em',
            }}
          >
            {service.origin}
          </p>
        </div>
      )}

      {/* 分隔线 */}
      <div
        className="sc-l-d"
        style={{
          width: isActive ? '35px' : '23px',
          height: '1px',
          background: 'linear-gradient(to right, #da2e75, transparent)',
          marginBottom: '10px',
          transition: 'width 400ms ease-out',
          opacity: isActive ? 0.5 : 0.25,
        }}
      />

      {/* 服务内容项 */}
      {service.content_items && service.content_items.length > 0 && (
        <div style={{ marginBottom: '10px', flex: 1 }}>
          <div
            className="sc-l-cit"
            style={{
              fontSize: '11px',
              color: '#A6BA43',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '6px',
              opacity: isActive ? 0.8 : 0.5,
              transition: 'opacity 400ms',
              fontWeight: 700,
            }}
          >
            服务内容
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {service.content_items.slice(0, 4).map((item, idx) => (
              <li
                key={idx}
                style={{
                  fontSize: '12px',
                  color: '#555',
                  lineHeight: 1.8,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '6px',
                }}
              >
                <span
                  style={{
                    color: '#A6BA43',
                    opacity: isActive ? 0.8 : 0.4,
                    transition: 'opacity 400ms',
                  }}
                >
                  ·
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 咨询方式 & 时长 */}
      {(service.consultation_mode || service.duration) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '10px',
            padding: '8px 0',
            borderTop: '1px solid rgba(0,0,0,0.04)',
            borderBottom: '1px solid rgba(0,0,0,0.04)',
          }}
        >
          {service.consultation_mode && (
            <div>
              <span
                style={{
                  fontSize: '11px',
                  color: '#999',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                咨询方式
              </span>
              <div style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>
                {service.consultation_mode}
              </div>
            </div>
          )}
          {service.duration && (
            <div style={{ textAlign: 'right' }}>
              <span
                style={{
                  fontSize: '11px',
                  color: '#999',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                服务时长
              </span>
              <div style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>
                {service.duration}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 价格区域 */}
      <div
        style={{
          paddingTop: '10px',
          display: 'flex',
          alignItems: 'baseline',
          gap: '6px',
          flexWrap: 'wrap',
        }}
      >
        <span
          style={{
            fontSize: '20px',
            color: isActive ? '#da2e75' : '#999',
            fontWeight: 600,
            transition: 'color 400ms ease',
          }}
        >
          {formatPrice(service.price)}
        </span>
        <span style={{ fontSize: '10px', color: '#bbb', letterSpacing: '0.05em' }}>元</span>

        {service.original_price && service.original_price > service.price && (
          <span
            style={{
              fontSize: '11px',
              color: '#ccc',
              textDecoration: 'line-through',
              marginLeft: '4px',
            }}
          >
            ¥{service.original_price.toLocaleString()}
          </span>
        )}

        {service.has_member_price && service.member_price && (
          <span
            style={{
              fontSize: '10px',
              color: '#A6BA43',
              background: 'rgba(166, 186, 67, 0.1)',
              padding: '2px 6px',
              borderRadius: '2px',
              marginLeft: '4px',
            }}
          >
            会员 ¥{service.member_price.toLocaleString()}
          </span>
        )}
      </div>

      {/* 附加条件 */}
      {service.additional_rule && (
        <div
          style={{
            fontSize: '10px',
            color: '#bbb',
            marginTop: '6px',
            lineHeight: 1.5,
          }}
        >
          {service.additional_rule}
        </div>
      )}

      {/* 底部信息栏 */}
      <div
        style={{
          marginTop: '10px',
          paddingTop: '8px',
          borderTop: '1px solid rgba(0,0,0,0.04)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* 浏览量 */}
        {service.view_count > 0 && (
          <span style={{ fontSize: '10px', color: '#ccc' }}>
            {service.view_count}人看过
          </span>
        )}
        {service.view_count === 0 && <span />}
      </div>

      {/* 翻页按钮 */}
      {total !== undefined && total > 1 && (
        <div className="sv-nav" style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '16px',
          marginTop: '12px',
        }}>
          <label
            className="sv-prev"
            onClick={currentIndex > 0 ? onPrev : undefined}
            style={{
              padding: '4px 12px',
              background: currentIndex === 0 ? '#f5f5f5' : '#fff',
              border: '1px solid #e0e0e0',
              borderRadius: '4px',
              cursor: currentIndex === 0 ? 'default' : 'pointer',
              color: currentIndex === 0 ? '#ccc' : '#666',
              fontSize: '12px',
            }}
          >
            ← 上一个
          </label>
          <span className="sv-count" style={{ fontSize: '12px', color: '#999', minWidth: '40px', textAlign: 'center' }}>
            {currentIndex !== undefined ? currentIndex + 1 : 1} / {total}
          </span>
          <label
            className="sv-next"
            onClick={currentIndex < total - 1 ? onNext : undefined}
            style={{
              padding: '4px 12px',
              background: currentIndex === total - 1 ? '#f5f5f5' : '#fff',
              border: '1px solid #e0e0e0',
              borderRadius: '4px',
              cursor: currentIndex === total - 1 ? 'default' : 'pointer',
              color: currentIndex === total - 1 ? '#ccc' : '#666',
              fontSize: '12px',
            }}
          >
            下一个 →
          </label>
        </div>
      )}

      {/* 呼吸动画 */}
      <style jsx>{`
        @keyframes breath {
          0% { transform: scale(1); }
          50% { transform: scale(1.08); }
          100% { transform: scale(1); }
        }
        .sc-l-ct {
          animation: breath 1s ease-out;
        }
      `}</style>
    </div>
  )
}

export default JmServiceCard
