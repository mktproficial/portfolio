import { Mail, ArrowUp } from "lucide-react";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "../Icons/BrandIcons";
import { profile } from "../../data/profile";
import { isNonEmptyString, scrollToSection } from "../../utils/scrollToSection";
import "./Footer.css";

const CURRENT_YEAR = new Date().getFullYear();

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Projetos", href: "#projetos" },
  { label: "Trajetória", href: "#trajetoria" },
  { label: "Contato", href: "#contato" },
];

export default function Footer() {
  const hasGithub = isNonEmptyString(profile.github);
  const hasInstagram = isNonEmptyString(profile.instagram);
  const hasLinkedin = isNonEmptyString(profile.linkedin);
  const hasEmail = isNonEmptyString(profile.email);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a
              className="footer__logo"
              href="#inicio"
              onClick={(e) => handleNavClick(e, "#inicio")}
              aria-label="Voltar ao início"
            >
              <span className="footer__logo-mark" aria-hidden="true">&lt;</span>
              <span className="footer__logo-initials">{profile.initials}</span>
              <span className="footer__logo-mark" aria-hidden="true"> /&gt;</span>
            </a>
            <p className="footer__tagline">
              {profile.name} — desenvolvimento de sistemas, automação e robótica.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Navegação do rodapé">
            <p className="footer__nav-label">Navegação</p>
            <ul className="footer__nav-list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    className="footer__nav-link"
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__social">
            <p className="footer__nav-label">Conecte-se</p>
            <div className="footer__social-links">
              {hasGithub && (
                <a
                  className="footer__social-link"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <GitHubIcon size={20} strokeWidth={1.7} />
                </a>
              )}
              {hasInstagram && (
                <a
                  className="footer__social-link"
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <InstagramIcon size={20} strokeWidth={1.7} />
                </a>
              )}
              {hasLinkedin ? (
                <a
                  className="footer__social-link"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon size={20} strokeWidth={1.7} />
                </a>
              ) : (
                <span
                  className="footer__social-link is-disabled"
                  aria-disabled="true"
                  title="LinkedIn em breve"
                  aria-label="LinkedIn em breve"
                >
                  <LinkedInIcon size={20} strokeWidth={1.7} />
                </span>
              )}
              {hasEmail && (
                <a
                  className="footer__social-link"
                  href={`mailto:${profile.email.trim()}`}
                  aria-label="Enviar e-mail"
                >
                  <Mail size={20} strokeWidth={1.7} />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            <span className="footer__copy-symbol" aria-hidden="true">&copy;</span>{" "}
            {CURRENT_YEAR}{" "}
            <span className="footer__copy-name">{profile.shortName}</span>
            <span className="footer__copy-sep" aria-hidden="true">·</span>
            <span className="footer__copy-note">Feito com React</span>
          </p>

          <button
            type="button"
            className="footer__top-btn"
            onClick={handleBackToTop}
            aria-label="Voltar ao topo"
          >
            <span>Topo</span>
            <ArrowUp size={16} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
