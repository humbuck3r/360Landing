import { diagnosisSteps } from '../../content/landing';
import { links } from '../../lib/config';
import { ButtonLink } from '../ui/ButtonLink';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Diagnosis.module.css';

/** Agenda de Calendly. Mientras no haya link (VITE_CALENDLY_URL), el diagnóstico se coordina por WhatsApp. */
export function Diagnosis() {
  return (
    <Section id="diagnostico" tone="green" className={styles.content}>
      <div>
        <h2>Agendá tu diagnóstico sin costo</h2>
        <p className={styles.text}>Vemos dónde estás, qué te frena y cuál es tu próximo paso. Sin compromiso de compra.</p>
        <ol className={styles.steps}>
          {diagnosisSteps.map((step, index) => (
            <li key={step.title}>
              <span className={styles.number}>{index + 1}</span>
              <p><strong>{step.title}</strong> · {step.text}</p>
            </li>
          ))}
        </ol>
      </div>
      {links.calendly ? (
        <iframe src={links.calendly} title="Elegí el horario de tu diagnóstico" loading="lazy" className={styles.calendar} />
      ) : (
        <div className={styles.card}>
          <h3>Coordinemos por WhatsApp</h3>
          <p>Contanos tu situación y tu objetivo, y acordamos el horario de tu diagnóstico.</p>
          <ButtonLink href={links.diagnosisWhatsapp}><Icon name="whatsapp" size={20} /> Pedir mi diagnóstico</ButtonLink>
        </div>
      )}
    </Section>
  );
}
