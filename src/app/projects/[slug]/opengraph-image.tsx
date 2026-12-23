import { notFound } from "next/navigation";
import { flagships, getProject } from "@/lib/projects";
import { shareCard, shareCardSize } from "@/lib/share-card";
import { site } from "@/lib/site";

// The case-study pages set their own openGraph metadata, which replaces the
// root share image, so they need one of their own.

export const alt = "Case study preview";
export const size = shareCardSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return flagships.map((p) => ({ slug: p.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return shareCard({
    eyebrow: "Case study",
    title: project.name,
    subtitle: project.summary,
    footer: `${site.name} · ${site.role}`,
  });
}
