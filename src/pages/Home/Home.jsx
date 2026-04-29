import React, { useEffect, useRef } from 'react'
import './Home.css'

const Home = () => {
  const canvasRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationFrameId
    let particles = []
    let scrollY = 0

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    // Track scroll for parallax effect
    const handleScroll = () => {
      scrollY = window.scrollY
    }

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 1.5 + 0.5
        this.speedX = Math.random() * 0.2 - 0.1
        this.speedY = Math.random() * 0.2 - 0.1
        this.opacity = Math.random() * 0.4 + 0.1
        // Purple tones only - no blue
        this.color = Math.random() > 0.5 ? '147, 51, 234' : '192, 132, 252'
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY

        if (this.x > canvas.width) this.x = 0
        if (this.x < 0) this.x = canvas.width
        if (this.y > canvas.height) this.y = 0
        if (this.y < 0) this.y = canvas.height
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`
        ctx.fill()
        
        // Subtle glow effect
        ctx.shadowBlur = 8
        ctx.shadowColor = `rgba(${this.color}, 0.3)`
      }
    }

    const init = () => {
      particles = []
      const particleCount = Math.min(60, (canvas.width * canvas.height) / 25000)
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle())
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.shadowBlur = 0
      
      // Draw circuit-like connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)
          
          if (distance < 150) {
            ctx.beginPath()
            const opacity = 0.1 * (1 - distance / 150)
            ctx.strokeStyle = `rgba(147, 51, 234, ${opacity})`
            ctx.lineWidth = 0.5
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      particles.forEach(particle => {
        particle.update()
        particle.draw()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    resizeCanvas()
    init()
    animate()

    window.addEventListener('resize', () => {
      resizeCanvas()
      init()
    })

    window.addEventListener('scroll', handleScroll)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Parallax scroll effect
  const handleParallax = () => {
    if (contentRef.current) {
      const scrolled = window.scrollY
      contentRef.current.style.transform = `translateY(${scrolled * 0.3}px)`
    }
  }

  useEffect(() => {
    window.addEventListener('scroll', handleParallax)
    return () => window.removeEventListener('scroll', handleParallax)
  }, [])

  return (
    <div className='home-container'>
      <canvas ref={canvasRef} className='particle-canvas' />
      
      {/* Gradient overlay */}
      <div className='home-overlay'></div>
      
      <div className='home-content' ref={contentRef}>
        <div className='home-text'>
          <h3 className='greeting'>Hello, I'm</h3>
          
          {/* Main heading - Full name only */}
          <h1 className='name'>Aman Shrivastava</h1>
          
          <div className='title-wrapper'>
            <h2 className='title'>AI & Machine Learning Developer</h2>
            <h2 className='title-sub'>Cloud & Cybersecurity Enthusiast</h2>
          </div>
          
          <p className='tagline'>
            Building intelligent systems that solve real-world problems
          </p>
          
          <div className='cta-buttons'>
            <a href="#work" className='btn btn-primary'>View My Work</a>
            <a href="#about" className='btn btn-secondary'>About Me</a>
          </div>
        </div>
      </div>

      <div className='scroll-indicator'>
        <div className='mouse'>
          <div className='wheel'></div>
        </div>
        <span>Scroll Down</span>
      </div>
    </div>
  )
}

export default Home