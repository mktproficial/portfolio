import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from "lucide-react";
import { MKHexSymbol } from "../Brand/BrandMark";
import { GitHubIcon } from "../Icons/BrandIcons";
import { isNonEmptyString } from "../../utils/scrollToSection";
import "./ProjectDetailsModal.css";

export default function ProjectDetailsModal({ project, onClose }) {
  const reduce = useReducedMotion();
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const hasGithub = project && isNonEmptyString(project.github);
  const hasDemo = project && isNonEmptyString(project.demo);
  const hasImage = project && isNonEmptyString(project.image);
  const hasHighlights = project && Array.isArray(project.highlights) && project.highlights.length > 0;

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="project-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="project-modal__dialog"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={
              reduce ? { duration: 0 } : { duration: 0.26, ease: [0.22, 1, 0.36, 1] }
            }
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="project-modal__close"
              onClick={onClose}
              aria-label="Fechar detalhes do projeto"
            >
              <X size={18} strokeWidth={1.9} aria-hidden="true" />
            </button>

            {hasImage ? (
              <div className="project-modal__media">
                <img
                  src={project.image}
                  alt={project.imageAlt || `Capa do projeto ${project.title}`}
                  className="project-modal__image"
                />
              </div>
            ) : null}

            <div className="project-modal__content">
              <span className="project-modal__badge">
                <MKHexSymbol size={13} strokeWidth={7} uniform />
                <span>{project.type}</span>
              </span>

              <h2 id="project-modal-title" className="project-modal__title">
                {project.title}
              </h2>

              <p className="project-modal__description">{project.description}</p>

              {hasHighlights ? (
                <div className="project-modal__section">
                  <h3 className="project-modal__section-title">Principais entregas</h3>
                  <ul className="project-modal__highlights">
                    {project.highlights.map((item) => (
                      <li key={item} className="project-modal__highlight-item">
                        <CheckCircle2
                          size={16}
                          strokeWidth={1.8}
                          className="project-modal__highlight-icon"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="project-modal__section">
                <h3 className="project-modal__section-title">Stack & foco</h3>
                <ul className="project-modal__tech" aria-label="Tecnologias do projeto">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="project-modal__tech-item">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-modal__actions">
                {hasGithub ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary project-modal__btn"
                  >
                    <GitHubIcon size={17} strokeWidth={1.8} />
                    <span>Ver no GitHub</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : null}

                {hasDemo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline project-modal__btn"
                  >
                    <ExternalLink size={16} strokeWidth={1.8} />
                    <span>Abrir demonstração</span>
                  </a>
                ) : null}

                <button
                  type="button"
                  className="btn btn-outline project-modal__btn"
                  onClick={onClose}
                >
                  <span>Fechar</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
