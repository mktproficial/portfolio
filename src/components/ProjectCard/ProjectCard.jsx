import { ExternalLink, ArrowUpRight, Eye } from "lucide-react";
import { MKHexSymbol } from "../Brand/BrandMark";
import { GitHubIcon } from "../Icons/BrandIcons";
import { isNonEmptyString } from "../../utils/scrollToSection";
import "./ProjectCard.css";

export default function ProjectCard({ project, onOpenDetails }) {
  const {
    type,
    title,
    description,
    technologies,
    github,
    demo,
    image,
    imageAlt,
    accent,
  } = project;
  const hasGithub = isNonEmptyString(github);
  const hasDemo = isNonEmptyString(demo);
  const hasImage = isNonEmptyString(image);
  const coverStyle = accent ? { "--project-accent": accent } : undefined;
  const canOpenDetails = typeof onOpenDetails === "function";

  const mediaContent = (
    <>
      {hasImage ? (
        <img
          src={image}
          alt={imageAlt || `Prévia do projeto ${title}`}
          className="project-card__image"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="project-card__placeholder" aria-hidden="true">
          <div className="project-card__placeholder-grid" />
          <div className="project-card__placeholder-glow" />
          <div className="project-card__placeholder-icon">
            <MKHexSymbol size={38} strokeWidth={5.5} />
          </div>
          <span className="project-card__placeholder-label">{type}</span>
        </div>
      )}

      <div className="project-card__media-overlay" aria-hidden="true" />

      <div className="project-card__media-top">
        <span className="project-card__type">
          <MKHexSymbol size={13} strokeWidth={7} uniform />
          <span>{type}</span>
        </span>
      </div>
    </>
  );

  return (
    <article className="project-card" style={coverStyle}>
      <div className="project-card__media">
        {canOpenDetails ? (
          <button
            type="button"
            className="project-card__media-trigger"
            onClick={() => onOpenDetails(project)}
            aria-label={`Ver detalhes do projeto ${title}`}
          >
            {mediaContent}
          </button>
        ) : (
          mediaContent
        )}
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__description">{description}</p>

        <ul className="project-card__tech" aria-label="Tecnologias utilizadas">
          {technologies.map((tech) => (
            <li key={tech} className="project-card__tech-item">
              {tech}
            </li>
          ))}
        </ul>

        <div className="project-card__footer">
          <div className="project-card__links">
            {canOpenDetails && (
              <button
                type="button"
                className="project-card__action-btn"
                onClick={() => onOpenDetails(project)}
                aria-label={`Ver detalhes de ${title}`}
              >
                <Eye size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>Ver Detalhes</span>
                <ArrowUpRight size={14} className="project-card__link-arrow" aria-hidden="true" />
              </button>
            )}

            {hasGithub ? (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__link"
                aria-label={`Ver repositório de ${title} no GitHub`}
              >
                <GitHubIcon size={17} strokeWidth={1.7} />
                <span>Repositório</span>
              </a>
            ) : (
              <span
                className="project-card__link is-disabled"
                aria-disabled="true"
                title="Código disponível em breve"
              >
                <GitHubIcon size={17} strokeWidth={1.7} />
                <span>Código em breve</span>
              </span>
            )}

            {hasDemo ? (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__link project-card__link--accent"
                aria-label={`Ver demonstração de ${title}`}
              >
                <ExternalLink size={16} strokeWidth={1.7} />
                <span>Demo</span>
                <ArrowUpRight size={14} className="project-card__link-arrow" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
