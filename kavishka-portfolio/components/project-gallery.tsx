"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, projectCategories } from "@/lib/projects";
import { Tags } from "./section-heading";

export function ProjectGallery() {
  const [category, setCategory] = useState<string>("All");
  const visible =
    category === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(category));
  return (
    <div className="project-gallery">
      <div
        className="project-filters"
        role="group"
        aria-label="Filter projects by category"
      >
        {projectCategories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            aria-controls="project-grid"
            onClick={() => setCategory(item)}
          >
            {item}
            <span>
              {item === "All"
                ? projects.length
                : projects.filter((p) => p.categories.includes(item)).length}
            </span>
          </button>
        ))}
      </div>
      <p className="project-count" role="status" aria-live="polite">
        Showing {visible.length} of {projects.length} projects · {category}
      </p>
      <div className="project-grid" id="project-grid">
        {visible.map((p) => (
          <article
            className="project-card"
            key={p.title}
            data-project-title={p.title}
          >
            <figure className="project-figure">
              <div className="project-image">
                <Image
                  src={p.image}
                  alt={p.imageAlt ?? `${p.title} — ${p.illustration ? "original illustrated project cover" : "original portfolio image"}`}
                  fill
                  sizes="(max-width: 480px) 92vw, (max-width: 1050px) 46vw, 31vw"
                  unoptimized={p.illustration}
                />
              </div>
              <figcaption>
                {p.stockPhoto
                  ? "Illustrative stock photograph · Not an application screenshot"
                  : p.illustration
                  ? "Original project cover · Conceptual illustration, not an application screenshot"
                  : "Original project image"}
              </figcaption>
            </figure>
            <div className="project-body">
              <p className="small-label project-category">{p.category}</p>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <Tags items={p.tags} />
              <details className="project-details">
                <summary>Project details</summary>
                {p.details && <p>{p.details}</p>}
                <a href={p.image} target="_blank" rel="noopener noreferrer">
                  View{" "}
                  {p.stockPhoto ? "cover photograph" : p.illustration ? "cover illustration" : "original image"}{" "}
                  <ArrowUpRight size={14} />
                </a>
                {p.detailHref && (
                  <a href={p.detailHref}>
                    Read the{" "}
                    {p.detailHref === "#lis"
                      ? "LIS case study"
                      : "research contributions"}{" "}
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </details>
              <div className="project-links">
                {p.githubUrl && (
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub repository <ArrowUpRight size={16} />
                  </a>
                )}
                {p.demoUrl && (
                  <a href={p.demoUrl} target="_blank" rel="noopener noreferrer">
                    Live demo <ArrowUpRight size={16} />
                  </a>
                )}
                {!p.githubUrl && p.detailHref && (
                  <a href={p.detailHref}>
                    View case study <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
