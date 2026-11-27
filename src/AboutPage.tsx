import { useEffect, type ReactNode } from "react";
import { Todo } from "./design-system/Todo";
import "./about.css";

const experience: { initials: string; company: ReactNode; role: ReactNode; dates: ReactNode }[] = [
  {
    initials: "Tx",
    company: "groupe tenexa",
    role: "designer graphique & marketing",
    dates: <Todo>dates</Todo>,
  },
  {
    initials: "Co",
    company: <Todo>marque de cosmétiques</Todo>,
    role: "designer · e-commerce et campagnes",
    dates: <Todo>dates</Todo>,
  },
  {
    initials: "··",
    company: <Todo>expériences au brésil et en espagne</Todo>,
    role: <Todo>rôle</Todo>,
    dates: <Todo>dates</Todo>,
  },
];

const education: { initials: string; school: ReactNode; degree: ReactNode; dates: ReactNode }[] = [
  {
    initials: "DC",
    school: "digital campus",
    degree: "master lead ux design · product design et stratégies digitales",
    dates: "2024 – 2026",
  },
  {
    initials: "AV",
    school: <Todo>école</Todo>,
    degree: "spécialisation audiovisuel et direction artistique",
    dates: <Todo>dates</Todo>,
  },
  {
    initials: "DG",
    school: <Todo>université, brésil</Todo>,
    degree: "licence en design graphique",
    dates: <Todo>dates</Todo>,
  },
];

const strengths = [
  "recherche utilisateur",
  "stratégie produit",
  "ux/ui",
  "direction artistique",
  "prototypage avec l’ia",
];

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </svg>
  );
}

function CvIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M14 3v5h5M9 12h7M9 16h7" />
    </svg>
  );
}

function ContactLinks() {
  return (
    <ul className="about-contact" aria-label="me contacter">
      <li>
        <a href="mailto:hello@giuliaurban.com" aria-label="e-mail">
          <MailIcon />
        </a>
      </li>
      <li>
        <a href="#" aria-label="linkedin (lien à ajouter)">
          <LinkedInIcon />
        </a>
      </li>
      <li>
        <a href="#" aria-label="cv en pdf (lien à ajouter)">
          <CvIcon />
        </a>
      </li>
    </ul>
  );
}

function Timeline({
  title,
  rows,
}: {
  title: string;
  rows: { initials: string; name: ReactNode; detail: ReactNode; dates: ReactNode }[];
}) {
  return (
    <section className="about-list" aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {rows.map((row, index) => (
          <li key={index}>
            <span className="about-list__logo" aria-hidden="true">
              {row.initials}
            </span>
            <strong>{row.name}</strong>
            <span className="about-list__detail">{row.detail}</span>
            <span className="about-list__dates">{row.dates}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function AboutPage() {
  useEffect(() => {
    document.title = "à propos · giulia urban";
  }, []);

  return (
    <main className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero__text">
          <h1 id="about-title">
            coucou, moi c’est <em>giulia</em>
          </h1>

          <ul className="about-meta" aria-label="en bref">
            <li>paris, france</li>
            <li>
              m2 lead ux design · <strong>digital campus</strong>
            </li>
            <li className="about-status">
              <span aria-hidden="true" />
              disponible · <strong>product design</strong>
            </li>
          </ul>

          <p>
            je suis designer italo-brésilienne, avec plus de 6 ans d’expérience entre{" "}
            <strong>marques et produits numériques</strong>. après des années à créer des identités,
            des campagnes et des sites, je me tourne vers le product design :{" "}
            <strong>comprendre les gens, poser les bonnes questions</strong> et décider de ce qu’on
            construit, pas seulement de son apparence.
          </p>

          <p>
            j’ai travaillé avec des équipes au brésil, en espagne et en france, dans le luxe, la
            beauté, l’éducation et la tech. je viens de terminer un master en lead ux design, et
            j’utilise le <strong>vibe coding</strong> pour passer vite de l’idée au prototype testé.
          </p>

          <ul className="about-tags" aria-label="ce que j’apporte">
            {strengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>

          <p>
            en dehors du design, <Todo>ce qui te ressource : passions, sorties, projets perso…</Todo>
          </p>

          <div className="about-touch">
            <span>me contacter :</span>
            <ContactLinks />
          </div>
        </div>

        <figure className="about-photo">
          <span className="about-photo__tape" aria-hidden="true" />
          <div role="img" aria-label="photo de giulia à ajouter">
            <span>[ ta photo ]</span>
          </div>
          <figcaption>01 / paris, france</figcaption>
        </figure>
      </section>

      <Timeline
        title="expérience"
        rows={experience.map((item) => ({
          initials: item.initials,
          name: item.company,
          detail: item.role,
          dates: item.dates,
        }))}
      />

      <Timeline
        title="formation"
        rows={education.map((item) => ({
          initials: item.initials,
          name: item.school,
          detail: item.degree,
          dates: item.dates,
        }))}
      />

      <section className="about-languages" aria-label="langues">
        <h2>langues</h2>
        <p>
          <Todo>portugais, italien, français, anglais, espagnol : niveaux à confirmer</Todo>
        </p>
      </section>

      <section className="about-gallery" aria-label="quelques photos">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} role="img" aria-label={`photo ${index + 1} à ajouter`}>
            <span>[ photo {String(index + 1).padStart(2, "0")} ]</span>
          </div>
        ))}
      </section>

      <footer className="about-closing">
        <p>
          comprendre avant de <em>dessiner</em>
        </p>
        <nav aria-label="liens de contact">
          <a href="mailto:hello@giuliaurban.com">e-mail</a>
          <a href="#">linkedin</a>
          <a href="#">cv</a>
        </nav>
      </footer>
    </main>
  );
}
