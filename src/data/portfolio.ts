export interface SkillItem {
  name: string;
  short: string;
  category: "lang" | "ai" | "data";
  accent?: boolean;
}

export interface SkillGroup {
  label: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  slug: string;
  period: string;
  place: string;
  role: string;
  company: string;
  kind?: string;
  lede: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  no: string;
  slug: string;
  year: string;
  category: string;
  title: string;
  tagline: string;
  lede: string;
  award?: string;
  stack: string[];
  highlights: string[];
  architecture: {
    label: string;
    detail: string;
  }[];
  links: {
    label: string;
    href: string;
    external?: boolean;
  }[];
  visualKind: "muzzle" | "resqai" | "safety" | "hero" | "devaura";
}

export const PROFILE = {
  initials: "AA",
  firstName: "Ayush",
  lastName: "Agarwal",
  fullName: "Ayush Agarwal",
  role: "AI & Full-Stack Developer",
  location: "Meerut, India",
  eyebrow: "Meerut, India · B.Tech CSE (AI & ML)",
  headlineBefore: "AI & Full-Stack developer building",
  headlineBold: "applied AI, computer vision & web systems",
  headlineAfter: "from pipeline to production.",
  email: "agarwalayush190505@gmail.com",
  github: "https://github.com/Ayushagarwal-05",
  githubHandle: "Ayushagarwal-05",
  linkedin: "https://www.linkedin.com/in/ayush-agarwal-39303728b/",
  resumePath: "/Ayush_Agarwal_Resume.pdf",
  aboutLede:
    "CS undergraduate building applied AI systems across generative AI, computer vision, and full-stack engineering — from a production cattle-biometric identification pipeline to deployed hackathon products (Top 10, SIH 2024).",
  aboutNotes: [
    "Previously an AI Intern at Matter Vision Mechanics, where I engineered LLM-backed generative AI pipelines, deployed real-time OpenCV detection modules, and designed low-latency REST APIs connecting inference services to client-facing web interfaces.",
    "Outside internship work, I love turning messy real-world problems into fast, inspectable prototypes — whether that's 512-d biometric similarity search with FAISS, real-time CCTV pose threat detection, or an on-desktop Jarvis-inspired assistant.",
  ],
  stats: [
    { value: "Top 10", label: "Smart India Hackathon 2024" },
    { value: "5", label: "Applied AI & Full-Stack Builds" },
    { value: "3", label: "Industry Certifications" },
    { value: "512-d", label: "FAISS Biometric Pipeline" },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Languages & Web",
    items: [
      { name: "Python", short: "PY", category: "lang" },
      { name: "TypeScript", short: "TS", category: "lang" },
      { name: "Java", short: "JV", category: "lang" },
      { name: "React.js", short: "RE", category: "lang" },
      { name: "Next.js", short: "NX", category: "lang" },
      { name: "Node.js", short: "ND", category: "lang" },
      { name: "Express.js", short: "EX", category: "lang" },
      { name: "FastAPI", short: "FA", category: "lang" },
      { name: "Flask", short: "FL", category: "lang" },
    ],
  },
  {
    label: "AI / ML / CV",
    items: [
      { name: "Generative AI & LLM APIs", short: "AI", category: "ai", accent: true },
      { name: "YOLOv8", short: "Y8", category: "ai", accent: true },
      { name: "OpenCV", short: "CV", category: "ai" },
      { name: "ArcFace (ResNet-50)", short: "AF", category: "ai" },
      { name: "FAISS", short: "FS", category: "ai" },
      { name: "MediaPipe Pose", short: "MP", category: "ai" },
      { name: "OCR (Tesseract)", short: "OC", category: "ai" },
    ],
  },
  {
    label: "Data & Tools",
    items: [
      { name: "MongoDB", short: "MG", category: "data" },
      { name: "MySQL", short: "SQ", category: "data" },
      { name: "Firebase", short: "FB", category: "data" },
      { name: "Git", short: "GT", category: "data" },
      { name: "Vercel", short: "VC", category: "data" },
      { name: "Render", short: "RN", category: "data" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    slug: "matter-vision-mechanics",
    period: "Mar 2026 – Jul 2026",
    place: "Internship",
    role: "AI Intern",
    company: "Matter Vision Mechanics",
    lede: "Engineered generative AI pipelines and real-time OpenCV computer vision modules wired to production frontend interfaces.",
    highlights: [
      "Engineered **generative AI pipelines** integrating LLM APIs into production backend systems for reliable, structured inference.",
      "Deployed **OpenCV-based computer vision modules** for real-time image processing and object detection in client-facing applications.",
      "Designed **REST APIs** connecting AI inference services to frontend interfaces for scalable, low-latency responses in production.",
    ],
    stack: ["Python", "LLM APIs", "OpenCV", "FastAPI", "REST APIs"],
  },
  {
    slug: "sih-2024-bel",
    period: "2024",
    place: "SIH1605 (BEL) · Top 10 Nationally",
    role: "Computer Vision Module Lead",
    company: "Smart India Hackathon 2024",
    lede: "Led the gesture-recognition and gender-classification modules on a real-time CCTV threat detection system selected in the national Top 10.",
    highlights: [
      "Built the **MediaPipe Pose SOS gesture-recognition** module to detect distress signals from live CCTV feeds.",
      "Trained and integrated a **YOLOv8 + MobileNetV3** gender-classification pipeline alongside team-built weapon detection and hotspot mapping.",
      "Selected **Top 10 nationally** out of thousands of entries under problem statement **SIH1605 (Bharat Electronics Limited)**.",
    ],
    stack: ["Python", "YOLOv8", "MediaPipe Pose", "FastAPI", "React"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    no: "01",
    slug: "muzzle-net",
    year: "2026 – Present",
    category: "Computer Vision · B.Tech Project",
    title: "Muzzle-Net",
    tagline: "Cattle Biometric Identification System",
    lede: "An end-to-end biometric ID pipeline — muzzle detection, alignment, 512-d embedding extraction, and FAISS similarity search for identity matching.",
    stack: ["YOLOv8", "ArcFace (ResNet-50)", "MobileNetV3-Large", "FAISS", "Streamlit"],
    highlights: [
      "Built an end-to-end **biometric identification pipeline**: automated muzzle detection with YOLOv8, geometric alignment, 512-d embedding extraction via ArcFace, and sub-millisecond similarity search with **FAISS**.",
      "Improved fine-grained muzzle texture-pattern learning by migrating the backbone from **ResNet-18 to MobileNetV3-Large** paired with **batch-hard negative mining**.",
      "Packaged an interactive **Streamlit** verification dashboard for live enrollment, identity matching, and similarity score inspection.",
    ],
    architecture: [
      { label: "Stage 01 · Detection", detail: "YOLOv8 localizes and crops the cattle muzzle ROI under varied lighting & angles." },
      { label: "Stage 02 · Embedding", detail: "ArcFace + MobileNetV3-Large backbone trained with batch-hard negative mining outputs normalized 512-d vectors." },
      { label: "Stage 03 · Retrieval", detail: "FAISS vector index performs rapid nearest-neighbor matching against enrolled livestock identities." },
    ],
    links: [
      { label: "GitHub Profile", href: "https://github.com/Ayushagarwal-05", external: true },
    ],
    visualKind: "muzzle",
  },
  {
    no: "02",
    slug: "resqai",
    year: "Apr 2026 – Present",
    category: "GenAI · Hack2Skill 2K26",
    title: "ResQAI",
    tagline: "AI Emergency Response Platform",
    lede: "A full-stack crisis triage platform turning natural-language emergency descriptions into structured, ranked action steps via Gemini.",
    stack: ["Node.js", "Express.js", "Google Gemini API", "Vercel", "Render"],
    highlights: [
      "Architected a full-stack platform for **Hack2Skill Solution Architect 2K26** that processes unstructured natural-language crisis input through the **Google Gemini API** into structured, priority-ranked emergency action steps.",
      "Built a **modular, environment-secured REST API** in Node.js and Express.js with strict input validation and resilient error handling.",
      "Deployed live across **Vercel + Render** with separated frontend/backend environments for dependable response availability.",
    ],
    architecture: [
      { label: "Input Layer", detail: "Captures free-form emergency reports and validates payload schema at the Express boundary." },
      { label: "Triage Engine", detail: "Google Gemini API extracts severity, hazards, and outputs ranked deterministic action protocols." },
      { label: "Deployment", detail: "Frontend served via Vercel edge; modular Node/Express API hosted on Render with env isolation." },
    ],
    links: [
      { label: "GitHub Profile", href: "https://github.com/Ayushagarwal-05", external: true },
    ],
    visualKind: "resqai",
  },
  {
    no: "03",
    slug: "women-safety",
    year: "2024",
    category: "Real-Time CV · SIH1605 (BEL)",
    title: "Women Safety",
    tagline: "Real-Time CCTV Threat Detection",
    lede: "Real-time surveillance intelligence combining SOS gesture recognition, gender classification, weapon detection, and hotspot mapping.",
    award: "Top 10 Nationally — Smart India Hackathon 2024",
    stack: ["Python", "YOLOv8", "MediaPipe Pose", "FastAPI", "React"],
    highlights: [
      "Led the **gesture-recognition and gender-classification modules** using **MediaPipe Pose SOS detection** and a **YOLOv8 + MobileNetV3** classifier.",
      "Integrated seamlessly into a team-built surveillance platform also covering **weapon detection and urban hotspot mapping**.",
      "Served inference streams over **FastAPI** to a real-time **React** monitoring dashboard; selected **Top 10 nationally** out of thousands of SIH 2024 entries.",
    ],
    architecture: [
      { label: "Pose & SOS", detail: "MediaPipe Pose extracts skeletal keypoints per frame to flag distress hand gestures in real time." },
      { label: "Detection & Classification", detail: "YOLOv8 + MobileNetV3 classifies subjects and detects anomalies with low per-frame latency." },
      { label: "Alert Pipeline", detail: "FastAPI streams threat events and coordinates to the React command-center dashboard." },
    ],
    links: [
      { label: "GitHub Profile", href: "https://github.com/Ayushagarwal-05", external: true },
    ],
    visualKind: "safety",
  },
  {
    no: "04",
    slug: "hero",
    year: "2025 – Present",
    category: "Agents & Automation · Personal",
    title: "Hero",
    tagline: "AI Desktop Assistant (Jarvis-Inspired)",
    lede: "A modular, multi-threaded desktop assistant unifying real-time vision, screen OCR, voice interaction, persistent memory, and OS automation.",
    stack: ["Python", "OpenAI API", "YOLOv8", "OpenCV", "Tesseract OCR"],
    highlights: [
      "Built a **modular, multi-threaded desktop assistant** capable of concurrent voice listening, vision inference, and OS-level task execution.",
      "Combined **YOLOv8 + OpenCV** real-time object detection with **Tesseract OCR** screen reading so the assistant understands what is visible on screen and camera.",
      "Added **persistent memory** and **OpenAI API** reasoning to recall user context across sessions and automate multi-step desktop workflows.",
    ],
    architecture: [
      { label: "Perception Threads", detail: "Parallel OpenCV/YOLOv8 webcam stream and Tesseract screen-text capture run without blocking UI/voice." },
      { label: "Cognitive Core", detail: "OpenAI API + persistent local memory store resolves intent into tool calls." },
      { label: "Action Layer", detail: "OS automation handlers execute system commands, file actions, and spoken responses." },
    ],
    links: [
      { label: "GitHub Profile", href: "https://github.com/Ayushagarwal-05", external: true },
    ],
    visualKind: "hero",
  },
  {
    no: "05",
    slug: "devaura",
    year: "May 2026",
    category: "Full-Stack AI · daily.dev Hackathon",
    title: "DevAura",
    tagline: "AI Developer Identity Platform",
    lede: "Built and shipped in a single hackathon session — transforms developer profile inputs into personalized engineering archetypes.",
    stack: ["Next.js", "TypeScript", "OpenRouter (GPT-4o-mini)", "Framer Motion"],
    highlights: [
      "Built and shipped a **full-stack AI identity platform** in a single hackathon session for the **daily.dev Hackathon 2026**.",
      "Integrates **OpenRouter (GPT-4o-mini)** to synthesize developer profile signals into tailored engineering archetypes and visual traits.",
      "Crafted responsive, tactile card reveals and transitions using **Next.js, TypeScript, and Framer Motion**.",
    ],
    architecture: [
      { label: "Profile Ingestion", detail: "Type-safe Next.js form and API handler collect developer stack, habits, and focus signals." },
      { label: "Archetype Synthesis", detail: "OpenRouter (GPT-4o-mini) maps inputs to structured persona traits, strengths, and summaries." },
      { label: "Interactive Reveal", detail: "Framer Motion animates shareable developer identity cards with zero layout shift." },
    ],
    links: [
      { label: "GitHub Profile", href: "https://github.com/Ayushagarwal-05", external: true },
    ],
    visualKind: "devaura",
  },
];

export const EDUCATION = [
  {
    degree: "B.Tech, Computer Science Engineering (AI & ML)",
    school: "Meerut Institute of Engineering & Technology",
    meta: "2023 – 2027",
  },
];

export const AWARDS = [
  {
    title: "Top 10 Nationally (out of thousands)",
    org: "Smart India Hackathon 2024 · SIH1605 (BEL)",
  },
  {
    title: "Solution Architect 2K26 Builder",
    org: "Hack2Skill · ResQAI Emergency Platform",
  },
  {
    title: "Single-Session Hackathon Ship",
    org: "daily.dev Hackathon 2026 · DevAura",
  },
];

export const CERTIFICATIONS = [
  {
    title: "CyberOps Associate",
    issuer: "Cisco Networking Academy",
  },
  {
    title: "Automation Developer Associate",
    issuer: "UiPath",
  },
  {
    title: "Google Student AI Masterclass",
    issuer: "Google",
  },
];
