import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const highlightCards = [
  {
    icon: '⚡',
    title: 'Fast Delivery',
    description: 'We ship production-ready software on time, every time.',
  },
  {
    icon: '✔️',
    title: 'Quality First',
    description: 'Rigorous testing and clean code are non-negotiable.',
  },
  {
    icon: '🚀',
    title: 'Innovation Driven',
    description: 'We use the latest tech to give your business an edge.',
  },
];

const previewServices = [
  'Web Development',
  'AI & Machine Learning',
  'UI/UX Design',
];

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '5+', label: 'Years Experience' },
  { value: '30+', label: 'Happy Clients' },
  { value: '6', label: 'Service Areas' },
];

// Home page hero and overview sections for KTech website
const Home: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.title = "KTech | Pakistan's Premier Software House";
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const glow = glowRef.current;

    if (!hero || !glow) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const left = e.clientX - rect.left;
      const top = e.clientY - rect.top;
      glow.style.left = `${left}px`;
      glow.style.top = `${top}px`;
    };

    hero.addEventListener('mousemove', handleMouseMove);

    return () => {
      hero.removeEventListener('mousemove', handleMouseMove);
    };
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
    <main>
      <section className={styles.heroSection} ref={heroRef}>
        <div className={styles.heroGlow} ref={glowRef} />
        <div className={styles.heroContent}>
          <span className={`${styles.badge} ${styles.fadeUp} ${styles.delay1}`}>
            Pakistan's Premier Software House
          </span>

          <h1 className={`${styles.title} ${styles.fadeUp} ${styles.delay2}`}>
            We Build Software That <span className={styles.titleAccent}>Scales</span>
          </h1>

          <p className={`${styles.subtitle} ${styles.fadeUp} ${styles.delay3}`}>
            KTech is a full-service software house delivering web, mobile, AI, and cloud
            solutions for ambitious businesses.
          </p>

          <div className={`${styles.buttonGroup} ${styles.fadeUp} ${styles.delay4}`}>
            <Link className={styles.primaryButton} to="/portfolio">
              View Our Work
            </Link>
            <Link className={styles.secondaryButton} to="/contact">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.whatWeDo}>
        <div className={`${styles.sectionHeader} reveal`}>
          <p className={styles.sectionLabel}>What We Do</p>
          <h2 className={styles.sectionTitle}>Helping teams move faster and stay ahead.</h2>
        </div>

        <div className={`${styles.cardsGrid} reveal`}>
          {highlightCards.map((card, index) => (
            <article
              key={card.title}
              className={`${styles.highlightCard} reveal ${
                index === 1 ? 'revealDelay1' : index === 2 ? 'revealDelay2' : ''
              }`}
            >
              <div className={styles.cardIcon}>{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.servicesPreview}>
        <div className={`${styles.sectionHeader} reveal`}>
          <p className={styles.sectionLabel}>Our Services</p>
          <h2 className={styles.sectionTitle}>Everything You Need, Under One Roof</h2>
        </div>

        <div className={`${styles.serviceCards} reveal`}>
          {previewServices.map((service, index) => (
            <article
              key={service}
              className={`${styles.serviceCard} reveal ${
                index === 1 ? 'revealDelay1' : index === 2 ? 'revealDelay2' : ''
              }`}
            >
              <span className={styles.serviceIcon}>✓</span>
              <h3>{service}</h3>
              <p>Expert support for end-to-end delivery and product growth.</p>
            </article>
          ))}
        </div>

        <Link className={styles.seeAllBtn} to="/services">
          See All Services
        </Link>
      </section>

      <section className={styles.statsBar}>
        {stats.map((item) => (
          <div key={item.label} className={styles.statItem}>
            <span className={styles.statValue}>{item.value}</span>
            <span className={styles.statLabel}>{item.label}</span>
          </div>
        ))}
      </section>

      <section className={`${styles.ctaBanner} reveal`}>
        <div className={styles.ctaBannerInner}>
          <div className={styles.ctaContent}>
            <div>
              <p className={styles.ctaLabel}>Ready to Build Something Great?</p>
              <p className={styles.ctaText}>Let's talk about your project. No commitment needed.</p>
            </div>
            <Link className={styles.ctaButton} to="/contact">
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
