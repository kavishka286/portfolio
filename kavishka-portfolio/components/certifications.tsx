import { SectionHeading } from "./section-heading";
import { Award, ArrowUpRight } from "lucide-react";
const credentials = [
  {
    title: "Software Engineer Intern Certificate",
    issuer: "HackerRank",
    year: "Skills certificate",
  },
  {
    title: "Introduction to Microsoft Azure Cloud Services",
    issuer: "Microsoft × Coursera",
    year: "2026 · Course completion",
  },
  {
    title: "Essentials with Azure Fundamentals",
    issuer: "Microsoft × Coursera",
    year: "2026 · Course completion",
  },
  {
    title: "Python for Beginners",
    issuer: "University of Moratuwa",
    year: "2022 · Course completion",
  },
  {
    title: "Python Programming",
    issuer: "University of Moratuwa",
    year: "2022 · Course completion",
  },
  {
    title: "Web Design for Beginners",
    issuer: "University of Moratuwa",
    year: "2022 · Course completion",
  },
];
export function Certifications() {
  return (
    <section id="certifications" className="section alternate">
      <div className="container">
        <SectionHeading
          number="07"
          eyebrow="Credentials & learning"
          title="Building on the fundamentals."
        >
          Verified skills and continued learning in software development and
          cloud technologies.
        </SectionHeading>
        <div className="credential-grid">
          {credentials.map((c) => (
            <article key={c.title}>
              <Award size={21} aria-hidden="true" />
              <div>
                <p className="small-label">{c.issuer}</p>
                <h3>{c.title}</h3>
                <p>{c.year}</p>
              </div>
            </article>
          ))}
        </div>
        <a
          className="text-link"
          href="https://www.linkedin.com/in/senavirathna/details/certifications/"
          target="_blank"
          rel="noopener noreferrer"
        >
          View credentials on LinkedIn <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
