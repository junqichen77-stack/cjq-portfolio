import { notFound } from 'next/navigation';
import { getProjectBySlug, PROJECTS } from '@/data/projects';
import ProjectDetailClient from '@/components/ProjectDetailClient';

// 静态生成所有项目页面
export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient project={project} />;
}
