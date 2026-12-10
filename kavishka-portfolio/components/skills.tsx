import {
  Code2,
  Server,
  PanelsTopLeft,
  Database,
  Cloud,
  Network,
  Wrench,
  BrainCircuit,
} from "lucide-react";
import { SectionHeading, Tags } from "./section-heading";
const categories = [
  {
    icon: Code2,
    title: "Programming languages",
    items: ["C#", "Java", "JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    icon: Server,
    title: "Backend engineering",
    items: [
      ".NET / .NET 9",
      "ASP.NET Core",
      "Spring Boot",
      "Node.js",
      "Express.js",
      "REST APIs",
    ],
  },
  {
    icon: PanelsTopLeft,
    title: "Frontend & mobile",
    items: [
      "React",
      "Angular",
      "Next.js",
      "React Native",
      "Kotlin",
      "HTML5",
      "CSS3",
      "Bootstrap",
    ],
  },
  {
    icon: Database,
    title: "Databases & persistence",
    items: [
      "Microsoft SQL Server",
      "MySQL",
      "MongoDB",
      "Firebase",
      "Dapper",
      "Stored Procedures",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & delivery",
    items: [
      "Microsoft Azure",
      "Azure Functions",
      "Docker",
      "GitHub Actions",
      "CI/CD",
      "AWS",
    ],
  },
  {
    icon: Network,
    title: "Architecture & integration",
    items: [
      "Layered Architecture",
      "HL7",
      "ASTM",
      "Authentication",
      "RBAC",
      "JWT",
      "Database Transactions",
      "Concurrency Control",
    ],
  },
  {
    icon: Wrench,
    title: "Development tools",
    items: [
      "Git",
      "GitHub",
      "Visual Studio",
      "VS Code",
      "Postman",
      "SonarQube",
      "Jira",
      "Figma",
      "Canva",
    ],
  },
  {
    icon: BrainCircuit,
    title: "Research toolkit",
    items: [
      "YOLOv11",
      "Computer Vision",
      "Machine Learning",
      "Python",
      "PyTorch",
      "OpenCV",
    ],
  },
];
export function Skills() {
  return (
    <section id="skills" className="section alternate">
      <div className="container">
        <SectionHeading
          number="03"
          eyebrow="Technical toolkit"
          title="The tools behind the work."
        >
          Technologies used across professional, independent and collaborative
          projects. Research tools are identified separately.
        </SectionHeading>
        <div className="skill-grid">
          {categories.map(({ icon: Icon, title, items }) => (
            <article className="skill-card" key={title}>
              <Icon size={22} aria-hidden="true" />
              <h3>{title}</h3>
              <Tags items={items} />
            </article>
          ))}
        </div>
        <p className="section-note">
          Continuing development: deeper distributed-system design and
          cloud-native engineering. These are learning interests, rather than
          claims of production expertise.
        </p>
      </div>
    </section>
  );
}
