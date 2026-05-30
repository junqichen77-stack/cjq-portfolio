/**
 * 🎨 主题配置
 * 一处修改，全局生效。在组件中通过 `import { theme } from '@/lib/theme.config'` 使用。
 */
export const theme = {
  brand: {
    fullName: 'CJQ',
    title: 'UI Designer',
    subtitle: 'Designer / Illustrator & Creative',
    logoInitial: 'C',
  },

  colors: {
    bg: {
      primary: '#EEEEEA',
      secondary: '#F9F9F9',
      dark: '#1C1D20',
    },
    text: {
      primary: '#1C1D20',
      secondary: '#888888',
      light: '#F9F9F9',
      muted: '#AAABA5',
    },
    accent: {
      primary: '#F41111',
    },
    border: {
      light: '#E5E5E0',
      medium: '#CCCCC8',
    },
  },

  typography: {
    fontSize: {
      h1: 'clamp(36px, 5vw, 65px)',
      h2: 'clamp(28px, 3.5vw, 45px)',
      body: 'clamp(15px, 1.4vw, 18px)',
    },
    lineHeight: {
      relaxed: 1.6,
    },
  },

  interaction: {
    navHeight: '80px',
  },
} as const;
