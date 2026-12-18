// Hand-written case studies for the strongest projects. Facts come from each repo's README;
// keep them in sync when a project changes.

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  context: string;
  problem: string;
  approach: { title: string; detail: string }[];
  challenge?: { title: string; detail: string };
  result?: string;
  stack: string[];
  github: string;
  live?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'pixelpet-focus',
    title: 'PixelPet Focus',
    summary:
      'A 115 KB native desktop companion — no installer, no SDK, no network — that walks your taskbar, closes your doomscrolling tabs, and hooks into your coding agents.',
    context: 'Personal project — Windows (C# / raw Win32 + GDI) & Mac (Swift / AppKit)',
    problem:
      'Most productivity tools are web wrappers with megabyte runtimes. The challenge was to build a fully animated, physics-driven desktop pet with focus enforcement, coding-agent awareness, and a personal memory system — using nothing but the APIs that ship with the OS itself.',
    approach: [
      {
        title: 'Zero-dependency binary',
        detail:
          'The Windows build is a single ~9,000-line C# 5 file compiled with csc.exe — the compiler already on every Windows PC. No NuGet, no .NET SDK, no installer. The Mac build is three Swift files using only Apple frameworks. The resulting .exe is 115 KB and uses ~4 MB of RAM.',
      },
      {
        title: 'Raw Win32 and GDI rendering',
        detail:
          'Every pixel — sprite sheets, animations, UI overlays — is painted with GDI calls directly to a layered window (WS_EX_LAYERED + UpdateLayeredWindow). No WinForms, WPF, or WebView involved. Physics (gravity, throwing, bouncing) runs in a 60 Hz game loop against real monitor geometry.',
      },
      {
        title: 'Doomscroll patrol via UI Automation',
        detail:
          'The pet reads the active browser URL bar through Microsoft UI Automation — no browser extension required. Per-site grace timers are configurable in plain text; when a site overstays its welcome the pet walks over, renders a countdown, and closes the tab via SendMessage.',
      },
      {
        title: 'Coding-agent integration',
        detail:
          'Process-name polling detects Claude Code, Gemini CLI, Antigravity, Cursor, Windsurf, and Codex. On detection the pet equips a tiny laptop sprite and switches to a "coding mode" animation, giving passive feedback that an agent is running without interrupting flow.',
      },
      {
        title: 'Privacy by architecture',
        detail:
          'There is no networking code in the binary — not even a dormant socket. No keyboard hook is installed; clipboard text is processed in-memory only and never written to disk. All state (XP, memories, config) lives in plain-text files the user can read or delete at any time.',
      },
    ],
    challenge: {
      title: 'Physics + layered windows without a game engine',
      detail:
        'A layered window must be re-composited every frame with a new HBITMAP. Getting gravity, window-riding, and screen-edge climbing to feel natural — while keeping CPU below 1% in idle — required a tight dirty-rect diffing strategy and careful GDI object lifecycle management to avoid handle leaks over days-long sessions.',
    },
    result:
      'Ships as a single .exe (Windows) or universal .app (Mac, Apple Silicon + Intel). CI on GitHub Actions builds, self-tests, and publishes releases automatically on every v* tag. The MIT-licensed source is public and compiles on a stock Windows PC in under two seconds.',
    stack: ['C# 5', 'Win32 API', 'GDI', 'UI Automation', 'Swift', 'AppKit', 'Core Audio', 'AppleScript', 'GitHub Actions'],
    github: 'https://github.com/samuveljohnson1416/pixelpet',
    live: 'https://samuveljohnson1416.github.io/pixelpet/',
  },
  {
    slug: 'decidr-multi-agent',
    title: 'Decidr — Multi-Agent Decision Platform',
    summary:
      'A multi-agent decision-support platform with Academic, Fitness, Recovery, and Scheduling agents coordinated via Agent2Agent protocols to build feasible life plans.',
    context: 'Personal project — FastAPI, Next.js, Agent2Agent Communication, Vercel',
    problem:
      'Balancing heavy academic exam schedules, training regimes, sleep deficits, and limited calendar slots causes chronic burnout when handled manually or with uncoordinated apps.',
    approach: [
      {
        title: 'Agent2Agent protocol coordination',
        detail:
          'Specialist agents (Academic, Fitness, Recovery, Scheduling) negotiate trade-offs through an Agent2Agent communication protocol using discoverable Agent Cards and explicit capability schemas.',
      },
      {
        title: 'Deterministic conflict-resolution engine',
        detail:
          'Resolves cross-domain conflicts using quantifiable variables: exam urgency scores, athletic training fatigue, sleep debt, and available time windows, rather than unpredictable LLM hallucinations.',
      },
      {
        title: 'Hybrid persistence & production guardrails',
        detail:
          'Built with SQLite for fast local development and seamless Supabase migration in production, backed by automated backend test suites and frontend strict type checking.',
      },
    ],
    result:
      'Deployed on Vercel with a responsive Next.js frontend, end-to-end type safety, and real-time multi-agent negotiation logs.',
    stack: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'Agent2Agent', 'Supabase', 'SQLite', 'Tailwind CSS', 'Vercel'],
    github: 'https://github.com/samuveljohnson1416/decidr',
  },
  {
    slug: 'health-diagnostics-ai',
    title: 'Health Diagnostics AI Agent',
    summary:
      'Reads a blood test report (PDF, photo or data file), checks every value against reference ranges and explains the results in plain language.',
    context: 'Infosys Springboard virtual internship, Dec 2025 – Feb 2026',
    problem:
      'Blood reports are dense tables of numbers and abbreviations, and they arrive as digital PDFs, scans or phone photos. Most people cannot tell which values matter or how worried to be.',
    approach: [
      {
        title: 'Numbers come from code, not the model',
        detail:
          'Status and severity are computed by pure functions in a domain layer. The Diagnosis agent calls read-only tools, so it can interpret the values but never change them.',
      },
      {
        title: 'Specialist agents in parallel',
        detail:
          'An Extraction agent runs first, then Diagnosis, Risk and Nutrition agents run in parallel and a Coordinator merges them. The Diagnosis agent runs a tool-calling loop capped at 6 rounds.',
      },
      {
        title: 'Layered OCR',
        detail:
          'Digital files use direct text extraction. Scans go through a Groq vision model, then NVIDIA Nemotron OCR, then local Tesseract with OpenCV preprocessing. Values read by the vision model are flagged so the user checks them against the original.',
      },
      {
        title: 'Works with no AI provider',
        detail:
          'Every agent has a deterministic, rule-based fallback, and LLMs sit behind a small provider interface so another model can be added without touching the agents.',
      },
    ],
    challenge: {
      title: 'Trusting OCR output',
      detail:
        'OCR misreads digits, and a wrong reference range turns a normal value into an alarming one. The parser applies sanity bounds to 30+ parameters, uses the range printed on the report first (it is what the lab used), falls back to built-in age- and sex-adjusted ranges, and ignores a printed range that looks like OCR noise.',
    },
    result:
      'Deployed on Render with Docker. Domain logic, agents and the tool-calling loop are covered by pytest suites that run with a scripted model and no network.',
    stack: ['Python', 'FastAPI', 'Pydantic v2', 'Streamlit', 'Groq LLMs', 'Tesseract', 'OpenCV', 'Supabase', 'Docker'],
    github: 'https://github.com/samuveljohnson1416/Multi-Model-Ai-Agent-For-Automated-Health-Diagnostics',
    live: 'https://multi-model-ai-agent-for-automated-04y7.onrender.com',
  },
  {
    slug: 'last-look',
    title: 'Last Look',
    summary:
      'An agentic command center that turns a failed film-delivery QC check into a costed decision a human approves.',
    context: 'Agentic Cinema hackathon, Grafana track',
    problem:
      'When a film’s Digital Cinema Package fails technical QC before a festival deadline, errors like “audio channel mismatch, subtitle drift” mean little to the people who must decide what to do and what it will cost.',
    approach: [
      {
        title: 'Money math lives in code',
        detail:
          'A deterministic, tested impact model computes the cost at risk and the ROI of each fix. Gemini narrates the result but never invents numbers.',
      },
      {
        title: 'The agent reads real telemetry',
        detail:
          'A Google ADK agent queries Prometheus metrics and Loki logs through the official Grafana MCP server at runtime, then proposes three ROI-ranked interventions.',
      },
      {
        title: 'Human in the loop',
        detail:
          'The investigation chain has no write tools. The Executor acts only on explicit approval and records an auditable Grafana annotation; an empty authorization returns 400 and nothing happens.',
      },
    ],
    challenge: {
      title: 'Working within 20 requests a day',
      detail:
        'The free Gemini tier allows 20 requests per model per day. The design has four agents (Watcher, Analyst, Advisor, Executor), but for live runs the three read-only ones are collapsed into a single investigator that needs about 4 Gemini calls instead of about 10, and its findings are cached.',
    },
    result:
      'Live demo on Vercel. It turns QC errors into statements like “$16,000 at risk, 15:1 ROI on a rush re-export”.',
    stack: ['Python', 'FastAPI', 'Google ADK', 'Gemini', 'Grafana Cloud', 'Prometheus', 'Loki', 'MCP', 'OpenTelemetry', 'Next.js'],
    github: 'https://github.com/samuveljohnson1416/Last-Look',
    live: 'https://last-look.vercel.app',
  },
  {
    slug: 'smart-expense-tracker',
    title: 'Smart Expense Tracker',
    summary: 'A MERN expense tracker where you log spending by typing “tea 25” instead of filling in a form.',
    context: 'Full Stack Web Development course mini project',
    problem:
      'Logging every small purchase through a form with amount, category and date is tedious, so people stop tracking.',
    approach: [
      {
        title: 'Natural-language input',
        detail:
          'Typing “uber to office 120” records ₹120 under Transportation. A keyword parser assigns one of 10 categories automatically.',
      },
      {
        title: 'Multi-user authentication',
        detail:
          'JWT tokens with a 7-day expiry, bcrypt password hashing and middleware-protected API routes.',
      },
      {
        title: 'Spending at a glance',
        detail:
          'Daily and monthly totals, a category pie chart and a 7-day bar chart built with Recharts, plus search, filter, edit and delete.',
      },
    ],
    stack: ['React 19', 'TypeScript', 'Express 5', 'MongoDB', 'Mongoose', 'JWT', 'Tailwind CSS', 'Recharts'],
    github: 'https://github.com/samuveljohnson1416/mini_project__FSWD',
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug);
