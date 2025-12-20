'use client'

import { useState } from 'react'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project }) {
  const {
    image,
    title = 'Untitled Project',
    category = '',
    year = '',
    description = '',
    technologies = [],
  } = project || {}

  // State to handle fallback image
  const [imgSrc, setImgSrc] = useState(image || '')

  return (
    <div className={styles.projectCard}>
      <div className={styles.projectImage}>
        <img
          src={imgSrc || `https://via.placeholder.com/400x250/667eea/ffffff?text=${encodeURIComponent(title)}`}
          alt={title}
          onError={() =>
            setImgSrc(
              `https://via.placeholder.com/400x250/667eea/ffffff?text=${encodeURIComponent(title)}`
            )
          }
        />

        <div className={styles.projectOverlay}>
          <span className={styles.projectCategory}>{category}</span>
        </div>
      </div>

      <div className={styles.projectContent}>
        <div className={styles.projectHeader}>
          <h3 className={styles.projectTitle}>{title}</h3>
          <span className={styles.projectYear}>{year}</span>
        </div>

        <p className={styles.projectDescription}>{description}</p>

        <div className={styles.projectTechnologies}>
          {technologies.map((tech, index) => (
            <span key={index} className={styles.techTag}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
