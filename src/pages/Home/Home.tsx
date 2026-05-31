import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

// Home page hero section for KTech website
const Home: React.FC = () => {
  return (
    <main className={styles.heroSection}>
      <div className={styles.heroContent}>
        <span className={styles.badge}>Pakistan's Premier Software House</span>

        <h1 className={styles.title}>We Build Software That Scales</h1>

        <p className={styles.subtitle}>
          KTech is a full-service software house delivering web, mobile, AI, and cloud
          solutions for ambitious businesses.
        </p>

        <div className={styles.buttonGroup}>
          <Link className={styles.primaryButton} to="/portfolio">
            View Our Work
          </Link>
          <Link className={styles.secondaryButton} to="/contact">
            Get In Touch
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Home;
