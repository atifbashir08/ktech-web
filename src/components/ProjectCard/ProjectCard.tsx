import React from 'react';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  title: string;
  client: string;
  category: string;
  description: string;
  color?: string; // accent color for the card
  className?: string;
}

// Simple project card component used on Portfolio page
const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  client,
  category,
  description,
  color = '#0ea5e9',
  className,
}) => {
  return (
    <article className={`${styles.card} ${className ?? ''}`.trim()} style={{ borderTopColor: color }}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <span className={styles.badge}>{category}</span>
      </div>

      <div className={styles.meta}>
        <span className={styles.client}>{client}</span>
      </div>

      <p className={styles.description}>{description}</p>

      <div className={styles.actions}>
        <a href="#" className={styles.caseButton} aria-label={`View case study for ${title}`}>
          View Case Study
        </a>
      </div>
    </article>
  );
};

export default ProjectCard;
