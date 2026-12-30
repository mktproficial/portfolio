import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import ProjectDetailsModal from "../../components/ProjectCard/ProjectDetailsModal";
import { projects } from "../../data/projects";
import { profile } from "../../data/profile";
import { isNonEmptyString } from "../../utils/scrollToSection";
import "./Projects.css";

export default function Projects() {
  const reduce = useReducedMotion();
  const hasGithub = isNonEmptyString(profile.github);
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="projects section" id="projetos" aria-labelledby="projects-heading">
      <div className="container">
        <div className="projects__header">
          <SectionTitle
            headingId="projects-heading"
            eyebrow="Projetos"
            title="Ideias que viraram código."
            description="Projetos que conectam desenvolvimento de software, acessibilidade, educação e análise técnica na solução de problemas reais."
          />

          {hasGithub && (
            <motion.a
              className="projects__all-link"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.1 }}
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
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      duration: 0.6,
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
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={reduce ? { duration: 0 } : { duration: 0.6, delay: 0.2 }}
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
      </div>

      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
