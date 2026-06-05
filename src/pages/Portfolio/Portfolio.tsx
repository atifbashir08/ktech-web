import React, { useEffect, useMemo, useState } from 'react';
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

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>('[class*="reveal"]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  const [active, setActive] = useState<Category>('All');

  const filtered = useMemo(() => {
    if (active === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === active);
  }, [active]);

  return (
    <main className={`${styles.container} ${styles.pageTopSpacer}`}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={`${styles.heroInner} reveal`}>
          <h1 className={styles.title}>Our Work</h1>
          <p className={styles.subtitle}>A selection of projects we're proud of.</p>
        </div>
      </section>

      {/* Filters */}
      <section className={styles.filters}>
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
      </section>

      {/* Grid */}
      <section className={styles.gridSection}>
        <div className={`${styles.grid} reveal`}>
          {filtered.map((p, index) => (
            <ProjectCard
              key={p.title}
              title={p.title}
              client={p.client}
              category={p.category}
              description={p.description}
              color={p.color}
              className={`reveal ${
                index === 1 ? 'revealDelay1' : index === 2 ? 'revealDelay2' : index === 3 ? 'revealDelay3' : ''
              }`}
            />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Portfolio;
