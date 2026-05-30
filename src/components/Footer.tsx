'use client';

import Link from 'next/link';
import { theme } from '@/lib/theme.config';
import { siteConfig } from '@/data/site.config';

export default function Footer() {
  return (
    <footer className="bg-bg-dark text-text-light">
      <div className="max-w-[1440px] mx-auto px-8 py-20 md:py-28">
        {/* CTA 区域 — 参考图风格 */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 mb-20">
          <div>
            <p className="text-text-muted text-sm mb-4">
              Did you love what you saw here and have a project?
            </p>
            {/* 标题 - "Let's Create" 红色高亮，参考图风格 */}
            <h2
              className="font-bold leading-tight"
              style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
            >
              Let&apos;s{' '}
              <span style={{ color: theme.colors.accent.primary }}>Create</span>
            </h2>
            <h2
              className="font-bold leading-tight mt-1"
              style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
            >
              New Stories Together
            </h2>
          </div>

          {/* 邮箱按钮 — 改为描边按钮，参考图风格 */}
          <a
            href={`mailto:${siteConfig.footer.emailCta}`}
            className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full border-2 border-white/30 text-white text-sm font-medium transition-all duration-300 hover:bg-white hover:text-bg-dark hover:border-white shrink-0"
          >
            {/* 小头像图标占位 */}
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center bg-accent text-white text-xs font-bold"
              style={{ backgroundColor: theme.colors.accent.primary }}
            >
              {theme.brand.logoInitial}
            </span>
            {siteConfig.footer.emailCta}
          </a>
        </div>

        {/* 分隔线 */}
        <div className="border-t border-white/10 mb-12" />

        {/* 底部信息区 */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* 版权 */}
          <p className="text-text-muted text-xs">
            ALL RIGHTS RESERVED 2024 © CJQ
          </p>

          {/* 社交图标 */}
          <div className="flex items-center gap-5">
            {/* 小红书 */}
            <a
              href={siteConfig.social.xiaohongshu}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent transition-all duration-300 hover:scale-110"
              aria-label="小红书"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <path d="M9 17c0-2 1-5 3-5s3 3 3 5" />
                <circle cx="12" cy="11" r="1.5" />
                <line x1="16" y1="8" x2="16" y2="8" strokeWidth="2.5" stroke="currentColor" strokeLinecap="round"/>
              </svg>
            </a>
            {/* 抖音 */}
            <a
              href={siteConfig.social.douyin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent transition-all duration-300 hover:scale-110"
              aria-label="抖音"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                <path d="M15 9V4a5 5 0 0 1 5 5" />
              </svg>
            </a>
            {/* Email */}
            <a
              href={`mailto:${siteConfig.social.email}`}
              className="text-text-muted hover:text-accent transition-all duration-300 hover:scale-110"
              aria-label="Email"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>
          </div>

          {/* 位置 + 社交标签 */}
          <div className="flex items-center gap-4">
            <p className="text-text-muted text-xs">{siteConfig.footer.location}</p>
            <div className="flex items-center gap-2 text-text-muted text-[11px] tracking-wider">
              <span>SOCIALS</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
