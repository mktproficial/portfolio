import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { GitHubIcon } from "../Icons/BrandIcons";
import { profile } from "../../data/profile";
import { HEADER_OFFSET, isNonEmptyString, scrollToSection } from "../../utils/scrollToSection";
import "./Header.css";

const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Projetos", href: "#projetos" },
  { label: "Trajetória", href: "#trajetoria" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const toggleButtonRef = useRef(null);
  const mobileNavRef = useRef(null);
  const hasGithub = isNonEmptyString(profile.github);

  const closeMenu = useCallback(({ restoreFocus = false } = {}) => {
    setMenuOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        toggleButtonRef.current?.focus();
      });
    }
  }, []);

  useEffect(() => {
    const ids = navItems.map((n) => n.href.slice(1));
    let rafId = null;

    const updateHeaderState = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      const viewportBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (viewportBottom >= docHeight - 8) {
        const lastVisible = [...ids].reverse().find((id) => document.getElementById(id));
        if (lastVisible) {
          setActiveSection(lastVisible);
          return;
        }
      }

      const spyPosition = scrollY + HEADER_OFFSET + 120;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= spyPosition) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateHeaderState();
        rafId = null;
      });
    };

    updateHeaderState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const focusFrame = window.requestAnimationFrame(() => {
      const firstLink = mobileNavRef.current?.querySelector("a, button");
      firstLink?.focus();
    });

    const onResize = () => {
      if (window.innerWidth > 920) closeMenu({ restoreFocus: false });
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu({ restoreFocus: true });
        return;
      }

      if (e.key !== "Tab") return;

      const focusable = [
        toggleButtonRef.current,
        ...(mobileNavRef.current?.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) || []),
      ].filter(Boolean);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first || !focusable.includes(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !focusable.includes(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
    setMenuOpen(false);
  };

  return (
    <header className={`header ${scrolled || menuOpen ? "header--scrolled" : ""}`}>
      <div className="header__inner container">
        <a
          className="header__brand"
          href="#inicio"
          onClick={(e) => handleNavClick(e, "#inicio")}
          aria-label="Ir para o início"
        >
          <span className="header__brand-mark" aria-hidden="true">&lt;</span>
          <span className="header__brand-initials">{profile.initials}</span>
          <span className="header__brand-mark" aria-hidden="true"> /&gt;</span>
        </a>

        <nav className="header__nav" aria-label="Navegação principal">
          <ul className="header__nav-list">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`header__nav-link ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header__actions">
          {hasGithub && (
            <a
              className="header__github"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir GitHub"
            >
              <GitHubIcon size={20} strokeWidth={1.8} />
              <span>GitHub</span>
            </a>
          )}

          <button
            ref={toggleButtonRef}
            type="button"
            className="header__menu-toggle"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => (menuOpen ? closeMenu({ restoreFocus: true }) : setMenuOpen(true))}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        className={`header__backdrop ${menuOpen ? "is-open" : ""}`}
        aria-hidden="true"
        onClick={() => closeMenu({ restoreFocus: true })}
      />

      <div
        id="mobile-nav"
        ref={mobileNavRef}
        className={`header__mobile ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav className="header__mobile-nav" aria-label="Navegação mobile">
          <ul>
            {navItems.map((item, index) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`header__mobile-link ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => handleNavClick(e, item.href)}
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    <span className="header__mobile-index" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span className="header__mobile-label">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          {hasGithub && (
            <a
              className="header__mobile-github"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? 0 : -1}
            >
              <GitHubIcon size={18} />
              <span>Acessar GitHub</span>
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
