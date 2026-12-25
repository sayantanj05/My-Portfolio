import {
  FaBook,
  FaBrain,
  FaClock,
  FaComments,
  FaMagnifyingGlass,
  FaLightbulb,
  FaArrowsRotate,
  FaUsers,
} from 'react-icons/fa6'
import Footer from '../components/Footer.jsx'

const rawCategories = [
  {
    title: 'Backend Languages  & Frameworks',
    rows: [
      [
        { src: '/Asset/Skills/Skill_Logo/Java.png', alt: 'Java', tooltip: 'Java', width: 100, height: 100 },
        { src: '/Asset/Skills/Tool_logo/kotlin.png', alt: 'Kotlin', tooltip: 'Kotlin' },
        { src: '/Asset/Skills/Skill_Logo/CSharp.png', alt: 'C#', tooltip: 'C#' },
        { src: '/Asset/Skills/Skill_Logo/C.png', alt: 'C', tooltip: 'C' },
        { src: '/Asset/Skills/Skill_Logo/sql.png', alt: 'SQL', tooltip: 'SQL' },
        { src: '/Asset/Skills/Skill_Logo/Php.png', alt: 'PHP', tooltip: 'PHP' },
      ],
      [
        {
          src: '/Asset/Skills/Framework_Logo/Spring2.png',
          alt: 'Spring Boot',
          tooltip: 'Spring Boot',
          width: 120,
          height: 120,
        },
        {
          src: '/Asset/Skills/Framework_Logo/ASP.NET.png',
          alt: 'ASP.NET',
          tooltip: 'ASP.NET',
          width: 110,
          height: 110,
        },
      ],
    ],
  },
  {
    title: 'Databases & Cloud',
    rows: [
      [
        { src: '/Asset/Skills/Tool_logo/Mysql.png', alt: 'MySQL', tooltip: 'MySQL', width: 100, height: 100 },
        { src: '/Asset/Skills/Tool_logo/Postgresql_elephant.svg.png', alt: 'PostgreSQL', tooltip: 'PostgreSQL' },
        { src: '/Asset/Skills/Tool_logo/mongodb.png', alt: 'MongoDB', tooltip: 'MongoDB' },
        {
          src: '/Asset/Skills/Tool_logo/Chromadb.png',
          alt: 'ChromaDB',
          tooltip: 'ChromaDB',
          width: 100,
          height: 100,
        },
        { src: '/Asset/Skills/Tool_logo/Supabase.webp', alt: 'Supabase', tooltip: 'Supabase' },
        { src: '/Asset/Skills/Tool_logo/Fire.png', alt: 'Firebase', tooltip: 'Firebase' },
      ],
      [
        { src: '/Asset/Skills/Tool_logo/aws.png', alt: 'AWS', tooltip: 'AWS' },
        { src: '/Asset/Skills/Tool_logo/google.png', alt: 'Google Cloud', tooltip: 'Google Cloud' },
      ],
    ],
  },
  {
    title: 'DevOps & Tools',
    rows: [
      [
        { src: '/Asset/Skills/Tool_logo/github.png', alt: 'GitHub', tooltip: 'GitHub', borderRadius: '50%' },
        { src: '/Asset/Skills/Tool_logo/git.png', alt: 'Git', tooltip: 'Git' },
      ],
    ],
  },
  {
    title: 'Tools & IDEs',
    rows: [
      [
        { src: '/Asset/Skills/Tool_logo/IJ.png', alt: 'IntelliJ IDEA', tooltip: 'IntelliJ IDEA' },
        {
          src: '/Asset/Tools & IDEs/antigravity-icon__full-color (1).png',
          alt: 'Antigravity',
          tooltip: 'Antigravity',
        },
      ],
    ],
  },
]

const hardSkills = rawCategories.flatMap((category) => category.rows.flat())

const softSkills = [
  { icon: <FaComments />, name: 'Communication' },
  { icon: <FaBrain />, name: 'Problem Solving' },
  { icon: <FaUsers />, name: 'Teamwork' },
  { icon: <FaClock />, name: 'Time Management' },
  { icon: <FaArrowsRotate />, name: 'Adaptability' },
  { icon: <FaMagnifyingGlass />, name: 'Emotional Intelligence' },
  { icon: <FaBook />, name: 'Continuous Learning' },
  { icon: <FaLightbulb />, name: 'Creativity' },
]

function SkillTile({ icon, index }) {
  return (
    <div
      className="skill-tile reveal"
      style={{ '--skill-index': index }}
      title={icon.tooltip}
    >
      <img
        className="skill-tile-icon"
        src={icon.src}
        alt={icon.alt}
        style={icon.borderRadius ? { borderRadius: icon.borderRadius } : {}}
      />
      <span>{icon.tooltip}</span>
    </div>
  )
}

function SoftSkillCard({ icon, name, index }) {
  return (
    <div
      className="soft-skill-card reveal"
      style={{ '--soft-index': index }}
    >
      <span className="soft-skill-icon" aria-hidden="true">
        {icon}
      </span>
      <span>{name}</span>
    </div>
  )
}

export default function Skills() {
  return (
    <>
      <main className="wrap">
        <section className="skills-page" aria-label="Skills">
          <div className="skills-hard-section">
            <h2 className="skills-group-title">Hard Skills</h2>
            <div className="skills-hard-grid" aria-label="Technical skills">
              {hardSkills.map((icon, index) => (
                <SkillTile key={`${icon.src}-${index}`} icon={icon} index={index} />
              ))}
            </div>
          </div>

          <div className="skills-soft-section">
            <h2 className="skills-group-title">Soft Skills</h2>
            <div className="soft-skills-grid" aria-label="Soft skills">
              {softSkills.map((skill, index) => (
                <SoftSkillCard
                  key={skill.name}
                  icon={skill.icon}
                  name={skill.name}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}