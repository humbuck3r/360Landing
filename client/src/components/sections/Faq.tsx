import { faq } from '../../content/landing';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Faq.module.css';

export function Faq() {
  return (
    <Section id="preguntas" tone="muted" width="narrow">
      <h2 className={styles.title}>Preguntas frecuentes</h2>
      {faq.map((item) => (
        <details key={item.question} className={styles.item}>
          <summary>{item.question}<Icon name="chevron" /></summary>
          <p className={styles.answer}>{item.answer}</p>
        </details>
      ))}
    </Section>
  );
}
