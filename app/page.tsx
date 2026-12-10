"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Experience } from "@/components/sections/experience"
import { Education } from "@/components/sections/education"
import { Projects } from "@/components/sections/projects"
import { Skills } from "@/components/sections/skills"
import { Achievements } from "@/components/sections/achievements"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("light")

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme") as "light" | "dark" | null
    if (saved) {
      setTheme(saved)
      if (saved === "dark") {
        document.documentElement.classList.add("dark")
      } else {
        document.documentElement.classList.remove("dark")
      }
    }
  }, [])

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light"
    setTheme(next)
    localStorage.setItem("portfolio-theme", next)
    if (next === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 bg-[var(--background-theme)] ${
        theme === "dark" ? "dark dark-theme" : ""
      }`}
    >
      <Sidebar theme={theme} onToggleTheme={toggleTheme} />

      <main className="w-full min-h-screen lg:pl-60 xl:pl-64 transition-all duration-300">
        <Hero theme={theme} onToggleTheme={toggleTheme} />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}
