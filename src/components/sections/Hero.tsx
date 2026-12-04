import Link from "next/link";
import { site } from "@/config/site";
import { HeroReel } from "@/components/HeroReel";
import { HeroIntro } from "@/components/HeroIntro";

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
        <HeroIntro>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2" data-hero>
            <span className="eyebrow">{site.role} · {site.location}</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-semibold text-fg">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {site.proof.availability} · replies {site.proof.responseTime}
            </span>
          </p>
          <h1 className="display mt-5 text-5xl sm:text-6xl lg:text-7xl">
            AI apps, agents, and the backend behind them.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted sm:text-xl" data-hero>
            I&apos;m {site.name}, an AI engineer. I take a brief from a rough idea to software running in
            production: LLM products, tool-calling agents, voice and video pipelines, and the FastAPI and
            Next.js systems that hold them together.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3" data-hero>
            <Link href="/#contact" className="btn btn-primary">
              Start a project
            </Link>
            <Link href="/#work" className="btn btn-ghost">
              See the work
            </Link>
          </div>
          <dl className="mt-12 grid max-w-xl grid-cols-1 gap-5 border-t border-border pt-6 sm:grid-cols-3 sm:gap-6" data-hero>
            {[
              ["Top Rated", "Upwork, 100% job success"],
              [`${site.proof.reviewCount}`, `five-star reviews, ${site.proof.rating} on Upwork`],
              [site.proof.earnedUsd, `earned since ${site.proof.firstPaidYear}`],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="whitespace-nowrap text-2xl font-bold tracking-tight">{v}</dt>
                <dd className="text-sm text-fg-muted">{l}</dd>
              </div>
            ))}
          </dl>
        </HeroIntro>
        <div data-hero>
          <HeroReel />
        </div>
      </div>
    </section>
  );
}
