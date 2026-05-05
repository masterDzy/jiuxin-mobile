'use client';

import { shadows } from '../tokens/shadows';

export function ShadowDemo() {
  return (
    <div className="py-6 px-4">
      <h2 className="text-[24px] font-semibold text-[#171717] mb-6">阴影 & 圆角</h2>

      <div className="mb-6">
        <h3 className="text-[16px] text-[#737373] mb-4">阴影效果</h3>
        <div className="grid grid-cols-4 gap-4">
          {Object.entries(shadows).map(([name, value]) => (
            <div key={name} className="text-center">
              <div className="w-[64px] h-[64px] mx-auto bg-white rounded-2xl" style={{ boxShadow: value }} />
              <span className="text-[12px] mt-2 block text-[#525252]">{name}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[16px] text-[#737373] mb-4">圆角</h3>
        <div className="flex gap-4 flex-wrap">
          {[
            { name: 'sm', radius: '4px' },
            { name: 'md', radius: '8px' },
            { name: 'lg', radius: '12px' },
            { name: 'xl', radius: '16px' },
            { name: '2xl', radius: '20px' },
            { name: 'full', radius: '9999px' },
          ].map(({ name, radius }) => (
            <div key={name} className="text-center">
              <div className="w-[56px] h-[56px] bg-[#D94E3D]" style={{ borderRadius: radius }} />
              <span className="text-[12px] mt-1 block text-[#525252]">rounded-{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
