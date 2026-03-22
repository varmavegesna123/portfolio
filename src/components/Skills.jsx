import { useInView } from 'react-intersection-observer';
import {
  FiLayout, FiServer, FiDatabase, FiTool, FiCode,
} from 'react-icons/fi';
import {
  SiHtml5, SiCss, SiJavascript, SiReact,
  SiNodedotjs, SiExpress, SiPython, SiFlask,
  SiMongodb, SiMysql,
  SiGit, SiGithub, SiPostman
} from 'react-icons/si';
import './Skills.css';

const categories = [
  {
    title: 'Frontend',
    icon: <FiLayout />,
    skills: [
      { name: 'HTML', icon: <SiHtml5 /> },
      { name: 'CSS', icon: <SiCss /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
      { name: 'React', icon: <SiReact /> },
    ],
  },
  {
    title: 'Backend',
    icon: <FiServer />,
    skills: [
      { name: 'Node.js', icon: <SiNodedotjs /> },
      { name: 'Express.js', icon: <SiExpress /> },
      { name: 'Python', icon: <SiPython /> },
      { name: 'Flask', icon: <SiFlask /> },
    ],
  },
  {
    title: 'Database',
    icon: <FiDatabase />,
    skills: [
      { name: 'MongoDB', icon: <SiMongodb /> },
      { name: 'MySQL', icon: <SiMysql /> },
    ],
  },
  {
    title: 'Tools',
    icon: <FiTool />,
    skills: [
      { name: 'Git', icon: <SiGit /> },
      { name: 'GitHub', icon: <SiGithub /> },
      { name: 'VS Code', icon: <FiCode /> },
      { name: 'Postman', icon: <SiPostman /> },
    ],
  },
];

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">Technologies I work with to build modern applications</p>
        </div>

        <div ref={ref} className={`skills-grid animate-in${inView ? ' visible' : ''}`}>
          {categories.map((cat) => (
            <div key={cat.title} className="skill-category">
              <div className="skill-category-icon">{cat.icon}</div>
              <h3 className="skill-category-title">{cat.title}</h3>
              <div className="skill-tags">
                {cat.skills.map((skill) => (
                  <span key={skill.name} className="skill-tag">
                    {skill.icon} {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
