import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import styles from './Services.module.css';

// Services data — exact 6 services required by the brief
const SERVICES = [
  {
    icon: '🌐',
    title: 'Web Development',
    description: 'Full-stack web applications built for performance and scale.',
    features: ['React & Next.js', 'REST & GraphQL APIs', 'Cloud Deployment', 'Performance Optimization'],
  },
  {
    icon: '📱',
    title: 'Mobile Apps',
    description: 'Native and cross-platform apps for iOS and Android.',
    features: ['React Native', 'iOS & Android', 'App Store Publishing', 'Push Notifications'],
  },
  {
    icon: '🤖',
    title: 'AI & Machine Learning',
    description: 'Custom AI solutions that automate and optimize your operations.',
    features: ['Custom ML Models', 'NLP & Chatbots', 'Data Pipelines', 'Model Deployment'],
  },
  {
    icon: '☁️',
    title: 'Cloud & DevOps',
    description: 'Scalable infrastructure and automated deployment pipelines.',
    features: ['AWS / Azure / GCP', 'CI/CD Pipelines', 'Docker & Kubernetes', '24/7 Monitoring'],
  },
  {
    icon: '🏢',
    title: 'Enterprise Software',
    description: 'Custom business systems built for your exact workflow.',
    features: ['ERP & CRM Systems', 'Workflow Automation', 'System Integration', 'Legacy Modernization'],
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    description: 'User-centered design that converts visitors into customers.',
    features: ['User Research', 'Wireframing & Prototyping', 'Design Systems', 'Usability Testing'],
  },
];

const Services: React.FC = () => {
  useEffect(() => {
    document.title = 'KTech | Our Services';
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

  return (
    <main className={`${styles.container} ${styles.pageTopSpacer}`}>
      {/* Page Hero */}
      <section className={styles.hero}>
        <div className={`${styles.heroInner} reveal`}>
          <h1 className={styles.title}>What We Do</h1>
          <p className={styles.subtitle}>End-to-end software solutions tailored to your goals.</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className={styles.gridSection}>
        <div className={`${styles.grid} reveal`}>
          {SERVICES.map((s, index) => (
            <ServiceCard
              key={s.title}
              icon={s.icon}
              title={s.title}
              description={s.description}
              features={s.features}
              className={`reveal ${
                index === 1 ? 'revealDelay1' : index === 2 ? 'revealDelay2' : index === 3 ? 'revealDelay3' : ''
              }`}
            />
          ))}
        </div>

        <div className={`${styles.ctaWrap} reveal`}>
          <p className={styles.ctaText}>Have a project in mind? Let's discuss it.</p>
          <Link to="/contact" className={styles.ctaButton}>
            Start a Conversation
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Services;
