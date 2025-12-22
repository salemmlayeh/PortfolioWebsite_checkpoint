import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: '💼', href: '', label: 'LinkedIn' },
    { icon: '💻', href: '', label: 'GitHub' },
    { icon: '📧', href: 'mailto:salemmlayeh22@gmail.com', label: 'Email' }
  ]

  const quickLinks = [
    { href: '/', label: 'Accueil' },
    { href: '/about', label: 'À Propos' },
    { href: '/projects', label: 'Projets' },
    { href: '/contact', label: 'Contact' }
  ]

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          {/* About Section */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Salem Amine Mlayeh</h3>
            <p className={styles.footerDescription}>
             Étudiant en Génie Électrique et Automatisation
Passionné par l’intelligence artificielle,machine learning, les systèmes embarqués, l’automatique et les systèmes électriques et électroniques
            </p>
            <div className={styles.socialLinks}>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Navigation</h3>
            <ul className={styles.footerLinks}>
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>Contact</h3>
            <ul className={styles.contactInfo}>
              <li>📧 salemmlayeh22@gmail.com</li>
              <li>📱 (+216) 93008345</li>
              <li>📍 gabes, Tunisie</li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; {currentYear} Salem Amine Mlayeh. Tous droits réservés.</p>
          <p>Développé avec ❤️ et Next.js</p>
        </div>
      </div>
    </footer>
  )
}