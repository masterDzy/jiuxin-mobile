'use client';

import { colors } from '../tokens/colors';

export function ColorSwatch() {
  return (
    <div className="py-6 px-4">
      <h2 className="text-[24px] font-semibold text-[#171717] mb-6">颜色系统</h2>

      <div className="mb-6">
        <h3 className="text-[16px] text-[#737373] mb-3">品牌主色</h3>
        <div className="flex gap-4">
          {Object.entries(colors.brand).map(([name, value]) => (
            <div key={name} className="text-center">
              <div className="w-[80px] h-[80px] rounded-2xl" style={{ backgroundColor: value }} />
              <span className="text-[14px] mt-2 block text-[#171717]">{name}</span>
              <span className="text-[12px] text-[#737373]">{value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-[16px] text-[#737373] mb-3">扩展品牌色</h3>
        <div className="flex gap-3 flex-wrap">
          {Object.entries(colors.brandExt).map(([name, value]) => (
            <div key={name} className="text-center">
              <div className="w-[56px] h-[56px] rounded-xl" style={{ backgroundColor: value }} />
              <span className="text-[12px] mt-1 block text-[#525252]">{name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-[16px] text-[#737373] mb-3">灰度</h3>
        <div className="flex gap-1">
          {Object.entries(colors.gray).map(([name, value]) => (
            <div key={name} className="text-center">
              <div className="w-[28px] h-[28px] rounded" style={{ backgroundColor: value }} />
              <span className="text-[10px] text-[#737373]">{name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-[16px] text-[#737373] mb-3">线条色</h3>
        <div className="space-y-3">
          {Object.entries(colors.line).map(([name, value]) => (
            <div key={name} className="flex items-center gap-4">
              <span className="text-[14px] w-16 text-[#525252]">{name}</span>
              <div className="h-[1px] flex-1" style={{ backgroundColor: value }} />
              <span className="text-[12px] text-[#737373]">{value}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[16px] text-[#737373] mb-3">功能色</h3>
        <div className="flex gap-4">
          {Object.entries(colors.functional).map(([name, value]) => (
            <div key={name} className="text-center">
              <div className="w-[64px] h-[64px] rounded-xl" style={{ backgroundColor: value }} />
              <span className="text-[14px] mt-1 block text-[#525252]">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
