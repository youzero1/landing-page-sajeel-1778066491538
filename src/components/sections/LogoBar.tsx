import styles from './LogoBar.module.css';

const logos = [
  'Vercel', 'Stripe', 'Linear', 'Notion', 'Figma', 'GitHub', 'Slack', 'Loom',
];

export default function LogoBar() {
  return (
    <section className={styles.section}>
      <p className={styles.label}>Trusted by teams at the world&apos;s best companies</p>
      <div className={styles.track}>
        {[...logos, ...logos].map((name, i) => (
          <div key={`${name}-${i}`} className={styles.logo}>{name}</div>
        ))}
      </div>
    </section>
  );
}
