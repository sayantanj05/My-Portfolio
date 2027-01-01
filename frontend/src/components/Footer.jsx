import { FaArrowUp } from 'react-icons/fa6'

export default function Footer({ theme = 'Neon Black Theme' }) {
  return (
    <footer className="site-footer">
      <div className="footer-left">
        © 2027 Sayantan Jana | Built with {theme}
      </div>
      <a
        href="#top"
        className="back-to-top"
        aria-label="Back to top"
        onClick={(event) => {
          event.preventDefault()
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      >
        <FaArrowUp />
      </a>
    </footer>
  )
}