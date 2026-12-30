import { Link } from "react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Award } from "lucide-react";
import PageHeader from "../../components/PageHeader/PageHeader";
import { journeyItems } from "../../data/journey";
import "../../sections/Journey/Journey.css";
import "../PageSkeleton.css";

export default function JourneyPage() {
  const reduce = useReducedMotion();
  const items = Array.isArray(journeyItems) ? journeyItems : [];

  return (
    <section className="page-view" aria-labelledby="journey-page-heading">
      <div className="container">
        <PageHeader
          headingId="journey-page-heading"
          title="Trajetória."
          description="Uma trajetória construída entre eletrônica, programação, robótica, ensino e desenvolvimento de soluções tecnológicas."
        />

        <div className="journey__timeline">
          {items.map((item, index) => (
            <motion.article
              key={item.id || index}
              className="journey__item"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      duration: 0.48,
                      ease: [0.22, 1, 0.36, 1],
                      delay: Math.min(index * 0.04, 0.16),
                    }
              }
            >
              <div className="journey__marker" aria-hidden="true">
                <span className="journey__dot" />
                <span className="journey__line" />
              </div>

              <div className="journey__content">
                <div className="journey__card">
                  <div className="journey__meta">
                    {item.period ? (
                      <span className="journey__period">{item.period}</span>
                    ) : null}
                    {item.tag ? <span className="journey__tag">{item.tag}</span> : null}
                    {item.highlight ? (
                      <span className="journey__highlight">
                        <Award size={12} strokeWidth={2} aria-hidden="true" />
                        <span>{item.highlight}</span>
                      </span>
                    ) : null}
                  </div>

                  <h2 className="journey__title">{item.title}</h2>

                  {item.description ? (
                    <p className="journey__description">{item.description}</p>
                  ) : null}

                  {Array.isArray(item.bullets) && item.bullets.length > 0 ? (
                    <ul className="journey__bullets">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="journey__bullet-item">
                          <span className="journey__bullet-dot" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {Array.isArray(item.tags) && item.tags.length > 0 ? (
                    <ul
                      className="journey__tags"
                      aria-label={`Tecnologias e temas de ${item.title}`}
                    >
                      {item.tags.map((chip) => (
                        <li key={chip} className="journey__chip">
                          {chip}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <nav className="page-nav" aria-label="Navegação entre páginas">
          <Link to="/projetos" className="page-nav__link">
            <span>Anterior: Projetos</span>
          </Link>
          <Link to="/contato" className="page-nav__link">
            <span>Próxima: Contato</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </section>
  );
}
