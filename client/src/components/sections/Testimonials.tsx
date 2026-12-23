import { testimonials } from '../../content/landing';
import { Section } from '../ui/Section';
import styles from './Testimonials.module.css';

export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <Section>
      <h2>Lo que dicen quienes ya lo usaron.</h2>
      <div className={styles.cards}>
        {testimonials.map((item) => (
          <figure key={item.name} className={styles.card}>
            <blockquote>“{item.quote}”</blockquote>
            <figcaption>
              <p className={styles.name}>{item.name}</p>
              <p className={styles.role}>{item.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
