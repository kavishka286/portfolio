import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  MapPin,
} from "lucide-react";
export function Hero() {
  return (
    <section id="home" className="hero container">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" /> Available for software engineering
          opportunities
        </p>
        <p className="hero-role">Software Engineer</p>
        <h1>
          Kavishka
          <br />
          <span>Senavirathna.</span>
        </h1>
        <p className="specialization">
          Backend Engineering <span>|</span> Full-Stack Development{" "}
          <span>|</span> Software Architecture
        </p>
        <p className="hero-intro">
          Software Engineering graduate with enterprise development experience
          and ongoing independent healthcare software development. Building
          reliable, secure and maintainable systems with modern backend
          technologies and thoughtful database architecture.
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">
            View projects <ArrowUpRight size={18} />
          </a>
          <a
            className="button secondary"
            href="/Kavishka_Senavirathna_Public_CV.pdf"
            download
          >
            Download CV <Download size={17} />
          </a>
        </div>
        <div className="hero-links">
          <a href="#contact">
            Contact me <ArrowUpRight size={15} />
          </a>
          <a
            href="https://github.com/kavishka286"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={16} /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/senavirathna/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
        </div>
      </div>
      <div className="portrait-panel">
        <div className="portrait-label">
          <span>ENGINEER / BUILDER / PROBLEM SOLVER</span>
          <span>01</span>
        </div>
        <Image
          className="portrait"
          src="/images/kavishka-professional.jpg"
          alt="Kavishka Senavirathna"
          width={460}
          height={460}
          sizes="(max-width: 760px) 280px, 360px"
          preload
        />
        <div className="portrait-caption">
          <div>
            <strong>From ideas to dependable systems.</strong>
            <p>
              <MapPin size={14} /> Based in Sri Lanka
            </p>
          </div>
          <span className="monogram" aria-hidden="true">
            KS
          </span>
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        <ArrowDown size={16} /> Explore my work and experience
      </a>
    </section>
  );
}
