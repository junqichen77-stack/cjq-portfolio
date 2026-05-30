/**
 * 📁 作品数据配置
 *
 * ── 如何添加新作品 ──
 * 1. 将图片放入 public/images/ 目录
 * 2. 在下方 PROJECTS 数组中新增一个条目，填写各字段
 * 3. slug 决定 URL 路径，如 slug: "my-project" → /projects/my-project
 *
 * ── 字段说明 ──
 *   slug         URL 标识（英文，连字符分隔）
 *   title        项目名称
 *   subtitle     副标题
 *   category     分类标签
 *   year         年份
 *   role         你的角色
 *   coverImage   首页列表封面图（推荐 16:10 或 4:3）
 *   heroVideo    详情页 Hero 视频（可选，如不提供则用 detailImages[0]）
 *   detailImages 详情页展示图，按顺序对应布局：
 *                  0 → Hero大图  1-2 → 双列  3 → 横图  4 → 左图右文
 *                  5 → 居中图  6 → 横图  7-10 → 四宫格  11 → 底部半圆
 *   description  描述文字
 *   processImages 过程图（可选，展示在"Previous Project"区）
 *   featured     是否在首页显示
 *   tags         标签
 *
 * ── 静态资源目录结构 ──
 *   public/
 *   ├── images/
 *   │   ├── hero-main.avif          首页 Hero 大图
 *   │   ├── cover-01.avif           封面图 1
 *   │   ├── cover-animated.avif     动态封面图
 *   │   ├── wired-detail-01~12.avif Wired UK 详情图
 *   │   ├── wired-illustration-01.avif
 *   │   ├── wired-process-01/02.avif
 *   │   ├── wired-sketch.avif
 *   │   └── wired-wireframe-01.avif
 *   └── videos/
 *       └── file.mp4                Wired UK Hero 视频
 */

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: number;
  role: string;
  coverImage: string;
  heroVideo?: string;
  detailImages: string[];
  description: string;
  processImages?: string[];
  featured: boolean;
  tags: string[];
}

export const PROJECTS: Project[] = [
  /* ──────────── Wired UK（真实作品）──────────── */
  {
    slug: 'wired-uk',
    title: 'Wired UK',
    subtitle: 'Luxury Brands on Wechat',
    category: 'Editorial Illustration',
    year: 2024,
    role: 'Illustration, Visual Design',
    coverImage: '/images/wired-detail-01.avif',
    heroVideo: '/videos/file.mp4',
    detailImages: [
      '/images/wired-detail-01.avif',
      '/images/wired-detail-02.avif',
      '/images/wired-detail-03.avif',
      '/images/wired-detail-04.avif',
      '/images/wired-detail-05.avif',
      '/images/wired-detail-06.avif',
      '/images/wired-detail-07.avif',
      '/images/wired-detail-08.avif',
      '/images/wired-detail-09.avif',
      '/images/wired-detail-10.avif',
      '/images/wired-detail-11.avif',
      '/images/wired-detail-12.avif',
      '/images/wired-illustration-01.avif',
    ],
    description:
      'Wired contacted me to illustrate some editorial content. From luxury brands on the Wechat mini-game to social problems on Roblox. Each piece explores the intersection of technology, culture, and modern life through bold visual narratives.',
    processImages: [
      '/images/wired-process-01.avif',
      '/images/wired-process-02.avif',
      '/images/wired-sketch.avif',
      '/images/wired-wireframe-01.avif',
    ],
    featured: true,
    tags: ['Illustration', 'Editorial', 'Visual Art'],
  },

  /* ──────────── 占位项目（可替换为真实作品）──────────── */
  {
    slug: 'project-one',
    title: 'Project One',
    subtitle: 'Mobile App UI Design',
    category: 'UI Design',
    year: 2024,
    role: 'UI Design, Interaction Design',
    coverImage: '/images/cover-animated.avif',
    detailImages: ['/images/wired-detail-01.avif'],
    description:
      'A comprehensive mobile application design focusing on user experience and visual aesthetics. The project involved extensive user research, wireframing, and iterative prototyping to deliver a seamless experience.',
    processImages: ['/images/wired-detail-04.avif'],
    featured: true,
    tags: ['Figma', 'Prototyping', 'User Research'],
  },
  {
    slug: 'project-2',
    title: 'Project Two',
    subtitle: 'Brand Identity System',
    category: 'Brand Design',
    year: 2024,
    role: 'Brand Design, Visual Identity',
    coverImage: '/images/cover-01.avif',
    detailImages: ['/images/wired-detail-01.avif'],
    description:
      'Complete brand identity system design including logo, color palette, typography, and application guidelines. Created a cohesive visual language that resonates with the target audience.',
    featured: true,
    tags: ['Illustrator', 'Brand Strategy', 'Design System'],
  },
  {
    slug: 'project-3',
    title: 'Project Three',
    subtitle: 'Web Dashboard Redesign',
    category: 'Web Design',
    year: 2023,
    role: 'UI Design, UX Research',
    coverImage: '/images/wired-detail-04.avif',
    detailImages: [
      '/images/wired-detail-04.avif',
      '/images/wired-detail-01.avif',
    ],
    description:
      'Redesigned a complex data dashboard with a focus on information hierarchy and visual clarity. Improved user workflow efficiency through thoughtful layout and component design.',
    featured: true,
    tags: ['Figma', 'Data Visualization', 'Design System'],
  },
  {
    slug: 'project-4',
    title: 'Project Four',
    subtitle: 'E-commerce Mobile App',
    category: 'UI Design',
    year: 2023,
    role: 'UI Design, Prototyping',
    coverImage: '/images/cover-01.avif',
    detailImages: ['/images/wired-detail-01.avif'],
    description:
      'Designed a modern e-commerce mobile application with an emphasis on product discovery and seamless checkout experience. Incorporated micro-interactions to enhance user delight.',
    featured: true,
    tags: ['Figma', 'Prototyping', 'E-commerce'],
  },
  {
    slug: 'project-5',
    title: 'Project Five',
    subtitle: 'Social Media Platform',
    category: 'Product Design',
    year: 2023,
    role: 'Product Design, UI/UX',
    coverImage: '/images/wired-detail-01.avif',
    detailImages: ['/images/wired-detail-04.avif'],
    description:
      'End-to-end product design for a social media platform targeting creative professionals. Focused on community building features and content creation tools.',
    featured: false,
    tags: ['Product Design', 'User Research', 'Figma'],
  },
  {
    slug: 'project-6',
    title: 'Project Six',
    subtitle: 'Design System Library',
    category: 'Design System',
    year: 2024,
    role: 'Design System, Component Design',
    coverImage: '/images/wired-detail-04.avif',
    detailImages: ['/images/wired-detail-04.avif'],
    description:
      'Built a comprehensive design system library with reusable components, patterns, and guidelines. Enabled consistent design across multiple product teams.',
    featured: false,
    tags: ['Design System', 'Figma', 'Documentation'],
  },

    {
    slug: '1111111',
    title: '2222222',
    subtitle: '6666666',
    category: 'Editorial Illustration',
    year: 2024,
    role: 'Illustration, Visual Design',
    coverImage: '/images/wired-detail-01.avif',
    heroVideo: '/videos/file.mp4',
    detailImages: [
      '/images/wired-detail-01.avif',
      '/images/wired-detail-02.avif',
      '/images/wired-detail-03.avif',
      '/images/wired-detail-04.avif',
      '/images/wired-detail-05.avif',
      '/images/wired-detail-06.avif',
      '/images/wired-detail-07.avif',
      '/images/wired-detail-08.avif',
      '/images/wired-detail-09.avif',
      '/images/wired-detail-10.avif',
      '/images/wired-detail-11.avif',
      '/images/wired-detail-12.avif',
      '/images/wired-illustration-01.avif',
    ],
    description:
      'Wired contacted me to illustrate some editorial content. From luxury brands on the Wechat mini-game to social problems on Roblox. Each piece explores the intersection of technology, culture, and modern life through bold visual narratives.',
    processImages: [
      '/images/wired-process-01.avif',
      '/images/wired-process-02.avif',
      '/images/wired-sketch.avif',
      '/images/wired-wireframe-01.avif',
    ],
    featured: true,
    tags: ['Illustration', 'Editorial', 'Visual Art'],
  },
];

/** 首页精选项目 */
export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((p) => p.featured);
}

/** 全部项目 */
export function getAllProjects(): Project[] {
  return PROJECTS;
}

/** 按 slug 获取项目 */
export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
