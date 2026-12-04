import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { site } from "@/config/site";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, projectJsonLd } from "@/lib/jsonld";
import { Reveal } from "@/components/Reveal";
import { Media } from "@/components/Media";

// Every case study is prerendered, so a blocking read of params is fine and avoids an empty shell flash.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.title}: ${p.category}`;
  const cover = p.media.find((m) => m.type === "image")?.src ?? p.media[0]?.poster;
  return {
    title,
    description: p.pitch,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title, description: p.pitch, type: "article", url: `${site.url}/work/${p.slug}`, ...(cover ? { images: [cover] } : {}) },
    twitter: { card: "summary_large_image", title, description: p.pitch },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const [cover, ...rest] = p.media;

  return (
    <article>
      <JsonLd data={projectJsonLd(p)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Work", href: "/#work" }, { name: p.title, href: `/work/${p.slug}` }])} />

      <header className="border-b border-border">
        <Reveal className="mx-auto max-w-7xl px-6 py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-fg-faint" data-reveal>
            <Link href="/" className="hover:text-fg">Home</Link> / <Link href="/#work" className="hover:text-fg">Work</Link> / <span className="text-fg-muted">{p.title}</span>
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow">
                {p.category} · {p.year}
              </p>
              <h1 className="display mt-4 text-4xl sm:text-5xl md:text-6xl">
                {p.title}
              </h1>
              <p className="mt-6 max-w-2xl text-xl text-fg-muted">
                {p.pitch}
              </p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm text-fg-muted" data-reveal>
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {p.status}
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4 lg:grid-cols-2" data-reveal>
              {p.metrics.map((m) => (
                <div key={m.label} className="bg-bg p-4">
                  <dt className="text-xs text-fg-faint">{m.label}</dt>
                  <dd className="mt-1 text-2xl font-bold tracking-tight">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {cover && (
            <div className="mt-12">
              <Media item={cover} priority />
            </div>
          )}
        </Reveal>
      </header>

      <Reveal className="mx-auto grid max-w-7xl gap-16 px-6 py-16 lg:grid-cols-[1fr_2fr] lg:gap-24">
        <aside className="lg:sticky lg:top-24 lg:self-start" data-reveal>
          <p className="eyebrow">Stack</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} className="rounded border border-border px-2.5 py-1 text-xs font-medium text-fg-muted">
                {s}
              </li>
            ))}
          </ul>
          {p.links.length > 0 && (
            <div className="mt-8">
              <p className="eyebrow">Links</p>
              <ul className="mt-3 space-y-2">
                {p.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline-offset-4 hover:underline">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        <div className="space-y-16">
          <section data-reveal>
            <h2 className="display text-2xl sm:text-3xl">The brief</h2>
            <p className="prose-dark mt-4 text-lg">{p.problem}</p>
          </section>

          <section data-reveal>
            <h2 className="display text-2xl sm:text-3xl">What I built</h2>
            <ul className="mt-5 space-y-3">
              {p.built.map((b) => (
                <li key={b} className="flex gap-3 text-fg-muted">
                  <span className="mt-[11px] h-1 w-3 shrink-0 bg-accent" />
                  {b}
                </li>
              ))}
            </ul>
          </section>

          {rest.length > 0 && (
            <section data-reveal className="grid gap-8 sm:grid-cols-2">
              {rest.map((m) => (
                <Media key={m.src} item={m} />
              ))}
            </section>
          )}

          <section data-reveal>
            <h2 className="display text-2xl sm:text-3xl">The hard parts</h2>
            <div className="mt-5 space-y-6">
              {p.hardParts.map((h) => (
                <div key={h.title} className="border-l-2 border-accent pl-5">
                  <h3 className="text-lg font-bold">{h.title}</h3>
                  <p className="mt-1 text-fg-muted">{h.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section data-reveal>
            <h2 className="display text-2xl sm:text-3xl">What shipped</h2>
            <ul className="mt-5 space-y-2 text-lg text-fg-muted">
              {p.outcome.map((o) => (
                <li key={o} className="flex gap-3">
                  <span className="mt-[13px] h-1 w-3 shrink-0 bg-accent" />
                  {o}
                </li>
              ))}
            </ul>
          </section>

          <section data-reveal className="flex flex-col gap-6 rounded-lg border border-border bg-surface p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-2xl font-bold tracking-tight">Need something like this?</p>
              <p className="mt-1 text-fg-muted">Written scope and fixed price within two working days of a call.</p>
            </div>
            <Link href="/#contact" className="btn btn-primary">
              Start a project
            </Link>
          </section>

          <p className="border-t border-border pt-8 text-sm text-fg-muted" data-reveal>
            Next: <Link href={`/work/${next.slug}`} className="font-semibold text-fg underline-offset-4 hover:underline">{next.title}</Link>
          </p>
        </div>
      </Reveal>
    </article>
  );
}
