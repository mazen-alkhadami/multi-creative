import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicProjectBySlug, getPublicProjects } from "@/lib/data/projects";
import { PortfolioDetailView } from "@/sections/PortfolioDetailView";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPublicProjectBySlug(slug);

  if (!item) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: `${item.title.ar} | ${item.title.en} — MULTI CREATIVES`,
    description: item.summary.ar,
    openGraph: {
      title: `${item.title.ar} — MULTI CREATIVES`,
      description: item.summary.ar,
      images: [item.coverImage],
    },
  };
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { slug } = await params;
  const [item, publishedProjects] = await Promise.all([
    getPublicProjectBySlug(slug),
    getPublicProjects(),
  ]);

  if (!item) {
    notFound();
  }

  const currentIndex = publishedProjects.findIndex((p) => p.slug === slug);
  const prevItem = currentIndex > 0 ? publishedProjects[currentIndex - 1] : null;
  const nextItem =
    currentIndex !== -1 && currentIndex < publishedProjects.length - 1
      ? publishedProjects[currentIndex + 1]
      : null;

  return (
    <PortfolioDetailView
      slug={slug}
      project={item}
      prevItem={prevItem}
      nextItem={nextItem}
    />
  );
}
