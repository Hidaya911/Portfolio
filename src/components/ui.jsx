import { useEffect, useRef, useState } from "react";
import { motion, animate, useInView } from "motion/react";
import { ease, fadeUp, inViewProps, stagger } from "./motion.js";

export function Reveal({ children, className, delay = 0, ...rest }) {
  return (
    <motion.div className={className} variants={fadeUp} custom={delay} {...inViewProps} {...rest}>
      {children}
    </motion.div>
  );
}

export function Dots() {
  return (
    <span className="dots" aria-hidden="true">
      <span className="dot dot-blue" />
      <span className="dot dot-yellow" />
      <span className="dot dot-magenta" />
    </span>
  );
}

export function SectionHeading({ tag, title, className = "" }) {
  return (
    <motion.div className={`section-heading ${className}`} variants={stagger(0.1)} {...inViewProps}>
      <motion.div className="section-tag" variants={fadeUp}>
        <Dots />
        <motion.span
          className="tag-line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
        />
        <span className="tag-text">{tag}</span>
      </motion.div>
      <motion.h2 className="section-title" variants={fadeUp}>
        {title}
      </motion.h2>
    </motion.div>
  );
}

export function CountUp({ to, duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return <span ref={ref}>{value}</span>;
}
