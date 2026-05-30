'use client';

import { theme } from '@/lib/theme.config';

export default function HeroSection() {
  return (
    <section
      className="relative w-full h-screen overflow-hidden pointer-events-none"
      style={{ backgroundColor: theme.colors.bg.primary }}
    >
      {/* 全屏背景图 — 参考图：人物/作品大图铺满整个视口作为底层 */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/hero-main.avif"
          alt="Hero background"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* 品牌名文字 — 叠加在图片上，偏下位置，白色大字，对标参考图 "Leo Natsume®" */}
      <div
        className="absolute bottom-[8%] left-8 md:left-12 lg:left-16 z-10 animate-fade-in select-none pointer-events-none"
        style={{ animationDelay: '0.3s' }}
      >
        <h1
          className="font-black leading-[0.88] tracking-tight"
          style={{
            fontSize: 'clamp(60px, 12vw, 180px)',
            color: '#ffffff',
            textShadow: '0 2px 30px rgba(0,0,0,0.12), 0 1px 4px rgba(0,0,0,0.08)',
          }}
        >
          {theme.brand.fullName}
          <sup
            className="ml-1.5 align-super font-normal"
            style={{ fontSize: '0.16em', opacity: 0.65 }}
          >
            ®
          </sup>
        </h1>
      </div>

      {/* 滚动提示箭头 — 底部居中，微妙动画 */}
      <div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 animate-breathe"
        style={{ animation: 'breathe 3.5s linear infinite' }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6,9 12,15 18,9" />
        </svg>
      </div>
    </section>
  );
}
