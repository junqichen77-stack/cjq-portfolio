'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { theme } from '@/lib/theme.config';
import { siteConfig } from '@/data/site.config';

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // 首页 Hero 图片叠加 → 白色文字
  // 其他页面（projects/about/contact/detail）→ 始终黑色文字
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // 首页 Hero 图片叠加 → 白色文字
  // 其他页面（projects/about/contact）→ 始终黑色文字
  let textColor: string;
  if (scrolled) {
    textColor = 'text-text-primary';
  } else if (isHomePage) {
    textColor = 'text-white';
  } else {
    textColor = 'text-text-primary';
  }

  const navBg = scrolled
    ? 'bg-bg-primary/95 backdrop-blur-sm'
    : 'bg-transparent';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 pointer-events-auto ${navBg}`}
      style={{ height: theme.interaction.navHeight }}
    >
      {/* 全宽布局，Logo 贴左，导航贴右，小内边距 */}
      <div className="w-full h-full flex items-center justify-between px-6 md:px-8 lg:px-10">
        {/* Logo — 仅红色圆形 + 首字母，参考图左上角 */}
        <Link href="/" className="flex items-center group">
          <div
            className="w-[34px] h-[34px] rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
            style={{ backgroundColor: theme.colors.accent.primary }}
          >
            <span className="text-white font-bold text-base">
              {theme.brand.logoInitial}
            </span>
          </div>
        </Link>

        {/* 桌面导航 — 悬浮/当前页：放大 + 下方红点，不变颜色 */}
        <nav className="hidden md:flex items-center gap-8">
          {siteConfig.nav.map((item) => {
            // 精确匹配或前缀匹配（detail page 属于 Projects）
            const isActive = pathname === item.href ||
              (item.href === '/projects' && pathname.startsWith('/projects/') && pathname !== '/projects');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative group text-[13px] font-medium tracking-wide transition-transform duration-200 ${textColor} hover:scale-110`}
              >
                {item.label}
                {/* 当前页红点 — 始终显示 */}
                {isActive && (
                  <span
                    className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: theme.colors.accent.primary }}
                  />
                )}
                {/* 悬浮红点（非当前页悬浮时显示） */}
                {!isActive && (
                  <span
                    className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ backgroundColor: theme.colors.accent.primary }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* 移动端汉堡菜单按钮 */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-[2px] transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-[5px]' : ''
            } ${scrolled ? 'bg-text-primary' : 'bg-white'}`}
          />
          <span
            className={`block w-5 h-[2px] transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            } ${scrolled ? 'bg-text-primary' : 'bg-white'}`}
          />
          <span
            className={`block w-5 h-[2px] transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-[5px]' : ''
            } ${scrolled ? 'bg-text-primary' : 'bg-white'}`}
          />
        </button>
      </div>

      {/* 移动端菜单 */}
      {menuOpen && (
        <div className="md:hidden bg-bg-primary/98 backdrop-blur-sm border-t border-border-light">
          <nav className="flex flex-col px-8 py-4 gap-4">
            {siteConfig.nav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive ? 'text-accent' : 'text-text-primary hover:text-accent'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
