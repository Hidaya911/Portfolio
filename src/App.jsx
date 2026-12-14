import { MotionConfig } from "motion/react";
import Header from "./components/header.jsx";
import Hero from "./sections/hero.jsx";
import About from "./sections/about.jsx";
import Technologies from "./sections/technologies.jsx";
import Skills from "./sections/skills.jsx";
import Projects from "./sections/projects.jsx";
import HireMe from "./sections/hireMe.jsx";
import Contact from "./sections/contact.jsx";
import Footer from "./components/footer.jsx";

function App() {
  return (
    // Respect the visitor's "reduce motion" system setting.
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Technologies />
        <Skills />
        <Projects />
        <HireMe />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
