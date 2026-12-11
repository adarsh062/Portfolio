// ============================================================================
// GLOBAL PORTFOLIO DATA CONFIG
// Edit any details below (Resume link, DSA stats, Projects, Experience, etc.)
// and the changes will automatically update across the entire website.
// ============================================================================

export interface ExperienceItem {
  company: string
  role: string
  timeline: string
  location: string
  liveLinks: { name: string; url: string }[]
  techStack: string[]
  points: string[]
  featured?: boolean
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  category: "AI & GENAI" | "FULL-STACK & BACKEND" | "DATA & ANALYTICS"
  live?: string
  github: string
  techStack: string[]
  summaryPoints: string[]
  image?: string
  featured?: boolean
  hidden?: boolean
}

export interface SkillCategoryItem {
  title: string
  iconKey: "code" | "terminal" | "database" | "cpu" | "cloud" | "book"
  skills: string[]
}

export interface MilestoneItem {
  iconKey: "trophy" | "star" | "code" | "users" | "award" | "layers"
  badge: string
  title: string
  desc: string
  link: string
  linkText: string
}

// ----------------------------------------------------------------------------
// 1. BASIC DETAILS, LINKS & RESUME
// ----------------------------------------------------------------------------
export const PROFILE = {
  firstName: "Adarsh",
  lastName: "Maurya",
  fullName: "Adarsh Maurya",
  initials: "AM",
  profileImage: "/profile.jpg",
  statusBadge: "Open to Full-Stack & SWE Roles",
  footerSubtitle: "Full-Stack & AI Developer · IIIT Bhopal '27",
  aboutSubtitle: "Full-Stack & AI/GenAI Developer · B.Tech CSE, IIIT Bhopal",
  rolePills: [
    { label: "Full-Stack Developer", variant: "primary" as const },
    { label: "Backend & AI/GenAI", variant: "secondary" as const },
    { label: "IIIT Bhopal '27", variant: "outline" as const },
  ],
  heroBio:
    "Computer Science undergraduate at IIIT Bhopal, passionate about Full-Stack Engineering, Backend Systems, and AI/GenAI applications. Building scalable web platforms, low-latency APIs, and production-ready intelligence.",
  aboutBio:
    "I am a Computer Science & Engineering undergraduate at the Indian Institute of Information Technology (IIIT), Bhopal, passionate about Full-Stack Engineering, Backend Architecture, and Applied AI/GenAI roles. I enjoy designing reliable end-to-end systems—from profiling database indexes and building Redis-backed APIs to grounding LLM responses in vector databases.",
  contactHeadlinePrefix: "Let's Build Something",
  contactHeadlineHighlight: "Impactful",
  contactHeadlineSuffix: "Together.",
  contactBio:
    "I am actively open to Software Engineering full-time roles & internships across Full-Stack Development, Backend Systems, and AI/GenAI applications. Reach out via email, phone, or LinkedIn!",
  location: "IIIT Bhopal · Lucknow / Bhopal, India",
  availability: "Available for Relocation & Remote Roles Worldwide",
}

export const LINKS = {
  // Single Resume Drive link used across Sidebar, Hero, About, Education, Contact & Footer
  resume: "https://drive.google.com/drive/folders/1Fi-kajd5yAmFwdkFD--DqwSVqAKiGZI5",
  email: "mauryadarsh9140@gmail.com",
  phoneDisplay: "+91-9918446020",
  phoneHref: "tel:+919918446020",
  whatsapp: "https://wa.me/919918446020",
  whatsappLabel: "WhatsApp (+91 9918446020)",
  github: "https://github.com/adarsh062",
  githubUsername: "adarsh062",
  linkedin: "https://www.linkedin.com/in/adarsh-maurya-640776290/",
  leetcode: "https://leetcode.com/u/EAvlrf5Y0M/",
  codechef: "https://www.codechef.com/users/adarsh_062",
}

// ----------------------------------------------------------------------------
// 2. DSA & COMPETITIVE PROGRAMMING STATS
// ----------------------------------------------------------------------------
export const DSA_STATS = {
  solvedCount: "400+",
  platformsSummary: "LeetCode, CodeChef & GeeksforGeeks",
  platformsShort: "LC, CodeChef, GFG",
  leetcodeRating: "1613",
  leetcodeTop: "Top 16%",
  leetcodeTopFull: "Top 16% Worldwide",
  codechefRating: "1619",
  codechefStars: "3-Star",
  codechefShort: "3★",
  projectsCount: "6+",
  eventsLedCount: "15+",
  clubTeamSize: "30+",
}

// ----------------------------------------------------------------------------
// 3. WHAT I DO (ABOUT SECTION)
// ----------------------------------------------------------------------------
export const WHAT_I_DO = [
  {
    iconKey: "code" as const,
    title: "Full-Stack & Systems Architecture",
    desc: "Designing and deploying production-grade web applications with React.js, Next.js, Node.js, TypeScript, and PostgreSQL with clean REST APIs and containerized Docker workflows.",
  },
  {
    iconKey: "cpu" as const,
    title: "AI & GenAI Applications",
    desc: "Building clinical RAG assistants, vector indexing with ChromaDB, CatBoost diagnostic classifiers, and strictly grounded Gemini LLM workflows with zero hallucinations.",
  },
  {
    iconKey: "database" as const,
    title: "High-Throughput Backends",
    desc: "Optimizing PostgreSQL schemas, implementing Redis caching layers, building Spring Boot microservices on AWS, and reducing query latency and data load sizes.",
  },
]

// ----------------------------------------------------------------------------
// 4. WORK EXPERIENCE
// ----------------------------------------------------------------------------
export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "ARK – Social Impact & Micro-Donation Platform",
    role: "Founding Engineer & Full-Stack Tech Lead",
    timeline: "June 2025 – September 2026",
    location: "Remote",
    liveLinks: [
      { name: "betheark.tech", url: "https://betheark.tech" },
      { name: "betheark.app", url: "https://betheark.app" },
    ],
    techStack: ["React.js", "Next.js", "Node.js", "PostgreSQL", "Supabase", "REST APIs", "Git", "GitHub"],
    points: [
      "Built a micro-donation and social impact platform for 300+ active users to support verified local NGOs and track campaign progress.",
      "Tracked donation button clicks against completed payments to find checkout drop-off points and improve conversion.",
      "Built an admin dashboard showing total funds raised, active vs. inactive donors, and Excel exports for campaign tracking.",
      "Optimized slow PostgreSQL queries using indexes and parallel loading, cutting dashboard data load size by around 80%.",
    ],
    featured: true,
  },
  {
    company: "QuickIntell",
    role: "Full Stack Development Intern",
    timeline: "January 2026 – March 2026",
    location: "Remote",
    liveLinks: [],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "REST APIs", "Docker", "Docker Compose"],
    points: [
      "Built and connected Next.js pages with PostgreSQL REST APIs so client dashboards display updated live records.",
      "Used Docker containers to run services locally and avoid setup mismatches across team members' machines.",
      "Fixed data-fetching and UI bugs so dashboard pages load faster and work smoothly.",
    ],
    featured: false,
  },
]

// ----------------------------------------------------------------------------
// 5. EDUCATION & LEADERSHIP
// ----------------------------------------------------------------------------
export const EDUCATION = {
  badge: "Undergraduate Degree",
  institution: "Indian Institute of Information Technology (IIIT), Bhopal",
  degree: "B.Tech in Computer Science and Engineering",
  duration: "Sept 2023 – June 2027",
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming (OOP)",
    "Database Management Systems (DBMS)",
    "Operating Systems",
    "Computer Networks",
    "System Design",
  ],
  leadership: {
    badge: "Campus Leadership",
    title: "Club Lead, IIIT Bhopal",
    desc: `Led a ${DSA_STATS.clubTeamSize} member student team and organized ${DSA_STATS.eventsLedCount} college events and technical workshops across the institute.`,
  },
  honors: {
    badge: "Academic Honors",
    title: "Top CSE Department Distinctions",
    desc: "Highest marks in CSE department in Entrepreneurship Development; A+ grades in Effective Communication and Soft Skills.",
  },
}

// ----------------------------------------------------------------------------
// 6. PROJECTS (Set hidden: true on any project to hide it from the site)
// ----------------------------------------------------------------------------
export const PROJECTS: ProjectItem[] = [
  {
    id: "medico",
    title: "Medico – Clinical RAG Assistant",
    subtitle: "Evidence-Based AI Medical Textbook Assistant",
    category: "AI & GENAI",
    live: "https://clinical-rag-llm-evidence-synthesiz.vercel.app/",
    github: "https://github.com/adarsh062/Clinical-RAG-LLM-Evidence-Synthesize",
    techStack: ["Python", "Flask", "Gemini API", "ChromaDB", "Vector Search", "SQLite"],
    summaryPoints: [
      "Built an AI medical search assistant, tested by 50+ real medical students, to get quick answers from textbooks instead of searching manually.",
      "Stored and indexed 3,000+ textbook chunks in ChromaDB to retrieve the most relevant passages for any clinical question.",
      "Grounded Gemini API responses strictly in retrieved textbook passages to prevent made-up answers.",
    ],
    image: "/project_medico.jpg",
    featured: true,
  },
  {
    id: "diagheal",
    title: "Diagheal – AI Liver Health Triage Platform",
    subtitle: "Diagnostic Analytics & Clinical Report Summarizer",
    category: "AI & GENAI",
    live: "https://diagheal.vercel.app/",
    github: "https://github.com/adarsh062/Diagheal",
    techStack: ["Next.js", "Python", "FastAPI", "Scikit-learn", "CatBoost", "PostgreSQL", "LLM APIs"],
    summaryPoints: [
      "Built an AI liver health app so users can turn confusing liver function reports into simple, easy-to-read health summaries.",
      "Paired CatBoost classification models with LLM prompts and FastAPI to give early liver risk checks and plain-English explanations.",
      "Stored user inputs and results in PostgreSQL so users can view past health checks anytime.",
    ],
    image: "/project_diagheal.png",
    featured: true,
  },
  {
    id: "shortx",
    title: "ShortX – URL Shortener & Redirection Service",
    subtitle: "High-Throughput Distributed Link Management",
    category: "FULL-STACK & BACKEND",
    github: "https://github.com/adarsh062/ShortX-URL-Shortner",
    techStack: ["Node.js", "Express.js", "Amazon DynamoDB", "PostgreSQL", "Redis", "REST APIs"],
    summaryPoints: [
      "Built a low-latency URL shortening service with REST APIs to convert long URLs into compact links and track clicks.",
      "Added in-memory Redis caching ahead of DynamoDB/PostgreSQL to reduce repeated database lookups.",
      "Configured automated TTL expiration to purge stale links without manual cleanup.",
    ],
    image: "/project_shortx.jpg",
    featured: false,
  },
  {
    id: "hrms",
    title: "HRMS-App – Recruitment & Employee Backend",
    subtitle: "Enterprise Java & Spring Boot Management Service",
    category: "FULL-STACK & BACKEND",
    github: "https://github.com/adarsh062/hmrs-app",
    techStack: ["Java", "Spring Boot", "JPA", "Hibernate", "PostgreSQL", "JUnit 5", "AWS S3", "AWS EC2"],
    summaryPoints: [
      "Built a Human Resource Management backend using Java and Spring Boot to manage job postings and candidate tracking.",
      "Used AWS S3 for resume PDF storage and deployed the backend service on AWS EC2.",
      "Added DTO input validation and JUnit 5 unit tests with PostgreSQL ACID transactions.",
    ],
    featured: false,
  },
  {
    id: "quick-commerce",
    title: "Quick-Commerce Inventory Analytics",
    subtitle: "Retail Out-of-Stock & Discount Pattern Discovery",
    category: "DATA & ANALYTICS",
    github: "https://github.com/adarsh062/quick-commerce-inventory-analytics",
    techStack: ["PostgreSQL", "SQL", "Data Cleaning", "Exploratory Data Analysis (EDA)"],
    summaryPoints: [
      "Set up a PostgreSQL database and cleaned 3,700+ product records by fixing invalid prices, duplicates, and missing values.",
      "Wrote SQL queries to identify high-value out-of-stock items causing lost sales opportunities and analyzed discount patterns.",
    ],
    featured: false,
  },
  {
    id: "influencer-roi",
    title: "Influencer Marketing Performance & Campaign ROI",
    subtitle: "Multi-Format Marketing Conversion Analysis",
    category: "DATA & ANALYTICS",
    github: "https://github.com/adarsh062/Marketing-Performance-Campaign-ROI-Analysis",
    techStack: ["MS Excel", "SQL Server (T-SQL)", "Power BI (DAX)", "Python (YouTube Data API v3, Pandas)"],
    summaryPoints: [
      "Evaluated 100+ creators across 3 campaign formats to measure audience engagement, conversion performance, and marketing ROI.",
      "Built interactive Power BI and Excel reports to identify high-performing marketing channels.",
    ],
    featured: false,
    hidden: true,
  },
  {
    id: "imagify",
    title: "Imagify – AI Image Generation App",
    subtitle: "Full-Stack Text-to-Image Generation SaaS",
    category: "AI & GENAI",
    live: "https://imagify-5-h5iu.onrender.com",
    github: "https://github.com/adarsh062/imagify",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js (MERN)", "ClipDrop API"],
    summaryPoints: [
      "Built a full-stack text-to-image generation web app using MERN stack and external image generation APIs.",
      "Enabled interactive credit balance tracking, prompt history, and responsive image downloads.",
    ],
    image: "/project_imagify.png",
    featured: false,
  },
]

// ----------------------------------------------------------------------------
// 7. TECHNICAL SKILLS
// ----------------------------------------------------------------------------
export const SKILL_CATEGORIES: SkillCategoryItem[] = [
  {
    title: "Programming Languages",
    iconKey: "code",
    skills: ["C++", "Python", "Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Frontend Engineering",
    iconKey: "terminal",
    skills: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend & REST APIs",
    iconKey: "database",
    skills: ["Node.js", "Express.js", "FastAPI", "Flask", "Spring Boot", "REST APIs"],
  },
  {
    title: "AI & GenAI Systems",
    iconKey: "cpu",
    skills: ["Retrieval-Augmented Generation (RAG)", "LLM APIs", "ChromaDB", "Vector Search", "Prompt Engineering", "Scikit-learn", "CatBoost"],
  },
  {
    title: "Databases, Cloud & DevOps",
    iconKey: "cloud",
    skills: ["PostgreSQL", "MySQL", "Amazon DynamoDB", "Redis", "Docker", "AWS S3", "AWS EC2", "CI/CD", "Git", "GitHub"],
  },
  {
    title: "Computer Science Fundamentals",
    iconKey: "book",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks", "System Design"],
  },
]

// ----------------------------------------------------------------------------
// 8. ACHIEVEMENTS & MILESTONES
// ----------------------------------------------------------------------------
export const MILESTONES: MilestoneItem[] = [
  {
    iconKey: "trophy",
    badge: "Competitive Programming",
    title: `LeetCode ${DSA_STATS.leetcodeRating} · ${DSA_STATS.leetcodeTop} Globally`,
    desc: `Achieved a ${DSA_STATS.leetcodeRating} contest rating on LeetCode, placing in the ${DSA_STATS.leetcodeTop.toLowerCase()} of competitive programmers globally, with consistent problem solving in dynamic programming, trees, and graphs.`,
    link: LINKS.leetcode,
    linkText: "LeetCode Profile",
  },
  {
    iconKey: "star",
    badge: "Contest Rating",
    title: `CodeChef ${DSA_STATS.codechefRating} · ${DSA_STATS.codechefStars} Coder`,
    desc: `Consistently performed in rated contests on CodeChef, achieving a peak rating of ${DSA_STATS.codechefRating} (${DSA_STATS.codechefStars} division).`,
    link: LINKS.codechef,
    linkText: "CodeChef Profile",
  },
  {
    iconKey: "code",
    badge: "Algorithmic Rigor",
    title: `${DSA_STATS.solvedCount} DSA Problems Solved`,
    desc: `Demonstrated strong algorithmic foundations across ${DSA_STATS.platformsSummary}, focusing on optimal time & space complexity.`,
    link: LINKS.leetcode,
    linkText: "View Solutions",
  },
  {
    iconKey: "users",
    badge: "Campus Leadership",
    title: EDUCATION.leadership.title,
    desc: `Led a ${DSA_STATS.clubTeamSize} member student team and successfully coordinated ${DSA_STATS.eventsLedCount} institute-level cultural events and technical workshops.`,
    link: "#contact",
    linkText: "Get in Touch",
  },
  {
    iconKey: "award",
    badge: "Academic Excellence",
    title: "Department Highest Marks & A+ Grades",
    desc: "Scored the highest marks in the CSE department in Entrepreneurship Development, along with A+ grades in Effective Communication and Soft Skills.",
    link: "#education",
    linkText: "Education Profile",
  },
  {
    iconKey: "layers",
    badge: "Engineering Impact",
    title: "Full-Stack & AI Systems Builder",
    desc: `Built and deployed ${DSA_STATS.projectsCount} full-stack, backend, and AI/GenAI projects spanning Clinical RAG (tested by 50+ medical students), Spring Boot on AWS, and Redis-cached APIs.`,
    link: "#projects",
    linkText: "Explore Portfolio",
  },
]
