import React from 'react'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/AmanShrivastava7771',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0C5.37 0 0 5.37 0 12C0 17.31 3.435 21.795 8.205 23.385C8.805 23.49 9.03 23.13 9.03 22.815C9.03 22.53 9.015 21.585 9.015 20.58C6 21.135 5.22 19.845 4.98 19.17C4.845 18.825 4.26 17.76 3.75 17.475C3.33 17.25 2.73 16.695 3.735 16.68C4.68 16.665 5.355 17.55 5.58 17.91C6.66 19.725 8.385 19.215 9.075 18.9C9.18 18.12 9.495 17.595 9.84 17.295C7.17 16.995 4.38 15.96 4.38 11.37C4.38 10.065 4.845 8.985 5.61 8.145C5.49 7.845 5.07 6.615 5.73 4.965C5.73 4.965 6.735 4.65 9.03 6.195C9.99 5.925 11.01 5.79 12.03 5.79C13.05 5.79 14.07 5.925 15.03 6.195C17.325 4.635 18.33 4.965 18.33 4.965C18.99 6.615 18.57 7.845 18.45 8.145C19.215 8.985 19.68 10.05 19.68 11.37C19.68 15.975 16.875 16.995 14.205 17.295C14.64 17.67 15.015 18.39 15.015 19.515C15.015 21.12 15 22.41 15 22.815C15 23.13 15.225 23.505 15.825 23.385C20.426 21.837 23.713 17.614 24.019 12.626C24.325 7.638 21.582 2.944 17.049 0.513C15.2782 -0.4376 13.3332 -0.9384 11.3442 -0.9554C9.3552 -0.9724 7.4002 -0.5056 5.61 0.425L3.735 2.535" />
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/amanshrivastava',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.287c-.966 0-1.5-.644-1.5-1.448 0-.82.549-1.448 1.431-1.448s1.5.627 1.5 1.448c0 .804-.534 1.448-1.431 1.448zm13.5 10.287h-3v-4.804c0-1.143-.023-2.617-1.59-2.617-1.591 0-1.835 1.244-1.835 2.533v4.888h-3v-9h2.884v1.24h.041c.401-.757 1.384-1.56 2.848-1.56 3.042 0 3.605 2.001 3.605 4.604v4.716z" />
        </svg>
      )
    },
    {
      name: 'Email',
      url: 'mailto:amanshrivastava@example.com',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      )
    }
  ]

  return (
    <footer className='footer' id='contact'>
      <div className='footer-container'>
        <div className='footer-content'>
          <div className='footer-cta'>
            <h2>Let's Work Together</h2>
            <p>
              Interested in collaborating or have a project in mind? 
              I'm always open to discussing new opportunities and innovative ideas.
            </p>
            <a 
              href="mailto:amanshrivastava@example.com" 
              className='btn btn-primary'
            >
              Get In Touch
            </a>
          </div>

          <div className='footer-info'>
            <h3>Aman Shrivastava</h3>
            <p className='footer-title'>AI & Machine Learning Developer</p>
            <p className='footer-location'>Open to Remote Opportunities</p>
            
            <div className='social-links'>
              {socialLinks.map((link, index) => (
                <a 
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className='social-link'
                  aria-label={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className='footer-bottom'>
          <p>&copy; {currentYear} Aman Shrivastava. All rights reserved.</p>
          <p className='footer-credit'>Built with React & Vite</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer