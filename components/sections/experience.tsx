"use client"

import { Calendar, MapPin, ExternalLink, Briefcase } from "lucide-react"
import { EXPERIENCES } from "@/data/portfolio"

export function Experience() {
  return (
    <section
      id="experience"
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
              — WORK EXPERIENCE
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1D2D50] dark:bg-blue-500" />
            <span className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest">
              SLIDE 02 / EXPERIENCE
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1D2D50] dark:bg-blue-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-xs">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Engineering Experience</span>
          </span>
        </div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={idx}
              className={`pro-card p-6 sm:p-8 flex flex-col justify-between transition-all ${
                exp.featured
                  ? "border-[#1D2D50]/50 dark:border-blue-500/40 shadow-md"
                  : "hover:border-[#1D2D50] dark:hover:border-blue-400"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-display font-black text-lg sm:text-xl text-slate-900 dark:text-white leading-snug">
                      {exp.company}
                    </h3>
                    <p className="text-sm font-bold text-[#1D2D50] dark:text-blue-400 mt-1">
                      {exp.role}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs text-slate-500 dark:text-slate-400 font-mono">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-[#1D2D50] dark:text-blue-400" />
                      {exp.timeline}
                    </span>
                    <span className="flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {exp.liveLinks.length > 0 && (
                  <div className="flex items-center gap-3 my-3 flex-wrap">
                    {exp.liveLinks.map((link, lIdx) => (
                      <a
                        key={lIdx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-[#1D2D50] dark:text-blue-300 hover:bg-[#1D2D50] hover:text-white dark:hover:bg-blue-600 transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>{link.name}</span>
                      </a>
                    ))}
                  </div>
                )}

                <ul className="space-y-2.5 mt-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1D2D50] dark:bg-blue-400 shrink-0 mt-1.5" />
                      <span className="leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-6 pt-4 border-t border-[var(--border-theme)]">
                {exp.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[0.7rem] font-bold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
