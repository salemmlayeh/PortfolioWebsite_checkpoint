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
                Electrical and Automation Engineering student
              </h2>
              <p className={styles.heroDescription}>
                Passionate about artificial intelligence, machine learning, and electronic systems,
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
              <h3>Circuit Design and Analysis</h3>
              <p>Proficiency in designing, simulating, and testing electrical and electronic circuits using tools like MATLAB, Multisim, or Proteus.</p>
            </div>
            <div className="card">
              <h3>Control Systems and Automation</h3>
              <p>Strong understanding of PLCs, sensors, actuators, and feedback systems used in industrial automation.</p>
            </div>
            <div className="card">
              <h3>Embedded Systems and Programming</h3>
              <p>Experience with microcontrollers (Arduino, PIC, STM32) and programming languages such as C/C++ or Python.</p>
            </div>
            <div className="card">
              <h3>Power Systems and Electronics</h3>
              <p>Knowledge of power generation, transmission, distribution, and electronic devices for energy conversion and management.</p>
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
