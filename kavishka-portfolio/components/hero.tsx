"use client"

import { useEffect, useState, useRef } from "react"
import { ArrowRight, Download, Github, Linkedin, Mail, Code2 } from "lucide-react"

const roles = ["Software Engineer", "Full-Stack Developer", "Mobile App Engineer", "UI/UX Enthusiast"]

function useTypewriter(words: string[], speed = 80, pause = 2000) {
  const [displayed, setDisplayed] = useState("")
  const [wordIndex, setWordIndex] = useState(0)
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("typing")

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>
    const current = words[wordIndex]

    if (phase === "typing") {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), speed)
      } else {
        timeout = setTimeout(() => setPhase("pausing"), pause)
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("deleting"), 200)
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), speed / 2)
      } else {
        setWordIndex((i) => (i + 1) % words.length)
        setPhase("typing")
      }
    }

    return () => clearTimeout(timeout)
  }, [displayed, phase, wordIndex, words, speed, pause])

  return displayed
}

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    const startTime = Date.now()
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(target * eased))
      if (progress >= 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration, start])
  return count
}

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const role = useTypewriter(roles)
  const count1 = useCountUp(6, 1500, isVisible)
  const count2 = useCountUp(10, 1800, isVisible)
  const count3 = useCountUp(100, 2000, isVisible)

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#020817]"
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full animate-blob-1"
          style={{
            background: "radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute top-1/2 -left-60 w-[500px] h-[500px] rounded-full animate-blob-2"
          style={{
            background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute -bottom-40 right-1/3 w-[400px] h-[400px] rounded-full animate-blob-3"
          style={{
            background: "radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* ── Left Content ── */}
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full section-tag">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
              BSc IT Graduate · Available for Opportunities
            </div>

            {/* Heading */}
            <div className="space-y-2">
              <p className="text-slate-400 text-lg font-medium tracking-wide">Hello, I'm</p>
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold font-['Space_Grotesk'] leading-[1.05]">
                <span className="text-white">Kavishka</span>
                <br />
                <span className="gradient-text-orange">Senavirathna</span>
              </h1>
            </div>

            {/* Typewriter */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-[2px] bg-gradient-to-r from-orange-500 to-violet-500" />
              <div className="flex items-center h-8">
                <span className="text-xl text-slate-300 font-medium">{role}</span>
                <span className="cursor-blink ml-0.5 text-xl">&nbsp;</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-400 text-lg leading-relaxed max-w-lg">
              Passionate about building{" "}
              <span className="text-orange-400 font-medium">seamless digital experiences</span> that solve real-world
              problems. Crafting clean code with{" "}
              <span className="text-violet-400 font-medium">modern technologies</span> and innovative solutions.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {[
                { value: count1, suffix: "+", label: "Months Experience" },
                { value: count2, suffix: "+", label: "Projects Completed" },
                { value: count3, suffix: "%", label: "Client Satisfaction" },
              ].map(({ value, suffix, label }) => (
                <div key={label} className="text-center">
                  <div className="text-3xl font-bold font-['Space_Grotesk'] gradient-text-orange">
                    {value}{suffix}
                  </div>
                  <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">{label}</div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white btn-gradient text-sm"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="/KavishkaSenavirathna_FullStackEngineer.pdf"
                download
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-slate-300 hover:text-white glass border border-white/10 hover:border-orange-500/30 transition-all duration-300 text-sm"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-slate-600 text-sm">Find me on</span>
              {[
                { href: "https://github.com/kavishka286", icon: Github, label: "GitHub" },
                { href: "https://www.linkedin.com/in/senavirathna", icon: Linkedin, label: "LinkedIn" },
                { href: "mailto:kavishkasenavirathna6@gmail.com", icon: Mail, label: "Email" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl glass border border-white/08 flex items-center justify-center text-slate-400 hover:text-orange-400 hover:border-orange-500/30 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* ── Right: Profile ── */}
          <div
            className={`relative flex justify-center transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative w-72 h-72 lg:w-96 lg:h-96">
              
              {/* Outer spinning ring */}
              <div
                className="absolute inset-0 rounded-full animate-spin-slow"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0%, #f97316 20%, transparent 40%, #8b5cf6 60%, transparent 80%, #06b6d4 90%, transparent 100%)",
                  padding: "2px",
                }}
              >
                <div className="w-full h-full rounded-full bg-[#020817]" />
              </div>

              {/* Inner spinning ring */}
              <div
                className="absolute inset-3 rounded-full animate-spin-reverse"
                style={{
                  background:
                    "conic-gradient(from 180deg, transparent 0%, rgba(139,92,246,0.6) 30%, transparent 60%, rgba(249,115,22,0.4) 90%, transparent 100%)",
                  padding: "1px",
                }}
              >
                <div className="w-full h-full rounded-full bg-[#020817]" />
              </div>

              {/* Profile image */}
              <div className="absolute inset-6 rounded-full overflow-hidden animate-pulse-glow">
                <img
                  src="/images/kavishka-profile.jpg"
                  alt="Kavishka Senavirathna — Full-Stack Developer"
                  className="w-full h-full object-cover"
                />
                {/* Overlay gradient */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "linear-gradient(135deg, rgba(249,115,22,0.05) 0%, transparent 60%)",
                  }}
                />
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -left-4 glass border border-white/10 rounded-2xl px-4 py-2 animate-float">
                <div className="flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-orange-400" />
                  <span className="text-white text-sm font-semibold">Full-Stack</span>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 glass border border-white/10 rounded-2xl px-4 py-2 animate-float-delay">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white text-sm font-semibold">Open to Work</span>
                </div>
              </div>

              {/* KS badge */}
              <div
                className="absolute bottom-8 -left-8 w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-lg font-['Space_Grotesk'] shadow-lg animate-pulse-glow"
                style={{ background: "linear-gradient(135deg, #f97316, #ea580c)" }}
              >
                KS
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span className="text-slate-600 text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-orange-500/50 to-transparent" />
      </div>
    </section>
  )
}
