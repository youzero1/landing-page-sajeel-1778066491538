import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import styles from './Faq.module.css';
import type { FaqItem } from '@/types';

const faqs: FaqItem[] = [
  {
    question: 'How does the free plan work?',
    answer: 'The Starter plan is completely free with no credit card required. You get 3 projects, 5 team members, and 100 deployments per month. Upgrade anytime as your needs grow.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer: 'Yes, you can cancel your subscription at any time. When you cancel, you\'ll retain access to Pro features until the end of your billing period, then your account reverts to the free plan.',
  },
  {
    question: 'What kind of support do you offer?',
    answer: 'Free users get access to our community forums. Pro users get priority email support with a 24-hour response SLA. Enterprise customers receive a dedicated support engineer.',
  },
  {
    question: 'Is Lumina SOC 2 compliant?',
    answer: 'Yes. Lumina is SOC 2 Type II certified. We also support HIPAA-compliant deployments for Enterprise plans. Security documentation is available on request.',
  },
  {
    question: 'How does the AI code review work?',
    answer: 'Our AI analyzes every pull request for bugs, security vulnerabilities, performance issues, and style violations. Reviews are usually completed within 30 seconds and integrate directly with GitHub, GitLab, and Bitbucket.',
  },
  {
    question: 'Can I self-host Lumina?',
    answer: 'Lumina offers a self-hosted option for Enterprise customers. This includes full source access, on-premise deployment, and dedicated onboarding. Contact our sales team for details.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2 className={styles.title}>Frequently asked questions</h2>
          <p className={styles.subtitle}>Can&apos;t find the answer you&apos;re looking for? <a href="#" className={styles.link}>Reach out</a> to our team.</p>
        </div>
        <div className={styles.list}>
          {faqs.map((faq, i) => (
            <div key={i} className={`${styles.item} ${openIndex === i ? styles.itemOpen : ''}`}>
              <button className={styles.question} onClick={() => toggle(i)}>
                <span>{faq.question}</span>
                <span className={styles.icon}>
                  {openIndex === i ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>
              {openIndex === i && (
                <p className={styles.answer}>{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
