"use client";
import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ArrowUp,
} from "lucide-react";
import { SectionHeading } from "./section-heading";
const email = "senavirathnakavishka86@gmail.com";
export function Contact() {
  const [draftOpened, setDraftOpened] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = String(data.get("subject") || "Portfolio enquiry");
    const body = `Name: ${data.get("name")}\nReply to: ${data.get("email")}\n\n${data.get("message")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraftOpened(true);
  }
  return (
    <>
      <section id="contact" className="section contact-section">
        <div className="container">
          <SectionHeading
            number="09"
            eyebrow="Contact"
            title="Let's build something dependable."
          >
            Open to Associate Software Engineer, Software Engineer, Backend,
            Full-Stack and .NET Developer opportunities.
          </SectionHeading>
          <div className="contact-grid">
            <div className="contact-copy">
              <h3>Start a conversation.</h3>
              <p>
                For engineering opportunities, collaboration or a conversation
                about my work, get in touch.
              </p>
              <a className="contact-email" href={`mailto:${email}`}>
                <Mail size={20} />
                <span>{email}</span>
                <ArrowUpRight size={18} />
              </a>
              <p className="location">
                <MapPin size={17} /> Sri Lanka
              </p>
              <p className="location">
                <a href="tel:+94740936503">+94 74 093 6503</a>
              </p>
              <div className="actions">
                <a
                  className="button secondary"
                  href="https://github.com/kavishka286"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={17} /> GitHub
                </a>
                <a
                  className="button secondary"
                  href="https://www.linkedin.com/in/senavirathna/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={17} /> LinkedIn
                </a>
              </div>
            </div>
            <form className="contact-form" onSubmit={submit}>
              <h3>Compose an email</h3>
              <p>
                Opens your email application with a prepared draft. Send it from
                there when you're ready.
              </p>
              <div className="form-row">
                <div>
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={100}
                  />
                </div>
                <div>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={200}
                  />
                </div>
              </div>
              <label htmlFor="subject">Subject</label>
              <input id="subject" name="subject" required maxLength={200} />
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                maxLength={4000}
              />
              <button className="button primary" type="submit">
                Open email draft <ArrowUpRight size={17} />
              </button>
              {draftOpened && (
                <p role="status">
                  Email draft requested. If your email app did not open, use the
                  email link or copy the address above. No message has been sent
                  by this website.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="container footer-row">
          <div>
            <strong>Kavishka Senavirathna</strong>
            <p>Software Engineer · Sri Lanka</p>
          </div>
          <p>© {new Date().getFullYear()} · Built with Next.js</p>
          <a href="#home">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </footer>
    </>
  );
}
