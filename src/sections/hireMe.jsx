import "../styles/hireMe.css";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { SectionHeading } from "../components/ui.jsx";
import { fadeLeft, inViewProps, stagger } from "../components/motion.js";

const hiringPoints = [
  {
    title: "Strong learning mindset",
    description:
      "I treat every challenge as a growth opportunity. I actively seek feedback and turn criticism into better, cleaner code.",
    accent: "blue",
  },
  {
    title: "Real project experience",
    description:
      "My projects aren't just tutorials they reflect real architectural decisions, debugging challenges, and shipping to production.",
    accent: "purple",
  },
  {
    title: "Clean, maintainable code",
    description:
      "I write code for humans first clear naming, consistent component patterns, and separation of concerns are non-negotiable for me.",
    accent: "yellow",
  },
  {
    title: "Clear communicator",
    description:
      "I ask the right questions, document my work, and ensure nobody is left guessing about what I'm building or why.",
    accent: "blue",
  },
  {
    title: "Reliable and consistent",
    description:
      "I follow through on commitments, flag blockers early, and show up prepared. Reliability is the foundation of good teamwork.",
    accent: "purple",
  },
];

function HireMe() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 80%", "end 60%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="hire-me" className="section">
      <div className="container hire-grid">
        <div className="hire-heading">
          <SectionHeading tag="Value Proposition" title="Why companies should hire me" />
        </div>

        <div className="timeline" ref={listRef}>
          <div className="timeline-rail" aria-hidden="true">
            <motion.div className="timeline-fill" style={{ scaleY: lineScale }} />
          </div>

          <motion.ol variants={stagger(0.12)} {...inViewProps}>
            {hiringPoints.map((point) => (
              <motion.li key={point.title} className="timeline-item" variants={fadeLeft}>
                <span className={`check-box box-${point.accent}`}>
                  <i className="bi bi-check-lg" aria-hidden="true" />
                </span>
                <div className="timeline-content">
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}

export default HireMe;
