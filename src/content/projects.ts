export type Project = {
  slug: string;
  title: string;
  pitch: string;
  category: string;
  year: string;
  /** Honest one-liner on who it was for and where it stands. Shown on the case study. */
  status: string;
  featured: boolean;
  problem: string;
  built: string[];
  stack: string[];
  hardParts: { title: string; body: string }[];
  outcome: string[];
  metrics: { label: string; value: string }[];
  links: { label: string; href: string }[];
  // Media lives in /public/work/<slug>/. First item is the cover on the home page.
  media: MediaItem[];
  accent: string;
};

export type MediaItem = { type: "image" | "video"; src: string; poster?: string; alt: string; caption?: string };

export const projects: Project[] = [
  {
    slug: "programming-haven",
    title: "Programming Haven",
    pitch:
      "An AI-powered vetting gym that trains developers for Toptal, Turing and remote screening pipelines, with live camera-based AI interviews.",
    category: "AI learning platform",
    year: "2026",
    status: "My own product. In final launch preparation.",
    featured: true,
    accent: "#8b5cf6",
    problem:
      "Developers applying to remote-talent marketplaces fail at different stages: language quizzes, DSA rounds, proctored tests, take-home projects and live interviews. No single product prepared them for the whole pipeline or told them when they were ready.",
    built: [
      "152 Duolingo-style lessons across six languages with in-browser code execution and an AI tutor beside every step",
      "362-question interview bank with AI grading of open answers against model solutions",
      "78-problem DSA track in a Monaco editor with hidden tests, AI hints and AI code review",
      "20 proctored mock tests with face detection, tab and paste monitoring, and an integrity report",
      "Voice-driven AI interviews with animated interviewer personas, live coding with camera and screen share, and a scored hiring-panel report",
      "Community Q&A and hackathons with AI moderation of every post and AI-assisted judging",
      "Admin panel, XP system, focus-time tracking and a readiness score that says when to apply",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "Tailwind 4",
      "Monaco Editor",
      "Three.js",
      "MediaPipe",
      "FastAPI",
      "SQLAlchemy",
      "JWT auth",
      "Docker Compose",
    ],
    hardParts: [
      {
        title: "Real-time proctoring in the browser",
        body: "Face presence, tab switches and paste events are tracked client-side with MediaPipe and the Page Visibility API, then summarised server-side into an integrity report without streaming video anywhere.",
      },
      {
        title: "AI grading you can trust",
        body: "Open answers and take-home submissions are graded criterion by criterion against rubrics, with the model's reasoning shown to the learner so grades are explainable, not a black box.",
      },
      {
        title: "Talking interviewer that can see you",
        body: "A 3D talking-head avatar is driven by TTS and lip-sync while camera frames feed the interviewer's feedback on framing, lighting and presence.",
      },
    ],
    outcome: [
      "Covers all seven stages of a remote-vetting pipeline in one product",
      "224 source files, fully containerised, deployable with one compose file",
    ],
    metrics: [
      { label: "Lessons", value: "152" },
      { label: "Interview questions", value: "362" },
      { label: "DSA problems", value: "78" },
      { label: "Proctored tests", value: "20" },
    ],
    links: [],
    media: [
      { type: "video", src: "/work/programming-haven/walkthrough.mp4", poster: "/work/programming-haven/dsa-editor-poster.jpg", alt: "Walkthrough of Programming Haven: dashboard, DSA editor with the AI coach, AI interviews, mock tests and the career coach", caption: "One minute inside the product: dashboard, a FizzBuzz solve with Aria coaching, the interview formats, mock tests and the career coach. Screen recording, no audio." },
      { type: "image", src: "/work/programming-haven/dsa-editor.jpg", alt: "DSA problem solved in the Monaco editor with tests passing and the Aria AI coach panel open", caption: "DSA track: the solution passes the sample tests while Aria, the AI coach, nudges without giving the answer." },
      { type: "image", src: "/work/programming-haven/interviews.jpg", alt: "AI interview formats with interviewer persona Aria", caption: "Six interview formats, each run by a voice-first AI interviewer who can see you through the camera." },
      { type: "image", src: "/work/programming-haven/coach.jpg", alt: "Career coach onboarding that mirrors a target network's pipeline", caption: "Career coach: pick the network you are targeting and the plan mirrors its pipeline." },
      { type: "image", src: "/work/programming-haven/dashboard.jpg", alt: "Learner dashboard with readiness score, XP, streak and focused practice time", caption: "Dashboard: readiness score across five areas, XP, streak and focused practice time." },
    ],
  },
  {
    slug: "nova-academy",
    title: "Nova Academy",
    pitch:
      "A complete LMS where every course ships with its own AI tutor that answers from the course material and quizzes learners on their weak spots. Runs fully local, zero API cost.",
    category: "AI tutoring LMS",
    year: "2026",
    status: "My own product, built from a client scope of work, sold to institutions as a complete AI LMS.",
    featured: true,
    accent: "#22d3ee",
    problem:
      "An online academy needed a learning platform with personalised tutoring for every course, but could not afford per-learner API bills or send student data to third parties. The brief came as a formal scope-of-work document.",
    built: [
      "Learner onboarding that captures goals, experience and preferred explanation style, then personalises recommendations",
      "Course player for article, video, quiz and assignment lessons with progress, notes and discussions",
      "Nova, a per-course AI tutor grounded in that course's content, with Quiz-me mode targeting the learner's weakest topics",
      "Auto-marked quizzes with explanations, rubric-checked assignments, and certificates with public verification links",
      "Content-team tools: course builder, insights, grading queue",
      "Admin: platform stats, users, moderation, AI usage and audit log",
      "Graceful fallback: if the local model is offline, the tutor answers directly from course content",
    ],
    stack: ["FastAPI", "SQLite", "React 18", "Vite", "Ollama (llama3.2)", "bcrypt", "Web Speech API"],
    hardParts: [
      {
        title: "Grounded answers without a vector database",
        body: "Lesson content is chunked and ranked per question so the tutor cites the course itself, keeping the stack light enough to run on a laptop.",
      },
      {
        title: "Personalisation that is explainable",
        body: "Every recommendation carries a reason the learner can read, built from their onboarding answers and quiz history.",
      },
      {
        title: "One-click demo for a non-technical client",
        body: "A single start script seeds demo data, builds the frontend and launches the server so the client could evaluate it without a developer present.",
      },
    ],
    outcome: [
      "Delivered against a written scope of work with demo accounts for learner, content team and admin",
      "Zero marginal AI cost per learner",
    ],
    media: [
      { type: "video", src: "/work/nova-academy/walkthrough.mp4", poster: "/work/nova-academy/lesson-tutor-poster.jpg", alt: "Walkthrough of Nova Academy: sign-in, learner home, course player with the AI tutor answering, and the catalogue", caption: "Thirty seconds inside the product: learner home, the course player, Nova the tutor explaining a topic from the course material, and the catalogue. Screen recording, no audio." },
      { type: "image", src: "/work/nova-academy/lesson-tutor.jpg", alt: "Course player with a quiz on the left and the Nova tutor panel answering on the right", caption: "The course player: lesson outline, a quiz, and Nova answering only from this course's material." },
      { type: "image", src: "/work/nova-academy/home.jpg", alt: "Learner home with streak, weekly goal, continue-learning card and recommendations", caption: "Learner home: streak, weekly time goal, resume card, and recommendations that each carry a reason." },
      { type: "image", src: "/work/nova-academy/catalogue.jpg", alt: "Course catalogue with search and filters", caption: "Catalogue with search, filters and ratings." },
    ],
    metrics: [
      { label: "AI cost per learner", value: "$0" },
      { label: "Roles", value: "3" },
      { label: "Lesson types", value: "4" },
      { label: "Setup", value: "1 click" },
    ],
    links: [],
  },
  {
    slug: "openclaw-video-agent",
    title: "OpenClaw Video Agent",
    pitch:
      "Give it a URL and a one-line brief. Seven orchestrated agents research, script, voice, lip-sync and assemble a finished explainer video with a consistent AI presenter, on a $0 open-source stack.",
    category: "Multi-agent pipeline",
    year: "2026",
    status: "Working demo built for clients evaluating agent automation. Production version swaps in paid video and voice APIs.",
    featured: true,
    accent: "#f59e0b",
    problem:
      "A client brief asked for an AI-influencer video pipeline built on paid services: Veo, Imagen, ElevenLabs. The goal was to prove the same orchestration could run with zero marginal cost per video.",
    built: [
      "Orchestrator running a fixed DAG of seven worker agents: research, script, character, voice, visuals, lip-sync, assembly",
      "Locked-seed character generation so the presenter looks the same across every episode",
      "Structured script generation: hook, explanation, examples, call to action",
      "Consistent voice profile per character via TTS",
      "Fully offline lip-sync with a local ONNX Wav2Lip model, no GPU required",
      "Mission Control dashboard with per-step logs, artifacts and one-click rerun of any stage",
      "CLI and config-driven runs, with every artifact saved per run",
    ],
    stack: ["Python", "Flask", "Ollama", "edge-tts", "ONNX Runtime", "Wav2Lip", "ffmpeg", "BeautifulSoup"],
    hardParts: [
      {
        title: "Consistency across stochastic generators",
        body: "Image seeds, prompts and voice ids are pinned per character so a series of videos reads as one presenter, not seven strangers.",
      },
      {
        title: "Resumable pipeline",
        body: "Each agent writes its artifact to disk and the dashboard can rerun a single failed stage without regenerating the rest.",
      },
      {
        title: "Replacing paid APIs one by one",
        body: "Every proprietary service in the brief was mapped to an open alternative with the trade-offs documented, so the client could choose where to spend.",
      },
    ],
    outcome: ["End-to-end video from a URL with no API keys and no credit card", "Documented scaling path for GPU and paid providers"],
    media: [
      { type: "video", src: "/work/openclaw-video-agent/walkthrough.mp4", poster: "/work/openclaw-video-agent/mission-poster.jpg", alt: "AI Video Studio: prompt screen, then a finished mission with its seven pipeline steps, logs and artifacts", caption: "The studio: one prompt in, then a finished mission with every agent step, its logs and artifacts, and the final video. Screen recording, no audio." },
      { type: "video", src: "/work/openclaw-video-agent/explainer.mp4", poster: "/work/openclaw-video-agent/explainer-poster.jpg", alt: "Finished explainer video produced by the pipeline", caption: "A finished output: 60-second explainer with AI presenter, voice, b-roll and captions. Generated, not edited by hand." },
      { type: "image", src: "/work/openclaw-video-agent/studio.jpg", alt: "AI Video Studio prompt screen with format and quality options", caption: "The prompt screen: describe the video, pick 16:9 or 9:16 and the quality, generate." },
      { type: "image", src: "/work/openclaw-video-agent/character-sheet.jpg", alt: "Locked-seed AI presenter character sheet", caption: "The presenter's locked-seed character sheet, reused across episodes." },
    ],
    metrics: [
      { label: "Agents", value: "7" },
      { label: "API cost", value: "$0" },
      { label: "Offline stages", value: "2" },
      { label: "Input", value: "1 URL" },
    ],
    links: [],
  },
  {
    slug: "momentum-trading-bot",
    title: "Momentum Trading Bot",
    pitch:
      "An automated penny-stock momentum bot for Alpaca with an AI analysis layer that advises but can never override hard risk rules.",
    category: "AI + fintech automation",
    year: "2026",
    status: "Client project, delivered. Open source.",
    featured: false,
    accent: "#10b981",
    problem:
      "A trader wanted a disciplined daily premarket strategy executed without emotion, with AI judgement on momentum quality but strict guardrails around money.",
    built: [
      "Premarket scanner with price, volume and momentum filters",
      "AI judge (local Ollama or Claude) that fails safe: unreachable means no trade",
      "Risk manager with position sizing, one-trade-per-day and PDT guards",
      "Scale-out exits, stop loss, forced end-of-day flat, and position recovery on restart",
      "Flask dashboard with live equity, candidates, P&L and in-browser strategy config",
      "pytest suite and GitHub Actions CI",
    ],
    stack: ["Python", "alpaca-py", "Claude API", "Ollama", "APScheduler", "Flask", "pytest", "GitHub Actions"],
    hardParts: [
      {
        title: "AI that advises but cannot act",
        body: "The model's verdict is one input to a deterministic risk layer, so a hallucination can skip a trade but never place one.",
      },
    ],
    outcome: ["Paper-trading by default, documented go-live checklist, security review"],
    metrics: [
      { label: "Risk guards", value: "4" },
      { label: "CI", value: "Green" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/MuziSan07/trading-alpaca" }],
    media: [],
  },
  {
    slug: "ai-life-manager",
    title: "AI Life Manager",
    pitch: "A Flutter life-management app with an AI coach that reads your live data and proposes one-tap actions.",
    category: "Mobile AI app",
    year: "2026",
    status: "Personal product.",
    featured: false,
    accent: "#ec4899",
    problem: "Habit, money, health and learning trackers live in separate apps and none of them talk back.",
    built: [
      "Activities and habits with checklists, reminders that survive reboots",
      "Money: income, expenses, loans, savings goals with charts",
      "Health: calories and macros with AI estimation from plain text, step tracking",
      "AI coach that proposes structured actions the user applies with one tap",
    ],
    stack: ["Flutter", "Dart", "SQLite", "Groq API", "Local notifications"],
    hardParts: [
      {
        title: "Structured actions from a chat model",
        body: "The coach returns typed action proposals that are validated before they touch the local database.",
      },
    ],
    outcome: ["All data local to the device; one network call to the AI provider"],
    metrics: [{ label: "Data stored", value: "On device" }],
    links: [],
    media: [],
  },
  {
    slug: "whatsapp-ai-assistant",
    title: "WhatsApp AI Assistant",
    pitch: "A personal assistant you message on WhatsApp by text or voice note, in English, Hindi or Hinglish. It books rides, messages contacts, sets reminders and calls people who do not reply.",
    category: "Voice + tool-calling agent",
    year: "2025",
    status: "Client project, delivered. Open source.",
    featured: false,
    accent: "#25d366",
    problem: "The client wanted an assistant that lives where they already are, WhatsApp, and can actually do things rather than just chat.",
    built: [
      "Claude tool-calling agent with actions for ride booking, contact messaging, reminders and outbound calls",
      "Voice notes transcribed with Whisper, replies in the user's language and register",
      "Twilio WhatsApp and voice integration on an Express backend",
    ],
    stack: ["Node.js", "Express", "Claude API", "Whisper", "Twilio"],
    hardParts: [{ title: "Multilingual intent from voice", body: "Hinglish voice notes are transcribed, normalised and routed to tools without asking the user to repeat themselves." }],
    outcome: ["Open source on GitHub"],
    metrics: [{ label: "Languages", value: "3" }, { label: "Tools", value: "4+" }],
    links: [{ label: "GitHub", href: "https://github.com/MuziSan07/varun-agent" }],
    media: [],
  },
  {
    slug: "wabi-sabi-geo-engine",
    title: "Wabi Sabi GEO Engine",
    pitch: "A Generative Engine Optimization tool: crawls pages, rewrites content so it surfaces in AI answers, logs to Google Sheets and pings IndexNow.",
    category: "AI marketing automation",
    year: "2025",
    status: "Client project for Wabi Sabi Studios, delivered in three weeks. The client came back for more work.",
    featured: false,
    accent: "#f97316",
    problem: "A marketing team wanted their pages to show up in ChatGPT and Perplexity answers, not only in Google.",
    built: ["Firecrawl page ingestion", "LLM rewriting pass tuned for answer engines", "Google Sheets audit log", "IndexNow notifications so changes are picked up fast"],
    stack: ["Streamlit", "Firecrawl", "Groq", "Claude API", "Google Sheets API"],
    hardParts: [{ title: "Rewriting without losing the brand", body: "Prompts preserve voice and facts while restructuring copy into answer-shaped sections." }],
    outcome: ["Delivered to Wabi Sabi Studios in three weeks", "Client review: \"Ali helped and guided me to build my ideas. I am going to be working with him again.\""],
    metrics: [{ label: "Pipeline steps", value: "4" }],
    links: [],
    media: [],
  },
  {
    slug: "arabic-transcription-dashboard",
    title: "Arabic Transcription Dashboard",
    pitch: "A Darija (Moroccan Arabic) transcription API with a management dashboard: token-based usage, rate limiting and API key management.",
    category: "Speech AI + API product",
    year: "2025",
    status: "Client project, delivered.",
    featured: false,
    accent: "#0ea5e9",
    problem: "A client needed a dialect-specific speech-to-text service they could resell, with usage controls per customer.",
    built: ["FastAPI service around a Hugging Face Transformers model", "API keys, per-token usage tracking and rate limits", "Admin dashboard for customers and usage"],
    stack: ["FastAPI", "Hugging Face Transformers", "PostgreSQL", "React"],
    hardParts: [{ title: "Metering inference", body: "Every request is metered and rate-limited before it reaches the model, so a single customer cannot starve the GPU." }],
    outcome: ["Published as a case study on the Upwork profile"],
    metrics: [{ label: "Dialect", value: "Darija" }],
    links: [],
    media: [],
  },
  {
    slug: "hipaa-medical-chatbot",
    title: "HIPAA-aware Medical Chatbot",
    pitch: "A medical Q&A chatbot designed to answer health questions without storing personal health information.",
    category: "Compliance-aware LLM app",
    year: "2025",
    status: "Client project, delivered as a reference implementation.",
    featured: false,
    accent: "#ef4444",
    problem: "Health questions need careful answers and zero retention of identifiable data.",
    built: ["FastAPI backend serving a LangChain pipeline on Groq", "Stateless request handling, nothing personal written to disk", "Responsive chat UI"],
    stack: ["FastAPI", "LangChain", "Groq", "Bootstrap"],
    hardParts: [{ title: "Helpful but bounded", body: "System prompts and output checks keep answers informational and route emergencies to real care." }],
    outcome: ["Shipped for a client as a reference implementation"],
    metrics: [{ label: "PHI stored", value: "None" }],
    links: [],
    media: [],
  },
  {
    slug: "islamic-dreams",
    title: "Islamic Dreams",
    pitch: "A web app where people describe a dream and get an interpretation grounded in classical Islamic sources.",
    category: "LLM web app",
    year: "2025",
    status: "Client project, launched. See their video testimonial.",
    featured: false,
    accent: "#c9a227",
    problem: "The client wanted dream interpretation that cites recognised Islamic references rather than a generic chatbot answer.",
    built: ["Source library of classical interpretation texts, chunked and searchable", "Interpretation flow that quotes the source it relied on", "Public web app with accounts and history"],
    stack: ["Python", "FastAPI", "LLM", "Retrieval", "React"],
    hardParts: [{ title: "Staying inside the sources", body: "Answers are constrained to retrieved passages and show the reference, so users can check the interpretation themselves." }],
    outcome: ["Live for the client's audience", "The Islamic Dreams team recorded a video testimonial after launch"],
    metrics: [{ label: "Answers cite", value: "Sources" }],
    links: [],
    media: [],
  },
  {
    slug: "network-vulnerability-model",
    title: "Network Vulnerability Model",
    pitch: "A research model that reads network traffic and flags likely vulnerabilities, with explainable-AI output so analysts can see why.",
    category: "ML research + XAI",
    year: "2026",
    status: "Client research project, delivered. 5.0 review on Upwork.",
    featured: false,
    accent: "#60a5fa",
    problem: "The client needed a trained model for vulnerability detection plus an evaluation that a reviewer could trust, not a black box.",
    built: ["Data pipeline and feature extraction from network captures", "Trained and evaluated detection models", "Explainable-AI layer (feature attributions) for every flagged finding", "Evaluation report with methodology"],
    stack: ["Python", "scikit-learn", "PyTorch", "SHAP", "pandas"],
    hardParts: [{ title: "Explaining a detection", body: "Each flag ships with the features that drove it, so the model's reasoning can be audited." }],
    outcome: ["Delivered with a written evaluation and methodology", "5.0 client review: \"Great freelancer! Recommend. He is very communicative and very smart.\""],
    metrics: [{ label: "Review", value: "5.0" }],
    links: [],
    media: [],
  },
  {
    slug: "musketeer-chess-nnue",
    title: "Musketeer Chess NNUE",
    pitch: "Trained an NNUE evaluation network for the Musketeer Chess variant on Fairy-Stockfish.",
    category: "Neural network training",
    year: "2025",
    status: "Client project, delivered over 13 months. 4.7 review on Upwork.",
    featured: false,
    accent: "#a78bfa",
    problem: "A chess-variant author wanted an engine that evaluates Musketeer positions as strongly as standard chess engines evaluate classical ones.",
    built: ["Self-play data generation for the variant", "NNUE training pipeline and iteration on architecture", "Integration and testing against Fairy-Stockfish builds"],
    stack: ["Python", "PyTorch", "Fairy-Stockfish", "C++"],
    hardParts: [{ title: "Data for a variant nobody has data for", body: "Positions had to be generated and filtered from self-play rather than downloaded." }],
    outcome: ["Thirteen-month engagement, the longest on the profile", "Client review: \"Definitely recommend Ali, a wonderful person, smart and skilled.\""],
    metrics: [{ label: "Duration", value: "13 mo" }],
    links: [],
    media: [],
  },
  {
    slug: "marketex-ai-marketing-toolkit",
    title: "AI Marketing Toolkit for Marketex",
    pitch: "An AI toolkit for a marketing agency: ad copy, ad creatives and poster generation from a short brief, in one place.",
    category: "AI marketing SaaS",
    year: "2026",
    status: "Client project for Marketex International, delivered April 2026. See the CEO's testimonial.",
    featured: false,
    accent: "#f472b6",
    problem: "Marketex produced ads and posters by hand for every client brief. They wanted their team generating first drafts in minutes without losing brand control.",
    built: ["Brief-to-ad-copy generation with tone and length controls", "Ad creative and poster generation with brand presets", "Campaign workspace so a team can review and reuse outputs", "Admin and usage controls"],
    stack: ["Python", "FastAPI", "LLM APIs", "Image generation APIs", "React", "PostgreSQL"],
    hardParts: [{ title: "Brand control over generative output", body: "Presets pin colours, fonts and voice per client so generated creatives stay on brand instead of generic." }],
    outcome: [
      "Delivered to Marketex International",
      "CEO's testimonial: \"He met my exact requirements while providing optimal solutions for my startup; most importantly, he is both honest and punctual.\"",
    ],
    metrics: [{ label: "Outputs", value: "Copy, creatives, posters" }],
    links: [],
    media: [],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
