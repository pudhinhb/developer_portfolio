export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface ProjectLink {
  label: string;
  url: string;
  primary?: boolean;
}

export interface Project {
  key: string;
  name: string;
  img: string;
  w: number;
  h: number;
  cat: string;
  year: string;
  accent: string;
  title: string;
  tagline?: string;
  description?: string;
  highlights?: string[];
  techStack?: string[];
  role?: string;
  stats?: { label: string; value: string };
  links?: ProjectLink[];
  teaser?: boolean;
}

export interface TechIdea {
  no: string;
  title: string;
  description: string;
  tags: string[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface FooterColumnItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  items: FooterColumnItem[];
}

export interface SocialItem {
  label: string;
  href: string;
}

export interface PortfolioContent {
  nav: NavItem[];
  cta: { label: string; href: string };
  headline: string;
  role: [string, string];
  meta: string[];
  notification: {
    name: string;
    time: string;
    lead: string;
    message: string;
  };
  section2: {
    sideLeft: [string, string];
    sideRight: [string, string];
  };
  works: {
    brand: string;
    projects: Project[];
  };
  bigRobot: {
    labels: { left: string; right: string };
    eyebrow: string;
    titleLines: [string, string];
    description: string;
    hint: string;
    techIdeas: TechIdea[];
  };
  editorial: {
    eyebrow: string;
    statement: [string, string];
    note: string;
    skills: {
      title: string;
      groups: SkillGroup[];
    };
    mindset: {
      title: string;
      lines: string[];
    };
    exploring: {
      title: string;
      items: string[];
    };
    ending: {
      lines: string[];
      note: string;
    };
  };
  smallRobot: {
    eyebrow: string;
    titleLines: [string, string];
    description: string;
    note: string;
  };
  footer: {
    eyebrow: string;
    headline: [string, string];
    line: string;
    email: string;
    emailLabel: string;
    columns: FooterColumn[];
    social: SocialItem[];
    legal: string;
    note: string;
    backToTop: string;
  };
  about: {
    boxes: {
      who: { title: string; sub: string };
      what: { title: string; sub: string };
      think: { title: string; sub: string };
    };
    views: {
      who: { eyebrow: string; head: string; text: string };
      what: { eyebrow: string; head: string; text: string };
      think: { eyebrow: string; head: string; text: string };
    };
  };
}

/**
 * Dynamically calculates years of experience from career start date (Feb 2024),
 * ensuring the portfolio stays automatically updated over time.
 */
export const getExperienceYears = (): string => {
  const start = new Date(2024, 1, 1); // February 2024
  const now = new Date();
  const diffYears = (now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
  const years = Math.max(2, Math.floor(diffYears));
  return `${years}+`;
};

export const expYears = getExperienceYears();

export const heroContent: PortfolioContent = {
  nav: [
    { label: "Work", href: "#work", active: true },
    { label: "About", href: "#section-03" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#method" },
    { label: "Contact", href: "#contact" },
  ],

  cta: { label: "Let’s Talk", href: "#contact" },

  headline: "PUDHINRAJ",
  role: ["Founding Engineer", "Flutter & AI Developer"],
  meta: ["Forward Deployed", "Flutter", "AI / ML", "SaaS"],

  notification: {
    name: "H B Pudhinraj",
    time: "now",
    lead: "I turn client problems into shipped products.",
    message: `${expYears} years taking MVPs from technical discovery and system design to live release across 10+ projects.`,
  },

  section2: {
    sideLeft: ["H B Pudhinraj", "Shipped Products."],
    sideRight: ["AI-Assisted.", "End-to-End."],
  },

  /* Key Projects — synced with H B Pudhinraj's latest resume */
  works: {
    brand: "H B Pudhinraj",
    projects: [
      {
        key: "temp-mail-blocker",
        name: "Temp Mail Blocker",
        img: "/assets/project-temp-mail.jpg",
        w: 1200,
        h: 675,
        cat: "SaaS · ML, SDK & Extension",
        year: "2025",
        accent: "#ff4757",
        title: "ML-Based Disposable Email Detection SaaS, REST API, Flutter SDK & Extension",
        tagline: "End-to-end SaaS product blocking disposable signups across mobile, web & browser.",
        role: "Core REST API & SDK Engineer · Webnox Technology",
        description:
          "Engineered the core REST API and SDK for Temp Mail Blocker, a SaaS product using ML-based disposable email detection. Shipped as a public Flutter package on pub.dev alongside an admin dashboard, Chrome Web Store extension, and Next.js website.",
        highlights: [
          "Published public Flutter package on pub.dev for drop-in disposable email protection.",
          "Engineered the core REST API with ML-based disposable email classification.",
          "Built and shipped the Chrome Web Store extension for real-time form, inbox, and sheet validation.",
          "Delivered the companion admin dashboard and Next.js product website.",
        ],
        techStack: ["Flutter", "Dart", "REST APIs", "SDK Development", "Machine Learning", "Chrome Extension", "Next.js"],
        stats: { label: "Live Channels", value: "pub.dev & Chrome Store" },
        links: [
          { label: "View on pub.dev", url: "https://pub.dev/packages/temp_mail_blocker", primary: true },
          { label: "Chrome Web Store", url: "https://chromewebstore.google.com" },
          { label: "GitHub Profile", url: "https://github.com/pudhinhb" },
        ],
      },
      {
        key: "sprintly",
        name: "Sprintly",
        img: "/assets/project-sprintly.jpg",
        w: 1200,
        h: 675,
        cat: "Enterprise SaaS · HRMS",
        year: "2025",
        accent: "#2ed573",
        title: "HRMS Platform with Biometric Attendance & Real-Time WebSocket Comms",
        tagline: "Face & fingerprint attendance, task management, WFH approvals, chat, voice & video.",
        role: "Full-Stack Flutter & Dart Backend Engineer · Webnox Technology",
        description:
          "Developed Sprintly, an internal HRMS platform powered by a custom Dart backend with real-time WebSocket communication — featuring face and fingerprint attendance, task management, WFH approvals, and real-time chat, voice, and video. Now being scoped as a commercial SaaS.",
        highlights: [
          "Integrated dual biometric attendance: AI face recognition and fingerprint verification.",
          "Built on a Dart backend with real-time WebSocket communication for instant sync.",
          "Delivered task management, WFH approval workflows, and Slack-style chat, voice, and video calling.",
          "Architected for multi-tenant scale and now being scoped as an external SaaS product.",
        ],
        techStack: ["Flutter", "Dart Backend", "WebSockets", "Biometrics", "Face Detection", "Voice & Video", "SaaS"],
        stats: { label: "Product Trajectory", value: "Internal → SaaS" },
        links: [
          { label: "GitHub Profile", url: "https://github.com/pudhinhb", primary: true },
          { label: "LinkedIn", url: "https://www.linkedin.com/in/pudhinraj-h-b" },
        ],
      },
      {
        key: "taxiby",
        name: "Taxiby",
        img: "/assets/project-taxiby.jpg",
        w: 1200,
        h: 675,
        cat: "Play Store & App Store · Mobility",
        year: "2024",
        accent: "#ffa502",
        title: "Solo-Architected Ride-Hailing App with Live Socket Tracking & iOS PiP",
        tagline: "End-to-end ride dispatch, live GPS socket streaming, and iOS Picture-in-Picture.",
        role: "Solo Architect & Release Engineer",
        description:
          "Architected and built Taxiby solo from system design through live production release on both Google Play and the Apple App Store, featuring real-time socket ride tracking and native iOS Picture-in-Picture live location viewing.",
        highlights: [
          "Architected and built 100% solo across mobile client, real-time sockets, and store releases.",
          "Implemented native iOS Picture-in-Picture (PiP) live ride tracking via Swift platform channels.",
          "Engineered bidirectional live socket tracking for real-time driver dispatch and rider ETAs.",
          "Shipped to both Google Play and the App Store with 100+ installs.",
        ],
        techStack: ["Flutter", "Dart", "Swift (iOS PiP)", "Kotlin", "WebSockets", "Play Console", "App Store Connect"],
        stats: { label: "Store Traction", value: "100+ Installs" },
        links: [
          { label: "Google Play", url: "https://play.google.com", primary: true },
          { label: "App Store", url: "https://apple.com/app-store" },
        ],
      },
      {
        key: "talkpay",
        name: "TalkPay",
        img: "/assets/project-talkpay.svg",
        w: 1200,
        h: 800,
        cat: "Play Store · Native Kotlin",
        year: "2024",
        accent: "#1e90ff",
        title: "Native Kotlin Caller ID & Telephony App with Ad Monetization",
        tagline: "Truecaller-style real-time caller identification, overlays, and Play Store growth.",
        role: "Native Android Engineer",
        description:
          "Built and shipped TalkPay natively in Kotlin for Android — a caller ID and call management utility featuring real-time incoming call overlays, local contact indexing, and integrated ad monetization on Google Play.",
        highlights: [
          "Engineered natively in Kotlin using Android telephony and system overlay APIs.",
          "Integrated ad monetization and managed Play Console release lifecycle.",
          "Surpassed 500+ installs on the Google Play Store.",
          "Optimized local database lookups for instant caller identification on ring.",
        ],
        techStack: ["Kotlin", "Native Android", "Telephony APIs", "Ad Integration", "Play Console"],
        stats: { label: "Google Play Reach", value: "500+ Installs" },
        links: [
          { label: "Google Play", url: "https://play.google.com", primary: true },
          { label: "GitHub Profile", url: "https://github.com/pudhinhb" },
        ],
      },
      {
        key: "amaramba",
        name: "Amaramba",
        img: "/assets/project-amaramba.svg",
        w: 1200,
        h: 800,
        cat: "International Client · FinTech",
        year: "2025",
        accent: "#9b59b6",
        title: "Stock Market App Delivered End-to-End for International Zimbabwe Client",
        tagline: "Forward-deployed requirement discovery, stakeholder management, and live release.",
        role: "Forward Deployed Mobile Engineer · Webnox Technology",
        description:
          "Delivered Amaramba, a stock market mobile application for a client in Zimbabwe — driving technical discovery, managing requirements and international stakeholders directly, and shipping through to production release.",
        highlights: [
          "Owned client communication, requirement gathering, and stakeholder alignment with Zimbabwe team.",
          "Engineered real-time market data views, interactive stock charts, and secure authentication.",
          "Managed end-to-end iOS and Android release pipelines through App Store Connect and Play Console.",
        ],
        techStack: ["Flutter", "Dart", "REST APIs", "WebSockets", "FinTech", "iOS & Android"],
        stats: { label: "Client Engagement", value: "Zimbabwe (Intl)" },
        links: [
          { label: "Portfolio", url: "https://pudhin.online", primary: true },
          { label: "LinkedIn", url: "https://www.linkedin.com/in/pudhinraj-h-b" },
        ],
      },
      {
        key: "personaplex",
        name: "PersonaPlex",
        img: "/assets/project-personaplex.svg",
        w: 1200,
        h: 800,
        cat: "Voice & Conversational AI",
        year: "2025",
        accent: "#00d2d3",
        title: "Real-Time Voice AI Agent for Natural Human-Like Conversations",
        tagline: "Low-latency conversational AI with fluid turn-taking and natural voice synthesis.",
        role: "AI & Voice Systems Developer",
        description:
          "Built PersonaPlex, a voice AI agent designed for natural, real-time spoken conversations — combining streaming speech pipelines, LLM context engineering, and responsive conversational turn-taking.",
        highlights: [
          "Engineered low-latency real-time voice streaming for natural two-way conversations.",
          "Applied prompt and context engineering to maintain coherent persona memory across turns.",
          "Designed agentic voice workflows suitable for customer onboarding, demos, and interactive assistants.",
        ],
        techStack: ["Voice & Conversational AI", "Generative AI", "AI Agents", "Python", "WebSockets", "Prompt Engineering"],
        stats: { label: "Modality", value: "Real-Time Voice AI" },
        links: [
          { label: "GitHub Profile", url: "https://github.com/pudhinhb", primary: true },
          { label: "LinkedIn", url: "https://www.linkedin.com/in/pudhinraj-h-b" },
        ],
      },
      {
        key: "computer-vision",
        name: "Computer Vision Suite",
        img: "/assets/project-computer-vision.svg",
        w: 1200,
        h: 800,
        cat: "AI / ML · YOLO & Biometrics",
        year: "2025",
        accent: "#ff6b81",
        title: "YOLO Face & Fire/Smoke Detection Models + Biometric Verification",
        tagline: "Custom-trained deep learning vision pipelines for safety hazards and identity auth.",
        role: "AI / ML & Computer Vision Engineer",
        description:
          "Trained, evaluated, and integrated custom YOLO computer vision models for real-time face detection and fire/smoke hazard detection alongside fingerprint biometric verification — building on prior deep learning LiDAR filtering research at Feng Chia University, Taiwan.",
        highlights: [
          "Trained and validated YOLO object-detection models for high-accuracy face detection.",
          "Developed real-time fire and smoke detection pipelines for early safety alerting.",
          "Implemented biometric fingerprint and facial verification workflows for enterprise attendance.",
          "Backed by research experience training deep learning models on adverse-weather LiDAR data (TEEP Taiwan).",
        ],
        techStack: ["YOLO", "Computer Vision", "Deep Learning", "Biometrics", "Python", "Hugging Face", "Model Evaluation"],
        stats: { label: "Vision Stack", value: "YOLO + Biometrics" },
        links: [
          { label: "GitHub Profile", url: "https://github.com/pudhinhb", primary: true },
          { label: "LinkedIn", url: "https://www.linkedin.com/in/pudhinraj-h-b" },
        ],
      },
      {
        key: "ai-ecommerce",
        name: "AI E-Commerce",
        img: "/assets/project-ai-ecommerce.svg",
        w: 1200,
        h: 800,
        cat: "Generative AI · Retail Tech",
        year: "2025",
        accent: "#feca57",
        title: "AI-Powered Shopping Experience & Generative Virtual Try-On",
        tagline: "Interactive virtual try-on and intelligent AI product discovery for modern commerce.",
        role: "Flutter & Generative AI Developer",
        description:
          "Engineered AI-driven e-commerce capabilities combining intelligent shopping assistance with generative virtual try-on, enabling users to visualize apparel fit and discover tailored products effortlessly.",
        highlights: [
          "Integrated generative virtual try-on workflows for realistic product and apparel visualization.",
          "Built AI shopping features to streamline discovery, recommendations, and buyer confidence.",
          "Prototyped rapidly using modern AI-assisted engineering and clean cross-platform mobile UX.",
        ],
        techStack: ["Generative AI", "Computer Vision", "Flutter", "Python", "REST APIs", "AI Agents"],
        stats: { label: "Core Capability", value: "Virtual Try-On" },
        links: [
          { label: "GitHub Profile", url: "https://github.com/pudhinhb", primary: true },
          { label: "Portfolio", url: "https://pudhin.online" },
        ],
      },
    ],
  },

  /* ---- BIG ROBOT section (The Mind / Technology Thinking) ---- */
  bigRobot: {
    labels: { left: "Founding & Forward Deployed Engineer", right: "Flutter · AI Agents · SaaS" },
    eyebrow: "( 05 · The Mind )",
    titleLines: ["I turn client problems", "into shipped products."],
    description:
      "Taking MVPs from technical discovery and system design to live Google Play, App Store, and SaaS release across 10+ client and product builds.",
    hint: "Scroll to move through the ideas.",

    techIdeas: [
      {
        no: "01",
        title: "Founding & Forward Deployed Ownership",
        description:
          "Driving technical discovery, requirement gathering, POCs, and greenfield MVP architecture directly with domestic and international clients.",
        tags: ["Greenfield MVPs", "End-to-End SDLC", "Technical Discovery", "System Design", "Client Management", "POCs & Demos"],
      },
      {
        no: "02",
        title: "Applied AI, Vision & Voice Agents",
        description:
          "Training and shipping YOLO vision models (face, fire/smoke), biometrics, adverse-weather LiDAR deep learning, virtual try-on, and real-time voice AI.",
        tags: ["Deep Learning", "Computer Vision", "YOLO", "Voice AI", "Biometrics", "Hugging Face", "Python"],
      },
      {
        no: "03",
        title: "Flutter, Native Mobile & SaaS Backends",
        description:
          "Engineering production iOS & Android apps, published pub.dev SDKs, Next.js web portals, custom Dart backends, and real-time WebSocket systems.",
        tags: ["Flutter", "Dart Backend", "Kotlin", "Swift", "Next.js", "WebSockets", "REST APIs", "Supabase"],
      },
      {
        no: "04",
        title: "AI-Assisted Velocity & Secure Delivery",
        description:
          "Prototyping fast and automating workflows with Claude Code, Google Antigravity, and AI agents — backed by CI/CD, store release pipelines, and cyber security.",
        tags: ["Claude Code", "Google Antigravity", "AI Agents", "CI/CD", "Play Console", "App Store Connect", "Cyber Security"],
      },
    ],
  },

  /* ---- EDITORIAL / SKILLS section (The Method & Core Skills) ---- */
  editorial: {
    eyebrow: "( 06 · The Method )",
    statement: ["Ownership is my craft.", "AI velocity is my engine."],
    note: "End-to-end product engineering from client discovery and system architecture to AI-accelerated shipping.",
    skills: {
      title: "Core Skills",
      groups: [
        {
          name: "Founding & Customer",
          items: [
            "Greenfield MVP & Product Ownership",
            "System Design & Solution Architecture",
            "Technical Discovery & Scoping",
            "Client & Stakeholder Management",
            "POCs, Demos & Go-to-Market",
          ],
        },
        {
          name: "AI / ML",
          items: [
            "Deep Learning & Model Training",
            "Computer Vision & YOLO",
            "Voice & Conversational AI",
            "Biometrics & Generative AI",
            "Hugging Face & Python",
          ],
        },
        {
          name: "Engineering",
          items: [
            "Flutter & Dart",
            "Kotlin & Swift",
            "Next.js & SaaS",
            "Dart Backend & WebSockets",
            "REST APIs & SDK Development",
            "Firebase & Supabase",
          ],
        },
        {
          name: "AI-Assisted Dev",
          items: [
            "Claude Code & Google Antigravity",
            "Cursor, Copilot, ChatGPT & Gemini",
            "AI Agents & Agentic Workflows",
            "Prompt & Context Engineering",
            "Workflow Automation & RPA",
          ],
        },
        {
          name: "Deployment & Security",
          items: [
            "CI/CD & Release Management",
            "Play Console & App Store Connect",
            "Git & Networking (CCNA)",
            "Cyber Security & Kali Linux",
          ],
        },
      ],
    },
    mindset: {
      title: "Discover → Architect → Accelerate → Ship",
      lines: [
        "I partner directly with clients to turn raw problems into scoped MVPs.",
        "I architect clean Flutter apps, Dart backends, SDKs, and AI pipelines.",
        "I leverage Claude Code, Antigravity, and AI agents for rapid iteration.",
        "And I own live releases across Google Play, the App Store, pub.dev, and web.",
      ],
    },
    exploring: {
      title: "Experience & Credentials",
      items: [
        "Software Engineer (Flutter & AI) · Webnox Technology (Feb 2025 – Present)",
        "Software Engineer Intern (Flutter) · Quasar Insight (Feb – Dec 2024)",
        "Deep Learning Research Intern · Feng Chia University, Taiwan (TEEP, Sep 2023)",
        "B.Tech CSE (Networking & Cyber Security) · Vel Tech R&D Institute (2020 – 2024)",
        "Certified: Azure AI-900 · Cisco CCNAv7 & Cyber Security · PCAP Python · Mendix",
      ],
    },
    ending: {
      lines: ["Client problems.", "Fast prototypes.", "Shipped products."],
      note: `${expYears} years · 10+ shipped MVPs · Ready for Founding & Forward Deployed roles.`,
    },
  },

  /* ---- SMALL ROBOT section ---- */
  smallRobot: {
    eyebrow: "( 06 · Still Curious )",
    titleLines: ["Always prototyping", "the next breakthrough."],
    description:
      "Evaluating emerging AI frameworks, agentic workflows, and models before putting them to work in production.",
    note: "Move your cursor · it follows",
  },

  /* ---- FOOTER ---- */
  footer: {
    eyebrow: "( 07 · Contact )",
    headline: ["Let’s ship", "your next product."],
    line: "Ready to bring end-to-end ownership to a Founding Engineer, Forward Deployed Engineer, or Flutter & AI Developer role.",
    email: "hbpudhinraj@gmail.com",
    emailLabel: "Say hello",
    columns: [
      {
        title: "Sections",
        items: [
          { label: "Hero", href: "#top" },
          { label: "Creative", href: "#work" },
          { label: "About", href: "#section-03" },
          { label: "Selected Works", href: "#projects" },
          { label: "The Mind", href: "#think" },
        ],
      },
      {
        title: "Connect",
        items: [
          { label: "pudhin.online", href: "https://pudhin.online" },
          { label: "GitHub", href: "https://github.com/pudhinhb" },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/pudhinraj-h-b" },
          { label: "pub.dev Package", href: "https://pub.dev/packages/temp_mail_blocker" },
          { label: "+91 7397018864 · Coimbatore, TN", href: "tel:+917397018864" },
        ],
      },
    ],
    social: [
      { label: "Website", href: "https://pudhin.online" },
      { label: "GitHub", href: "https://github.com/pudhinhb" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/pudhinraj-h-b" },
      { label: "pub.dev", href: "https://pub.dev/packages/temp_mail_blocker" },
    ],
    legal: "© 2026 H B Pudhinraj",
    note: "Founding & Forward Deployed Engineer · Flutter & AI",
    backToTop: "Back to top",
  },

  /* About Me chapter */
  about: {
    boxes: {
      who: { title: "Who I Am", sub: "H B Pudhinraj — Founding & Forward Deployed Engineer." },
      what: { title: "What I Do", sub: "10+ Shipped MVPs · Flutter & AI · SaaS & SDKs" },
      think: { title: "How I Think", sub: "Discovery · System Design · AI Velocity · Release" },
    },
    views: {
      who: {
        eyebrow: "01 — Who I Am",
        head: "H B Pudhinraj",
        text: `I turn client problems into shipped products. Flutter and AI Developer with ${expYears} years of experience taking MVPs from technical discovery and system design to live release across 10+ projects, including international clients. I use Claude Code, Google Antigravity, and AI agents to prototype fast and automate manual work — with a published pub.dev package and live apps on Google Play and the App Store.`,
      },
      what: {
        eyebrow: "02 — What I Do",
        head: "Problems Into Shipped Products.",
        text: "End-to-end ownership across greenfield MVPs, Flutter (iOS & Android), Kotlin, Swift, Next.js, Dart backends, REST APIs & SDKs, YOLO computer vision, biometrics, and real-time voice AI.",
      },
      think: {
        eyebrow: "03 — How I Think",
        head: "Discovery to Live Release",
        text: "Direct client discovery, clean solution architecture, AI-accelerated prototyping with Claude Code & Antigravity, and full release ownership across Play Console and App Store Connect.",
      },
    },
  },
};
