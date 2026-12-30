import { Link } from "react-router";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Code2,
  Server,
  Database,
  Layout,
  Users,
  Wrench,
  Cpu,
} from "lucide-react";
import PageHeader from "../../components/PageHeader/PageHeader";
import { skillGroups } from "../../data/skills";
import "../../sections/Skills/Skills.css";
import "../PageSkeleton.css";

const iconMap = {
  code: Code2,
  server: Server,
  database: Database,
  layout: Layout,
  wrench: Wrench,
  cpu: Cpu,
  bot: Bot,
  users: Users,
};

export default function SkillsPage() {
  const reduce = useReducedMotion();

  return (
    <section className="page-view" aria-labelledby="skills-page-heading">
      <div className="container">
        <PageHeader
          headingId="skills-page-heading"
          title="Competências entre software, robótica e inovação."
          description="Linguagens, sistemas embarcados, prototipação, CAD e vivências de ensino, arbitragem e liderança que compõem minha base técnica."
        />

        <div className="skills__grid">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.icon] || Code2;
            return (
              <motion.article
                key={group.category}
                className="skill-card"
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : {
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1],
                        delay: index * 0.05,
                      }
                }
              >
                <div className="skill-card__top">
                  <div className="skill-card__icon">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <span className="skill-card__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h2 className="skill-card__title">{group.category}</h2>

                <ul className="skill-card__list">
                  {group.items.map((item) => (
                    <li key={item} className="skill-card__item">
                      <span className="skill-card__bullet" aria-hidden="true" />
                      <span className="skill-card__item-text">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        <motion.p
          className="skills__note"
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduce ? { duration: 0 } : { duration: 0.5, delay: 0.25 }}
        >
          <span className="skills__note-mark" aria-hidden="true">//</span>
          Sempre aprendendo — esta lista cresce junto com os projetos.
        </motion.p>

        <nav className="page-nav" aria-label="Navegação entre páginas">
          <Link to="/sobre" className="page-nav__link">
            <span>Anterior: Sobre</span>
          </Link>
          <Link to="/projetos" className="page-nav__link">
            <span>Próxima: Projetos</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </section>
  );
}
