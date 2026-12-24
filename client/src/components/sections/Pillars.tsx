import { pillars } from '../../content/landing';
import { Eyebrow } from '../ui/Eyebrow';
import { Section } from '../ui/Section';
import styles from './Pillars.module.css';

export function Pillars() {
  return (
    <Section id="metodo" tone="soft">
      <Eyebrow>El Método 360°</Eyebrow>
      <h2 className={styles.title}>Tres pilares para volverte empleable</h2>
      <ol className={styles.steps} data-reveal="wait">
        {pillars.map((pillar, index) => (
          <li key={pillar.title} className={styles.step}>
            <span className={styles.number}>0{index + 1}</span>
            <div>
              <h3 className={styles.name}>{pillar.title}</h3>
              <p className={styles.text}>{pillar.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
