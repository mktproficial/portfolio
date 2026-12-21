import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Header from "./components/Header/Header";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import Journey from "./sections/Journey/Journey";
import Contact from "./sections/Contact/Contact";
import Footer from "./components/Footer/Footer";
import { profile } from "./data/profile";
import { syncDocumentMeta } from "./utils/documentMeta";

export default function App() {
  useEffect(() => {
    syncDocumentMeta(profile);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo principal
      </a>
      <Header />
      <main id="conteudo-principal" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
