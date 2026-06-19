// All site content. 

export const PROFILE = {
  name: "Ilsa Maryam",
  tagline: "Software engineer developing full-stack AI products and next-gen VR navigation",
  email: "ilsamaryamkhan@gmail.com",
  linkedin: "https://www.linkedin.com/in/ilsa-maryam-khan-5893032a1",
  github: "https://github.com/ilsamaryamkhan",
  aboutLeft:
    "I'm Ilsa, a software engineering student at GIKI building across the full stack — from AI and computer vision to XR navigation research.",
  aboutRight1:
    "I ship real products for real clients: AI proctoring platforms, computer-vision pipelines, and cross-platform mobile apps. Right now I'm researching VR/AR teleportation at the University of Calgary through a Mitacs Globalink internship.",
  aboutRight2:
    "Beyond code, I lead tech communities — running hackathons, workshops, and the industry bridges that connect my campus to the people building what's next.",
};

export type SkillGroup = { label: string; items: string[] };

export const SKILL_GROUPS: SkillGroup[] = [
  { label: "Programming", items: ["Python", "JavaScript", "TypeScript", "C++", "C#", "SQL", "HTML/CSS"] },
  { label: "Frontend & Mobile", items: ["React.js", "Next.js", "React Native", "Tailwind CSS", "Figma", "WordPress", "Webflow"] },
  { label: "Backend & APIs", items: ["Node.js", "Flask", "Fastify", "Django", "Prisma", "Socket.io", "JWT Auth", "REST APIs"] },
  { label: "AI/ML & Computer Vision", items: ["TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "YOLO", "MediaPipe"] },
  { label: "Databases & DevOps", items: ["PostgreSQL", "MongoDB", "Firebase", "Git", "Linux", "CI/CD", "Agile/Scrum"] },
  { label: "Core Expertise", items: ["Full-Stack Development", "Machine Learning", "Computer Vision", "HCI", "XR (AR/VR)", "Real-Time Systems", "Graph Theory & Algorithms", "IoT Prototyping"] },
];

export type Work = {
  role: string;
  org: string;
  location: string;
  dates: string;
  bullets: string[];
};

export const WORK: Work[] = [
  {
    role: "Mitacs Globalink Research Intern — XR Navigation",
    org: "University of Calgary",
    location: "Calgary, Canada",
    dates: "Jun 2026 — Present",
    bullets: [
      "Selected for a competitive Mitacs Globalink internship to research teleportation and navigation techniques for complex VR/AR environments under Prof. Frank Maurer's XR Research Lab.",
      "Researching spatial-temporal navigation for digital-twin environments using Unity, C#, and NLP/LLM-based interaction models, targeting Meta Quest 3 and Varjo XR headsets.",
    ],
  },
  {
    role: "AI Associate",
    org: "atomcamp",
    location: "Part-time",
    dates: "Aug 2025 — Present",
    bullets: [
      "Built two AI-driven products — a live cheating-detection system using Python and computer vision, and \"myAlpath,\" an ML-based personalized learning-roadmap recommender — for real educational clients.",
      "Developed and maintained atomcamp's UK and PK websites on WordPress, managing responsive updates and UI/UX improvements.",
      "Designed AI & Data Science bootcamp curriculum and led workshops, coding competitions, and community events across multiple universities.",
    ],
  },
  {
    role: "UI/UX Designer & Marketing Intern",
    org: "atomcamp PK",
    location: "On-site, Pakistan",
    dates: "Jun 2025 — Aug 2025",
    bullets: [
      "Designed and enhanced B2B and B2C landing pages in Figma, applying HCI and user-centered design principles to improve usability and engagement.",
      "Ran organic social campaigns promoting AI bootcamps, driving outreach and audience growth across both segments.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    org: "ITSOLERA PVT LTD",
    location: "Hybrid, Pakistan",
    dates: "Aug 2024 — Oct 2024",
    bullets: [
      "Built responsive React frontends for two AI-powered applications — a Face Recognition Attendance System and a Live Sports Action Detection System — integrating ML models via APIs in an Agile environment.",
    ],
  },
];

export type Project = {
  num: string;
  name: string;
  category: string;
  dates: string;
  blurb: string;
  stack: string[];
  repo: string;
  images: { col1a: string; col1b: string; col2: string };
};

const base = import.meta.env.BASE_URL;

export const PROJECTS: Project[] = [
  {
    num: "01",
    name: "AI Human Presence Detection",
    category: "AI Proctoring Platform",
    dates: "May — Jun 2026",
    blurb:
      "A full-stack AI proctoring platform for atomcamp Arabia's KSA EdTech clients. A multi-tenant auth system with JWT role access spans admin, proctor, and candidate workflows, while a multi-signal engine fuses in-browser MediaPipe face/liveness detection, keystroke dynamics, paste-pattern analysis, and tab-switch monitoring into one live risk score, persisted to a relational audit log. A Socket.io dashboard gives examiners live visibility across many candidate sessions with automated risk-based reports.",
    stack: ["Next.js", "TypeScript", "Fastify", "PostgreSQL", "Prisma", "JWT Auth", "MediaPipe", "Socket.io"],
    repo: "https://github.com/ilsamaryamkhan/AI-Cheating-Detector",
    images: {
      col1a: `${base}images/projects/proctor-1.webp`,
      col1b: `${base}images/projects/proctor-3.webp`,
      col2: `${base}images/projects/proctor-2.webp`,
    },
  },
  {
    num: "02",
    name: "Intelligent Course Scheduler",
    category: "CSP Timetabling System",
    dates: "Apr — May 2025",
    blurb:
      "A constraint-satisfaction timetable scheduler using backtracking, forward checking, and MRV heuristics — cutting search effort by 45% and hitting a 95% success rate on real GIKI data across 500+ courses and 100+ instructors. The full-stack interface features real-time schedule visualization and an interactive dashboard built for actual usability, not just demonstration.",
    stack: ["TypeScript", "Next.js", "React", "Tailwind CSS"],
    repo: "https://github.com/ilsamaryamkhan/Intelligent-CSP-Based-Timetabling-System",
    images: {
      col1a: `${base}images/projects/scheduler-1.webp`,
      col1b: `${base}images/projects/scheduler-2.webp`,
      col2: `${base}images/projects/scheduler-3.webp`,
    },
  },
  {
    num: "03",
    name: "Medicine Recognition & Sorting",
    category: "Computer Vision App",
    dates: "Apr — May 2025",
    blurb:
      "A computer-vision pipeline using YOLO and OpenCV to detect and classify medicines from images, with custom models trained and fine-tuned in TensorFlow and PyTorch on annotated datasets. Served through a full-stack web app with a React frontend and Flask backend, handling client-server communication and data storage with PostgreSQL.",
    stack: ["Python", "YOLO", "OpenCV", "TensorFlow", "PyTorch", "React", "Flask", "PostgreSQL"],
    repo: "https://github.com/ilsamaryamkhan/AI-Based-Medicine-Recognition-Sorting-Tool",
    images: {
      col1a: `${base}images/projects/medicine-1.webp`,
      col1b: `${base}images/projects/medicine-2.webp`,
      col2: `${base}images/projects/medicine-3.webp`,
    },
  },
  {
    num: "04",
    name: "Movo",
    category: "Women-Only EV Ride-Hailing",
    dates: "May 2026 — Present",
    blurb:
      "A cross-platform (iOS & Android) ride-hailing app for women, with role-based navigation across passenger, rider, and admin, real-time ride matching, and sub-second status sync. GPS and OpenStreetMap's Nominatim API power live address autocomplete, and a custom Haversine-distance fare engine delivers dynamic, distance-based pricing across two vehicle tiers.",
    stack: ["React Native", "Expo", "Firebase", "OpenStreetMap", "Nominatim API"],
    repo: "https://github.com/ilsamaryamkhan/MOVO-Ride-Hailing-APP",
    images: {
      col1a: `${base}images/projects/movo-2.webp`,
      col1b: `${base}images/projects/movo-3.webp`,
      col2: `${base}images/projects/movo-1.webp`,
    },
  },
];

export const MARQUEE_ROW1 = ["m01","m02","m03","m04","m05"].map((n)=>`${base}images/marquee/${n}.webp`);
export const MARQUEE_ROW2 = ["m06","m07","m08","m09","m10"].map((n)=>`${base}images/marquee/${n}.webp`);

export type Community = {
  org: string;
  role: string;
  dates: string;
  highlights: string[];
};

export const COMMUNITY: Community[] = [
  {
    org: "Google Developer Group on Campus, GIKI",
    role: "Head of Outreach & Sponsorships",
    dates: "May 2025 — May 2026",
    highlights: [
      "Led 10+ flagship tech events — speaker sessions with leaders from Microsoft, Vector AI, Silicon Valley, atomcamp & tkxel, AI/voice-agent workshops (Vectorizing AI, Atomizing AI), and the 3-day Mini App Hyperion hackathon with Base.",
      "Brokered industry access for campus: a PTCL HQ industrial visit, an on-campus AI Playground with Vyro/ImagineArt, a Devsinc Data Engineering workshop, and the HackGit Agentic AI Hackathon with GitHub.",
    ],
  },
  {
    org: "Google Developer Group on Campus, GIKI",
    role: "Core Team Member",
    dates: "Nov 2024 — May 2025",
    highlights: [
      "Built an AI chatbot for the official GIKI platform with a 4-person team, architecting conversational flow and backend integration for student query handling.",
      "Co-led flagship events end-to-end — IdeaSprint (hackathon + open-source workshops), HackGit (Agentic AI hackathon with GitHub, Ensemble Tech & PSW), and a Data Engineering workshop — across logistics, speaker outreach, and technical content.",
    ],
  },
  {
    org: "ACM GIKI Student Chapter",
    role: "Executive Member",
    dates: "Oct 2023 — Present",
    highlights: [
      "Rose from volunteer (2023) to member (2024) to Executive (2026), helping run SOFTCOM — GIKI's all-Pakistan flagship — across three editions (2023, 2024, 2025) for the national computing community.",
      "On the organizing team for ICPC, the International Collegiate Programming Contest (2024, 2025, 2026), managing hundreds of teams, and introduced new SOFTCOM modules including hackathon and speed-programming tracks.",
    ],
  },
  {
    org: "Devsinc",
    role: "Campus Ambassador",
    dates: "Feb 2025 — Mar 2026",
    highlights: [
      "Served as the official bridge between Devsinc and GIKI, leading an industry-academia collaboration that brought an online Data Engineering workshop and technical engagement to campus.",
      "Coordinated an exclusive industrial visit to Devsinc's offices, connecting students directly with a leading software house's engineering teams.",
    ],
  },
];
