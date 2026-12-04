import { faqs } from "@/content/site-content";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 border-y border-border bg-bg-elevated py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-6 lg:grid lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <SectionHeading eyebrow="Questions" title="Before the first call." />
        <div className="mt-10 divide-y divide-border lg:mt-0">
          {faqs.map((f) => (
            <details key={f.q} data-reveal className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                {f.q}
                <span aria-hidden className="text-fg-faint transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-fg-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
