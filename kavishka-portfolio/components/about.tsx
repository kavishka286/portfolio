"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, Briefcase, Quote } from "lucide-react"

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

const timelineItems = [
  {
    year: "2021",
    title: "Started BSc IT",
    sub: "Sri Lanka Institute of Information Technology",
    color: "bg-violet-500",
    dot: "border-violet-500",
  },
  {
    year: "2023",
    title: "Software Engineering Intern",
    sub: "ENKIVEDA — Dubai",
    color: "bg-orange-500",
    dot: "border-orange-500",
  },
  {
    year: "2025",
    title: "BSc IT Graduate 🎓",
    sub: "Specializing in Software Engineering — SLIIT",
    color: "bg-cyan-500",
    dot: "border-cyan-500",
  },
  {
    year: "Now",
    title: "Software Engineer",
    sub: "Open to full-time opportunities worldwide",
    color: "bg-emerald-500",
    dot: "border-emerald-500",
  },
]

export function About() {
  const { ref, inView } = useInView()

  return (
    <section id="about" className="py-24 bg-[#020817] relative overflow-hidden">
      {/* Subtle background accent */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)", filter: "blur(60px)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="section-tag mx-auto w-fit">About Me</div>
            <h2 className="text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white">
              My{" "}
              <span className="gradient-text-orange">Journey</span>
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              A passionate developer driven by curiosity, creativity, and clean code
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left — Bio & Philosophy */}
            <div
              className={`space-y-8 transition-all duration-1000 delay-200 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
            >
              <div className="space-y-6">
                <h3 className="text-2xl font-bold font-['Space_Grotesk'] text-white">
                  Hi, I'm{" "}
                  <span className="gradient-text-orange">Kavishka Senavirathna</span>
                </h3>
                <div className="space-y-4 text-slate-400 leading-relaxed text-[15px]">
                  <p>
                    I'm a passionate Software Engineer and recent graduate with hands-on experience building seamless,
                    user-centric digital solutions. My expertise spans both frontend and backend development, with a
                    keen eye for creating intuitive user interfaces and robust system architectures.
                  </p>
                  <p>
                    From crafting responsive web applications with{" "}
                    <span className="text-orange-400 font-medium">React and TypeScript</span> to developing scalable
                    backend services with{" "}
                    <span className="text-violet-400 font-medium">Node.js and Python</span>, I enjoy solving complex
                    problems and turning ideas into reality.
                  </p>
                  <p>
                    I hold a{" "}
                    <span className="text-cyan-400 font-medium">BSc Honours in Information Technology</span> from SLIIT,
                    specializing in Software Engineering — and I'm actively seeking exciting opportunities to apply my
                    skills and grow as an engineer.
                  </p>
                </div>
              </div>

              {/* Philosophy Quote */}
              <div className="glass-card rounded-2xl p-6 gradient-border">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-xl bg-orange-500/10 mt-1 flex-shrink-0">
                    <Quote className="h-5 w-5 text-orange-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold font-['Space_Grotesk'] mb-2">My Philosophy</h4>
                    <p className="text-slate-400 text-sm leading-relaxed italic">
                      "Believer in clean code, collaborative development, and continuous learning. I strive to write
                      maintainable code that not only works but stands the test of time."
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick facts */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Location", value: "Sri Lanka 🇱🇰" },
                  { label: "Experience", value: "6+ Months" },
                  { label: "Specialization", value: "Software Engineering" },
                  { label: "Status", value: "Graduate \u00b7 Open to Work ✅" },
                ].map(({ label, value }) => (
                  <div key={label} className="glass-card rounded-xl p-4">
                    <p className="text-slate-500 text-xs uppercase tracking-widest mb-1">{label}</p>
                    <p className="text-white font-medium text-sm">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Timeline */}
            <div
              className={`transition-all duration-1000 delay-400 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
            >
              <h3 className="text-xl font-bold font-['Space_Grotesk'] text-white mb-8">
                Career{" "}
                <span className="gradient-text">Timeline</span>
              </h3>

              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-5 top-0 bottom-0 w-px timeline-line" />

                <div className="space-y-8">
                  {timelineItems.map((item, i) => (
                    <div
                      key={item.year}
                      className={`relative flex gap-6 transition-all duration-700 ${
                        inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
                      }`}
                      style={{ transitionDelay: `${400 + i * 150}ms` }}
                    >
                      {/* Dot */}
                      <div className={`relative z-10 w-10 h-10 rounded-full ${item.color} bg-opacity-20 border-2 ${item.dot} flex items-center justify-center flex-shrink-0`}>
                        <div className={`w-3 h-3 rounded-full ${item.color}`} />
                      </div>

                      {/* Content */}
                      <div className="glass-card rounded-2xl p-5 flex-1 mb-0">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{item.year}</span>
                        <h4 className="text-white font-semibold font-['Space_Grotesk'] mt-1">{item.title}</h4>
                        <p className="text-slate-400 text-sm mt-1">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education Card */}
              <div className="mt-10 glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-violet-500/10 rounded-xl">
                    <GraduationCap className="h-5 w-5 text-violet-400" />
                  </div>
                  <h4 className="text-white font-semibold font-['Space_Grotesk']">Education</h4>
                </div>
                <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">Graduate 🎓</p>
                <h5 className="text-white font-semibold">BSc Honours in Information Technology</h5>
                <p className="text-orange-400 font-medium text-sm mt-1">Sri Lanka Institute of Information Technology</p>
                <p className="text-slate-500 text-sm mt-2">Specializing in Software Engineering</p>
              </div>

              {/* Experience Card */}
              <div className="mt-4 glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-orange-500/10 rounded-xl">
                    <Briefcase className="h-5 w-5 text-orange-400" />
                  </div>
                  <h4 className="text-white font-semibold font-['Space_Grotesk']">Experience</h4>
                </div>
                <h5 className="text-white font-semibold">Software Engineering Intern</h5>
                <a href="https://enkiveda.com/" target="_blank" rel="noopener noreferrer" className="text-orange-400 font-medium text-sm hover-link">
                  ENKIVEDA — Dubai
                </a>
                <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                  Hands-on experience in full-stack development using C# .NET, Angular, SQL, and Azure Functions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
