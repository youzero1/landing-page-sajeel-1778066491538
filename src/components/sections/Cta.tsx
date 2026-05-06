import { ArrowRight, Zap } from 'lucide-react';
import styles from './Cta.module.css';

export default function Cta() {
  const handleGetStarted = () => {
    const el = document.querySelector('#pricing');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.glow} />
        <div className={styles.content}>
          <div className={styles.iconWrap}>
            <Zap size={28} />
          </div>
          <h2 className={styles.title}>
            Ready to ship
            <span className={styles.titleGradient}> 10x faster?</span>
          </h2>
          <p className={styles.subtitle}>
            Join 50,000+ developers who already trust Lumina. Set up in minutes, ship in seconds.
          </p>
          <div className={styles.actions}>
            <button className={styles.btnPrimary} onClick={handleGetStarted}>
              Get started for free
              <ArrowRight size={16} />
            </button>
            <button className={styles.btnSecondary}>
              Talk to sales
            </button>
          </div>
          <p className={styles.note}>No credit card required &middot; Free forever plan &middot; Cancel anytime</p>
        </div>
      </div>
    </section>
  );
}
