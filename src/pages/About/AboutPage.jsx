import { Link } from "react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bot, Cpu, Users, Sparkles } from "lucide-react";
import { MKHexSymbol } from "../../components/Brand/BrandMark";
import PageHeader from "../../components/PageHeader/PageHeader";
import { profile } from "../../data/profile";
import "../../sections/About/About.css";
import "../PageSkeleton.css";

const highlights = [
  {
    icon: Cpu,
    title: "Formação & Base Técnica",
    text: "Sistemas de Informação e Técnico em Eletroeletrônica — integrando software, automação, IoT e sistemas embarcados.",
  },
  {
    icon: Bot,
    title: "Além do Código",
    text: "Vivência em equipes de robótica, competições, ensino, arbitragem e desafios de inovação.",
  },
  {
    icon: Users,
    title: "Liderança & Colaboração",
    text: "Postura ativa em projetos coletivos: ideias, organização, decisões técnicas, comunicação e acompanhamento.",
  },
  {
    icon: Sparkles,
    title: "Propósito Prático",
    text: "Investigar problemas, testar abordagens e transformar tecnologia em soluções para necessidades reais.",
  },
];

export default function AboutPage() {
  const reduce = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduce ? { opacity: 1 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: reduce
      ? { duration: 0 }
      : { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
  });

  return (
    <section className="page-view about" aria-labelledby="about-page-heading">
      <div className="container">
        <PageHeader
          headingId="about-page-heading"
          title="Curiosidade técnica aplicada a problemas reais."
          description="Estudante de Sistemas de Informação e Técnico em Eletroeletrônica, conectando programação, hardware, ensino e inovação."
        />

        <div className="about__grid">
          <motion.div className="about__text" {...reveal(0.06)}>
            <div className="about__paragraphs">
              {profile.about.map((paragraph, index) => (
                <p
                  key={index}
                  className={`about__paragraph${index === 0 ? " about__paragraph--lead" : ""}`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="about__signature">
              <div className="about__avatar" aria-hidden="true">
                <MKHexSymbol size={24} strokeWidth={6.5} uniform />
              </div>
              <span className="about__signature-line" aria-hidden="true" />
              <span className="about__signature-name">{profile.shortName}</span>
            </div>
          </motion.div>

          <motion.div className="about__panel" {...reveal(0.14)}>
            <div className="about__panel-inner">
              <div className="about__panel-header">
                <span className="about__panel-tag">em resumo</span>
                <span className="about__panel-index" aria-hidden="true">/01</span>
              </div>

              <ul className="about__highlights">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="about__highlight">
                      <div className="about__highlight-icon">
                        <Icon size={20} strokeWidth={1.6} />
                      </div>
                      <div className="about__highlight-body">
                        <h2 className="about__highlight-title">{item.title}</h2>
                        <p className="about__highlight-text">{item.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="about__panel-footer">
                <p className="about__panel-quote">
                  <span className="about__panel-quote-mark" aria-hidden="true">
                    &ldquo;
                  </span>
                  {profile.aboutQuote}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <nav className="page-nav" aria-label="Navegação entre páginas">
          <Link to="/" className="page-nav__link">
            <span>Resumo inicial</span>
          </Link>
          <Link to="/habilidades" className="page-nav__link">
            <span>Próxima: Habilidades</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </section>
  );
}
