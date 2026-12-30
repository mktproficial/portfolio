import { motion, useReducedMotion } from "framer-motion";
import { Award } from "lucide-react";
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
          title="Trajetória."
          description="Uma trajetória construída entre eletrônica, programação, robótica, ensino e desenvolvimento de soluções tecnológicas."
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
                duration: 0.48,
                ease: [0.22, 1, 0.36, 1],
                delay: reduce ? 0 : Math.min(index * 0.04, 0.16),
              }}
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
                  <h3 className="journey__title">{item.title}</h3>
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
      </div>
    </section>
  );
}
