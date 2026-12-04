import Image from "next/image";
import { site } from "@/config/site";
import { GlobeCanvas } from "@/components/three/GlobeCanvas";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const stack = [
  ["AI", "Claude API, Ollama, Groq, LangChain, tool-calling agents, prompt and eval design, Whisper, TTS and lip-sync, PyTorch, Transformers"],
  ["Backend", "Python, FastAPI, Django / DRF, SQLAlchemy, Pydantic, PostgreSQL, Node.js / Express"],
  ["Frontend", "Next.js 16, React 19, TypeScript, Tailwind, Vite, Three.js, Streamlit"],
  ["Shipping", "Docker Compose, GitHub Actions, pytest, Linux servers, Vercel"],
  ["Mobile", "Flutter"],
];

const timeline = [
  ["Dec 2025 – now", "Development Team Lead, Sairow Solutions GB", "ERP and BPO products, leading the dev and AI team, running the training programme"],
  ["Jan – Dec 2025", "Senior AI Software Engineer, GenCode Labs", "LLM products in production, including a content humanizer on Groq"],
  ["Sep 2023 – Sep 2024", "Data Scientist, Geo Labs", "ML models and dashboards with Python, Django and React, plus training students"],
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <Reveal className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="flex items-end gap-6" data-reveal>
            <Image src="/ali.jpg" alt={`${site.name}`} width={900} height={1080} priority={false} className="w-28 shrink-0 rounded-xl border border-border object-cover sm:w-36" />
            <SectionHeading eyebrow="About" title={`${site.firstName} Basit.`} />
          </div>
          <div className="prose-dark mt-6 space-y-4 text-lg" data-reveal>
            <p>
              I am an AI engineer in {site.location}. My first paid project was in {site.proof.firstPaidYear}. I started in
              data science, moved into LLM products in 2025, and now spend most of my time on agents, voice and video
              pipelines, and the backends that run them.
            </p>
            <p>
              The part of the job I care about is what happens after the demo: evaluation, fallbacks when a model is
              down, cost controls, and explanations a user can read. Every project leaves with docs, tests where they
              matter, and a recorded walkthrough.
            </p>
            <p>
              I am finishing a BS in Computer Science at Virtual University of Pakistan alongside client work.
              {" "}{site.timezone}.
            </p>
          </div>
          <ol className="mt-10 divide-y divide-border border-y border-border" data-reveal>
            {timeline.map(([when, role, what]) => (
              <li key={role} className="grid gap-1 py-4 sm:grid-cols-[130px_1fr]">
                <span className="text-sm font-medium text-fg-faint">{when}</span>
                <span>
                  <span className="font-semibold">{role}</span>
                  <span className="block text-sm text-fg-muted">{what}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="space-y-10 lg:pt-4">
          <figure data-reveal>
            <GlobeCanvas className="mx-auto aspect-square w-full max-w-sm" />
            <figcaption className="mt-2 text-center text-sm text-fg-muted">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent align-middle" />
              Gilgit-Baltistan, UTC+5. Overlapping US mornings and EU afternoons.
            </figcaption>
          </figure>
        <dl className="space-y-5" data-reveal>
          {stack.map(([k, v]) => (
            <div key={k} className="border-t border-border-strong pt-4">
              <dt className="text-sm font-bold">{k}</dt>
              <dd className="mt-1 text-fg-muted">{v}</dd>
            </div>
          ))}
        </dl>
        </div>
      </Reveal>
    </section>
  );
}
