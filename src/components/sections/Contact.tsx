import { site } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-6 lg:grid lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow="Contact" title="Start a project." body="Tell me what you are building. I reply within one working day with questions or a time to talk." />
          <div className="mt-8" data-reveal>
            <a href={site.links.calendar} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Book a 30-minute intro call
            </a>
            <p className="mt-2 text-sm text-fg-muted">Picks a slot straight from my calendar. No back-and-forth.</p>
          </div>
          <ul className="mt-8 space-y-3 text-fg-muted" data-reveal>
            <li>
              <a href={`mailto:${site.email}`} className="font-semibold text-fg underline-offset-4 hover:underline">{site.email}</a>
            </li>
            <li>
              <a href={site.links.upwork} target="_blank" rel="noopener noreferrer" className="hover:text-fg">Hire through Upwork, with escrow and verified reviews</a>
            </li>
            <li>
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">Connect on LinkedIn</a>
            </li>
          </ul>
        </div>
        <div className="mt-10 lg:mt-0" data-reveal>
          <ContactForm />
        </div>
      </Reveal>
    </section>
  );
}
