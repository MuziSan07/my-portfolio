# Portfolio site

Next.js 16 + Tailwind 4 + React Three Fiber + anime.js. Static, fast, SEO/AEO/GEO ready.

## Edit content

| What | Where |
|---|---|
| Name, role, links, email, pricing, keywords | `src/config/site.ts` |
| Case studies (text, metrics, stack, images) | `src/content/projects.ts` |
| Services, process steps, FAQ, testimonials | `src/content/site-content.ts` |
| Screenshots for a case study | drop files in `public/work/<slug>/` and list them in that project's `images` |

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, must stay green before deploying
```

## Deploy (Vercel, free)

1. Push this folder to a GitHub repo (MuziSan07).
2. Import it at vercel.com, framework auto-detects Next.js.
3. Set environment variables: `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (see `.env.example`).
4. Add the custom domain in Vercel, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
5. Submit `https://<domain>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## What's built in for search

- **SEO:** per-page titles/descriptions, canonical URLs, Open Graph + Twitter cards with a generated image, sitemap, robots, manifest, favicon, semantic headings, static HTML for every page.
- **AEO (answer engines):** FAQ section with `FAQPage` JSON-LD, `Person`, `ProfessionalService` with priced offers, `SoftwareApplication` per case study, `BreadcrumbList`.
- **GEO (generative engines):** `/llms.txt` summary for AI crawlers, robots explicitly allowing GPTBot, ClaudeBot, PerplexityBot and others, plain-language copy with the stack and prices stated.

## Globe

Continents are dots sampled from Natural Earth 50m land polygons (public domain) by `npm run land`, written to `src/content/land-dots.json` and committed. Re-run only if you change the sampling.

## Contact form

POST `/api/contact`: zod validation, honeypot field, per-IP rate limit, Resend delivery. Without `RESEND_API_KEY` it logs to the server console and still returns success, so the UI can be tested locally.
