import React from 'react'
import './Work.css'

const Work = () => {
  const projects = [
    {
      id: 1,
      title: 'Network Intrusion Detection System',
      description: 'Developed a machine learning-based intrusion detection system to classify network traffic and detect anomalies. Utilized supervised learning models such as Random Forest and Logistic Regression on datasets like NSL-KDD. Focused on improving accuracy, precision, and recall for real-time threat detection.',
      techStack: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib'],
      github: 'https://github.com/AmanShrivastava7771/network-detect',
      icon: '🔒'
    },
    {
      id: 2,
      title: 'AI/ML Project Collection',
      description: 'A collection of practical machine learning and data analysis projects showcasing skills in data preprocessing, feature engineering, model building, and evaluation. Demonstrates real-world problem-solving using Python and ML libraries.',
      techStack: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'NLTK'],
      github: 'https://github.com/AmanShrivastava7771/Project2023/tree/main',
      icon: '🧠'
    }
  ]

  return (
    <section className='work-section' id='work'>
      <div className='work-container'>
        <h2 className='section-title'>My Projects</h2>
        <p className='work-subtitle'>
          Showcasing practical applications of AI/ML and data-driven solutions
        </p>

        <div className='projects-grid'>
          {projects.map((project) => (
            <div className='project-card' key={project.id}>
              <div className='project-header'>
                <span className='project-icon'>{project.icon}</span>
                <div className='project-links'>
                  <a 
                    href={project.github} 
                    target='_blank' 
                    rel='noopener noreferrer'
                    className='github-link'
                    title='View on GitHub'
                  >
                    <svg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
                      <path d='M12 0C5.37 0 0 5.37 0 12C0 17.31 3.435 21.795 8.205 23.385C8.805 23.49 9.03 23.13 9.03 22.815C9.03 22.53 9.015 21.585 9.015 20.58C6 21.135 5.22 19.845 4.98 19.17C4.845 18.825 4.26 17.76 3.75 17.475C3.33 17.25 2.73 16.695 3.735 16.68C4.68 16.665 5.355 17.55 5.58 17.91C6.66 19.725 8.385 19.215 9.075 18.9C9.18 18.12 9.495 17.595 9.84 17.295C7.17 16.995 4.38 15.96 4.38 11.37C4.38 10.065 4.845 8.985 5.61 8.145C5.49 7.845 5.07 6.615 5.73 4.965C5.73 4.965 6.735 4.65 9.03 6.195C9.99 5.925 11.01 5.79 12.03 5.79C13.05 5.79 14.07 5.925 15.03 6.195C17.325 4.635 18.33 4.965 18.33 4.965C18.99 6.615 18.57 7.845 18.45 8.145C19.215 8.985 19.68 10.05 19.68 11.37C19.68 15.975 16.875 16.995 14.205 17.295C14.64 17.67 15.015 18.39 15.015 19.515C15.015 21.12 15 22.41 15 22.815C15 23.13 15.225 23.505 15.825 23.385C18.2072 22.5807 20.2772 21.0497 21.8092 19.0662C23.3412 17.0827 24.2769 14.7522 24.4866 12.3063C24.6963 9.86037 24.1696 7.38786 22.9632 5.21352C21.7568 3.03918 19.9176 1.25895 17.6828 0.0996249C15.448 -1.0597 12.918 -1.40173 10.4522 -0.877176C7.98639 -0.352626 5.71263 0.843303 3.93 2.535C2.14737 4.2267 0.943803 6.4011 0.48 8.775C0.0161969 11.1489 0.315663 13.6089 1.335 15.81C2.35434 18.0111 4.04097 19.8444 6.15 21.045L3.735 23.385' fill='white'/>
                    </svg>
                  </a>
                </div>
              </div>

              <h3 className='project-title'>{project.title}</h3>
              
              <p className='project-description'>{project.description}</p>

              <div className='project-tech'>
                {project.techStack.map((tech, index) => (
                  <span key={index} className='tech-tag'>{tech}</span>
                ))}
              </div>

              <a 
                href={project.github}
                target='_blank'
                rel='noopener noreferrer'
                className='project-link-btn'
              >
                View Project
                <svg width='16' height='16' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
                  <path d='M7 17L17 7M17 7H7M17 7V17' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'/>
                </svg>
              </a>
            </div>
          ))}
        </div>

        <div className='more-projects'>
          <p>Looking for more projects?</p>
          <a 
            href='https://github.com/AmanShrivastava7771' 
            target='_blank' 
            rel='noopener noreferrer'
            className='btn btn-secondary'
          >
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Work