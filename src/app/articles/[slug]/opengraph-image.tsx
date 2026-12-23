import { notFound } from "next/navigation";
import { articles, getArticle } from "@/lib/articles";
import { shareCard, shareCardSize } from "@/lib/share-card";
import { site } from "@/lib/site";

// Article pages set their own openGraph metadata, which replaces the root
// share image, so they need one of their own.

export const alt = "Article preview";
export const size = shareCardSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return shareCard({
    eyebrow: "Article",
    title: article.title,
    subtitle: article.deck,
    footer: `${site.name} · ${site.role}`,
  });
}
