import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight } from 'react-icons/fi';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <div className="hero-line hero-line-1" />
        <div className="hero-line hero-line-2" />
      </div>

      <div className="hero-content">
        <div className="hero-label">Full Stack Developer</div>
        <h1 className="hero-name">
          Udish<br />Varma
        </h1>
        <p className="hero-tagline">
          End-to-end web development — bridging seamless user interfaces with powerful back-end architectures.
        </p>

        <div className="hero-buttons">
          <a href="https://drive.google.com/file/d/1CrMD0C0pa0o3YVrt3Mwaan4ulDj_68DG/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <FiDownload /> View Resume
          </a>
          <a
            href="#projects"
            className="btn btn-outline"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            View Projects <FiArrowRight />
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/varmavegesna123"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social-link"
            aria-label="GitHub"
          >
            <FiGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/udishvarma/"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social-link"
            aria-label="LinkedIn"
          >
            <FiLinkedin />
          </a>
          <a
            href="mailto:varmavegesna093@gmail.com"
            className="hero-social-link"
            aria-label="Email"
          >
            <FiMail />
          </a>
        </div>
      </div>
    </section>
  );
}
