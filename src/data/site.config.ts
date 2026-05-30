/**
 * 🌐 站点全局配置
 * 社交链接、SEO 等信息
 */

export const siteConfig = {
  // SEO
  seo: {
    title: 'CJQ — UI Designer Portfolio',
    description: 'CJQ UI Designer and Creative Portfolio',
  },

  // 社交链接
  social: {
    xiaohongshu: 'https://www.xiaohongshu.com/',
    douyin: 'https://www.douyin.com/',
    email: 'cjq123@163.com',
  },

  // 导航
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],

  // Footer
  footer: {
    copyright: 'ALL RIGHTS RESERVED 2024 © CJQ',
    cta: "Let's Create / New Stories Together",
    emailCta: 'cjq123@163.com',
    location: 'Located in China',
  },
} as const;
