import "../styles/technologies.css";
import { motion } from "motion/react";
import { SectionHeading } from "../components/ui.jsx";
import { ease } from "../components/motion.js";

const techStack = [
  { name: "HTML5", iconClass: "bi bi-filetype-html", color: "var(--cyan)" },
  { name: "CSS3", iconClass: "bi bi-filetype-css", color: "var(--magenta)" },
  { name: "JavaScript", iconClass: "bi bi-filetype-js", color: "var(--yellow)" },
  { name: "TypeScript", iconClass: "bi bi-filetype-tsx", color: "var(--cyan)" },
  { name: "React", iconClass: "bi bi-browser-chrome", color: "var(--lightblue)" },
  { name: "Next.js", iconClass: "bi bi-layers-fill", color: "var(--gray-100)" },
  { name: "Bootstrap", iconClass: "bi bi-bootstrap-fill", color: "var(--purple)" },
  { name: "Node.js", iconClass: "bi bi-terminal-fill", color: "var(--green)" },
  { name: "Express.js", iconClass: "bi bi-cpu-fill", color: "var(--white)" },
  { name: "Django", iconClass: "bi bi-shield-shaded", color: "var(--green)" },
  { name: "FastAPI", iconClass: "bi bi-lightning-charge-fill", color: "var(--yellow)" },
  { name: "PostgreSQL", iconClass: "bi bi-database", color: "var(--cyan)" },
  { name: "Supabase", iconClass: "bi bi-lightning-fill", color: "var(--green)" },
  { name: "Tesseract OCR", iconClass: "bi bi-file-earmark-text", color: "var(--purple)" },
  { name: "Git", iconClass: "bi bi-git", color: "var(--yellow)" },
  { name: "GitHub", iconClass: "bi bi-github", color: "var(--white)" },
  { name: "Figma", iconClass: "bi bi-palette-fill", color: "var(--cyan)" },
];

const half = Math.ceil(techStack.length / 2);
const rows = [techStack.slice(0, half), techStack.slice(half)];

function TechChip({ tech, hidden }) {
  return (
    <div className="tech-chip" aria-hidden={hidden || undefined}>
      <span className="tech-icon" style={{ color: tech.color }}>
        <i className={tech.iconClass} />
      </span>
      <span className="tech-name">{tech.name}</span>
    </div>
  );
}

function Technologies() {
  return (
    <section id="technologies" className="section">
      <div className="container">
        <SectionHeading tag="TECH STACK" title="Technologies & Tools" />
      </div>

      <motion.div
        className="marquee-wrap"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease }}
      >
        {rows.map((row, r) => (
          <div key={r} className={`marquee ${r % 2 ? "reverse" : ""}`}>
            <div className="marquee-track">
              {row.map((tech) => (
                <TechChip key={tech.name} tech={tech} />
              ))}
              {/* Duplicate set makes the loop seamless; hidden from screen readers. */}
              {row.map((tech) => (
                <TechChip key={`${tech.name}-dup`} tech={tech} hidden />
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

export default Technologies;
