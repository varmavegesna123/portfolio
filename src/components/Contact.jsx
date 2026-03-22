import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi';
import './Contact.css';

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Integrate with a backend or service like EmailJS
    alert('Thank you for your message! I will get back to you soon.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Contact Me</h2>
          <p className="section-subtitle">
            Have a project in mind or just want to say hello? Let&apos;s connect!
          </p>
        </div>

        <div ref={ref} className={`contact-grid animate-in${inView ? ' visible' : ''}`}>
          <div className="contact-info">
            <h3>Let&apos;s work together</h3>
            <p>
              I&apos;m always open to discussing new projects, creative ideas, or opportunities to
              be part of your vision. Feel free to reach out through any of the channels below.
            </p>

            <div className="contact-links">
              <a href="mailto:varmavegesna093@gmail.com" className="contact-link-item">
                <div className="contact-link-icon"><FiMail /></div>
                <div>
                  <div className="contact-link-label">Email</div>
                  <div className="contact-link-text">varmavegesna093@gmail.com</div>
                </div>
              </a>

              <a
                href="https://github.com/varmavegesna123"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <div className="contact-link-icon"><FiGithub /></div>
                <div>
                  <div className="contact-link-label">GitHub</div>
                  <div className="contact-link-text">github.com/varmavegesna123</div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/udishvarma/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <div className="contact-link-icon"><FiLinkedin /></div>
                <div>
                  <div className="contact-link-label">LinkedIn</div>
                  <div className="contact-link-text">linkedin.com/in/udishvarma</div>
                </div>
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your.email@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary form-submit">
              <FiSend /> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
