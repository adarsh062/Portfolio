"use client"

import { GraduationCap, Award, BookOpen, Users, FileText, ArrowUpRight, Calendar } from "lucide-react"

const RESUME_URL = "https://drive.google.com/drive/folders/1Fi-kajd5yAmFwdkFD--DqwSVqAKiGZI5"

const coursework = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming (OOP)",
  "Database Management Systems (DBMS)",
  "Operating Systems",
  "Computer Networks",
  "System Design",
]

export function Education() {
  return (
    <section
      id="education"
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
              — EDUCATION &amp; ACADEMICS
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1D2D50] dark:bg-blue-500" />
            <span className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest">
              SLIDE 03 / EDUCATION
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: University Degree & Core Coursework (7 cols) */}
          <div className="lg:col-span-7 pro-card p-7 sm:p-8 flex flex-col justify-between border-[#1D2D50]/35 dark:border-blue-500/35">
            <div>
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#1D2D50] dark:bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <span className="inline-block px-3 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[0.68rem] font-extrabold text-[#1D2D50] dark:text-blue-300 uppercase tracking-wider mb-1.5">
                    Undergraduate Degree
                  </span>
                  <h3 className="font-display font-black text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight">
                    Indian Institute of Information Technology (IIIT), Bhopal
                  </h3>
                  <p className="text-sm sm:text-base font-bold text-[#1D2D50] dark:text-blue-400 mt-1.5">
                    B.Tech in Computer Science and Engineering
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-[#1D2D50] dark:text-blue-400" />
                    <span>Sept 2023 – June 2027</span>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[var(--border-theme)]">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-3">
                  <BookOpen className="w-4 h-4 text-[#1D2D50] dark:text-blue-400" />
                  <span>Core Computer Science Fundamentals</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {coursework.map((subj, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 border border-[var(--border-theme)]"
                    >
                      {subj}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Single Resume CTA */}
            <div className="mt-7 pt-5 border-t border-[var(--border-theme)] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                View academic &amp; engineering background in full detail:
              </span>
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
          </div>

          {/* Right: Campus Leadership & Academic Distinctions (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5 justify-between">
            <div className="pro-card p-6 sm:p-7 flex-1 flex flex-col justify-center">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#1D2D50] dark:bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[0.68rem] font-extrabold uppercase tracking-wider text-[#1D2D50] dark:text-blue-400">
                    Campus Leadership
                  </span>
                  <h4 className="font-display font-black text-lg text-slate-900 dark:text-white mt-0.5">
                    Club Lead, IIIT Bhopal
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    Led a 30+ member student team and organized 15+ college events and technical workshops across the institute.
                  </p>
                </div>
              </div>
            </div>

            <div className="pro-card p-6 sm:p-7 flex-1 flex flex-col justify-center">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#11192C] dark:bg-slate-800 text-blue-300 flex items-center justify-center shrink-0 shadow-sm border border-blue-400/20">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[0.68rem] font-extrabold uppercase tracking-wider text-[#1D2D50] dark:text-blue-400">
                    Academic Honors
                  </span>
                  <h4 className="font-display font-black text-lg text-slate-900 dark:text-white mt-0.5">
                    Top CSE Department Distinctions
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    Highest marks in CSE department in Entrepreneurship Development; A+ grades in Effective Communication and Soft Skills.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
