import { motion, useReducedMotion } from "framer-motion";
import "./SectionTitle.css";

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  headingId,
}) {
  const reduce = useReducedMotion();
  const Tag = as;

  return (
    <motion.div
      className={`section-title section-title--${align}`}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && (
        <p className="section-label">
          <span>{eyebrow}</span>
        </p>
      )}
      <Tag id={headingId} className="section-title__heading">
        {title}
      </Tag>
      {description && <p className="section-title__description">{description}</p>}
    </motion.div>
  );
}
