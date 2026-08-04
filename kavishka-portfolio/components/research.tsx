"use client"

import React, { useEffect, useRef, useState } from "react"
import { Sparkles, Cpu, Flame, Activity, ShieldAlert, Ambulance, CheckCircle2, Github, Brain, ExternalLink } from "lucide-react"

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

const researchData = {
  title: "Real-Time Intelligent Road Safety Monitoring System",
  module: "Emergency Coordination and Prioritization Module (RoadSafety)",
  githubUrl: "https://github.com/DinuthRashmika/Road_Safety_Monitoring-_System",
  accuracy: "85.2%",
  highlights: [
    {
      icon: Cpu,
      title: "YOLOv11 Vision Perception",
      description:
        "Engineered a vision-based accident detection engine utilizing a custom-trained YOLOv11 model to continuously monitor traffic flow with 85.2% accuracy.",
      gradient: "from-orange-500 to-amber-600",
    },
    {
      icon: Flame,
      title: "Fire & Smoke Verification",
      description:
        "Developed a parallel computer vision thread for secondary fire and smoke detection, providing critical situational context beyond standard impact sensors.",
      gradient: "from-red-500 to-rose-600",
    },
    {
      icon: Activity,
      title: "6-Parameter Triage Algorithm",
      description:
        "Architected a dynamic triage algorithm calculating urgency scores (0–100) using weighted linear combinations of vehicle vulnerability and location risk.",
      gradient: "from-violet-500 to-purple-600",
    },
    {
      icon: ShieldAlert,
      title: "Critical Fire Override",
      description:
        "Implemented a safety mechanism that instantly bypasses triage calculations, forcing urgency to maximum (100) upon fire or thermal hazard detection.",
      gradient: "from-pink-500 to-rose-600",
    },
    {
      icon: Ambulance,
      title: "Golden Hour SOS Dispatch",
      description:
        "Automated transmission of SOS alerts with GPS coordinates and severity metrics to nearest medical facilities, significantly reducing emergency response latency.",
      gradient: "from-emerald-500 to-teal-600",
    },
  ],
  achievements: [
    "YOLOv11 Perception Layer Optimization",
    "Parallel Multi-threaded Fire/Smoke Engine",
    "6-Parameter Triage Algorithm (0–100 Score)",
    "Golden Hour Response Latency Reduction",
  ],
  tags: ["Computer Vision", "YOLOv11", "Python", "PyTorch", "OpenCV", "Multi-Criteria Triage", "Emergency SOS / GPS", "AI & Machine Learning"],
}

export default function ResearchSection() {
  const { ref, inView } = useInView()

  return (
    <section id="research" className="py-24 bg-[#020817] relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(139,92,246,0.05) 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="section-tag mx-auto w-fit">Research</div>
            <h2 className="text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white">
              AI &{" "}
              <span className="gradient-text-violet">Vision Research</span>
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              Applied research focused on deep learning, computer vision, and real-time emergency systems
            </p>
          </div>

          {/* Main Research Card */}
          <div className="glass-card rounded-3xl p-8 lg:p-10 gradient-border">
            {/* Card Header */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-10">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 bg-violet-500/10 rounded-xl">
                    <Brain className="w-5 h-5 text-violet-400" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold">
                    <Sparkles className="w-3 h-3" />
                    Featured Research
                  </div>
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold font-['Space_Grotesk'] text-white mb-2">
                  {researchData.title}
                </h3>
                <p className="text-slate-400 text-sm">{researchData.module}</p>
              </div>

              <div className="flex items-center gap-4 flex-shrink-0">
                <div className="glass-card rounded-2xl p-4 text-center min-w-[100px]">
                  <div className="text-2xl font-bold font-['Space_Grotesk'] gradient-text-orange">
                    {researchData.accuracy}
                  </div>
                  <div className="text-slate-500 text-xs uppercase tracking-widest mt-1">Accuracy</div>
                </div>

                <a
                  href={researchData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white text-sm btn-gradient"
                >
                  <Github className="w-4 h-4" />
                  View Code
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Highlights Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {researchData.highlights.map((item, i) => (
                <div
                  key={i}
                  className={`rounded-2xl p-5 flex gap-4 items-start transition-all duration-500 group hover:border-white/10 border border-white/04 ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                  style={{
                    transitionDelay: `${200 + i * 100}ms`,
                    background: "rgba(255,255,255,0.02)",
                  }}
                >
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}
                  >
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold font-['Space_Grotesk'] text-sm mb-1">{item.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Achievements */}
            <div
              className="rounded-2xl p-6 mb-6"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}
            >
              <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">
                Core Achievements & Contributions
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {researchData.achievements.map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2">
              {researchData.tags.map((tag) => (
                <span key={tag} className="tech-pill">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}