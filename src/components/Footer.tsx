import Link from "next/link";
import { site } from "@/config/site";

// Evaluated once at build/module load, not during render (Cache Components forbids reading the clock in render).
const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-elevated">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-extrabold tracking-tight">{site.name}</p>
          <p className="mt-2 max-w-sm text-fg-muted">{site.role}. {site.location}. Working with clients worldwide.</p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-block text-fg underline-offset-4 hover:underline">{site.email}</a>
        </div>
        <nav aria-label="Footer" className="grid gap-2 text-fg-muted">
          <p className="eyebrow !text-fg-faint">Profiles</p>
          <a href={site.links.upwork} target="_blank" rel="noopener noreferrer me" className="hover:text-fg">Upwork</a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer me" className="hover:text-fg">LinkedIn</a>
          <a href={site.links.github} target="_blank" rel="noopener noreferrer me" className="hover:text-fg">GitHub</a>
          <a href={site.links.fiverr} target="_blank" rel="noopener noreferrer me" className="hover:text-fg">Fiverr</a>
        </nav>
        <nav aria-label="Site" className="grid gap-2 text-fg-muted">
          <p className="eyebrow !text-fg-faint">Site</p>
          <Link href="/#work" className="hover:text-fg">Work</Link>
          <Link href="/#services" className="hover:text-fg">Services</Link>
          <Link href="/#contact" className="hover:text-fg">Contact</Link>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-6 py-5 text-sm text-fg-faint">© {YEAR} {site.name}</p>
      </div>
    </footer>
  );
}
