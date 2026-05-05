'use client';

export function TypeScale() {
  return (
    <div className="py-6 px-4">
      <h2 className="text-xl font-semibold text-[#171717] mb-6">字体层级</h2>

      <div className="mb-6">
        <h3 className="text-sm text-[#737373] mb-4">字号（设计稿基准 375px）</h3>
        <div className="space-y-4">
          <div className="flex items-baseline gap-4">
            <span className="text-xs text-[#737373] w-12">xs</span>
            <span className="text-[13px] text-[#171717]">九信阁 - 13px 辅助文字</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="text-xs text-[#737373] w-12">sm</span>
            <span className="text-[14px] text-[#171717]">九信阁 - 14px 次要文字</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="text-xs text-[#737373] w-12">base</span>
            <span className="text-[18px] text-[#171717]">九信阁 - 18px 正文基准</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="text-xs text-[#737373] w-12">lg</span>
            <span className="text-[20px] text-[#171717]">九信阁 - 20px 小标题</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="text-xs text-[#737373] w-12">xl</span>
            <span className="text-[24px] text-[#171717]">九信阁 - 24px 标题</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="text-xs text-[#737373] w-12">2xl</span>
            <span className="text-[28px] text-[#171717]">九信阁 - 28px 大标题</span>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="text-xs text-[#737373] w-12">3xl</span>
            <span className="text-[32px] text-[#171717]">九信阁 - 32px 页面标题</span>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm text-[#737373] mb-4">正文示例（18px / 行高 1.8）</h3>
        <div className="text-[18px] leading-[1.8] text-[#171717]" style={{ letterSpacing: '0.02em' }}>
          九信阁是一家专注于玄学人文服务的平台，提供运势解读、风水堪舆、命理分析等服务。我们致力于将传统文化与现代科技相结合，为用户提供专业、贴心的服务体验。
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-sm text-[#737373] mb-4">字重对比</h3>
        <div className="space-y-3">
          <div className="text-[18px] font-normal text-[#171717]">九信阁 - Regular (400)</div>
          <div className="text-[18px] font-medium text-[#171717]">九信阁 - Medium (500)</div>
          <div className="text-[18px] font-semibold text-[#171717]">九信阁 - Semibold (600)</div>
          <div className="text-[18px] font-bold text-[#171717]">九信阁 - Bold (700)</div>
        </div>
      </div>

      <div>
        <h3 className="text-sm text-[#737373] mb-4">阅读舒适度配置</h3>
        <div className="space-y-3 text-[#171717]">
          <div className="text-[13px]">行高: 正文 1.8，标题 1.3</div>
          <div className="text-[14px]">字间距: 中文正文 0.02em</div>
          <div className="text-[18px]">段落间距: 1em</div>
          <div className="text-[14px]">最小字号: 13px</div>
        </div>
      </div>
    </div>
  );
}
