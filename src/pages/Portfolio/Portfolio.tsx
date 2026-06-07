import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ProjectCard from '../../components/ProjectCard/ProjectCard';
import styles from './Portfolio.module.css';

type Category =
  | 'All'
  | 'Web Development'
  | 'Mobile Apps'
  | 'AI & ML'
  | 'Cloud & DevOps'
  | 'Enterprise Software'
  | 'UI/UX Design';

interface Project {
  title: string;
  client: string;
  category: Category;
  description: string;
  color: string;
}

const PROJECTS: Project[] = [
  {
    title: 'RetailEdge Platform',
    client: 'Retail Industry',
    category: 'Web Development',
    description:
      'A high-performance e-commerce platform with real-time inventory and multi-vendor support.',
    color: '#00b4d8',
  },
  {
    title: 'FleetTrack Mobile',
    client: 'Logistics Company',
    category: 'Mobile Apps',
    description:
      'A cross-platform fleet management app with GPS tracking and driver communication tools.',
    color: '#06d6a0',
  },
  {
    title: 'DemandAI',
    client: 'FMCG Company',
    category: 'AI & ML',
    description:
      'ML-powered demand forecasting tool that reduced overstock by 34%.',
    color: '#7b2d8b',
  },
  {
    title: 'FinCloud Migration',
    client: 'Fintech Startup',
    category: 'Cloud & DevOps',
    description:
      'Full cloud migration to AWS with zero-downtime deployment pipeline.',
    color: '#ff6b35',
  },
  {
    title: 'OperaERP',
    client: 'Manufacturing Firm',
    category: 'Enterprise Software',
    description:
      'Custom ERP system covering procurement, production, and HR modules.',
    color: '#ffd166',
  },
  {
    title: 'HealthUI Design System',
    client: 'Healthcare Startup',
    category: 'UI/UX Design',
    description:
      'A complete design system with 80+ components for a health platform.',
    color: '#ef476f',
  },
];

const CATEGORIES: Category[] = [
  'All',
  'Web Development',
  'Mobile Apps',
  'AI & ML',
  'Cloud & DevOps',
  'Enterprise Software',
  'UI/UX Design',
];

const Portfolio: React.FC = () => {
  useEffect(() => {
    document.title = 'KTech | Our Work';
  }, []);

  const [active, setActive] = useState<Category>('All');

  const filtered = useMemo(() => {
    if (active === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === active);
  }, [active]);

  return (
    <main className={`${styles.container} ${styles.pageTopSpacer}`}>
      {/* Hero */}
      <motion.section 
        className={styles.hero}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      >
        <div className={styles.heroInner}>
          <h1 className={styles.title}>Our Work</h1>
          <p className={styles.subtitle}>A selection of projects we're proud of.</p>
        </div>
      </motion.section>

      {/* Filters */}
      <motion.section 
        className={styles.filters}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      >
        <div className={styles.filterGroup} role="tablist" aria-label="Project categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterButton} ${active === cat ? styles.active : ''}`}
              onClick={() => setActive(cat)}
              aria-pressed={active === cat}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.section>

      {/* Grid */}
      <section className={styles.gridSection}>
        <motion.div className={styles.grid} layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                layout
                className={styles.cardWrapper}
              >
                <ProjectCard
                  title={p.title}
                  client={p.client}
                  category={p.category}
                  description={p.description}
                  color={p.color}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </main>
  );
};

export default Portfolio;
