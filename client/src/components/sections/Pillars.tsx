import { pillars } from '../../content/landing';
import { Eyebrow } from '../ui/Eyebrow';
import { Section } from '../ui/Section';
import styles from './Pillars.module.css';

export function Pillars() {
  return (
    <Section id="metodo">
      <Eyebrow>Los tres pilares del Método 360°</Eyebrow>
      <h2 className={styles.title}>Una metodología para gestionar tu empleabilidad.</h2>
      <div className={styles.cards}>
        {pillars.map((pillar, index) => (
          <article key={pillar.title} className={styles.card}>
            <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
            <div className={styles.line} />
            <h3>{pillar.title}</h3>
            <p className={styles.text}>{pillar.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
