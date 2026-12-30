import { Link } from "react-router";
import { Mail, ArrowUp } from "lucide-react";
import { MKLogo } from "../Brand/BrandMark";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "../Icons/BrandIcons";
import { profile } from "../../data/profile";
import { isNonEmptyString } from "../../utils/scrollToSection";
import "./Footer.css";

const CURRENT_YEAR = new Date().getFullYear();

const navLinks = [
  { label: "Início", to: "/" },
  { label: "Sobre", to: "/sobre" },
  { label: "Habilidades", to: "/habilidades" },
  { label: "Projetos", to: "/projetos" },
  { label: "Trajetória", to: "/trajetoria" },
  { label: "Contato", to: "/contato" },
];

export default function Footer() {
  const hasGithub = isNonEmptyString(profile.github);
  const hasInstagram = isNonEmptyString(profile.instagram);
  const hasLinkedin = isNonEmptyString(profile.linkedin);
  const hasEmail = isNonEmptyString(profile.email);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link
              className="footer__logo"
              to="/"
              aria-label={`Voltar ao início — ${profile.initials}`}
            >
              <MKLogo symbolSize={30} wordmarkHeight={20} />
            </Link>
            <p className="footer__pillars">
              <span>TECNOLOGIA</span>
              <span aria-hidden="true">·</span>
              <span>DESENVOLVIMENTO</span>
              <span aria-hidden="true">·</span>
              <span>INOVAÇÃO</span>
            </p>
            <p className="footer__tagline">
              {profile.name} — desenvolvimento de software, robótica, automação e inovação.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Navegação do rodapé">
            <p className="footer__nav-label">Navegação</p>
            <ul className="footer__nav-list">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link className="footer__nav-link" to={link.to}>
                    {link.label}
                  </Link>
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
