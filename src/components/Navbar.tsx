import { useState } from "react";
import { Icon } from "./Icon";
import { ScrollProgress } from "./ScrollProgress";

const basePath = import.meta.env.BASE_URL;

const links = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Beyond code", "#beyond"],
];

export function Navbar({ personalSpace }: { personalSpace: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionHref = (hash: string) =>
    personalSpace ? `${basePath}${hash}` : hash;

  return (
    <header className="site-header">
      <ScrollProgress />
      <nav className="nav-shell container" aria-label="Main navigation">
        <a
          className="wordmark"
          href={personalSpace ? basePath : "#home"}
          aria-label="Mohit Jha — back to home"
        >
          Mohit Jha
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
        <div
          id="primary-links"
          className={`nav-links${menuOpen ? " nav-links--open" : ""}`}
        >
          {links.map(([label, hash]) => (
            <a
              key={hash}
              href={sectionHref(hash)}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href={`${basePath}personal`}
            aria-current={personalSpace ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Personal
          </a>
          <a
            className="nav-contact"
            href={sectionHref("#contact")}
            onClick={() => setMenuOpen(false)}
          >
            Contact <Icon name="arrow" />
          </a>
        </div>
      </nav>
    </header>
  );
}
