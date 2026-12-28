import { useEffect, useRef, useState } from 'react';
import { diagnosisSteps } from '../../content/landing';
import { calendlyLink, diagnosisWhatsappLink, type DiagnosisRequest } from '../../lib/config';
import { saveFormRequest } from '../../lib/formRequests';
import { Section } from '../ui/Section';
import { DiagnosisForm } from './DiagnosisForm';
import styles from './Diagnosis.module.css';

/** Formulario corto y, al completarlo, la agenda. Sin agenda configurada, los datos van por WhatsApp. */
export function Diagnosis() {
  const [request, setRequest] = useState<DiagnosisRequest | null>(null);
  const [scheduling, setScheduling] = useState(false);
  const agenda = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scheduling) agenda.current?.focus();
  }, [scheduling]);

  const handleSubmit = (data: DiagnosisRequest) => {
    setRequest(data);
    void saveFormRequest(data);
    if (calendlyLink(data)) setScheduling(true);
    else window.open(diagnosisWhatsappLink(data), '_blank', 'noopener');
  };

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
      {/* data-cta: con esto a la vista, la barra fija del celular se esconde. */}
      <div data-cta>
        {request && scheduling ? (
          <div ref={agenda} tabIndex={-1} className={styles.agenda}>
            <iframe src={calendlyLink(request)} title="Elegí el horario de tu diagnóstico" className={styles.calendar} />
            <button type="button" onClick={() => setScheduling(false)} className={styles.back}>Corregir mis datos</button>
          </div>
        ) : (
          <DiagnosisForm
            initial={request}
            submitLabel={calendlyLink() ? 'Elegir día y horario' : 'Enviar por WhatsApp'}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </Section>
  );
}
