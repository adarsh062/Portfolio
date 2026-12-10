"use client"

import { Code, Terminal, Database, Cpu, Cloud, BookOpen, Sparkles } from "lucide-react"

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Code className="w-5 h-5 text-white" />,
    skills: ["C++", "Python", "Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Frontend Engineering",
    icon: <Terminal className="w-5 h-5 text-white" />,
    skills: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend & REST APIs",
    icon: <Database className="w-5 h-5 text-white" />,
    skills: ["Node.js", "Express.js", "FastAPI", "Flask", "Spring Boot", "REST APIs"],
  },
  {
    title: "AI & GenAI Systems",
    icon: <Cpu className="w-5 h-5 text-white" />,
    skills: ["Retrieval-Augmented Generation (RAG)", "LLM APIs", "ChromaDB", "Vector Search", "Prompt Engineering", "Scikit-learn", "CatBoost"],
  },
  {
    title: "Databases, Cloud & DevOps",
    icon: <Cloud className="w-5 h-5 text-white" />,
    skills: ["PostgreSQL", "MySQL", "Amazon DynamoDB", "Redis", "Docker", "AWS S3", "AWS EC2", "CI/CD", "Git", "GitHub"],
  },
  {
    title: "Computer Science Fundamentals",
    icon: <BookOpen className="w-5 h-5 text-white" />,
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks", "System Design"],
  },
]

export function Skills() {
  return (
    <section
      id="skills"
      className="relative z-10 py-20 lg:py-28 border-t border-[var(--border-theme)]"
      style={{
        background: "var(--background-theme)",
        color: "var(--text-theme)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Slide Header */}
        <div className="flex items-center justify-between gap-4 mb-12 pb-4 border-b border-[var(--border-theme)]">
          <div className="flex items-center gap-3">
            <span className="w-8 h-1 bg-[#1D2D50] dark:bg-blue-500 rounded-full" />
            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight">
              — TECHNICAL SKILLS
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1D2D50] dark:bg-blue-500" />
            <span className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest">
              SLIDE 05 / EXPERTISE
            </span>
          </div>
        </div>

        {/* 6 Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mb-14">
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="pro-card p-6 flex flex-col justify-between hover:border-[#1D2D50] dark:hover:border-blue-400 transition-all"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#1D2D50] dark:bg-blue-600 flex items-center justify-center shrink-0 shadow-xs">
                    {cat.icon}
                  </div>
                  <h3 className="font-display font-black text-base text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 border border-[var(--border-theme)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Banner: Problem Solving */}
        <div className="pro-card p-7 sm:p-8 bg-gradient-to-r from-[#1D2D50]/10 via-blue-500/5 to-transparent border-[#1D2D50]/30 dark:border-blue-500/35 grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D2D50] dark:bg-blue-600 text-white text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>DSA &amp; Competitive Programming</span>
            </div>
            <h4 className="font-display font-black text-xl text-slate-900 dark:text-white">
              400+ Problems Solved Across LeetCode, CodeChef &amp; GeeksforGeeks
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Consistently practicing data structures, dynamic programming, graph algorithms, and system design. Rated 1613 on LeetCode (Top 16% globally) and 1619 on CodeChef (3-Star Rated).
            </p>
          </div>

          <div className="md:col-span-4 flex flex-wrap md:flex-col gap-2.5 justify-end">
            <a
              href="https://leetcode.com/u/EAvlrf5Y0M/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-navy text-xs py-2.5 px-4 justify-center"
            >
              Verify on LeetCode
            </a>
            <a
              href="https://www.codechef.com/users/adarsh_062"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark text-xs py-2.5 px-4 justify-center"
            >
              Verify on CodeChef
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
