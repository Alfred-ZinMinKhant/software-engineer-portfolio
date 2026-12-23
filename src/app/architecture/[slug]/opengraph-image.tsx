import { notFound } from "next/navigation";
import { deepDives, getDeepDive } from "@/lib/deepdives";
import { shareCard, shareCardSize } from "@/lib/share-card";
import { site } from "@/lib/site";

// Deep-dive pages set their own openGraph metadata, which replaces the root
// share image, so they need one of their own.

export const alt = "Architecture deep-dive preview";
export const size = shareCardSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return deepDives.map((d) => ({ slug: d.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dive = getDeepDive(slug);
  if (!dive) notFound();

  return shareCard({
    eyebrow: "Architecture deep-dive",
    title: dive.title,
    // Deep-dive titles are long, so only the first sentence fits on the card.
    subtitle: dive.summary.split(/(?<=\.)\s/)[0],
    footer: `${site.name} · ${site.role}`,
  });
}
