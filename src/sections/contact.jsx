import "../styles/contact.css";
import { motion } from "motion/react";
import { SectionHeading } from "../components/ui.jsx";
import { fadeUp, inViewProps, stagger, trackSpotlight } from "../components/motion.js";

const contactLinks = [
  { label: "GITHUB", url: "https://github.com/Hidaya911", iconClass: "bi bi-github", accent: "blue" },
  { label: "EMAIL", url: "mailto:hidaya.abo.oyoune.assud@gmail.com", iconClass: "bi bi-envelope-fill", accent: "purple" },
  {
    label: "LINKEDIN",
    url: "https://www.linkedin.com/in/hidaya-abou-al-oyoun-assud/",
    iconClass: "bi bi-linkedin",
    accent: "yellow",
  },
];

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-glow" aria-hidden="true" />
      <div className="container">
        <SectionHeading tag="Let's Connect" title="Get in touch" />

        <motion.div className="contact-grid" variants={stagger(0.1)} {...inViewProps}>
          {contactLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.url}
              className={`contact-card card spotlight accent-${link.accent}`}
              target="_blank"
              rel="noreferrer"
              variants={fadeUp}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              onMouseMove={trackSpotlight}
            >
              <span className={`check-box box-${link.accent}`}>
                <i className={link.iconClass} aria-hidden="true" />
              </span>
              <span className="contact-label">{link.label}</span>
              <i className="bi bi-arrow-up-right contact-arrow" aria-hidden="true" />
            </motion.a>
          ))}
        </motion.div>

        <motion.div className="availability" variants={fadeUp} {...inViewProps}>
          <span className="pulse-dot" />
          <p>Available for new opportunities</p>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
