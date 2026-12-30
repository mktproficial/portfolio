import { useState } from "react";
import { Link } from "react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHeader from "../../components/PageHeader/PageHeader";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import ProjectDetailsModal from "../../components/ProjectCard/ProjectDetailsModal";
import { projects } from "../../data/projects";
import { profile } from "../../data/profile";
import { isNonEmptyString } from "../../utils/scrollToSection";
import "../../sections/Projects/Projects.css";
import "../PageSkeleton.css";

export default function ProjectsPage() {
  const reduce = useReducedMotion();
  const hasGithub = isNonEmptyString(profile.github);
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="page-view projects" aria-labelledby="projects-page-heading">
      <div className="container">
        <div className="projects-page__top">
          <PageHeader
            headingId="projects-page-heading"
            title="Ideias que viraram código."
            description="Projetos que conectam desenvolvimento de software, acessibilidade, educação e análise técnica na solução de problemas reais."
          />

          {hasGithub && (
            <motion.a
              className="projects__all-link projects-page__github"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.45, delay: 0.1 }}
            >
              <span>Ver GitHub</span>
              <ArrowUpRight size={18} strokeWidth={1.7} aria-hidden="true" />
            </motion.a>
          )}
        </div>

        <div
          className={`projects__grid ${
            projects.length === 2 ? "projects__grid--two" : ""
          }`}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="projects__item"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                      delay: index * 0.08,
                    }
              }
            >
              <ProjectCard project={project} onOpenDetails={setSelectedProject} />
            </motion.div>
          ))}
        </div>

        {hasGithub && (
          <motion.p
            className="projects__note"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.2 }}
          >
            <span className="projects__note-indicator" aria-hidden="true" />
            <span>
              Mais projetos e experimentos podem ser acompanhados no{" "}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="projects__note-link"
              >
                GitHub
              </a>
              .
            </span>
          </motion.p>
        )}

        <nav className="page-nav" aria-label="Navegação entre páginas">
          <Link to="/habilidades" className="page-nav__link">
            <span>Anterior: Habilidades</span>
          </Link>
          <Link to="/trajetoria" className="page-nav__link">
            <span>Próxima: Trajetória</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      </div>

      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
