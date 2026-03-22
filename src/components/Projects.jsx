import { useInView } from 'react-intersection-observer';
import { FiGithub } from 'react-icons/fi';
import './Projects.css';

const projectsData = [
  {
    title: 'Virtual Science Experiment Simulation Platform',
    description: [
      'Engineered a web-based virtual laboratory platform for interactive science experiments.',
      'Designed a modular full-stack architecture using React.js and Node.js.',
      'Improved accessibility to practical science learning through remote simulations.'
    ],
    techs: ['React.js', 'Node.js', 'MongoDB'],
    github: 'https://github.com/varmavegesna123/Virtual-Science-Experiment-Simulation-Platform',
  },
  {
    title: 'Student Placement Portal',
    description: [
      'Engineered a Flask-based management system digitizing student profiles and recruitment workflows.',
      'Designed a modular architecture for registration, tracking, and admin monitoring.',
      'Reduced manual coordination efforts by 50% by centralizing data.'
    ],
    techs: ['Python', 'Flask'],
    github: 'https://github.com/varmavegesna123/Student-placement-portal',
  },
  {
    title: 'Student Job Profile Prediction System',
    description: [
      'Created an ML-based system to predict suitable job profiles using academic and technical metrics.',
      'Trained multiple models (Decision Tree, Random Forest, XGBoost) achieving ~85% accuracy.',
      'Status: Working on it'
    ],
    techs: ['Python', 'ML'],
    github: '#',
  },
];

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">Some of my recent work and side projects</p>
        </div>

        <div ref={ref} className={`projects-grid animate-in${inView ? ' visible' : ''}`}>
          {projectsData.map((project, i) => (
            <div key={i} className="project-card">
              <span className="project-number">0{i + 1}</span>
              <h3 className="project-title">{project.title}</h3>
              <ul className="project-desc-list">
                {project.description.map((point, idx) => (
                  <li key={idx} className="project-desc-item">{point}</li>
                ))}
              </ul>
              <div className="project-techs">
                {project.techs.map((tech) => (
                  <span key={tech} className="project-tech">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                {project.github !== '#' ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link github"
                  >
                    <FiGithub /> GitHub
                  </a>
                ) : (
                  <span className="project-link github disabled">
                    <FiGithub /> GitHub (WIP)
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
