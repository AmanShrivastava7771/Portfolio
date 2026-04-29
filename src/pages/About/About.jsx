import React from 'react'
import './About.css'

const About = () => {
  return (
    <section className='about-section' id='about'>
      <div className='about-container'>
        <div className='about-content'>
          <h2 className='section-title'>About Me</h2>
          <div className='about-text'>
            <p className='intro'>
              Detail-oriented AI/ML professional with a strong foundation in machine learning, 
              cloud infrastructure, and cybersecurity operations. Experienced in data preprocessing, 
              model development, and deploying scalable workflows.
            </p>
            <p>
              Passionate about solving real-world problems using data-driven approaches and 
              continuously learning advanced AI techniques. Committed to leveraging cutting-edge 
              technologies to build intelligent systems that make a meaningful impact.
            </p>
          </div>
          
          <div className='about-highlights'>
            <div className='highlight-item'>
              <span className='highlight-icon'>🧠</span>
              <span>Machine Learning & AI</span>
            </div>
            <div className='highlight-item'>
              <span className='highlight-icon'>☁️</span>
              <span>Cloud Infrastructure</span>
            </div>
            <div className='highlight-item'>
              <span className='highlight-icon'>🔒</span>
              <span>Cybersecurity</span>
            </div>
            <div className='highlight-item'>
              <span className='highlight-icon'>📊</span>
              <span>Data Analysis</span>
            </div>
          </div>

          <div className='about-cta'>
            <a href="#work" className='btn btn-primary'>View My Projects</a>
            <a href="#contact" className='btn btn-secondary'>Get In Touch</a>
          </div>
        </div>

        <div className='about-visual'>
          <div className='code-block'>
            <div className='code-header'>
              <span className='dot red'></span>
              <span className='dot yellow'></span>
              <span className='dot green'></span>
              <span className='file-name'>aman.py</span>
            </div>
            <div className='code-content'>
              <pre>{`class AmanShrivastava:
    def __init__(self):
        self.name = "Aman Shrivastava"
        self.role = "AI/ML Developer"
        self.passion = "Problem Solving"
    
    def skills(self):
        return [
            "Machine Learning",
            "Cloud Computing",
            "Cybersecurity",
            "Data Analysis"
        ]
    
    def mission(self):
        return "Build intelligent systems 
that solve real-world problems"

# Let's connect and innovate!
aman = AmanShrivastava()`}</pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About