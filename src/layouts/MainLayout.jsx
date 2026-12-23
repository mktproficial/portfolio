import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import FloatingNav from "../components/FloatingNav/FloatingNav";
import "./MainLayout.css";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

export default function MainLayout() {
  return (
    <div className="main-layout">
      <ScrollToTop />
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo principal
      </a>
      <Header />
      <main id="conteudo-principal" className="main-layout__content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <FloatingNav />
    </div>
  );
}
