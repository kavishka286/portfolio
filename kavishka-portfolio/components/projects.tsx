"use client"

import { useEffect, useRef, useState } from "react"
import { Github, ExternalLink, Leaf, Smartphone, Globe, Heart, CreditCard, Utensils, Database, Zap } from "lucide-react"

function useInView(threshold = 0.05) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

const categories = ["All", "Web App", "Mobile App", "Backend", "Website", "Booking Platform", "Mobile Game"]

const projects = [
  {
    title: "Taxi App",
    category: "Mobile App",
    description: "Full-featured taxi booking app with real-time tracking, driver matching, and payment integration.",
    image: "/images/taxi-app-real.png",
    icon: Smartphone,
    gradient: "from-yellow-500 to-orange-500",
    glow: "rgba(234,179,8,0.25)",
    tags: ["React Native", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/DinuthRashmika/Taxi_K",
    categoryColor: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  },
  {
    title: "Online Food Ordering",
    category: "Web App",
    description: "Complete food delivery platform with restaurant management, order tracking, and secure payment.",
    image: "/images/food-ordering-real.png",
    icon: Utensils,
    gradient: "from-orange-500 to-red-600",
    glow: "rgba(249,115,22,0.25)",
    tags: ["React", "Spring Boot", "MongoDB"],
    githubUrl: "https://github.com/DinuthRashmika/Fast-Food",
    categoryColor: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  },
  {
    title: "Eco Graw",
    category: "Mobile App",
    description: "Sustainable agriculture app promoting eco-friendly farming with real-time monitoring.",
    image: "/images/eco-graw-real.png",
    icon: Leaf,
    gradient: "from-green-500 to-emerald-600",
    glow: "rgba(16,185,129,0.25)",
    tags: ["React Native", "Firebase"],
    githubUrl: "https://github.com/kavishka286/EcoApp",
    categoryColor: "bg-green-500/20 text-green-400 border-green-500/30",
  },
  {
    title: "Simple Game",
    category: "Mobile Game",
    description: "Interactive mobile game with engaging gameplay mechanics and smooth UX design.",
    image: "/images/simple-game-real.png",
    icon: Zap,
    gradient: "from-purple-500 to-violet-600",
    glow: "rgba(139,92,246,0.25)",
    tags: ["Kotlin"],
    githubUrl: "https://github.com/kavishka286/Game-Mad",
    categoryColor: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  },
  {
    title: "Fabric Management System",
    category: "Web App",
    description: "Comprehensive system for managing fabric inventory, orders, and textile business operations.",
    image: "/images/fabric-management-real.png",
    icon: Globe,
    gradient: "from-blue-500 to-indigo-600",
    glow: "rgba(59,130,246,0.25)",
    tags: ["React", "Node.js", "MongoDB", "Express.js"],
    githubUrl: "https://github.com/kavishka286/Fammy-",
    categoryColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  },
  {
    title: "Medicare System",
    category: "Web App",
    description: "Healthcare management platform for patient records, appointments, and medical data.",
    image: "/images/medicare-system-real.png",
    icon: Heart,
    gradient: "from-red-500 to-rose-600",
    glow: "rgba(239,68,68,0.25)",
    tags: ["React", "Node.js", "MongoDB", "Express.js"],
    githubUrl: "https://github.com/kavishka286/Medicare",
    categoryColor: "bg-red-500/20 text-red-400 border-red-500/30",
  },
  {
    title: "Eco Pro",
    category: "Website",
    description: "Modern agricultural website promoting sustainable farming and eco-friendly solutions.",
    image: "/images/eco-pro-real.png",
    icon: Leaf,
    gradient: "from-emerald-500 to-green-600",
    glow: "rgba(16,185,129,0.25)",
    tags: ["React", "MongoDB", "Express.js", "Node.js"],
    githubUrl: "https://github.com/Dushxn/EcoPro",
    categoryColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  },
  {
    title: "Finance Management",
    category: "Backend",
    description: "Robust API for financial data management, transaction processing, and secure authentication.",
    image: "/images/finance-management-real.png",
    icon: Database,
    gradient: "from-teal-500 to-cyan-600",
    glow: "rgba(20,184,166,0.25)",
    tags: ["Node.js", "Express.js", "REST API", "Auth"],
    githubUrl: "https://github.com/kavishka286/Finance-management-system",
    categoryColor: "bg-teal-500/20 text-teal-400 border-teal-500/30",
  },
  {
    title: "Online Banking System",
    category: "Web App",
    description: "Secure banking platform with transaction management, account services, and financial operations.",
    image: "/images/banking-system-real.png",
    icon: CreditCard,
    gradient: "from-indigo-500 to-violet-600",
    glow: "rgba(99,102,241,0.25)",
    tags: ["Java", "SQL"],
    githubUrl: "https://github.com/kavishka286/Online_banking_system",
    categoryColor: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
  },
  {
    title: "EVCS Booking Platform",
    category: "Booking Platform",
    description: "Mobile and web app for booking EV charging stations with real-time availability.",
    image: "/images/car.jpg",
    icon: Zap,
    gradient: "from-sky-500 to-blue-600",
    glow: "rgba(14,165,233,0.25)",
    tags: ["React", "C#", "Kotlin", "MongoDB"],
    githubUrl: "https://github.com/DinuthRashmika/Evcs-booking-platform",
    categoryColor: "bg-sky-500/20 text-sky-400 border-sky-500/30",
  },
]

const tagColors: Record<string, string> = {
  "React": "from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-400",
  "React Native": "from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-400",
  "Node.js": "from-green-500/20 to-green-500/5 border-green-500/30 text-green-400",
  "Express.js": "from-slate-500/20 to-slate-500/5 border-slate-500/30 text-slate-400",
  "MongoDB": "from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400",
  "Firebase": "from-yellow-500/20 to-yellow-500/5 border-yellow-500/30 text-yellow-400",
  "Spring Boot": "from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400",
  "Kotlin": "from-violet-500/20 to-violet-500/5 border-violet-500/30 text-violet-400",
  "Java": "from-red-500/20 to-red-500/5 border-red-500/30 text-red-400",
  "SQL": "from-orange-500/20 to-orange-500/5 border-orange-500/30 text-orange-400",
  "C#": "from-purple-500/20 to-purple-500/5 border-purple-500/30 text-purple-400",
  "REST API": "from-slate-500/20 to-slate-500/5 border-slate-500/30 text-slate-400",
  "Auth": "from-rose-500/20 to-rose-500/5 border-rose-500/30 text-rose-400",
  "default": "from-white/5 to-white/5 border-white/10 text-slate-400",
}

function getTagColor(tag: string) {
  return tagColors[tag] || tagColors["default"]
}

export function Projects() {
  const { ref, inView } = useInView()
  const [activeFilter, setActiveFilter] = useState("All")

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.category === activeFilter)

  return (
    <section id="projects" className="py-24 bg-[#020817] relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(249,115,22,0.04) 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="section-tag mx-auto w-fit">Portfolio</div>
            <h2 className="text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white">
              Featured{" "}
              <span className="gradient-text-orange">Projects</span>
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              A showcase of what I've built — from mobile apps to backend systems
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeFilter === cat
                    ? "bg-orange-500 text-white"
                    : "glass text-slate-400 hover:text-white border border-white/08"
                }`}
                style={activeFilter === cat ? { boxShadow: "0 0 20px rgba(249,115,22,0.4)" } : {}}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filtered.map((project, index) => (
              <div
                key={project.title}
                className={`glass-card rounded-2xl overflow-hidden group transition-all duration-500 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/40 to-transparent" />

                  {/* Category badge — top left */}
                  <div className="absolute top-3 left-3">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${project.categoryColor}`}>
                      {project.category}
                    </span>
                  </div>

                  {/* Icon badge — bottom left */}
                  <div className="absolute bottom-3 left-3">
                    <div
                      className={`w-9 h-9 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
                      style={{ boxShadow: `0 4px 15px ${project.glow}` }}
                    >
                      <project.icon className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  {/* GitHub hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 z-10">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl font-semibold text-white text-sm flex items-center gap-2 btn-gradient"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github className="h-4 w-4" />
                      View Code
                    </a>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <h3 className="text-white font-bold font-['Space_Grotesk'] text-lg mb-2 group-hover:text-orange-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gradient-to-r border ${getTagColor(tag)}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-orange-400 text-sm font-medium transition-colors duration-200"
                  >
                    <Github className="h-4 w-4" />
                    View on GitHub
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* GitHub CTA */}
          <div className="text-center">
            <p className="text-slate-500 mb-6 text-sm">Want to see everything?</p>
            <a
              href="https://github.com/kavishka286"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white btn-gradient text-sm"
            >
              <Github className="h-5 w-5" />
              View All on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
