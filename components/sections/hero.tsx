"use client"

import Image from "next/image"
import { FileText, ArrowUpRight, Mail } from "lucide-react"
import { SiGithub, SiLeetcode, SiCodechef } from "react-icons/si"
import { FaLinkedin } from "react-icons/fa"
import { DSA_STATS, LINKS, PROFILE } from "@/data/portfolio"

interface HeroProps {
  theme: "light" | "dark"
  onToggleTheme: () => void
}

export function Hero({}: HeroProps) {
  const pillClasses = {
    primary: "px-3 py-1 rounded-md bg-[#1D2D50] text-white dark:bg-blue-600 font-bold text-[0.68rem] sm:text-xs uppercase tracking-wider",
    secondary: "px-3 py-1 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-[0.68rem] sm:text-xs uppercase tracking-wider",
    outline: "px-2.5 py-1 rounded-md border border-[#1D2D50]/35 dark:border-blue-400/40 text-[#1D2D50] dark:text-blue-300 font-bold text-[0.68rem] sm:text-xs uppercase tracking-wider",
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-16 lg:py-16"
      style={{ background: "var(--background-theme)", color: "var(--text-theme)" }}
    >
      {/* Subtle Background Highlights */}
      <div
        className="ambient-glow -top-36 -left-36 w-[420px] h-[420px] lg:w-[550px] lg:h-[550px]"
        style={{
          background: "radial-gradient(circle, rgba(29, 45, 80, 0.2) 0%, rgba(37, 99, 235, 0.07) 50%, transparent 75%)",
        }}
      />
      <div
        className="ambient-glow -bottom-36 -right-36 w-[420px] h-[420px] lg:w-[550px] lg:h-[550px]"
        style={{
          background: "radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, rgba(29, 45, 80, 0.05) 50%, transparent 75%)",
        }}
      />

      {/* Subtle Dot Grid */}
      <div className="absolute inset-0 memphis-dot-grid opacity-20 pointer-events-none select-none" />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-8 items-center">
        
        {/* ── PORTRAIT COLUMN ── */}
        <div className="order-1 lg:order-2 lg:col-span-5 relative w-full flex items-center justify-center pt-2 lg:py-6">
          <div className="relative w-[220px] h-[220px] sm:w-[290px] sm:h-[290px] lg:w-[400px] lg:h-[400px] flex items-center justify-center">
            <div className="absolute -inset-2 sm:-inset-3 rounded-full border border-[#1D2D50]/20 dark:border-blue-400/25 pointer-events-none" />

            <div className="relative w-[204px] h-[204px] sm:w-[270px] sm:h-[270px] lg:w-[375px] lg:h-[375px] rounded-full overflow-hidden border-[5px] sm:border-[6px] border-[#1D2D50] dark:border-blue-500 bg-[#1D2D50] shadow-2xl">
              <Image
                src={PROFILE.profileImage}
                alt={PROFILE.fullName}
                fill
                className="object-cover object-top"
                sizes="(max-width: 640px) 220px, (max-width: 1024px) 290px, 400px"
                priority
              />
            </div>

            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="absolute top-0 right-4 sm:top-2 sm:right-6 lg:right-8 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#1D2D50] text-white dark:bg-blue-600 flex items-center justify-center z-20 shadow-lg hover:scale-105 transition-transform border-2 border-white dark:border-slate-900"
            >
              <SiGithub className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>

            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="absolute top-12 -right-1 sm:top-16 sm:-right-2 lg:top-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-slate-800 text-[#0A66C2] dark:text-blue-400 flex items-center justify-center z-20 shadow-lg border border-[var(--border-theme)] hover:scale-105 transition-transform"
            >
              <FaLinkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>

            <a
              href={LINKS.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile"
              className="absolute bottom-12 -right-1 sm:bottom-16 sm:-right-2 lg:bottom-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#11192C] text-[#FFA116] flex items-center justify-center z-20 shadow-lg hover:scale-105 transition-transform border-2 border-white dark:border-slate-900"
            >
              <SiLeetcode className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>

            <a
              href={`mailto:${LINKS.email}`}
              aria-label="Send Email"
              className="absolute bottom-0 right-6 sm:bottom-2 sm:right-10 lg:right-12 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#1D2D50] text-white dark:bg-blue-500 flex items-center justify-center z-20 shadow-lg hover:scale-105 transition-transform border-2 border-white dark:border-slate-900"
            >
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>
          </div>
        </div>

        {/* ── TEXT COLUMN ── */}
        <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left gap-4 sm:gap-5">
          
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-[#1D2D50] dark:bg-blue-600 text-white font-extrabold text-[0.65rem] sm:text-xs tracking-wider uppercase shadow-xs">
            <span className="w-2 h-2 rounded-full bg-blue-300 shrink-0" />
            <span>{PROFILE.statusBadge}</span>
          </div>

          <div className="space-y-2.5 w-full">
            <h1
              className="font-display font-black leading-[1.08] tracking-tight uppercase"
              style={{ fontSize: "clamp(2rem, 5.5vw, 4.5rem)" }}
            >
              I&apos;M{" "}
              <span className="relative inline-block text-[#1D2D50] dark:text-blue-400">
                {PROFILE.firstName}
                <span className="absolute left-0 bottom-1 w-full h-[5px] sm:h-[6px] bg-blue-500/25 dark:bg-blue-400/30 -z-10 rounded-full" />
              </span>{" "}
              {PROFILE.lastName}
            </h1>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 sm:gap-2 pt-0.5">
              {PROFILE.rolePills.map((pill, idx) => (
                <span key={idx} className={pillClasses[pill.variant]}>
                  {pill.label}
                </span>
              ))}
            </div>
          </div>

          <p className="text-sm sm:text-base md:text-lg leading-relaxed max-w-xl text-slate-700 dark:text-slate-300">
            {PROFILE.heroBio}
          </p>

          {/* Social Row */}
          <div className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3 flex-wrap">
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-theme)] bg-[var(--card-theme)] hover:border-[#1D2D50] dark:hover:border-blue-400 text-[0.72rem] sm:text-xs font-bold transition-colors"
            >
              <SiGithub className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-theme)] bg-[var(--card-theme)] hover:border-[#1D2D50] dark:hover:border-blue-400 text-[0.72rem] sm:text-xs font-bold text-[#0A66C2] dark:text-blue-400 transition-colors"
            >
              <FaLinkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href={LINKS.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-50 dark:bg-blue-950/30 text-[#1D2D50] dark:text-blue-300 text-[0.72rem] sm:text-xs font-bold transition-colors"
            >
              <SiLeetcode className="w-3.5 h-3.5 text-[#FFA116]" />
              <span>LeetCode ({DSA_STATS.leetcodeRating})</span>
            </a>

            <a
              href={LINKS.codechef}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-theme)] bg-[var(--card-theme)] hover:border-[#1D2D50] dark:hover:border-blue-400 text-[0.72rem] sm:text-xs font-bold text-slate-700 dark:text-slate-300 transition-colors"
            >
              <SiCodechef className="w-3.5 h-3.5 text-[#1D2D50] dark:text-blue-400" />
              <span>CodeChef ({DSA_STATS.codechefShort})</span>
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-center lg:justify-start gap-2.5 sm:gap-3.5 flex-wrap pt-1 w-full">
            <a href="#projects" className="btn-navy text-xs sm:text-sm py-2.5 px-5 sm:py-3 sm:px-6">
              View Portfolio
            </a>

            <a
              href={LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark text-xs sm:text-sm py-2.5 px-5 sm:py-3 sm:px-6"
            >
              <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-300" />
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </a>

            <a href="#contact" className="btn-outline text-xs sm:text-sm py-2.5 px-5 sm:py-3 sm:px-6">
              Contact Me
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 pt-4 border-t border-[var(--border-theme)] w-full max-w-xl mt-1">
            <div className="text-center lg:text-left p-2.5 sm:p-0 rounded-xl sm:rounded-none bg-[var(--card-theme)] sm:bg-transparent border border-[var(--border-theme)] sm:border-0">
              <div className="text-lg sm:text-xl md:text-2xl font-black font-display text-[#1D2D50] dark:text-blue-400">
                {DSA_STATS.solvedCount}
              </div>
              <div className="text-[0.65rem] sm:text-[0.7rem] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                DSA Solved
              </div>
            </div>
            <div className="text-center lg:text-left p-2.5 sm:p-0 rounded-xl sm:rounded-none bg-[var(--card-theme)] sm:bg-transparent border border-[var(--border-theme)] sm:border-0">
              <div className="text-lg sm:text-xl md:text-2xl font-black font-display text-slate-900 dark:text-white">
                {DSA_STATS.codechefRating}
              </div>
              <div className="text-[0.65rem] sm:text-[0.7rem] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                CodeChef {DSA_STATS.codechefShort}
              </div>
            </div>
            <div className="text-center lg:text-left p-2.5 sm:p-0 rounded-xl sm:rounded-none bg-[var(--card-theme)] sm:bg-transparent border border-[var(--border-theme)] sm:border-0">
              <div className="text-lg sm:text-xl md:text-2xl font-black font-display text-slate-900 dark:text-white">
                {DSA_STATS.leetcodeRating}
              </div>
              <div className="text-[0.65rem] sm:text-[0.7rem] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {DSA_STATS.leetcodeTop} LC
              </div>
            </div>
            <div className="text-center lg:text-left p-2.5 sm:p-0 rounded-xl sm:rounded-none bg-[var(--card-theme)] sm:bg-transparent border border-[var(--border-theme)] sm:border-0">
              <div className="text-lg sm:text-xl md:text-2xl font-black font-display text-[#1D2D50] dark:text-blue-400">
                {DSA_STATS.projectsCount}
              </div>
              <div className="text-[0.65rem] sm:text-[0.7rem] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Projects Built
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
