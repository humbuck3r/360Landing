import type { FormEvent } from 'react';
import { diagnosisQuestions } from '../../content/landing';
import type { DiagnosisRequest } from '../../lib/config';
import styles from './DiagnosisForm.module.css';

interface Props {
  /** Datos ya cargados, para cuando la persona vuelve a corregirlos. */
  initial: DiagnosisRequest | null;
  submitLabel: string;
  onSubmit: (request: DiagnosisRequest) => void;
}

/** Preguntas previas a la agenda. Los datos se guardan en el simulador y viajan a la reserva. */
export function DiagnosisForm({ initial, submitLabel, onSubmit }: Props) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name)).trim();
    onSubmit({
      name: field('name'),
      email: field('email'),
      whatsapp: field('whatsapp'),
      answers: diagnosisQuestions.map(({ question }) => ({ question, answer: field(question) })),
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3>Contanos sobre vos</h3>
      <label>
        Nombre y apellido
        <input name="name" autoComplete="name" required pattern=".*\S.*" defaultValue={initial?.name} />
      </label>
      <div className={styles.pair}>
        <label>
          Correo electrónico
          <input name="email" type="email" autoComplete="email" required defaultValue={initial?.email} />
        </label>
        <label>
          WhatsApp
          <input name="whatsapp" type="tel" autoComplete="tel" required pattern="[\d\s+\(\)\-]{8,}" title="Escribí tu número con código de área" defaultValue={initial?.whatsapp} />
        </label>
      </div>
      {diagnosisQuestions.map(({ question, options }, index) => (
        <label key={question}>
          {question}
          <select name={question} required defaultValue={initial?.answers[index].answer ?? ''}>
            <option value="" disabled>Elegí una opción</option>
            {options.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      ))}
      <button className={styles.submit}>{submitLabel}</button>
      <p className={styles.legal}>
        Al continuar, aceptás que guardemos tus datos para contactarte, según los{' '}
        <a href="#terminos" target="_blank" rel="noopener">términos y condiciones</a>.
      </p>
    </form>
  );
}
