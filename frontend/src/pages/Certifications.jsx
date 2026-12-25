import { FaCode, FaHands, FaLightbulb } from 'react-icons/fa6'
import Footer from '../components/Footer.jsx'

const rawCertifications = [
  {
    category: 'Domain-Specific',
    count: 12,
    icon: <FaCode />,
    items: [
      {
        logo: '/Asset/Course/NPTEL.png',
        alt: 'NPTEL logo',
        title: 'Problem Solving through Programming in C',
        status: 'completed',
        date: 'May 2025',
        href: 'https://nptel.ac.in/noc/E_Certificate/NPTEL25CS56S54950120204413833',
      },
      {
        logo: '/Asset/Course/NPTEL.png',
        alt: 'NPTEL logo',
        title: 'Database Management System',
        status: 'completed',
        date: 'Sep 2025',
        href: 'https://nptel.ac.in/noc/E_Certificate/NPTEL25CS145S63960101109173966',
      },
      {
        logo: '/Asset/Course/NPTEL.png',
        alt: 'NPTEL logo',
        title: 'Programming, Data Structures and Algorithms using Python',
        status: 'planned',
        date: 'March 2026',
        href: '#',
      },
      {
        logo: '/Asset/Course/NPTEL.png',
        alt: 'NPTEL logo',
        title: 'Programming in Java',
        status: 'planned',
        date: 'Sep 2026',
        href: '#',
      },
      {
        logo: '/Asset/Course/AWS-Logo-Final-768x768.png',
        alt: 'AWS logo',
        title: 'AWS Certified Solutions Architect',
        status: 'planned',
        date: 'Jun 2027',
        href: '#',
      },
      {
        logo: '/Asset/Skills/Tool_logo/aws.png',
        alt: 'AWS logo',
        title: 'AWS Cloud Practitioner Essentials',
        status: 'completed',
        date: 'Dec 2026',
        href: 'blob:https://skillbuilder.aws/7ce761ad-10a9-4777-841a-1617213ef836',
      },
      {
        logo: '/Asset/Course/nasscom_india_logo.jpg',
        alt: 'NASSCOM logo',
        title: 'Introduction to Cloud Computing',
        status: 'completed',
        date: 'Dec 2026',
        href: 'https://www.linkedin.com/learning/course/introduction-to-cloud-computing/1681926716269/finding?u=100577861',
      },
      {
        logo: '/Asset/Course/nasscom_india_logo.jpg',
        alt: 'NASSCOM logo',
        title: 'Software Programming - Java',
        status: 'completed',
        date: 'Dec 2026',
        href: 'https://nasscomindia.s3.ap-south-1.amazonaws.com/All_Programs/3Q26-skill-it-up-certificate-20260225161628-3679835781_7446.pdf?alt=media',
      },
    ],
  },
  {
    category: 'Interdisciplinary',
    count: 4,
    icon: <FaLightbulb />,
    items: [
      {
        logo: '/Asset/Course/NPTEL.png',
        alt: 'NPTEL logo',
        title: 'English for Competitive Exam',
        status: 'completed',
        date: 'Sep 2025',
        href: '#',
      },
      {
        logo: '/Asset/Course/ibm.png',
        alt: 'IBM logo',
        title: 'Introduction to Artificial Intelligence',
        status: 'completed',
        date: 'Sep 2025',
        href: '#',
      },
      {
        logo: '/Asset/Course/ibm.png',
        alt: 'IBM logo',
        title: 'Generative AI: Introduction and Applications',
        status: 'completed',
        date: 'Oct 2025',
        href: 'https://www.coursera.org/account/accomplishments/records/93XIEJ473W69',
      },
      {
        logo: '/Asset/Course/ibm.png',
        alt: 'IBM logo',
        title: 'Generative AI: Prompt Engineering Basics',
        status: 'completed',
        date: 'Nov 2025',
        href: 'https://www.coursera.org/account/accomplishments/verify/LX51KOJNLA0E',
      },
    ],
  },
  {
    category: 'VAC (Voluntary Activity Courses)',
    count: 1,
    icon: <FaHands />,
    items: [
      {
        logo: '/Asset/Course/icon.webp',
        alt: 'TCS iON icon',
        title: 'TCS iON Career Edge – Young Professional',
        status: 'completed',
        date: 'Oct 2025',
        href: 'https://drive.google.com/file/d/1zuSayUxUESWvhbuEU7vjCrMYffBgqoF6/view',
      },
    ],
  },
]

const allCertificationItems = rawCertifications.flatMap((category) => category.items)

const certificationItems = [
  ...allCertificationItems.filter((item) => item.href && item.href !== '#'),
  ...allCertificationItems.filter((item) => !item.href || item.href === '#'),
]

export default function Certifications() {

  return (
    <>
      <main className="wrap">
        <section className="certifications-page" aria-label="Certifications">
          {
          <div className="cert-dossier__head certs-head">
            <h2 id="certs-title" className="cert-dossier__title">Professional Certifications</h2>
            <hr className="cert-dossier__rule" />
          </div>
          }

          <div className="cert-grid">
              {certificationItems.map((item, index) => {
              const hasVerify = Boolean(item.href && item.href !== '#')

              return (
                <article
                  className="cert-card"
                  key={item.title}
                  style={{ '--cert-index': index }}
                >
                  <div className="cert-card__top">
                    <img className="cert-card__logo" src={item.logo} alt={item.alt} />
                  </div>

                  <h3 className="cert-card__title">{item.title}</h3>

                  <div className="cert-card__meta">
                    <span className="cert-card__date">{item.date}</span>
                    {hasVerify ? (
                      <a
                        className="btn btn-verify"
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Verify
                      </a>
                    ) : (
                      <span className="cert-card__pending">
                        {item.status === 'planned' ? 'Upcoming' : 'No link yet'}
                      </span>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}