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
      title: "Modélisation et Synthèse d'une Commande de Deux Moteurs avec MATLAB, Simulink, et TrueTime",
      description: "Implémentation d’algorithmes de commande et analyse des performances du système",
      technologies: [""],
      image: "/images/le_schema_simulink.png",
      year: "2024/2025",
      category: ""
    },
    {
      id: 2,
      title: "Conception et réalisation d’un tachymètre numérique",
      description: "Utilisation d’un microcontrôleur PIC16F877A pour le traitement du signal analogique (0–60 V) et la gestion de l’affichage.",
      technologies: [""],
      image: "/images/pic2.png",
      year: "2024/2025",
      category: ""
    },
    {
      id: 3,
      title: "Automatic Number Plate Recognition (ANPR) System Using Raspberry Pi 3",
      description: "A real-time vehicle number plate recognition system built using Raspberry Pi 3 and a camera. The project applies image processing and OCR techniques to detect and recognize license plates",
      technologies: [""],
      image: "/images/Capture2.png",
      year: "",
      category: ""
    },
    {
      id: 4,
      title: "LearnHub — Educational Management Platform",
      description: "LearnHub is a MERN stack web application that helps schools and training centers manage courses, students, attendance, and assignments efficiently. With a responsive React.js interface, secure Node.js/Express.js backend, and MongoDB database, it streamlines academic management while providing a user-friendly experience for students, teachers, and administrators.",
      technologies: [""],
      image: "/images/work.jpg",
      
      year: "",
      category: ""
    },
    /*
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
      */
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