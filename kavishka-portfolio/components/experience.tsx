"use client"

import { useEffect, useRef, useState } from "react"
import { Briefcase, GraduationCap, Target, Lightbulb, Award, Users, Rocket, Zap, Globe2, Code2, Heart } from "lucide-react"

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

function useCountUp(target: number, duration = 1800, start = false) {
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

const processSteps = [
  { number: "01", title: "Discovery", desc: "Understanding requirements, goals, and user needs", icon: Target, color: "from-orange-500 to-amber-600" },
  { number: "02", title: "Planning", desc: "Creating detailed project timeline and architecture", icon: Lightbulb, color: "from-violet-500 to-purple-600" },
  { number: "03", title: "Development", desc: "Building the solution with modern technologies", icon: Code2, color: "from-cyan-500 to-blue-600" },
  { number: "04", title: "Delivery", desc: "Testing, deployment, and ongoing support", icon: Rocket, color: "from-emerald-500 to-teal-600" },
]

export function Experience() {
  const { ref, inView } = useInView()
  const proj = useCountUp(10, 1800, inView)
  const tech = useCountUp(12, 2000, inView)
  const months = useCountUp(6, 1500, inView)

  return (
    <section id="experience" className="py-24 bg-[#020817] relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(249,115,22,0.04) 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          {/* ── Development Process ── */}
          <div className="mb-24">
            <div className="text-center mb-16">
              <div className="section-tag mx-auto w-fit">How I Work</div>
              <h2 className="text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white">
                My Development{" "}
                <span className="gradient-text-orange">Process</span>
              </h2>
              <p className="text-slate-500 mt-4 max-w-xl mx-auto">
                A structured approach to deliver quality, on-time solutions
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
              {/* Connecting line */}
              <div className="absolute top-14 left-[12%] right-[12%] h-px hidden lg:block"
                style={{ background: "linear-gradient(90deg, rgba(249,115,22,0.3), rgba(139,92,246,0.3), rgba(6,182,212,0.3), rgba(16,185,129,0.3))" }} />

              {processSteps.map((step, i) => (
                <div
                  key={step.number}
                  className={`text-center relative transition-all duration-500 ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  {/* Step circle */}
                  <div className="relative inline-flex items-center justify-center mb-6">
                    <div
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center font-bold text-white text-xl font-['Space_Grotesk'] shadow-lg`}
                    >
                      {step.number}
                    </div>
                  </div>
                  <h3 className="text-white font-bold font-['Space_Grotesk'] text-lg mb-2">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Experience & Education Timeline ── */}
          <div className="mb-24">
            <div className="text-center mb-16">
              <div className="section-tag mx-auto w-fit">Background</div>
              <h2 className="text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white">
                Experience &{" "}
                <span className="gradient-text">Education</span>
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Work Experience */}
              <div
                className={`glass-card rounded-2xl p-8 relative overflow-hidden group transition-all duration-700 ${
                  inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                }`}
                style={{ transitionDelay: "200ms" }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: "linear-gradient(90deg, #3b82f6, #6366f1)" }}
                />

                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-blue-500/10 rounded-xl flex-shrink-0">
                    <Briefcase className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <span className="text-blue-400 text-xs font-bold uppercase tracking-widest">Completed Internship</span>
                    <h3 className="text-white text-xl font-bold font-['Space_Grotesk'] mt-1">Software Engineering Intern</h3>
                    <a href="https://enkiveda.com/" target="_blank" rel="noopener noreferrer"
                       className="text-orange-400 font-semibold hover-link text-sm">
                      ENKIVEDA — Dubai 🇦🇪
                    </a>
                  </div>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  Successfully completed a comprehensive internship at ENKIVEDA, a Dubai-based software company.
                  Gained valuable hands-on experience working on real-world projects and collaborating with international developers.
                </p>

                <div className="mb-5">
                  <h4 className="text-white font-semibold text-sm mb-3">Key Contributions:</h4>
                  <ul className="space-y-2">
                    {[
                      "Contributed to TUBEWASH Car Wash Website — front-end and back-end",
                      "Used C# .NET, Angular, and SQL to build scalable web applications",
                      "Implemented serverless backend logic with Azure Function Apps",
                      "Strengthened understanding of modern software engineering principles",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-slate-400 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {["C# .NET", "Angular", "SQL", "Azure Functions", "Full-Stack"].map((tech) => (
                    <span key={tech} className="tech-pill">{tech}</span>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div
                className={`glass-card rounded-2xl p-8 relative overflow-hidden group transition-all duration-700 ${
                  inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
                }`}
                style={{ transitionDelay: "350ms" }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: "linear-gradient(90deg, #8b5cf6, #a78bfa)" }}
                />

                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-violet-500/10 rounded-xl flex-shrink-0">
                    <GraduationCap className="h-6 w-6 text-violet-400" />
                  </div>
                  <div>
                    <span className="text-violet-400 text-xs font-bold uppercase tracking-widest">Graduate 🎓</span>
                    <h3 className="text-white text-xl font-bold font-['Space_Grotesk'] mt-1">
                      BSc Honours in Information Technology
                    </h3>
                    <p className="text-orange-400 font-semibold text-sm">Sri Lanka Institute of Information Technology</p>
                  </div>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  Pursued a comprehensive degree in IT with specialized focus on Software Engineering. Gained expertise
                  in modern development practices, system design, and emerging technologies while maintaining strong
                  academic performance through hands-on projects.
                </p>

                <div className="flex flex-wrap gap-2">
                  {["Software Engineering", "System Design", "Database Management", "Web Technologies", "Mobile Development", "Software Architecture"].map((subject) => (
                    <span key={subject} className="tech-pill">{subject}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Achievements ── */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white">
                Key{" "}
                <span className="gradient-text-orange">Achievements</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { count: proj, suffix: "+", label: "Full-Stack Projects", desc: "Completed using modern web & mobile technologies", icon: Rocket, color: "from-orange-500 to-amber-600", glow: "rgba(249,115,22,0.3)" },
                { count: tech, suffix: "+", label: "Technologies Mastered", desc: "Languages, frameworks & cloud services", icon: Zap, color: "from-violet-500 to-purple-600", glow: "rgba(139,92,246,0.3)" },
                { count: months, suffix: "+ Months", label: "International Experience", desc: "Professional experience in Dubai, UAE", icon: Globe2, color: "from-cyan-500 to-blue-600", glow: "rgba(6,182,212,0.3)" },
              ].map(({ count, suffix, label, desc, icon: Icon, color, glow }, i) => (
                <div
                  key={label}
                  className={`glass-card rounded-2xl p-8 text-center group transition-all duration-500 ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${600 + i * 150}ms` }}
                >
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-5 transition-transform duration-300 group-hover:scale-110`}
                    style={{ boxShadow: `0 8px 25px ${glow}` }}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-4xl font-bold font-['Space_Grotesk'] gradient-text-orange mb-1">
                    {count}{suffix}
                  </div>
                  <h3 className="text-white font-bold font-['Space_Grotesk'] text-lg mb-2">{label}</h3>
                  <p className="text-slate-500 text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Philosophy ── */}
          <div className="glass-card rounded-3xl p-10 lg:p-14 text-center gradient-border">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="p-2 bg-orange-500/10 rounded-xl">
                <Heart className="h-5 w-5 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold font-['Space_Grotesk'] text-white">Professional Philosophy</h3>
            </div>
            <p className="text-slate-400 max-w-3xl mx-auto leading-relaxed">
              I believe in continuous learning and staying updated with emerging technologies. My international
              experience at ENKIVEDA in Dubai has strengthened my approach of combining technical expertise with
              creative problem-solving to deliver solutions that not only meet requirements but exceed expectations.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mt-10">
              {[
                { title: "Clean Code", desc: "Writing maintainable, readable, and efficient code" },
                { title: "Collaboration", desc: "Working effectively in international teams and agile environments" },
                { title: "Innovation", desc: "Exploring cloud technologies and modern development solutions" },
              ].map(({ title, desc }) => (
                <div key={title}>
                  <h4 className="text-orange-400 font-bold font-['Space_Grotesk'] text-lg mb-2">{title}</h4>
                  <p className="text-slate-500 text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
