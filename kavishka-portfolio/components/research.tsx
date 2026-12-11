import Image from "next/image";
import { SectionHeading, Tags } from "./section-heading";
import { ArrowUpRight } from "lucide-react";
export function ResearchSection() {
  return (
    <section id="research" className="section alternate">
      <div className="container">
        <SectionHeading
          number="05"
          eyebrow="Research"
          title="Intelligence for safer roads."
        >
          IntelliX — Real-Time Intelligent Road Safety Monitoring System
        </SectionHeading>
        <figure className="research-cover">
          <Image
            src="/images/intellix-project-cover.svg"
            alt="IntelliX road safety project cover: an illustrated road, vehicle detection regions and a camera"
            width={1200}
            height={750}
            unoptimized
          />
          <figcaption>
            Original IntelliX project cover · Conceptual illustration, not an
            application screenshot.
          </figcaption>
        </figure>
        <div className="research-layout">
          <aside className="research-result">
            <p className="eyebrow">Final-year research</p>
            <p className="research-period">Jun 2025 — Jun 2026</p>
            <strong>
              85.2<span>%</span>
            </strong>
            <p>
              Accident classification accuracy reported in the project's
              research evaluation.
            </p>
            <small>
              This is an experimental classification result, rather than a field
              deployment or emergency-response performance measure.
            </small>
          </aside>
          <div className="research-copy">
            <h3>Emergency coordination & prioritization</h3>
            <p>
              A collaborative SLIIT final-year research project, also known as
              RoadSafety. My individual work focused on accident detection,
              incident verification and emergency response prioritization within
              the wider team's road safety system.
            </p>
            <ul className="responsibilities">
              <li>
                Developed a custom-trained YOLOv11 accident detection pipeline
                using Python and computer vision.
              </li>
              <li>
                Integrated parallel fire and smoke detection to support
                secondary incident verification.
              </li>
              <li>
                Designed a six-parameter triage algorithm producing an urgency
                score from 0–100 using vehicle vulnerability, environmental
                conditions, location risk and time of day, with a critical fire
                override.
              </li>
              <li>
                Automated GPS-enabled SOS alerts containing accident severity,
                urgency and incident context to support emergency coordination
                during the Golden Hour.
              </li>
            </ul>
            <Tags
              items={[
                "Python",
                "YOLOv11",
                "PyTorch",
                "OpenCV",
                "Machine Learning",
                "GPS / SOS",
              ]}
            />
            <a
              className="text-link"
              href="https://github.com/DinuthRashmika/Road_Safety_Monitoring-_System"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore the collaborative research repository{" "}
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
