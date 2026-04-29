import React from 'react'
import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: 'AI/ML Junior Engineer',
      company: 'Mike Miller Electronics',
      period: 'Present',
      responsibilities: [
        'Worked on data preprocessing, model testing, and performance monitoring',
        'Supported ML workflows and cloud deployment processes',
        'Collaborated on real-world AI use cases and reporting'
      ],
      icon: '🤖'
    },
    {
      id: 2,
      role: 'Cloud Support Engineer',
      company: 'Shrimad Technologies',
      period: 'Previous',
      responsibilities: [
        'Managed Microsoft 365 cloud environments',
        'Worked on cybersecurity tools like Sentinel and Defender',
        'Handled identity management and cloud security operations'
      ],
      icon: '☁️'
    }
  ]

  return (
    <section className='experience-section' id='experience'>
      <div className='experience-container'>
        <h2 className='section-title'>Work Experience</h2>
        <p className='experience-subtitle'>
          Professional journey in AI/ML, Cloud, and Cybersecurity
        </p>

        <div className='experience-timeline'>
          {experiences.map((exp, index) => (
            <div className='experience-card' key={exp.id}>
              <div className='timeline-marker'>
                <span className='marker-icon'>{exp.icon}</span>
              </div>
              
              <div className='experience-content'>
                <div className='experience-header'>
                  <div>
                    <h3 className='role-title'>{exp.role}</h3>
                    <p className='company-name'>{exp.company}</p>
                  </div>
                  <span className='period-badge'>{exp.period}</span>
                </div>

                <ul className='responsibilities-list'>
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i}>
                      <span className='bullet'></span>
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className='experience-cta'>
          <a href="#contact" className='btn btn-primary'>
            Let's Work Together
          </a>
        </div>
      </div>
    </section>
  )
}

export default Experience