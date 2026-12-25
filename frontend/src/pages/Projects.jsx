import { useEffect, useState } from 'react'
import { FaGithub } from 'react-icons/fa6'
import Footer from '../components/Footer.jsx'

const projects = [
  {
    id: 'readmit-ai',
    status: 'completed',
    title: 'Hospital Readmission Prediction System using Supervised Machine Learning',
    description:
      'ReadmitAI is a full-stack ML app that predicts 30-day hospital readmission risk using a calibrated ensemble model (Random Forest + Gradient Boosting with soft voting), explained via permutation importance — served through a FastAPI backend and a React dashboard for single and batch predictions.',
    tech: ['Python', 'Machine Learning', 'Data Analysis', 'React.js', 'EDA'],
    code: 'https://github.com/sayantanj05/Hospital_Readmission',
    image: '/Asset/Projects_images/hospital_readmit.jpg',
    alt: 'ReadmitAI Hospital Readmission Prediction System',
    imageLink: false,
    progress: null,
  },
  {
    id: 'govease-ai',
    status: 'completed',
    title: 'GovEase AI',
    description:
      'GovEase AI reduces the effort required to access government-related services by allowing users to enter their personal information once and reuse it across multiple processes.',
    tech: ['Node.js', 'React.js', 'MongoDB', 'Express.js', 'REST APIs', 'Bootstrap'],
    code: 'https://github.com/sayantanj05/GovEase',
    image: '/Asset/Projects_images/GovEase.jpg',
    alt: 'GovEase AI Government Services Platform',
    imageLink: false,
    progress: null,
  },
  {
    id: 'pharmacy-stock',
    status: 'completed',
    title: 'Pharmacy Stock & Expiry Tracking System',
    description:
      'A full pharmacy operations platform for real-time inventory management, automated medicine expiry tracking, alternative medicine recommendations, order processing, and financial reporting, with secure role-based access for admins, shop owners, and customers.',
    tech: ['Node.js', 'MongoDB', 'Microservices', 'React.js', 'Bootstrap', 'DBMS'],
    code: 'https://github.com/sayantanj05/Pharmacy-',
    image: '/Asset/Projects_images/pharmacy.jpg',
    alt: 'Pharmacy Stock and Expiry Tracking System',
    imageLink: false,
    progress: null,
  },
  {
    id: 'goandstudy',
    status: 'completed',
    title: 'GoAndStudy: Smart Library Management with AI-Powered Book Recommendations System',
    description:
      'Built an intelligent library management system with AI-powered recommendations using vector search, RAG chatbot, and real-time dashboards for seamless library operations.',
    tech: [
      'Python',
      'FastAPI',
      'MongoDB',
      'ChromaDB',
      'NVIDIA NIM',
      'Spring Boot',
      'React',
      'ClickHouse',
      'Docker',
      'Scikit-learn',
    ],
    code: 'https://github.com/sayantanj05/GoAndStudy',
    demo: 'https://goandstudy.onrender.com/',
    image: '/Asset/Projects_images/GoAndStudy.png',
    alt: 'GoAndStudy',
    imageLink: true,
    progress: null,
  },
  {
    id: 'enjoy',
    status: 'in-progress',
    title: 'EnjoyTheLife: Smart Tourism Management and AI-Powered Tourist Place Recommendations System',
    description:
      'Developed an intelligent tourism management system with AI-powered recommendations using semantic search, reranking, and user behavior personalization.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'ChromaDB', 'React', 'Redis'],
    code: 'https://github.com/sayantanj05/EnjoyTheLife',
    image: '/Asset/Projects_images/EnjoyTheLife.jpeg',
    alt: 'EnjoyTheLife',
    imageLink: false,
    progress: 65,
  },
  {
    id: 'finguard',
    status: 'completed',
    title: 'FinGuard: UPI Payment & Real-Time Fraud Detection System',
    description:
      'Built a low-latency fraud detection system with real-time transaction monitoring, ML-based fraud scoring, and comprehensive audit trails for instant threat identification.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Java', 'Spring Boot', 'Kafka'],
    code: 'https://github.com/sayantanj05/FinGuard',
    image: '/Asset/Projects_images/FinGuard.png',
    alt: 'FinGuard',
    imageLink: false,
    progress: null,
  },
  {
    id: 'eat',
    status: 'in-progress',
    title: 'EatEnjoyRepeat: Multi-Cuisine Restaurant Billing & Ordering & AI-Powered Food Recommendations System',
    description:
      'Developed a comprehensive restaurant management system with streamlined ordering/billing workflows and AI-powered food recommendations for enhanced customer experience.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'ChromaDB', 'Redis'],
    code: 'https://github.com/sayantanj05/EatEnjoyRepeat',
    image: '/Asset/Projects_images/EatEnjoyRepeat.jpg',
    alt: 'EatEnjoyRepeat',
    imageStyle: { height: 280 },
    imageLink: false,
    progress: 40,
  },
  {
    id: 'nexusgpt',
    status: 'in-progress',
    title: 'NexusGPT: AI-Powered Conversational Chatbot',
    description:
      'Developed a modern, browser-accessible AI chatbot interface with smooth animations, responsive design, and intuitive input for effortless AI communication.',
    tech: ['React', 'TypeScript', 'OpenAI API', 'Tailwind CSS', 'Vercel'],
    code: 'https://github.com/sayantanj05/NexusGPT',
    image: '/Asset/Projects_images/NexusGPT.png',
    alt: 'NexusGPT',
    imageLink: false,
    progress: 70,
  },
  {
    id: 'digital-calculator',
    status: 'completed',
    title: 'Digital Number Operation Calculator',
    description:
      'Built a fully interactive web application that performs arithmetic operations across all major number systems with instant conversion and calculation capabilities.',
    tech: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    code: 'https://github.com/sayantanj05/Digital-Number-Operation-Calculator',
    demo: 'https://sayantanj05.github.io/Digital-Number-Operation-Calculator/',
    image: '/Asset/Projects_images/Digital Number Operation.png',
    alt: 'Digital Number Operation',
    imageLink: true,
    progress: null,
  },
  {
    id: 'stockflow',
    status: 'completed',
    title: 'StockFlow: Inventory Management System',
    description:
      'Built a fully interactive web application that performs arithmetic operations across all major number systems with instant conversion and calculation capabilities.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Vercel'],
    code: 'https://github.com/sayantanj05/StockFlow',
    demo: 'https://stockflow-rosy.vercel.app/',
    image: '/Asset/Projects_images/Stockflow.jpg',
    alt: 'StockFlow',
    imageLink: true,
    progress: null,
  },
]

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'completed', label: 'Completed' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'planned', label: 'Planned' },
]

function ProjectImage({ project }) {
  const content = (
    <div className="project-image-wrap" aria-label={`${project.alt} project image`}>
      <img
        className="project-image"
        src={project.image}
        alt={project.alt}
        loading="lazy"
        style={project.imageStyle}
      />
      <div className="project-image-overlay">
        <span className="project-image-overlay-text">View Project</span>
      </div>
    </div>
  )

  return project.imageLink ? (
    <a
      href={project.demo}
      target="_blank"
      rel="noopener noreferrer"
      className="project-image-link"
      aria-label={`View ${project.alt} project`}
    >
      {content}
    </a>
  ) : (
    content
  )
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState('all')

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.querySelectorAll('.project-details.reveal').forEach((card) => {
        if (!card.hasAttribute('hidden')) card.classList.add('is-visible')
      })
    })

    return () => cancelAnimationFrame(frame)
  }, [activeTab])

  const uniqueProjects = Array.from(
    new Map(
      projects.map((project) => [
        project.title.trim().toLowerCase(),
        project,
      ]),
    ).values(),
  )

  const topProjectOrder = {
    goandstudy: 0,
    finguard: 1,
    'readmit-ai': 2,
    'govease-ai': 3,
    stockflow: 4,
  }

  const visibleProjects = uniqueProjects
    .filter((project) => activeTab === 'all' || project.status === activeTab)
    .sort((a, b) => {
      if (activeTab !== 'all') return 0
      if (a.id in topProjectOrder || b.id in topProjectOrder) {
        const aPriority = a.id in topProjectOrder ? topProjectOrder[a.id] : 100
        const bPriority = b.id in topProjectOrder ? topProjectOrder[b.id] : 100
        return aPriority - bPriority
      }
      const statusOrder = { completed: 0, 'in-progress': 1, planned: 2 }
      return (statusOrder[a.status] ?? 9) - (statusOrder[b.status] ?? 9)
    })

  return (
    <>
      <main className="wrap">
      <section className="section-head reveal section-fadein">
        <h2 className="h2">Featured Projects</h2>
        <p className="muted" />
      </section>

      <section className="projects-tabs section-fadein" aria-label="Project status filters">
        <div
          className="projects-tabs-inner"
          data-project-tabs
          role="tablist"
          aria-label="Filter projects by status"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`projects-tab${activeTab === tab.id ? ' is-active' : ''}`}
              data-project-tab={tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      <div className="projects-list" aria-label="Projects list">
        {visibleProjects.map((project, index) => {
          const isHidden = activeTab !== 'all' && project.status !== activeTab

          return (
            <section
              key={project.id}
              className={`project-details reveal status-card stagger-${Math.min(index + 1, 7)}`}
              data-project-status={project.status}
              hidden={isHidden}
              aria-labelledby={`project-title-${project.id}`}
            >
              <span className={`status-pill status-${project.status}`}>
                {project.status === 'in-progress' ? 'In Progress' : project.status}
              </span>

              <div className="project-details-left">
                <div className="project-details-label" />
                <h3 className="project-details-title" id={`project-title-${project.id}`}>
                  {project.title}
                </h3>

                <p className="project-details-desc">
                  <span className="project-details-desc-preview">{project.description}</span>
                </p>

                <div className="project-tech-stack">
                  <div className="tech-stack-label">Tech Stack</div>
                  <div className="tech-stack-icons">
                    {project.tech.map((tech) => (
                      <span className="tech-badge" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-links">
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link github-link"
                  >
                    <FaGithub /> View Code
                  </a>
                </div>
              </div>

              <div className="project-details-right" aria-label="Project image">
                <ProjectImage project={project} />
              </div>

              {project.progress !== null && (
                <div
                  className="project-progress"
                  aria-label={`Progress: ${project.progress}%`}
                >
                  <div className="progress-row">
                    <div className="progress-top">
                      <span className="progress-label">{project.progress}%</span>
                    </div>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-valuenow={project.progress}
                    >
                      <span
                        className="progress-fill"
                        style={{ '--progress': `${project.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </section>
          )
        })}
      </div>

      {visibleProjects.length === 0 && <p className="muted">No projects in this category yet.</p>}
    </main>

    <Footer />
    </>
  )
}