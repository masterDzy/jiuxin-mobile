'use client'

/**
 * jmaui 组件展示页面
 * 瀑布流布局，展示所有 jmaui 组件
 */

import { useState } from 'react'
import {
  JmButton,
  JmLunarDate,
  JmTextBlock,
  JmHeroBanner,
  JmServiceCard,
  JmHeader,
  JmFooter,
  JmServerNav,
  JmOursHeader,
  JmBookingHeader,
  JmYunshiHeader,
  JmCategoryTabs,
  JmBgGraphics,
  JmAnimatedGraphic,
  JmLeafLogo,
  JmServiceCarousel,
  JmOursCateCard,
  JmServiceCateList,
  JmCateLabel,
  JmZodiacGrid,
  JmYunshiDrawer,
  JmKnowledgeCard,
  JmKnowledgeDetail,
  JmProductCard,
  JmProductGrid,
  JmCartDrawer,
  JmCartFloatButton,
  JmShopProductList,
  JmKnowledgeHeader,
  JmPlannerList,
  type JmServiceItem,
  type JmServiceCateListItem,
  type JmOursCateItem,
  type KnowledgeArticle,
  type JmProductItem,
  type JmCartItem,
} from '@/components/jmaui'
import JmBrandBadge from '@/components/jmaui/components/content/JmBrandBadge'
import JmNinePalace from '@/components/jmaui/components/visual/JmNinePalace'

// ============================================================
// Mock 数据
// ============================================================

const mockService: JmServiceItem = {
  id: 'svc-001',
  name: '格局透视·时机推演',
  slug: 'geju-tuoshi',
  service_type: 'product',
  parent_id: null,
  price: 5999,
  original_price: 7999,
  has_member_price: true,
  member_price: 3999,
  cover_image: null,
  images: null,
  origin: '缘起：透过格局，洞见时机',
  description: '通过八字格局分析，结合大运流年，为您推演人生重要时机节点。',
  content_items: [
    '格局层次深度分析',
    '十年大运走向梳理',
    '流年关键节点提示',
    '趋吉避凶策略建议',
  ],
  additional_rule: null,
  pricing_type: 'fixed',
  price_range_min: null,
  price_range_max: null,
  area_unit: null,
  consultation_mode: '线上咨询',
  duration: '60分钟',
  status: 1,
  is_hot: true,
  is_recommend: true,
  view_count: 128,
  sort_order: 1,
  category: '命理服务',
}

const mockServices: JmServiceItem[] = [
  mockService,
  { ...mockService, id: 'svc-002', name: '人脉经营·资源整合', slug: 'renmai-jiyuan', price: 3999, original_price: 4999, has_member_price: true, member_price: 2999, origin: '缘起：人脉即财脉', content_items: ['人脉图谱分析', '贵人方位定位', '资源整合策略', '人际关系调和'], category: '人脉服务', consultation_mode: '线下咨询', duration: '90分钟', is_hot: false, is_recommend: true },
  { ...mockService, id: 'svc-003', name: '空间诊断·能量优化', slug: 'kongjian-zhenduan', price: 8999, original_price: 12999, has_member_price: false, origin: '缘起：环境磁场影响人生运势', content_items: ['风水格局诊断', '能量气场分析', '布局调整方案', '吉祥物建议'], category: '风水服务', consultation_mode: '上门服务', duration: '120分钟', is_hot: true, is_recommend: false },
]

const mockNinePalaceCells: import('@/components/jmaui/components/visual/JmNinePalace/props').JmPalaceCellData[] = [
  { symbol: '庚', main: '格局透视', sub: '时机推演', color: '#D94E3D' },
  { symbol: '乙', main: '局势研判', sub: '策略定制', color: '#2f748a' },
  { symbol: '壬', main: '空间诊断', sub: '能量优化', color: '#D4AF37' },
  { symbol: '癸', main: '决策前瞻', sub: '前瞻指引', color: '#A6BA43' },
  {},
  { symbols: ['丁', '己'], main: '风险预警', sub: '避坑指南', color: '#da2e75' },
  { symbol: '戊丙', main: '人脉经营', sub: '资源整合', color: '#ffad4f' },
  { symbol: '辛', main: '突破方向', sub: '执行路径', color: '#6b6b6b' },
  {},
]

const mockArticles: KnowledgeArticle[] = [
  {
    id: 1,
    title: '八字命理入门：如何读懂自己的命盘',
    cover_image: null,
    category: 'mingli',
    category_name: '命理',
    summary: '八字是中国传统命理学的核心，通过年、月、日、时四柱干支组合，揭示人生运势的起伏变化。',
    content: '八字，又称四柱八字，是中国传统命理学的基础...',
    is_video: false,
    video_url: null,
    share_count: 328,
    favorite_count: 156,
    published_at: '2026-05-20',
  },
  {
    id: 2,
    title: '家居风水：客厅布局的五大禁忌',
    cover_image: null,
    category: 'fengshui',
    category_name: '风水',
    summary: '客厅是住宅的核心区域，风水好坏直接影响全家运势。本文详解五大常见禁忌及化解方法。',
    content: '客厅风水是家居风水的重中之重...',
    is_video: true,
    video_url: 'https://example.com/video/fengshui-living-room',
    share_count: 512,
    favorite_count: 287,
    published_at: '2026-05-18',
  },
  {
    id: 3,
    title: '奇门遁甲：古老智慧与现代决策',
    cover_image: null,
    category: 'qimen',
    category_name: '奇门',
    summary: '奇门遁甲被誉为"帝王之术"，在商业决策、人生选择方面有独特的参考价值。',
    content: '奇门遁甲是中国古代术数体系中的集大成者...',
    is_video: false,
    video_url: null,
    share_count: 201,
    favorite_count: 98,
    published_at: '2026-05-15',
  },
]

const mockProducts: JmProductItem[] = [
  {
    id: 1,
    name: '黄铜葫芦挂件',
    cover_image: null,
    images: [],
    category: 'pendant',
    category_name: '挂件',
    price: 99,
    original_price: 159,
    is_virtual: false,
    stock: 88,
    description: '精制黄铜葫芦，寓意福禄双全，悬挂室内或随身携带均可。',
    content: '',
    created_at: '2026-05-01',
  },
  {
    id: 2,
    name: '八卦镜挂件',
    cover_image: null,
    images: [],
    category: 'pendant',
    category_name: '挂件',
    price: 159,
    original_price: null,
    is_virtual: false,
    stock: 56,
    description: '精铜八卦镜，辟邪化煞，适合悬挂于门楣或窗户旁。',
    content: '',
    created_at: '2026-05-03',
  },
  {
    id: 3,
    name: '2026年流年运程书',
    cover_image: null,
    images: [],
    category: 'book',
    category_name: '书籍',
    price: 68,
    original_price: 88,
    is_virtual: true,
    stock: 999,
    description: '由九信阁命理师团队编撰，涵盖十二生肖全年运势详解。',
    content: '',
    created_at: '2026-04-20',
  },
  {
    id: 4,
    name: '开运铜钱摆件',
    cover_image: null,
    images: [],
    category: 'display',
    category_name: '摆件',
    price: 268,
    original_price: 368,
    is_virtual: false,
    stock: 30,
    description: '清代铜钱造型，铜质精纯，招财进宝，适宜摆放于客厅或书房。',
    content: '',
    created_at: '2026-05-08',
  },
]

const mockCartItems: JmCartItem[] = [
  {
    id: 101,
    product_id: 1,
    quantity: 2,
    product: mockProducts[0],
  },
  {
    id: 102,
    product_id: 2,
    quantity: 1,
    product: mockProducts[1],
  },
]

// ============================================================
// 工具组件
// ============================================================

/** 瀑布流单元格包装器 */
function ShowcaseItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div
      style={{
        breakInside: 'avoid',
        marginBottom: '12px',
        background: '#fff',
        borderRadius: '6px',
        padding: '16px',
        border: '1px solid #e0e0e0',
      }}
    >
      <div style={{ fontSize: '10px', color: '#da2e75', letterSpacing: '0.15em', marginBottom: '10px', fontWeight: 500 }}>
        {label}
      </div>
      {children}
    </div>
  )
}

// ============================================================
// 页面组件
// ============================================================

export default function ComponentsShowcasePage() {
  // --- 知识文章 ---
  const [selectedArticle, setSelectedArticle] = useState<KnowledgeArticle | null>(null)

  // --- 购物车 ---
  const [cartItems, setCartItems] = useState<JmCartItem[]>(mockCartItems)
  const [cartOpen, setCartOpen] = useState(false)
  const cartTotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  // --- 运势抽屉 ---
  const [selectedZodiac, setSelectedZodiac] = useState<number | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  // 展示区抽屉独立状态（默认展开，用户可关闭）
  const [drawerDemoOpen, setDrawerDemoOpen] = useState(true)

  // 属相选择回调
  const handleZodiacSelect = (index: number) => {
    setSelectedZodiac(index)
    setDrawerOpen(true)
  }

  // 购物车操作
  const handleUpdateQuantity = (id: number, quantity: number) => {
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item))
  }
  const handleRemoveFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id))
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#fafafa',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {/* 顶部标题 */}
      <div style={{ padding: '24px 16px 16px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 600, color: '#1a1a1a', margin: '0 0 8px', fontFamily: '"Noto Serif SC", Georgia, serif', letterSpacing: '0.04em' }}>
          jmaui 组件展示
        </h1>
        <p style={{ fontSize: '13px', color: '#999', margin: 0, letterSpacing: '0.02em' }}>
          九信阁移动端 H5 组件库 · 全部组件
        </p>
      </div>

      {/* ===== 组件瀑布流展示 ===== */}
      <div style={{ columns: '2 280px', columnGap: '12px', padding: '0 12px 24px' }}>

        {/* ---------- 内容组件 ---------- */}

        {/* 01 JmBrandBadge */}
        <ShowcaseItem label="01 JmBrandBadge 品牌徽章">
          <JmBrandBadge brand="九信" tagline="—" subtitle="时运伙伴！" />
        </ShowcaseItem>

        {/* 02 JmTextBlock */}
        <ShowcaseItem label="02 JmTextBlock 文本块">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <JmTextBlock title="标题文字" content="这是正文内容，支持多行文字展示。九信阁，为您提供专业的命理服务。" alignment="left" />
            <JmTextBlock title="居中标题" content="居中对齐的文本块，适用于引言、引导语等场景。" alignment="center" titleColor="#da2e75" contentColor="#666" />
            <JmTextBlock title="右对齐" content="右侧对齐，适用于诗词、引用等特殊排版。" alignment="right" />
          </div>
        </ShowcaseItem>

        {/* 03 JmHeroBanner */}
        <ShowcaseItem label="03 JmHeroBanner 英雄区域">
          <JmHeroBanner backgroundColor="#da2e75" height="half">
            <div style={{ padding: '16px', textAlign: 'center', color: '#fff' }}>
              <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '4px', fontFamily: '"Noto Serif SC", serif' }}>九信阁</div>
              <div style={{ fontSize: '12px', opacity: 0.8, letterSpacing: '0.1em' }}>时运伙伴 · 命理服务</div>
            </div>
          </JmHeroBanner>
        </ShowcaseItem>

        {/* 04 JmServiceCard */}
        <ShowcaseItem label="04 JmServiceCard 服务卡片">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
            <JmServiceCard service={mockService} isActive={false} />
            <JmServiceCard service={mockService} isActive={true} />
          </div>
        </ShowcaseItem>

        {/* 05 JmServiceCarousel */}
        <ShowcaseItem label="05 JmServiceCarousel 服务走马灯">
          <div style={{ marginLeft: '-16px', marginRight: '-16px' }}>
            <JmServiceCarousel services={mockServices} onServiceClick={(s) => console.log('clicked:', s.name)} />
          </div>
        </ShowcaseItem>

        {/* 06 JmOursCateCard */}
        <ShowcaseItem label="06 JmOursCateCard 服务分类卡片">
          <JmOursCateCard
            title="企业服务"
            subtitle="这里是服务大类"
            themeColor="#da2e75"
            items={[
              { name: '企业初创', description: 'xxxxx' },
              { name: '企业合伙', description: 'xxxxx' },
              { name: '股权架构', description: '设计最优结构' },
              { name: '法律顾问', description: '专业法务支持' },
            ]}
            onItemClick={(item) => console.log(item.name)}
          />
        </ShowcaseItem>

        {/* 07 JmServiceCateList */}
        <ShowcaseItem label="07 JmServiceCateList 服务分类列表">
          <JmServiceCateList
            categories={[
              {
                id: 'c1', name: '命理服务',
                services: [{ id: 's1', name: '格局透视', price: 5999, original_price: 7999, category: '命理服务', is_hot: true, slug: '', service_type: 'product', parent_id: null, origin: '', description: '', has_member_price: false, member_price: 0, cover_image: null, images: null, content_items: [], additional_rule: null, pricing_type: 'fixed', price_range_min: null, price_range_max: null, area_unit: null, consultation_mode: '', duration: '', status: 1, is_recommend: false, view_count: 0, sort_order: 0 }],
              },
              {
                id: 'c2', name: '风水服务',
                services: [{ id: 's2', name: '空间诊断', price: 8999, original_price: 12999, category: '风水服务', is_hot: true, slug: '', service_type: 'product', parent_id: null, origin: '', description: '', has_member_price: false, member_price: 0, cover_image: null, images: null, content_items: [], additional_rule: null, pricing_type: 'fixed', price_range_min: null, price_range_max: null, area_unit: null, consultation_mode: '', duration: '', status: 1, is_recommend: false, view_count: 0, sort_order: 0 }],
              },
            ]}
            onServiceClick={(service, category) => console.log('service:', service, 'category:', category)}
          />
        </ShowcaseItem>

        {/* 08 JmCateLabel */}
        <ShowcaseItem label="08 JmCateLabel 分类标签">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <JmCateLabel text="企业服务" />
              <JmCateLabel text="个人服务" />
              <JmCateLabel text="命理咨询" />
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <JmCateLabel text="企业服务" number="01" />
              <JmCateLabel text="个人服务" number="02" />
              <JmCateLabel text="命理咨询" number="03" />
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <JmCateLabel text="企业服务" number="01" active />
              <JmCateLabel text="个人服务" number="02" />
              <JmCateLabel text="命理咨询" number="03" />
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <JmCateLabel text="热门" themeColor="#D94E3D" />
              <JmCateLabel text="推荐" themeColor="#A6BA43" />
              <JmCateLabel text="新品" themeColor="#2f748a" />
            </div>
          </div>
        </ShowcaseItem>

        {/* 09 JmKnowledgeCard */}
        <ShowcaseItem label="09 JmKnowledgeCard 知识卡片">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {mockArticles.slice(0, 2).map((article) => (
              <JmKnowledgeCard key={article.id} article={article} onClick={() => setSelectedArticle(article)} />
            ))}
          </div>
        </ShowcaseItem>

        {/* 10 JmProductCard */}
        <ShowcaseItem label="10 JmProductCard 商品卡片">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {mockProducts.slice(0, 2).map((product) => (
              <JmProductCard key={product.id} product={product} onAddToCart={(p) => console.log('add to cart:', p.name)} />
            ))}
          </div>
        </ShowcaseItem>

        {/* 11 JmProductGrid */}
        <ShowcaseItem label="11 JmProductGrid 商品网格">
          <JmProductGrid
            products={mockProducts}
            onAddToCart={(p) => console.log('add to cart:', p.name)}
            emptyText="暂无商品"
          />
        </ShowcaseItem>

        {/* 12 JmShopProductList */}
        <ShowcaseItem label="12 JmShopProductList 商品列表（API）">
          <JmShopProductList
            onAddToCart={(p) => console.log('add to cart:', p.name)}
          />
        </ShowcaseItem>

        {/* 13 JmYunshiDrawer（默认展开完整展示） */}
        <ShowcaseItem label="13 JmYunshiDrawer 运势抽屉（含属相图标+标题+内容）">
          <JmYunshiDrawer
            zodiacIndex={0}
            weekData={null}
            monthData={null}
            themeColor="#fb5c3e"
            isOpen={drawerDemoOpen}
            onClose={() => setDrawerDemoOpen(false)}
          />
        </ShowcaseItem>

        {/* 14 JmZodiacGrid */}
        <ShowcaseItem label="14 JmZodiacGrid 属相网格">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <JmZodiacGrid
              selectedIndex={null}
              onSelect={handleZodiacSelect}
              themeColor="#fb5c3e"
              showHint
              hintText="点击选择属相，查看运势"
            />
            <div style={{ fontSize: '11px', color: '#999', textAlign: 'center' }}>
              已选：{selectedZodiac !== null ? ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'][selectedZodiac] : '未选择'}
            </div>
          </div>
        </ShowcaseItem>

        {/* 15 JmNinePalace */}
        <ShowcaseItem label="15 JmNinePalace 九宫格">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <JmNinePalace cells={mockNinePalaceCells} style={{ width: '200px', height: '200px', position: 'relative' }} />
          </div>
        </ShowcaseItem>

        {/* ---------- 功能组件 ---------- */}

        {/* 16 JmButton */}
        <ShowcaseItem label="16 JmButton 按钮">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
              <JmButton size="sm">小按钮</JmButton>
              <JmButton size="md">中按钮</JmButton>
              <JmButton size="lg">大按钮</JmButton>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
              <JmButton variant="primary">主要</JmButton>
              <JmButton variant="secondary">次要</JmButton>
              <JmButton variant="outline">描边</JmButton>
              <JmButton variant="ghost">幽灵</JmButton>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
              <JmButton color="#da2e75">红色</JmButton>
              <JmButton color="#A6BA43">绿色</JmButton>
              <JmButton color="#2f748a">青色</JmButton>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
              <JmButton disabled>禁用</JmButton>
              <JmButton fullWidth>全宽按钮</JmButton>
            </div>
          </div>
        </ShowcaseItem>

        {/* 17 JmLunarDate */}
        <ShowcaseItem label="17 JmLunarDate 万年历">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <JmLunarDate showDate showGanZhi showYiJi />
            <JmLunarDate showDate showGanZhi showYiJi={false} dateColor="#da2e75" ganZhiColor="#999" />
            <JmLunarDate showDate={false} showGanZhi showYiJi={false} ganZhiColor="#A6BA43" />
          </div>
        </ShowcaseItem>

        {/* 18 JmCartDrawer */}
        <ShowcaseItem label="18 JmCartDrawer 购物车抽屉">
          <div style={{ display: 'flex', gap: '8px' }}>
            <JmButton size="sm" onClick={() => setCartOpen(true)}>打开购物车</JmButton>
            <div style={{ fontSize: '12px', color: '#999', lineHeight: '44px' }}>
              共 {cartItems.length} 件商品，合计 ¥{cartTotal}
            </div>
          </div>
        </ShowcaseItem>

        {/* 19 JmCartFloatButton */}
        <ShowcaseItem label="19 JmCartFloatButton 购物车悬浮按钮">
          <div style={{ position: 'relative', height: '56px', background: '#f5f5f5', borderRadius: '4px' }}>
            <JmCartFloatButton count={cartItems.reduce((s, i) => s + i.quantity, 0)} onClick={() => setCartOpen(true)} />
          </div>
        </ShowcaseItem>

        {/* ---------- 导航组件 ---------- */}

        {/* 20 JmHeader */}
        <ShowcaseItem label="20 JmHeader 页头">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <JmHeader title="默认页头" />
            <JmHeader title="透明页头" variant="transparent" backgroundColor="#fafafa" />
            <JmHeader title="沉浸式" variant="minimal" showBack />
          </div>
        </ShowcaseItem>

        {/* 21 JmOursHeader */}
        <ShowcaseItem label="21 JmOursHeader 服务页眉">
          <JmOursHeader title="我们的服务" slogan="以专业成就信任" showAvatar />
        </ShowcaseItem>

        {/* 22 JmBookingHeader */}
        <ShowcaseItem label="22 JmBookingHeader 预约页眉">
          <JmBookingHeader title="立即预约" />
        </ShowcaseItem>

        {/* 23 JmYunshiHeader */}
        <ShowcaseItem label="23 JmYunshiHeader 运势页眉">
          <JmYunshiHeader title="每日运势" />
        </ShowcaseItem>

        {/* 24 JmKnowledgeHeader */}
        <ShowcaseItem label="24 JmKnowledgeHeader 知识页眉">
          <JmKnowledgeHeader title="开心园地" slogan="以专业成就信任" showAvatar />
        </ShowcaseItem>

        {/* 25 JmCategoryTabs */}
        <ShowcaseItem label="25 JmCategoryTabs 分类标签组">
          <JmCategoryTabs
            categories={[
              { id: 'all', name: '全部' },
              { id: 'mingli', name: '命理' },
              { id: 'fengshui', name: '风水' },
              { id: 'renmai', name: '人脉' },
              { id: 'juece', name: '决策' },
            ]}
            activeId="all"
            onChange={(item) => console.log(item.name)}
          />
        </ShowcaseItem>

        {/* 26 JmServerNav */}
        <ShowcaseItem label="26 JmServerNav 分类导航">
          <JmServerNav categories={['命理服务', '风水服务', '人脉服务', '决策咨询']} activeIndex={0} onChange={(i) => console.log(i)} />
        </ShowcaseItem>

        {/* 27 JmFooter */}
        <ShowcaseItem label="27 JmFooter 页脚">
          <JmFooter />
        </ShowcaseItem>

        {/* ---------- 视觉组件 ---------- */}

        {/* 28 JmLeafLogo */}
        <ShowcaseItem label="28 JmLeafLogo 浮叶 Logo">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <JmLeafLogo width={88} />
            <JmLeafLogo width={60} />
            <JmLeafLogo width={44} />
          </div>
        </ShowcaseItem>

        {/* 29 JmAnimatedGraphic */}
        <ShowcaseItem label="29 JmAnimatedGraphic 动画图形">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', justifyItems: 'center' }}>
            <JmAnimatedGraphic variant="leaf" animation="breathe" width={56} height={56} />
            <JmAnimatedGraphic variant="waves" animation="float" width={56} height={56} />
            <JmAnimatedGraphic variant="dots" animation="pulse" width={56} height={56} />
            <JmAnimatedGraphic variant="geometric" animation="swing" width={56} height={56} />
            <JmAnimatedGraphic variant="leaf" animation="rotate" width={56} height={56} />
            <JmAnimatedGraphic variant="hand" animation="skew" width={40} height={40} />
          </div>
        </ShowcaseItem>

        {/* 30 BgGraphics */}
        <ShowcaseItem label="30 BgGraphics 背景装饰">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
            {(['leaf', 'waves', 'dots', 'geometric'] as const).map((variant) => (
              <div key={variant} style={{ height: '80px', background: '#fafafa', borderRadius: '4px', overflow: 'hidden', position: 'relative' }}>
                <JmBgGraphics variant={variant} position="section" opacity={0.4} />
              </div>
            ))}
          </div>
        </ShowcaseItem>

        {/* 31 JmPlannerList */}
        <ShowcaseItem label="31 JmPlannerList 策划师列表">
          <div style={{ marginLeft: '-12px', marginRight: '-12px' }}>
            <JmPlannerList
              themeColor="var(--jm-color-brand-rose, #da2e75)"
              onBookNow={(planner) => console.log('book:', planner.name)}
            />
          </div>
        </ShowcaseItem>

      </div>

      {/* ---------- 弹出层 / 抽屉（放外层避免层叠问题） ---------- */}

      {/* 知识详情弹窗 */}
      <JmKnowledgeDetail
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      {/* 运势抽屉 */}
      <JmYunshiDrawer
        zodiacIndex={selectedZodiac}
        weekData={null}
        monthData={null}
        themeColor="#fb5c3e"
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />

      {/* 购物车抽屉 */}
      <JmCartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        total={cartTotal}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveFromCart}
        onCheckout={() => { alert('结算开发中...'); setCartOpen(false) }}
      />

      {/* 悬浮购物车按钮 */}
      {cartItems.length > 0 && (
        <div style={{ position: 'fixed', bottom: '80px', right: '16px', zIndex: 90 }}>
          <JmCartFloatButton
            count={cartItems.reduce((s, i) => s + i.quantity, 0)}
            onClick={() => setCartOpen(true)}
          />
        </div>
      )}

      {/* 底部留白 */}
      <div style={{ height: '40px' }} />
    </div>
  )
}
