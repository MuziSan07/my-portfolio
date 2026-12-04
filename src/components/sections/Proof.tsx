import { site } from "@/config/site";
import { testimonials, videoTestimonials } from "@/content/site-content";
import { VideoTestimonial } from "@/components/VideoTestimonial";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Proof() {
  return (
    <section id="clients" className="scroll-mt-24 border-y border-border bg-bg-elevated py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Clients" title="In their words." body={`${site.proof.upworkBadge} with ${site.proof.jobSuccess}, ${site.proof.fiverrLevel}. ${site.proof.reviewCount} written reviews and two on video, quoted as the clients wrote them.`} />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {videoTestimonials.map((v) => (
            <div key={v.src} data-reveal>
              <VideoTestimonial {...v} />
            </div>
          ))}
        </div>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.quote} data-reveal className="card p-7">
              <p className="text-lg leading-relaxed">“{t.quote}”</p>
              <p className="mt-6 text-sm text-fg-muted">
                <span className="font-semibold text-fg">{t.name}</span>
                <br />
                {t.project} · {t.country}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-fg-muted" data-reveal>
          Every review above can be checked on the{" "}
          <a href={site.links.upwork} target="_blank" rel="noopener noreferrer" className="font-semibold text-fg underline-offset-4 hover:underline">
            Upwork
          </a>{" "}
          and{" "}
          <a href={site.links.fiverr} target="_blank" rel="noopener noreferrer" className="font-semibold text-fg underline-offset-4 hover:underline">
            Fiverr
          </a>{" "}
          profiles.
        </p>
      </Reveal>
    </section>
  );
}
