'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { theme } from '@/lib/theme.config';
import type { Project } from '@/data/projects';

/**
 * 图片布局配置
 * 按 index 顺序定义每张图在页面中的布局角色：
 *   hero     — 顶部大竖图（圆角）
 *   double   — 双列并排（50/50）
 *   wide     — 单张横图全宽
 *   split    — 左图右文 50/50
 *   centered — 居中单图（较多留白）
 *   grid4    — 2x2 四宫格
 *   bottom   — 底部半圆大图
 *   fallback — 默认：单张全宽横图
 */
type LayoutRole = 'hero' | 'double' | 'wide' | 'split' | 'centered' | 'grid4' | 'bottom' | 'fallback';

const LAYOUT_MAP: LayoutRole[] = [
  'hero',      // idx 0: 顶部大竖图
  'double',    // idx 1-2: 双列并排（需要2张）
  'wide',      // idx 3: 单张横图
  'split',     // idx 4: 左图右文
  'centered',  // idx 5: 居中单图
  'wide',      // idx 6: 横图
  'grid4',     // idx 7-10: 四宫格（需要4张）
  'bottom',    // idx 11: 底部半圆图
];

function getLayoutRole(idx: number): LayoutRole {
  return LAYOUT_MAP[idx] || 'fallback';
}

/** 将 images 按 layout role 分组，返回结构化的渲染数据 */
function parseLayout(images: string[], description: string) {
  const result: Array<{
    role: LayoutRole;
    images: string[];
    startIdx: number;
  }> = [];

  // hero: 1张
  const heroImg = images[0];
  if (heroImg) result.push({ role: 'hero', images: [heroImg], startIdx: 0 });

  // double: 2张 (idx 1,2)
  const doubleImgs = images.slice(1, 3).filter(Boolean);
  if (doubleImgs.length === 2) result.push({ role: 'double', images: doubleImgs, startIdx: 1 });

  // wide: 1张 (idx 3)
  const wideImg = images[3];
  if (wideImg) result.push({ role: 'wide', images: [wideImg], startIdx: 3 });

  // split: 1张图 + 描述文字 (idx 4)
  const splitImg = images[4];
  if (splitImg) result.push({ role: 'split', images: [splitImg], startIdx: 4 });

  // centered: 1张 (idx 5)
  const centeredImg = images[5];
  if (centeredImg) result.push({ role: 'centered', images: [centeredImg], startIdx: 5 });

  // wide: 1张 (idx 6)
  const wide2Img = images[6];
  if (wide2Img) result.push({ role: 'wide', images: [wide2Img], startIdx: 6 });

  // grid4: 4张 (idx 7,8,9,10)
  const gridImgs = images.slice(7, 11).filter(Boolean);
  if (gridImgs.length >= 2) result.push({ role: 'grid4', images: gridImgs, startIdx: 7 });

  // bottom: 1张 (idx 11)
  const bottomImg = images[11];
  if (bottomImg) result.push({ role: 'bottom', images: [bottomImg], startIdx: 11 });

  // 剩余图片作为 fallback 全宽图
  const usedCount = result.reduce((sum, r) => sum + r.images.length, 0);
  const remaining = images.slice(usedCount);
  remaining.forEach((img, i) => {
    result.push({ role: 'fallback', images: [img], startIdx: usedCount + i });
  });

  return result;
}

export default function ProjectDetailClient({ project }: { project: Project }) {
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer1 = setTimeout(() => setLoading(false), 800);
    const timer2 = setTimeout(() => setShowContent(true), 1000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 z-[100] bg-bg-primary flex items-center justify-center animate-fade-in">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center animate-scale-in"
          style={{ backgroundColor: theme.colors.accent.primary }}
        >
          <span className="text-white font-bold text-xl">{theme.brand.logoInitial}</span>
        </div>
      </div>
    );
  }

  const images = project.detailImages || [];
  const processImages = project.processImages || [];
  const layout = parseLayout(images, project.description);

  const animClass = (delay: number) =>
    `${showContent ? 'animate-fade-in-up' : 'opacity-0'}`;

  const containerStyle: React.CSSProperties = {
    backgroundColor: theme.colors.bg.primary,
    color: theme.colors.text.primary,
  };

  const mutedColor = theme.colors.text.muted;
  const secondaryColor = theme.colors.text.secondary;
  const borderColor = theme.colors.border.light;

  return (
    <div className="min-h-screen" style={containerStyle}>
      {/* ============================================
          内容区：max-w-[1200px] 居中，统一 padding
          ============================================ */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* 顶部间距 */}
        <div className="pt-24 md:pt-28" />

        {/* ===== 1. Hero 视频/大图 ===== */}
        {layout.find((l) => l.role === 'hero') && (
          <div className={animClass(0)} style={{ animationDelay: '0.05s' }}>
            <div className="w-full rounded-xl md:rounded-2xl overflow-hidden mb-10 bg-black">
              {project.heroVideo ? (
                <video
                  ref={videoRef}
                  src={project.heroVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-auto object-cover cursor-pointer"
                  onClick={() => {
                    const v = videoRef.current;
                    if (!v) return;
                    v.paused ? v.play() : v.pause();
                  }}
                />
              ) : (
                <img
                  src={layout.find((l) => l.role === 'hero')!.images[0]}
                  alt=""
                  className="w-full h-auto object-cover"
                />
              )}
            </div>
          </div>
        )}

        {/* ===== 2. 标题 + 副标题 ===== */}
        <div className={animClass(0.1)} style={{ animationDelay: '0.15s' }}>
          <div className="text-center mb-12 md:mb-16">
            <h1
              className="font-black leading-[1.08] tracking-tight mb-3"
              style={{ fontSize: 'clamp(28px, 4.5vw, 52px)' }}
            >
              {project.title}
            </h1>
            <p
              className="font-light"
              style={{
                fontSize: 'clamp(16px, 2vw, 28px)',
                color: mutedColor,
                lineHeight: 1.3,
              }}
            >
              {project.subtitle}
            </p>
          </div>
        </div>

        {/* ===== 3. 双列并排图 (50/50) ===== */}
        {layout.find((l) => l.role === 'double') && (
          <div className={animClass(0.2)} style={{ animationDelay: '0.2s' }}>
            <div className="grid grid-cols-2 gap-4 md:gap-5 mb-8 md:mb-10">
              {layout.find((l) => l.role === 'double')!.images.map((img, i) => (
                <div key={i} className="rounded-lg md:rounded-xl overflow-hidden aspect-[3/4]">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== 4. 单张横图 ===== */}
        {layout.filter((l) => l.role === 'wide').map((section, si) => (
          <div key={`wide-${si}`} className={animClass(0.25 + si * 0.1)} style={{ animationDelay: `${0.25 + si * 0.1}s` }}>
            <div className="w-full rounded-lg md:rounded-xl overflow-hidden mb-8 md:mb-10 aspect-[16/9]">
              <img src={section.images[0]} alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        ))}

        {/* ===== 5. 左图右文 (50/50) ===== */}
        {layout.find((l) => l.role === 'split') && (
          <div className={animClass(0.35)} style={{ animationDelay: '0.35s' }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 mb-10 md:mb-14 rounded-lg md:rounded-xl overflow-hidden">
              {/* 左侧图片 */}
              <div className="aspect-[4/5] md:aspect-auto md:h-full min-h-[300px]">
                <img
                  src={layout.find((l) => l.role === 'split')!.images[0]}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              {/* 右侧文字 */}
              <div
                className="flex items-center p-8 md:p-12 lg:p-16 min-h-[300px]"
                style={{ backgroundColor: '#1a1a1a' }}
              >
                <p
                  className="text-white/80 text-sm md:text-base leading-relaxed"
                  style={{ lineHeight: 1.75 }}
                >
                  {project.description}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ===== 6. 居中单图（较多留白） ===== */}
        {layout.find((l) => l.role === 'centered') && (
          <div className={animClass(0.4)} style={{ animationDelay: '0.4s' }}>
            <div className="max-w-[800px] mx-auto mb-10 md:mb-14">
              <div className="w-full rounded-lg md:rounded-xl overflow-hidden">
                <img
                  src={layout.find((l) => l.role === 'centered')!.images[0]}
                  alt=""
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        )}

        {/* ===== 7. 描述文字（居中，窄宽） ===== */}
        <div className={animClass(0.45)} style={{ animationDelay: '0.45s' }}>
          <div className="max-w-[720px] mx-auto py-10 md:py-14">
            <p
              className="text-center text-sm md:text-base leading-relaxed"
              style={{ color: secondaryColor, lineHeight: 1.8 }}
            >
              {project.description}
            </p>
          </div>
        </div>

        {/* ===== 8. 四宫格图 (2x2 grid) ===== */}
        {layout.find((l) => l.role === 'grid4') && (
          <div className={animClass(0.5)} style={{ animationDelay: '0.5s' }}>
            <div className="grid grid-cols-2 gap-3 md:gap-4 mb-10 md:mb-14">
              {layout.find((l) => l.role === 'grid4')!.images.slice(0, 4).map((img, i) => (
                <div key={i} className="rounded-lg overflow-hidden aspect-square">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== 剩余 fallback 全宽图 ===== */}
        {layout.filter((l) => l.role === 'fallback').map((section, si) => (
          <div key={`fb-${si}`} className={animClass(0.6 + si * 0.1)} style={{ animationDelay: `${0.6 + si * 0.1}s` }}>
            <div className="w-full rounded-lg md:rounded-xl overflow-hidden mb-8 md:mb-10">
              <img src={section.images[0]} alt="" className="w-full h-auto object-cover" />
            </div>
          </div>
        ))}

        {/* ===== 9. Previous Project 过程图 ===== */}
        {processImages.length > 0 && (
          <>
            <div className={animClass(0.65)} style={{ animationDelay: '0.65s' }}>
              <h3
                className="text-xs tracking-[0.2em] uppercase font-medium mb-6 md:mb-8 text-center"
                style={{ color: mutedColor }}
              >
                Previous Project
              </h3>
            </div>
            <div className={animClass(0.7)} style={{ animationDelay: '0.7s' }}>
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {processImages.map((img, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg overflow-hidden"
                    style={{
                      aspectRatio: idx % 3 === 0 ? '4/3' : idx % 3 === 1 ? '3/4' : '1/1',
                    }}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ===== 10. 底部半圆大图（页面收尾） ===== */}
        {layout.find((l) => l.role === 'bottom') && (
          <div className={animClass(0.75)} style={{ animationDelay: '0.75s' }}>
            <div className="w-full mt-12 md:mt-16 mb-6">
              <div
                className="w-full overflow-hidden rounded-t-full"
                style={{ maxHeight: '500px' }}
              >
                <img
                  src={layout.find((l) => l.role === 'bottom')!.images[0]}
                  alt=""
                  className="w-full h-auto object-cover"
                  style={{ minHeight: '400px' }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ===== 11. 底部信息栏 ===== */}
      <div
        className={`border-t py-8 md:py-10 ${showContent ? 'animate-fade-in' : 'opacity-0'}`}
        style={{ borderColor, animationDelay: '0.8s' }}
      >
        <div
          className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-8 text-xs"
          style={{ color: mutedColor }}
        >
          <div className="flex items-center gap-3">
            <span className="font-medium tracking-wider">CLIENT</span>
            <span style={{ color: secondaryColor }}>{project.category}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-medium tracking-wider">YEAR</span>
            <span style={{ color: secondaryColor }}>{project.year}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-medium tracking-wider">ROLE</span>
            <span style={{ color: secondaryColor }}>{project.role}</span>
          </div>
        </div>
      </div>

      {/* ===== 12. 底部 Logo + 导航 ===== */}
      <div
        className={`pb-20 md:pb-24 pt-10 md:pt-14 ${showContent ? 'animate-fade-in' : 'opacity-0'}`}
        style={{ animationDelay: '0.9s' }}
      >
        <div className="flex flex-col items-center">
          <Link href="/" className="group mb-6 md:mb-8">
            <div
              className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundColor: theme.colors.accent.primary }}
            >
              <span className="text-white font-bold text-lg md:text-xl">{theme.brand.logoInitial}</span>
            </div>
          </Link>
          <nav className="flex items-center gap-6 md:gap-8">
            {['Home', 'Projects', 'About', 'Contact'].map((label) => (
              <Link
                key={label}
                href={label === 'Home' ? '/' : `/${label.toLowerCase()}`}
                className="text-xs tracking-wide transition-colors hover:text-accent"
                style={{ color: mutedColor }}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
