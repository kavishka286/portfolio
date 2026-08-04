"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { Mail, Phone, Github, Linkedin, MapPin, Send, CheckCircle2, Loader2 } from "lucide-react"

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

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "senavirathnakavishka86@gmail.com",
    href: "mailto:kavishkasenavirathna6@gmail.com",
    gradient: "from-orange-500 to-amber-600",
    glow: "rgba(249,115,22,0.2)",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+94 74 093 6503",
    href: "tel:0740936503",
    gradient: "from-emerald-500 to-teal-600",
    glow: "rgba(16,185,129,0.2)",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/kavishka286",
    href: "https://github.com/kavishka286",
    gradient: "from-slate-500 to-slate-600",
    glow: "rgba(100,116,139,0.2)",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/senavirathna",
    href: "https://www.linkedin.com/in/senavirathna",
    gradient: "from-blue-500 to-indigo-600",
    glow: "rgba(59,130,246,0.2)",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Sri Lanka 🇱🇰",
    href: null,
    gradient: "from-red-500 to-rose-600",
    glow: "rgba(239,68,68,0.2)",
  },
]

const quickLinks = ["Home", "About", "Skills", "Projects", "Services", "Certifications", "Contact"]

export function Contact() {
  const { ref, inView } = useInView()
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
    setFormData({ name: "", email: "", subject: "", message: "" })
    setTimeout(() => setSubmitted(false), 4000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #020817 0%, #0a0f1e 100%)" }}>
      {/* Background orbs */}
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)", filter: "blur(60px)" }}
      />
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)", filter: "blur(60px)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="section-tag mx-auto w-fit">Get In Touch</div>
            <h2 className="text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white">
              Let's{" "}
              <span className="gradient-text-orange">Connect</span>
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              Have a project in mind? Let's discuss how we can bring your ideas to life.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* ── Left: Info ── */}
            <div
              className={`space-y-6 transition-all duration-1000 delay-200 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
            >
              <div>
                <h3 className="text-2xl font-bold font-['Space_Grotesk'] text-white mb-3">
                  Let's Start a Conversation
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  I'm always interested in new opportunities and exciting projects. Whether you have a question,
                  want to collaborate, or just want to say hello — feel free to reach out!
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-3">
                {contactInfo.map(({ icon: Icon, label, value, href, gradient, glow }) => (
                  <div
                    key={label}
                    className="glass-card rounded-2xl p-4 flex items-center gap-4 group"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}
                      style={{ boxShadow: `0 6px 20px ${glow}` }}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs uppercase tracking-widest font-medium">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-white text-sm font-medium hover:text-orange-400 transition-colors duration-200"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-white text-sm font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Right: Form ── */}
            <div
              className={`transition-all duration-1000 delay-400 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
            >
              <div className="glass-card rounded-2xl p-8 gradient-border">
                <h3 className="text-xl font-bold font-['Space_Grotesk'] text-white mb-6">Send a Message</h3>

                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h4 className="text-white font-bold font-['Space_Grotesk'] text-xl mb-2">Message Sent!</h4>
                    <p className="text-slate-400 text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-slate-400 text-xs font-medium uppercase tracking-widest mb-2">
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="form-input"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-slate-400 text-xs font-medium uppercase tracking-widest mb-2">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="form-input"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-slate-400 text-xs font-medium uppercase tracking-widest mb-2">
                        Subject
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="Project inquiry, collaboration..."
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-slate-400 text-xs font-medium uppercase tracking-widest mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="form-input resize-none"
                        placeholder="Tell me about your project..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 rounded-xl font-semibold text-white btn-gradient flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* ── Footer ── */}
          <div className="mt-24 pt-8 border-t border-white/05">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center">
                    <span className="text-white font-bold text-sm font-['Space_Grotesk']">KS</span>
                  </div>
                  <h4 className="text-white font-bold font-['Space_Grotesk']">Kavishka Senavirathna</h4>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Full-Stack Developer passionate about creating innovative digital solutions. Let's build something amazing together.
                </p>
              </div>

              <div>
                <h4 className="text-white font-bold font-['Space_Grotesk'] mb-4">Quick Links</h4>
                <div className="grid grid-cols-2 gap-1">
                  {quickLinks.map((link) => (
                    <button
                      key={link}
                      onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
                      className="text-left text-slate-500 hover:text-orange-400 text-sm transition-colors duration-200 py-1"
                    >
                      {link}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-white font-bold font-['Space_Grotesk'] mb-4">Get In Touch</h4>
                <div className="space-y-2 text-sm text-slate-500">
                  <p>kavishkasenavirathna6@gmail.com</p>
                  <p>+94 74 093 6503</p>
                  <p>Sri Lanka 🇱🇰</p>
                </div>
                <div className="flex gap-3 mt-4">
                  {[
                    { href: "https://github.com/kavishka286", icon: Github },
                    { href: "https://www.linkedin.com/in/senavirathna", icon: Linkedin },
                    { href: "mailto:kavishkasenavirathna6@gmail.com", icon: Mail },
                  ].map(({ href, icon: Icon }) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-xl glass border border-white/08 flex items-center justify-center text-slate-400 hover:text-orange-400 hover:border-orange-500/30 transition-all duration-300"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/05 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-slate-600 text-sm">
                © {new Date().getFullYear()} Kavishka Senavirathna. All rights reserved.
              </p>
              <p className="text-slate-600 text-sm">
                Built with{" "}
                <span className="gradient-text-orange">Next.js</span>
                {" "}+{" "}
                <span className="gradient-text-violet">TailwindCSS</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
