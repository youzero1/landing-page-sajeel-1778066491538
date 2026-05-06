import { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import styles from './Navbar.module.css';
import type { NavItem } from '@/types';

const navItems: NavItem[] = [
  { label: 'Features', href: '#features' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <a href="/" className={styles.logo}>
          <Zap size={22} className={styles.logoIcon} />
          <span className={styles.logoText}>Lumina</span>
        </a>

        <nav className={styles.desktopNav}>
          {navItems.map((item) => (
            <button
              key={item.label}
              className={styles.navLink}
              onClick={() => handleNavClick(item.href)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className={styles.actions}>
          <button className={styles.btnGhost}>Sign in</button>
          <button className={styles.btnPrimary}>Get started</button>
        </div>

        <button
          className={styles.mobileToggle}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className={styles.mobileMenu}>
          {navItems.map((item) => (
            <button
              key={item.label}
              className={styles.mobileNavLink}
              onClick={() => handleNavClick(item.href)}
            >
              {item.label}
            </button>
          ))}
          <div className={styles.mobileActions}>
            <button className={styles.btnGhost}>Sign in</button>
            <button className={styles.btnPrimary}>Get started</button>
          </div>
        </div>
      )}
    </header>
  );
}
