/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // 支持 GitHub Pages 子路径部署 & 阿里云根路径部署
  // GitHub Pages: 设置 NEXT_PUBLIC_BASE_PATH=/你的仓库名
  // 阿里云: 留空或 /
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH || '',
};

module.exports = nextConfig;
