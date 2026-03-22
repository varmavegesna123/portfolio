import { useInView } from 'react-intersection-observer';
import { FiAward, FiExternalLink } from 'react-icons/fi';
import './Certifications.css';

const certifications = [
  {
    name: 'Mastering Data Structures and Algorithms',
    platform: 'Board Infinity',
    year: '2025',
    description: 'Comprehensive training program covering core computer science concepts essential for efficient software development and technical problem-solving.',
    link: 'https://drive.google.com/file/d/1_eOb7fmMdRRBcWpubplOoPeyiAoYFWeK/view?usp=sharing'
  },
  {
    name: 'Computer Communications Specialization',
    platform: 'Coursera',
    year: '2024',
    description: 'Covers the fundamentals of network communications, including peer-to-peer protocols, packet switching, TCP/IP protocol suite, and internet architecture.',
    link: 'https://drive.google.com/file/d/1LvUFVnz641H1CSsxjIEO7kmV2eS0YLVU/view?usp=drive_link'
  },
  {
    name: 'ChatGPT-4 Prompt Engineering',
    platform: 'Infosys Springboard',
    year: '2025',
    description: 'Validates expertise in prompt engineering for Large Language Models. Covers strategies for effective AI communication to generate high-quality outputs.',
    link: 'https://drive.google.com/file/d/10cVHlzk6AJC_fYkJ_LCaE3bXQq22YiN6/view?usp=drive_link'
  },
];

export default function Certifications() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section certifications" id="certifications">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">Courses and certifications I&apos;ve completed</p>
        </div>

        <div ref={ref} className={`certifications-grid animate-in${inView ? ' visible' : ''}`}>
          {certifications.map((cert, i) => (
            <div key={i} className="certification-card">
              <div className="certification-icon">
                <FiAward />
              </div>
              <h3 className="certification-name">{cert.name}</h3>
              <p className="certification-platform">{cert.platform}</p>
              <p className="certification-year">{cert.year}</p>
              <p className="certification-desc">{cert.description}</p>
              <a href={cert.link} target="_blank" rel="noopener noreferrer" className="certification-link">
                <FiExternalLink /> View Certificate
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
