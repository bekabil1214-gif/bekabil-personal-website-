import { useState, useEffect } from 'react'
import profileImg from './img/img1.png'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 769
  const showNavbar = !isMobile || activeSection !== 'home' || scrolled
  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const name = formData.get('name')
    const email = formData.get('email')
    const phone = formData.get('phone')
    const company = formData.get('company')
    const message = formData.get('message')
    
    const telegramMessage = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${company}\n\nMessage: ${message}`
    const encodedMessage = encodeURIComponent(telegramMessage)
    window.open(`https://t.me/bekite1214?text=${encodedMessage}`, '_blank')
    alert('Message sent! Check your Telegram to send.')
    e.target.reset()
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'contact']
    const handleScroll = () => {
      const scrollY = window.scrollY + 100
      sections.forEach(section => {
        const element = document.getElementById(section)
        if (element) {
          const top = element.offsetTop
          const height = element.offsetHeight
          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(section)
          }
        }
      })
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])



  return (
    <div className="app">
      <div className="bg-shapes"></div>
      {!showNavbar && (
        <button className="home-menu-btn hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      )}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${showNavbar ? '' : 'hidden'}`}>
        <div className="container">
          <a href="#home" className="logo">My Profile</a>
          <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <li><a href="#home" onClick={() => setMenuOpen(false)} className={activeSection === 'home' ? 'active' : ''}>Home</a></li>
            <li><a href="#about" onClick={() => setMenuOpen(false)} className={activeSection === 'about' ? 'active' : ''}>About</a></li>
            <li><a href="#skills" onClick={() => setMenuOpen(false)} className={activeSection === 'skills' ? 'active' : ''}>Skills</a></li>
            <li><a href="#projects" onClick={() => setMenuOpen(false)} className={activeSection === 'projects' ? 'active' : ''}>Projects</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)} className={activeSection === 'contact' ? 'active' : ''}>Contact</a></li>
          </ul>
        </div>
      </nav>

      <section id="home" className="hero">
       <div className="profile-image"><img src={profileImg} alt="Bekabil Teferi Fufa" /></div>
         <div className="hero-content">
           <div className="hero-text">
             <h1> I'm <span className="highlight">Bekabil Teferi Fufa</span></h1>
             <p className="tagline">Web Developer & Designer</p>
             <p className="description">I build beautiful, functional websites and applications.</p>
             <div className="social-links">
               <a href="https://www.facebook.com/"><i className="fab fa-facebook"></i></a>
               <a href="https://www.linkedin.com/in/bekabil-teferi-6860a3350/"><i className="fab fa-linkedin"></i></a>
               <a href="https://twitter.com/"><i className="fab fa-twitter"></i></a>
               <a href="mailto:bekabilteferifufa@gmail.com"><i className="fas fa-envelope"></i></a>
             </div>
           </div>
           <div className="hero-buttons">
             <a href="#projects" className="btn btn-primary">View My Work</a>
             <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </div>
        </div>
       </section>

       <section id="about" className="section">
         <div className="container">
           <h2 className="section-title">About <span>Me</span></h2>
           <p className="section-subtitle">Passionate developer with a focus on building quality web experiences</p>
           <div className="about-content">
             <div className="about-card">
               <div className="about-text">
             <p>I am a Software Engineer with several years of hands-on experience supporting businesses with ERP systems. My main expertise includes Point of Sale (POS), inventory management,Human Resource, Finance, F&B, and production systems.</p>
                 <p>I specialize in working closely with clients to understand their needs, implement and configure systems, provide training, and ensure smooth and efficient daily operations. I enjoy turning business requirements into practical, reliable technology solutions.</p>
                 <p>Alongside my ERP experience, I am also growing my skills in software development, with a strong focus on front-end technologies. I enjoy building modern, clean, and user-friendly web applications while continuously learning new tools and industry trends.</p>
                 <p>I am now focused on advancing into a more technical development role while still using my business system experience to deliver real-world value through technology.</p>
                 <div className="about-stats">
                   <div className="stat">
                     <div className="stat-number">1+</div>
                     <div className="stat-label">Years of Experience</div>
                   </div>
                   <div className="stat">
                     <div className="stat-number">60+</div>
                     <div className="stat-label">Projects Completed</div>
                   </div>
                   <div className="stat">
                     <div className="stat-number">10+</div>
                     <div className="stat-label">Happy Clients</div>
                   </div>
                 </div>
               </div>
             </div>
           </div>
         </div>
       </section>

       <section id="skills" className="section">
         <div className="container">
           <h2 className="section-title">My <span>Skills</span></h2>
           <p className="section-subtitle">Technologies I work with</p>
           <div className="skills-grid">
             <div className="skill-card">
               <i className="fab fa-html5"></i>
               <h3>HTML5</h3>
             </div>
             <div className="skill-card">
               <i className="fab fa-css3-alt"></i>
               <h3>CSS3</h3>
             </div>
             <div className="skill-card">
               <i className="fab fa-js"></i>
               <h3>JavaScript</h3>
             </div>
             <div className="skill-card">
               <i className="fab fa-react"></i>
               <h3>React</h3>
             </div>
             <div className="skill-card">
               <i className="fab fa-node-js"></i>
               <h3>Node.js</h3>
             </div>
             <div className="skill-card">
               <i className="fas fa-industry"></i>
               <h3>ERP</h3>
               <p className="skill-description">
                 Point of Sale (POS) systems<br/>
                 Inventory Management Systems<br/>
                 HR Management Systems<br/>
                 Finance & Accounting Modules<br/>
                 Food & Beverage (F&B) systems<br/>
                 Production Management Systems<br/>
                 ERP setup, configuration & customization<br/>
                 User training & technical support
               </p>
             </div>
             <div className="skill-card">
               <i className="fas fa-database"></i>
               <h3>Basic SQL and Reporting Tools</h3>
             </div>
           </div>
         </div>
       </section>

       <section id="projects" className="section">
         <div className="container">
           <h2 className="section-title">My <span>Projects</span></h2>
           <p className="section-subtitle">A selection of my recent work</p>
           <div className="projects-grid">
             <div className="project-card">
               <div className="project-icon">
                 <i className="fas fa-laptop-code"></i>
               </div>
               <h3>E-Commerce Platform</h3>
               <p>A full-featured online shopping platform with cart, checkout, and payment integration.</p>
               <div className="project-tags">
                 <span className="project-tag">React</span>
                 <span className="project-tag">Node.js</span>
                 <span className="project-tag">MongoDB</span>
               </div>
               <a href="#" className="project-link">View Project <i className="fas fa-arrow-right"></i></a>
             </div>
             <div className="project-card">
               <div className="project-icon">
                 <i className="fas fa-mobile-alt"></i>
               </div>
               <h3>Task Management App</h3>
               <p>A productivity application for managing tasks, projects, and team collaboration.</p>
               <div className="project-tags">
                 <span className="project-tag">React</span>
                 <span className="project-tag">Firebase</span>
                 <span className="project-tag">CSS</span>
               </div>
               <a href="#" className="project-link">View Project <i className="fas fa-arrow-right"></i></a>
             </div>
             <div className="project-card">
               <div className="project-icon">
                 <i className="fas fa-chart-line"></i>
               </div>
               <h3>Analytics Dashboard</h3>
               <p>An interactive dashboard for visualizing business data and generating insights.</p>
               <div className="project-tags">
                 <span className="project-tag">React</span>
                 <span className="project-tag">D3.js</span>
                 <span className="project-tag">API</span>
               </div>
               <a href="#" className="project-link">View Project <i className="fas fa-arrow-right"></i></a>
             </div>
             <div className="project-card">
               <div className="project-icon">
                 <i className="fas fa-industry"></i>
               </div>
               <h3>ERP System Implementation</h3>
               <p>Designed and implemented comprehensive ERP solutions for businesses, including POS systems, inventory management, and finance modules with full setup and training.</p>
               <div className="project-tags">
                 <span className="project-tag">ERP</span>
                 <span className="project-tag">POS</span>
                 <span className="project-tag">SQL</span>
                 <span className="project-tag">Training</span>
               </div>
               <a href="#" className="project-link">View Project <i className="fas fa-arrow-right"></i></a>
             </div>
           </div>
         </div>
       </section>

       <section id="contact" className="section">
         <div className="container">
           <h2 className="section-title">Get In <span>Touch</span></h2>
           <p className="section-subtitle">Let's work together</p>
            <div className="contact-content">
              <div className="contact-card">
                <p>I'm currently available for work. Feel free to reach out!</p>
                <form onSubmit={handleSubmit}>
                  <input type="text" name="name" placeholder="Your Name" required />
                  <input type="email" name="email" placeholder="Your Email" required />
                  <input type="tel" name="phone" placeholder="Phone Number" />
                  <input type="text" name="company" placeholder="Company/person" />
                  <textarea name="message" placeholder="Your Message" required></textarea>
                  <button type="submit" className="btn btn-primary">Send via Telegram</button>
                  <a href="https://www.linkedin.com/in/bekabil-teferi-6860a3350/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Message on LinkedIn</a>
                </form>
              </div>
            </div>
         </div>
       </section>

       <footer>
        <div className="contact-social">
             <a href="https://www.facebook.com/"><i className="fab fa-facebook"></i></a>
            <a href="https://www.linkedin.com/in/bekabil-teferi-6860a3350/"><i className="fab fa-linkedin"></i></a>
            <a href="https://twitter.com/"><i className="fab fa-twitter"></i></a>
            <a href="mailto:bekabilteferifufa@gmail.com"><i className="fas fa-envelope"></i></a>
            </div>
        <div className="container">
          <p>&copy; 2026 Bekabil Teferi Fufa. All rights reserved.</p>
        </div>
      </footer>



    </div>
  )
}

export default App