'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { theme } from '@/lib/theme.config';
import { siteConfig } from '@/data/site.config';
import type { Project } from '@/data/projects';

/** 详情页布局：按图片索引分配不同展示形式 */
const LAYOUT = [
  'hero',      // 0: 顶部 Hero 大图/视频
  'double',    // 1-2: 双列并排
  'wide',      // 3: 单张横图
  'split',     // 4: 左图右文
  'centered',  // 5: 居中留白图
  'wide',      // 6: 横图
  'grid4',     // 7-10: 四宫格
  'bottom',    // 11: 底部半圆收尾
] as const;

/** 按索引获取布局角色 */
function roleAt(idx: number): string {
  return LAYOUT[idx] || 'fallback';
}

export default function ProjectDetailClient({ project }: { project: Project }) {
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setLoading(false), 800);
    const t2 = setTimeout(() => setShowContent(true), 1000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 z-[100] bg-bg-primary flex items-center justify-center animate-fade-in">
        <div className="w-14 h-14 rounded-full flex items-center justify-center animate-scale-in"
             style={{ backgroundColor: theme.colors.accent.primary }}>
          <span className="text-white font-bold text-xl">{theme.brand.logoInitial}</span>
        </div>
      </div>
    );
  }

  const imgs = project.detailImages;
  const processImgs = project.processImages || [];
  const hasHero = !!imgs[0];
  const heroIsVideo = !!project.heroVideo;

  const anim = (delay: number) =>
    `${showContent ? 'animate-fade-in-up' : 'opacity-0'}`;

  const muted = theme.colors.text.muted;
  const secondary = theme.colors.text.secondary;
  const borderClr = theme.colors.border.light;

  /* ───── 按角色获取图片 ───── */
  const byRole = (role: string) => {
    const indices: number[] = [];
    LAYOUT.forEach((r, i) => { if (r === role) indices.push(i); });
    return indices.map(i => imgs[i]).filter(Boolean);
  };
  const first = (role: string) => byRole(role)[0];

  return (
    <div className="min-h-screen" style={{ backgroundColor: theme.colors.bg.primary, color: theme.colors.text.primary }}>
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="pt-24 md:pt-28" />

        {/* ===== 1. Hero ===== */}
        {hasHero && (
          <div className={anim(0)} style={{ animationDelay: '0.05s' }}>
            <div className="w-full rounded-xl md:rounded-2xl overflow-hidden mb-10 bg-black">
              {heroIsVideo ? (
                <video ref={videoRef} src={project.heroVideo} autoPlay loop muted playsInline
                       className="w-full h-auto object-cover cursor-pointer"
                       onClick={() => { const v = videoRef.current; if (v) v.paused ? v.play() : v.pause(); }} />
              ) : (
                <img src={imgs[0]} alt="" className="w-full h-auto object-cover" />
              )}
            </div>
          </div>
        )}

        {/* ===== 2. 标题 ===== */}
        <div className={anim(0.1)} style={{ animationDelay: '0.15s' }}>
          <div className="text-center mb-12 md:mb-16">
            <h1 className="font-black leading-[1.08] tracking-tight mb-3" style={{ fontSize: 'clamp(28px, 4.5vw, 52px)' }}>
              {project.title}
            </h1>
            <p className="font-light" style={{ fontSize: 'clamp(16px, 2vw, 28px)', color: muted, lineHeight: 1.3 }}>
              {project.subtitle}
            </p>
          </div>
        </div>

        {/* ===== 3. 双列 ===== */}
        {byRole('double').length === 2 && (
          <div className={anim(0.2)} style={{ animationDelay: '0.2s' }}>
            <div className="grid grid-cols-2 gap-4 md:gap-5 mb-8 md:mb-10">
              {byRole('double').map((img, i) => (
                <div key={i} className="rounded-lg md:rounded-xl overflow-hidden aspect-[3/4]">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== 4. 横图 ===== */}
        {byRole('wide').map((img, i) => (
          <div key={`w-${i}`} className={anim(0.25 + i * 0.1)} style={{ animationDelay: `${0.25 + i * 0.1}s` }}>
            <div className="w-full rounded-lg md:rounded-xl overflow-hidden mb-8 md:mb-10 aspect-[16/9]">
              <img src={img} alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        ))}

        {/* ===== 5. 左图右文 ===== */}
        {first('split') && (
          <div className={anim(0.35)} style={{ animationDelay: '0.35s' }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 mb-10 md:mb-14 rounded-lg md:rounded-xl overflow-hidden">
              <div className="aspect-[4/5] md:aspect-auto md:h-full min-h-[300px]">
                <img src={first('split')} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center p-8 md:p-12 lg:p-16 min-h-[300px]" style={{ backgroundColor: '#1a1a1a' }}>
                <p className="text-white/80 text-sm md:text-base" style={{ lineHeight: 1.75 }}>
                  {project.description}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ===== 6. 居中图 ===== */}
        {first('centered') && (
          <div className={anim(0.4)} style={{ animationDelay: '0.4s' }}>
            <div className="max-w-[800px] mx-auto mb-10 md:mb-14">
              <div className="w-full rounded-lg md:rounded-xl overflow-hidden">
                <img src={first('centered')} alt="" className="w-full h-auto object-cover" />
              </div>
            </div>
          </div>
        )}

        {/* ===== 7. 描述 ===== */}
        <div className={anim(0.45)} style={{ animationDelay: '0.45s' }}>
          <div className="max-w-[720px] mx-auto py-10 md:py-14">
            <p className="text-center text-sm md:text-base" style={{ color: secondary, lineHeight: 1.8 }}>
              {project.description}
            </p>
          </div>
        </div>

        {/* ===== 8. 四宫格 ===== */}
        {byRole('grid4').length >= 2 && (
          <div className={anim(0.5)} style={{ animationDelay: '0.5s' }}>
            <div className="grid grid-cols-2 gap-3 md:gap-4 mb-10 md:mb-14">
              {byRole('grid4').slice(0, 4).map((img, i) => (
                <div key={i} className="rounded-lg overflow-hidden aspect-square">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== 剩余 fallback 图 ===== */}
        {imgs.filter((_, i) => roleAt(i) === 'fallback').map((img, i) => (
          <div key={`fb-${i}`} className={anim(0.6 + i * 0.1)} style={{ animationDelay: `${0.6 + i * 0.1}s` }}>
            <div className="w-full rounded-lg md:rounded-xl overflow-hidden mb-8 md:mb-10">
              <img src={img} alt="" className="w-full h-auto object-cover" />
            </div>
          </div>
        ))}

        {/* ===== 9. Previous Project ===== */}
        {processImgs.length > 0 && (
          <>
            <div className={anim(0.65)} style={{ animationDelay: '0.65s' }}>
              <h3 className="text-xs tracking-[0.2em] uppercase font-medium mb-6 md:mb-8 text-center" style={{ color: muted }}>
                Previous Project
              </h3>
            </div>
            <div className={anim(0.7)} style={{ animationDelay: '0.7s' }}>
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {processImgs.map((img, idx) => (
                  <div key={idx} className="rounded-lg overflow-hidden"
                       style={{ aspectRatio: idx % 3 === 0 ? '4/3' : idx % 3 === 1 ? '3/4' : '1/1' }}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ===== 10. 底部半圆 ===== */}
        {first('bottom') && (
          <div className={anim(0.75)} style={{ animationDelay: '0.75s' }}>
            <div className="w-full mt-12 md:mt-16 mb-6">
              <div className="w-full overflow-hidden rounded-t-full" style={{ maxHeight: '500px' }}>
                <img src={first('bottom')} alt="" className="w-full h-auto object-cover" style={{ minHeight: '400px' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ===== 11. 信息栏 ===== */}
      <div className={`border-t py-8 md:py-10 ${showContent ? 'animate-fade-in' : 'opacity-0'}`}
           style={{ borderColor: borderClr, animationDelay: '0.8s' }}>
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-8 text-xs" style={{ color: muted }}>
          <div className="flex items-center gap-3">
            <span className="font-medium tracking-wider">CLIENT</span>
            <span style={{ color: secondary }}>{project.category}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-medium tracking-wider">YEAR</span>
            <span style={{ color: secondary }}>{project.year}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-medium tracking-wider">ROLE</span>
            <span style={{ color: secondary }}>{project.role}</span>
          </div>
        </div>
      </div>

      {/* ===== 12. Logo + 导航 ===== */}
      <div className={`pb-20 md:pb-24 pt-10 md:pt-14 ${showContent ? 'animate-fade-in' : 'opacity-0'}`}
           style={{ animationDelay: '0.9s' }}>
        <div className="flex flex-col items-center">
          <Link href="/" className="group mb-6 md:mb-8">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                 style={{ backgroundColor: theme.colors.accent.primary }}>
              <span className="text-white font-bold text-lg md:text-xl">{theme.brand.logoInitial}</span>
            </div>
          </Link>
          <nav className="flex items-center gap-6 md:gap-8">
            {siteConfig.nav.map((item) => (
              <Link key={item.href} href={item.href}
                    className="text-xs tracking-wide transition-colors hover:text-accent" style={{ color: muted }}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
