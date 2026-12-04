/**
 * Single source of truth for everything personal on the site.
 * Change a value here and it updates everywhere: pages, metadata, JSON-LD, llms.txt.
 */
export const site = {
  name: "Ali Basit",
  firstName: "Ali",
  role: "AI Product Engineer",
  tagline: "I build AI products for startups: LLM apps, agent pipelines and the backend to run them.",
  // Set NEXT_PUBLIC_SITE_URL in .env once you have a domain. Used for canonical URLs, OG, sitemap.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  email: "alishumailali678@gmail.com",
  location: "Gilgit-Baltistan, Pakistan",
  timezone: "PKT (UTC+5), overlapping US mornings and EU afternoons",
  // Fill with the real profile URLs.
  links: {
    upwork: "https://www.upwork.com/freelancers/~01c1ed0a98378964cd",
    github: "https://github.com/MuziSan07",
    linkedin: "https://www.linkedin.com/in/alibasit02/",
    fiverr: "https://www.fiverr.com/sellers/alibasit07/",
    calendar: "https://cal.com/REPLACE_ME/intro",
  },
  proof: {
    upworkBadge: "Top Rated on Upwork",
    jobSuccess: "100% Job Success",
    rating: "4.9",
    fiverrLevel: "Level 1 Seller on Fiverr",
    reviewCount: 13, // 4 Upwork + 9 five-star Fiverr reviews quoted on the site
    shippedProducts: 12,
    firstPaidYear: 2023,
    earnedUsd: "$30K+", // Fiverr $2.8K + Upwork $3K + direct and remote work about $25K, rounded down
    responseTime: "within an hour",
    availability: "Available now",
  },
  pricing: {
    projectFloorUsd: 1000,
    hourlyUsd: 45,
  },
  keywords: [
    "AI product engineer",
    "LLM app developer",
    "AI agent developer",
    "FastAPI developer",
    "Next.js developer",
    "Claude API integration",
    "Ollama local LLM",
    "AI MVP development",
    "hire AI developer Pakistan",
    "Upwork top rated AI developer",
  ],
} as const;

export type Site = typeof site;
