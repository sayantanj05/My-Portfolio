import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+[]{};:,.<>?/'

export default function Home() {
  const titleRef = useRef(null)
  const designationRef = useRef(null)
  const portraitRef = useRef(null)

  useEffect(() => {
    const title = titleRef.current
    const designation = designationRef.current
    if (!title || !designation) return

    const finalTitle = title.textContent.trim()
    const finalRole = designation.textContent.trim()
    const start = performance.now()
    let cancelled = false
    let frame = 0
    let scrambleDone = false

    const triggerBootTyping = () => {
      if (scrambleDone || cancelled) return
      scrambleDone = true

      const bootTotalMs = 1400
      const caretHoldMs = 1000
      const typingStart = performance.now()

      designation.classList.add('kinetic-title')
      designation.setAttribute('data-kinetic-final', finalRole)

      const caret = document.createElement('span')
      caret.className = 'terminal-caret'
      caret.setAttribute('aria-hidden', 'true')
      caret.textContent = '_'

      const typed = document.createElement('span')
      typed.className = 'kinetic-text'
      typed.textContent = ''

      designation.textContent = ''
      designation.appendChild(typed)
      designation.appendChild(caret)

      const step = (now) => {
        if (cancelled) return
        const t = now - typingStart
        const p = Math.min(1, t / bootTotalMs)
        const count = Math.floor(finalRole.length * p)
        designation.classList.add('is-booting')
        typed.textContent = finalRole.slice(0, count)

        if (p < 1) {
          frame = requestAnimationFrame(step)
          return
        }

        typed.textContent = finalRole
        setTimeout(() => {
          if (cancelled) return
          designation.classList.add('is-complete')
          caret.classList.add('terminal-caret--steady')
        }, caretHoldMs)
      }

      frame = requestAnimationFrame(step)
    }

    const scramble = (now) => {
      if (cancelled) return
      const p = Math.min(1, (now - start) / 900)
      const revealCount = Math.floor(finalTitle.length * p)
      let output = ''

      for (let i = 0; i < finalTitle.length; i += 1) {
        output += i < revealCount ? finalTitle[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      }

      title.textContent = output

      if (p < 1) {
        frame = requestAnimationFrame(scramble)
      } else {
        title.textContent = finalTitle
        triggerBootTyping()
      }
    }

    frame = requestAnimationFrame(scramble)

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      title.textContent = finalTitle
      designation.textContent = finalRole
    }
  }, [])

  useEffect(() => {
    const portrait = portraitRef.current
    const hero = portrait?.closest('.hero')
    if (!portrait || !hero) return

    let ticking = false

    const update = () => {
      ticking = false
      const heroRect = hero.getBoundingClientRect()
      const viewportH = window.innerHeight || 1
      const raw = (viewportH - heroRect.top) / (viewportH + heroRect.height)
      const progress = Math.max(0, Math.min(1, raw))
      portrait.style.transform = `translate3d(0, ${progress * 22}px, 0) scale(1.02)`
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const heroLeft = document.querySelector('.hero-left')
    if (!heroLeft) return

    const items = Array.from(heroLeft.querySelectorAll('.reveal-item'))
    const timers = []

    items.forEach((child, index) => {
      child.style.opacity = '0'
      child.style.transform = 'translateY(24px)'
      child.style.transition = 'none'

      timers.push(
        setTimeout(() => {
          child.style.transition = 'opacity 500ms ease, transform 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94)'
          child.style.opacity = '1'
          child.style.transform = 'translateY(0)'
        }, index * 120),
      )
    })

    return () => {
      timers.forEach(clearTimeout)
      items.forEach((child) => {
        child.style.opacity = ''
        child.style.transform = ''
        child.style.transition = ''
      })
    }
  }, [])

  useEffect(() => {
    const buttons = Array.from(document.querySelectorAll('.hero-actions .btn'))
    const cleanups = buttons.map((button) => {
      const onMove = (event) => {
        const rect = button.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        button.style.transform = `translate(${x * 10}%, ${y * 10}%)`
      }
      const onLeave = () => {
        button.style.transform = ''
      }

      button.addEventListener('pointermove', onMove)
      button.addEventListener('pointerleave', onLeave)

      return () => {
        button.removeEventListener('pointermove', onMove)
        button.removeEventListener('pointerleave', onLeave)
      }
    })

    return () => cleanups.forEach((cleanup) => cleanup())
  }, [])

  useEffect(() => {
    const rows = Array.from(document.querySelectorAll('.pill-row'))
    const timers = []
    const handlers = []

    const arm = (row) => {
      row.classList.add('pill-row--ripple', 'is-armed')
      row.querySelectorAll('.pill').forEach((pill, index) => {
        timers.push(setTimeout(() => pill.classList.add('pill--ripple'), index * 55))
      })
    }

    const disarm = (row) => {
      row.classList.remove('is-armed')
      row.querySelectorAll('.pill').forEach((pill) => pill.classList.remove('pill--ripple'))
    }

    rows.forEach((row) => {
      const onEnter = () => arm(row)
      const onLeave = () => disarm(row)
      row.addEventListener('mouseenter', onEnter)
      row.addEventListener('mouseleave', onLeave)
      handlers.push(() => {
        row.removeEventListener('mouseenter', onEnter)
        row.removeEventListener('mouseleave', onLeave)
      })
    })

    return () => {
      timers.forEach(clearTimeout)
      handlers.forEach((cleanup) => cleanup())
    }
  }, [])

  return (
    <main className="wrap">
      <section
        className="hero relative overflow-hidden grid-cols-1 items-center gap-10 py-10 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14"
        aria-labelledby="hero-title"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(0,191,255,.12),transparent_45%),radial-gradient(circle_at_80%_60%,rgba(27,92,255,.10),transparent_45%)]"
        />

        <div className="hero-left">
          <h1 className="title reveal-item" id="hero-title" style={{ color: '#F4E9DA' }}>
            Hi, I'm Sayantan Jana
          </h1>

          <p className="designation reveal-item" ref={designationRef}>
            Backend Developer &amp; System Designer
          </p>

          <p className="intro reveal-item">
            BCA (Hons.) student at Brainware University with a focus on Backend Developing and System
            Architecture. I build scalable, high-impact systems that bridge the gap between complex
            technology and real-world business requirements.
          </p>

          <div className="info-section reveal" aria-label="Skills and strengths">
            <div className="info-item">
              <span className="info-label">Skills</span>
              <div className="pill-row" role="list" aria-label="Skills">
                <span className="pill" role="listitem">
                  Java
                </span>
                <span className="pill" role="listitem">
                  Spring Boot
                </span>
                <span className="pill" role="listitem">
                  DBMS
                </span>
                <span className="pill" role="listitem">
                  Kotlin
                </span>
                <span className="pill" role="listitem">
                  System Design
                </span>
              </div>
            </div>

            <div className="info-item">
              <span className="info-label">Strengths</span>
              <div className="pill-row" role="list" aria-label="Strengths">
                <span className="pill" role="listitem">
                  Adaptability
                </span>
                <span className="pill" role="listitem">
                  Teamwork
                </span>
                <span className="pill" role="listitem">
                  Communication
                </span>
                <span className="pill" role="listitem">
                  Creativity
                </span>
              </div>
            </div>
          </div>

          <div className="hero-actions reveal-item mt-8 flex flex-wrap gap-4" aria-label="Primary actions">
            <Link
              to="/projects"
              className="btn primary rounded-2xl px-6 py-3 text-sm font-semibold shadow-lg shadow-amber-700/20 transition-transform hover:-translate-y-0.5 sm:text-base"
              aria-label="View projects"
            >
              <span className="btn-bg" aria-hidden="true" />
              View Projects
            </Link>

            <a
              className="btn ghost rounded-2xl px-6 py-3 text-sm font-semibold shadow-lg transition-transform hover:-translate-y-0.5 sm:text-base"
              href="/Asset/Resume.pdf"
              aria-label="Download resume"
              download
            >
              <span className="btn-bg" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </div>

        <div className="hero-right reveal-item">
          <div className="portrait-card rounded-3xl shadow-2xl shadow-amber-700/10 ring-1 ring-white/10">
            <img
              className="portrait"
              src="/Asset/Portfile_Pic.png"
              alt="Profile picture"
              ref={portraitRef}
            />
            <div className="scan" aria-hidden="true" />
            <div className="portrait-glow" aria-hidden="true" />
          </div>
        </div>
      </section>
    </main>
  )
}