"use client"

import { useEffect, useRef, useState } from "react"
import { Award, ExternalLink, BadgeCheck, Calendar, Building2 } from "lucide-react"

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

const certGroups = [
  {
    issuer: "Microsoft × Coursera",
    year: "2026",
    logo: "MS",
    gradient: "from-blue-500 to-cyan-500",
    glow: "rgba(59,130,246,0.25)",
    borderColor: "border-blue-500/30",
    tagColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    certs: [
      {
        title: "Introduction to Microsoft Azure Cloud Services",
        description: "Foundational cloud computing concepts, Azure core services, security, privacy, compliance, and trust.",
        badge: "Cloud",
        badgeColor: "bg-cyan-500/15 text-cyan-400 border-cyan-500/25",
      },
      {
        title: "Essentials with Azure Fundamentals",
        description: "Azure infrastructure, core cloud services, pricing, SLAs, and service lifecycles.",
        badge: "Azure",
        badgeColor: "bg-blue-500/15 text-blue-400 border-blue-500/25",
      },
    ],
  },
  {
    issuer: "University of Moratuwa",
    year: "2022",
    logo: "UoM",
    gradient: "from-violet-500 to-purple-600",
    glow: "rgba(139,92,246,0.25)",
    borderColor: "border-violet-500/30",
    tagColor: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    certs: [
      {
        title: "Python for Beginners",
        description: "Core Python programming concepts — variables, data types, loops, functions, and OOP fundamentals.",
        badge: "Python",
        badgeColor: "bg-yellow-500/15 text-yellow-400 border-yellow-500/25",
      },
      {
        title: "Python Programming",
        description: "Advanced Python — file handling, modules, error handling, and working with libraries.",
        badge: "Python",
        badgeColor: "bg-yellow-500/15 text-yellow-400 border-yellow-500/25",
      },
      {
        title: "Web Design for Beginners",
        description: "HTML5, CSS3 fundamentals, responsive design principles, and basic JavaScript interactions.",
        badge: "Web",
        badgeColor: "bg-orange-500/15 text-orange-400 border-orange-500/25",
      },
    ],
  },
]

export function Certifications() {
  const { ref, inView } = useInView()

  return (
    <section id="certifications" className="py-24 bg-[#020817] relative overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(139,92,246,0.05) 0%, transparent 60%)" }}
      />
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.04) 0%, transparent 70%)", filter: "blur(60px)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="section-tag mx-auto w-fit">Credentials</div>
            <h2 className="text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white">
              My{" "}
              <span className="gradient-text-violet">Certifications</span>
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              Professional credentials and continuous learning milestones
            </p>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-8 mb-16">
            {[
              { value: "5", label: "Certifications Earned", icon: BadgeCheck, color: "text-orange-400" },
              { value: "2", label: "Issuing Organizations", icon: Building2, color: "text-violet-400" },
              { value: "2026", label: "Latest Certificate", icon: Calendar, color: "text-cyan-400" },
            ].map(({ value, label, icon: Icon, color }, i) => (
              <div
                key={label}
                className={`glass-card rounded-2xl px-8 py-5 text-center transition-all duration-500 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className={`text-3xl font-bold font-['Space_Grotesk'] ${color} mb-1`}>{value}</div>
                <div className="flex items-center gap-1.5 justify-center text-slate-500 text-xs">
                  <Icon className={`h-3.5 w-3.5 ${color}`} />
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Certification Groups */}
          <div className="space-y-10">
            {certGroups.map((group, gi) => (
              <div
                key={group.issuer}
                className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${200 + gi * 200}ms` }}
              >
                {/* Group Header */}
                <div className="flex items-center gap-4 mb-6">
                  {/* Issuer logo */}
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${group.gradient} flex items-center justify-center font-bold text-white text-sm font-['Space_Grotesk'] flex-shrink-0`}
                    style={{ boxShadow: `0 8px 25px ${group.glow}` }}
                  >
                    {group.logo}
                  </div>
                  <div>
                    <h3 className="text-white font-bold font-['Space_Grotesk'] text-xl">{group.issuer}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="h-3.5 w-3.5 text-slate-500" />
                      <span className="text-slate-500 text-sm">{group.year}</span>
                      <span className="text-slate-700 mx-1">·</span>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${group.tagColor}`}>
                        <BadgeCheck className="h-3 w-3" />
                        {group.certs.length} Certificate{group.certs.length > 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>

                  {/* Divider line */}
                  <div className="flex-1 h-px ml-4" style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.06), transparent)" }} />
                </div>

                {/* Certs Grid */}
                <div className={`grid md:grid-cols-${group.certs.length === 2 ? "2" : "3"} gap-5 ml-0 lg:ml-18`}>
                  {group.certs.map((cert, ci) => (
                    <div
                      key={cert.title}
                      className={`glass-card rounded-2xl p-6 relative overflow-hidden group transition-all duration-500 ${
                        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                      }`}
                      style={{ transitionDelay: `${300 + gi * 200 + ci * 120}ms` }}
                    >
                      {/* Top accent line */}
                      <div
                        className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                        style={{ background: `linear-gradient(90deg, transparent, ${group.gradient.includes("blue") ? "#3b82f6" : "#8b5cf6"}, transparent)` }}
                      />

                      {/* Hover glow */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                        style={{ background: `radial-gradient(circle at 20% 20%, ${group.glow} 0%, transparent 60%)` }}
                      />

                      {/* Award icon */}
                      <div className="relative flex items-start justify-between mb-4">
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${group.gradient} flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}
                          style={{ boxShadow: `0 6px 20px ${group.glow}` }}
                        >
                          <Award className="w-5 h-5 text-white" />
                        </div>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${cert.badgeColor}`}>
                          {cert.badge}
                        </span>
                      </div>

                      {/* Content */}
                      <h4 className="text-white font-bold font-['Space_Grotesk'] text-[15px] leading-snug mb-2 relative group-hover:text-orange-400 transition-colors duration-300">
                        {cert.title}
                      </h4>
                      <p className="text-slate-500 text-xs leading-relaxed relative">
                        {cert.description}
                      </p>

                      {/* Verified badge */}
                      <div className="flex items-center gap-1.5 mt-4 relative">
                        <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400 text-xs font-medium">Verified Certificate</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <p className="text-slate-600 text-sm">Continuously learning and adding new credentials</p>
          </div>
        </div>
      </div>
    </section>
  )
}
