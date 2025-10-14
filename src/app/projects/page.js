import ProjectCard from '@/components/ProjectCard'
import styles from './projects.module.css'

export const metadata = {
  title: 'Projets - Salem Amine Mlayeh',
  description: 'Découvrez mes projets ',
}

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "",
      description: "",
      technologies: [],
      image: "",
      year: "",
      category: ""
    },
    {
      id: 2,
      title: "",
      description: "",
      technologies: [""],
      image: "",
      year: "",
      category: ""
    },
    {
      id: 3,
      title: "",
      description: "",
      technologies: [""],
      image: "",
      year: "",
      category: ""
    },
    {
      id: 4,
      title: "",
      description: "",
      technologies: [""],
      image: "",
      year: "",
      category: ""
    },
    {
      id: 5,
      title: "",
      description: "",
      technologies: [""],
      image: "",
      year: "",
      category: ""
    },
    {
      id: 6,
      title: "",
      description: "",
      technologies: [""],
      image: "",
      year: "",
      category: ""
    }
  ]

  const categories = [""]

  return (
    <div className={styles.projectsPage}>
      {/* Hero Section */}
      <section className={styles.projectsHero}>
        <div className="container">
          <h1 className={styles.pageTitle}>Mes Projets</h1>
          <p className={styles.pageSubtitle}>
            Découvrez mes Projets
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section">
        <div className="container">
          <div className={styles.projectsGrid}>
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaCard}>
            <h2>Intéressé par mon travail ?</h2>
            <p>N hésitez pas à me contacter pour discuter de vos projets</p>
            <a href="/contact" className="btn">Me Contacter</a>
          </div>
        </div>
      </section>
    </div>
  )
}