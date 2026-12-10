"use client"

import { useState } from "react"
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight, MessageSquare, FileText } from "lucide-react"
import { SiGithub, SiLeetcode, SiCodechef } from "react-icons/si"
import { FaLinkedin } from "react-icons/fa"

const RESUME_URL = "https://drive.google.com/drive/folders/1Fi-kajd5yAmFwdkFD--DqwSVqAKiGZI5"

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText("mauryadarsh9140@gmail.com")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      id="contact"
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
              — CONTACT
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1D2D50] dark:bg-blue-500" />
            <span className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest">
              SLIDE 07 / GET IN TOUCH
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading & Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-[#1D2D50] dark:bg-blue-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-xs">
              Feel Free To Reach Out!
            </div>

            <h3
              className="font-display font-black tracking-tight leading-[1.1] uppercase"
              style={{ fontSize: "clamp(2.2rem, 4.2vw, 3.4rem)" }}
            >
              Let&apos;s Build Something{" "}
              <span className="text-[#1D2D50] dark:text-blue-400 underline decoration-blue-500/40 decoration-wavy">
                Impactful
              </span>{" "}
              Together.
            </h3>

            <p className="text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              I am actively open to <strong>Software Engineering full-time roles &amp; internships</strong> across Full-Stack Development, Backend Systems, and AI/GenAI applications. Reach out via email, phone, or LinkedIn!
            </p>

            {/* Quick action buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="mailto:mauryadarsh9140@gmail.com" className="btn-navy">
                <Mail className="w-4 h-4" />
                <span>Send Direct Email</span>
              </a>

              <a
                href="https://wa.me/919918446020"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp (+91 9918446020)</span>
              </a>
            </div>

            {/* Social Pills */}
            <div className="pt-4 border-t border-[var(--border-theme)] flex flex-wrap gap-2.5">
              <a
                href="https://github.com/adarsh062"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-theme)] bg-[var(--card-theme)] hover:border-[#1D2D50] dark:hover:border-blue-400 text-xs font-bold transition-all"
              >
                <SiGithub className="w-4 h-4" />
                <span>adarsh062</span>
              </a>

              <a
                href="https://www.linkedin.com/in/adarsh-maurya-640776290/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-theme)] bg-[var(--card-theme)] hover:border-[#1D2D50] dark:hover:border-blue-400 text-xs font-bold text-[#0A66C2] dark:text-blue-400 transition-all"
              >
                <FaLinkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://leetcode.com/u/EAvlrf5Y0M/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-theme)] bg-[var(--card-theme)] hover:border-[#1D2D50] dark:hover:border-blue-400 text-xs font-bold text-slate-800 dark:text-slate-200 transition-all"
              >
                <SiLeetcode className="w-4 h-4 text-[#FFA116]" />
                <span>LeetCode</span>
              </a>

              <a
                href="https://www.codechef.com/users/adarsh_062"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-theme)] bg-[var(--card-theme)] hover:border-[#1D2D50] dark:hover:border-blue-400 text-xs font-bold text-slate-800 dark:text-slate-200 transition-all"
              >
                <SiCodechef className="w-4 h-4 text-[#1D2D50] dark:text-blue-400" />
                <span>CodeChef</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Cards */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Phone Card */}
            <div className="pro-card p-6 flex items-center justify-between gap-4 hover:border-[#1D2D50] dark:hover:border-blue-400 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#1D2D50] dark:bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    Direct Phone / WhatsApp
                  </span>
                  <a
                    href="tel:+919918446020"
                    className="font-display font-black text-lg sm:text-xl text-slate-900 dark:text-white hover:text-[#1D2D50] dark:hover:text-blue-400 transition-colors"
                  >
                    +91-9918446020
                  </a>
                </div>
              </div>
              <a
                href="tel:+919918446020"
                className="btn-outline text-xs py-2 px-3 hidden sm:inline-flex"
              >
                Call
              </a>
            </div>

            {/* Email Card */}
            <div className="pro-card p-6 flex items-center justify-between gap-4 hover:border-[#1D2D50] dark:hover:border-blue-400 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#1D2D50] dark:bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    Email Address
                  </span>
                  <a
                    href="mailto:mauryadarsh9140@gmail.com"
                    className="font-display font-black text-base sm:text-lg text-slate-900 dark:text-white hover:text-[#1D2D50] dark:hover:text-blue-400 transition-colors break-all"
                  >
                    mauryadarsh9140@gmail.com
                  </a>
                </div>
              </div>
              <button
                onClick={copyEmail}
                className="btn-outline text-xs py-2 px-3 hidden sm:inline-flex cursor-pointer"
                title="Copy Email"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            {/* Location & Institute Card */}
            <div className="pro-card p-6 flex items-center gap-4 hover:border-[#1D2D50] dark:hover:border-blue-400 transition-all">
              <div className="w-14 h-14 rounded-full bg-[#11192C] text-blue-300 flex items-center justify-center shrink-0 shadow-sm border border-blue-400/20">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                  Location &amp; Institution
                </span>
                <p className="font-display font-black text-base sm:text-lg text-slate-900 dark:text-white">
                  IIIT Bhopal · Lucknow / Bhopal, India
                </p>
                <p className="text-xs text-[#1D2D50] dark:text-blue-400 font-semibold mt-0.5">
                  Available for Relocation &amp; Remote Roles Worldwide
                </p>
              </div>
            </div>

            {/* Single Resume Card */}
            <div className="pro-card p-6 bg-[#1D2D50] text-white shadow-lg shadow-[#1D2D50]/25 border-blue-400/20">
              <div className="flex items-center gap-2 font-black text-xs uppercase tracking-wider mb-2 text-blue-200">
                <FileText className="w-4 h-4" />
                <span>Resume</span>
              </div>
              <h4 className="font-display font-black text-lg mb-3">
                View Official Resume (Google Drive)
              </h4>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-white text-[#1D2D50] text-xs font-extrabold hover:bg-blue-50 transition-all w-full sm:w-auto inline-flex"
              >
                <FileText className="w-4 h-4" />
                <span>Open Resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Signoff */}
            <div className="text-center pt-4">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                — THANKS FOR VISITING! —
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
