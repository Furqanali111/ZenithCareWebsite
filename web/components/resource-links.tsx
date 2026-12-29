import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/content/posts";
import { Reveal } from "@/components/reveal";

/** Article links for every post with one of `tags`, newest first; renders nothing when none match. */
export function ResourceLinks({ tags, heading, limit }: { tags: string[]; heading: string; limit?: number }) {
  const posts = getAllPosts()
    .filter((p) => tags.some((t) => p.tags.includes(t)))
    .slice(0, limit);
  if (posts.length === 0) return null;
  return (
    <section className="section-rhythm border-t border-border/60">
      <div className="mx-auto max-w-[90rem] px-6">
        <Reveal className="max-w-2xl">
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-brand-ink md:text-3xl">
            {heading}
          </h2>
        </Reveal>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/resources/${p.slug}`}
                className="spotlight-edge group flex items-start gap-3 rounded-xl border border-border/70 bg-card p-5 transition-[translate,box-shadow,border-color,background-color] hover:-translate-y-0.5 hover:border-[color:var(--color-teal-500)]/40 hover:shadow-lg"
              >
                <ArrowRight
                  className="mt-0.5 size-4 shrink-0 text-brand-accent transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium leading-snug text-brand-ink group-hover:text-brand-accent">
                  {p.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
