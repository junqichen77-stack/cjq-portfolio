# CJQ Portfolio — 维护指南

## 🎨 添加/修改作品

编辑 `src/data/projects.ts` 文件，在 `PROJECTS` 数组中添加或修改条目：

```ts
{
  slug: 'my-new-project',          // URL 路径: /projects/my-new-project
  title: 'My New Project',          // 项目名称
  subtitle: 'App Redesign',         // 副标题
  category: 'UI Design',           // 分类
  year: 2024,                      // 年份
  role: 'UI/UX Design',            // 你的角色
  coverImage: '/images/my-cover.jpg',     // 列表页封面图
  detailImages: [                          // 详情页展示图
    '/images/my-detail-1.jpg',
    '/images/my-detail-2.jpg',
  ],
  description: '项目描述文字...',           // 详情页描述
  processImages: [                         // 设计过程图（可选）
    '/images/my-process-1.jpg',
  ],
  featured: true,                          // 是否在首页显示
  tags: ['Figma', 'UI Design'],           // 技术标签
}
```

然后：
1. 把图片放到 `public/images/` 目录
2. 如果设置 `featured: true`，项目会出现在首页精选区
3. `npm run build` 重新构建即可

**无需写任何新代码！**

---

## 🎨 修改主题配色

编辑 `src/lib/theme.config.ts`：

```ts
colors: {
  bg: { primary: '#EEEEEA' },    // 背景色
  accent: { primary: '#F41111' }, // 强调色（红→蓝等）
  // ...
},
typography: {
  fontFamily: { sans: '...' },   // 字体
},
```

修改后全局生效，无需改组件代码。

---

## 📱 替换个人照片

1. 首页 Hero：`src/components/HeroSection.tsx` 中替换主视觉图
2. About 页：`src/app/about/page.tsx` 中替换个人照片
3. 社交链接：`src/data/site.config.ts` 中修改链接

---

## 🚀 部署

### GitHub Pages（预览用）
```bash
git push origin main
# 自动部署，访问 https://用户名.github.io/cjq-portfolio/
```

### 阿里云服务器
```bash
npm run build
# 将 out/ 目录上传到服务器 Web 根目录
```

详细部署文档见 `DEPLOY.md`。
