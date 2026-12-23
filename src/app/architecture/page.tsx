import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { SectionLabel } from "@/components/SectionLabel";
import { archGroups } from "@/lib/architecture";
import { principles } from "@/lib/philosophy";

export const metadata: Metadata = {
  title: "Architecture",
  description:
    "System-design decisions and the principles behind them: identity and OIDC, legacy modernization, tamper-evidence, AI in production, and data performance, each anchored to the system that demonstrates it.",
  alternates: { canonical: "/architecture" },
};

export default function ArchitecturePage() {
  return (
    <div className="py-16 sm:py-24">
      {/* Header */}
      <Container>
        <SectionLabel index="02">Architecture</SectionLabel>
        <h1 className="mt-6 max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight text-text sm:text-6xl">
          The decisions, mapped to where they live.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          The main design decisions behind my work, each linked to the project
          where I made it. The principles I use to decide are at the end.
        </p>
      </Container>

      {/* Topic map */}
      <div className="mt-16 space-y-16">
        {archGroups.map((group) => (
          <Container as="section" key={group.label}>
            <div className="flex items-baseline justify-between border-b border-line-soft pb-4">
              <SectionLabel>{group.label}</SectionLabel>
              <span className="font-mono text-xs text-faint">
                {group.topics.length} topics
              </span>
            </div>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
              {group.topics.map((t) => {
                // A written deep-dive is the strongest destination; fall back to
                // the case study, then to a static card if neither exists.
                const href = t.deepDiveSlug
                  ? `/architecture/${t.deepDiveSlug}`
                  : t.evidenceSlug
                    ? `/projects/${t.evidenceSlug}`
                    : null;
                const inner = (
                  <>
                    <div className="flex items-baseline justify-between gap-3">
                      <h2 className="font-display text-lg text-text transition-colors group-hover:text-brass-bright">
                        {t.title}
                      </h2>
                      {t.deepDiveSlug && (
                        <span className="shrink-0 font-mono text-xs uppercase tracking-wide text-brass-bright">
                          Deep-dive
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {t.summary}
                    </p>
                    <p className="mt-4 font-mono text-xs text-faint">
                      {t.deepDiveSlug ? "Read the decision record" : `Seen in ${t.evidenceLabel}`}
                    </p>
                  </>
                );
                return (
                  <li key={t.title} className="bg-surface sm:last:odd:col-span-2">
                    {href ? (
                      <Link
                        href={href}
                        className="group block h-full p-6 transition-colors hover:bg-raised"
                      >
                        {inner}
                      </Link>
                    ) : (
                      <div className="h-full p-6">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Container>
        ))}
      </div>

      {/* Principles */}
      <section id="principles" className="mt-24 scroll-mt-24">
        <Container>
          <SectionLabel>Principles</SectionLabel>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-text sm:text-4xl">
            How I make these decisions.
          </h2>
        </Container>
        <div className="mt-10 divide-y divide-line-soft border-y border-line-soft">
          {principles.map((p, i) => (
            <Container key={p.title} className="py-12 sm:py-16">
              <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.5fr]">
                <div>
                  <span className="font-mono text-sm text-brass">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-medium leading-tight tracking-tight text-text sm:text-3xl">
                    {p.title}
                  </h3>
                  <p className="mt-4 max-w-sm font-display text-lg italic leading-snug text-brass-bright">
                    {p.thesis}
                  </p>
                </div>
                <div>
                  <p className="text-lg leading-relaxed text-muted">{p.body}</p>
                  <Link
                    href={`/projects/${p.evidenceSlug}`}
                    className="group mt-6 inline-flex items-center gap-2 font-mono text-xs text-faint transition-colors hover:text-brass-bright"
                  >
                    Seen in {p.evidenceLabel}
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    >
                      {">"}
                    </span>
                  </Link>
                </div>
              </div>
            </Container>
          ))}
        </div>
      </section>
    </div>
  );
}
