import { faq } from '../../content/landing';
import { links } from '../../lib/config';
import { ButtonLink } from '../ui/ButtonLink';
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
      {links.whatsapp && (
        <div className={styles.contact}>
          <p>¿Te quedó otra duda?</p>
          <ButtonLink href={links.whatsapp} variant="outline"><Icon name="whatsapp" size={20} /> Escribinos por WhatsApp</ButtonLink>
        </div>
      )}
    </Section>
  );
}
