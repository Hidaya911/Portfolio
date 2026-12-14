import "../styles/skills.css";
import { motion } from "motion/react";
import { SectionHeading } from "../components/ui.jsx";
import { fadeUp, inViewProps, stagger, trackSpotlight } from "../components/motion.js";

const skillCategories = [
  {
    title: "Frontend Skills",
    iconClass: "bi bi-code-slash",
    accent: "cyan",
    items: ["Component-Based Development", "Responsive Design", "React Development", "API Integration", "Clean Code Practices"],
  },
  {
    title: "UI/UX Basics",
    iconClass: "bi bi-vector-pen",
    accent: "magenta",
    items: ["Wireframing", "Prototyping", "Color Theory", "Typography", "User-Centered Design"],
  },
  {
    title: "Problem Solving",
    iconClass: "bi bi-cpu",
    accent: "yellow",
    items: ["Analytical Thinking", "Debugging Skills", "Algorithmic Thinking", "Critical Thinking", "Creative Solutions"],
  },
  {
    title: "Backend Development",
    iconClass: "bi bi-server",
    accent: "magenta",
    items: ["RESTful APIs", "Database Modeling", "Server Architecture", "Authentication & Security", "Performance Optimization"],
  },
  {
    title: "Team Collaboration",
    iconClass: "bi bi-people",
    accent: "cyan",
    items: ["Teamwork", "Effective Communication", "Git & Version Control", "Agile Mindset", "Leadership"],
  },
];

const itemVariant = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading tag="CAPABILITIES" title="Skills & strengths" />

        <motion.div className="bento" variants={stagger(0.1)} {...inViewProps}>
          {skillCategories.map((category) => (
            <motion.article
              key={category.title}
              className={`skill-card card spotlight accent-${category.accent}`}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              onMouseMove={trackSpotlight}
            >
              <div className="skill-card-head">
                <motion.span
                  className="icon-box"
                  whileHover={{ rotate: -8, scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <i className={category.iconClass} />
                </motion.span>
                <h3>{category.title}</h3>
              </div>

              <motion.ul variants={stagger(0.06, 0.25)}>
                {category.items.map((item) => (
                  <motion.li key={item} variants={itemVariant}>
                    <i className="bi bi-check-circle-fill" aria-hidden="true" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
