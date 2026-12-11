"use client"

import { Trophy, Code2, Users, Star, Award, Layers, ArrowUpRight } from "lucide-react"
import { MILESTONES } from "@/data/portfolio"

const iconMap = {
  trophy: <Trophy className="w-6 h-6 text-white" />,
  star: <Star className="w-6 h-6 text-white" />,
  code: <Code2 className="w-6 h-6 text-white" />,
  users: <Users className="w-6 h-6 text-white" />,
  award: <Award className="w-6 h-6 text-white" />,
  layers: <Layers className="w-6 h-6 text-white" />,
}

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
          {MILESTONES.map((m, idx) => (
            <div
              key={idx}
              className="pro-card p-6 flex flex-col justify-between hover:border-[#1D2D50] dark:hover:border-blue-400 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#1D2D50] dark:bg-blue-600 flex items-center justify-center shrink-0 shadow-xs">
                    {iconMap[m.iconKey]}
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
