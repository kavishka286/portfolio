import { SectionHeading } from "./section-heading";
import {
  Server,
  PanelsTopLeft,
  Smartphone,
  Cloud,
  PenTool,
  Workflow,
} from "lucide-react";
const areas = [
  {
    icon: Server,
    title: "Backend & API development",
    text: "Structured services, REST APIs and database-backed business workflows.",
  },
  {
    icon: PanelsTopLeft,
    title: "Full-stack web applications",
    text: "React and Angular interfaces connected to maintainable backend services.",
  },
  {
    icon: Smartphone,
    title: "Mobile development",
    text: "React Native and Kotlin applications for practical mobile workflows.",
  },
  {
    icon: Cloud,
    title: "Integration & cloud",
    text: "API integration, Azure Functions and containerized application delivery.",
  },
  {
    icon: PenTool,
    title: "Interface design",
    text: "Responsive layouts, clear interactions and consistent user experiences.",
  },
  {
    icon: Workflow,
    title: "Technical problem solving",
    text: "Breaking workflow requirements into application architecture and implementation tasks.",
  },
];
export function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading
          number="06"
          eyebrow="Engineering capabilities"
          title="From workflow to working software."
        >
          Areas I contribute to through hands-on development and collaborative
          problem solving.
        </SectionHeading>
        <div className="capability-grid">
          {areas.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon size={22} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="process">
          <span>Understand the workflow</span>
          <span>Design the system</span>
          <span>Build & validate</span>
          <span>Iterate & improve</span>
        </div>
      </div>
    </section>
  );
}
