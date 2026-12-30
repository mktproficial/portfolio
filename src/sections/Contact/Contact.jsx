import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Copy, Check, ArrowUpRight } from "lucide-react";
import {
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "../../components/Icons/BrandIcons";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import { profile } from "../../data/profile";
import { isNonEmptyString } from "../../utils/scrollToSection";
import "./Contact.css";

export default function Contact() {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const email = isNonEmptyString(profile.email) ? profile.email.trim() : "";
  const whatsapp = isNonEmptyString(profile.whatsapp) ? profile.whatsapp.trim() : "";
  const instagram = isNonEmptyString(profile.instagram) ? profile.instagram.trim() : "";
  const linkedin = isNonEmptyString(profile.linkedin) ? profile.linkedin.trim() : "";

  const handleCopyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch {
        // ignore clipboard failure
      }
      document.body.removeChild(textarea);
    }
  };

  const contacts = [
    email
      ? {
          key: "email",
          label: "E-mail",
          value: email,
          href: `mailto:${email}`,
          ariaLabel: `Enviar e-mail para ${email}`,
          icon: Mail,
          external: false,
          disabled: false,
        }
      : null,
    whatsapp
      ? {
          key: "whatsapp",
          label: "WhatsApp",
          value: "+55 (98) 9902-1052",
          href: whatsapp,
          ariaLabel: "Conversar pelo WhatsApp",
          icon: WhatsAppIcon,
          external: true,
          disabled: false,
        }
      : null,
    instagram
      ? {
          key: "instagram",
          label: "Instagram",
          value: instagram.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
          href: instagram,
          ariaLabel: "Abrir perfil no Instagram",
          icon: InstagramIcon,
          external: true,
          disabled: false,
        }
      : null,
    linkedin
      ? {
          key: "linkedin",
          label: "LinkedIn",
          value: linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
          href: linkedin,
          ariaLabel: "Abrir perfil no LinkedIn",
          icon: LinkedInIcon,
          external: true,
          disabled: false,
        }
      : {
          key: "linkedin",
          label: "LinkedIn",
          value: "LinkedIn em breve",
          href: "",
          ariaLabel: "LinkedIn em breve",
          icon: LinkedInIcon,
          external: false,
          disabled: true,
        },
  ].filter(Boolean);

  return (
    <section className="contact section" id="contato" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__intro">
            <SectionTitle
              headingId="contact-heading"
              eyebrow="Contato"
              title="Vamos construir algo juntos?"
              description="Aberto a oportunidades, projetos, desafios de inovação e conversas sobre desenvolvimento de software, robótica e automação."
            />

            <motion.div
              className="contact__availability"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={reduce ? { duration: 0 } : { duration: 0.55, delay: 0.1 }}
            >
              <span className="contact__availability-dot" aria-hidden="true" />
              <span className="contact__availability-text">{profile.availability}</span>
            </motion.div>
          </div>

          {contacts.length > 0 && (
            <motion.div
              className="contact__panel"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }
              }
            >
              <div className="contact__list">
                {contacts.map((item) => {
                  const Icon = item.icon;

                  if (item.disabled) {
                    return (
                      <div
                        key={item.key}
                        className="contact-item contact-item--disabled"
                        aria-disabled="true"
                      >
                        <div className="contact-item__icon">
                          <Icon size={22} strokeWidth={1.6} />
                        </div>
                        <div className="contact-item__body">
                          <span className="contact-item__label">{item.label}</span>
                          <span className="contact-item__value">{item.value}</span>
                        </div>
                        <span className="contact-item__badge">Em breve</span>
                      </div>
                    );
                  }

                  const isExternal = item.external;
                  return (
                    <a
                      key={item.key}
                      className="contact-item"
                      href={item.href}
                      aria-label={item.ariaLabel}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                    >
                      <div className="contact-item__icon">
                        <Icon size={22} strokeWidth={1.6} />
                      </div>
                      <div className="contact-item__body">
                        <span className="contact-item__label">{item.label}</span>
                        <span className="contact-item__value">{item.value}</span>
                      </div>
                      <span className="contact-item__arrow" aria-hidden="true">
                        <ArrowUpRight size={18} />
                      </span>
                    </a>
                  );
                })}
              </div>

              {email && (
                <div className="contact__actions">
                  <button
                    type="button"
                    className={`contact__copy-btn ${copied ? "is-copied" : ""}`}
                    onClick={handleCopyEmail}
                  >
                    {copied ? (
                      <Check size={18} strokeWidth={1.8} aria-hidden="true" />
                    ) : (
                      <Copy size={18} strokeWidth={1.8} aria-hidden="true" />
                    )}
                    <span>{copied ? "E-mail copiado!" : "Copiar e-mail"}</span>
                  </button>
                  <span className="sr-only" role="status" aria-live="polite">
                    {copied ? `E-mail ${email} copiado para a área de transferência.` : ""}
                  </span>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
