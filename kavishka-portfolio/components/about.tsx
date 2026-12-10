import { SectionHeading } from "./section-heading";
import { Code2, Database, Network } from "lucide-react";
export function About() {
  return (
    <section id="about" className="section alternate">
      <div className="container">
        <div className="about-grid">
          <SectionHeading
            number="01"
            eyebrow="About me"
            title="Engineering with a purpose."
          >
            I connect software architecture, practical implementation and the
            workflows people depend on.
          </SectionHeading>
          <div className="prose">
            <p>
              I graduated from SLIIT with a BSc (Hons) in Information
              Technology, specializing in Software Engineering, completing my
              degree in September 2026.
            </p>
            <p>
              My work spans enterprise ERP and workflow applications at
              Enkiveda, collaborative full-stack projects, and independent
              development of a Professional Laboratory Information System for
              clinical and diagnostic laboratories in Sri Lanka.
            </p>
            <p>
              I enjoy the engineering beneath the interface: dependable REST
              APIs, database transactions, secure access and systems that
              communicate correctly. My final-year research also explored
              artificial intelligence and computer vision for road safety.
            </p>
          </div>
        </div>
        <div className="principles">
          {[
            {
              icon: Code2,
              title: "Maintainable by design",
              text: "Layered architecture, clear responsibilities and readable application code.",
            },
            {
              icon: Database,
              title: "Reliable at the data layer",
              text: "Database design, stored procedures, transactions and concurrency control.",
            },
            {
              icon: Network,
              title: "Connected workflows",
              text: "REST APIs, cloud services and healthcare analyzer integration.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon aria-hidden="true" size={23} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
