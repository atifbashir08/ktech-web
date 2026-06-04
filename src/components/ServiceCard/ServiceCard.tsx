import React from 'react';
import styles from './ServiceCard.module.css';

// Props for the ServiceCard component
interface ServiceCardProps {
  icon: string; // emoji or small icon
  title: string;
  description: string;
  features: string[];
  className?: string;
}

// ServiceCard — reusable card showing a service summary
const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, features, className }) => {
  return (
    <article className={`${styles.card} ${className ?? ''}`.trim()}>
      <div className={styles.header}>
        <div className={styles.icon} aria-hidden>
          {icon}
        </div>
        <h3 className={styles.title}>{title}</h3>
      </div>

      <p className={styles.description}>{description}</p>

      <ul className={styles.features}>
        {features.map((f) => (
          <li key={f} className={styles.featureItem}>
            • {f}
          </li>
        ))}
      </ul>
    </article>
  );
};

export default ServiceCard;
