'use client';

import { useState } from 'react';

interface FloatingServiceButtonProps {
  position?: 'bottom-right' | 'bottom-left';
}

export default function FloatingServiceButton({
  position = 'bottom-right',
}: FloatingServiceButtonProps) {
  const [showChat, setShowChat] = useState(false);
  const [message, setMessage] = useState('');

  const positionClasses = {
    'bottom-right': 'bottom-8 right-8',
    'bottom-left': 'bottom-8 left-8',
  };

  return (
    <>
      {/* 悬浮按钮 */}
      <button
        onClick={() => setShowChat(true)}
        className={`fixed ${positionClasses[position]} z-50 w-14 h-14 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-300`}
        style={{ boxShadow: '0 4px 20px rgba(245, 158, 11, 0.4)' }}
      >
        <span className="text-2xl">💬</span>
      </button>

      {/* 客服对话弹窗 */}
      {showChat && (
        <div className="fixed inset-0 z-50 flex items-end justify-end p-4">
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-sm max-h-[70vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom-4"
          >
            {/* 弹窗头部 */}
            <div className="flex items-center justify-between p-4 border-b border-stone-200 bg-gradient-to-r from-amber-500 to-amber-600 text-white">
              <div>
                <h3 className="font-medium">在线咨询</h3>
                <p className="text-xs text-white/80">导购导读</p>
              </div>
              <button
                onClick={() => setShowChat(false)}
                className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* 聊天内容区 */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-sm">🤖</div>
                <div className="bg-stone-100 rounded-2xl rounded-tl-sm p-3 max-w-[80%]">
                  <p className="text-sm text-stone-700">您好！我是九信导购助手，请问有什么可以帮您？</p>
                </div>
              </div>
            </div>

            {/* 输入区 */}
            <div className="p-4 border-t border-stone-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="输入您的问题..."
                  className="flex-1 px-4 py-2 rounded-full border border-stone-300 text-sm focus:outline-none focus:border-amber-500"
                />
                <button className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center hover:bg-amber-600 transition-colors">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
