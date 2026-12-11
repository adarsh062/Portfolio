"use client"

import { ArrowUp, ArrowUpRight } from "lucide-react"
import { LINKS, PROFILE } from "@/data/portfolio"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer
      className="relative z-10 py-10 px-6 md:px-12 lg:px-16 border-t border-[var(--border-theme)]"
      style={{
        background: "var(--background-theme)",
        color: "var(--text-theme)",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-xl bg-[#1D2D50] text-white flex items-center justify-center font-black text-xs">
            {PROFILE.initials}
          </span>
          <div>
            <span className="font-display text-base font-black text-slate-900 dark:text-white block leading-tight">
              {PROFILE.fullName}
            </span>
            <span className="text-slate-500 dark:text-slate-400 text-xs">
              {PROFILE.footerSubtitle}
            </span>
          </div>
        </div>

        {/* Links */}
        <div className="flex items-center gap-5 text-xs font-bold">
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1D2D50] dark:hover:text-blue-400 transition-colors inline-flex items-center gap-1"
          >
            GitHub
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>

          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0A66C2] dark:text-blue-400 hover:underline inline-flex items-center gap-1"
          >
            LinkedIn
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>

          <a
            href={LINKS.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-700 dark:text-slate-300 hover:underline inline-flex items-center gap-1"
          >
            LeetCode
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>

          <a
            href={LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1D2D50] dark:text-blue-400 hover:underline inline-flex items-center gap-1"
          >
            Resume
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-theme)] bg-[var(--card-theme)] hover:border-[#1D2D50] dark:hover:border-blue-400 text-xs font-bold cursor-pointer transition-all"
        >
          <span>Top</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#1D2D50] dark:text-blue-400" />
        </button>

      </div>
    </footer>
  )
}
