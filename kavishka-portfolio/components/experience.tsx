import { SectionHeading, Tags } from "./section-heading";
export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          number="02"
          eyebrow="Experience"
          title="A continuous engineering journey."
        >
          Enterprise development experience, followed by independent product
          engineering.
        </SectionHeading>
        <div className="timeline">
          <article className="timeline-item">
            <div className="timeline-date">
              Jan 2026 — Present
              <span className="small-label">Independent development</span>
            </div>
            <div className="timeline-content">
              <h3>Independent Software Engineer</h3>
              <p className="organization">Self-employed · Sri Lanka</p>
              <p className="project-context">
                Professional Laboratory Information System (LIS)
              </p>
              <ul className="responsibilities">
                <li>
                  Independently developing healthcare software for clinical and
                  diagnostic laboratory workflows using C#, ASP.NET Core (.NET
                  9), RESTful APIs and a layered architecture.
                </li>
                <li>
                  Implementing SQL Server persistence with Dapper and stored
                  procedures, database transactions and optimistic concurrency
                  controls.
                </li>
                <li>
                  Connecting patient registration, laboratory orders, specimen
                  tracking, barcodes and HL7/ASTM analyzer integration.
                </li>
                <li>
                  Building authentication, role-based authorization, automated
                  result processing, clinical verification and approval, audit
                  trails and PDF laboratory reports.
                </li>
              </ul>
              <Tags
                items={[
                  "C#",
                  "ASP.NET Core",
                  "SQL Server",
                  "REST APIs",
                  "Software Architecture",
                ]}
              />
            </div>
          </article>
          <article className="timeline-item">
            <div className="timeline-date">
              Dec 2024 — Nov 2025
              <span className="small-label">Remote from Sri Lanka</span>
            </div>
            <div className="timeline-content">
              <h3>Software Engineer Intern</h3>
              <p className="organization">
                Enkiveda · Dubai, United Arab Emirates
              </p>
              <ul className="responsibilities">
                <li>
                  Contributed to enterprise ERP and workflow management
                  applications with C#/.NET, Angular, SQL Server and RESTful
                  APIs, working closely with senior developers.
                </li>
                <li>
                  Contributed to frontend and backend development of the
                  TUBEWASH Car Wash Website.
                </li>
                <li>
                  Assisted with Azure Functions, SQL queries, stored procedures
                  and database structures for application workflows.
                </li>
                <li>
                  Implemented structured logging and exception handling;
                  participated in SonarQube quality improvements and CI/CD
                  workflows.
                </li>
                <li>
                  Collaborated in Agile/Scrum development, troubleshooting,
                  testing and software releases.
                </li>
              </ul>
              <Tags
                items={[
                  "C# / .NET",
                  "Angular",
                  "SQL Server",
                  "Azure Functions",
                  "CI/CD",
                ]}
              />
            </div>
          </article>
        </div>
        <div className="education">
          <p className="eyebrow">Education · Graduated</p>
          <div>
            <h3>BSc (Hons) in Information Technology</h3>
            <p>Specializing in Software Engineering</p>
            <p className="organization">
              Sri Lanka Institute of Information Technology (SLIIT)
            </p>
          </div>
          <p className="education-date">Oct 2022 — Sep 2026</p>
        </div>
      </div>
    </section>
  );
}
