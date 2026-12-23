import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { MKLogo } from "../Brand/BrandMark";
import { GitHubIcon, LinkedInIcon } from "../Icons/BrandIcons";
import { profile } from "../../data/profile";
import { isNonEmptyString } from "../../utils/scrollToSection";
import "./Header.css";

const ROUTE_LABELS = {
  "/": "Início",
  "/sobre": "Sobre",
  "/habilidades": "Habilidades",
  "/projetos": "Projetos",
  "/trajetoria": "Trajetória",
  "/contato": "Contato",
};

export default function Header() {
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 24 : false
  );
  const { pathname } = useLocation();
  const hasGithub = isNonEmptyString(profile.github);
  const hasLinkedin = isNonEmptyString(profile.linkedin);
  const currentLabel = ROUTE_LABELS[pathname] || "Início";

  useEffect(() => {
    let rafId = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        rafId = null;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="header__inner container">
        <Link
          className="header__brand"
          to="/"
          aria-label={`Ir para o início — ${profile.initials}`}
        >
          <MKLogo symbolSize={28} wordmarkHeight={18} />
        </Link>

        <div className="header__route-pill" aria-live="polite">
          <span className="header__route-dot" aria-hidden="true" />
          <span>{currentLabel}</span>
        </div>

        <div className="header__actions">
          {hasLinkedin && (
            <a
              className="header__social-btn"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir LinkedIn"
            >
              <LinkedInIcon size={18} strokeWidth={1.8} />
              <span className="header__action-label">LinkedIn</span>
            </a>
          )}
          {hasGithub && (
            <a
              className="header__github"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir GitHub"
            >
              <GitHubIcon size={18} strokeWidth={1.8} />
              <span className="header__action-label">GitHub</span>
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
