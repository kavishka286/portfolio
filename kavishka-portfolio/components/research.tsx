"use client"

import React from "react"
import { 
  Sparkles, 
  Cpu, 
  Flame, 
  Activity, 
  ShieldAlert, 
  Ambulance, 
  CheckCircle2, 
  Github 
} from "lucide-react"

export default function ResearchSection() {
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
          "Engineered a vision-based accident detection and triage engine utilizing a custom-trained YOLOv11 model to continuously monitor traffic flow and distinguish active vehicles from collision incidents with 85.2% accuracy.",
      },
      {
        icon: Flame,
        title: "Fire & Smoke Verification Thread",
        description:
          "Developed a parallel computer vision thread specifically for secondary fire and smoke detection, providing critical situational context beyond standard impact sensors.",
      },
      {
        icon: Activity,
        title: "6-Parameter Multi-Criteria Triage",
        description:
          "Architected a dynamic triage algorithm calculating an urgency score (0–100) using a weighted linear combination of vehicle vulnerability, location risk, and time-of-day.",
      },
      {
        icon: ShieldAlert,
        title: "Critical 'Fire Override' System",
        description:
          "Implemented a safety mechanism that instantly bypasses standard triage calculations, forcing the urgency score to maximum (100) upon thermal or fire hazard detection.",
      },
      {
        icon: Ambulance,
        title: "Golden Hour Automated SOS Dispatch",
        description:
          "Automated the direct transmission of SOS alerts with precise GPS coordinates, severity metrics, and diagnostic context to nearest medical facilities, significantly reducing emergency response latency.",
      },
    ],
    achievements: [
      "YOLOv11 Perception Layer Optimization",
      "Parallel Multi-threaded Fire/Smoke Engine",
      "6-Parameter Triage Algorithm (0–100 Score)",
      "Golden Hour Response Latency Reduction",
    ],
    tags: [
      "Computer Vision",
      "YOLOv11",
      "Python",
      "PyTorch",
      "OpenCV",
      "Multi-Criteria Triage",
      "Emergency SOS / GPS Integration",
      "AI & Machine Learning",
    ],
  }

  return (
    <section className="bg-[#0B0F19] py-16 px-4 md:px-8 text-slate-100 min-h-screen">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex items-center gap-2.5 mb-2">
          <Sparkles className="w-5 h-5 text-orange-500 shrink-0" />
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-100">
            AI & Vision Research
          </h2>
        </div>
        <p className="text-slate-400 text-sm md:text-base mb-8">
          Applied research focused on deep learning, computer vision, and real-time emergency coordination systems.
        </p>

        {/* White Main Research Card */}
        <div className="bg-white text-slate-900 rounded-2xl p-6 md:p-8 shadow-2xl border border-slate-100">
          {/* Card Top Header */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div>
              {/* Featured Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200/60 text-orange-600 text-xs font-semibold mb-3">
                <Sparkles className="w-3 h-3" />
                Featured Research
              </div>
              <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
                {researchData.title}
              </h3>
              <p className="text-slate-500 text-xs md:text-sm font-medium mt-1">
                {researchData.module}
              </p>
            </div>

            {/* Actions: View Code Button & Accuracy Box */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={researchData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors shadow-2xs"
              >
                <Github className="w-4 h-4" />
                View Code
              </a>

              <div className="bg-orange-50/80 border border-orange-100 rounded-xl px-4 py-2 text-center min-w-[90px]">
                <span className="block text-lg font-bold text-orange-600 leading-tight">
                  {researchData.accuracy}
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  ACCURACY
                </span>
              </div>
            </div>
          </div>

          {/* Highlights Grid (2 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            {researchData.highlights.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={index}
                  className="bg-[#F8FAFC] border border-slate-100 rounded-xl p-4 flex gap-3.5 items-start"
                >
                  <div className="bg-white border border-slate-200/80 rounded-lg p-2 shrink-0 shadow-2xs">
                    <Icon className="w-4 h-4 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="text-xs md:text-sm font-bold text-slate-900 mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Core Achievements & Contributions */}
          <div className="bg-[#F8FAFC] border border-slate-200/60 rounded-xl p-4 my-6">
            <h4 className="text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-3">
              CORE ACHIEVEMENTS & CONTRIBUTIONS
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs font-medium text-slate-700">
              {researchData.achievements.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            {researchData.tags.map((tag, idx) => (
              <span
                key={idx}
                className="bg-slate-100 text-slate-600 text-[11px] font-medium px-3 py-1 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}