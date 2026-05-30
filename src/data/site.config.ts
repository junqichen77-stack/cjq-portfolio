/**
 * 🌐 站点配置
 * SEO、导航、社交链接等全局设置。
 */
export const siteConfig = {
  seo: {
    title: 'CJQ — UI Designer Portfolio',
    description: 'CJQ UI Designer and Creative Portfolio',
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],

  social: {
    xiaohongshu: 'https://www.xiaohongshu.com/',
    douyin: 'https://www.douyin.com/',
    email: 'cjq123@163.com',
  },

  footer: {
    copyright: 'ALL RIGHTS RESERVED 2024 © CJQ',
    emailCta: 'cjq123@163.com',
    location: 'Located in China',
  },
} as const;
