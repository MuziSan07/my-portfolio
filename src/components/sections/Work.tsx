import Link from "next/link";
import { WorkCover } from "@/components/WorkCover";
import { featuredProjects, projects } from "@/content/projects";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Work() {
  const more = projects.filter((p) => !p.featured);
  return (
    <section id="work" className="scroll-mt-24 py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Work" title="Three products, end to end." body="Each one is a complete system I built: backend, model layer, interface, deployment. The write-ups cover the brief, the hard parts and what shipped." />
        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p, i) => {
            const cover = p.media[0];
            return (
              <Link key={p.slug} href={`/work/${p.slug}`} data-reveal className={`group flex flex-col ${i === 0 ? "md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-12" : ""}`}>
                <div className="overflow-hidden rounded-lg border border-border bg-bg-elevated">
                  {cover ? (
                    <WorkCover item={cover} large={i === 0} />
                  ) : (
                    <div className="flex aspect-video flex-col justify-between p-6">
                      <p className="eyebrow">{p.category}</p>
                      <dl className="grid grid-cols-2 gap-4">
                        {p.metrics.slice(0, 4).map((m) => (
                          <div key={m.label}>
                            <dt className="text-xs text-fg-faint">{m.label}</dt>
                            <dd className="text-2xl font-bold tracking-tight">{m.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}
                </div>
                <div className={`mt-5 flex flex-1 flex-col ${i === 0 ? "lg:mt-0" : ""}`}>
                  <p className="eyebrow">{p.category}</p>
                  <h3 className={`display mt-2 ${i === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{p.title}</h3>
                  <p className="mt-3 text-fg-muted">{p.pitch}</p>
                  <div className="mt-auto pt-5">
                    <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-fg-faint">
                      {p.stack.slice(0, 5).map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </p>
                    <p className="mt-4 text-sm font-semibold text-accent underline-offset-4 group-hover:underline">Read the case study</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        {more.length > 0 && (
          <div className="mt-16 border-t border-border pt-8" data-reveal>
            <p className="eyebrow">More work</p>
            <ul className="mt-4 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`} className="font-semibold underline-offset-4 hover:underline">
                    {p.title}
                  </Link>
                  <span className="block text-sm text-fg-muted">{p.category}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Reveal>
    </section>
  );
}
