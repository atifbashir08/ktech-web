import React from 'react';
import { motion } from 'framer-motion';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  title: string;
  client: string;
  category: string;
  description: string;
  color?: string; // no longer used for inline styling, kept for API compatibility if needed
  className?: string;
}

// Simple project card component used on Portfolio page
const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  client,
  category,
  description,
  color,
  className,
}) => {
  return (
    <motion.article 
      className={`${styles.card} ${className ?? ''}`.trim()}
      whileHover={{ y: -6, transition: { duration: 0.2, ease: [0.25, 1, 0.5, 1] } }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
    >
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <span className={styles.categoryBadge}>{category}</span>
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
    </motion.article>
  );
};

export default ProjectCard;
