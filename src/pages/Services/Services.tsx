import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IconCode, IconDeviceMobile, IconBrain, IconCloud, IconBuildingFactory2, IconPalette } from '@tabler/icons-react';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import styles from './Services.module.css';

// Services data — exact 6 services required by the brief
const SERVICES = [
  {
    icon: <IconCode size={20} strokeWidth={1.5} aria-hidden="true" />,
    title: 'Web Development',
    description: 'Full-stack web applications built for performance and scale.',
    features: ['React & Next.js', 'REST & GraphQL APIs', 'Cloud Deployment', 'Performance Optimization'],
  },
  {
    icon: <IconDeviceMobile size={20} strokeWidth={1.5} aria-hidden="true" />,
    title: 'Mobile Apps',
    description: 'Native and cross-platform apps for iOS and Android.',
    features: ['React Native', 'iOS & Android', 'App Store Publishing', 'Push Notifications'],
  },
  {
    icon: <IconBrain size={20} strokeWidth={1.5} aria-hidden="true" />,
    title: 'AI & Machine Learning',
    description: 'Custom AI solutions that automate and optimize your operations.',
    features: ['Custom ML Models', 'NLP & Chatbots', 'Data Pipelines', 'Model Deployment'],
  },
  {
    icon: <IconCloud size={20} strokeWidth={1.5} aria-hidden="true" />,
    title: 'Cloud & DevOps',
    description: 'Scalable infrastructure and automated deployment pipelines.',
    features: ['AWS / Azure / GCP', 'CI/CD Pipelines', 'Docker & Kubernetes', '24/7 Monitoring'],
  },
  {
    icon: <IconBuildingFactory2 size={20} strokeWidth={1.5} aria-hidden="true" />,
    title: 'Enterprise Software',
    description: 'Custom business systems built for your exact workflow.',
    features: ['ERP & CRM Systems', 'Workflow Automation', 'System Integration', 'Legacy Modernization'],
  },
  {
    icon: <IconPalette size={20} strokeWidth={1.5} aria-hidden="true" />,
    title: 'UI/UX Design',
    description: 'User-centered design that converts visitors into customers.',
    features: ['User Research', 'Wireframing & Prototyping', 'Design Systems', 'Usability Testing'],
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const itemVariants = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.45, ease: [0.25, 1, 0.5, 1] as const },
};

const Services: React.FC = () => {
  useEffect(() => {
    document.title = 'KTech | Our Services';
  }, []);

  return (
    <main className={`${styles.container} ${styles.pageTopSpacer}`}>
      {/* Page Hero */}
      <motion.section 
        className={styles.hero}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      >
        <div className={styles.heroInner}>
          <h1 className={styles.title}>What We Do</h1>
          <p className={styles.subtitle}>End-to-end software solutions tailored to your goals.</p>
        </div>
      </motion.section>

      {/* Services Grid */}
      <section className={styles.gridSection}>
        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {SERVICES.map((s) => (
            <motion.div
              key={s.title}
              variants={itemVariants}
              initial="initial"
              whileInView="whileInView"
              viewport={itemVariants.viewport}
              transition={itemVariants.transition}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              <ServiceCard
                icon={s.icon}
                title={s.title}
                description={s.description}
                features={s.features}
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className={styles.ctaWrap}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
        >
          <p className={styles.ctaText}>Have a project in mind? Let's discuss it.</p>
          <Link to="/contact" className={styles.ctaButton}>
            Start a Conversation
          </Link>
        </motion.div>
      </section>
    </main>
  );
};

export default Services;
