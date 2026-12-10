"use client"

import { useEffect, useRef, useState } from "react"
import {
  Home,
  User,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Cpu,
  Trophy,
  Mail,
  Sun,
  Moon,
  ChevronUp,
  ChevronDown,
  Menu,
  X,
  FileText,
  ArrowUpRight,
} from "lucide-react"
import { SiGithub } from "react-icons/si"
import { FaLinkedin } from "react-icons/fa"

interface SidebarProps {
  theme: "light" | "dark"
  onToggleTheme: () => void
}

const RESUME_URL = "https://drive.google.com/drive/folders/1Fi-kajd5yAmFwdkFD--DqwSVqAKiGZI5"

const navItems = [
  { id: "hero", label: "Home", num: "01", icon: Home },
  { id: "about", label: "About Me", num: "02", icon: User },
  { id: "experience", label: "Experience", num: "03", icon: Briefcase },
  { id: "education", label: "Education", num: "04", icon: GraduationCap },
  { id: "projects", label: "Portfolio", num: "05", icon: FolderGit2 },
  { id: "skills", label: "Skills", num: "06", icon: Cpu },
  { id: "achievements", label: "Milestones", num: "07", icon: Trophy },
  { id: "contact", label: "Contact", num: "08", icon: Mail },
]

export function Sidebar({ theme, onToggleTheme }: SidebarProps) {
  const [activeSection, setActiveSection] = useState("hero")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 44 })
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const activeIndex = Math.max(
    0,
    navItems.findIndex((item) => item.id === activeSection)
  )

  // Track which section is currently in view
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      if (scrollY < 80) {
        setActiveSection(navItems[0].id)
        return
      }

      if (windowHeight + scrollY >= docHeight - 40) {
        setActiveSection(navItems[navItems.length - 1].id)
        return
      }

      const threshold = windowHeight * 0.4
      let current = navItems[0].id

      for (const item of navItems) {
        const el = document.getElementById(item.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= threshold) {
            current = item.id
          }
        }
      }

      setActiveSection(current)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Shift sliding indicator & < notch smoothly to active nav item
  useEffect(() => {
    const updateIndicator = () => {
      const activeEl = itemRefs.current[activeSection]
      if (activeEl) {
        setIndicatorStyle({
          top: activeEl.offsetTop,
          height: activeEl.offsetHeight,
        })
      }
    }

    updateIndicator()
    window.addEventListener("resize", updateIndicator)
    return () => window.removeEventListener("resize", updateIndicator)
  }, [activeSection])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      setActiveSection(id)
      el.scrollIntoView({ behavior: "smooth", block: "start" })
      setIsMobileMenuOpen(false)
    }
  }

  const navigatePrev = () => {
    if (activeIndex > 0) {
      scrollTo(navItems[activeIndex - 1].id)
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const navigateNext = () => {
    if (activeIndex < navItems.length - 1) {
      scrollTo(navItems[activeIndex + 1].id)
    }
  }

  return (
    <>
      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* DESKTOP PERSISTENT LEFT SIDEBAR (Fixed Left, lg:flex)                */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      <aside className="hidden lg:flex fixed top-0 left-0 h-screen w-60 xl:w-64 bg-gradient-to-b from-[#16233F] via-[#1D2D50] to-[#131E36] text-white flex-col justify-between py-6 z-50 select-none shadow-[8px_0_30px_rgba(10,16,29,0.28)]">
        
        {/* Top Utility Header: Slide Counter & Stepper Controls */}
        <div className="px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            <span className="font-mono text-[0.68rem] font-bold tracking-widest text-blue-200/80 uppercase">
              {navItems[activeIndex]?.num} / 0{navItems.length}
            </span>
          </div>

          <div className="flex items-center gap-1 bg-white/8 border border-white/10 rounded-full p-1">
            <button
              onClick={navigatePrev}
              disabled={activeIndex === 0}
              aria-label="Previous section"
              className="w-6 h-6 rounded-full flex items-center justify-center text-blue-100 hover:bg-white hover:text-[#1D2D50] disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-blue-100 transition-colors cursor-pointer"
            >
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={navigateNext}
              disabled={activeIndex === navItems.length - 1}
              aria-label="Next section"
              className="w-6 h-6 rounded-full flex items-center justify-center text-blue-100 hover:bg-white hover:text-[#1D2D50] disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-blue-100 transition-colors cursor-pointer"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Vertical Menu Links with Sliding Highlight + Right-Side "<" Cutout */}
        <nav className="relative flex flex-col w-full gap-1 my-auto">
          {/* Sliding Active Highlight Band */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 bg-white/12 border-y border-white/10 transition-all duration-300 ease-out pointer-events-none"
            style={{
              transform: `translateY(${indicatorStyle.top}px)`,
              height: `${indicatorStyle.height}px`,
            }}
          >
            {/* Glowing left indicator bar */}
            <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.8)]" />
            {/* Crisp "<" cut pointing inward from the right edge of the sidebar */}
            <span
              className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-y-[12px] border-y-transparent border-r-[13px]"
              style={{ borderRightColor: "var(--background-theme)" }}
            />
          </div>

          {navItems.map((item) => {
            const isActive = activeSection === item.id
            const IconComponent = item.icon
            return (
              <button
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el
                }}
                onClick={() => scrollTo(item.id)}
                className={`relative z-10 w-full flex items-center justify-between pl-6 pr-8 py-2.5 text-left transition-all duration-200 cursor-pointer group ${
                  isActive ? "translate-x-1" : "hover:translate-x-0.5"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors shrink-0 ${
                      isActive
                        ? "bg-white text-[#1D2D50] shadow-sm"
                        : "bg-white/8 text-blue-200/80 group-hover:bg-white/15 group-hover:text-white"
                    }`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                  </span>
                  <span
                    className={`text-[0.72rem] font-extrabold tracking-[0.14em] uppercase transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-blue-100/75 group-hover:text-white"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>

                <span
                  className={`font-mono text-[0.62rem] font-bold transition-colors ${
                    isActive
                      ? "text-blue-300"
                      : "text-blue-200/35 group-hover:text-blue-200/70"
                  }`}
                >
                  {item.num}
                </span>
              </button>
            )
          })}
        </nav>

        {/* Bottom Dock: Resume CTA + Theme Switch + Quick Links */}
        <div className="px-5 pt-4 border-t border-white/10 flex flex-col gap-3">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white text-[#1D2D50] text-xs font-extrabold tracking-wide shadow-md hover:bg-blue-50 transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
          </a>

          <div className="flex items-center justify-between gap-2">
            {/* Quick Icon Links */}
            <div className="flex items-center gap-1.5">
              <a
                href="https://github.com/adarsh062"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-8 h-8 rounded-lg bg-white/8 hover:bg-white/18 text-blue-100 hover:text-white flex items-center justify-center transition-colors border border-white/10"
              >
                <SiGithub className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/adarsh-maurya-640776290/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-lg bg-white/8 hover:bg-white/18 text-blue-100 hover:text-white flex items-center justify-center transition-colors border border-white/10"
              >
                <FaLinkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href="mailto:mauryadarsh9140@gmail.com"
                aria-label="Email"
                className="w-8 h-8 rounded-lg bg-white/8 hover:bg-white/18 text-blue-100 hover:text-white flex items-center justify-center transition-colors border border-white/10"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Compact Theme Toggle */}
            <button
              onClick={onToggleTheme}
              aria-label="Toggle Dark/Light Mode"
              className="flex items-center gap-1.5 px-3 h-8 rounded-lg bg-white/8 hover:bg-white hover:text-[#1D2D50] text-blue-100 text-[0.68rem] font-bold uppercase tracking-wider transition-colors cursor-pointer border border-white/10"
            >
              {theme === "light" ? (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-300" />
                  <span>Light</span>
                </>
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MOBILE RESPONSIVE TOP BAR (Screens < 1024px)                         */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[#16233F]/95 backdrop-blur-md text-white border-b border-white/10 px-4 py-3 shadow-lg flex items-center justify-between">
        <button
          onClick={() => scrollTo("hero")}
          className="flex items-center gap-2 font-display font-black text-xs tracking-widest uppercase text-white cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-blue-400" />
          <span>{navItems[activeIndex]?.label || "Home"}</span>
        </button>

        <div className="flex items-center gap-2">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-full bg-white text-[#1D2D50] text-[0.7rem] font-extrabold flex items-center gap-1 shadow-xs"
          >
            <FileText className="w-3 h-3" />
            <span>Resume</span>
          </a>

          <button
            onClick={onToggleTheme}
            className="p-1.5 rounded-lg bg-white/10 text-white cursor-pointer border border-white/10"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-300" />}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 rounded-lg bg-white/10 text-white cursor-pointer border border-white/10"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[54px] z-40 bg-gradient-to-b from-[#16233F] to-[#1D2D50] text-white p-6 flex flex-col justify-between overflow-y-auto">
          <nav className="flex flex-col gap-2.5 pt-2">
            {navItems.map((item) => {
              const IconComponent = item.icon
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`relative text-left text-sm font-extrabold tracking-widest uppercase py-3 px-4 rounded-xl flex items-center justify-between cursor-pointer transition-all ${
                    isActive
                      ? "bg-white text-[#1D2D50] shadow-md"
                      : "text-blue-100/85 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComponent className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  <span className="font-mono text-xs opacity-60">{item.num}</span>
                </button>
              )
            })}
          </nav>

          <div className="pt-6 border-t border-white/15">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-white text-[#1D2D50] font-extrabold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg"
            >
              <FileText className="w-4 h-4" />
              <span>View Resume</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </>
  )
}
