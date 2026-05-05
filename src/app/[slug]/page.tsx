'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import {
  PageModule,
  PageContent,
  LayoutType,
  GlobalConfig,
} from '@/components/types';
import {
  HeroBanner,
  CtaButton,
  TextBlock,
  ImageGallery,
  ServiceCard,
  CalendarPicker,
  CountdownHero,
  Footer,
  Header,
} from '@/components/modules';
import { ThreeColumnLayout, FloatingServiceButton } from '@/components/layouts';
// jmaui 组件
import {
  JmBgGraphics,
  JmButton,
  JmLunarDate,
  JmTextBlock,
  JmHeroBanner,
  JmHeader,
  JmFooter,
} from '@/components/jmaui';

interface PageApiResponse {
  error: boolean;
  message: string;
  data: {
    page: {
      id: string;
      title: string;
      slug: string;
      route: string;
      layout: LayoutType;
      status: string;
    };
    content: PageContent;
  } | null;
}

async function getPage(slug: string): Promise<PageApiResponse | null> {
  try {
    const res = await fetch(`/api/v1/pages/content/${slug}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

// 根据模块类型渲染组件
function renderModule(module: PageModule, index: number): React.ReactNode {
  const { type, props } = module;

  switch (type) {
    // --- jmaui 组件 ---
    case 'bgGraphics':
      return <JmBgGraphics key={`${type}-${index}`} {...(props as any)} />;
    case 'jmButton':
      return <JmButton key={`${type}-${index}`} {...(props as any)} />;
    case 'jmLunarDate':
      return <JmLunarDate key={`${type}-${index}`} {...(props as any)} />;
    case 'jmTextBlock':
      return <JmTextBlock key={`${type}-${index}`} {...(props as any)} />;
    case 'jmHeroBanner':
      return <JmHeroBanner key={`${type}-${index}`} {...(props as any)} />;
    case 'jmHeader':
      return <JmHeader key={`${type}-${index}`} {...(props as any)} />;
    case 'jmFooter':
      return <JmFooter key={`${type}-${index}`} {...(props as any)} />;
    // --- 旧版模块 ---
    case 'heroBanner':
      return <HeroBanner key={`${type}-${index}`} {...(props as any)} />;
    case 'ctaButton':
      return <CtaButton key={`${type}-${index}`} {...(props as any)} />;
    case 'textBlock':
      return <TextBlock key={`${type}-${index}`} {...(props as any)} />;
    case 'imageGallery':
      return <ImageGallery key={`${type}-${index}`} {...(props as any)} />;
    case 'serviceCard':
      return <ServiceCard key={`${type}-${index}`} {...(props as any)} />;
    case 'calendarPicker':
      return <CalendarPicker key={`${type}-${index}`} {...(props as any)} />;
    case 'countdownHero':
      return <CountdownHero key={`${type}-${index}`} {...(props as any)} />;
    case 'footer':
      return <Footer key={`${type}-${index}`} {...(props as any)} />;
    case 'Header':
    case 'mobileHeaderLanding':
    case 'mobileHeaderTool':
    case 'mobileHeaderMinimal':
    case 'mobileHeaderTransparent':
    case 'mobileHeaderLargeTitle':
    case 'mobileHeaderSearch':
      return <Header key={`${type}-${index}`} {...(props as any)} />;
    default:
      console.warn(`Unknown module type: ${type}`);
      return null;
  }
}

// 全屏布局渲染
function FullLayout({ modules, global }: { modules: PageModule[]; global?: GlobalConfig }) {
  const sortedModules = [...modules].sort((a, b) => a.position - b.position);

  return (
    <div className="min-h-screen">
      {global?.floatingService?.enabled && <FloatingServiceButton />}
      {sortedModules.map((module, i) => renderModule(module, i))}
    </div>
  );
}

// 三段式布局渲染
function ThreeColumnLayoutRenderer({
  modules,
  global,
}: {
  modules: PageModule[];
  global?: GlobalConfig;
}) {
  const headerModules = modules
    .filter((m) => m.region === 'header')
    .sort((a, b) => a.position - b.position);
  const contentModules = modules
    .filter((m) => m.region === 'content' || !m.region)
    .sort((a, b) => a.position - b.position);
  const footerModules = modules
    .filter((m) => m.region === 'footer')
    .sort((a, b) => a.position - b.position);

  return (
    <ThreeColumnLayout
      logoUrl={global?.logoUrl}
      logoText="九信"
      footerLinks={global?.footerLinks}
      navItems={global?.navItems}
    >
      {headerModules.map((module, i) => renderModule(module, i))}
      {contentModules.map((module, i) => renderModule(module, i))}
      {footerModules.map((module, i) => renderModule(module, i))}
      {global?.floatingService?.enabled && <FloatingServiceButton />}
    </ThreeColumnLayout>
  );
}

// 网格布局渲染
function GridLayout({ modules, global }: { modules: PageModule[]; global?: GlobalConfig }) {
  const sortedModules = [...modules].sort((a, b) => a.position - b.position);

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-stone-100">
      {global?.floatingService?.enabled && <FloatingServiceButton />}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sortedModules.map((module, i) => (
            <div key={`${module.position}-${i}`}>{renderModule(module, i)}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PageRoute() {
  const params = useParams();
  const slug = params.slug as string;
  const [pageData, setPageData] = useState<PageApiResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPage() {
      setLoading(true);
      const data = await getPage(slug);
      setPageData(data);
      setLoading(false);
    }
    if (slug) {
      fetchPage();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-stone-500">加载中...</p>
        </div>
      </div>
    );
  }

  if (!pageData || pageData.error || !pageData.data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-stone-800">页面未找到</h1>
          <p className="text-stone-500">抱歉，您访问的页面不存在</p>
        </div>
      </div>
    );
  }

  const { page, content } = pageData.data;
  const { layout } = page;
  const { modules = [], global } = content;

  switch (layout) {
    case 'full':
      return <FullLayout modules={modules} global={global} />;
    case 'three-column':
      return <ThreeColumnLayoutRenderer modules={modules} global={global} />;
    case 'grid':
      return <GridLayout modules={modules} global={global} />;
    default:
      return <ThreeColumnLayoutRenderer modules={modules} global={global} />;
  }
}
