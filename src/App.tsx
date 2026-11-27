import { currentPage, internalTarget, to } from "./route";
import { useEffect, useState } from "react";
import AboutPage from "./AboutPage";
import { AboutTeaser } from "./home/AboutTeaser";
import { AboutCard, EnvelopeHero } from "./home/EnvelopeHero";
import NoumaProject from "./NoumaProject";
import { Toolbar, type ToolbarSection } from "./design-system/Toolbar";
import WorkPage from "./WorkPage";
import { projects } from "./projects";

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg aria-hidden="true" className={down ? "arrow arrow--down" : "arrow"} viewBox="0 0 24 24">
      <path d="M4 12h15M14 6l6 6-6 6" />
    </svg>
  );
}

function PortfolioHome() {
  return (
    <main>
      <EnvelopeHero />
      <AboutCard />

      <section className="projects" id="work" aria-label="Projects">
        <div className="project-stack">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-card__tab">{project.keyword}</div>
              <div className="project-card__copy">
                <div className="project-card__meta">
                  <span>Project / {project.number}</span>
                  <span>{project.discipline}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a
                  href={
                    (project.href ? to(project.href) : undefined) ??
                    `mailto:hello@giuliaurban.com?subject=${encodeURIComponent(`Project enquiry — ${project.title}`)}`
                  }
                >
                  {project.cta ?? "Discuss a similar project"}
                  <Arrow />
                </a>
              </div>
              <figure className="project-card__visual">
                <img src={project.image} alt={project.alt} loading="lazy" />
                <figcaption>Giulia Urban · Selected work</figcaption>
              </figure>
            </article>
          ))}
        </div>

        <footer className="projects__footer">
          <span>That&apos;s the stack — for now.</span>
          <a href="mailto:hello@giuliaurban.com">
            Have something in mind? Let&apos;s talk
            <Arrow />
          </a>
        </footer>
      </section>

      <AboutTeaser />
    </main>
  );
}

/**
 * Moves between pages without reloading: clicks on internal links update the
 * page in memory (and the address bar when the host allows it).
 */
export default function App() {
  const [page, setPage] = useState(currentPage);
  const [anchor, setAnchor] = useState({ hash: "", tick: 0 });

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest("a");
      const href = link?.getAttribute("href");
      if (!link || !href || link.target === "_blank") return;
      const target = internalTarget(href);
      if (!target) return;

      event.preventDefault();
      try {
        window.history.pushState(null, "", href);
      } catch {
        // Some hosts block address-bar changes; the page still switches.
      }
      setPage(target.page);
      setAnchor((previous) => ({ hash: target.hash, tick: previous.tick + 1 }));
    };

    const onPopState = () => setPage(currentPage());

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  useEffect(() => {
    if (anchor.tick === 0) return;
    const frame = requestAnimationFrame(() => {
      const element = anchor.hash ? document.getElementById(anchor.hash) : null;
      if (element) element.scrollIntoView({ block: "start" });
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [page, anchor]);

  // Lets the page background follow the current page (see design-system/tokens.css)
  useEffect(() => {
    document.documentElement.dataset.page =
      page === "/projet-nouma" ? "nouma" : page === "/work" ? "work" : page === "/a-propos" ? "about" : "home";
  }, [page]);

  const section: ToolbarSection =
    page === "/a-propos" ? "a-propos" : page === "/work" || page === "/projet-nouma" ? "projets" : "accueil";

  return (
    <>
      <Toolbar current={section} />
      {page === "/projet-nouma" ? (
        <NoumaProject />
      ) : page === "/work" ? (
        <WorkPage />
      ) : page === "/a-propos" ? (
        <AboutPage />
      ) : (
        <PortfolioHome />
      )}
    </>
  );
}
