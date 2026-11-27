import { to } from "./route";
import { useState } from "react";
import { projects } from "./projects";
import "./work.css";

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  );
}

const projectHref = (title: string, href?: string) =>
  (href ? to(href) : undefined) ??
  `mailto:hello@giuliaurban.com?subject=${encodeURIComponent(`Project enquiry — ${title}`)}`;

export default function WorkPage() {
  const [openProject, setOpenProject] = useState<string | null>(null);

  return (
    <main className="work-page">

      <section className="work-intro" aria-labelledby="work-title">
        <span>Selected work · 2021—2025</span>
        <h1 id="work-title">Projects</h1>
        <div className="work-intro__note">
          <p>
            Brand identities, digital products and expressive builds shaped through clarity, empathy
            and creative instinct.
          </p>
          <span>04 projects · Paris / worldwide</span>
        </div>
      </section>

      <section className="work-index" aria-labelledby="work-index-title">
        <header>
          <h2 id="work-index-title">Project index</h2>
          <span>Hover to explore · tap on mobile</span>
        </header>

        <div className="work-list">
          {projects.map((project) => {
            const isOpen = openProject === project.number;
            const previewId = `project-preview-${project.number}`;
            const tags = [project.keyword, ...project.discipline.split(" · ")];

            return (
              <article className={`work-project ${isOpen ? "is-open" : ""}`} key={project.number}>
                <button
                  className="work-project__trigger"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={previewId}
                  onClick={() => setOpenProject(isOpen ? null : project.number)}
                >
                  <span className="work-project__number">{project.number}</span>
                  <span className="work-project__title">{project.title}</span>
                  <span className="work-project__tags">
                    {tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </span>
                  <span className="work-project__year">{project.year}</span>
                  <span className="work-project__toggle" aria-hidden="true">
                    +
                  </span>
                </button>

                <div className="work-project__preview" id={previewId}>
                  <div className="work-project__preview-inner">
                    <figure>
                      <img src={project.image} alt={project.alt} loading="lazy" />
                      <figcaption>{project.keyword}</figcaption>
                    </figure>
                    <div className="work-project__details">
                      <span>{project.year} · Giulia Urban</span>
                      <p>{project.description}</p>
                      <a href={projectHref(project.title, project.href)}>
                        {project.cta ?? "Discuss a similar project"}
                        <Arrow />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <footer className="work-footer">
        <span>Have something in mind?</span>
        <a href="mailto:hello@giuliaurban.com">
          Let&apos;s make it tangible.
          <Arrow />
        </a>
        <div>
          <span>© 2025 Giulia Urban</span>
          <a href={to("/")}>Back home ←</a>
        </div>
      </footer>
    </main>
  );
}
