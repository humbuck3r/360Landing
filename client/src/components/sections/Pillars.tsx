import { pillars } from '../../content/landing';
import { Eyebrow } from '../ui/Eyebrow';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Pillars.module.css';

export function Pillars() {
  return (
    <Section id="metodo">
      <Eyebrow>Los tres pilares del Método 360°</Eyebrow>
      <h2 className={styles.title}>Una metodología para gestionar tu empleabilidad.</h2>
      <ol className={styles.steps} data-reveal="wait">
        {pillars.map((pillar, index) => (
          <li key={pillar.title} className={styles.step}>
            <span className={styles.icon}><Icon name={pillar.icon} size={24} /></span>
            <div>
              <p className={styles.number}>Pilar {index + 1}</p>
              <h3>{pillar.title}</h3>
              <p className={styles.text}>{pillar.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
