import { useEffect } from 'react'
import {
  FaBrain,
  FaBolt,
  FaChartLine,
  FaCode,
  FaMugHot,
  FaCrosshairs,
  FaDatabase,
  FaEarthAmericas,
  FaFlag,
  FaGamepad,
  FaGraduationCap,
  FaRocket,
  FaServer,
  FaSitemap,
  FaUser,
} from 'react-icons/fa6'
import Footer from '../components/Footer.jsx'

const experience = [
  {
    logo: '/Asset/Experience/cognifyz-1.png',
    alt: 'Cognix',
    title: 'Java Developer Intern',
    company: 'Cognifzy Technologies',
    type: 'Online Internship',
    date: 'June 2025 – July 2005',
    points: [
      'Gained Knowledge in Java Basics',
      'Work on mini projects like games and calculator',
    ],
  },
  {
    logo: '/Asset/Experience/deloitte.jpg',
    alt: 'Deloitte',
    title: 'Virtual Intern - Technology Consulting',
    company: 'Deloitte',
    type: 'Online Internship',
    date: 'Aug 2025 – Sep 2025',
    points: [
      'Designed a real-time dashboard proposal.',
      'Applied Python and JSON for analysis tasks.',
      'Developed consulting and problem-solving expertise.',
    ],
  },
]

const education = [
  {
    logo: '/Asset/Education/Brainware_University.svg.png',
    alt: 'Brainware University',
    title: 'Bachelors of Computer Applications',
    school: 'Brainware University',
    score: '8.9 CGPA (Current)',
    date: 'June 2024 – Present',
    description:
      'Specialized BCA (Honours) program focused on software development, problem-solving, and emerging tech.',
  },
  {
    logo: '/Asset/Education/HS.png',
    alt: 'H.S. Memorial School',
    title: 'ISC - 12th',
    school: 'H.S. Memorial School',
    score: '87%',
    date: 'May 2022 – April 2024',
    description:
      'Completed Indian Certificate of Secondary Education (ISC) with focus on Computer Science and Humanities.',
  },
  {
    logo: '/Asset/Education/St.png',
    alt: 'St. Stephens School',
    title: 'ICSE - 10th',
    school: 'St. Stephens School, Dankuni',
    score: '75%',
    date: 'Apr 2009 – Apr 2022',
    description:
      'Completed Indian Certificate of Secondary Education (ICSE) with focus on Science and Arts.',
    blackBorder: true,
  },
]

const domainCards = [
  {
    icon: <FaServer />,
    title: 'Backend Development',
    text: 'Building robust server-side applications with Java , Kotlin and Spring Boot. Focused on clean architecture, RESTful APIs, and scalable microservices design.',
  },
  {
    icon: <FaDatabase />,
    title: 'Database Management',
    text: 'Designing optimized database schemas, writing complex queries, and implementing indexing strategies for high-performance data retrieval.',
  },
  {
    icon: <FaSitemap />,
    title: 'System Design',
    text: 'Learning to architect large-scale distributed systems with emphasis on reliability, scalability, and maintainability best practices.',
  },
  {
    icon: <FaCode />,
    title: 'Software Engineering',
    text: 'Applying engineering principles to design, develop, test, and maintain reliable software systems with focus on code quality and best practices.',
  },
  {
    icon: <FaBrain />,
    title: 'AI-Powered Applications',
    text: 'Exploring integration of machine learning models and AI services into backend systems to create intelligent, context-aware applications.',
  },
]

const hobbies = [
  { icon: <FaMugHot />, text: 'Loves Coffee During Coding' },
  { icon: <FaEarthAmericas />, text: 'Enjoy Travelling' },
  { icon: <FaGamepad />, text: 'Plays Video Games' },
  { icon: <FaRocket />, text: 'Always Learning New Technologies' },
]

const sidebarItems = [
  { id: 'about-me', label: 'About Me', icon: <FaUser /> },
  { id: 'experience-education', label: 'Work Experience & Education', icon: <FaGraduationCap /> },
  { id: 'professional-snapshot', label: 'Technical Profile', icon: <FaChartLine /> },
  { id: 'career-goal', label: 'Career Goal', icon: <FaFlag /> },
  { id: 'fun-facts', label: 'Hobbies', icon: <FaBolt /> },
]

function FloatingSidebar() {
  useEffect(() => {
    const sidebar = document.getElementById('floatingSidebar')
    const progress = document.getElementById('sidebarProgress')
    const items = Array.from(document.querySelectorAll('.sidebar-item'))
    const targets = items.map((item) => item.getAttribute('data-target'))
    if (!sidebar || !progress || items.length === 0) return

    const scrollToTarget = (id) => {
      const element = document.getElementById(id)
      if (!element) return
      window.scrollTo({ top: element.offsetTop - 100, behavior: 'smooth' })
    }

    items.forEach((button, index) => {
      const onActivate = (event) => {
        event.preventDefault()
        scrollToTarget(targets[index])
      }

      const onKeyDown = (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          event.preventDefault()
          items[(index + 1) % items.length].focus()
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          event.preventDefault()
          items[(index - 1 + items.length) % items.length].focus()
        } else if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          scrollToTarget(targets[index])
        }
      }

      button.addEventListener('click', onActivate)
      button.addEventListener('keydown', onKeyDown)

      return () => {
        button.removeEventListener('click', onActivate)
        button.removeEventListener('keydown', onKeyDown)
      }
    })

    let currentActive = -1

    const setActive = (index) => {
      if (currentActive === index) return
      currentActive = index
      items.forEach((item, i) => item.classList.toggle('is-active', i === index))
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visible.length > 0) {
          const index = targets.indexOf(visible[0].target.id)
          if (index >= 0) setActive(index)
        }
      },
      { rootMargin: '-12% 0px -72% 0px', threshold: 0 },
    )

    targets.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      progress.style.height =
        docHeight <= 0 ? '0%' : `${Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))}%`
    }

    let progressTicking = false
    const onScroll = () => {
      if (progressTicking) return
      progressTicking = true
      requestAnimationFrame(() => {
        updateProgress()
        progressTicking = false
      })
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })

    const timeout = setTimeout(() => {
      if (currentActive === -1) setActive(0)
    }, 100)

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
      clearTimeout(timeout)
    }
  }, [])

  return (
    <nav className="floating-sidebar" id="floatingSidebar" aria-label="Page sections">
      <div className="sidebar-track">
        <div className="sidebar-progress" id="sidebarProgress" />
      </div>
      <div className="sidebar-items">
        {sidebarItems.map((item) => (
          <button
            key={item.id}
            className="sidebar-item"
            type="button"
            data-target={item.id}
            aria-label={item.label}
          >
            <span className="sidebar-icon" aria-hidden="true">
              {item.icon}
            </span>
            <span className="sidebar-label">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

export default function About() {
  return (
    <>
      <main className="wrap">
        <section id="about-me" className="page-section" aria-label="About Me">
          <div className="section-container">
            <h2 className="section-heading">About Me</h2>
            <div className="about-me-content fade-in-section">
              <div className="about-me-intro">
                <h3>Sayantan Jana</h3>
                <p className="about-me-role">
                  BCA (Hons.) Student <span className="divider">|</span> Backend Engineer Enthusiast
                </p>
                <p className="about-me-description">
                  I'm passionate about building scalable software solutions. My interests span System
                  Design, Databases, AI Integration, and Software Architecture. I enjoy crafting
                  efficient backend systems and exploring how intelligent applications can solve
                  real-world problems.
                </p>
                <div className="about-me-tags">
                  <span className="neon-tag">System Design</span>
                  <span className="neon-tag">Databases</span>
                  <span className="neon-tag">AI Integration</span>
                  <span className="neon-tag">Software Development</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="experience-education"
          className="page-section"
          aria-label="Work Experience & Education"
        >
          <div className="section-container">
            <div className="about-dossier">
              <section className="timeline-col" aria-label="Experience column">
                <h2>Work Experience</h2>

                <div className="timeline">
                  {experience.map((item) => (
                    <div className="timeline-item timeline-left" key={item.title}>
                      <div className="timeline-dot" />
                      <div className="about-card">
                        <img src={item.logo} alt={item.alt} className="about-logo" />
                        <div className="about-content">
                          <h3>{item.title}</h3>
                          <p>
                            <strong>{item.company}</strong>
                          </p>
                          <p>{item.type}</p>
                          <span className="date-range">{item.date}</span>
                          <ul>
                            {item.points.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="timeline-col" aria-label="Education column">
                <h2>Education</h2>

                <div className="timeline">
                  {education.map((item) => (
                    <div className="timeline-item timeline-right" key={item.title}>
                      <div className="timeline-dot" />
                      <div className="about-card">
                        <img
                          src={item.logo}
                          alt={item.alt}
                          className="about-logo"
                          style={item.blackBorder ? { borderColor: '#000' } : undefined}
                        />
                        <div className="about-content">
                          <h3>{item.title}</h3>
                          <p>
                            <strong>{item.school}</strong>
                          </p>
                          <h4>
                            <span className="score-badge">Score: {item.score}</span>
                          </h4>
                          <span className="date-range">{item.date}</span>
                          <p>{item.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </section>

        <section id="professional-snapshot" className="page-section" aria-label="Technical Profile">
          <div className="section-container">
            <h2 className="section-heading">Domain Knowledge</h2>
            <div className="tech-profile-grid fade-in-section">
              {domainCards.slice(0, 3).map((card) => (
                <div className="tech-card glass-card" key={card.title}>
                  <div className="tech-card-icon">{card.icon}</div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              ))}

              <div className="tech-row-center">
                {domainCards.slice(3).map((card) => (
                  <div className="tech-card glass-card" key={card.title}>
                    <div className="tech-card-icon">{card.icon}</div>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="career-goal" className="page-section" aria-label="Career Goal">
          <div className="section-container">
            <h2 className="section-heading">Career Goal</h2>
            <div className="career-goal-card glass-card glow-card fade-in-section">
              <div className="goal-icon">
                <FaCrosshairs />
              </div>
              <p className="goal-text">
                "My goal is to become a Backend Engineer and System Architect capable of designing
                scalable, reliable, and intelligent software systems that solve real-world problems."
              </p>
            </div>
          </div>
        </section>

        <section id="fun-facts" className="page-section" aria-label="Hobbies">
          <div className="section-container">
            <h2 className="section-heading">Hobbies</h2>
            <div className="fun-facts-grid fade-in-section">
              {hobbies.slice(0, 3).map((fact) => (
                <div className="fun-fact-card glass-card" key={fact.text}>
                  <span className="fact-emoji" aria-hidden="true">
                    {fact.icon}
                  </span>
                  <span className="fact-text">{fact.text}</span>
                </div>
              ))}
              <div className="fun-fact-spacer" />
              <div className="fun-fact-card glass-card">
                <span className="fact-emoji" aria-hidden="true">
                  {hobbies[3].icon}
                </span>
                <span className="fact-text">{hobbies[3].text}</span>
              </div>
              <div className="fun-fact-spacer" />
            </div>
          </div>
        </section>
      </main>

      <FloatingSidebar />
      <Footer theme="Neon Brown Theme" />
    </>
  )
}