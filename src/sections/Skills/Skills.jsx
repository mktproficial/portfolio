import { motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  Code2,
  Server,
  Database,
  Layout,
  Users,
  Wrench,
  Cpu,
} from "lucide-react";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import { skillGroups } from "../../data/skills";
import "./Skills.css";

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

export default function Skills() {
  const reduce = useReducedMotion();

  return (
    <section className="skills section" id="habilidades" aria-labelledby="skills-heading">
      <div className="container">
        <SectionTitle
          headingId="skills-heading"
          eyebrow="Habilidades"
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
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                  delay: reduce ? 0 : index * 0.06,
                }}
              >
                <div className="skill-card__top">
                  <div className="skill-card__icon">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <span className="skill-card__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="skill-card__title">{group.category}</h3>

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
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="skills__note-mark" aria-hidden="true">//</span>
          Sempre aprendendo — esta lista cresce junto com os projetos.
        </motion.p>
      </div>
    </section>
  );
}
