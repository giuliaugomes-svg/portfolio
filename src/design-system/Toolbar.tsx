import { useEffect, useState } from "react";
import { to } from "../route";
import "./toolbar.css";

export type ToolbarSection = "accueil" | "projets" | "a-propos";

const items: { id: ToolbarSection; label: string; path: string }[] = [
  { id: "accueil", label: "accueil", path: "/" },
  { id: "projets", label: "projets", path: "/work" },
  { id: "a-propos", label: "à propos", path: "/a-propos" },
];

/**
 * Main navigation, identical on every page.
 * The pill of the current section is filled in ink.
 */
export function Toolbar({ current }: { current: ToolbarSection }) {
  // At the top of the page the toolbar sits straight on the background. Once
  // the page scrolls, a soft backing fades in so it stays readable over content.
  // Scrolling down slides it out of the way of the content (the stacked project
  // cards especially); any scroll back up brings it back.
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 120) setHidden(false);
      else if (y > last + 6) setHidden(true);
      else if (y < last - 6) setHidden(false);
      else return; // tiny movements keep the current state and reference point
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="ds-toolbar-space">
      <nav className={`ds-toolbar${scrolled ? " is-scrolled" : ""}${hidden ? " is-hidden" : ""}`} aria-label="navigation principale">
        {items.map((item) => (
          <a
            key={item.id}
            href={to(item.path)}
            className="ds-toolbar__item"
            aria-current={item.id === current ? "page" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
