import "../styles/hero.css";
import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ease, fadeUp, stagger } from "../components/motion.js";
import { useMediaQuery } from "../components/useMediaQuery.js";

const terminalLines = [
  <>
    <span style={{ color: "#c678dd" }}>const</span> <span style={{ color: "#61afef" }}>HidayaProfile</span>{" "}
    <span className="t-white">=</span> <span style={{ color: "#e5c07b" }}>()</span>{" "}
    <span className="t-white">=&gt;</span> <span className="t-white">&#123;</span>
  </>,
  <span className="t-comment">// Full-Stack & Architecture</span>,
  <>
    <span style={{ color: "#e06c75" }}>role</span>: <span style={{ color: "#98c379" }}>'Full Stack Developer'</span>,
  </>,
  <>
    <span style={{ color: "#e06c75" }}>stack</span>: <span className="t-white">[</span>
    <span style={{ color: "#98c379" }}>'React'</span>, <span style={{ color: "#98c379" }}>'Node.js'</span>,{" "}
    <span style={{ color: "#98c379" }}>'TypeScript'</span>
    <span className="t-white">]</span>,
  </>,
  <>
    <span style={{ color: "#e06c75" }}>focus</span>: <span style={{ color: "#98c379" }}>'Scalable Systems & UI'</span>
  </>,
  <span className="t-white">&#125;;</span>,
];

const lineVariant = {
  hidden: { opacity: 0, x: -14 },
  show: { opacity: 1, x: 0, transition: { duration: 0.45, ease } },
};

const rise = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.9, ease } },
};

function Hero() {
  const sectionRef = useRef(null);

  // Tilt the terminal toward the pointer.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 18 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  // Gentle parallax as the hero scrolls away — desktop only, where the hero fits in one screen.
  const isDesktop = useMediaQuery("(min-width: 1025px)");
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" className="hero" ref={sectionRef}>
      <div className="hero-bg" aria-hidden="true">
        <motion.div
          className="orb orb-cyan"
          animate={{ x: [0, 60, -20, 0], y: [0, -40, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="orb orb-magenta"
          animate={{ x: [0, -50, 30, 0], y: [0, 40, -30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div className="container hero-inner" style={isDesktop ? { y: contentY, opacity: contentOpacity } : undefined}>
        <motion.div className="hero-copy" initial="hidden" animate="show" variants={stagger(0.12, 0.3)}>
          <motion.div className="status-badge" variants={fadeUp}>
            <span className="pulse-dot" />
            <span>Open to opportunities</span>
          </motion.div>

          <h1 className="hero-title">
            <span className="line-mask">
              <motion.span className="line" variants={rise}>
                Hi, I'm
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span className="line hero-name" variants={rise}>
                Hidaya
              </motion.span>
            </span>
          </h1>

          <motion.p className="hero-subtitle" variants={fadeUp}>
            Full Stack Developer <span className="muted">— turning concepts into complete experiences</span>
          </motion.p>

          <motion.p className="hero-description" variants={fadeUp}>
            I craft seamless web applications from pixel-perfect interfaces to robust back-end systems. I ensure every
            feature works beautifully from the first click to the last query.
          </motion.p>

          <motion.div className="hero-actions" variants={fadeUp}>
            <motion.a href="#projects" className="btn btn-primary btn-lg" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
              View Projects <span className="arrow">→</span>
            </motion.a>
            <motion.a href="#contact" className="btn btn-ghost btn-lg" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
              Contact Me
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.5 }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
        >
          <motion.div
            className="terminal"
            style={{ rotateX, rotateY }}
            animate={{ y: [0, -10, 0] }}
            transition={{ y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
          >
            <div className="terminal-head">
              <div className="terminal-dots">
                <span style={{ background: "#0dcaf0", boxShadow: "0 0 8px #0dcaf0" }} />
                <span style={{ background: "#3b82f6", boxShadow: "0 0 8px #3b82f6" }} />
                <span style={{ background: "#ec4899", boxShadow: "0 0 8px #ec4899" }} />
              </div>
              <span className="terminal-file">developer.tsx</span>
              <span style={{ width: 42 }} />
            </div>
            <motion.div className="terminal-body" initial="hidden" animate="show" variants={stagger(0.18, 1.1)}>
              {terminalLines.map((line, i) => (
                <motion.p
                  key={i}
                  variants={lineVariant}
                  className={i > 0 && i < terminalLines.length - 1 ? "indent" : ""}
                >
                  <span className="ln">{i + 1}</span>
                  <span>
                    {line}
                    {i === terminalLines.length - 1 && <span className="caret" />}
                  </span>
                </motion.p>
              ))}
            </motion.div>
          </motion.div>
          <div className="terminal-glow" aria-hidden="true" />
        </motion.div>
      </motion.div>

    </section>
  );
}

export default Hero;
