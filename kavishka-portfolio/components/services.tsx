"use client"

import { useEffect, useRef, useState } from "react"
import { Globe, Smartphone, Code, Cloud, Palette, Zap, CheckCircle2 } from "lucide-react"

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

const services = [
  {
    title: "Web Development",
    description: "Full-stack web applications with modern frameworks — React, Angular, and Node.js for performant, scalable experiences.",
    icon: Globe,
    gradient: "from-blue-500 to-indigo-600",
    glow: "rgba(59,130,246,0.3)",
    features: ["Responsive Design", "Modern Frameworks", "SEO Friendly", "Cross-Browser Compatible"],
  },
  {
    title: "Mobile App Dev",
    description: "Cross-platform mobile applications using React Native, delivering native performance for both iOS and Android.",
    icon: Smartphone,
    gradient: "from-violet-500 to-purple-600",
    glow: "rgba(139,92,246,0.3)",
    features: ["Native Performance", "Cross-Platform", "App Store Ready", "Offline Capabilities"],
  },
  {
    title: "Full-Stack Solutions",
    description: "End-to-end development from database design to user interface — complete product delivery under one roof.",
    icon: Code,
    gradient: "from-emerald-500 to-teal-600",
    glow: "rgba(16,185,129,0.3)",
    features: ["Database Design", "API Development", "Authentication", "Real-time Features"],
  },
  {
    title: "API Integration & Cloud",
    description: "Third-party API integrations and cloud deployment on AWS and Azure for scalable, resilient architectures.",
    icon: Cloud,
    gradient: "from-cyan-500 to-sky-600",
    glow: "rgba(6,182,212,0.3)",
    features: ["REST APIs", "Cloud Deployment", "3rd-Party Integrations", "Scalable Architecture"],
  },
  {
    title: "UI/UX Design",
    description: "Intuitive user interface design and prototyping with Figma — from wireframes to polished design systems.",
    icon: Palette,
    gradient: "from-pink-500 to-rose-600",
    glow: "rgba(236,72,153,0.3)",
    features: ["Wireframing", "Prototyping", "User Research", "Design Systems"],
  },
  {
    title: "Technical Consulting",
    description: "Technology advice and architecture planning — code reviews, tech stack selection, and performance optimization.",
    icon: Zap,
    gradient: "from-amber-500 to-yellow-600",
    glow: "rgba(245,158,11,0.3)",
    features: ["Architecture Planning", "Tech Stack Selection", "Code Reviews", "Performance Audit"],
  },
]

export function Services() {
  const { ref, inView } = useInView()

  return (
    <section id="services" className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #020817 0%, #0a0f1e 50%, #020817 100%)" }}>
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(139,92,246,0.04) 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="section-tag mx-auto w-fit">What I Do</div>
            <h2 className="text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white">
              My{" "}
              <span className="gradient-text-violet">Services</span>
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              Comprehensive development services to bring your digital vision to life
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`glass-card rounded-2xl p-7 group relative overflow-hidden transition-all duration-500 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${service.glow} 0%, transparent 60%)`,
                  }}
                />

                {/* Icon */}
                <div
                  className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110`}
                  style={{ boxShadow: `0 8px 25px ${service.glow}` }}
                >
                  <service.icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-white font-bold font-['Space_Grotesk'] text-xl mb-3 relative">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 relative">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 relative">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 flex-shrink-0" />
                      <span className="text-slate-400">{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Bottom gradient line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, ${service.gradient.includes("blue") ? "#3b82f6" : service.gradient.includes("violet") ? "#8b5cf6" : service.gradient.includes("emerald") ? "#10b981" : service.gradient.includes("cyan") ? "#06b6d4" : service.gradient.includes("pink") ? "#ec4899" : "#f59e0b"}, transparent)` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
