'use client';

export function SpacingDemo() {
  const values = [2, 4, 8, 12, 16, 20, 24, 32];

  return (
    <div className="py-6 px-4">
      <h2 className="text-[24px] font-semibold text-[#171717] mb-6">间距系统</h2>

      <div className="mb-6">
        <h3 className="text-[16px] text-[#737373] mb-4">App 典型间距</h3>
        <div className="space-y-4">
          {values.map((px) => (
            <div key={px} className="flex items-center gap-4">
              <span className="text-[14px] text-[#737373] w-16">{px}px</span>
              <div className="h-[32px] bg-[#D94E3D] rounded" style={{ width: `${px * 2}px`, minWidth: '4px' }} />
              <span className="text-[12px] text-[#A3A3A3]">gap-{px}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[16px] text-[#737373] mb-4">页面边距 16px</h3>
        <div className="bg-[#F5F5F5] p-4 rounded-xl">
          <div className="bg-white rounded-lg p-4 text-center text-[14px] text-[#737373] border border-[#E5E5E5]">
            内容区域（px-4 = 16px 边距）
          </div>
        </div>
      </div>
    </div>
  );
}
