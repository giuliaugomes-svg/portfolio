import type { ReactNode } from "react";
import { Todo } from "../design-system/Todo";
import { to } from "../route";
import "./about-teaser.css";

const facts = [
  { value: "6+", label: "ans d’expérience entre marques et produits numériques" },
  { value: "3", label: "pays : brésil, espagne et france" },
  { value: "m2", label: "lead ux design · digital campus" },
];

// Same jobs as on the à propos page; the highlighted parts are still to fill in.
const experience: { org: ReactNode; role: ReactNode; dates: ReactNode }[] = [
  { org: "groupe tenexa", role: "designer graphique & marketing", dates: <Todo>dates</Todo> },
  {
    org: <Todo>marque de cosmétiques</Todo>,
    role: "designer · e-commerce et campagnes",
    dates: <Todo>dates</Todo>,
  },
  {
    org: <Todo>expériences au brésil et en espagne</Todo>,
    role: <Todo>rôle</Todo>,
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

/**
 * Short version of the à propos page, shown after the projects on the home
 * page, with a call to action to the full page.
 */
export function AboutTeaser() {
  return (
    <section className="about-teaser" aria-labelledby="about-teaser-title">
      <h2 className="about-teaser__label">à propos — en bref</h2>

      <div className="about-teaser__body">
        <p className="about-teaser__status">
          <span aria-hidden="true" />
          disponible · product design · paris / remote
        </p>

        <p className="about-teaser__title" id="about-teaser-title">
          designer italo-brésilienne qui passe du visuel au produit : comprendre les gens avant de
          dessiner.
        </p>

        <dl className="about-teaser__facts">
          {facts.map((fact) => (
            <div key={fact.value}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <h3 className="about-teaser__subhead">expériences</h3>
        <ul className="about-teaser__xp">
          {experience.map((item, index) => (
            <li key={index}>
              <p>
                <strong>@ {item.org}</strong>
                <span aria-hidden="true"> | </span>
                {item.role}
              </p>
              <span className="about-teaser__dates">{item.dates}</span>
            </li>
          ))}
        </ul>

        <ul className="about-teaser__tags" aria-label="ce que j’apporte">
          {strengths.map((strength) => (
            <li key={strength}>{strength}</li>
          ))}
        </ul>

        <a className="about-teaser__cta" href={to("/a-propos")}>
          découvrir mon parcours
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M4 12h15M14 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </section>
  );
}
