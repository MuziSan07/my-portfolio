import Link from "next/link";
import { services } from "@/content/site-content";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-y border-border bg-bg-elevated py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Services" title="What I take on." body="Every project gets a written scope and a fixed price before work starts. The figures below are where projects usually begin." />
        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.id} data-reveal className="flex flex-col bg-bg p-8">
              <h3 className="mt-3 text-xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-fg-muted">{s.summary}</p>
              <ul className="mt-6 flex-1 space-y-2 text-sm text-fg-muted">
                {s.includes.map((it) => (
                  <li key={it} className="flex gap-2">
                    <span className="mt-[9px] h-1 w-3 shrink-0 bg-accent" />
                    {it}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-border pt-5">
                <span className="text-sm text-fg-muted">{s.duration} · from </span>
                <span className="text-2xl font-bold tracking-tight">${s.from.toLocaleString()}</span>
              </p>
              <Link href="/#contact" className="btn btn-dark mt-5 justify-center">
                Scope this
              </Link>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
