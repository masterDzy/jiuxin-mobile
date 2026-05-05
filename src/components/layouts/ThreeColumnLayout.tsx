'use client';

import { useState } from 'react';
import { ModuleRegion, NavItem } from '../types';
import Footer from '../modules/Footer';

interface ThreeColumnLayoutProps {
  logoUrl?: string;
  logoText?: string;
  pageTitle?: string;
  showSearch?: boolean;
  showAvatar?: boolean;
  navItems?: NavItem[];
  footerLinks?: { label: string; url: string }[];
  headerContent?: React.ReactNode;
  children?: React.ReactNode;
}

export default function ThreeColumnLayout({
  logoUrl,
  logoText = '九信',
  pageTitle,
  showSearch = false,
  showAvatar = false,
  navItems,
  footerLinks,
  headerContent,
  children,
}: ThreeColumnLayoutProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-stone-100 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              {logoUrl ? (
                <img src={logoUrl} alt={logoText} className="h-8 w-auto" />
              ) : (
                <span className="text-2xl font-bold text-stone-800">{logoText}</span>
              )}
              {pageTitle && (
                <span className="text-lg text-stone-600 ml-2">/ {pageTitle}</span>
              )}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-4">
              {showSearch && (
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜索..."
                    className="w-32 px-3 py-1.5 text-sm rounded-full border border-stone-300 focus:outline-none focus:border-amber-500 bg-white/50"
                  />
                </div>
              )}
              {showAvatar && (
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-sm">
                  👤
                </div>
              )}
            </div>
          </div>

          {/* 自定义 Header 内容 */}
          {headerContent}
        </div>
      </header>

      {/* Navigation */}
      {navItems && navItems.length > 0 && (
        <nav className="bg-white border-b border-stone-200">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex items-center gap-6 py-2 overflow-x-auto">
              {navItems.map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  className="text-sm text-stone-600 hover:text-amber-600 transition-colors whitespace-nowrap"
                >
                  {item.icon && <span className="mr-1">{item.icon}</span>}
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6 pb-24">
        {children}
      </main>

      {/* Footer */}
      <Footer
        links={footerLinks}
        copyright="© 2024 九信阁 · 人生需策划，命运在手中"
      />
    </div>
  );
}
