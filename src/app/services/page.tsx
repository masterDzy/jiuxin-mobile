'use client'

import { useState, useEffect, useCallback } from 'react'
import { JmOursHeader } from '@/components/jmaui/components/navigation/JmOursHeader'
import { JmFooter } from '@/components/jmaui/components/navigation/JmFooter'
import { JmServiceCateList } from '@/components/jmaui/components/content/JmServiceCateList'
import { JmSer_jLab } from '@/components/jmaui/components/content/JmSer_jLab'
import JmServiceCard from '@/components/jmaui/components/content/JmServiceCard'
import type { JmServiceCateListItem, JmServiceItem } from '@/components/jmaui/components/content/JmServiceCateList'

type ViewMode = 'category' | 'carousel'

// API 类型（对应后端 Schema）
interface ApiServiceItem {
  id: string
  name: string
  slug: string
  type: 'category' | 'product'
  parent_id: string | null
  price: number
  original_price: number | null
  has_member_price: boolean
  member_price: number | null
  cover_image: string | null
  images: string[] | null
  origin: string | null
  description: string | null
  content_items: string[] | null
  additional_rule: string | null
  pricing_type: 'fixed' | 'range' | 'negotiable'
  price_range_min: number | null
  price_range_max: number | null
  area_unit: string | null
  consultation_mode: string | null
  duration: string | null
  status: number
  is_hot: boolean
  is_recommend: boolean
  view_count: number
  sort_order: number
  icon: string | null
  created_at: string
  updated_at: string
}

interface ApiResponse<T> {
  error: boolean
  message: string
  data: T
}

interface PaginatedData<T> {
  items: T[]
  total: number
  page: number
  page_size: number
  total_pages: number
}

// 转换 API 数据为组件格式
function transformToCategoryItem(apiItem: ApiServiceItem): JmServiceItem {
  return {
    id: apiItem.id,
    name: apiItem.name,
    slug: apiItem.slug,
    service_type: apiItem.type as 'category' | 'product',
    parent_id: apiItem.parent_id,
    price: apiItem.price,
    original_price: apiItem.original_price,
    has_member_price: apiItem.has_member_price,
    member_price: apiItem.member_price,
    cover_image: apiItem.cover_image,
    images: apiItem.images,
    origin: apiItem.origin,
    description: apiItem.description,
    content_items: apiItem.content_items,
    additional_rule: apiItem.additional_rule,
    pricing_type: apiItem.pricing_type as 'fixed' | 'range' | 'negotiable',
    price_range_min: apiItem.price_range_min,
    price_range_max: apiItem.price_range_max,
    area_unit: apiItem.area_unit,
    consultation_mode: apiItem.consultation_mode,
    duration: apiItem.duration,
    status: apiItem.status,
    is_hot: apiItem.is_hot,
    is_recommend: apiItem.is_recommend,
    view_count: apiItem.view_count,
    sort_order: apiItem.sort_order,
  }
}

export default function ServicesPage() {
  // 数据状态
  const [categories, setCategories] = useState<JmServiceCateListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // UI 状态
  const [viewMode, setViewMode] = useState<ViewMode>('category')
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null)
  const [activeServiceIndex, setActiveServiceIndex] = useState(0)

  // 获取数据
  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      // 1. 获取分类（service_type='category'）
      const catRes = await fetch('/api/v1/mobile/services/categories')
      const catData: ApiResponse<PaginatedData<ApiServiceItem>> = await catRes.json()

      if (catData.error || !catData.data?.items) {
        throw new Error(catData.message || '获取分类失败')
      }

      const apiCategories = catData.data.items.filter(c => c.parent_id === null)

      // 2. 获取所有服务（parent_id 不为空的产品），处理分页
      const allServices: ApiServiceItem[] = []
      let currentPage = 1
      let totalPages = 1

      while (currentPage <= totalPages) {
        const svcRes = await fetch(`/api/v1/mobile/services?status=1&page=${currentPage}`)
        const svcData: ApiResponse<PaginatedData<ApiServiceItem>> = await svcRes.json()

        if (svcData.error || !svcData.data?.items) {
          throw new Error(svcData.message || '获取服务失败')
        }

        allServices.push(...svcData.data.items)
        totalPages = svcData.data.total_pages
        currentPage++
      }

      const apiServices = allServices.filter(s => s.parent_id !== null)

      // 3. 按 parent_id 分组，转换为 JmServiceCateListItem
      const categoryItems: JmServiceCateListItem[] = apiCategories.map((cat, index) => ({
        id: cat.id,
        name: cat.name,
        originalIndex: index,
        services: apiServices
          .filter(s => s.parent_id === cat.id)
          .map(transformToCategoryItem),
      }))

      setCategories(categoryItems)
    } catch (err) {
      console.error('获取服务数据失败:', err)
      setError(err instanceof Error ? err.message : '加载失败，请重试')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // 点击分类 → 切换到卡片模式
  const handleCategoryClick = (category: JmServiceCateListItem) => {
    setActiveCategoryId(category.id)
    setActiveServiceIndex(0)
    setViewMode('carousel')
  }

  // 点击芯片标签 → 切换到卡片模式
  const handleChipClick = (category: JmServiceCateListItem) => {
    setActiveCategoryId(category.id)
    setActiveServiceIndex(0)
    setViewMode('carousel')
  }

  // 返回目录模式
  const handleBackToCategory = () => {
    setViewMode('category')
    setActiveCategoryId(null)
  }

  // 点击服务
  const handleServiceClick = (service: JmServiceItem, category: JmServiceCateListItem) => {
    console.log('点击服务:', service.name, '分类:', category.name)
  }

  // 获取当前分类的服务
  const activeCategory = categories.find(c => c.id === activeCategoryId)
  const carouselServices = activeCategory?.services || []
  const currentService = carouselServices[activeServiceIndex]

  // 切换服务（上下翻页）
  const handlePrevService = () => {
    setActiveServiceIndex(prev => Math.max(0, prev - 1))
  }

  const handleNextService = () => {
    setActiveServiceIndex(prev => Math.min(carouselServices.length - 1, prev + 1))
  }

  // 排序后的分类列表（用于芯片导航，被选中的分类在第一位）
  const orderedCategories = [...categories].sort((a, b) => {
    if (a.id === activeCategoryId) return -1
    if (b.id === activeCategoryId) return 1
    return 0
  })

  return (
    <div style={{
      minHeight: '100vh',
      background: '#fafafa',
      paddingTop: 'env(safe-area-inset-top)'
    }}>
      <JmOursHeader
        title="我们的服务"
        slogan="以专业成就信任"
        showAvatar={true}
        backgroundColor="#fafafa"
      />

      {/* 模式切换区域 */}
      <div style={{
        padding: viewMode === 'carousel' ? '24px 16px 0' : '0 16px',
      }}>
        {viewMode === 'category' ? (
          <>
            <JmServiceCateList
              categories={categories}
              loading={loading}
              error={error}
              onServiceClick={handleServiceClick}
              onCategoryClick={handleCategoryClick}
            />

            {/* 民俗化标签（固定在分类目录下方，热门服务直达入口） */}
            <div style={{
              marginTop: '24px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              justifyContent: 'center',
            }}>
              {/* 获取热门/推荐服务 */}
              {categories.flatMap(cat => cat.services)
                .filter(svc => svc.is_hot || svc.is_recommend)
                .slice(0, 6)
                .map((service, index) => (
                  <JmSer_jLab
                    key={service.id}
                    name={service.name}
                    color={['rose', 'vermilion', 'cyan', 'gold', 'green'][index % 5]}
                  />
                ))}
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            {/* 单张大卡片（含翻页按钮） */}
            {currentService && (
              <JmServiceCard
                service={{ ...currentService, category: activeCategory?.name }}
                isActive={true}
                total={carouselServices.length}
                currentIndex={activeServiceIndex}
                onPrev={handlePrevService}
                onNext={handleNextService}
              />
            )}

            {/* 返回目录按钮 */}
            <label
              className="sv-back-dir"
              onClick={handleBackToCategory}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '2px 12px',
                fontFamily: '"Noto Sans SC", "PingFang SC", sans-serif',
                fontWeight: 500,
                fontSize: '14px',
                color: '#e84a8a',
                background: 'transparent',
                border: '1px solid #e84a8a',
                borderRadius: '12px',
                cursor: 'pointer',
                letterSpacing: '0.5px',
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M8 9L4 6L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              返回目录
            </label>

            {/* 民俗化标签（当前分类下的其他服务快捷入口，最多3个） */}
            {activeCategory && carouselServices.length > 1 && (
              <div style={{
                marginTop: '8px',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                justifyContent: 'center',
              }}>
                {carouselServices
                  .filter((_, idx) => idx !== activeServiceIndex)
                  .slice(0, 3)
                  .map((service, idx) => (
                    <JmSer_jLab
                      key={service.id}
                      name={service.name}
                      color={['rose', 'vermilion', 'cyan'][idx % 3]}
                    />
                  ))}
              </div>
            )}
          </div>
        )}
      </div>

      <JmFooter activePath="/services" />

      {/* 呼吸动画样式 */}
      <style jsx>{`
        @keyframes categoryPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  )
}