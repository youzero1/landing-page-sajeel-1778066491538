import styles from './Testimonials.module.css';
import { Star } from 'lucide-react';
import type { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'NovaTech',
    avatar: 'SC',
    rating: 5,
    quote: 'Lumina cut our deployment time by 80%. We went from hour-long release cycles to shipping in seconds. It\'s transformed how our team works.',
  },
  {
    id: 2,
    name: 'Marcus Williams',
    role: 'Lead Engineer',
    company: 'Streamline',
    avatar: 'MW',
    rating: 5,
    quote: 'The AI code reviews are genuinely impressive. It caught a critical security vulnerability in our payment flow that our entire team missed.',
  },
  {
    id: 3,
    name: 'Priya Patel',
    role: 'VP Engineering',
    company: 'Helios',
    avatar: 'PP',
    rating: 5,
    quote: 'We evaluated 6 platforms before choosing Lumina. The DX is unmatched and the support team is incredibly responsive. Worth every penny.',
  },
  {
    id: 4,
    name: 'Jake Morrison',
    role: 'Founder',
    company: 'Launchpad',
    avatar: 'JM',
    rating: 5,
    quote: 'As a solo founder, Lumina gives me the capabilities of a full DevOps team. I can focus on building features instead of managing infrastructure.',
  },
  {
    id: 5,
    name: 'Anika Rosso',
    role: 'Engineering Manager',
    company: 'Orbit',
    avatar: 'AR',
    rating: 5,
    quote: 'Our team onboarded in under an hour. The GitHub integration is seamless and the analytics dashboard gives us exactly the visibility we needed.',
  },
  {
    id: 6,
    name: 'David Kim',
    role: 'Staff Engineer',
    company: 'Apex Systems',
    avatar: 'DK',
    rating: 5,
    quote: 'The edge network performance is exceptional. Our global users went from 400ms load times to under 40ms. Lumina is the real deal.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 className={styles.title}>Loved by engineering teams</h2>
          <p className={styles.subtitle}>Join thousands of developers who ship with confidence every day.</p>
        </div>
        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.id} className={styles.card}>
              <div className={styles.stars}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={14} fill="var(--color-warning)" color="var(--color-warning)" />
                ))}
              </div>
              <p className={styles.quote}>&ldquo;{t.quote}&rdquo;</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.avatar}</div>
                <div className={styles.authorInfo}>
                  <div className={styles.authorName}>{t.name}</div>
                  <div className={styles.authorRole}>{t.role} at {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
