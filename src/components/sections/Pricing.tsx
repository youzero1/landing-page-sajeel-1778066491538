import { useState } from 'react';
import { Check, Zap } from 'lucide-react';
import styles from './Pricing.module.css';
import type { PricingPlan } from '@/types';

const plans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    yearlyPrice: 0,
    description: 'Perfect for side projects and early-stage startups.',
    features: [
      '3 projects',
      '5 team members',
      '100 deployments/month',
      'Community support',
      'Basic analytics',
    ],
    cta: 'Start for free',
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 29,
    yearlyPrice: 23,
    description: 'Everything growing teams need to ship with confidence.',
    features: [
      'Unlimited projects',
      '25 team members',
      'Unlimited deployments',
      'AI code reviews',
      'Advanced analytics',
      'Priority support',
      'Custom domains',
    ],
    cta: 'Start free trial',
    highlighted: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 99,
    yearlyPrice: 79,
    description: 'Advanced security and compliance for large organizations.',
    features: [
      'Unlimited everything',
      'SSO & SAML',
      'SOC 2 compliance',
      'SLA guarantee',
      'Dedicated support',
      'Custom integrations',
      'Audit logs',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Pricing</span>
          <h2 className={styles.title}>Simple, transparent pricing</h2>
          <p className={styles.subtitle}>No hidden fees. No surprises. Start free and scale as you grow.</p>
          <div className={styles.toggle}>
            <span className={!yearly ? styles.toggleActive : styles.toggleLabel}>Monthly</span>
            <button
              className={`${styles.toggleBtn} ${yearly ? styles.toggleBtnActive : ''}`}
              onClick={() => setYearly(!yearly)}
              aria-label="Toggle billing period"
            >
              <span className={styles.toggleThumb} />
            </button>
            <span className={yearly ? styles.toggleActive : styles.toggleLabel}>
              Yearly
              <span className={styles.saveBadge}>Save 20%</span>
            </span>
          </div>
        </div>

        <div className={styles.grid}>
          {plans.map((plan) => (
            <div key={plan.id} className={`${styles.card} ${plan.highlighted ? styles.cardHighlight : ''}`}>
              {plan.highlighted && (
                <div className={styles.popularBadge}>
                  <Zap size={12} />
                  Most popular
                </div>
              )}
              <div className={styles.planName}>{plan.name}</div>
              <div className={styles.priceRow}>
                <span className={styles.currency}>$</span>
                <span className={styles.price}>{yearly ? plan.yearlyPrice : plan.price}</span>
                <span className={styles.period}>/mo</span>
              </div>
              <p className={styles.planDesc}>{plan.description}</p>
              <ul className={styles.features}>
                {plan.features.map((f) => (
                  <li key={f} className={styles.feature}>
                    <Check size={15} className={styles.checkIcon} />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`${styles.cta} ${plan.highlighted ? styles.ctaHighlight : styles.ctaDefault}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
