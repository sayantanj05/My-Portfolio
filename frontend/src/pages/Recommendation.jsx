import { useEffect } from 'react'
import { FaBook, FaFilePdf } from 'react-icons/fa6'
import Footer from '../components/Footer.jsx'

const courses = [
  {
    title: 'Introduction of Cloud Computing',
    provider: 'FutureSkillsPrime',
    logo: '/Asset/Course/futureskillsprime.svg',
    description: 'A structured pathway covering cloud fundamentals, service models, and core cloud concepts.',
    href: 'https://www.futureskillsprime.in/pathways/introduction-of-cloud-computing/',
  },
  {
    title: 'Software Programmer Java',
    provider: 'FutureSkillsPrime',
    logo: '/Asset/Course/futureskillsprime.svg',
    description: 'Java programming fundamentals for building practical software applications.',
    href: 'https://www.futureskillsprime.in/course/software-programmer-java/',
  },
  {
    title: 'AWS Cloud Practitioner Essentials',
    provider: 'AWS Skill Builder',
    logo: '/Asset/Course/aws-skill-builder.svg',
    description: 'Foundational cloud concepts and AWS core services for beginners.',
    href: 'https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials/8D79F3AVR7',
  },
  {
    title: 'Data Base Management System',
    provider: 'NPTEL · IIT Kharagpur',
    logo: '/Asset/Course/NPTEL.png',
    description: 'Relational databases, SQL, ER modeling, normalization, and database design.',
    href: 'https://nptel.ac.in/courses/106105175',
  },
  {
    title: 'Problem Solving through Programming in C',
    provider: 'NPTEL · IIT Kharagpur',
    logo: '/Asset/Course/NPTEL.png',
    description: 'Algorithms, C programming, arrays, functions, recursion, and pointers.',
    href: 'https://nptel.ac.in/courses/106105171',
  },
  {
    title: 'Exploratory Data Analysis',
    provider: 'FutureSkillsPrime',
    logo: '/Asset/Course/futureskillsprime.svg',
    description: 'Practical techniques for cleaning, exploring, and interpreting data.',
    href: 'https://www.futureskillsprime.in/course/exploratory-data-analysis/',
  },
  {
    title: 'Programming, Data Structures And Algorithms Using Python',
    provider: 'NPTEL · Chennai Mathematical Institute',
    logo: '/Asset/Course/NPTEL.png',
    description: 'Python programming, data structures, algorithms, and dynamic programming.',
    href: 'https://nptel.ac.in/courses/106106145',
  },
  {
    title: 'Career Edge Young Professional',
    provider: 'TCS iON',
    logo: '/Asset/Course/icon.webp',
    description: 'An early-career development program focused on professional skills and industry readiness.',
    href: 'https://www.tcsion.com/courses/career-edge-young-professional/',
  },
  {
    title: 'Certificate Program in React.js',
    provider: 'FutureSkillsPrime',
    logo: '/Asset/Course/futureskillsprime.svg',
    description: 'A focused program for building user interfaces with React.',
    href: 'https://www.futureskillsprime.in/course/certificate-program-in-react-js/',
  },
]

const papers = [
  {
    title: "Dynamo: Amazon's Highly Available Key-value Store",
    venue: 'SOSP 2007 · Amazon',
    description:
      'How Amazon trades consistency for availability with consistent hashing, vector clocks, quorums, and conflict resolution.',
    href: 'https://cdn.amazon.science/ac/1d/eb50c4064c538c8ac440ce6a1d91/dynamo-amazons-highly-available-key-value-store.pdf',
  },
  {
    title: "Spanner: Google's Globally-Distributed Database",
    venue: 'OSDI 2012 · Google',
    description:
      'Globally distributed, synchronously replicated data with externally consistent transactions and a time API.',
    href: 'https://www.usenix.org/system/files/conference/osdi12/osdi12-final-16.pdf',
  },
  {
    title: 'MapReduce: Simplified Data Processing on Large Clusters',
    venue: "OSDI 2004 · Google",
    description:
      'The map/reduce model and runtime that made large-scale data processing fault-tolerant and cluster-wide.',
    href: 'https://dl.acm.org/doi/10.1145/1327452.1327492',
  },
  {
    title: 'Matrix Factorization Techniques for Recommender Systems',
    venue: 'Computer 2009 · IEEE',
    description:
      'Matrix factorization for recommenders, including implicit feedback, temporal effects, and confidence.',
    href: 'https://doi.org/10.1109/MC.2009.263',
  },
  {
    title: 'Neural Collaborative Filtering',
    venue: 'WWW 2017 · arXiv',
    description:
      'Replaces the fixed inner product with a neural architecture to model user-item interactions.',
    href: 'https://arxiv.org/abs/1708.05031',
  },
]

const books = [
  {
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt & David Thomas',
    note: 'Timeless advice on craftsmanship, career growth, and writing maintainable code.',
    file: 'The Pragmatic Programmer Your Journey to Mastery, 20th Anniversary Edition by Andrew Hunt David Hurst Thomas.pdf',
    image: 'The Pragmatic Programmer.jpg',
  },
  {
    title: 'Research Methodology: Methods and Techniques',
    author: 'C.R. Kothari',
    note: 'A foundation for research design, methods, and technical writing.',
    file: 'Research-Methodology-Methods-and-Techniques-Kothari.pdf',
    image: 'Research Methodology.jpg',
  },
  {
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    note: 'The definitive guide to building reliable, scalable, and maintainable data-intensive systems.',
    file: 'Designing Data Intensive Applications by Martin Kleppmann.pdf',
    image: 'Designing Data-Intensive Applications.png',
  },
  {
    title: 'System Design Interview',
    author: 'Alex Xu',
    note: 'A practical roadmap for designing scalable systems and preparing for system design interviews.',
    file: 'System Design Interview by Alex Xu.pdf',
    image: 'System Design.jpg',
  },
  {
    title: 'Fundamentals of Software Architecture',
    author: 'Mark Richards & Neal Ford',
    note: 'Architecture styles, characteristics, and practical tradeoffs for software teams.',
    file: 'Fundamentals.of.Software.Architecture.2020.1OReilly..pdf',
    image: 'Fundamentals of  Software Engineering.jpg',
  },
]

const pdfUrl = (file) => `/Asset/Books_pdf/${encodeURIComponent(file)}`
const imageUrl = (file) => `/Asset/Book_images/${encodeURIComponent(file)}`

export default function Recommendation() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.recommendation-animate'))
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
    )

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <main className="wrap">
        <section className="recommendation-page" aria-label="Recommendations">
          <header className="recommendation-hero recommendation-animate">
            <h1 className="recommendation-title">Recommendations</h1>
          </header>

          <section className="recommendation-section recommendation-animate" aria-labelledby="courses-heading">
            <div className="recommendation-section-head recommendation-animate">
              <span className="recommendation-icon" aria-hidden="true">
                <FaBook />
              </span>
              <div>
                <h2 id="courses-heading">Courses</h2>
                <p>Structured courses and learning paths for cloud, Java, databases, and Python.</p>
              </div>
            </div>

            <div className="recommendation-grid course-grid">
              {courses.map((course, index) => (
                <article
                  className={`recommendation-card recommendation-animate course-card${
                    course.provider.includes('NPTEL') ||
                    course.provider.includes('AWS') ||
                    course.provider.includes('TCS iON')
                      ? ' course-card--round-logo'
                      : ''
                  }`}
                  key={course.title}
                  style={{
                    '--course-logo': `url("${course.logo}")`,
                    '--item-index': index,
                  }}
                >
                  <div className="course-card__top">
                    <span className="course-card__type">Course</span>
                    <span className="course-card__provider">{course.provider}</span>
                  </div>
                  <h3 className="course-card__title book-card__title">{course.title}</h3>
                  <p className="book-card__note">{course.description}</p>
                  <a
                    className="course-link"
                    href={course.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open course
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section className="recommendation-section recommendation-animate" aria-labelledby="papers-heading">
            <div className="recommendation-section-head recommendation-animate">
              <span className="recommendation-icon" aria-hidden="true">
                <FaFilePdf />
              </span>
              <div>
                <h2 id="papers-heading">Research Papers</h2>
                <p>
                  Foundational papers behind distributed systems, large-scale processing,
                  and recommender systems.
                </p>
              </div>
            </div>

            <div className="paper-list">
              {papers.map((paper, index) => (
                <article
                  className="paper-row recommendation-animate"
                  key={paper.title}
                  style={{ '--item-index': index }}
                >
                  <span className="paper-row__number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="paper-row__content">
                    <div className="paper-card__top">
                      <span className="paper-card__type">Paper</span>
                      <span className="paper-card__venue">{paper.venue}</span>
                    </div>
                    <h3 className="paper-card__title book-card__title">{paper.title}</h3>
                    <p className="book-card__note">{paper.description}</p>
                  </div>
                  <a
                    className="paper-link"
                    href={paper.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read paper
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section className="recommendation-section recommendation-animate" aria-labelledby="books-heading">
            <div className="recommendation-section-head recommendation-animate">
              <span className="recommendation-icon" aria-hidden="true">
                <FaBook />
              </span>
              <div>
                <h2 id="books-heading">Books</h2>
                <p>PDF copies are stored in the site&apos;s Books_pdf folder.</p>
              </div>
            </div>

            <div className="recommendation-grid">
              {books.map((book, index) => (
                <article
                  className={`recommendation-card recommendation-animate book-card${book.image ? ' book-card--image' : ''}`}
                  key={book.title}
                  style={{
                    '--item-index': index,
                    ...(book.image ? { '--book-image': `url("${imageUrl(book.image)}")` } : {}),
                  }}
                >
                  <h3 className="book-card__title">{book.title}</h3>
                  <p className="book-card__author">{book.author}</p>
                  <p className="book-card__note">{book.note}</p>
                  <a
                    className="book-pdf-link"
                    href={pdfUrl(book.file)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaFilePdf /> Open PDF
                  </a>
                </article>
              ))}
            </div>
          </section>
        </section>
      </main>

      <Footer />
    </>
  )
}