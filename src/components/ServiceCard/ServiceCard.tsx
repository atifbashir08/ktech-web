import React from 'react';
import { motion } from 'framer-motion';
import { IconCode } from '@tabler/icons-react';
import styles from './ServiceCard.module.css';

// Props for the ServiceCard component
interface ServiceCardProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  className?: string;
}

// ServiceCard — reusable card showing a service summary
const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, features, className }) => {
  return (
    <motion.article 
      className={`${styles.card} ${className ?? ''}`.trim()}
      whileHover={{ y: -6, transition: { duration: 0.2, ease: [0.25, 1, 0.5, 1] } }}
      whileTap={{ y: 0 }}
    >
      <div className={styles.iconContainer} aria-hidden="true">
        {icon ? icon : <IconCode size={24} strokeWidth={1.5} />}
      </div>
      
      <h3 className={styles.title}>{title}</h3>

      <p className={styles.description}>{description}</p>

      <ul className={styles.features}>
        {features.map((f) => (
          <li key={f} className={styles.featureItem}>
            • {f}
          </li>
        ))}
      </ul>
    </motion.article>
  );
};

export default ServiceCard;
