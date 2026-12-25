import { useEffect } from 'react'
import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaLocationDot,
  FaPhone,
  FaWhatsapp,
} from 'react-icons/fa6'
import { FaEnvelope } from 'react-icons/fa6'

const contactItems = [
  { icon: <FaEnvelope />, text: 'sayantanj08@gmail.com' },
  { icon: <FaPhone />, text: '+91 98323 00833' },
  { icon: <FaLocationDot />, text: 'Dankuni, West Bengal, India' },
]

const socialLinks = [
  { href: 'https://github.com/sayantanj05', label: 'GitHub', icon: <FaGithub /> },
  {
    href: 'https://www.linkedin.com/in/sayantan-jana-834329373/',
    label: 'LinkedIn',
    icon: <FaLinkedin />,
  },
  { href: 'https://wa.me/919832300833', label: 'WhatsApp', icon: <FaWhatsapp /> },
  {
    href: 'https://www.facebook.com/sayantan.jana.388917',
    label: 'Facebook',
    icon: <FaFacebook />,
  },
  {
    href: 'https://www.instagram.com/sayantan.jana_19/',
    label: 'Instagram',
    icon: <FaInstagram />,
  },
]

export default function Contact() {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <>
      <main className="wrap contact-page">
      <section className="contact-container" aria-label="Contact">
        <div className="contact-middle">
          <h1 className="contact-heading gradient-shift section-fadein">Contact Me</h1>
          <p className="contact-subheading section-fadein">
            Feel free to reach out for collaborations or job opportunities!
          </p>

          <div
            className="contact-main-wrapper section-fadein rounded-3xl border border-amber-700/20 bg-white/5 p-6 shadow-2xl shadow-amber-700/10 backdrop-blur-xl sm:p-8"
          >
            <div className="contact-info">
              {contactItems.map((item) => (
                <div className="contact-item" key={item.text}>
                  <span aria-hidden="true">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            <div className="social-icons-wrapper">
              <div className="social-icons" aria-label="Social links">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                  >
                    <span aria-hidden="true">{link.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="contact-cta section-fadein rounded-3xl border border-amber-700/20 bg-white/5 p-6 shadow-2xl shadow-amber-700/10 backdrop-blur-xl sm:p-8">
            <div className="contact-cta-divider" aria-hidden="true" />
            <p className="contact-cta-text">
              Interested in working together? I am currently open to developer opportunities and
              intern roles.
            </p>
            <div className="cta-group">
              <a href="mailto:sayantanj08@gmail.com" className="cta-button">
                Send me an email
              </a>
              <a href="tel:+919832300833" className="cta-button secondary">
                Call me
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
    </>
  )
}