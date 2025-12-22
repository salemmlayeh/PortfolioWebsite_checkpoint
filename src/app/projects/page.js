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
      description: "LearnHub est mon dernier projet réalisé lors de mon bootcamp en développement web. Il s’agit d’une application web MERN permettant aux écoles et centres de formation de gérer efficacement les cours, les étudiants, les présences et les devoirs. Avec une interface réactive en React.js, un backend sécurisé en Node.js/Express.js et une base de données MongoDB, LearnHub facilite la gestion académique tout en offrant une expérience utilisateur intuitive pour les étudiants, enseignants et administrateurs",

      technologies: [""],
      image: "/images/work.jpg",
      
      year: "2025/2026",
      category: "Web Development"
    },
    
    {
      id: 5,
      title: "Dashboard Maison Intelligente",
      description: "Dashboard interactif pour une maison connectée, collectant les données de capteurs de luminosité, humidité et température depuis une base de données. Affichage de courbes dynamiques et alertes en temps réel pour la surveillance de l’environnement de la maison.",
      technologies: [""],
      image: "/images/maison.png",
      year: "2025/2026",
      category: ""
    },
    /*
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