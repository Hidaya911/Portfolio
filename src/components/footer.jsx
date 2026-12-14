import "../styles/footer.css";
import { Dots } from "./ui.jsx";

const links = [
  { label: "GitHub", href: "https://github.com/Hidaya911", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hidaya-abou-al-oyoun-assud/", external: true },
  { label: "Email", href: "mailto:hidaya.abo.oyoune.assud@gmail.com" },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a href="#" className="brand">
          <Dots />
          <span>Hidaya</span>
        </a>

        <span className="copyright">&copy; 2026 Hidaya. All rights reserved.</span>

        <nav className="footer-links" aria-label="Social">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
