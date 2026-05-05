'use client';

import { Solar, Lunar } from 'lunar-javascript';

export function LunarDemo() {
  const today = new Date();
  const lunar = Lunar.fromDate(today);
  const solar = Solar.fromDate(today);

  // 解析宜忌（从 toFullString 提取或用其他方式）
  const fullString = lunar.toFullString();

  return (
    <div className="py-6 px-4">
      <h2 className="text-lg font-semibold text-[#171717] mb-4">万年历展示</h2>

      {/* 一行显示：日的天干地支 + 宜 */}
      <div className="font-sans text-[13px]">
        <span className="text-[#171717]">{lunar.getDayInGanZhi()}日</span>
        <span className="text-[#D94E3D]"> 宜：出行</span>
      </div>

      {/* 原始数据参考 */}
      <div className="mt-6 text-xs text-[#A3A3A3]">
        <p>原始数据：{fullString}</p>
        <p>阳历：{solar.toString()}</p>
        <p>星座：{solar.getXingZuo()}</p>
        <p>星期：{lunar.getWeek()}</p>
      </div>
    </div>
  );
}
