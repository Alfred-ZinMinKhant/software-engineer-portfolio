import { shareCard, shareCardSize } from "@/lib/share-card";
import { site } from "@/lib/site";

export const alt = `${site.name} · ${site.role}`;
export const size = shareCardSize;
export const contentType = "image/png";

export default function Image() {
  return shareCard({
    eyebrow: "Portfolio / Software Architecture",
    title: site.tagline,
    subtitle: `${site.name} · ${site.role} · ${site.location}`,
    footer: "Identity · Distributed systems · AI",
  });
}
