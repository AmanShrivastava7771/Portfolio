import React from 'react'
import './Skills.css'

const Skills = () => {
  const skills = [
    {
      name: 'Python',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
      color: '#3776AB'
    },
    {
      name: 'Machine Learning',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg',
      color: '#F7931E'
    },
    {
      name: 'TensorFlow',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
      color: '#FF6F00'
    },
    {
      name: 'PyTorch',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg',
      color: '#EE4C2C'
    },
    {
      name: 'Pandas',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg',
      color: '#150458'
    },
    {
      name: 'NumPy',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg',
      color: '#013243'
    },
    {
      name: 'SQL',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
      color: '#4479A1'
    },
    {
      name: 'AWS',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
      color: '#FF9900'
    },
    {
      name: 'Azure',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',
      color: '#0089D6'
    },
    {
      name: 'Git',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
      color: '#F05032'
    },
    {
      name: 'Docker',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
      color: '#2496ED'
    },
    {
      name: 'Linux',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
      color: '#FCC624'
    }
  ]

  return (
    <section className='skills-section' id='skills'>
      <div className='skills-container'>
        <h2 className='section-title'>Tech Stack</h2>
        <p className='skills-subtitle'>
          Tools and technologies I work with to build intelligent systems
        </p>
        
        <div className='skills-grid'>
          {skills.map((skill, index) => (
            <div 
              className='skill-card' 
              key={index}
              style={{ '--skill-color': skill.color }}
            >
              <div className='skill-icon-wrapper'>
                <img src={skill.icon} alt={skill.name} className='skill-icon' />
              </div>
              <span className='skill-name'>{skill.name}</span>
            </div>
          ))}
        </div>

        <div className='skills-categories'>
          <div className='category'>
            <h3>Core Expertise</h3>
            <div className='category-tags'>
              <span>Machine Learning</span>
              <span>Data Analysis</span>
              <span>NLP</span>
              <span>Model Deployment</span>
            </div>
          </div>
          <div className='category'>
            <h3>Cloud & DevOps</h3>
            <div className='category-tags'>
              <span>AWS</span>
              <span>Azure</span>
              <span>Docker</span>
              <span>CI/CD</span>
            </div>
          </div>
          <div className='category'>
            <h3>Cybersecurity</h3>
            <div className='category-tags'>
              <span>Network Security</span>
              <span>Threat Detection</span>
              <span>Security Operations</span>
              <span>Risk Assessment</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills