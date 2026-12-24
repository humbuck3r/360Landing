import { faq } from '../../content/landing';
import { links } from '../../lib/config';
import { ButtonLink } from '../ui/ButtonLink';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Faq.module.css';

export function Faq() {
  return (
    <Section id="preguntas" className={styles.content}>
      <h2 className={styles.title}>Preguntas frecuentes</h2>
      <div className={styles.list}>
        {faq.map((item, index) => (
          <details key={item.question} open={index === 0} className={styles.item}>
            <summary>{item.question}<Icon name="chevron" size={20} /></summary>
            <p className={styles.answer}>{item.answer}</p>
          </details>
        ))}
      </div>
      {links.whatsapp && (
        <div className={styles.contact}>
          <p>¿Te quedó otra duda?</p>
          <ButtonLink href={links.whatsapp} variant="dark"><Icon name="whatsapp" size={20} /> Escribinos por WhatsApp</ButtonLink>
        </div>
      )}
    </Section>
  );
}
