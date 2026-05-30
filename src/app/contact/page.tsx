'use client';

import { useState } from 'react';
import { theme } from '@/lib/theme.config';
import { siteConfig } from '@/data/site.config';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 这里暂时只是展示提交成功，后续可接入邮件服务
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-28 pb-20" style={{ backgroundColor: theme.colors.bg.primary }}>
      <div className="max-w-[1440px] mx-auto px-8">
        {/* 标题 */}
        <div className="mb-16">
          <h1
            className="font-black leading-none mb-4"
            style={{ fontSize: theme.typography.fontSize.h1 }}
          >
            Contact
          </h1>
          <p
            className="max-w-xl"
            style={{
              fontSize: theme.typography.fontSize.body,
              color: theme.colors.text.secondary,
            }}
          >
            Have a project in mind? Let&apos;s work together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* 左栏 - 联系表单 */}
          <div>
            {submitted ? (
              <div
                className="p-8 rounded-2xl text-center animate-scale-in"
                style={{ backgroundColor: theme.colors.bg.secondary }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: theme.colors.accent.primary }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <polyline points="20,6 9,17 4,12" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                <p className="text-text-secondary text-sm">
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="mt-6 text-sm text-accent hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-text-secondary">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-border-light bg-white text-text-primary text-sm focus:outline-none focus:border-accent transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-text-secondary">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-border-light bg-white text-text-primary text-sm focus:outline-none focus:border-accent transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-text-secondary">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-border-light bg-white text-text-primary text-sm focus:outline-none focus:border-accent transition-colors"
                    placeholder="Project inquiry"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-text-secondary">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-border-light bg-white text-text-primary text-sm focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium text-white transition-all duration-300 hover:scale-105"
                  style={{ backgroundColor: theme.colors.accent.primary }}
                >
                  Send Message
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12,5 19,12 12,19" />
                  </svg>
                </button>
              </form>
            )}
          </div>

          {/* 右栏 - 联系信息 */}
          <div className="flex flex-col justify-center">
            <h2
              className="font-bold mb-8"
              style={{ fontSize: theme.typography.fontSize.h2 }}
            >
              Get in Touch
            </h2>

            <div className="space-y-8">
              {/* Email */}
              <div>
                <span className="text-xs text-text-muted uppercase tracking-wider mb-2 block">
                  Email
                </span>
                <a
                  href={`mailto:${siteConfig.social.email}`}
                  className="text-lg font-medium hover:text-accent transition-colors"
                >
                  {siteConfig.social.email}
                </a>
              </div>

              {/* 社交平台 */}
              <div>
                <span className="text-xs text-text-muted uppercase tracking-wider mb-3 block">
                  Social
                </span>
                <div className="flex items-center gap-6">
                  <a
                    href={siteConfig.social.xiaohongshu}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-all duration-300 hover:scale-105"
                  >
                    <span className="w-10 h-10 rounded-full bg-bg-secondary flex items-center justify-center">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                      </svg>
                    </span>
                    小红书
                  </a>
                  <a
                    href={siteConfig.social.douyin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-all duration-300 hover:scale-105"
                  >
                    <span className="w-10 h-10 rounded-full bg-bg-secondary flex items-center justify-center">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                      </svg>
                    </span>
                    抖音
                  </a>
                </div>
              </div>

              {/* 位置 */}
              <div>
                <span className="text-xs text-text-muted uppercase tracking-wider mb-2 block">
                  Location
                </span>
                <p className="text-lg font-medium">{siteConfig.footer.location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
