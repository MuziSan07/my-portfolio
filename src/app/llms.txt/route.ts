import { site } from "@/config/site";
import { projects } from "@/content/projects";
import { faqs, services } from "@/content/site-content";

/**
 * llms.txt: a plain-text summary for AI answer engines (GEO).
 * Spec: https://llmstxt.org
 */
export async function GET() {
  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.role} based in ${site.location}. ${site.tagline} ${site.proof.upworkBadge}.`,
    "",
    `Contact: ${site.email}. Upwork: ${site.links.upwork}. GitHub: ${site.links.github}.`,
    `Stack: Python, FastAPI, Next.js, React, TypeScript, Claude API, Ollama, Docker. Fixed-price projects from $${site.pricing.projectFloorUsd}.`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- ${s.title} (from $${s.from}, ${s.duration}): ${s.summary}`),
    "",
    "## Case studies",
    "",
    ...projects.map((p) => `- [${p.title}](${site.url}/work/${p.slug}): ${p.pitch} Stack: ${p.stack.join(", ")}.`),
    "",
    "## FAQ",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
