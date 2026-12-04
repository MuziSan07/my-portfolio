import { process } from "@/content/site-content";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Process" title="How a project runs." />
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p) => (
            <li key={p.step} data-reveal className="border-t-2 border-fg pt-5">
              <h3 className="mt-2 text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-fg-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
