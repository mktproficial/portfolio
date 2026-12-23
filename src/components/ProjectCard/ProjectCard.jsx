import { ExternalLink, ArrowUpRight } from "lucide-react";
import { MKHexSymbol } from "../Brand/BrandMark";
import { GitHubIcon } from "../Icons/BrandIcons";
import { isNonEmptyString } from "../../utils/scrollToSection";
import "./ProjectCard.css";

export default function ProjectCard({ project }) {
  const { type, title, description, technologies, github, demo, image, accent } = project;
  const hasGithub = isNonEmptyString(github);
  const hasDemo = isNonEmptyString(demo);
  const hasImage = isNonEmptyString(image);
  const coverStyle = accent ? { "--project-accent": accent } : undefined;

  return (
    <article className="project-card" style={coverStyle}>
      <div className="project-card__media">
        {hasImage ? (
          <img
            src={image}
            alt={`Prévia do projeto ${title}`}
            className="project-card__image"
            loading="lazy"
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
        <div className="project-card__media-top">
          <span className="project-card__type">
            <MKHexSymbol size={14} strokeWidth={7} uniform />
            <span>{type}</span>
          </span>
        </div>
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
            {hasGithub ? (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__link"
                aria-label={`Ver código de ${title} no GitHub`}
              >
                <GitHubIcon size={18} strokeWidth={1.7} />
                <span>Código</span>
              </a>
            ) : (
              <span
                className="project-card__link is-disabled"
                aria-disabled="true"
                title="Código disponível em breve"
              >
                <GitHubIcon size={18} strokeWidth={1.7} />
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
                <ExternalLink size={17} strokeWidth={1.7} />
                <span>Demo</span>
                <ArrowUpRight size={14} className="project-card__link-arrow" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
