import { motion, useReducedMotion } from "framer-motion";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import { journeyItems } from "../../data/journey";
import "./Journey.css";

export default function Journey() {
  const reduce = useReducedMotion();
  const items = Array.isArray(journeyItems) ? journeyItems : [];

  if (items.length === 0) return null;

  return (
    <section className="journey section" id="trajetoria" aria-labelledby="journey-heading">
      <div className="container">
        <SectionTitle
          headingId="journey-heading"
          eyebrow="Trajetória"
          title="O caminho até aqui."
          description="Robótica, formação técnica em eletroeletrônica, automação e desenvolvimento de sistemas que moldam minha atuação prática."
        />

        <div className="journey__timeline">
          {items.map((item, index) => (
            <motion.article
              key={item.id || index}
              className="journey__item"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
                delay: reduce ? 0 : index * 0.07,
              }}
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
                <h3 className="journey__title">{item.title}</h3>
                {item.description ? (
                  <p className="journey__description">{item.description}</p>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
