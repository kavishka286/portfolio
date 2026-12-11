import Image from "next/image";
import {
  ArrowUpRight,
  FlaskConical,
  Layers,
  ShieldCheck,
  Database,
  Cable,
} from "lucide-react";
import { SectionHeading, Tags } from "./section-heading";
const projects = [
  {
    title: "IntelliX — Road Safety Monitoring",
    type: "Collaborative final-year research",
    description:
      "Computer vision for accident detection, incident verification and emergency response prioritization.",
    contribution:
      "My contribution: YOLOv11 accident detection, fire/smoke verification, a six-parameter triage algorithm and GPS-enabled SOS alerts.",
    tags: ["Python", "YOLOv11", "Computer Vision"],
    href: "https://github.com/DinuthRashmika/Road_Safety_Monitoring-_System",
    image: null,
    detail: true,
  },
  {
    title: "Restaurant Management System",
    type: "Collaborative full-stack project",
    description:
      "Restaurant operations, reservations and order management with a Spring Boot backend and React interface.",
    contribution:
      "Contributed to backend services and RESTful APIs with role-based authentication; containerized application delivery using Docker and Azure Container Apps.",
    tags: ["Java", "Spring Boot", "React", "MongoDB", "Docker"],
    href: "https://github.com/DinuthRashmika/Restaurant-System",
    image: null,
  },
  {
    title: "EV Charging Station Booking Platform",
    type: "Collaborative web & mobile project",
    description:
      "An EV charging booking platform spanning web and Android applications.",
    contribution:
      "Contributed C#/.NET API services and MongoDB persistence for station bookings, reservations, role-based access and QR-enabled workflows.",
    tags: ["C# / .NET", "React", "Kotlin", "MongoDB"],
    href: "https://github.com/DinuthRashmika/Evcs-booking-platform",
    image: "car.jpg",
  },
  {
    title: "Fabric Management System",
    type: "Collaborative full-stack project",
    description:
      "Inventory, order tracking and fabric management for textile business workflows.",
    contribution:
      "Built React interfaces, Node.js REST APIs and MongoDB-backed inventory operations.",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    href: "https://github.com/kavishka286/Fammy-",
    image: "fabric-management-real.png",
  },
  {
    title: "Medicare Management System",
    type: "Collaborative healthcare project",
    description:
      "A MERN application covering patient records, appointments and healthcare management workflows.",
    contribution:
      "Contributed to healthcare APIs, secure authentication and role-based access, connecting React screens to backend workflows.",
    tags: ["MongoDB", "Express.js", "React", "Node.js"],
    href: "https://github.com/kavishka286/Medicare",
    image: "medicare-system-real.png",
  },
  {
    title: "Online Food Ordering",
    type: "Collaborative web application",
    description:
      "A food ordering application with restaurant management, order tracking and payment workflows.",
    contribution:
      "Collaborative development using React, Spring Boot and MongoDB.",
    tags: ["React", "Spring Boot", "MongoDB"],
    href: "https://github.com/DinuthRashmika/Fast-Food",
    image: "food-ordering-real.png",
  },
  {
    title: "Taxi App",
    type: "Mobile application",
    description:
      "Taxi booking application with tracking, driver matching and payment workflows.",
    contribution:
      "Collaborative mobile application development using React Native, Node.js and MongoDB.",
    tags: ["React Native", "Node.js", "MongoDB"],
    href: "https://github.com/DinuthRashmika/Taxi_K",
    image: "taxi-app-real.png",
  },
  {
    title: "Eco Graw",
    type: "Mobile application",
    description:
      "An application exploring sustainable agriculture and eco-friendly farming workflows.",
    contribution: "Mobile application work using React Native and Firebase.",
    tags: ["React Native", "Firebase"],
    href: "https://github.com/kavishka286/EcoApp",
    image: "eco-graw-real.png",
  },
  {
    title: "Eco Pro",
    type: "Agricultural web application",
    description:
      "A web application supporting sustainable farming and agricultural workflows.",
    contribution:
      "Collaborative MERN application development across the web interface and backend integration.",
    tags: ["React", "MongoDB", "Express.js", "Node.js"],
    href: "https://github.com/Dushxn/EcoPro",
    image: "eco-pro-real.png",
  },
  {
    title: "Finance Management",
    type: "Backend project",
    description:
      "An API project for financial data, transactions and authenticated application workflows.",
    contribution: "Backend API development with Node.js and Express.js.",
    tags: ["Node.js", "Express.js", "REST APIs"],
    href: "https://github.com/kavishka286/Finance-management-system",
    image: "finance-management-real.png",
  },
  {
    title: "Online Banking System",
    type: "Web application",
    description:
      "A banking application covering account services, transactions and financial operations.",
    contribution: "Java application and SQL database development.",
    tags: ["Java", "SQL"],
    href: "https://github.com/kavishka286/Online_banking_system",
    image: "banking-system-real.png",
  },
  {
    title: "Simple Game",
    type: "Android game",
    description:
      "A mobile game focused on gameplay interactions and a straightforward user experience.",
    contribution: "Kotlin mobile development and interface implementation.",
    tags: ["Kotlin", "Android"],
    href: "https://github.com/kavishka286/Game-Mad",
    image: "simple-game-real.png",
  },
];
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
        <div className="project-grid">
          {projects.slice(0, 5).map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
        <details className="more-projects">
          <summary>
            Explore seven more projects{" "}
            <span>Mobile, web and backend development</span>
          </summary>
          <div className="project-grid">
            {projects.slice(5).map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
function ProjectCard({ project: p }: { project: (typeof projects)[number] }) {
  return (
    <article className="project-card">
      {p.image ? (
        <div className="project-image">
          <Image
            src={`/images/${p.image}`}
            alt={`${p.title} — existing project image`}
            fill
            sizes="(max-width: 700px) 92vw, (max-width: 1050px) 46vw, 31vw"
          />
        </div>
      ) : (
        <div
          className="research-visual"
          aria-label={
            p.detail ? "Research workflow diagram" : "Backend workflow diagram"
          }
        >
          <span>{p.detail ? "PERCEIVE" : "REST APIs"}</span>
          <span>{p.detail ? "VERIFY" : "AUTHORIZE"}</span>
          <span>{p.detail ? "PRIORITIZE" : "PERSIST"}</span>
          <span>{p.detail ? "ALERT" : "CONTAINERIZE"}</span>
          <small>
            {p.detail
              ? "IntelliX · Computer vision research"
              : "Restaurant operations · Backend overview"}
          </small>
        </div>
      )}
      <div className="project-body">
        <p className="small-label">{p.type}</p>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <p className="contribution">{p.contribution}</p>
        <Tags items={p.tags} />
        <div className="project-links">
          <a href={p.href} target="_blank" rel="noopener noreferrer">
            View repository <ArrowUpRight size={16} />
          </a>
          {p.detail && (
            <a href="#research">
              Research details <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
