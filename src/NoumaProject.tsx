import { to } from "./route";
import { useEffect, useState, type ReactNode } from "react";
import "./nouma.css";

const chapters = [
  { id: "chapitre-01", number: "01", label: "contexte", title: "recommencer ne devrait pas vouloir dire recommencer seule" },
  { id: "chapitre-02", number: "02", label: "recherche", title: "toutes avaient besoin d’amies. aucune n’avait d’app pour ça." },
  { id: "chapitre-03", number: "03", label: "choix produit", title: "transformer la recherche en choix produit" },
  { id: "chapitre-04", number: "04", label: "le tandem", title: "en 24 heures, quelqu’un t’attend" },
  { id: "chapitre-05", number: "05", label: "la confiance", title: "se sentir en sécurité avant de se sentir entourée" },
  { id: "chapitre-06", number: "06", label: "la communauté", title: "le lien naît en petits groupes" },
  { id: "chapitre-07", number: "07", label: "marraines et partenaires", title: "l’autre côté : marraines et partenaires" },
  { id: "chapitre-08", number: "08", label: "itérations", title: "quatre versions pour y arriver" },
  { id: "chapitre-09", number: "09", label: "bilan et suite", title: "ce que ce travail a établi, et la suite" },
];

type Chapter = (typeof chapters)[number];

/** Marks text Giulia still has to fill in. Visible on purpose. */
function Todo({ children }: { children: ReactNode }) {
  return <mark className="nouma-todo">[{children}]</mark>;
}

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  );
}

function VisualPlaceholder({ label, ratio = "wide" }: { label: string; ratio?: "wide" | "phone" }) {
  return (
    <figure className={`nouma-visual nouma-visual--${ratio}`}>
      <div role="img" aria-label={label}>
        <span>[ visuel à remplacer ]</span>
        <strong>{label}</strong>
      </div>
      <figcaption>{label.toLowerCase()}</figcaption>
    </figure>
  );
}

function MetricStrip({ label, metrics }: { label: string; metrics: [string, string][] }) {
  return (
    <dl className="metric-strip" aria-label={label}>
      {metrics.map(([value, text]) => (
        <div key={text}>
          <dt>{text}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function NeedCards() {
  const needs = [
    {
      need: "un cadre bienveillant",
      quote: "citation de Sarah",
      who: "sarah, au pair à paris",
      context: "la vie sociale française lui semblait fermée et codifiée.",
    },
    {
      need: "être vue comme une personne entière",
      quote: "citation de Tatyana",
      who: "tatyana, étudiante à bordeaux",
      context: "elle refusait d’être réduite à un stéréotype.",
    },
    {
      need: "des espaces d’échange authentiques",
      quote: "citation de Claire",
      who: "claire, photographe retraitée à paris",
      context: "elle cherchait de vrais échanges autour de la culture.",
    },
  ];

  return (
    <div className="need-cards">
      {needs.map((item, index) => (
        <figure className="quote-card" key={item.who}>
          <span className="need-cards__label">
            besoin n°{index + 1} · {item.need}
          </span>
          <blockquote>
            « <Todo>{item.quote}</Todo> »
          </blockquote>
          <figcaption>
            — {item.who}. {item.context}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function ScopeBox() {
  return (
    <aside className="limits-box">
      <span>périmètre de la recherche</span>
      <p>
        les répondantes ont été touchées via mon réseau personnel, linkedin, reddit et des groupes
        d’expatriées. l’échantillon penche vers des femmes connectées et multilingues. les nouvelles
        arrivantes les plus isolées sont probablement sous-représentées, et les entretiens apportent
        de la profondeur plutôt qu’une preuve.
      </p>
    </aside>
  );
}

function PersonaCards() {
  const personas = [
    {
      initial: "s.",
      name: "sophia, 35 ans",
      origin: "canada",
      situation:
        "arrivée il y a 6 mois avec son mari et son enfant, par regroupement familial.",
      need: "du soutien émotionnel et des femmes qui comprennent sa situation, sans honte de demander de l’aide.",
      role: "nouvelle arrivante",
    },
    {
      initial: "s.",
      name: "stella, 22 ans",
      origin: "brésil",
      situation: "au pair à paris depuis 8 mois, peu de temps libre et un petit salaire.",
      need: "de l’aide pour ses démarches et un cercle de femmes avec qui partager son temps libre.",
      role: "nouvelle arrivante",
    },
    {
      initial: "v.",
      name: "valérie, 62 ans",
      origin: "paris",
      situation: "professeure retraitée, vit seule à lyon.",
      need: "une routine sociale qui a du sens, en aidant les femmes qui arrivent.",
      role: "future marraine",
    },
  ];

  return (
    <div className="persona-grid">
      {personas.map((persona) => (
        <article className="persona-card" key={persona.name}>
          <div className="persona-card__portrait" aria-hidden="true">
            {persona.initial}
          </div>
          <div>
            <span className="nouma-label nouma-label--lilac">{persona.role}</span>
            <h3>{persona.name}</h3>
            <p>
              <strong>{persona.origin} ·</strong> {persona.situation}
            </p>
            <p>
              <strong>besoin :</strong> {persona.need}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

function PrinciplesList() {
  const principles = [
    [
      "une personne, pas un formulaire.",
      "l’accompagnement commence par un vrai humain, pas par une liste d’événements.",
    ],
    [
      "la sécurité dès la conception.",
      "la confiance se construit à chaque étape, du profil à la première rencontre.",
    ],
    [
      "une personne entière, pas un stéréotype.",
      "le matching part des centres d’intérêt et du parcours de vie, pas seulement de la nationalité.",
    ],
  ];

  return (
    <ol className="principles-list">
      {principles.map(([title, text], index) => (
        <li key={title}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <p>
            <strong>{title}</strong> {text}
          </p>
        </li>
      ))}
    </ol>
  );
}

function TradeOffBox() {
  return (
    <aside className="tradeoff-box">
      <span className="nouma-label nouma-label--orange">un arbitrage clé</span>
      <p>
        dans la v1, nouma mettait en relation les nouvelles arrivantes avec des services spécialisés :
        avocats en droit des étrangers, traducteurs, professeurs de français, baby-sitters. mais le
        modèle ne tenait pas : un prix assez élevé pour bien rémunérer les professionnels était hors
        de portée des nouvelles arrivantes, et un prix abordable pour elles signifiait une faible
        rémunération pour les professionnels.
      </p>
      <p>
        ce service répondait aussi aux démarches, alors que la recherche pointait d’abord
        l’isolement. j’ai donc recentré le produit sur l’entraide : le tandem. c’est à ce moment que
        le projet est passé d’une idée d’app à un produit.
      </p>
    </aside>
  );
}

function VersionTimeline() {
  const versions: { version: string; name: string; tested: ReactNode; learned: ReactNode; changed: ReactNode }[] = [
    {
      version: "v1",
      name: "mvp initial",
      tested: "entretiens et questionnaire",
      learned: "le modèle économique ne permettait pas de soutenir la fonctionnalité principale",
      changed: "passage d’une mise en relation avec des services au marrainage : le tandem",
    },
    {
      version: "v2",
      name: "consolidation",
      tested: "critique par 6 product designers",
      learned: "fonctionnalités clés stables, mais page d’accueil jugée peu claire",
      changed: <Todo>à compléter</Todo>,
    },
    {
      version: "v3",
      name: "exploration ia",
      tested:
        "atelier de design critique, et prototypage avec google stitch, lovable, claude design, claude code et vercel",
      learned: "les outils d’ia m’ont permis d’explorer rapidement d’autres flows et parcours",
      changed: "nouvelle direction artistique, parcours affiné et finalisé sous figma",
    },
    {
      version: "v4",
      name: "version finale",
      tested: "maze, 1er test",
      learned: "89,5 % ont complété l’onboarding",
      changed: "5 sections : accueil, tandem, communauté, événements et profil",
    },
  ];

  return (
    <div className="version-timeline" aria-label="évolution des versions">
      {versions.map((item) => (
        <article key={item.version}>
          <span>{item.version}</span>
          <strong>{item.name}</strong>
          <dl>
            <dt>testée</dt>
            <dd>{item.tested}</dd>
            <dt>appris</dt>
            <dd>{item.learned}</dd>
            <dt>changé</dt>
            <dd>{item.changed}</dd>
          </dl>
        </article>
      ))}
    </div>
  );
}

function PendingResults() {
  return (
    <aside className="pending-box">
      <span>résultats du 2e test</span>
      <p>
        <Todo>à venir : participantes, résultats par hypothèse, 2 ou 3 découvertes et ce qui change dans une v5</Todo>
      </p>
    </aside>
  );
}

function LimitsBox() {
  return (
    <aside className="limits-box">
      <span>limites</span>
      <p>
        nouma n’est pas lancé : il n’y a donc pas de résultats de rétention ni de bien-être.
        l’échantillon de la recherche penche vers des femmes connectées. maze mesure la facilité
        d’utilisation, pas la naissance d’un vrai lien.
      </p>
    </aside>
  );
}

function NextSteps() {
  const steps = [
    [
      "un pilote avec une association.",
      "suivre 10 à 20 vrais tandems pendant trois mois, pour voir si le lien dure.",
    ],
    [
      "définir les règles de sécurité.",
      "vérification des marraines, signalement et modération, écrits avec les associations partenaires.",
    ],
    [
      "atteindre les plus isolées.",
      "recruter via les associations et les cours de français, et tester l’app dans plus de langues.",
    ],
  ];

  return (
    <>
      <h3 className="nouma-subhead">prochaines étapes</h3>
      <ol className="principles-list">
        {steps.map(([title, text], index) => (
          <li key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <p>
              <strong>{title}</strong> {text}
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}

function ChapterSection({ chapter, children }: { chapter: Chapter; children: ReactNode }) {
  return (
    <section className="nouma-chapter" id={chapter.id} aria-labelledby={`${chapter.id}-title`}>
      <header>
        <span>
          # {chapter.number} · {chapter.label}
        </span>
        <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
      </header>
      {children}
    </section>
  );
}

export default function NoumaProject() {
  const [activeChapter, setActiveChapter] = useState(chapters[0].id);

  useEffect(() => {
    document.title = "nouma — étude de cas · giulia urban";
    const sections = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveChapter(visible.target.id);
      },
      { rootMargin: "-18% 0px -58% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const goToChapter = (id: string) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <main className="nouma-page">

      <article className="nouma-document">
        <section className="nouma-hero" aria-labelledby="nouma-title">
          <span className="nouma-label nouma-label--orange">cas 01 · concept produit</span>
          <h1 id="nouma-title">nouma</h1>
          <p className="nouma-hero__subtitle">
            un cercle de confiance pour les femmes qui recommencent leur vie en france. une
            application mobile qui met en relation les femmes récemment arrivées avec une marraine
            en 24 heures, et les rassemble autour de petits ateliers créatifs.
          </p>

          <dl className="nouma-credits">
            <div>
              <dt>rôle</dt>
              <dd>recherche, stratégie produit, ux/ui, prototypage</dd>
            </div>
            <div>
              <dt>cadre</dt>
              <dd>projet de fin de master · m2 lead ux design</dd>
            </div>
            <div>
              <dt>période</dt>
              <dd>2025–2026</dd>
            </div>
            <div>
              <dt>équipe</dt>
              <dd>projet individuel</dd>
            </div>
          </dl>

          <div className="phone-pair">
            <VisualPlaceholder label="page d’accueil de l’app nouma" ratio="phone" />
            <VisualPlaceholder label="écran « votre tandem a été validé ! »" ratio="phone" />
          </div>

          <MetricStrip
            label="chiffres clés du projet"
            metrics={[
              ["156", "réponses au questionnaire, en 3 langues"],
              ["5", "entretiens approfondis"],
              ["4", "itérations de design"],
              ["89,5 %", "d’onboarding complété (maze, 1er test)"],
            ]}
          />
        </section>

        <section className="tldr" aria-labelledby="tldr-title">
          <span className="nouma-label nouma-label--olive" id="tldr-title">
            tl;dr
          </span>
          <p>
            j’ai conçu nouma, une app qui forme en 24 heures un tandem entre une nouvelle arrivante
            et une marraine. la recherche et 4 itérations m’ont menée d’une mise en relation avec
            des services à un produit d’entraide.
          </p>
        </section>

        <div className="nouma-mobile-toc">
          <label htmlFor="nouma-chapter-select">sommaire</label>
          <select
            id="nouma-chapter-select"
            value={activeChapter}
            onChange={(event) => goToChapter(event.target.value)}
          >
            {chapters.map((chapter) => (
              <option value={chapter.id} key={chapter.id}>
                {chapter.number} · {chapter.label}
              </option>
            ))}
          </select>
        </div>

        <div className="nouma-layout">
          <aside className="nouma-toc" aria-label="sommaire de l’étude de cas">
            <span>sommaire</span>
            <ol>
              {chapters.map((chapter) => (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    className={activeChapter === chapter.id ? "is-active" : ""}
                    aria-current={activeChapter === chapter.id ? "location" : undefined}
                  >
                    <span>{chapter.number}</span>
                    {chapter.label}
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <div className="nouma-content">
            <ChapterSection chapter={chapters[0]}>
              <p>
                les étrangers représentent 9,1 % de la population française, et 40 % d’entre eux se
                sentent socialement isolés. pour les femmes, l’isolement s’ajoute à une exposition
                plus forte aux violences. ma question : comment favoriser la création de liens entre
                les femmes récemment arrivées en france et celles déjà installées, pour renforcer
                leur autonomie, leur sécurité et leur intégration ?
              </p>
              <p>
                j’ai mené ce projet seule, de la recherche au prototype testé. j’ai combiné un
                questionnaire multilingue, des entretiens, une analyse concurrentielle et quatre
                itérations de design. le résultat : nouma, un concept produit construit autour d’une
                promesse — en 24 heures, une vraie personne t’attend.
              </p>
              <VisualPlaceholder label="photo d’archive : immigrants italiens à são paulo, xixe siècle" />
            </ChapterSection>

            <ChapterSection chapter={chapters[1]}>
              <p>
                pendant cinq semaines, j’ai diffusé un questionnaire en portugais, en anglais et en
                français. j’ai reçu 156 réponses de femmes immigrées et expatriées vivant en france.
                j’ai ensuite mené 5 entretiens semi-directifs avec des femmes aux titres de séjour
                différents.
              </p>
              <div className="nouma-inset">
                <MetricStrip
                  label="résultats du questionnaire"
                  metrics={[
                    ["100 %", "évoquent la difficulté à se faire des amies proches"],
                    ["80 %", "n’ont qu’une ou deux amies proches en france"],
                    ["47 %", "disent que les événements communautaires aident à s’intégrer"],
                    ["0", "ont cité une application pensée pour les femmes étrangères"],
                  ]}
                />
              </div>
              <p>les entretiens ont éclairé les chiffres. trois besoins sont revenus.</p>
              <NeedCards />
              <ScopeBox />
            </ChapterSection>

            <ChapterSection chapter={chapters[2]}>
              <p>
                la recherche montrait deux faces d’une même relation : les femmes qui arrivent, et
                celles qui pourraient les accueillir. j’ai construit trois personas pour garder les
                deux en vue.
              </p>
              <PersonaCards />
              <p>
                j’ai comparé quatre alternatives : les amis, the musettes, meetup et facebook. aucune
                n’associait un accompagnement humain fort à une bonne expérience numérique. meetup et
                facebook sont ouverts, mais sans cadre ni sécurité. les amis et the musettes sont plus
                sûrs, mais chers et sélectifs.
              </p>
              <VisualPlaceholder label="mapping concurrentiel : accompagnement × expérience digitale" />
              <p>trois principes en sont nés :</p>
              <PrinciplesList />
            </ChapterSection>

            <ChapterSection chapter={chapters[3]}>
              <p>
                le cœur de nouma, c’est le tandem : une nouvelle arrivante associée à une marraine
                qui connaît déjà le chemin. dès les premiers écrans, elle choisit son rôle, nouvelle
                arrivante ou marraine, pour que chaque parcours parle de sa situation.
              </p>
              <p>
                l’onboarding reste court : quelques questions sur elle, puis ses passions. le
                matching s’appuie sur la langue, la ville, les besoins et les centres d’intérêt, pour
                que la première conversation parte d’un terrain commun. nouma propose ensuite deux
                marraines, et c’est elle qui choisit.
              </p>
              <p>
                la promesse des 24 heures répond directement à la recherche. l’isolement pèse surtout
                les premières semaines, et un formulaire sans réponse répéterait ce qu’elle vit déjà.
                un écran d’attente lui dit exactement ce qui va se passer, et quand.
              </p>
              <VisualPlaceholder label="parcours : accueil → choix du rôle → profil → centres d’intérêt → propositions de match" />
              <VisualPlaceholder label="écran « patientez un peu ! »" />
            </ChapterSection>

            <ChapterSection chapter={chapters[4]}>
              <p>
                pour des femmes parfois déjà exposées aux violences, rencontrer une inconnue est un
                vrai risque. le choix de la marraine est donc pensé pour la confiance, pas pour la
                vitesse.
              </p>
              <p>
                chaque carte de marraine montre une photo, l’âge, la ville, un mot personnel et les
                centres d’intérêt communs. la nouvelle arrivante choisit entre deux profils, au lieu
                d’en recevoir un au hasard. une fois le tandem validé, un espace partagé guide les
                prochaines étapes : <Todo>à compléter</Todo>.
              </p>
              <p>
                autour du tandem, une charte de la communauté et une modération fixent les règles
                pour toutes. <Todo>vérification des marraines ? signalement ?</Todo>
              </p>
              <VisualPlaceholder label="écrans « tes propositions de match », « votre tandem a été validé ! » et page du tandem" />
            </ChapterSection>

            <ChapterSection chapter={chapters[5]}>
              <p>
                une marraine, c’est un début, mais un cercle a besoin de plus de monde. 47 % des
                répondantes disent que les événements communautaires aident à s’intégrer. les
                entretiens ajoutaient une condition : des moments authentiques, pas du networking.
              </p>
              <p>
                les événements nouma sont donc des ateliers créatifs de 15 participantes maximum :
                échange de langues, photographie, club de lecture, visite de musée gratuite. les
                petits groupes aident à prendre la parole, à revenir et à reconnaître des visages.
              </p>
              <p>
                l’espace communauté prolonge les liens entre les rencontres, avec des conversations et
                des forums. l’application finale compte cinq sections : accueil, tandem, communauté,
                événements et profil. l’écran d’accueil réunit tout : le tandem, les prochaines étapes
                et les expériences à venir.
              </p>
              <VisualPlaceholder label="parcours : accueil → événements → détail d’un atelier → inscription" />
              <VisualPlaceholder label="écran communauté" />
            </ChapterSection>

            <ChapterSection chapter={chapters[6]}>
              <p>
                nouma ne fonctionne que si des femmes ont envie d’accueillir, et si quelqu’un finance
                le service. concevoir pour les deux a changé le produit.
              </p>
              <p>
                <strong>marraines.</strong> des femmes comme valérie ont besoin d’une raison de
                rester. leur parcours présente le rôle sans pression : être marraine, ce n’est pas
                être experte, c’est simplement avoir vécu le même chemin.{" "}
                <Todo>parcours marraine à compléter</Todo>
              </p>
              <p>
                <strong>partenaires.</strong> le modèle économique associe un freemium pour les
                nouvelles arrivantes (premium à 9,99 €/mois) et des licences pour les associations,
                les villes et les universités. ces partenaires accueillent déjà des nouvelles
                arrivantes, mais manquent d’outils numériques. j’ai donc conçu un tableau de bord
                partenaire : indice d’intégration, membres actifs, tandems formés et membres à risque
                d’isolement.
              </p>
              <VisualPlaceholder label="tableau de bord partenaire" />
              <TradeOffBox />
            </ChapterSection>

            <ChapterSection chapter={chapters[7]}>
              <p>
                chaque version répondait à une question soulevée par la précédente. les retours
                venaient des utilisatrices, de designers et du modèle économique.
              </p>
              <VersionTimeline />
              <p>
                <strong>tester avec de vraies nouvelles arrivantes.</strong> le premier test a été
                mené avec <Todo>x</Todo> femmes expatriées de mon entourage. comme elles me
                connaissaient et étaient à l’aise avec les applications, ce résultat est probablement
                optimiste. un deuxième test, avec des nouvelles arrivantes recrutées via des
                associations, est en cours.
              </p>
              <PendingResults />
              <VisualPlaceholder label="avant / après de la page d’accueil, v2 → v4" />
            </ChapterSection>

            <ChapterSection chapter={chapters[8]}>
              <p>
                nouma montre que le besoin est clair et qu’un produit centré sur le tandem est simple
                à prendre en main. il ne montre pas encore qu’il crée des amitiés durables.
              </p>
              <LimitsBox />
              <h3 className="nouma-subhead">comment je mesurerais le succès</h3>
              <div className="nouma-inset">
                <MetricStrip
                  label="indicateurs de succès définis avant le lancement"
                  metrics={[
                    ["24 h", "pour former chaque tandem"],
                    ["40 %", "de rétention à 12 mois"],
                    ["> 40", "de nps communauté"],
                    ["~150", "marraines actives en année 3"],
                  ]}
                />
              </div>
              <NextSteps />
              <p>
                <strong>ce que j’ai appris.</strong> <Todo>à compléter</Todo>
              </p>
            </ChapterSection>
          </div>
        </div>

        <footer className="nouma-footer">
          <div>
            <span>crédit illustrations</span>
            <p>illustrations de l’artiste ukrainienne drawlab</p>
          </div>
          <a href={to("/work")}>
            projet suivant
            <ArrowUpRight />
          </a>
          <div className="nouma-footer__contact">
            <span>un projet à construire ?</span>
            <a href="mailto:hello@giuliaurban.com">écrivez-moi ↗</a>
          </div>
          <a href={to("/")} className="nouma-back">
            ← retour au portfolio
          </a>
        </footer>
      </article>
    </main>
  );
}
