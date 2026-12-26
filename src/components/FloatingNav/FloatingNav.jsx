import { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  Home,
  User,
  Cpu,
  FolderKanban,
  Compass,
  Mail,
  Sparkles,
  X,
  Copy,
  Check,
  ArrowUpRight,
  Minimize2,
} from "lucide-react";
import DodecahedronOrb from "./DodecahedronOrb";
import { GitHubIcon, LinkedInIcon } from "../Icons/BrandIcons";
import { profile } from "../../data/profile";
import { isNonEmptyString } from "../../utils/scrollToSection";
import "./FloatingNav.css";

const NAV_ITEMS = [
  { to: "/", label: "Início", icon: Home, end: true },
  { to: "/sobre", label: "Sobre", icon: User },
  { to: "/habilidades", label: "Habilidades", icon: Cpu },
  { to: "/projetos", label: "Projetos", icon: FolderKanban },
  { to: "/trajetoria", label: "Trajetória", icon: Compass },
  { to: "/contato", label: "Contato", icon: Mail },
];

export default function FloatingNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isTriggerHovered, setIsTriggerHovered] = useState(false);
  const [actionsOpenPath, setActionsOpenPath] = useState(null);
  const [copied, setCopied] = useState(false);

  const dockRef = useRef(null);
  const triggerRef = useRef(null);
  const copyTimerRef = useRef(null);

  const location = useLocation();
  const reduce = useReducedMotion();
  const actionsOpen = actionsOpenPath === location.pathname;

  const hasGithub = isNonEmptyString(profile.github);
  const hasLinkedin = isNonEmptyString(profile.linkedin);
  const email = isNonEmptyString(profile.email) ? profile.email.trim() : "";

  const collapseAll = useCallback(({ restoreFocus = false } = {}) => {
    setActionsOpenPath(null);
    setIsOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    }
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isOpen && !actionsOpen) return;

    const handlePointerDown = (event) => {
      if (dockRef.current && !dockRef.current.contains(event.target)) {
        collapseAll({ restoreFocus: false });
      }
    };

    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      if (actionsOpen) {
        setActionsOpenPath(null);
      } else {
        collapseAll({ restoreFocus: true });
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, actionsOpen, collapseAll]);

  const handleCopyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
      } catch {
        // ignore clipboard failure
      }
      document.body.removeChild(textarea);
    }
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const dockTransition = reduce
    ? { duration: 0.01 }
    : { type: "spring", stiffness: 360, damping: 30, mass: 0.85 };

  const popoverTransition = reduce
    ? { duration: 0.01 }
    : { duration: 0.2, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className="floating-nav-dock">
      <div className="floating-nav" ref={dockRef}>
        <LayoutGroup id="mk-floating-nav-group">
          <AnimatePresence mode="wait" initial={false}>
            {!isOpen ? (
              <motion.button
                key="polyhedron-trigger"
                ref={triggerRef}
                type="button"
                className="floating-nav__trigger"
                onClick={() => {
                  setIsTriggerHovered(false);
                  setIsOpen(true);
                }}
                onMouseEnter={() => setIsTriggerHovered(true)}
                onMouseLeave={() => setIsTriggerHovered(false)}
                onFocus={() => setIsTriggerHovered(true)}
                onBlur={() => setIsTriggerHovered(false)}
                aria-label="Abrir navegação principal"
                aria-expanded={false}
                aria-controls="mk-floating-nav"
                initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.84, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.84, y: 8 }}
                whileHover={reduce ? undefined : { scale: 1.07, y: -2 }}
                whileTap={reduce ? undefined : { scale: 0.95 }}
                transition={dockTransition}
              >
                <span className="floating-nav__trigger-glow" aria-hidden="true" />
                <DodecahedronOrb
                  size={58}
                  hovered={isTriggerHovered}
                  reducedMotion={Boolean(reduce)}
                  className="floating-nav__trigger-orb"
                />
                <span className="sr-only">Menu de navegação</span>
              </motion.button>
            ) : (
              <motion.div
                key="expanded-bar"
                className="floating-nav__expanded"
                initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 12 }}
                transition={dockTransition}
              >
                <nav
                  id="mk-floating-nav"
                  className="floating-nav__pill"
                  aria-label="Navegação principal"
                >
                  <ul className="floating-nav__list">
                    {NAV_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.to} className="floating-nav__item">
                          <NavLink
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) =>
                              `floating-nav__link${isActive ? " is-active" : ""}`
                            }
                          >
                            {({ isActive }) => (
                              <>
                                {isActive && (
                                  <motion.span
                                    layoutId="mk-nav-active-pill"
                                    className="floating-nav__active-bg"
                                    transition={dockTransition}
                                    aria-hidden="true"
                                  />
                                )}
                                <Icon
                                  size={18}
                                  strokeWidth={1.75}
                                  className="floating-nav__icon"
                                  aria-hidden="true"
                                />
                                <span className="floating-nav__label">{item.label}</span>
                              </>
                            )}
                          </NavLink>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div className="floating-nav__side">
                  <AnimatePresence>
                    {actionsOpen && (
                      <motion.div
                        id="mk-quick-actions"
                        role="dialog"
                        aria-label="Ações rápidas"
                        className="floating-nav__popover"
                        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
                        transition={popoverTransition}
                      >
                        <p className="floating-nav__popover-title">Ações rápidas</p>
                        <div className="floating-nav__popover-list">
                          {hasGithub && (
                            <a
                              href={profile.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="floating-nav__action"
                            >
                              <GitHubIcon size={16} strokeWidth={1.75} />
                              <span>GitHub</span>
                              <ArrowUpRight size={14} className="floating-nav__action-ext" aria-hidden="true" />
                            </a>
                          )}

                          {hasLinkedin && (
                            <a
                              href={profile.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="floating-nav__action"
                            >
                              <LinkedInIcon size={16} strokeWidth={1.75} />
                              <span>LinkedIn</span>
                              <ArrowUpRight size={14} className="floating-nav__action-ext" aria-hidden="true" />
                            </a>
                          )}

                          {email && (
                            <button
                              type="button"
                              className="floating-nav__action"
                              onClick={handleCopyEmail}
                            >
                              {copied ? (
                                <Check size={16} strokeWidth={1.8} aria-hidden="true" />
                              ) : (
                                <Copy size={16} strokeWidth={1.8} aria-hidden="true" />
                              )}
                              <span>{copied ? "E-mail copiado!" : "Copiar e-mail"}</span>
                            </button>
                          )}

                          <button
                            type="button"
                            className="floating-nav__action floating-nav__action--muted"
                            onClick={() => collapseAll({ restoreFocus: true })}
                          >
                            <Minimize2 size={15} strokeWidth={1.8} aria-hidden="true" />
                            <span>Recolher menu</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="button"
                    className={`floating-nav__orb-btn${actionsOpen ? " is-active" : ""}`}
                    onClick={() =>
                      setActionsOpenPath((prev) =>
                        prev === location.pathname ? null : location.pathname
                      )
                    }
                    aria-label={actionsOpen ? "Fechar ações rápidas" : "Abrir ações rápidas"}
                    aria-expanded={actionsOpen}
                    aria-controls="mk-quick-actions"
                  >
                    {actionsOpen ? (
                      <X size={20} strokeWidth={1.8} aria-hidden="true" />
                    ) : (
                      <Sparkles size={19} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    className="floating-nav__collapse-btn"
                    onClick={() => collapseAll({ restoreFocus: true })}
                    aria-label="Recolher navegação"
                    title="Recolher navegação"
                  >
                    <X size={16} strokeWidth={1.9} aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </LayoutGroup>

        <span className="sr-only" role="status" aria-live="polite">
          {copied ? `E-mail ${email} copiado para a área de transferência.` : ""}
        </span>
      </div>
    </div>
  );
}
