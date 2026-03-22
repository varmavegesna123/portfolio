import { useInView } from 'react-intersection-observer';
import './About.css';

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Get to know me a little better</p>
        </div>

        <div ref={ref} className={`about-content animate-in${inView ? ' visible' : ''}`}>
          <div className="about-intro">
            <h3>
              Hi, I&apos;m <span className="about-highlight">Udish Varma</span>
            </h3>
            <div className="about-line" />
          </div>

          <div className="about-text-grid">
            <div className="about-text-block">
              <p>
                I&apos;m a passionate <span className="about-highlight">Full Stack Developer</span> who
                thrives on turning complex problems into clean, efficient, and scalable solutions. I
                enjoy working across the entire stack — from crafting pixel-perfect user interfaces to
                building robust backend architectures.
              </p>
            </div>
            <div className="about-text-block">
              <p>
                My curiosity drives me to continuously explore new technologies and best practices.
                Whether it&apos;s diving deep into a new framework, optimizing database queries, or
                designing intuitive user experiences, I find joy in every aspect of the development
                process.
              </p>
            </div>
            <div className="about-text-block">
              <p>
                When I&apos;m not coding, you&apos;ll find me exploring open-source projects, learning
                about system design, or experimenting with the latest tools in the developer ecosystem.
                I believe that great software is built with a blend of creativity, empathy, and
                meticulous attention to detail.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
