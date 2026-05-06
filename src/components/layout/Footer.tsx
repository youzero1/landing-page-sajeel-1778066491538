import { Zap, Twitter, Github, Linkedin } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <Zap size={20} className={styles.logoIcon} />
            <span className={styles.logoText}>Lumina</span>
          </div>
          <p className={styles.tagline}>
            Build smarter, ship faster. The all-in-one platform for modern teams.
          </p>
          <div className={styles.socials}>
            <a href="#" aria-label="Twitter" className={styles.socialLink}><Twitter size={18} /></a>
            <a href="#" aria-label="GitHub" className={styles.socialLink}><Github size={18} /></a>
            <a href="#" aria-label="LinkedIn" className={styles.socialLink}><Linkedin size={18} /></a>
          </div>
        </div>

        <div className={styles.links}>
          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Product</h4>
            <ul>
              <li><a href="#" className={styles.link}>Features</a></li>
              <li><a href="#" className={styles.link}>Pricing</a></li>
              <li><a href="#" className={styles.link}>Changelog</a></li>
              <li><a href="#" className={styles.link}>Roadmap</a></li>
            </ul>
          </div>
          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Company</h4>
            <ul>
              <li><a href="#" className={styles.link}>About</a></li>
              <li><a href="#" className={styles.link}>Blog</a></li>
              <li><a href="#" className={styles.link}>Careers</a></li>
              <li><a href="#" className={styles.link}>Press</a></li>
            </ul>
          </div>
          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Legal</h4>
            <ul>
              <li><a href="#" className={styles.link}>Privacy</a></li>
              <li><a href="#" className={styles.link}>Terms</a></li>
              <li><a href="#" className={styles.link}>Cookies</a></li>
              <li><a href="#" className={styles.link}>Security</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright}>
          &copy; {new Date().getFullYear()} Lumina Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
