'use client';

export function TouchDemo() {
  return (
    <div className="py-6 px-4">
      <h2 className="text-[24px] font-semibold text-[#171717] mb-6">触摸区域</h2>

      <div className="mb-6">
        <h3 className="text-[16px] text-[#737373] mb-4">最小触摸区域 44px</h3>
        <div className="space-y-3">
          <button className="w-full h-[44px] bg-[#D94E3D] text-white rounded-xl text-[18px] font-medium">
            按钮 44px - 最小
          </button>
          <button className="w-full h-[48px] bg-[#D94E3D] text-white rounded-xl text-[18px] font-medium">
            按钮 48px - 推荐
          </button>
          <button className="w-full h-[56px] bg-[#D94E3D] text-white rounded-xl text-[18px] font-medium">
            按钮 56px - 宽松
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-[16px] text-[#737373] mb-4">对比（不同尺寸按钮）</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-[#F5F5F5] rounded-xl">
            <span className="text-[14px] text-[#525252]">44px</span>
            <button className="h-[44px] px-6 bg-[#D94E3D] text-white rounded-xl text-[16px]">确定</button>
          </div>
          <div className="flex items-center justify-between p-3 bg-[#F5F5F5] rounded-xl">
            <span className="text-[14px] text-[#525252]">56px</span>
            <button className="h-[56px] px-6 bg-[#D94E3D] text-white rounded-xl text-[16px]">确定</button>
          </div>
        </div>
      </div>
    </div>
  );
}
