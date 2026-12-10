"use client"

import { useState } from "react"
import Image from "next/image"
import { ExternalLink, Database, Layers, ArrowUpRight } from "lucide-react"
import { SiGithub } from "react-icons/si"

type CategoryType = "ALL" | "AI & GENAI" | "FULL-STACK & BACKEND" | "DATA & ANALYTICS"

interface ProjectItem {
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

const allProjects: ProjectItem[] = [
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

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>("ALL")
  const categories: CategoryType[] = ["ALL", "AI & GENAI", "FULL-STACK & BACKEND", "DATA & ANALYTICS"]

  const visibleProjects = allProjects.filter((p) => !p.hidden)
  const filtered = activeCategory === "ALL"
    ? visibleProjects
    : visibleProjects.filter((p) => p.category === activeCategory)

  return (
    <section
      id="projects"
      className="relative z-10 py-20 lg:py-28 border-t border-[var(--border-theme)]"
      style={{
        background: "var(--background-theme)",
        color: "var(--text-theme)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Slide Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-4 border-b border-[var(--border-theme)]">
          <div className="flex items-center gap-3">
            <span className="w-8 h-1 bg-[#1D2D50] dark:bg-blue-500 rounded-full" />
            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight">
              — PORTFOLIO
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`filter-pill ${
                  activeCategory === cat
                    ? "filter-pill-active"
                    : "filter-pill-inactive"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filtered.map((proj) => (
            <div
              key={proj.id}
              className={`pro-card overflow-hidden flex flex-col justify-between transition-all group ${
                proj.featured ? "border-[#1D2D50]/50 dark:border-blue-500/50 shadow-md" : ""
              }`}
            >
              <div>
                {/* Visual Header / Image thumbnail */}
                {proj.image ? (
                  <div className="relative w-full h-44 sm:h-48 bg-slate-100 dark:bg-slate-900 border-b border-[var(--border-theme)] overflow-hidden">
                    <Image
                      src={proj.image}
                      alt={proj.title}
                      fill
                      className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#11192C]/85 backdrop-blur-md text-[0.65rem] font-bold text-blue-300 uppercase tracking-wider">
                      {proj.category}
                    </div>
                  </div>
                ) : (
                  <div className="relative w-full h-28 bg-gradient-to-br from-[#1D2D50]/15 via-slate-100 dark:via-slate-900 to-transparent p-5 border-b border-[var(--border-theme)] flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#1D2D50] dark:bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs">
                      {proj.category === "DATA & ANALYTICS" ? <Database className="w-5 h-5" /> : <Layers className="w-5 h-5" />}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#11192C] text-blue-300 text-[0.65rem] font-bold uppercase tracking-wider">
                      {proj.category}
                    </span>
                  </div>
                )}

                {/* Content Area */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-display font-black text-lg text-slate-900 dark:text-white group-hover:text-[#1D2D50] dark:group-hover:text-blue-400 transition-colors leading-tight">
                      {proj.title}
                    </h3>
                  </div>

                  <p className="text-xs font-semibold text-[#1D2D50] dark:text-blue-400 mb-3">
                    {proj.subtitle}
                  </p>

                  {/* Summary Bullets */}
                  <ul className="space-y-2 mb-4 text-xs text-slate-600 dark:text-slate-300">
                    {proj.summaryPoints.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1D2D50] dark:bg-blue-400 shrink-0 mt-1" />
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-theme)]">
                    {proj.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[0.68rem] font-medium text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Links Bar */}
              <div className="p-5 pt-0 flex items-center gap-3">
                {proj.live && (
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-[#1D2D50] hover:bg-[#274073] dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-xs"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full border border-[var(--border-theme)] hover:border-[#1D2D50] dark:hover:border-blue-400 text-xs font-bold transition-all ${
                    proj.live ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white" : "flex-1 bg-[#11192C] text-white dark:bg-white dark:text-[#11192C]"
                  }`}
                >
                  <SiGithub className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
