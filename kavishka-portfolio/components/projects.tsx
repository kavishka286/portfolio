import {
  FlaskConical,
  Layers,
  ShieldCheck,
  Database,
  Cable,
} from "lucide-react";
import { ProjectGallery } from "./project-gallery";
import { SectionHeading, Tags } from "./section-heading";
const stages = [
  "Patient registration",
  "Laboratory ordering",
  "Specimen collection",
  "Barcode processing",
  "Analyzer integration",
  "Result processing",
  "Clinical approval",
  "PDF reporting",
];
export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          number="04"
          eyebrow="Selected work"
          title="Real workflows. Thoughtful software."
        >
          Independent product engineering and collaborative projects across
          healthcare, business applications and intelligent systems.
        </SectionHeading>
        <article className="lis-case" id="lis">
          <div className="case-topline">
            <span className="eyebrow">
              <FlaskConical size={17} /> Primary independent project
            </span>
            <span className="case-period">Jan 2026 — Present</span>
          </div>
          <div className="case-grid">
            <div>
              <h3>
                Professional Laboratory
                <br />
                Information System <span>(LIS)</span>
              </h3>
              <p className="case-lead">
                Connecting the laboratory workflow, from registration to
                verified reports.
              </p>
              <p>
                Independently designed and developed for clinical and diagnostic
                laboratories in Sri Lanka. My responsibilities span
                architecture, backend APIs, data persistence, analyzer
                communication and clinical reporting workflows.
              </p>
              <Tags
                items={[
                  "C#",
                  "ASP.NET Core / .NET 9",
                  "SQL Server",
                  "Dapper",
                  "HL7 / ASTM",
                ]}
              />
            </div>
            <div className="architecture-summary">
              {[
                {
                  icon: Layers,
                  title: "Layered application",
                  text: "REST APIs with clear application, business and persistence responsibilities.",
                },
                {
                  icon: Database,
                  title: "Transactional data",
                  text: "Stored procedures, transactions and optimistic concurrency management.",
                },
                {
                  icon: Cable,
                  title: "Analyzer integration",
                  text: "HL7/ASTM communication, automated routing and result processing.",
                },
                {
                  icon: ShieldCheck,
                  title: "Controlled clinical workflows",
                  text: "Authentication, RBAC, verification, approval and PDF reporting.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title}>
                  <Icon size={21} aria-hidden="true" />
                  <div>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <figure className="workflow">
            <figcaption>
              Implemented workflow <span>High-level system overview</span>
            </figcaption>
            <ol>
              {stages.map((stage, i) => (
                <li key={stage}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {stage}
                </li>
              ))}
            </ol>
          </figure>
          <p className="case-footnote">
            Ongoing independent product development · Implementation described
            at a high level to protect private source code and laboratory
            information.
          </p>
        </article>
        <ProjectGallery />
      </div>
    </section>
  );
}
