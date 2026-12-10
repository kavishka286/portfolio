import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./section-heading";
const articles = [
  {
    title:
      "Beyond CRUD: Building Reliable Backend Systems with Modern Software Engineering Principles",
    summary:
      "How API design, database transactions, security and system integration shape reliable software applications.",
    href: "https://www.linkedin.com/pulse/beyond-crud-building-reliable-backend-systems-modern-senavirathna-bfq9c/",
    image: "article-backend.png",
    topic: "Backend engineering",
  },
  {
    title:
      "AI and the Future of the IT Field: How Artificial Intelligence is Transforming Technology",
    summary:
      "An exploration of how artificial intelligence is changing software development, technical work and opportunities in the IT field.",
    href: "https://www.linkedin.com/pulse/ai-future-field-how-artificial-intelligence-kavishka-senavirathna-vn37c/",
    image:
      "https://media.licdn.com/dms/image/v2/D5612AQHKZ9RudfHp7w/article-cover_image-shrink_720_1280/B56Z_bj6bQGUAQ-/0/1786095058366?e=2147483647&v=beta&t=axL3aWBfMI7d-9Fi4__lz30rC_nIwL1WBXPxpHIpPeM",
    topic: "Artificial intelligence",
  },
];
export function Articles() {
  return (
    <section id="articles" className="section">
      <div className="container">
        <SectionHeading
          number="08"
          eyebrow="Technical writing"
          title="Ideas from the engineering process."
        >
          Sharing practical perspectives on backend reliability and the changing
          technology landscape.
        </SectionHeading>
        <div className="article-grid">
          {articles.map((a) => (
            <article className="article-card" key={a.href}>
              <div className="article-image">
                <Image
                  src={
                    a.image.startsWith("http") ? a.image : `/images/${a.image}`
                  }
                  unoptimized={a.image.startsWith("http")}
                  alt={`Published cover for ${a.title}`}
                  fill
                  sizes="(max-width: 760px) 92vw, 46vw"
                />
              </div>
              <div className="article-body">
                <p className="small-label">{a.topic} · LinkedIn article</p>
                <h3>{a.title}</h3>
                <p>{a.summary}</p>
                <a
                  className="text-link"
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read on LinkedIn <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
