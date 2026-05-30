/**
 * 📁 作品数据配置
 *
 * 维护方式：
 * 1. 添加/修改作品：只需编辑下方 PROJECTS 数组
 * 2. 添加/修改图片：放到 public/images/ 目录，在此处引用路径
 * 3. slug 会作为 URL 路径，例如 slug: "my-project" -> /projects/my-project
 *
 * 图片命名规范：
 * - hero-main.avif    → 首页主视觉大图
 * - cover-NN.avif     → 第 NN 个作品的封面图（列表/卡片用）
 * - cover-animated.avif → 动态封面图（.avif 支持动图）
 * - detail-NN.avif    → 第 NN 个作品的详情特写图
 *
 * 类型说明：
 * - title: 项目名称（大标题）
 * - subtitle: 副标题/描述标签
 * - category: 分类标签（如 "UI Design", "App Design"）
 * - year: 年份
 * - role: 你的角色/负责内容
 * - coverImage: 列表页封面图
 * - detailImages: 详情页展示图（数组，支持多张）
 * - description: 详情页文字描述
 * - processImages: 设计过程图（可选）
 * - featured: 是否在首页「精选作品」区显示
 * - tags: 技术/工具标签
 */

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: number;
  role: string;
  coverImage: string;
  heroVideo?: string; // 详情页顶部 Hero 视频路径（可选，优先级高于 hero 图片）
  detailImages: string[];
  description: string;
  processImages?: string[];
  featured: boolean;
  tags: string[];
}

export const PROJECTS: Project[] = [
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
  {
    slug: 'project-one',
    title: 'Project One',
    subtitle: 'Mobile App UI Design',
    category: 'UI Design',
    year: 2024,
    role: 'UI Design, Interaction Design',
    coverImage: '/images/cover-animated.avif',
    detailImages: [
      '/images/detail-01.avif',
    ],
    description:
      'A comprehensive mobile application design focusing on user experience and visual aesthetics. The project involved extensive user research, wireframing, and iterative prototyping to deliver a seamless experience.',
    processImages: [
      '/images/detail-04.avif',
    ],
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
    detailImages: [
      '/images/detail-01.avif',
    ],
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
    coverImage: '/images/detail-04.avif',
    detailImages: [
      '/images/detail-04.avif',
      '/images/detail-01.avif',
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
    detailImages: [
      '/images/detail-01.avif',
    ],
    description:
      'Designed a modern e-commerce mobile application with an emphasis on product discovery and seamless checkout experience. Incorporated micro-interactions to enhance user delight.',
    featured: false,
    tags: ['Figma', 'Prototyping', 'E-commerce'],
  },
  {
    slug: 'project-5',
    title: 'Project Five',
    subtitle: 'Social Media Platform',
    category: 'Product Design',
    year: 2023,
    role: 'Product Design, UI/UX',
    coverImage: '/images/detail-01.avif',
    detailImages: [
      '/images/detail-04.avif',
    ],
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
    coverImage: '/images/detail-04.avif',
    detailImages: [
      '/images/detail-04.avif',
    ],
    description:
      'Built a comprehensive design system library with reusable components, patterns, and guidelines. Enabled consistent design across multiple product teams.',
    featured: false,
    tags: ['Design System', 'Figma', 'Documentation'],
  },
];

/** 获取精选（featured）项目，用于首页展示 */
export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((p) => p.featured);
}

/** 获取所有项目 */
export function getAllProjects(): Project[] {
  return PROJECTS;
}

/** 根据 slug 获取单个项目 */
export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
