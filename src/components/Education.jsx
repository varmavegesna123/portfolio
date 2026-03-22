import { useInView } from 'react-intersection-observer';
import './Education.css';

const educationData = [
  {
    year: '2023 – Present',
    degree: 'B.Tech in Computer Science and Engineering',
    school: 'Lovely Professional University',
    description: 'CGPA: 6.00',
  },
  {
    year: '2021 – 2023',
    degree: 'Intermediate (PCM)',
    school: 'Aditya Junior College',
    description: 'Percentage: 75.8%',
  },
  {
    year: '2020 – 2021',
    degree: 'Matriculation',
    school: 'Sri Chaitanya E.M School',
    description: 'Percentage: 100%',
  },
];

export default function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section education" id="education">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">My academic journey and qualifications</p>
        </div>

        <div ref={ref} className={`education-timeline animate-in${inView ? ' visible' : ''}`}>
          {educationData.map((item, i) => (
            <div key={i} className="education-item">
              <div className="education-dot" />
              <div className="education-card">
                <span className="education-year">{item.year}</span>
                <h3 className="education-degree">{item.degree}</h3>
                <p className="education-school">{item.school}</p>
                <p className="education-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
