"use client"

import { Trophy, Code2, Users, Star, Award, Layers, ArrowUpRight } from "lucide-react"

const milestones = [
  {
    icon: <Trophy className="w-6 h-6 text-white" />,
    badge: "Competitive Programming",
    title: "LeetCode 1613 · Top 16% Globally",
    desc: "Achieved a 1613 contest rating on LeetCode, placing in the top 16% of competitive programmers globally, with consistent problem solving in dynamic programming, trees, and graphs.",
    link: "https://leetcode.com/u/EAvlrf5Y0M/",
    linkText: "LeetCode Profile",
  },
  {
    icon: <Star className="w-6 h-6 text-white" />,
    badge: "Contest Rating",
    title: "CodeChef 1619 · 3-Star Coder",
    desc: "Consistently performed in rated contests on CodeChef, achieving a peak rating of 1619 (3-Star division).",
    link: "https://www.codechef.com/users/adarsh_062",
    linkText: "CodeChef Profile",
  },
  {
    icon: <Code2 className="w-6 h-6 text-white" />,
    badge: "Algorithmic Rigor",
    title: "400+ DSA Problems Solved",
    desc: "Demonstrated strong algorithmic foundations across LeetCode, CodeChef, and GeeksforGeeks, focusing on optimal time & space complexity.",
    link: "https://leetcode.com/u/EAvlrf5Y0M/",
    linkText: "View Solutions",
  },
  {
    icon: <Users className="w-6 h-6 text-white" />,
    badge: "Campus Leadership",
    title: "Club Lead, IIIT Bhopal",
    desc: "Led a 30+ member student team and successfully coordinated 15+ institute-level cultural events and technical workshops.",
    link: "#contact",
    linkText: "Get in Touch",
  },
  {
    icon: <Award className="w-6 h-6 text-white" />,
    badge: "Academic Excellence",
    title: "Department Highest Marks & A+ Grades",
    desc: "Scored the highest marks in the CSE department in Entrepreneurship Development, along with A+ grades in Effective Communication and Soft Skills.",
    link: "#education",
    linkText: "Education Profile",
  },
  {
    icon: <Layers className="w-6 h-6 text-white" />,
    badge: "Engineering Impact",
    title: "Full-Stack & AI Systems Builder",
    desc: "Built and deployed 6+ full-stack, backend, and AI/GenAI projects spanning Clinical RAG (tested by 50+ medical students), Spring Boot on AWS, and Redis-cached APIs.",
    link: "#projects",
    linkText: "Explore Portfolio",
  },
]

export function Achievements() {
  return (
    <section
      id="achievements"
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
              — ACHIEVEMENTS &amp; MILESTONES
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1D2D50] dark:bg-blue-500" />
            <span className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest">
              SLIDE 06 / MILESTONES
            </span>
          </div>
        </div>

        {/* 6 Grid Milestones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {milestones.map((m, idx) => (
            <div
              key={idx}
              className="pro-card p-6 flex flex-col justify-between hover:border-[#1D2D50] dark:hover:border-blue-400 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#1D2D50] dark:bg-blue-600 flex items-center justify-center shrink-0 shadow-xs">
                    {m.icon}
                  </div>
                  <span className="px-3 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[0.68rem] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    {m.badge}
                  </span>
                </div>

                <h3 className="font-display font-black text-lg text-slate-900 dark:text-white mb-2 leading-snug">
                  {m.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {m.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-theme)]">
                <a
                  href={m.link}
                  target={m.link.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D2D50] dark:text-blue-400 hover:underline"
                >
                  <span>{m.linkText}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
