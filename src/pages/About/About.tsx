import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './About.module.css';

// Team members data
const TEAM = [
  {
    name: 'Ali Hassan',
    title: 'CEO & Co-founder',
    bio: 'Co-founder with 12+ years building scalable web platforms and leading client strategy.',
    initials: 'AH',
  },
  {
    name: 'Sara Khan',
    title: 'CTO & Lead Engineer',
    bio: 'Technical lead focused on architecture, performance, and developer experience.',
    initials: 'SK',
  },
  {
    name: 'Ahmed Raza',
    title: 'Head of Design',
    bio: 'Design lead crafting product experiences that are clear, usable, and brand-aligned.',
    initials: 'AR',
  },
];

// Animation presets
const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] as const }
};

// About page — full, self-contained component
const About: React.FC = () => {
  useEffect(() => {
    document.title = 'KTech | About Us';
  }, []);

  return (
    <main className={`${styles.container} ${styles.pageTopSpacer}`}>
      {/* Page Hero */}
      <motion.section className={styles.hero} {...fadeUp}>
        <div className={styles.heroInner}>
          <h1 className={styles.title}>Who We Are</h1>
          <p className={styles.subtitle}>
            A team of engineers, designers, and strategists building software that matters.
          </p>
        </div>
      </motion.section>

      {/* Our Story */}
      <section className={styles.story}>
        <motion.div className={styles.storyText} {...fadeUp}>
          <h2 className={styles.sectionTitle}>Our Story</h2>
          <p>
            KTech was founded to help businesses in Pakistan and across the region transform
            digitally. We started as a small group of engineers who saw a gap between technical
            execution and business outcomes — we set out to close that gap by partnering with
            clients to deliver measurable value.
          </p>

          <p>
            Today, we combine deep technical expertise with product thinking and industry
            experience to deliver solutions that scale. From early-stage startups to growing
            enterprises, our approach focuses on pragmatic engineering, clear roadmaps, and
            continuous delivery.
          </p>
        </motion.div>

        <motion.div className={styles.storyVisual} {...fadeUp}>
          <div className={styles.visualBox}>
            <blockquote className={styles.quote}>
              "Building durable software requires equal parts craftsmanship and customer focus."
            </blockquote>
          </div>
        </motion.div>
      </section>

      {/* Our Values */}
      <motion.section className={styles.values} {...fadeUp}>
        <h2 className={styles.sectionTitle}>Our Values</h2>
        <div className={styles.valuesGrid}>
          <article className={styles.valueCard}>
            <div className={styles.valueIcon}>💡</div>
            <div>
              <h3 className={styles.valueTitle}>Innovation</h3>
              <p className={styles.valueText}>
                We embrace new technologies and creative thinking to deliver competitive
                advantage for our clients.
              </p>
            </div>
          </article>

          <article className={styles.valueCard}>
            <div className={styles.valueIcon}>✅</div>
            <div>
              <h3 className={styles.valueTitle}>Quality</h3>
              <p className={styles.valueText}>
                We take pride in clean, reliable, and scalable code backed by thorough testing.
              </p>
            </div>
          </article>

          <article className={styles.valueCard}>
            <div className={styles.valueIcon}>🤝</div>
            <div>
              <h3 className={styles.valueTitle}>Partnership</h3>
              <p className={styles.valueText}>
                We treat every client as a long-term partner and focus on shared success.
              </p>
            </div>
          </article>

          <article className={styles.valueCard}>
            <div className={styles.valueIcon}>🔍</div>
            <div>
              <h3 className={styles.valueTitle}>Transparency</h3>
              <p className={styles.valueText}>
                Clear communication and predictable delivery at every stage of the project.
              </p>
            </div>
          </article>
        </div>
      </motion.section>

      {/* Our Team */}
      <motion.section className={styles.team} {...fadeUp}>
        <h2 className={styles.sectionTitle}>Our Team</h2>
        <div className={styles.teamGrid}>
          {TEAM.map((m) => (
            <article key={m.name} className={styles.teamCard}>
              <div className={styles.avatar} aria-hidden>
                {m.initials}
              </div>
              <div className={styles.memberInfo}>
                <h4 className={styles.memberName}>{m.name}</h4>
                <div className={styles.memberTitle}>{m.title}</div>
                <p className={styles.memberBio}>{m.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </motion.section>
    </main>
  );
};

export default About;
