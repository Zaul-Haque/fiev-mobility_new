import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { BLOG_POSTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering notes, business insights, and updates from the team building FiEV Mobility's EV fleet, battery-swap network, and telemetry platform.",
  alternates: { canonical: "https://www.fievmobility.com/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Notes from the team building the network."
        body="Engineering deep-dives, operating data, and what we're learning as FiEV scales across India."
      />

      <section className="section-pad">
        <div className="container-content grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <article className="card-glass flex h-full flex-col rounded-lg p-7">
                <div className="aspect-[16/10] rounded-md bg-gradient-to-br from-panel2 to-ink" aria-hidden="true" />
                <span className="mt-5 font-mono text-xs uppercase tracking-[0.14em] text-volt">
                  {post.category}
                </span>
                <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-text">
                  {post.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">{post.excerpt}</p>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs text-text-faint">
                  <span>
                    {new Date(post.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                    {" · "}
                    {post.readTime}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
