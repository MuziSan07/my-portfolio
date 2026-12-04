import { site } from "@/config/site";

export const services = [
  {
    id: "ai-feature",
    title: "AI feature for your existing product",
    from: 1500,
    duration: "1 to 3 weeks",
    summary: "Add an LLM-powered capability to the app you already have: chat over your data, AI grading, moderation, summarisation, smart search.",
    includes: ["Scoping call and fixed quote", "Prompt and evaluation design", "Backend integration (Claude, OpenAI or local models)", "UI wired into your existing frontend", "Docs and handoff"],
  },
  {
    id: "ai-mvp",
    title: "AI MVP from scratch",
    from: 4000,
    duration: "3 to 6 weeks",
    summary: "A production-ready first version of your AI product: auth, data model, API, LLM layer, frontend, deployment. Built to raise on or sell with.",
    includes: ["Architecture and data model", "FastAPI backend with auth and billing hooks", "Next.js or React frontend", "LLM integration with fallbacks and cost controls", "Docker deploy and CI"],
  },
  {
    id: "agents",
    title: "Agent or automation pipeline",
    from: 2500,
    duration: "2 to 4 weeks",
    summary: "Multi-step agents that research, generate, transform and deliver: content pipelines, document processing, internal tooling, voice and video generation.",
    includes: ["Orchestrator and worker design", "Observability: logs, artifacts, reruns", "Local or cloud model routing", "Dashboard or CLI", "Scaling notes"],
  },
] as const;

export const process = [
  { step: "01", title: "Call", body: "Thirty minutes, booked straight into my calendar. You describe the problem and who it is for. I ask about data, budget and what happens if the model is wrong." },
  { step: "02", title: "Written scope", body: "Within two working days: what gets built, what does not, a fixed price and a date. You sign off before anything starts." },
  { step: "03", title: "Weekly demos", body: "A live link every week. You use the software, not a slide about it, and can redirect while changes are still cheap." },
  { step: "04", title: "Handoff", body: "Repository, deployment, documentation and a recorded walkthrough. Everything is in your accounts, not mine." },
] as const;

export const faqs = [
  {
    q: "What exactly do you build?",
    a: `Complete software products around language models: the backend, the data layer, the model integration, the evaluation, and the interface. Recent work includes an AI interview platform with camera proctoring, a tutoring LMS that runs on local models, a seven-agent video pipeline, and a WhatsApp assistant that books rides. Stack: FastAPI, Next.js, Claude and Ollama.`,
  },
  {
    q: "How much does it cost to build an AI MVP?",
    a: `A production-ready AI MVP with auth, backend, LLM layer and frontend starts at $${services[1].from.toLocaleString()} and takes 3 to 6 weeks. Adding an AI feature to an existing product starts at $${services[0].from.toLocaleString()}. Every project gets a fixed written quote before work begins.`,
  },
  {
    q: "Can you build with open-source models to avoid API costs?",
    a: "Yes. Nova Academy and the OpenClaw Video Agent both run on local open-weight models through Ollama with zero marginal cost per user. Where quality matters more than cost, the same code routes to Claude or another hosted model.",
  },
  {
    q: "Which stack do you use?",
    a: "Python with FastAPI, SQLAlchemy and Pydantic on the backend. Next.js 16 or React with Tailwind on the frontend. Claude API, Ollama and Groq for models. Docker Compose, GitHub Actions and pytest for shipping. Flutter for mobile when needed.",
  },
  {
    q: "Do you work through Upwork or directly?",
    a: `Both. I am ${site.proof.upworkBadge} with a ${site.proof.jobSuccess} score, so Upwork gives you escrow and reviews you can verify. Direct contracts suit longer engagements.`,
  },
  {
    q: "How fast do you reply, and when can you start?",
    a: `Messages get a reply ${site.proof.responseTime} during working hours. ${site.location}, ${site.timezone}. ${site.proof.availability}: a new project can start this week.`,
  },
] as const;

export const videoTestimonials = [
  {
    src: "/testimonials/ed-review.mp4",
    poster: "/testimonials/ed-review.jpg",
    name: "Ed K., United States",
    role: "Client, AI training consultation",
    caption: "Ed's video review after a consultation on training AI models for his use case. His written Fiverr review is below.",
  },
  {
    src: "/testimonials/islamic-dreams.mp4",
    poster: "/testimonials/islamic-dreams.jpg",
    name: "Islamic Dreams",
    role: "Client",
    caption: "Islamic Dreams: a web app that interprets dreams from classical Islamic sources. Their testimonial after launch.",
  },
] as const;

// Quoted word for word from the Upwork and Fiverr profiles. Long reviews are excerpted with an ellipsis, never reworded.
export const testimonials: { quote: string; name: string; country: string; project: string }[] = [
  {
    quote:
      "Ali is a highly professional and intelligent individual who executed every task skillfully. He met my exact requirements while providing optimal solutions for my startup; most importantly, he is both honest and punctual.",
    name: "Messam A., CEO, Marketex International",
    country: "Verified Upwork testimonial",
    project: "AI marketing tool: ad copy, ad creatives and poster generation",
  },
  {
    quote: "Great freelancer! Recommend. He is very communicative and very smart.",
    name: "Momo M.",
    country: "5.0 on Upwork",
    project: "Research model that reads network traffic and flags vulnerabilities, with explainable AI",
  },
  {
    quote: "Definitely recommend Ali, a wonderful person, smart and skilled.",
    name: "Zied H.",
    country: "4.7 on Upwork",
    project: "NNUE evaluation network for the Musketeer Chess variant of Fairy-Stockfish",
  },
  {
    quote:
      "He truly exceeded expectations — not only by delivering a fully working solution, but by going above and beyond to make sure everything was fine-tuned and efficient. … Even when unexpected challenges came up, he handled them professionally and delivered ahead of schedule.",
    name: "Max H., Norway",
    country: "5.0 on Fiverr",
    project: "Six-day build",
  },
  {
    quote: "He took my initial concept and turned it into a fully functioning AI process, exactly as I envisioned. I'm looking forward to collaborating with him on future enhancements to this project.",
    name: "Martine, United Kingdom",
    country: "5.0 on Fiverr",
    project: "Three-week AI workflow build",
  },
  {
    quote: "Ali showed exceptional understanding of the requirements and delivery quality is exceptional and beyond expectation.",
    name: "Abed H., United Arab Emirates",
    country: "5.0 on Fiverr",
    project: "Two-week project",
  },
  {
    quote: "Ali was a cooperative guy, very good at handling difficulties and most important is that he was very honest.",
    name: "Carolin, Morocco",
    country: "5.0 on Fiverr",
    project: "Three-week project",
  },
  {
    quote: "Ali went far and above my expectations. Very knowledgable. Highly recommend and will definitely work with again.",
    name: "Ed K., United States",
    country: "5.0 on Fiverr",
    project: "AI training consultation",
  },
  {
    quote: "Ali helped and guided me to build my ideas. I am going to be working with him again.",
    name: "Kyle L., Wabi Sabi Studios, India",
    country: "5.0 on Fiverr",
    project: "Three-week build",
  },
];

export const stats = [
  { value: site.proof.upworkBadge, label: "verified client reviews" },
  { value: `${site.proof.shippedProducts}+`, label: "projects shipped" },
  { value: "$0", label: "API cost options with local models" },
  { value: "Weekly", label: "live demos on every project" },
] as const;
