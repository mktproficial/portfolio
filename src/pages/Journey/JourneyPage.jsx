import { Link } from "react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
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
          title="O caminho até aqui."
          description="Robótica, formação técnica em eletroeletrônica, automação e desenvolvimento de sistemas que moldam minha atuação prática."
        />

        <div className="journey__timeline">
          {items.map((item, index) => (
            <motion.article
              key={item.id || index}
              className="journey__item"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                      delay: index * 0.07,
                    }
              }
            >
              <div className="journey__marker" aria-hidden="true">
                <span className="journey__dot" />
                <span className="journey__line" />
              </div>

              <div className="journey__content">
                <div className="journey__meta">
                  {item.period ? (
                    <span className="journey__period">{item.period}</span>
                  ) : null}
                  {item.tag ? <span className="journey__tag">{item.tag}</span> : null}
                </div>
                <h2 className="journey__title">{item.title}</h2>
                {item.description ? (
                  <p className="journey__description">{item.description}</p>
                ) : null}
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
