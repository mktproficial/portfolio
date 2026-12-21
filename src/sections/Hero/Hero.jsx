import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { GitHubIcon } from "../../components/Icons/BrandIcons";
import { profile } from "../../data/profile";
import { isNonEmptyString, scrollToSection } from "../../utils/scrollToSection";
import "./Hero.css";

export default function Hero() {
  const reduce = useReducedMotion();
  const hasGithub = isNonEmptyString(profile.github);

  const fadeUp = (delay = 0) => ({
    initial: reduce ? { opacity: 1 } : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: reduce
      ? { duration: 0 }
      : { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  });

  const handleScrollToSection = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <section className="hero" id="inicio">
      <div className="hero__glow hero__glow--a" aria-hidden="true" />
      <div className="hero__glow hero__glow--b" aria-hidden="true" />

      <div className="hero__inner container">
        <div className="hero__content">
          <motion.p className="hero__eyebrow" {...fadeUp(0)}>
            <span className="hero__eyebrow-line" aria-hidden="true" />
            <span className="hero__eyebrow-text">{profile.role}</span>
          </motion.p>

          <motion.p className="hero__greeting" {...fadeUp(0.1)}>
            Olá, eu sou
          </motion.p>

          <motion.h1 className="hero__name" {...fadeUp(0.18)}>
            {profile.name}
            <span className="hero__name-dot">.</span>
          </motion.h1>

          <motion.p className="hero__headline" {...fadeUp(0.28)}>
            {profile.headline}
          </motion.p>

          <motion.p className="hero__intro" {...fadeUp(0.36)}>
            {profile.heroIntro}
          </motion.p>

          <motion.div className="hero__actions" {...fadeUp(0.46)}>
            <a
              className="btn btn-primary"
              href="#projetos"
              onClick={(e) => handleScrollToSection(e, "#projetos")}
            >
              <span>Ver projetos</span>
              <ArrowDown size={18} strokeWidth={1.8} aria-hidden="true" />
            </a>
            {hasGithub && (
              <a
                className="btn btn-outline"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon size={18} strokeWidth={1.8} />
                <span>GitHub</span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.8}
                  className="hero__btn-external"
                  aria-hidden="true"
                />
              </a>
            )}
          </motion.div>

          <motion.div className="hero__meta" {...fadeUp(0.58)}>
            <div className="hero__status">
              <span className="hero__status-dot" aria-hidden="true">
                <span className="hero__status-ping" />
              </span>
              <span className="hero__status-text">{profile.availability}</span>
            </div>
            <span className="hero__meta-sep" aria-hidden="true" />
            <p className="hero__location">{profile.location}</p>
          </motion.div>
        </div>

        <motion.div
          className="hero__visual"
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          aria-hidden="true"
        >
          <div className="hero-panel">
            <div className="hero-panel__top">
              <div className="hero-panel__dots">
                <span />
                <span />
                <span />
              </div>
              <span className="hero-panel__title">portfolio.config</span>
              <span className="hero-panel__badge">ativo</span>
            </div>
            <div className="hero-panel__body">
              <div className="code-line">
                <span className="code-ln">01</span>
                <span className="code-kw">const</span>
                <span className="code-var"> desenvolvedor</span>
                <span className="code-op"> = </span>
                <span className="code-br">{"{"}</span>
              </div>
              <div className="code-line">
                <span className="code-ln">02</span>
                <span className="code-indent" />
                <span className="code-prop">foco</span>
                <span className="code-op">: </span>
                <span className="code-str">"sistemas &amp; robótica"</span>
                <span className="code-op">,</span>
              </div>
              <div className="code-line">
                <span className="code-ln">03</span>
                <span className="code-indent" />
                <span className="code-prop">stack</span>
                <span className="code-op">: [</span>
                <span className="code-str">"Java"</span>
                <span className="code-op">, </span>
                <span className="code-str">"React"</span>
                <span className="code-op">, </span>
                <span className="code-str">"Robótica"</span>
                <span className="code-op">],</span>
              </div>
              <div className="code-line">
                <span className="code-ln">04</span>
                <span className="code-indent" />
                <span className="code-prop">mentalidade</span>
                <span className="code-op">: </span>
                <span className="code-str">"lógica e solução prática"</span>
                <span className="code-op">,</span>
              </div>
              <div className="code-line">
                <span className="code-ln">05</span>
                <span className="code-indent" />
                <span className="code-prop">disponivel</span>
                <span className="code-op">: </span>
                <span className="code-bool">true</span>
              </div>
              <div className="code-line">
                <span className="code-ln">06</span>
                <span className="code-br">{"}"}</span>
                <span className="code-op">;</span>
              </div>
              <div className="code-line code-line--spacer">
                <span className="code-ln">07</span>
              </div>
              <div className="code-line">
                <span className="code-ln">08</span>
                <span className="code-kw">export default</span>
                <span className="code-var"> desenvolvedor</span>
                <span className="code-op">;</span>
                <span className="code-cursor" />
              </div>
            </div>
            <div className="hero-panel__footer">
              <div className="hero-panel__footer-left">
                <span className="hero-panel__footer-dot" />
                <span>pronto para compilar</span>
              </div>
              <span className="hero-panel__footer-right">UTF-8</span>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        className="hero__scroll"
        href="#sobre"
        onClick={(e) => handleScrollToSection(e, "#sobre")}
        aria-label="Rolar para a seção Sobre"
      >
        <span className="hero__scroll-label">Scroll</span>
        <span className="hero__scroll-line" aria-hidden="true">
          <span className="hero__scroll-drop" />
        </span>
      </a>
    </section>
  );
}
