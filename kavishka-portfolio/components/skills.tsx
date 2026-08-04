"use client"

import { useEffect, useRef, useState } from "react"
import { Code, Database, Cloud, Wrench, Layers, Cpu } from "lucide-react"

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

const skillCategories = [
  {
    title: "Frontend",
    icon: Code,
    gradient: "from-violet-500 to-purple-600",
    glow: "rgba(139,92,246,0.3)",
    skills: ["React", "TypeScript", "React Native", "Angular", "Bootstrap", "Next.js"],
  },
  {
    title: "Backend",
    icon: Database,
    gradient: "from-emerald-500 to-teal-600",
    glow: "rgba(16,185,129,0.3)",
    skills: ["Node.js", "Express.js", "Python", "C# .NET", "Spring Boot", "REST APIs"],
  },
  {
    title: "Cloud & Database",
    icon: Cloud,
    gradient: "from-orange-500 to-amber-600",
    glow: "rgba(249,115,22,0.3)",
    skills: ["MongoDB", "Firebase", "SQL", "AWS", "Docker", "Azure Functions"],
  },
  {
    title: "Tools",
    icon: Wrench,
    gradient: "from-cyan-500 to-blue-600",
    glow: "rgba(6,182,212,0.3)",
    skills: ["GitHub", "VS Code", "Visual Studio", "Figma", "Canva", "Postman"],
  },
]

const progressSkills = [
  { group: "Languages", items: [
    { name: "JavaScript / TypeScript", level: 90, color: "from-yellow-500 to-orange-500" },
    { name: "Python", level: 85, color: "from-blue-500 to-cyan-500" },
    { name: "C#", level: 80, color: "from-violet-500 to-purple-600" },
    { name: "Java", level: 75, color: "from-red-500 to-rose-600" },
  ]},
  { group: "Frameworks", items: [
    { name: "React / React Native", level: 90, color: "from-cyan-400 to-blue-500" },
    { name: "Node.js / Express", level: 85, color: "from-green-500 to-emerald-600" },
    { name: "Spring Boot", level: 75, color: "from-emerald-500 to-teal-600" },
    { name: "Angular", level: 70, color: "from-red-500 to-pink-600" },
  ]},
  { group: "Other", items: [
    { name: "API Development", level: 90, color: "from-orange-500 to-amber-500" },
    { name: "Database Design", level: 85, color: "from-violet-500 to-indigo-600" },
    { name: "UI/UX Design", level: 80, color: "from-pink-500 to-rose-600" },
    { name: "Cloud Deployment", level: 75, color: "from-cyan-500 to-sky-600" },
  ]},
]

export function Skills() {
  const { ref, inView } = useInView()

  return (
    <section id="skills" className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #020817 0%, #0a0f1e 50%, #020817 100%)" }}>
      {/* Background accents */}
      <div
        className="absolute top-0 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)", filter: "blur(60px)" }}
      />
      <div
        className="absolute bottom-0 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)", filter: "blur(60px)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="section-tag mx-auto w-fit">Technical Skills</div>
            <h2 className="text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white">
              My{" "}
              <span className="gradient-text-orange">Arsenal</span>
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              Technologies and tools I wield to bring ideas to life
            </p>
          </div>

          {/* Category Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {skillCategories.map((cat, i) => (
              <div
                key={cat.title}
                className={`glass-card rounded-2xl p-6 group transition-all duration-500 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110`}
                  style={{ boxShadow: `0 8px 25px ${cat.glow}` }}
                >
                  <cat.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-white font-bold font-['Space_Grotesk'] text-lg mb-4">{cat.title}</h3>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="tech-pill"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Progress Bars */}
          <div className="glass-card rounded-3xl p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-violet-600 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-xl font-bold font-['Space_Grotesk'] text-white">Proficiency Levels</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-10">
              {progressSkills.map(({ group, items }) => (
                <div key={group}>
                  <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-6">{group}</h4>
                  <div className="space-y-6">
                    {items.map((skill, idx) => (
                      <div key={skill.name}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white text-sm font-medium">{skill.name}</span>
                          <span className="text-orange-400 text-xs font-bold">{skill.level}%</span>
                        </div>
                        <div className="skill-bar-track">
                          <div
                            className={`skill-bar-fill bg-gradient-to-r ${skill.color}`}
                            style={{
                              width: inView ? `${skill.level}%` : "0%",
                              transitionDelay: `${600 + idx * 150}ms`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
