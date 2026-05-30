'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { theme } from '@/lib/theme.config';
import type { Project } from '@/data/projects';

interface ProjectRowProps {
  project: Project;
  index: number;
  isFirst?: boolean;
}

export default function ProjectRow({ project, index, isFirst }: ProjectRowProps) {
  // 图片是否放大（整行任意位置悬停都触发）
  const [hovered, setHovered] = useState(false);
  // 标题是否变红（仅悬停标题时）
  const [titleHovered, setTitleHovered] = useState(false);
  // 中间文字是否变红（仅悬停中间区域时）
  const [middleHovered, setMiddleHovered] = useState(false);

  // 图片容器 ref 用于计算鼠标相对位置
  const imageContainerRef = useRef<HTMLDivElement>(null);
  // 视频 ref，用于 hover 进入时从头播放
  const videoRef = useRef<HTMLVideoElement>(null);
  // tilt 偏移量 (rotateX, rotateY) —— 像不倒翁一样微微摆动
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // hover 进入时，视频从头播放
  useEffect(() => {
    if (hovered && project.heroVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [hovered, project.heroVideo]);

  // 最大倾斜角度（度），模拟不倒翁随引力摆动
  const MAX_TILT = 8;

  const handleImageMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = imageContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // 鼠标在容器内的相对位置 (-1 ~ 1)
    const relX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const relY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    // rotateX 由垂直位移驱动，rotateY 由水平位移驱动
    setTilt({ x: -relY * MAX_TILT, y: relX * MAX_TILT });
  }, []);

  const handleImageMouseLeave = useCallback(() => {
    // 鼠标离开图片时回到原位
    setTilt({ x: 0, y: 0 });
  }, []);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="block group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* 分隔线 */}
      <div
        className="border-t transition-colors duration-300"
        style={{ borderColor: theme.colors.border.light }}
      />

      {/* 作品行 - 三栏布局，overflow-visible 让图片可以溢出 */}
      <div className="flex items-stretch py-10 md:py-14 gap-6 md:gap-12 relative overflow-visible">
        {/* 左栏 - 项目名大标题（独立悬停状态） */}
        <div
          className="flex-[1.05] flex items-center z-20 relative"
          onMouseEnter={() => setTitleHovered(true)}
          onMouseLeave={() => setTitleHovered(false)}
        >
          <h3
            className="font-bold leading-none transition-all duration-400 cursor-pointer"
            style={{
              fontSize: theme.typography.fontSize.h2,
              color: titleHovered ? theme.colors.accent.primary : theme.colors.text.primary,
              transform: titleHovered ? 'translateX(4px)' : 'translateX(0)',
            }}
          >
            {project.title}
          </h3>
        </div>

        {/* 中栏 - 标签信息（独立悬停状态，所有字都变红） */}
        <div
          className="flex-[1.89] flex flex-col justify-center gap-2 z-10 relative"
          onMouseEnter={() => setMiddleHovered(true)}
          onMouseLeave={() => setMiddleHovered(false)}
        >
          {isFirst && (
            <span
              className="text-xs tracking-wider uppercase mb-2 transition-colors duration-300"
              style={{ color: middleHovered ? theme.colors.accent.primary : theme.colors.text.muted }}
            >
              FEATURED WORK
            </span>
          )}
          <span
            className="text-sm transition-colors duration-300"
            style={{
              color: middleHovered ? theme.colors.accent.primary : theme.colors.text.secondary,
            }}
          >
            {project.subtitle}
          </span>
          <span
            className="text-xs transition-colors duration-300"
            style={{
              color: middleHovered ? theme.colors.accent.primary : theme.colors.text.muted,
            }}
          >
            {project.category} — {project.year}
          </span>
        </div>

        {/* 右栏 - 封面图（悬停放大 + 圆角变直角 + 不倒翁 tilt 效果，溢出行边界，整体左移补偿） */}
        <div
          className="flex-[1.06] flex items-center overflow-visible"
          ref={imageContainerRef}
          onMouseMove={handleImageMouseMove}
          onMouseLeave={handleImageMouseLeave}
          style={{
            marginLeft: '-6%',
            marginRight: '6%',
            perspective: '600px',
          }}
        >
          <div
            className={`w-full aspect-[16/10] bg-bg-secondary transition-all duration-500 ease-out overflow-hidden ${
              hovered ? 'rounded-none' : 'rounded-lg'
            }`}
            style={{
              transform: hovered
                ? `scale(1.25) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
                : 'scale(1) rotateX(0deg) rotateY(0deg)',
              zIndex: hovered ? 30 : 1,
              position: hovered ? 'relative' : 'static',
              // 让 3D 变换看起来更自然
              transformStyle: 'preserve-3d',
              transition: hovered
                ? 'transform 0.15s ease-out'
                : 'transform 0.5s ease-out, border-radius 0.5s ease-out',
            }}
          >
            {/* 未悬浮 → 静态封面图；悬浮且有 heroVideo → 播放视频 */}
            {hovered && project.heroVideo ? (
              <video
                ref={videoRef}
                src={project.heroVideo}
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                style={{
                  // 3D 旋转时消除锯齿/巨齿现象
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'translateZ(0)',
                  willChange: 'transform',
                }}
              />
            ) : (
              <img
                src={project.coverImage}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
