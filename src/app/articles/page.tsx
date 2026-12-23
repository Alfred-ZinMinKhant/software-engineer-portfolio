import { Button } from "@/components/Button";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { SectionLabel } from "@/components/SectionLabel";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
	title: "Articles",
	description:
		"Engineering writing on enterprise authentication, legacy modernization, multi-tenant systems, and AI in production.",
	alternates: { canonical: "/articles" },
};

const fmtDate = (iso: string) =>
	new Date(iso).toLocaleDateString("en-US", {
		year: "numeric",
		month: "long",
		day: "numeric",
		timeZone: "UTC",
	});

export default function ArticlesPage() {
	return (
		<div className="py-16 sm:py-24">
			<Container>
				<SectionLabel index="03">Articles</SectionLabel>
				<h1 className="mt-6 max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight text-text sm:text-6xl">
					Writing that teaches the decision, not the tool.
				</h1>
				<p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
					Each piece takes one real decision from the work and teaches it: what
					the problem was, why it was hard, the trade-off I made, and what I
					would change. The case studies cover the rest of the work.
				</p>
			</Container>

			{/* Published */}
			<Container as="section" className="mt-16">
				<div className="flex items-baseline justify-between border-b border-line-soft pb-4">
					<SectionLabel>Published</SectionLabel>
					<span className="font-mono text-xs text-faint">
						{articles.length} {articles.length === 1 ? "essay" : "essays"}
					</span>
				</div>
				<ul className="mt-6 space-y-px overflow-hidden rounded-lg border border-line bg-line">
					{articles.map((a) => (
						<li key={a.slug} className="bg-surface">
							<Link
								href={`/articles/${a.slug}`}
								className="group block p-6 transition-colors hover:bg-raised sm:p-8"
							>
								<div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
									<h2 className="font-display text-xl text-text transition-colors group-hover:text-brass-bright">
										{a.title}
									</h2>
									<span className="shrink-0 font-mono text-xs text-faint">
										{fmtDate(a.date)} · {a.readMinutes} min
									</span>
								</div>
								<p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
									{a.deck}
								</p>
								<p className="mt-4 font-mono text-xs text-brass">
									Read the essay
								</p>
							</Link>
						</li>
					))}
				</ul>
			</Container>

			<Container className="mt-16">
				<div className="flex flex-wrap items-center gap-x-3 gap-y-3">
					<Button href="/projects">
						Read the case studies
					</Button>
					<Button href="/architecture" variant="secondary">
						Browse the architecture map
					</Button>
				</div>
			</Container>
		</div>
	);
}
