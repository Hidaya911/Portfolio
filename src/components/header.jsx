import "../styles/header.css";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { Dots } from "./ui.jsx";
import { ease, fadeUp, stagger } from "./motion.js";

const links = [
  { id: "about", label: "About" },
  { id: "technologies", label: "Technologies" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function Header() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Highlight the nav link of the section in the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <motion.header
        className={`site-header ${scrolled ? "is-scrolled" : ""}`}
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease }}
      >
        <div className="container nav-inner">
          <a className="brand" href="#">
            <Dots />
            <span>Hidaya</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <ul>
              {links.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={isActive ? "is-active" : ""}
                      aria-current={isActive ? "true" : undefined}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="nav-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="nav-label">{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <a href="#contact" className="btn btn-primary nav-cta">
            Get in Touch
          </a>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <i className="bi bi-list" />
          </button>
        </div>
        <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="menu-overlay"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              id="mobile-menu"
              className="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
            >
              <div className="mobile-menu-head">
                <span className="mobile-menu-title">Menu</span>
                <button type="button" className="menu-close" onClick={close} aria-label="Close navigation">
                  <i className="bi bi-x-lg" />
                </button>
              </div>
              <motion.ul initial="hidden" animate="show" variants={stagger(0.06, 0.15)}>
                {links.map((link) => (
                  <motion.li key={link.id} variants={fadeUp}>
                    <a href={`#${link.id}`} onClick={close} className={active === link.id ? "is-active" : ""}>
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
              <a href="#contact" className="btn btn-primary btn-block" onClick={close}>
                Get in Touch
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;
