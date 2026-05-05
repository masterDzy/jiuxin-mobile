'use client';

import { JmLeafLogo } from '../../../components/jmaui/components/visual/JmLeafLogo';
import JmBrandBadge from '../../../components/jmaui/components/content/JmBrandBadge';
import JmNinePalace from '../../../components/jmaui/components/visual/JmNinePalace';
import { JmLunarDate } from '../../../components/jmaui/components/functional/JmLunarDate';

// 九宫格数据
const palaceCells = [
  { symbol: '庚', main: '格局透视', sub: '时机推演', color: '#525252' },
  { symbol: '乙', main: '局势研判', sub: '策略定制', color: '#2F748A' },
  { symbol: '壬', main: '空间诊断', sub: '能量优化', color: '#525252' },
  { symbol: '癸', main: '决策前瞻', sub: '前瞻指引', color: '#525252' },
  null, // 空宫
  { symbols: ['丁', '己'], main: '风险预警', sub: '避坑指南', color: '#da2e75' },
  { symbols: ['戊', '丙'], main: '人脉经营', sub: '资源整合', color: '#da2e75' },
  { symbol: '辛', main: '突破方向', sub: '执行路径', color: '#525252' },
  null, // 空宫
];

export default function Info1Page() {
  return (
    <div style={{
      background: '#fafafa',
      height: '100dvh',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: 'env(safe-area-inset-top) 16px env(safe-area-inset-bottom)',
      boxSizing: 'border-box',
      justifyContent: 'flex-start',
    }}>
      <div style={{
        marginTop: '50px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <JmLeafLogo width={88} />

        <div style={{ marginTop: '35px' }}>
          <JmBrandBadge />
        </div>

        <div style={{ marginTop: '45px' }}>
          <JmNinePalace cells={palaceCells} />
        </div>
      </div>

      {/* 万年历 - 右下角 */}
      <div style={{
        position: 'fixed',
        right: '16px',
        bottom: 'calc(16px + env(safe-area-inset-bottom))',
      }}>
        <JmLunarDate dateColor='#525252' ganZhiColor='#999' yiColor='#D94E3D' />
      </div>
    </div>
  );
}
