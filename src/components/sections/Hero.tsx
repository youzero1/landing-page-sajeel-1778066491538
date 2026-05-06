import { ArrowRight, Play, Star } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  const handleGetStarted = () => {
    const el = document.querySelector('#pricing');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLearnMore = () => {
    const el = document.querySelector('#features');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero}>
      <div className={styles.glow} />
      <div className={styles.grid} />
      <div className={styles.inner}>
        <div className={styles.badge}>
          <Star size={12} className={styles.badgeStar} />
          <span>Trusted by 50,000+ developers worldwide</span>
        </div>

        <h1 className={styles.heading}>
          Build smarter,
          <br />
          <span className={styles.headingGradient}>ship faster</span>
        </h1>

        <p className={styles.subheading}>
          Lumina is the all-in-one platform that gives modern teams everything they need&nbsp;—
          from intelligent code reviews to real-time collaboration and one-click deployments.
        </p>

        <div className={styles.cta}>
          <button className={styles.btnPrimary} onClick={handleGetStarted}>
            Start for free
            <ArrowRight size={16} />
          </button>
          <button className={styles.btnSecondary} onClick={handleLearnMore}>
            <span className={styles.playIcon}><Play size={12} fill="currentColor" /></span>
            See how it works
          </button>
        </div>

        <div className={styles.socialProof}>
          <div className={styles.avatars}>
            {['A', 'B', 'C', 'D', 'E'].map((l) => (
              <div key={l} className={styles.avatar}>{l}</div>
            ))}
          </div>
          <div className={styles.rating}>
            <div className={styles.stars}>
              {[1,2,3,4,5].map((s) => (
                <Star key={s} size={13} fill="var(--color-warning)" color="var(--color-warning)" />
              ))}
            </div>
            <span className={styles.ratingText}><strong>4.9/5</strong> from 2,400+ reviews</span>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.window}>
            <div className={styles.windowBar}>
              <span className={styles.dot} style={{ background: '#ff5f57' }} />
              <span className={styles.dot} style={{ background: '#febc2e' }} />
              <span className={styles.dot} style={{ background: '#28c840' }} />
              <span className={styles.windowTitle}>lumina — dashboard</span>
            </div>
            <div className={styles.windowBody}>
              <div className={styles.codeLines}>
                <div className={styles.codeLine}>
                  <span className={styles.lineNum}>1</span>
                  <span className={styles.keyword}>import</span>
                  <span className={styles.text}> &#123; deploy &#125; </span>
                  <span className={styles.keyword}>from</span>
                  <span className={styles.string}> &apos;@lumina/sdk&apos;</span>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.lineNum}>2</span>
                  <span className={styles.text}>&nbsp;</span>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.lineNum}>3</span>
                  <span className={styles.keyword}>const</span>
                  <span className={styles.variable}> app </span>
                  <span className={styles.text}>= </span>
                  <span className={styles.fn}>deploy</span>
                  <span className={styles.text}>(&#123;</span>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.lineNum}>4</span>
                  <span className={styles.prop}>  target</span>
                  <span className={styles.text}>: </span>
                  <span className={styles.string}>&apos;production&apos;</span>
                  <span className={styles.text}>,</span>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.lineNum}>5</span>
                  <span className={styles.prop}>  region</span>
                  <span className={styles.text}>: </span>
                  <span className={styles.string}>&apos;us-east-1&apos;</span>
                  <span className={styles.text}>,</span>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.lineNum}>6</span>
                  <span className={styles.text}>&#125;)</span>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.lineNum}>7</span>
                  <span className={styles.text}>&nbsp;</span>
                </div>
                <div className={`${styles.codeLine} ${styles.codeLineActive}`}>
                  <span className={styles.lineNum}>8</span>
                  <span className={styles.comment}>// ✓ Deployed in 2.4s</span>
                </div>
              </div>
              <div className={styles.statusChips}>
                <div className={`${styles.chip} ${styles.chipGreen}`}>✓ Build passed</div>
                <div className={`${styles.chip} ${styles.chipBlue}`}>↑ Deployed live</div>
                <div className={`${styles.chip} ${styles.chipPurple}`}>⚡ 99.9% uptime</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
