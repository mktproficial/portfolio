import { useMemo, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Award, ChevronDown } from "lucide-react";
import PageHeader from "../../components/PageHeader/PageHeader";
import { JOURNEY_CATEGORIES, journeyItems } from "../../data/journey";
import "../../sections/Journey/Journey.css";
import "../PageSkeleton.css";

export default function JourneyPage() {
  const reduce = useReducedMotion();
  const items = useMemo(
    () => (Array.isArray(journeyItems) ? journeyItems : []),
    []
  );

  const [activeCategory, setActiveCategory] = useState("todos");
  const [expandedId, setExpandedId] = useState(() => items[0]?.id ?? null);

  const categoryCounts = useMemo(() => {
    const counts = { todos: items.length };
    items.forEach((item) => {
      if (item.category) {
        counts[item.category] = (counts[item.category] || 0) + 1;
      }
    });
    return counts;
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "todos") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const handleSelectCategory = (categoryId) => {
    if (categoryId === activeCategory) return;
    setActiveCategory(categoryId);

    const nextItems =
      categoryId === "todos"
        ? items
        : items.filter((item) => item.category === categoryId);

    setExpandedId((prev) => {
      if (prev && nextItems.some((item) => item.id === prev)) {
        return prev;
      }
      return nextItems[0]?.id ?? null;
    });
  };

  const handleToggleItem = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="page-view" aria-labelledby="journey-page-heading">
      <div className="container">
        <PageHeader
          headingId="journey-page-heading"
          title="Trajetória."
          description="Uma trajetória construída entre eletrônica, programação, robótica, ensino e desenvolvimento de soluções tecnológicas."
        />

        <div className="journey__controls">
          <div
            className="journey__filters"
            role="group"
            aria-label="Filtrar trajetória por categoria"
          >
            {JOURNEY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              const count = categoryCounts[category.id] || 0;

              return (
                <button
                  key={category.id}
                  type="button"
                  className={`journey__filter-btn${isActive ? " is-active" : ""}`}
                  aria-pressed={isActive}
                  onClick={() => handleSelectCategory(category.id)}
                >
                  <span>{category.label}</span>
                  <span className="journey__filter-count">{count}</span>
                </button>
              );
            })}
          </div>

          <p className="journey__count-note" aria-live="polite">
            {filteredItems.length}{" "}
            {filteredItems.length === 1 ? "experiência" : "experiências"}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="journey__timeline"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
            }
          >
            {filteredItems.map((item, index) => {
              const itemId = item.id || String(index);
              const isOpen = expandedId === itemId;
              const triggerId = `journey-trigger-${itemId}`;
              const panelId = `journey-panel-${itemId}`;
              const hasBullets =
                Array.isArray(item.bullets) && item.bullets.length > 0;
              const hasTags = Array.isArray(item.tags) && item.tags.length > 0;

              return (
                <motion.article
                  key={itemId}
                  className={`journey__item${isOpen ? " journey__item--open" : ""}`}
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : {
                          duration: 0.32,
                          ease: [0.22, 1, 0.36, 1],
                          delay: Math.min(index * 0.03, 0.15),
                        }
                  }
                >
                  <div className="journey__marker" aria-hidden="true">
                    <span className="journey__dot" />
                    <span className="journey__line" />
                  </div>

                  <div className="journey__content">
                    <div className={`journey__card${isOpen ? " is-open" : ""}`}>
                      <h2 className="journey__heading">
                        <button
                          type="button"
                          id={triggerId}
                          className="journey__trigger"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => handleToggleItem(itemId)}
                        >
                          <span className="journey__trigger-main">
                            <span className="journey__meta">
                              {item.period ? (
                                <span className="journey__period">
                                  {item.period}
                                </span>
                              ) : null}
                              {item.tag ? (
                                <span className="journey__tag">{item.tag}</span>
                              ) : null}
                              {item.highlight ? (
                                <span className="journey__highlight">
                                  <Award
                                    size={12}
                                    strokeWidth={2}
                                    aria-hidden="true"
                                  />
                                  <span>{item.highlight}</span>
                                </span>
                              ) : null}
                            </span>

                            <span className="journey__title">{item.title}</span>

                            {item.description ? (
                              <span
                                className={`journey__summary${
                                  isOpen ? " is-expanded" : ""
                                }`}
                              >
                                {item.description}
                              </span>
                            ) : null}
                          </span>

                          <span
                            className={`journey__chevron${
                              isOpen ? " is-open" : ""
                            }`}
                            aria-hidden="true"
                          >
                            <ChevronDown size={18} strokeWidth={1.9} />
                          </span>
                        </button>
                      </h2>

                      <AnimatePresence initial={false}>
                        {isOpen && (hasBullets || hasTags) ? (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={triggerId}
                            className="journey__panel"
                            initial={
                              reduce
                                ? { opacity: 1 }
                                : { height: 0, opacity: 0 }
                            }
                            animate={
                              reduce
                                ? { opacity: 1 }
                                : { height: "auto", opacity: 1 }
                            }
                            exit={
                              reduce
                                ? { opacity: 0 }
                                : { height: 0, opacity: 0 }
                            }
                            transition={
                              reduce
                                ? { duration: 0 }
                                : {
                                    height: {
                                      duration: 0.3,
                                      ease: [0.22, 1, 0.36, 1],
                                    },
                                    opacity: {
                                      duration: 0.22,
                                      ease: "easeOut",
                                    },
                                  }
                            }
                          >
                            <div className="journey__panel-inner">
                              {hasBullets ? (
                                <ul className="journey__bullets">
                                  {item.bullets.map((bullet) => (
                                    <li
                                      key={bullet}
                                      className="journey__bullet-item"
                                    >
                                      <span
                                        className="journey__bullet-dot"
                                        aria-hidden="true"
                                      />
                                      <span>{bullet}</span>
                                    </li>
                                  ))}
                                </ul>
                              ) : null}

                              {hasTags ? (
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
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>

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
