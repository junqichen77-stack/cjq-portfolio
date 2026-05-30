/**
 * 🎨 主题配置文件
 * 全局修改配色、字体、交互效果，一处改，全局生效
 *
 * 使用方式：在组件中 import { theme } from '@/lib/theme.config'
 */

export const theme = {
  // ===== 品牌信息 =====
  brand: {
    name: 'CJQ',
    fullName: 'CJQ',
    title: 'UI Designer',
    subtitle: 'Designer / Illustrator & Creative',
    logoInitial: 'C',
  },

  // ===== 配色方案 =====
  colors: {
    // 背景色
    bg: {
      primary: '#EEEEEA',       // 主背景 - 浅灰米色
      secondary: '#F9F9F9',     // 次背景 - 近白
      dark: '#1C1D20',          // 暗色背景 - 用于详情页头部等
      white: '#FFFFFF',
      black: '#000000',
    },

    // 文字色
    text: {
      primary: '#1C1D20',       // 主文字 - 深灰黑
      secondary: '#888888',     // 次要文字
      light: '#F9F9F9',         // 亮色文字（用于深色背景）
      muted: '#AAABA5',         // 弱化文字
    },

    // 强调色
    accent: {
      primary: '#F41111',       // 主强调色 - 红色（hover/当前页指示）
      hover: '#CC0000',         // hover 加深
    },

    // 边框/分隔线
    border: {
      light: '#E5E5E0',
      medium: '#CCCCC8',
    },
  },

  // ===== 字体系统 =====
  typography: {
    fontFamily: {
      sans: ['"Helvetica Neue"', 'Arial', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'].join(', '),
      display: ['"Helvetica Neue"', 'Arial', 'sans-serif'].join(', '),
    },
    // 字号映射 (参考原站 Anderson Grotesk 比例)
    fontSize: {
      hero: 'clamp(28px, 3.5vw, 42px)',      // Hero 标题
      h1: 'clamp(36px, 5vw, 65px)',           // 大标题
      h2: 'clamp(28px, 3.5vw, 45px)',         // 二级标题
      h3: 'clamp(22px, 2.5vw, 32px)',         // 三级标题
      body: 'clamp(15px, 1.4vw, 18px)',       // 正文
      small: 'clamp(12px, 1vw, 14px)',        // 小字
      label: 'clamp(11px, 0.9vw, 13px)',      // 标签
    },
    fontWeight: {
      light: 300,
      normal: 400,
      medium: 500,
      bold: 700,
      black: 900,
    },
    lineHeight: {
      tight: 1.1,
      normal: 1.4,
      relaxed: 1.6,
    },
  },

  // ===== 间距 =====
  spacing: {
    section: 'clamp(40px, 6vw, 80px)',        // 区块间距
    container: 'clamp(20px, 4vw, 60px)',       // 容器内边距
    element: 'clamp(12px, 2vw, 24px)',         // 元素间距
  },

  // ===== 动画 =====
  animation: {
    duration: {
      fast: '0.2s',
      normal: '0.4s',
      slow: '0.7s',
      loading: '1s',
    },
    easing: {
      smooth: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
      fade: 'cubic-bezier(0.445, 0.05, 0.55, 0.95)',
      bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    },
  },

  // ===== 交互 =====
  interaction: {
    hoverScale: 1.05,           // hover 放大比例
    hoverScaleImage: 1.03,     // 图片 hover 放大
    navHeight: '80px',          // 导航栏高度
  },

  // ===== 响应式断点 =====
  breakpoints: {
    mobile: 768,
    tablet: 1024,
    desktop: 1440,
  },
} as const;

// 导出 Tailwind 可用的颜色映射
export const tailwindColors = {
  'bg-primary': theme.colors.bg.primary,
  'bg-secondary': theme.colors.bg.secondary,
  'bg-dark': theme.colors.bg.dark,
  'text-primary': theme.colors.text.primary,
  'text-secondary': theme.colors.text.secondary,
  'text-light': theme.colors.text.light,
  'text-muted': theme.colors.text.muted,
  'accent': theme.colors.accent.primary,
  'accent-hover': theme.colors.accent.hover,
  'border-light': theme.colors.border.light,
  'border-medium': theme.colors.border.medium,
};
