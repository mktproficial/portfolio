import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { MotionConfig } from "framer-motion";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/Home/HomePage";
import AboutPage from "./pages/About/AboutPage";
import SkillsPage from "./pages/Skills/SkillsPage";
import ProjectsPage from "./pages/Projects/ProjectsPage";
import JourneyPage from "./pages/Journey/JourneyPage";
import ContactPage from "./pages/Contact/ContactPage";
import { profile } from "./data/profile";
import { syncDocumentMeta } from "./utils/documentMeta";

export default function App() {
  useEffect(() => {
    syncDocumentMeta(profile);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="sobre" element={<AboutPage />} />
            <Route path="habilidades" element={<SkillsPage />} />
            <Route path="projetos" element={<ProjectsPage />} />
            <Route path="trajetoria" element={<JourneyPage />} />
            <Route path="contato" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
