import { Link } from "react-router";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  User,
  Cpu,
  FolderKanban,
  Compass,
  Mail,
} from "lucide-react";
import {
  MKHexMesh,
  MKHexSymbol,
} from "../../components/Brand/BrandMark";
import { LinkedInIcon, WhatsAppIcon } from "../../components/Icons/BrandIcons";
import { profile } from "../../data/profile";
import { skillGroups } from "../../data/skills";
import { projects } from "../../data/projects";
import { journeyItems } from "../../data/journey";
import { isNonEmptyString } from "../../utils/scrollToSection";
import "./HomePage.css";

const OVERVIEW_BLOCKS = [
  {
    index: "01",
    eyebrow: "Sobre",
    title: "Curiosidade técnica e atuação prática",
    summary:
      "Estudante de Sistemas de Informação e Técnico em Eletroeletrônica, unindo software, robótica, automação, IoT, ensino e inovação.",
    highlights: [
      "Sistemas de Informação",
      "Eletroeletrônica",
      "Robótica & IoT",
      "Liderança & Ensino",
    ],
    to: "/sobre",
    icon: User,
  },
  {
    index: "02",
    eyebrow: "Habilidades",
    title: "Software, embarcado, prototipação e ensino",
    summary: `${skillGroups.length} frentes que reúnem linguagens, web e APIs, microcontroladores, robótica educacional, prototipação, CAD e liderança.`,
    highlights: [
      "HTML/CSS/JS · Python · C++",
      "Arduino · ESP32 · LEGO",
      "React · Java · Spring",
      "Figma & CAD",
    ],
    to: "/habilidades",
    icon: Cpu,
  },
  {
    index: "03",
    eyebrow: "Projetos",
    title: "Ideias que viraram código",
    summary: `${projects.length} projetos em destaque entre plataformas web, dashboards, acessibilidade em Libras, jogos educativos e benchmark de algoritmos.`,
    highlights: projects.map((project) => project.title),
    to: "/projetos",
    icon: FolderKanban,
    useBrandHex: true,
  },
  {
    index: "04",
    eyebrow: "Trajetória",
    title: "Da eletrônica à inovação aplicada",
    summary: `${journeyItems.length} marcos entre hackathons no Porto do Itaqui, plataforma em Libras, robótica, arbitragem nacional, ensino e extensão.`,
    highlights: [
      "Hackathons Itaqui",
      "Plataforma em Libras",
      "Arbitragem LNR & FIRA",
      "Ensino de Robótica",
    ],
    to: "/trajetoria",
    icon: Compass,
  },
];

export default function HomePage() {
  const reduce = useReducedMotion();
  const hasWhatsapp = isNonEmptyString(profile.whatsapp);
  const hasLinkedin = isNonEmptyString(profile.linkedin);

  const fadeUp = (delay = 0) => ({
    initial: reduce ? { opacity: 1 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: reduce
      ? { duration: 0 }
      : { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
  });

  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-heading">
        <div className="home-hero__mesh-wrap" aria-hidden="true">
          <MKHexMesh className="home-hero__mesh" />
        </div>
        <div className="home-hero__glow home-hero__glow--a" aria-hidden="true" />
        <div className="home-hero__glow home-hero__glow--b" aria-hidden="true" />

        <div className="container home-hero__inner">
          <motion.p className="home-hero__eyebrow" {...fadeUp(0)}>
            <span className="home-hero__eyebrow-line" aria-hidden="true" />
            <span>{profile.role}</span>
          </motion.p>

          <motion.h1 id="home-heading" className="home-hero__title" {...fadeUp(0.06)}>
            {profile.name}
            <span className="home-hero__dot">.</span>
          </motion.h1>

          <motion.p className="home-hero__lead" {...fadeUp(0.12)}>
            {profile.headline}
          </motion.p>

          {isNonEmptyString(profile.heroIntro) && (
            <motion.p className="home-hero__summary" {...fadeUp(0.15)}>
              {profile.heroIntro}
            </motion.p>
          )}

          {Array.isArray(profile.heroTags) && profile.heroTags.length > 0 && (
            <motion.ul
              className="home-hero__tags"
              aria-label="Áreas de atuação"
              {...fadeUp(0.18)}
            >
              {profile.heroTags.map((tag) => (
                <li key={tag} className="home-hero__tag">
                  {tag}
                </li>
              ))}
            </motion.ul>
          )}

          <motion.div className="home-hero__actions" {...fadeUp(0.22)}>
            <Link to="/projetos" className="btn btn-primary">
              <span>Ver projetos</span>
              <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
            </Link>
            <Link to="/contato" className="btn btn-outline">
              <span>Entrar em contato</span>
            </Link>
          </motion.div>

          <motion.div className="home-hero__meta" {...fadeUp(0.24)}>
            <span className="home-hero__status">
              <span className="home-hero__status-dot" aria-hidden="true" />
              <span>{profile.availability}</span>
            </span>
            <span className="home-hero__sep" aria-hidden="true" />
            <span className="home-hero__location">{profile.location}</span>
          </motion.div>
        </div>
      </section>

      <section className="home-overview section" aria-labelledby="overview-heading">
        <div className="container">
          <div className="home-overview__head">
            <p className="section-label">
              <span>Resumo executivo</span>
            </p>
            <h2 id="overview-heading" className="home-overview__title">
              Explore cada área do portfólio.
            </h2>
            <p className="home-overview__subtitle">
              Visão direta das páginas dedicadas — acesse os detalhes por cada cartão ou pelo poliedro na barra inferior.
            </p>
          </div>

          <div className="home-overview__grid">
            {OVERVIEW_BLOCKS.map((block, idx) => {
              const Icon = block.icon;
              return (
                <motion.article
                  key={block.to}
                  className="overview-card"
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: idx * 0.05 }
                  }
                >
                  <div className="overview-card__top">
                    <div className="overview-card__icon" aria-hidden="true">
                      {block.useBrandHex ? (
                        <MKHexSymbol size={22} strokeWidth={6.5} uniform />
                      ) : (
                        <Icon size={20} strokeWidth={1.7} />
                      )}
                    </div>
                    <span className="overview-card__index">{block.index}</span>
                  </div>

                  <p className="overview-card__eyebrow">{block.eyebrow}</p>
                  <h3 className="overview-card__title">{block.title}</h3>
                  <p className="overview-card__summary">{block.summary}</p>

                  <ul className="overview-card__tags" aria-label={`Destaques de ${block.eyebrow}`}>
                    {block.highlights.map((tag) => (
                      <li key={tag} className="overview-card__tag">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <Link to={block.to} className="overview-card__cta">
                    <span>Veja mais</span>
                    <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                </motion.article>
              );
            })}

            <motion.article
              className="overview-card overview-card--wide"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={reduce ? { duration: 0 } : { duration: 0.45, delay: 0.16 }}
            >
              <div className="overview-card__wide-main">
                <div className="overview-card__top">
                  <div className="overview-card__icon" aria-hidden="true">
                    <Mail size={20} strokeWidth={1.7} />
                  </div>
                  <span className="overview-card__index">05</span>
                </div>
                <p className="overview-card__eyebrow">Contato</p>
                <h3 className="overview-card__title">Vamos construir algo juntos?</h3>
                <p className="overview-card__summary">
                  Canais diretos abertos para oportunidades, projetos, desafios de inovação e conversas sobre software, robótica e automação.
                </p>
              </div>

              <div className="overview-card__wide-side">
                <div className="overview-card__quick-links">
                  {hasLinkedin && (
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="overview-card__chip"
                      aria-label="Abrir perfil no LinkedIn"
                    >
                      <LinkedInIcon size={15} strokeWidth={1.8} />
                      <span>LinkedIn</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                  {hasWhatsapp && (
                    <a
                      href={profile.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="overview-card__chip"
                      aria-label="Conversar pelo WhatsApp"
                    >
                      <WhatsAppIcon size={15} strokeWidth={1.8} />
                      <span>WhatsApp</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>

                <Link to="/contato" className="overview-card__cta">
                  <span>Veja mais</span>
                  <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          </div>
        </div>
      </section>
    </div>
  );
}
