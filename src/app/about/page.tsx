import { theme } from '@/lib/theme.config';
import { siteConfig } from '@/data/site.config';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-28 pb-20" style={{ backgroundColor: theme.colors.bg.primary }}>
      <div className="max-w-[1440px] mx-auto px-8">
        {/* 标题 */}
        <div className="mb-16">
          <h1
            className="font-black leading-none mb-4"
            style={{ fontSize: theme.typography.fontSize.h1 }}
          >
            About
          </h1>
          <p
            className="max-w-xl"
            style={{
              fontSize: theme.typography.fontSize.body,
              color: theme.colors.text.secondary,
            }}
          >
            Get to know me and my design philosophy.
          </p>
        </div>

        {/* 内容区 - 两栏 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* 左栏 - 头像 + 基本信息 */}
          <div>
            {/* 头像占位 */}
            <div
              className="w-full aspect-[4/5] rounded-2xl overflow-hidden mb-8 bg-bg-secondary flex items-center justify-center"
            >
              <div className="text-center">
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: theme.colors.accent.primary }}
                >
                  <span className="text-white font-bold text-4xl">
                    {theme.brand.logoInitial}
                  </span>
                </div>
                <p className="text-text-muted text-sm">个人照片</p>
                <p className="text-text-muted text-xs opacity-60 mt-1">
                  替换为你的照片
                </p>
              </div>
            </div>

            {/* 基本信息 */}
            <div className="space-y-4">
              <div>
                <span className="text-xs text-text-muted uppercase tracking-wider">Name</span>
                <p className="text-lg font-medium mt-1">{theme.brand.fullName}</p>
              </div>
              <div>
                <span className="text-xs text-text-muted uppercase tracking-wider">Role</span>
                <p className="text-lg font-medium mt-1">{theme.brand.title}</p>
              </div>
              <div>
                <span className="text-xs text-text-muted uppercase tracking-wider">Location</span>
                <p className="text-lg font-medium mt-1">{siteConfig.footer.location}</p>
              </div>
              <div>
                <span className="text-xs text-text-muted uppercase tracking-wider">Email</span>
                <p className="text-lg font-medium mt-1">
                  <a href={`mailto:${siteConfig.social.email}`} className="hover:text-accent transition-colors">
                    {siteConfig.social.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* 右栏 - 介绍文字 */}
          <div className="flex flex-col justify-center">
            <h2
              className="font-bold mb-6"
              style={{ fontSize: theme.typography.fontSize.h2 }}
            >
              {theme.brand.subtitle}
            </h2>

            <div
              className="space-y-5 leading-relaxed"
              style={{
                fontSize: theme.typography.fontSize.body,
                color: theme.colors.text.secondary,
                lineHeight: theme.typography.lineHeight.relaxed,
              }}
            >
              <p>
                Hi, I&apos;m {theme.brand.fullName}, a passionate UI designer dedicated to
                creating intuitive and visually compelling digital experiences.
                With a strong foundation in user-centered design principles,
                I transform complex problems into elegant, functional solutions.
              </p>
              <p>
                My design approach combines aesthetic sensibility with
                practical functionality. I believe great design is not just
                about how it looks, but how it works and how it makes people feel.
                Every pixel, every interaction matters.
              </p>
              <p>
                When I&apos;m not designing, you can find me exploring new design
                trends, contributing to the design community, or seeking
                inspiration from art, architecture, and everyday life.
              </p>
              <p>
                I&apos;m always open to new opportunities and collaborations.
                If you have a project in mind, feel free to reach out!
              </p>
            </div>

            {/* CTA */}
            <a
              href="/contact"
              className="inline-flex items-center gap-2 mt-8 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all duration-300 hover:scale-105"
              style={{ backgroundColor: theme.colors.accent.primary }}
            >
              Get in Touch
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12,5 19,12 12,19" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
