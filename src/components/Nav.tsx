"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", id: "home", label: "Home" },
  { href: "/#work", id: "work", label: "Work" },
  { href: "/#services", id: "services", label: "Services" },
  { href: "/#process", id: "process", label: "Process" },
  { href: "/#clients", id: "clients", label: "Clients" },
  { href: "/#about", id: "about", label: "About" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  // Highlight the section currently in view on the home page.
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = links.map((l) => l.id).filter((id) => id !== "home");
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
        else if (window.scrollY < 200) setActive("home");
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((s) => io.observe(s));
    const onScroll = () => {
      if (window.scrollY < 120) setActive("home");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  const isActive = (id: string) => (pathname === "/" ? active === id : id === "work" && pathname.startsWith("/work"));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between rounded-full border border-border bg-surface/95 px-5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur md:justify-center md:px-8">
        <Link href="/" className="mr-auto font-extrabold tracking-tight md:hidden" onClick={() => setOpen(false)}>
          Ali Basit
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.id}
              href={l.href}
              aria-current={isActive(l.id) ? "page" : undefined}
              className={`text-[15px] font-semibold transition ${isActive(l.id) ? "text-accent" : "text-fg hover:text-accent"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border md:hidden"
        >
          <span className="sr-only">Menu</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="mx-auto mt-2 max-w-5xl rounded-3xl border border-border bg-surface p-2 md:hidden">
          {links.map((l) => (
            <Link
              key={l.id}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block rounded-2xl px-4 py-3 font-semibold ${isActive(l.id) ? "text-accent" : "text-fg"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
