import React, { useEffect } from 'react';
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

// About page — full, self-contained component
const About: React.FC = () => {
  useEffect(() => {
    document.title = 'KTech | About Us';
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
          <h1 className={styles.title}>Who We Are</h1>
          <p className={styles.subtitle}>
            A team of engineers, designers, and strategists building software that matters.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className={styles.story}>
        <div className={`${styles.storyText} reveal`}>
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
        </div>

        <div className={styles.storyVisual}>
          <div className={styles.visualBox}>
            <blockquote className={styles.quote}>
              "Building durable software requires equal parts craftsmanship and customer focus."
            </blockquote>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className={styles.values}>
        <h2 className={`${styles.sectionTitle} reveal`}>Our Values</h2>
        <div className={`${styles.valuesGrid} reveal`}>
          <article className={`${styles.valueCard} reveal`}>
            <div className={styles.valueIcon}>💡</div>
            <h3 className={styles.valueTitle}>Innovation</h3>
            <p className={styles.valueText}>
              We embrace new technologies and creative thinking to deliver competitive
              advantage for our clients.
            </p>
          </article>

          <article className={`${styles.valueCard} reveal revealDelay1`}>
            <div className={styles.valueIcon}>✅</div>
            <h3 className={styles.valueTitle}>Quality</h3>
            <p className={styles.valueText}>
              We take pride in clean, reliable, and scalable code backed by thorough testing.
            </p>
          </article>

          <article className={`${styles.valueCard} reveal revealDelay2`}>
            <div className={styles.valueIcon}>🤝</div>
            <h3 className={styles.valueTitle}>Partnership</h3>
            <p className={styles.valueText}>
              We treat every client as a long-term partner and focus on shared success.
            </p>
          </article>

          <article className={`${styles.valueCard} reveal revealDelay3`}>
            <div className={styles.valueIcon}>🔍</div>
            <h3 className={styles.valueTitle}>Transparency</h3>
            <p className={styles.valueText}>
              Clear communication and predictable delivery at every stage of the project.
            </p>
          </article>
        </div>
      </section>

      {/* Our Team */}
      <section className={styles.team}>
        <h2 className={`${styles.sectionTitle} reveal`}>Our Team</h2>
        <div className={`${styles.teamGrid} reveal`}>
          {TEAM.map((m, index) => (
            <article
              key={m.name}
              className={`${styles.teamCard} reveal ${
                index === 1 ? 'revealDelay1' : index === 2 ? 'revealDelay2' : ''
              }`}
            >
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
      </section>
    </main>
  );
};

export default About;
