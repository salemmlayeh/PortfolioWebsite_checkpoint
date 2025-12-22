import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'

export default function Home() {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1 className={styles.heroTitle}>
                Bonjour, je suis <span className={styles.highlight}>Salem Amine Mlayeh</span>
              </h1>
              <h2 className={styles.heroSubtitle}>
                élève-ingénieur en Génie Électrique et Automatique
              </h2>
              <p className={styles.heroDescription}>
                Passionné par l’intelligence artificielle,machine learning, les systèmes embarqués, l’automatique et les systèmes électriques et électroniques,
              </p>
              <div className={styles.heroButtons}>
                <Link href="/projects" className="btn">
                  Voir mes projets
                </Link>
                <Link href="/contact" className={`btn ${styles.btnSecondary}`}>
                  Me contacter
                </Link>
              </div>
            </div>
            <div className={styles.heroImage}>
              <div className={styles.imageWrapper}>
                <img 
                  src="/images/profile.jpg" 
                  alt="Salem Amine Mlayeh"
                  className={styles.profileImage}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Overview */}
      <section className={`section ${styles.skillsSection}`}>
        <div className="container">
          <h2 className="section-title">Compétences Clés</h2>
          <div className={styles.skillsGrid}>
            <div className="card">
              <div className="card">
  <h3>Conception et Analyse de Circuits</h3>
  <p>Compétences en conception, simulation et test de circuits électriques et électroniques, avec maîtrise d’outils comme MATLAB, Multisim ou Proteus.</p>
</div>
<div className="card">
  <h3>Systèmes de Contrôle et Automatisation</h3>
  <p>Bonne connaissance des automates programmables (PLC), capteurs, actionneurs et systèmes de rétroaction utilisés en automatisation industrielle.</p>
</div>
<div className="card">
  <h3>Systèmes Embarqués et Programmation</h3>
  <p>Expérience avec les microcontrôleurs (Arduino, PIC, STM32,raspberry pi) et programmation en C/C++ et Python, pour le développement de projets embarqués et intelligents.</p>
</div>
<div className="card">
  <h3>Énergies et Électronique de Puissance</h3>
  <p>Connaissances en production, transmission et distribution d’énergie, ainsi qu’en dispositifs électroniques pour la conversion et la gestion de l’énergie.</p>
</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <h3 className={styles.statNumber}>5+</h3>
              <p className={styles.statLabel}>Projets Réalisés</p>
            </div>
            <div className={styles.statCard}>
              <h3 className={styles.statNumber}>1</h3>
              <p className={styles.statLabel}>Stages Professionnels</p>
            </div>
            <div className={styles.statCard}>
              <h3 className={styles.statNumber}>6+</h3>
              <p className={styles.statLabel}>Certifications</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
