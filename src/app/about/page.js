import styles from './about.module.css'

export const metadata = {
  title: 'À Propos - Salem Amine Mlayeh',
  description: 'En savoir plus sur mon parcours et mes compétences',
}

export default function About() {
  
  const education = [
    {
      degree: "Electrical and Automation Engineering",
      school: "National Engineering School of Gabès.",
      period: "09/2024 - En cours",
      location: "Gabes"
    },
    {
      degree: "preparatory study",
      school: "Preparatory Institute for Engineering Studies of Nabeul (IPEIN)",
      period: "09/2022 - 06/2024",
      location: "Nabeul"
    },
    {
      degree: "Baccalauréat",
      school: "Lycée cite mahrajene Tataouine",
      period: "2022",
      location: "Tataouine"
    }
  ]

  const experience = [
    {
      title: "Stage d'initiation d'ingénierie",
      company: "OMV",
      period: "07/2025 - 08/2025",
      description: "i completed an internship at OMV, where I gained hands-on experience in the energy and oil industry, applying engineering principles to real-world operations and projects."
    },
    
  ]

 const certifications = [
  {
    name: "Machine Learning in Python",
    issuer: "365 Data Science"
  },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    issuer: "Oracle"
  },
  {
    name: "AI Fundamentals Certificate",
    issuer: "DataCamp"
  },
  {
    name: "Linux Essentials Certificate",
    issuer: "Cisco Networking Academy"
  },
  {
    name: "Postman API Fundamentals Student Expert",
    issuer: "Postman"
  },
  {
    name: "Software Development Bootcamp",
    issuer: "GOMYCODE"
  }
];

  return (
    <div className={styles.aboutPage}>
      {/* Hero Section */}
      <section className={styles.aboutHero}>
        <div className="container">
          <h1 className={styles.pageTitle}>À Propos de Moi</h1>
          <p className={styles.pageSubtitle}>
            Découvrez mon parcours, mes compétences et mes certifications
          </p>
        </div>
      </section>
!
      {/* Introduction */}
      <section className="section">
        <div className="container">
          <div className={styles.introCard}>
            <h2>Qui je suis ?</h2>
            <p>
              Je suis élève-ingénieur en Génie Électrique et Automatique à l’École Nationale d’Ingénieurs de Gabès. Passionné par l’intelligence artificielle, l’apprentissage automatique et les systèmes électroniques, je suis animé par l’innovation et l’apprentissage continu. Je me distingue par mon esprit analytique, ma créativité et ma capacité à m’adapter aux nouvelles technologies.
            </p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className={`section ${styles.educationSection}`}>
        <div className="container">
          <h2 className="section-title">🎓 Éducation et Formation</h2>
          <div className={styles.timeline}>
            {education.map((edu, index) => (
              <div key={index} className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <h3>{edu.degree}</h3>
                  <h4>{edu.school}</h4>
                  <p className={styles.period}>{edu.period}</p>
                  <p className={styles.location}>📍 {edu.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">💼 Expérience Professionnelle</h2>
          <div className={styles.experienceGrid}>
            {experience.map((exp, index) => (
              <div key={index} className="card">
                <h3>{exp.title}</h3>
                <h4 className={styles.company}>{exp.company}</h4>
                <p className={styles.period}>{exp.period}</p>
                <p className={styles.description}>{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* Certifications */}
<section className={`section ${styles.certificationsSection}`}>
  <div className="container">
    <h2 className="section-title">📜 Certifications</h2>
    <div className={styles.certificationsGrid}>
      {certifications.map((cert, index) => (
        <div key={index} className="card">
          <h3>{cert.name}</h3>
          <p className={styles.issuer}>{cert.issuer}</p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Skills */}
      <section className="section">
        {/* Skills */}
<section className="section">
  <div className="container">
    <h2 className="section-title">🛠️ Compétences Techniques</h2>

    <div className={styles.skillsContainer}>
      {/* Programming */}
      <div className="card">
        <h3>Programmation & Algorithmique</h3>
        <div className={styles.skillTags}>
          <span>C </span>
          <span>C++ </span>
          <span>Python </span>
          <span>MATLAB </span>
          <span>SQL </span>
          <span>JavaScript </span>
          <span>POO </span>
        </div>
      </div>

      {/* Embedded Systems */}
      <div className="card">
        <h3>Systèmes Embarqués & Électronique</h3>
        <div className={styles.skillTags}>
          <span>STM32 </span>
          <span>ESP32 </span>
          <span>Arduino </span>
          <span>Raspberry Pi </span>
          <span>Linux </span>
          <span>UART </span>
          <span>SPI </span>
          <span>I2C </span>
        </div>
      </div>

      {/* Design & Simulation */}
      <div className="card">
        <h3>Conception & Simulation</h3>
        <div className={styles.skillTags}>
          <span>Simulink </span>
          <span>PCB Design </span>
          <span>Electronic Circuits </span>
          <span>Signal Processing </span>
        </div>
      </div>

      {/* Software & Web */}
      <div className="card">
        <h3>Développement Logiciel & Web</h3>
        <div className={styles.skillTags}>
          <span>MERN Stack </span>
          <span>React </span>
          <span>Node.js </span>
          <span>Express </span>
          <span>MongoDB </span>
          <span>REST APIs </span>
          <span>Git </span>
        </div>
      </div>
    </div>
  </div>
</section>

      </section>
    </div>
  )
}
