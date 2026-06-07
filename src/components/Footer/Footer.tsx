import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Contact', path: '/contact' },
];

const services = [
  'Web Development',
  'Mobile Apps',
  'AI & Machine Learning',
  'Cloud & DevOps',
  'Enterprise Software',
  'UI/UX Design',
];

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandColumn}>
          <div className={styles.logo}>
            KTech
          </div>
          <p className={styles.tagline}>Building tomorrow's software, today.</p>
        </div>

        <div className={styles.linkColumns}>
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Quick Links</h3>
            <ul className={styles.list}>
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Services</h3>
            <ul className={styles.list}>
              {services.map((service) => (
                <li key={service} className={styles.textItem}>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Contact</h3>
            <address className={styles.contactDetails}>
              <p>hello@ktech.com</p>
              <p>+1 (555) 013-8247</p>
              <p>San Diego, CA</p>
            </address>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>© 2025 KTech. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
