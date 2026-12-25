import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Background from './components/Background.jsx'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Projects from './pages/Projects.jsx'
import Skills from './pages/Skills.jsx'
import Certifications from './pages/Certifications.jsx'
import Recommendation from './pages/Recommendation.jsx'
import Contact from './pages/Contact.jsx'

const REVEAL_SELECTOR = [
  '.reveal-item',
  '.fade-in-section',
  '.section-fadein',
  '.reveal',
  '.about-card',
  '.tech-card',
  '.fun-fact-card',
  '.career-goal-card',
  '.learning-card',
  '.neon-tag',
  '.timeline-entry',
  '.timeline-item',
  '.sidebar-item',
  '.about-me-intro',
].join(',')

const TILT_SELECTOR = '.glass-card, .project-details, .about-card, .fun-fact-card, .tech-card'

function usePageEffects(pathname) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(REVEAL_SELECTOR))
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible', 'revealed', 'active'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target
          if (el.classList.contains('reveal-item')) el.classList.add('active')
          if (el.classList.contains('fade-in-section')) el.classList.add('revealed')
          if (el.classList.contains('section-fadein')) el.classList.add('is-visible')
          if (el.classList.contains('reveal')) el.classList.add('is-visible')
          if (
            el.classList.contains('about-card') ||
            el.classList.contains('tech-card') ||
            el.classList.contains('fun-fact-card') ||
            el.classList.contains('career-goal-card') ||
            el.classList.contains('learning-card') ||
            el.classList.contains('neon-tag') ||
            el.classList.contains('timeline-entry') ||
            el.classList.contains('timeline-item') ||
            el.classList.contains('sidebar-item') ||
            el.classList.contains('about-me-intro')
          ) {
            el.classList.add('revealed')
          }
          observer.unobserve(el)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    elements.forEach((el) => observer.observe(el))

    const tiltCleanups = Array.from(document.querySelectorAll(TILT_SELECTOR)).map((el) => {
      const onMove = (event) => {
        const rect = el.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        el.style.transform = `translate(${x * 12}px, ${y * 8}px) scale(1.01)`
        el.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      }
      const onLeave = () => {
        el.style.transform = ''
        el.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      }
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
      return () => {
        el.removeEventListener('pointermove', onMove)
        el.removeEventListener('pointerleave', onLeave)
      }
    })

    return () => {
      observer.disconnect()
      tiltCleanups.forEach((cleanup) => cleanup())
    }
  }, [pathname])
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default function App() {
  const { pathname } = useLocation()
  usePageEffects(pathname)

  return (
    <>
      <Background />
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/recommendation" element={<Recommendation />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}