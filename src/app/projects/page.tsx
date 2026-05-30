'use client';

import { getAllProjects } from '@/data/projects';
import Link from 'next/link';
import { theme } from '@/lib/theme.config';

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div
      className="min-h-screen pt-28 pb-20"
      style={{ backgroundColor: theme.colors.bg.primary }}
    >
      <div className="max-w-[1200px] mx-auto px-8">
        {/* 页面标题 — 参考图风格 */}
        <div className="mb-16 md:mb-20">
          <h1
            className="font-black leading-none mb-3"
            style={{ fontSize: theme.typography.fontSize.h1 }}
          >
            Uniqueness.
          </h1>
          <p
            className="text-xl md:text-2xl font-light"
            style={{
              color: theme.colors.text.muted,
            }}
          >
            Building A New Era of Design.
          </p>
        </div>

        {/* 2列网格布局 — 对标参考图的卡片式排列 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block"
            >
              {/* 图片区域 */}
              <div
                className="w-full aspect-[4/3] rounded-xl overflow-hidden mb-5 bg-bg-secondary transition-all duration-500 ease-out group-hover:shadow-lg"
                style={{
                  transform: 'scale(1)',
                  transition: 'transform 0.5s cubic-bezier(0.445,0.05,0.55,0.95), box-shadow 0.5s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1.03)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                }}
              >
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 标题 */}
              <h3
                className="font-bold mb-2 transition-colors duration-300 group-hover:text-accent"
                style={{
                  fontSize: 'clamp(18px, 2vw, 24px)',
                  color: theme.colors.text.primary,
                }}
              >
                {project.title}
              </h3>

              {/* 标签行 */}
              <div className="flex items-center gap-3 text-xs" style={{ color: theme.colors.text.muted }}>
                <span>{project.category}</span>
                <span>—</span>
                <span>{project.year}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* 无项目时 */}
        {projects.length === 0 && (
          <div className="text-center py-20 col-span-full">
            <p className="text-text-muted">Projects coming soon.</p>
          </div>
        )}
      </div>
    </div>
  );
}
