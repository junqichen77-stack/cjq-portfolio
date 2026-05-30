'use client';

import { theme } from '@/lib/theme.config';
import { getFeaturedProjects } from '@/data/projects';
import ProjectRow from './ProjectRow';
import Link from 'next/link';

export default function FeaturedWork() {
  const featuredProjects = getFeaturedProjects();

  return (
    <section
      className="max-w-[1200px] mx-auto px-8 md:px-12 pt-20 md:pt-28 pb-20 md:pb-32"
      style={{ backgroundColor: theme.colors.bg.primary }}
    >
      {/* 介绍文案 — 对标参考图：超大字号 + "emotional design" 弱化色 */}
      <div className="mb-20 md:mb-28">
        {/* 小标签 "SELECTED WORKS — 2026" */}
        <p
          className="text-[11px] tracking-[0.25em] uppercase mb-6 font-medium"
          style={{ color: theme.colors.text.muted }}
        >
          Selected Works — {new Date().getFullYear()}
        </p>

        {/* 主标题 — 超大字号，对标参考图 "Crafting the future..." */}
        <h2
          className="font-bold leading-[1.15] tracking-tight max-w-4xl"
          style={{
            fontSize: 'clamp(32px, 5.5vw, 64px)',
            color: theme.colors.text.primary,
          }}
        >
          Crafting the future of digital experiences through{' '}
          <span
            className="font-normal"
            style={{
              color: theme.colors.text.muted,
              fontWeight: 400,
            }}
          >
            emotional design and creative thinking.
          </span>
        </h2>
      </div>

      {/* 精选作品列表 */}
      <div>
        {featuredProjects.map((project, index) => (
          <ProjectRow
            key={project.slug}
            project={project}
            index={index}
            isFirst={index === 0}
          />
        ))}

        {/* 底部 "MORE PROJECTS" 按钮 — 描边圆角按钮 */}
        <div
          className="border-t pt-16 mt-8 flex justify-center"
          style={{ borderColor: theme.colors.border.light }}
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full border-2 transition-all duration-300 hover:bg-text-primary hover:border-text-primary hover:text-white"
            style={{
              borderColor: theme.colors.border.medium,
              color: theme.colors.text.primary,
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '0.06em',
            }}
          >
            <span>
              {featuredProjects.length} MORE PROJECTS →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
