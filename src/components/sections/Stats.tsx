import styles from './Stats.module.css';
import type { Stat } from '@/types';

const stats: Stat[] = [
  { value: '50K+', label: 'Developers' },
  { value: '2B+', label: 'Deployments served' },
  { value: '99.99%', label: 'Uptime SLA' },
  { value: '2.4s', label: 'Average deploy time' },
];

export default function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        {stats.map((s) => (
          <div key={s.label} className={styles.statItem}>
            <span className={styles.value}>{s.value}</span>
            <span className={styles.label}>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
