import "../styles/projects.css";
import { motion } from "motion/react";
import { SectionHeading } from "../components/ui.jsx";
import { fadeUp, inViewProps, stagger, trackSpotlight } from "../components/motion.js";

const projectsData = [
  {
    title: "BlackEyes",
    featured: true,
    description:
      "A full-stack management system built to digitalize the daily operations of a printing press, from customer orders to production and payments.",
    tags: ["React", "FastAPI", "PostgreSQL", "Supabase", "Tesseract OCR", "AI", "Bootstrap"],
    githubLink: "https://github.com/Hidaya911/BlackEyes/tree/main",
    demoLink: "https://blackeyes-print.vercel.app/",
  },
  {
    title: "Talabaty",
    description: (
      <>
        A web-based marketplace designed to digitally connect customers{" "}
        <span className="gradient-highlight">
          with local businesses across the Bekaa Valley, Lebanon using MERN stack technologies.
        </span>
      </>
    ),
    tags: ["React", "Mongo", "Express.js", "Node.js", "Bootstrap"],
    githubLink: "https://github.com/Hidaya911/Talabaty/",
    demoLink: "https://talabatyv1.netlify.app/",
  },
  {
    title: "Velora Hotel",
    description: (
      <>
        A full-stack hotel reservation and management platform with Next.js{" "}
        <span className="gradient-highlight">to replace manual, error-prone booking at Velora Hotel.</span>
      </>
    ),
    tags: ["Next.js", "Mongo", "Bootstrap", "Typescript"],
    githubLink: "https://github.com/Hidaya911/Velora-Hotel",
    demoLink: "https://velora-hotel-flax.vercel.app/",
  },
  {
    title: "Edu Finance",
    description: (
      <>
        A full-stack School Financial Management System designed to centralize and{" "}
        <span className="gradient-highlight">simplify the financial operations of a Lebanese school.</span>
      </>
    ),
    tags: ["Django", "Mongo", "Bootstrap"],
    githubLink: "https://github.com/Hidaya911/EduFinance",
    demoLink: "https://edu-finance-ocrzz5xml-teamss1.vercel.app/",
  },
  {
    title: "Blood Donation AI-Message-Sentiment-Analysis",
    description: (
      <>
        A full-stack platform connecting blood donors, patients, and donation centers.{" "}
        <span className="gradient-highlight">
          Groq-powered AI automatically classifies and color-codes contact messages as urgent, inquiry, feedback, or
          spam.
        </span>{" "}
        Admin dashboard statistics and category/date filters help prioritize critical blood requests.
      </>
    ),
    tags: ["Vue", "Fastify", "MongoDB", "TypeScript", "Groq", "AI"],
    githubLink: "https://github.com/Hidaya911/Blood-Donation-AI-Message-Sentiment-Analysis-",
  },
  {
    title: "User Management Service",
    description: (
      <>
        A production-ready asynchronous REST API for user authentication, authorization
        <span className="gradient-highlight">
          {" "}
          and profile management built with FastAPI, MongoDB (Motor), and Pydantic V2.
        </span>
      </>
    ),
    tags: ["FastApi", "Mongo"],
    githubLink: "https://github.com/Hidaya911/User-Management-FASTAPI",
  },
];

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading tag="WORK" title="Featured projects" />

        <motion.div className="projects-grid" variants={stagger(0.1)} {...inViewProps}>
          {projectsData.map((project, i) => (
            <motion.article
              key={project.title}
              className={`project-card card spotlight ${project.featured ? "is-featured" : ""}`}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              onMouseMove={trackSpotlight}
            >
              <span className="project-index" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="project-top">
                <span className="icon-box">
                  <i className="bi bi-folder-symlink" />
                </span>
                <div className="project-top-links">
                  {project.featured && <span className="featured-label">Featured project</span>}
                  <a
                    href={project.githubLink}
                    className="gh-link"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <i className="bi bi-github" aria-hidden="true" /> GitHub
                  </a>
                </div>
              </div>

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </div>

              <div className="project-footer">
                <ul className="tags" aria-label="Technologies used">
                  {project.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>
                {project.demoLink && (
                  <a href={project.demoLink} target="_blank" rel="noreferrer" className="demo-link">
                    Explore live demo <i className="bi bi-arrow-up-right" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
