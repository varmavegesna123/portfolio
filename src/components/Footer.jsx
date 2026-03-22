import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">
          © {new Date().getFullYear()} <span>Udish Varma</span>. Crafted with passion.
        </p>
        <div className="footer-socials">
          <a
            href="https://github.com/varmavegesna123"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social"
            aria-label="GitHub"
          >
            <FiGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/udishvarma/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social"
            aria-label="LinkedIn"
          >
            <FiLinkedin />
          </a>
          <a href="mailto:varmavegesna093@gmail.com" className="footer-social" aria-label="Email">
            <FiMail />
          </a>
        </div>
      </div>
    </footer>
  );
}
