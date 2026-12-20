// All site content lives here — edit text, links and projects in one place.
// Source of truth: the résumé (d:\Resume building\twoPageresume.txt).
import whizzThumb from "./assets/Wizz.webp";
import whizzCover from "./assets/TW.webp";
import whizzVideo from "./assets/v2.mp4";

export const profile = {
  name: "Darshan P Adithya",
  first: "Darshan",
  role: "Software Engineer",
  focus: "Full-Stack & Systems Architecture",
  company: "Flatworld Solutions",
  location: "Bengaluru, India",
  email: "darshanpadithya@gmail.com",
  github: "https://github.com/darshanpadithya",
  linkedin: "https://www.linkedin.com/in/darshanpadithya",
  resume: `${process.env.PUBLIC_URL}/Darshan_P_Adithya_Resume.pdf`,
  pitch:
    "I design and build end-to-end systems — architecture, backend, frontend and the automation that ties them together — and I measure success in real impact.",
};

// Headline numbers — every one comes straight from the résumé.
export const impact = [
  { value: 90, suffix: "%", label: "faster mortgage-workflow execution after I re-engineered it" },
  { value: 80, suffix: "%", label: "less manual effort with SNAP, the platform I built solo" },
  { value: 15, suffix: "+ hrs", label: "saved per user, every single week" },
  { value: 6, from: 580, prefix: "Top ", suffix: "", label: "of 580+ teams nationwide — Sopra Steria national finalist" },
];

export const experience = [
  {
    company: "Flatworld Solutions",
    place: "Bengaluru",
    roles: [
      { title: "Associate Software Engineer", when: "Aug 2025 — Present" },
      { title: "Software Engineering Intern", when: "Feb 2025 — Jul 2025" },
    ],
    current: true,
    points: [
      ["Re-engineered mortgage-processing workflows — ", "90% faster", " execution via parallel processing, intelligent caching and database optimisation."],
      ["Independently built ", "SNAP", " on the ICE Encompass SDK: 80% less manual effort (15+ hrs/week per user) and 40% faster processing."],
      ["Developed production backend services for ", "M-Suite", ", an enterprise Loan Origination System on .NET 8, SQL Server, Redis and Azure AI."],
      ["Removed processing bottlenecks and optimised resource usage — better ", "performance, scalability and cost", "."],
      ["Own features ", "end to end", ": requirements, system design, build, testing, deployment and production support."],
    ],
    tags: [".NET 8", "C#", "Node.js", "SQL Server", "Redis", "Azure AI"],
  },
  {
    company: "Bharat Electronics Limited (BEL)",
    place: "India",
    roles: [{ title: "Software Engineering Intern", when: "Nov 2024 — Feb 2025" }],
    points: [
      ["Engineered a secure, ", "fully offline Generative AI", " application that summarises classified defence documents — confidential analysis with no internet connectivity."],
    ],
    tags: ["Generative AI", "Offline / air-gapped", "Security"],
  },
  {
    company: "AICTE TechSaksham — Microsoft & SAP",
    place: "India",
    roles: [{ title: "Developer Intern", when: "Dec 2024" }],
    points: [
      ["Built an AI facial-recognition attendance system with ", "98% accuracy", " and verification in under 2 seconds."],
    ],
    tags: ["Python", "OpenCV", "dlib"],
  },
];

/*
  Projects. `visual` picks an animated illustration (see Visuals.js) for work
  that has no public screenshots. `private` marks enterprise code.
*/
export const projects = [
  {
    id: "snap",
    featured: true,
    title: "SNAP",
    subtitle: "Simplified Navigation & Automation Platform",
    kind: "Enterprise automation",
    org: "Flatworld Solutions",
    summary:
      "A mortgage-operations platform I architected and built single-handedly — integrating ICE Encompass with internal tools so loan teams stop doing repetitive work by hand. It ships with a guided demo mode, so anyone can explore it without an account.",
    metrics: [
      { v: "80%", l: "less manual effort" },
      { v: "15+ hrs", l: "saved / user / week" },
      { v: "40%", l: "faster processing" },
    ],
    features: [
      "Designed and built the whole platform solo — architecture, backend, frontend and deployment",
      "Built-in guided demo mode that walks a first-time user through the product automatically",
      "Automated document management, field operations and Encompass loan workflows through SDK integration",
      "Backend services and REST API integrations that connect operational workflows across teams",
    ],
    tech: ["Node.js", "Express.js", "REST APIs", "ICE Encompass SDK", "PostgreSQL"],
    visual: "snap",
    accent: "#3EB489",
    badge: "Guided demo mode",
    demo: "https://snapengine.msuiteai.com/",
  },
  {
    id: "msuite",
    featured: true,
    title: "M-Suite",
    subtitle: "Enterprise Loan Origination System",
    kind: "Enterprise backend",
    org: "Flatworld Solutions",
    summary:
      "A production Loan Origination System for mortgage lending. I build the high-performance backend services behind its high-throughput workflows.",
    metrics: [
      { v: ".NET 8", l: "service platform" },
      { v: "Redis", l: "caching layer" },
      { v: "Azure AI", l: "intelligence" },
    ],
    features: [
      "High-performance backend services for high-throughput mortgage workflows",
      "Improved scalability, reliability and response times",
      "Delivered features across the full lifecycle: design, build, deployment, production support and ongoing optimisation",
    ],
    tech: [".NET 8", "ASP.NET Core", "SQL Server", "Azure AI", "Redis", "Docker"],
    visual: "msuite",
    accent: "#7C9CFF",
    private: true,
    badge: "Private · enterprise",
    site: "https://www.msuite.ai/",
    privateNote: "The product site shows what M-Suite does. The code belongs to my employer, so it isn't public — happy to walk through the architecture and my part in it.",
  },
  {
    id: "quickhop",
    featured: true,
    title: "QuickHop",
    subtitle: "Real-time campus bike-pooling",
    kind: "Real-time platform · IEEE",
    org: "Published at IEEE ETCC 2025",
    summary:
      "A real-time bike-pooling platform for campuses: WebSocket ride matching, live GPS tracking and Google Maps — published as an IEEE conference paper.",
    metrics: [
      { v: "−35%", l: "rider wait time" },
      { v: "+40%", l: "ride acceptance" },
      { v: "IEEE", l: "ETCC 2025 paper" },
    ],
    features: [
      "WebSocket-based ride matching with live GPS tracking",
      "Proximity-based matching algorithm I designed — 35% shorter waits, 40% more rides accepted",
      "Google Maps integration across a React Native app and a Node.js backend",
      "Published: “QuickHop: WebSocket-Based Campus Bike Pooling”, IEEE ETCC 2025",
    ],
    tech: ["React Native", "Node.js", "Express.js", "WebSocket", "MongoDB", "Google Maps API"],
    visual: "quickhop",
    accent: "#E3B35B",
    badge: "IEEE ETCC 2025",
    paper: "", // ← paste the IEEE Xplore link here to show a "Read the paper" button
  },
  {
    id: "genai",
    hook: "Built for BEL · Defence",
    stat: "100% offline",
    teaser:
      "Classified defence documents can't touch the cloud — so I made GenAI run with no internet at all.",
    title: "Offline GenAI Summariser",
    subtitle: "GenAI for documents that can never touch the internet",
    kind: "Generative AI · Defence",
    org: "Bharat Electronics Limited",
    summary:
      "BEL needed GenAI for defence work — but classified documents can't be sent to a cloud AI, and the systems handling them are air-gapped. So I built a summariser that runs entirely on local hardware: secure analysis of classified material, with zero network access.",
    metrics: [
      { v: "0", l: "internet needed" },
      { v: "GenAI", l: "fully offline" },
    ],
    features: [
      "The requirement: GenAI summarisation for classified defence documents, with no internet at any point",
      "The model runs fully on local hardware — nothing is sent to an external AI service",
      "Turns long classified documents into concise summaries for faster, confidential analysis",
      "Built during my Software Engineering internship at Bharat Electronics Limited (BEL), a defence PSU",
    ],
    tech: ["Generative AI", "Offline / air-gapped", "Security"],
    visual: "genai",
    accent: "#B98CFF",
    private: true,
  },
  {
    id: "face",
    hook: "AICTE TechSaksham · Microsoft & SAP",
    stat: "98% accuracy",
    teaser:
      "Look at the camera, get marked present in under 2 seconds. No roll-call, no proxies.",
    title: "Face-ID Attendance",
    subtitle: "Attendance without roll-call — or proxies",
    kind: "Computer vision",
    org: "AICTE TechSaksham — Microsoft & SAP",
    summary:
      "My project for AICTE TechSaksham — a skills programme by Microsoft & SAP with AICTE. Roll-call wastes class time and invites proxy attendance, so I built a system that recognises each student on camera and marks them present automatically: under two seconds, 98% accuracy.",
    metrics: [
      { v: "98%", l: "accuracy" },
      { v: "<2 s", l: "verification" },
      { v: "Open", l: "source on GitHub" },
    ],
    features: [
      "Live recognition with colour coding — red while detecting, green once a registered face is matched",
      "Register new students by capturing their face straight from the camera",
      "Automatic attendance logs with timestamps, exported to CSV with pandas",
      "Desktop UI in Tkinter: take attendance, view registered faces, browse logs",
      "98% accuracy with sub-2-second verification — built during AICTE TechSaksham (Microsoft & SAP)",
    ],
    tech: ["Python", "OpenCV", "dlib", "face_recognition", "Tkinter", "pandas"],
    visual: "face",
    accent: "#5BB8E3",
    link: "https://github.com/darshanpadithya/face-recognition-attendance-management",
  },
  {
    id: "nimble",
    hook: "Used across my college",
    stat: "Gemini + GPT + more",
    teaser:
      "One question, every AI answering side by side — with expert prompts that make every answer better.",
    title: "Nimble",
    subtitle: "Ask once. Get answers from every AI.",
    kind: "AI mobile app",
    org: "Used by my college mates",
    summary:
      "Most people get mediocre answers from AI because they write vague prompts — and then copy the same question into Gemini, GPT and others one by one. Nimble fixes both: tap a keyword and it becomes a detailed expert prompt, sent to multiple AI models at once so you compare their answers side by side.",
    metrics: [
      { v: "Multi-AI", l: "one question, many models" },
      { v: "23", l: "expert prompt templates" },
      { v: "Campus", l: "used across my college" },
    ],
    features: [
      "One question fans out to multiple AI APIs (Gemini, GPT and more) — compare answers side by side",
      "23 expert prompt templates — In-Depth Analysis, Literature Review, Pros and Cons, Step-by-Step Solution…",
      "Better prompts, better answers: each keyword expands into a structured, multi-part prompt",
      "Save your own keywords on-device; sign-in with Firebase Auth and Firestore profiles",
      "Adopted by classmates for assignments, exam prep and research",
    ],
    tech: ["React Native", "Expo", "Gemini API", "OpenAI API", "Firebase Auth", "Firestore"],
    visual: "nimble",
    accent: "#F28C5B",
    link: "https://github.com/darshanpadithya/Nimble-Revolutionizing-Prompt-Management-with-AI",
  },
  {
    id: "whizz",
    pos: "0% 0%",
    hook: "Includes a video tour",
    stat: "Front-end",
    teaser:
      "A cinematic travel site: find a destination, pick a stay and pay — all in one flow.",
    title: "Whizz Travel",
    subtitle: "Plan the whole trip in one flow",
    kind: "Website",
    org: "Personal project",
    summary:
      "A travel booking website to explore destinations, choose hotels and go straight through to payment.",
    thumb: whizzThumb,
    cover: whizzCover,
    video: whizzVideo,
    features: [
      "Destination discovery with detailed information",
      "Integrated payment gateway for secure transactions",
      "Contact flow for support and enquiries",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/darshanpadithya/Whizz-TravelWebsite",
    accent: "#5BB8E3",
  },
  {
    id: "opticapture",
    hook: "College project · Theft detection",
    stat: "24 h → 1 reel",
    teaser:
      "CCTV that records only when something moves, then cuts the day into one short reel. Theft review in minutes.",
    title: "OptiCapture",
    subtitle: "Smart CCTV: review a whole day in minutes",
    kind: "Computer vision · Security",
    org: "College mini-project",
    summary:
      "CCTV records 24 hours a day, but after a theft or break-in someone has to scrub through hours of empty footage. OptiCapture records only when something moves, then stitches the day's clips into one short reel — so you review just the moments that matter.",
    metrics: [
      { v: "Motion", l: "triggered recording" },
      { v: "1 reel", l: "per day to review" },
      { v: "~2 s", l: "auto-stop after stillness" },
    ],
    features: [
      "Real-time motion detection with OpenCV frame differencing and contour analysis",
      "Starts a clip the instant motion appears; stops after ~2 seconds of stillness",
      "Every evening, all clips are automatically combined into a single daily reel",
      "A continuous backup recording runs alongside, so nothing is ever lost",
      "Built for theft and intrusion review — far less storage, far less time watching",
    ],
    tech: ["Python", "OpenCV", "AWS"],
    visual: "opticapture",
    link: "https://github.com/darshanpadithya/OptiCapture",
    accent: "#3EB489",
  },
  {
    id: "built-mate",
    hook: "Android app · Firebase",
    stat: "9 categories",
    teaser:
      "Cement, bricks, roofing and 6 more categories in one app — ordered and tracked live.",
    title: "Built Mate",
    subtitle: "Construction materials, one tap away",
    kind: "Mobile app",
    org: "Personal project",
    summary:
      "Buying construction materials means calling supplier after supplier. Built Mate puts nine material categories — wood, bricks, cement, roofing, glass and more — in one app, with a cart and real-time orders.",
    metrics: [
      { v: "9", l: "material categories" },
      { v: "Live", l: "orders via Firebase" },
      { v: "Android", l: "React Native app" },
    ],
    features: [
      "Browse 9 categories: wood, fencing, siding, ladders, bricks, cement, roofing, hardware, glass",
      "Cart, order flow and multiple payment options",
      "Firebase Authentication and a real-time database for users and orders",
      "Bottom-tab navigation across Home, Cart and Contact",
    ],
    tech: ["React Native", "Firebase", "Android Studio"],
    visual: "buildmate",
    link: "https://github.com/darshanpadithya/Building_mate",
    accent: "#E3B35B",
  },
];

export const projectIndex = (id) => projects.findIndex((p) => p.id === id);

export const skills = [
  { label: "Architecture", items: ["System Design", "Microservices", "Distributed Systems", "Event-Driven Architecture", "SOLID", "DSA"] },
  { label: "Backend & APIs", items: ["Node.js", "Express.js", "C# / .NET", "ASP.NET Core", "REST APIs", "WebSockets"] },
  { label: "Frontend & mobile", items: ["React", "Next.js", "React Native", "Tailwind CSS", "HTML / CSS"] },
  { label: "Data & caching", items: ["SQL Server", "PostgreSQL", "MongoDB", "Redis", "Firebase"] },
  { label: "Cloud & DevOps", items: ["Microsoft Azure", "Docker", "Azure DevOps", "CI/CD", "AWS"] },
  { label: "Languages", items: ["JavaScript", "C#", "Java", "Python"] },
]

// What I do best — each speciality points at the project that proves it.
export const specialities = [
  {
    title: "Architecture & backend",
    line: "I design systems end to end — services, APIs, data and caching — then build them to hold up in production.",
    skills: ["System design", "Microservices", "Node.js", "C# / .NET", "SQL"],
    proof: "msuite",
  },
  {
    title: "Full-stack products",
    line: "Database to pixel: React, React Native and Next.js front-ends on top of backends I design myself.",
    skills: ["React", "React Native", "Node.js", "WebSockets", "MongoDB"],
    proof: "quickhop",
  },
  {
    title: "Automation & AI",
    line: "I find the hours people lose to manual work and give them back — with workflow automation, vision and LLMs.",
    skills: ["Workflow automation", "Integrations", "Generative AI", "Multi-LLM"],
    proof: "snap",
  },
]

export const recognition = [
  {
    big: "1 / 6",
    title: "National Finalist",
    org: "Sopra Steria International Student Challenge",
    when: "Jan 2025",
    text: "One of 6 teams chosen from 580+ nationwide to represent India; presented to 12 industry experts and commended for technical depth.",
  },
  {
    big: "IEEE",
    title: "Published author",
    org: "ETCC 2025 — conference publication",
    when: "Jun 2025",
    text: "“QuickHop: WebSocket-Based Campus Bike Pooling” — real-time ride matching with WebSockets, GPS tracking and proximity matching.",
  },
  {
    big: "8.96",
    title: "B.E. Information Science",
    org: "SJB Institute of Technology, Bengaluru",
    when: "Sep 2025",
    text: "Bachelor of Engineering in Information Science and Engineering — CGPA 8.96 / 10.",
  },
  {
    big: "150",
    title: "Best Assets & Game Design",
    org: "Gameathon 6.0",
    when: "Dec 2023",
    text: "Won the award among 150 competing teams nationwide.",
  },
];

// "Why me" — every claim backed by something you can click.
export const reasons = [
  {
    title: "I ship measurable impact",
    text: "Re-engineered production mortgage workflows to run 90% faster. I measure success in hours saved, not lines written.",
    proof: { label: "Experience", href: "#experience" },
  },
  {
    title: "I architect and own it end to end",
    text: "I designed and built SNAP alone — requirements, architecture, backend, frontend, deployment and support. Hand me a problem, not a ticket.",
    proof: { label: "SNAP", project: "snap" },
  },
  {
    title: "Real enterprise experience",
    text: "Production services for an enterprise Loan Origination System — real users, real money, real uptime requirements.",
    proof: { label: "M-Suite", project: "msuite" },
  },
  {
    title: "Research-grade thinking",
    text: "My matching algorithm for QuickHop cut wait times 35% — and the work was published at an IEEE conference.",
    proof: { label: "QuickHop", project: "quickhop" },
  },
  {
    title: "Proven under pressure",
    text: "Selected as 1 of 6 teams from 580+ to represent India at the Sopra Steria International Student Challenge.",
    proof: { label: "Recognition", href: "#recognition" },
  },
  {
    title: "Range beyond the backend",
    text: "Offline GenAI for defence, 98%-accurate face recognition, a multi-AI app my classmates use, smart CCTV — I learn whatever the problem needs.",
    proof: { label: "More builds", href: "#more" },
  },
];
