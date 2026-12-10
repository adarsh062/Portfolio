"use client"

import { Code2, Cpu, Database, FileText, ArrowUpRight } from "lucide-react"

const RESUME_URL = "https://drive.google.com/drive/folders/1Fi-kajd5yAmFwdkFD--DqwSVqAKiGZI5"

const whatIDo = [
  {
    icon: <Code2 className="w-6 h-6 text-white" />,
    title: "Full-Stack & Systems Architecture",
    desc: "Designing and deploying production-grade web applications with React.js, Next.js, Node.js, TypeScript, and PostgreSQL with clean REST APIs and containerized Docker workflows.",
  },
  {
    icon: <Cpu className="w-6 h-6 text-white" />,
    title: "AI & GenAI Applications",
    desc: "Building clinical RAG assistants, vector indexing with ChromaDB, CatBoost diagnostic classifiers, and strictly grounded Gemini LLM workflows with zero hallucinations.",
  },
  {
    icon: <Database className="w-6 h-6 text-white" />,
    title: "High-Throughput Backends",
    desc: "Optimizing PostgreSQL schemas, implementing Redis caching layers, building Spring Boot microservices on AWS, and reducing query latency and data load sizes.",
  },
]

const funFacts = [
  { val: "400+", label: "DSA Solved", sub: "LC, CodeChef, GFG" },
  { val: "1619", label: "CodeChef", sub: "3-Star Rated" },
  { val: "1613", label: "LeetCode", sub: "Top 16% Worldwide" },
  { val: "6+", label: "Projects", sub: "Full-Stack & AI" },
  { val: "15+", label: "Events Led", sub: "IIIT Bhopal Club" },
  { val: "30+", label: "Team Size", sub: "Campus Leadership" },
]

export function About() {
  return (
    <section
      id="about"
      className="relative z-10 py-20 lg:py-28 border-t border-[var(--border-theme)]"
      style={{
        background: "var(--background-theme)",
        color: "var(--text-theme)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Slide Header */}
        <div className="flex items-center justify-between gap-4 mb-10 pb-4 border-b border-[var(--border-theme)]">
          <div className="flex items-center gap-3">
            <span className="w-8 h-1 bg-[#1D2D50] dark:bg-blue-500 rounded-full" />
            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight">
              — ABOUT ME
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1D2D50] dark:bg-blue-500" />
            <span className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest">
              SLIDE 01 / PROFILE
            </span>
          </div>
        </div>

        {/* Clean Bio Summary */}
        <div className="pro-card p-6 sm:p-8 mb-14 border-[#1D2D50]/25 dark:border-blue-500/30">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="font-display font-black text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight">
                Adarsh Maurya
              </h3>
              <p className="text-xs font-bold text-[#1D2D50] dark:text-blue-400 uppercase tracking-wider mt-1">
                Full-Stack &amp; AI/GenAI Developer · B.Tech CSE, IIIT Bhopal
              </p>
            </div>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-navy text-xs py-2 px-5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
            </a>
          </div>
          <p className="text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            I am a Computer Science &amp; Engineering undergraduate at the <strong>Indian Institute of Information Technology (IIIT), Bhopal</strong>, passionate about Full-Stack Engineering, Backend Architecture, and Applied AI/GenAI roles. I enjoy designing reliable end-to-end systems—from profiling database indexes and building Redis-backed APIs to grounding LLM responses in vector databases.
          </p>
        </div>

        {/* Dual Presentation Grid: "What I Do?" vs "Key Metrics" */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: What I Do? (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-[#1D2D50] dark:bg-blue-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-xs">
              What I Do?
            </div>

            <div className="space-y-4">
              {whatIDo.map((item, i) => (
                <div
                  key={i}
                  className="pro-card p-5 sm:p-6 flex items-start gap-4 transition-all hover:border-[#1D2D50] dark:hover:border-blue-400"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#1D2D50] dark:bg-blue-600 flex items-center justify-center shrink-0 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Key Metrics Circular Stat Grid (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-[#11192C] text-white dark:bg-slate-800 dark:text-blue-300 font-extrabold text-xs uppercase tracking-wider shadow-xs">
              Key Highlights
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-4">
              {funFacts.map((fact, idx) => {
                const isNavyAccent = idx === 0 || idx === 3 || idx === 4
                return (
                  <div
                    key={idx}
                    className={`stat-circle p-5 rounded-3xl border border-[var(--border-theme)] ${
                      isNavyAccent
                        ? "bg-[#1D2D50] text-white dark:bg-blue-600 shadow-lg shadow-[#1D2D50]/20"
                        : "bg-[#11192C] text-white dark:bg-slate-900 dark:border-slate-800 shadow-md"
                    }`}
                  >
                    <span className="font-display font-black text-2xl sm:text-3xl leading-none">
                      {fact.val}
                    </span>
                    <span className="font-display font-bold text-xs uppercase tracking-wider mt-1.5 text-blue-300 dark:text-blue-200">
                      {fact.label}
                    </span>
                    <span className="text-[0.65rem] font-medium leading-tight mt-0.5 text-slate-300">
                      {fact.sub}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
