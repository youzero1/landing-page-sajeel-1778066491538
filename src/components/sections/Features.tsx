import { Zap, Shield, GitBranch, BarChart2, Globe, Code2 } from 'lucide-react';
import styles from './Features.module.css';

type FeatureCard = {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlight?: boolean;
};

const features: FeatureCard[] = [
  {
    icon: <Zap size={22} />,
    title: 'Lightning Deployments',
    description: 'Ship to production in seconds with our optimized build pipeline. Zero downtime, always.',
    highlight: true,
  },
  {
    icon: <GitBranch size={22} />,
    title: 'Smart Code Reviews',
    description: 'AI-powered pull request analysis catches bugs and performance issues before they hit production.',
  },
  {
    icon: <Shield size={22} />,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified with end-to-end encryption, SSO, and granular access controls.',
  },
  {
    icon: <BarChart2 size={22} />,
    title: 'Real-Time Analytics',
    description: 'Gain deep insights into your team velocity, code quality, and deployment health.',
  },
  {
    icon: <Globe size={22} />,
    title: 'Global Edge Network',
    description: 'Deploy to 50+ edge regions worldwide for sub-50ms response times anywhere on the planet.',
  },
  {
    icon: <Code2 size={22} />,
    title: 'Powerful CLI & API',
    description: 'Automate everything with our full-featured CLI and REST/GraphQL APIs with rich SDKs.',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Features</span>
          <h2 className={styles.title}>Everything your team needs</h2>
          <p className={styles.subtitle}>
            Stop stitching together a dozen tools. Lumina brings your entire development workflow under one roof.
          </p>
        </div>
        <div className={styles.grid}>
          {features.map((f) => (
            <div key={f.title} className={`${styles.card} ${f.highlight ? styles.cardHighlight : ''}`}>
              <div className={styles.iconWrap}>{f.icon}</div>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
