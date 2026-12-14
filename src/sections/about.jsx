import "../styles/about.css";
import { motion } from "motion/react";
import { CountUp, SectionHeading } from "../components/ui.jsx";
import { fadeUp, inViewProps, stagger, trackSpotlight } from "../components/motion.js";

const stats = [
  { value: 10, label: "Projects built" },
  { value: 15, label: "Technologies" },
];

function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div>
          <SectionHeading tag="ABOUT ME" title="Background" />

          <motion.div className="about-text" variants={stagger(0.12)} {...inViewProps}>
            <motion.p variants={fadeUp}>
              I'm a Full Stack Developer passionate about building scalable web applications, combining modern frontend experiences with reliable backend architectures. 
              With 2+ years of experience in robotics training and curriculum development, I also enjoy introducing learners to technology through hands-on, creative experiences.
            </motion.p>
            <motion.p variants={fadeUp}>
              I build web solutions that bridge high-fidelity frontend design with stable backend architecture caring
              equally about how an interface responds to a click and how beautifully a server queries its database
              logic.
            </motion.p>
            <motion.p variants={fadeUp}>
             I'm continuously exploring new technologies, expanding my knowledge in Artificial Intelligence, and discovering how AI can enhance software development and create smarter digital solutions.
              I believe in continuous learning, practical problem-solving, and turning ideas into meaningful technology.
            </motion.p>
          </motion.div>
        </div>

        <motion.div className="about-stats" variants={stagger(0.15, 0.2)} {...inViewProps}>
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              className="stat-card card spotlight"
              variants={fadeUp}
              whileHover={{ y: -6 }}
              onMouseMove={trackSpotlight}
            >
              <div className="stat-number">
                <CountUp to={stat.value} />
                <span className="stat-plus">+</span>
              </div>
              <p className="stat-label">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default About;
