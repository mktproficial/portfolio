import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import "./PageHeader.css";

export default function PageHeader({ title, description, headingId }) {
  const reduce = useReducedMotion();

  return (
    <motion.header
      className="page-header"
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduce ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="page-header__top">
        <Link to="/" className="page-header__back">
          <ArrowLeft size={15} strokeWidth={1.8} aria-hidden="true" />
          <span>Voltar ao início</span>
        </Link>
      </div>

      <div className="page-header__body">
        <h1 id={headingId} className="page-header__title">
          {title}
        </h1>

        {description && <p className="page-header__description">{description}</p>}
      </div>
    </motion.header>
  );
}
