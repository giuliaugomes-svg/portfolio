import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./envelope.css";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const profile =
  "https://images.unsplash.com/photo-1604261605115-4b34b646a05c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1000";

/**
 * Hero envelope.
 *
 * The opening is one GSAP timeline that animates three CSS custom properties
 * on .hero-stage, each from 0 to 1:
 *   --unlock  string unwinds, arrow and small disc turn
 *   --flap    flap swings open in 3D
 *   --cards   cards rise out of the envelope and fan out
 * envelope.css turns those numbers into transforms, so the CSS keeps the
 * layout and the mouse parallax, and GSAP only drives progress.
 *
 * The hero sits in a tall .hero-track and stays in view with position:
 * sticky, so scrolling is the browser's own. ScrollTrigger scrubs the
 * timeline over the track. The button scrolls to the open or closed point,
 * so click and scroll always share one state.
 */
export function EnvelopeHero() {
  const trackRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const reducedMotion = useRef(false);
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);

  const setOpenState = (value: boolean) => {
    if (openRef.current === value) return;
    openRef.current = value;
    setOpen(value);
    // lets CSS enable the card hover only once the envelope is open
    trackRef.current?.classList.toggle("is-open", value);
  };

  // Mouse parallax on the cards (unchanged from the original hero)
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty("--mouse-x", `${(event.clientX - rect.left) / rect.width - 0.5}`);
      hero.style.setProperty("--mouse-y", `${(event.clientY - rect.top) / rect.height - 0.5}`);
    };
    hero.addEventListener("pointermove", move);
    return () => hero.removeEventListener("pointermove", move);
  }, []);

  // Scale the stage down on short screens so the whole envelope stays visible.
  useLayoutEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!hero || !stage) return;
    const fit = () => {
      const styles = getComputedStyle(hero);
      const available =
        hero.clientHeight - parseFloat(styles.paddingTop) - parseFloat(styles.paddingBottom);
      const natural = stage.offsetHeight;
      const scale = Math.min(1, available / natural);
      hero.style.setProperty("--stage-scale", `${Math.max(0.6, scale)}`);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const context = gsap.context(() => {
      const flap = stage.querySelector(".envelope-flap");
      const outer = stage.querySelector(".envelope-flap__face--outer");
      const inner = stage.querySelector(".envelope-flap__face--inner");

      gsap.set(stage, { "--unlock": 0, "--flap": 0, "--cards": 0 });

      // Positions are fractions of the whole opening (0 → 1).
      const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
      tl.to(stage, { "--unlock": 1, duration: 0.24, ease: "power2.inOut" }, 0)
        .to(stage, { "--flap": 1, duration: 0.42, ease: "power2.inOut" }, 0.18)
        // Once the flap passes upright, its lining shows and it drops behind the cards.
        .set(outer, { autoAlpha: 0 }, 0.39)
        .set(inner, { autoAlpha: 1 }, 0.39)
        .set(flap, { zIndex: 1 }, 0.39)
        .to(stage, { "--cards": 1, duration: 0.56, ease: "power3.out" }, 0.44);
      timeline.current = tl;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        reducedMotion.current = false;
        // The hero sticks below the toolbar, so the track "starts" there.
        const stickyTop = () =>
          parseFloat(getComputedStyle(track).getPropertyValue("--sticky-top")) || 0;
        trigger.current = ScrollTrigger.create({
          trigger: track,
          start: () => `top ${stickyTop()}px`,
          invalidateOnRefresh: true,
          end: "bottom bottom",
          scrub: 0.8,
          animation: tl,
          onUpdate: (self) => setOpenState(self.progress > 0.5),
        });
        return () => {
          trigger.current?.kill();
          trigger.current = null;
        };
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        reducedMotion.current = true;
        track.classList.add("is-static");
        tl.progress(openRef.current ? 1 : 0);
        return () => track.classList.remove("is-static");
      });

      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    }, stage);

    return () => context.revert();
  }, []);

  const toggle = () => {
    const tl = timeline.current;
    if (!tl) return;

    // Reduced motion: switch state instantly, no scrolling.
    if (reducedMotion.current || !trigger.current) {
      const next = !openRef.current;
      tl.progress(next ? 1 : 0);
      setOpenState(next);
      return;
    }

    const st = trigger.current;
    const target = openRef.current ? st.start : st.end;
    gsap.to(window, {
      scrollTo: { y: target, autoKill: true },
      duration: 2.2,
      ease: "power2.inOut",
    });
  };

  return (
    <div className="hero-track" ref={trackRef}>
      <section className="hero" ref={heroRef} aria-label="Giulia Urban, product designer">
        <div className="hero-stage" ref={stageRef}>
          <div className="folder-scene">
            <div className="folder-back">
              <h1 className="folder-tab">Giulia Urban</h1>
            </div>

            {/* Flap: closed it lies over the cards; it swings up to open. */}
            <div className="envelope-flap" aria-hidden="true">
              <div className="envelope-flap__face envelope-flap__face--outer">
                <svg className="envelope-flap__stitch" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <polyline points="1.6,0 1.6,74 50,93 98.4,74 98.4,0" />
                </svg>
                <span className="envelope-disc">
                  <i />
                </span>
              </div>
              <div className="envelope-flap__face envelope-flap__face--inner" />
            </div>

            <figure className="folder-card folder-card--hello folder-card--profile">
              <img src={profile} alt="Editorial profile portrait" />
              <figcaption>01 / Profile</figcaption>
            </figure>

            <article className="folder-card folder-card--portrait folder-card--opportunity">
              <span className="card-number">02 / Now</span>
              <h2>Currently looking for opportunities in Product Design.</h2>
              <span className="opportunity-status">Available · Paris / Remote</span>
            </article>

            <article className="folder-card folder-card--role">
              <span className="card-number">03 / Experience</span>
              <div className="role-symbol" aria-hidden="true">
                ✳
              </div>
              <h2>+6 years experience</h2>
              <p>Designing for brands and products</p>
            </article>

            <figure className="folder-card folder-card--thought folder-card--location">
              <iframe
                src="https://www.google.com/maps?q=Paris%2C%20France&z=12&output=embed"
                title="Map showing Paris, France"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                tabIndex={-1}
              />
              <span className="map-pin" aria-hidden="true" />
              <figcaption>04 / Paris, France</figcaption>
            </figure>

            <div className="folder-front">
              <div className="stitching" aria-hidden="true" />
              <Greeting />
              <button
                className="folder-action"
                type="button"
                aria-expanded={open}
                aria-label={open ? "fermer l’enveloppe" : "ouvrir l’enveloppe"}
                onClick={toggle}
              >
                <svg aria-hidden="true" className="arrow arrow--down" viewBox="0 0 24 24">
                  <path d="M4 12h15M14 6l6 6-6 6" />
                </svg>
              </button>
            </div>

            {/* String wound between the flap's disc and the big button */}
            <svg className="envelope-string envelope-string--wide" viewBox="0 0 144 240" aria-hidden="true">
              <path pathLength={1} d="M60 30 A12 12 0 1 1 84 30 L15 171 A57 57 0 1 0 129 171 L60 30" />
            </svg>
            <svg className="envelope-string envelope-string--narrow" viewBox="0 0 100 220" aria-hidden="true">
              <path pathLength={1} d="M40 30 A10 10 0 1 1 60 30 L5 159 A45 45 0 1 0 95 159 L40 30" />
            </svg>

            <div className="annotation annotation--folder" aria-hidden="true">
              <span>take a peek</span>
              <svg viewBox="0 0 110 38">
                <path d="M4 6c30 5 54 5 91 0M87 2l10 4-8 8" />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * Greeting on the envelope: bonjour, hello and olá roll past one at a time,
 * each in its own typeface.
 * Pure CSS animation; with reduced motion the three words sit side by side.
 */
function Greeting() {
  const words = [
    { lang: "fr", word: "bonjour" },
    { lang: "en", word: "hello" },
    { lang: "pt", word: "olá" },
  ];

  return (
    <div className="folder-label greeting">
      {/* Read by screen readers, and shown instead of the roll with reduced motion */}
      <p className="greeting__static">
        {words.map(({ lang, word }, index) => (
          <span key={lang} lang={lang} className={`greeting__word greeting__word--${lang}`}>
            {word}
            {index < words.length - 1 && <i aria-hidden="true"> / </i>}
          </span>
        ))}
      </p>

      <div className="greeting__roll" aria-hidden="true">
        <div className="greeting__track">
          {[...words, words[0]].map(({ lang, word }, index) => (
            <span key={index} className={`greeting__word greeting__word--${lang}`}>
              {word}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}

/** About: a plain paragraph in its own section below the envelope. */
export function AboutCard() {
  return (
    <section className="about-intro" id="about" aria-labelledby="about-title">
      <h2 id="about-title">About / Giulia Urban</h2>
      <p>
        I&apos;m an Italo-Brazilian digital designer with 6+ years of experience shaping brands and
        digital products. I blend creativity, empathy, and vibe coding to turn ideas into meaningful
        digital experiences. Having collaborated with teams and brands across Brazil, Spain, and
        France, I&apos;ve worked across diverse industries, including luxury, beauty, education, and
        technology.
      </p>
    </section>
  );
}
