import { useState } from 'react';
import { diagnosisSteps, programs } from '../../content/landing';
import { links, whatsappLink } from '../../lib/config';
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
              <p><strong>{step.title}</strong><br />{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
      {/* data-cta: con la agenda a la vista, la barra fija del celular se esconde. */}
      <div data-cta>
        {links.calendly ? (
          <iframe src={links.calendly} title="Elegí el horario de tu diagnóstico" loading="lazy" className={styles.calendar} />
        ) : (
          <WhatsAppRequest />
        )}
      </div>
    </Section>
  );
}

/** Arma el mensaje de WhatsApp con el momento elegido. */
function WhatsAppRequest() {
  const [moment, setMoment] = useState('');
  const message = `Hola, quiero agendar mi diagnóstico sin costo.${moment && ` Mi momento: ${moment.toLowerCase()} en Oil & Gas.`}`;

  return (
    <div className={styles.card}>
      <fieldset className={styles.moments}>
        <legend>¿En qué momento estás?</legend>
        {programs.map((program) => (
          <label key={program.moment}>
            <input type="radio" name="momento" checked={moment === program.moment} onChange={() => setMoment(program.moment)} />
            {program.moment}
          </label>
        ))}
      </fieldset>
      <ButtonLink href={whatsappLink(message)}><Icon name="whatsapp" size={20} /> Pedir mi diagnóstico</ButtonLink>
      <p className={styles.help}>Se abre WhatsApp con el mensaje listo, y acordamos el horario por ahí.</p>
    </div>
  );
}
