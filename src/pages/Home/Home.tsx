import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { IconBolt, IconShieldCheck, IconRocket, IconCode, IconBrain, IconPalette } from '@tabler/icons-react';
import styles from './Home.module.css';

// ─── Data ────────────────────────────────────────────────────────────────────
  
const highlightCards: { icon: React.ReactNode; title: string; description: string }[] = [
  {
    icon: <IconBolt size={20} strokeWidth={1.5} aria-hidden="true" />,
    title: 'Fast Delivery',
    description:
      'Production-ready software shipped on time, every time — no exceptions.',
  },
  {
    icon: <IconShieldCheck size={20} strokeWidth={1.5} aria-hidden="true" />,
    title: 'Quality First',
    description:
      "Rigorous testing and clean code are not optional extras — they're the baseline.",
  },
  {
    icon: <IconRocket size={20} strokeWidth={1.5} aria-hidden="true" />,
    title: 'Innovation Driven',
    description:
      'We use the latest tech to give your business a measurable competitive edge.',
  },
];

const previewServices: { icon: React.ReactNode; label: string; description: string }[] = [
  {
    icon: <IconCode size={20} strokeWidth={1.5} aria-hidden="true" />,
    label: 'Web Development',
    description: 'Full-stack web apps built to scale from day one.',
  },
  {
    icon: <IconBrain size={20} strokeWidth={1.5} aria-hidden="true" />,
    label: 'AI & Machine Learning',
    description: 'Intelligent systems that learn, adapt, and deliver value.',
  },
  {
    icon: <IconPalette size={20} strokeWidth={1.5} aria-hidden="true" />,
    label: 'UI/UX Design',
    description: 'Interfaces people actually enjoy using.',
  },
];

const stats = [
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 5,  suffix: '+', label: 'Years Experience'   },
  { value: 30, suffix: '+', label: 'Happy Clients'      },
  { value: 6,  suffix: '',  label: 'Service Areas'      },
];

// NOTE: animations are provided inline on motion elements per module CSS rules.

// ─── Count-up hook ────────────────────────────────────────────────────────────

function useCountUp(target: number, duration = 0.6) {
  const [count, setCount] = React.useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / (duration * 1000), 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

// ─── StatItem ────────────────────────────────────────────────────────────────

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(value);
  return (
    <motion.div
      className={styles.statItem}
      whileHover={{ y: -6, transition: { duration: 0.2, ease: [0.25, 1, 0.5, 1] } }}
    >
      <span className={styles.statValue} ref={ref}>
        {count}{suffix}
      </span>
      <span className={styles.statLabel}>{label}</span>
    </motion.div>
  );
}

// ─── Home ─────────────────────────────────────────────────────────────────────

const Home: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);

  // Cursor glow — spring-smoothed
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glowX = useSpring(rawX, { stiffness: 120, damping: 24 });
  const glowY = useSpring(rawY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    document.title = "KTech | Pakistan's Premier Software House";
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      rawX.set(e.clientX - rect.left);
      rawY.set(e.clientY - rect.top);
    };
    hero.addEventListener('mousemove', handleMouseMove);
    return () => hero.removeEventListener('mousemove', handleMouseMove);
  }, [rawX, rawY]);

  // Gradient background orbs — subtle motion
  const orbX = useSpring(0, { stiffness: 15, damping: 30 });
  const orbY = useSpring(0, { stiffness: 15, damping: 30 });
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth  - 0.5) * 30;
      const ny = (e.clientY / window.innerHeight - 0.5) * 20;
      orbX.set(nx);
      orbY.set(ny);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [orbX, orbY]);

  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className={styles.heroSection} ref={heroRef}>

        {/* Animated gradient orbs */}
        <motion.div className={styles.orbA} style={{ x: orbX, y: orbY }} />
        <motion.div
          className={styles.orbB}
          style={{
            x: useTransform(orbX, v => -v * 0.6),
            y: useTransform(orbY, v => -v * 0.6),
          }}
        />

        {/* Grid overlay */}
        <div className={styles.heroGrid} aria-hidden />

        {/* Cursor glow (motion) */}
        <motion.div
          className={styles.heroGlow}
          style={{ left: glowX, top: glowY }}
          aria-hidden
        />

        <div className={styles.heroContent}>
          {/* Badge */}
          <motion.span
            className={styles.badge}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0 * 0.12, ease: [0.25, 1, 0.5, 1] }}
          >
            Pakistan's Premier Software House
          </motion.span>

          {/* Headline */}
          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 * 0.12, ease: [0.25, 1, 0.5, 1] }}
          >
            We Build Software<br />
            That{' '}
            <span className={styles.titleAccent}>Scales</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2 * 0.12, ease: [0.25, 1, 0.5, 1] }}
          >
            KTech is a full-service software house delivering web, mobile, AI,
            and cloud solutions for ambitious businesses.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className={styles.buttonGroup}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 3 * 0.12, ease: [0.25, 1, 0.5, 1] }}
          >
            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              transition={{ duration: 0.12 }}
              style={{ display: 'inline-block', borderRadius: '999px' }}
            >
              <Link className={styles.primaryButton} to="/portfolio">
                View Our Work
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              transition={{ duration: 0.12 }}
              style={{ display: 'inline-block', borderRadius: '999px' }}
            >
              <Link className={styles.secondaryButton} to="/contact">
                Get In Touch
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div className={styles.heroFade} aria-hidden />
      </section>

      {/* ── What We Do ───────────────────────────────────────────────── */}
      <section className={styles.whatWeDo}>
        <div className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>What We Do</p>
          <h2 className={styles.sectionTitle}>
            Helping teams move faster and stay ahead.
          </h2>
        </div>

        <div className={styles.cardsGrid}>
          {highlightCards.map((card, i) => (
            <motion.article
              key={card.title}
              className={styles.highlightCard}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.25, 1, 0.5, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              <div className={styles.cardIcon}>{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ── Services Preview ──────────────────────────────────────────── */}
      <section className={styles.servicesPreview}>
        <div className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>Our Services</p>
          <h2 className={styles.sectionTitle}>
            Everything You Need, Under One Roof
          </h2>
        </div>

        <div className={styles.serviceCards}>
          {previewServices.map((service, i) => (
            <motion.article
              key={service.label}
              className={styles.serviceCard}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.25, 1, 0.5, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              <span className={styles.serviceIcon}>{service.icon}</span>
              <h3>{service.label}</h3>
              <p>{service.description}</p>
            </motion.article>
          ))}
        </div>

        <div className={styles.seeAllWrap}>
          <motion.div
            whileHover={{ y: -2 }}
            whileTap={{ y: 0 }}
            transition={{ duration: 0.12 }}
            style={{ display: 'inline-block' }}
          >
            <Link className={styles.seeAllBtn} to="/services">
              See All Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────────── */}
      <section className={styles.statsBar}>
        {stats.map((item) => (
          <StatItem key={item.label} {...item} />
        ))}
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────── */}
      <motion.section
        className={styles.ctaBanner}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
      >
        <div className={styles.ctaBannerInner}>
          <div className={styles.ctaContent}>
            <div>
              <p className={styles.ctaLabel}>Ready to Build Something Great?</p>
              <p className={styles.ctaText}>
                Let's talk about your project. No commitment needed.
              </p>
            </div>
            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              transition={{ duration: 0.12 }}
              style={{ display: 'inline-block' }}
            >
              <Link className={styles.ctaButton} to="/contact">
                Start a Conversation
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </main>
  );
};

export default Home;
