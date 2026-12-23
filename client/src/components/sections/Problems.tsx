import { problems } from '../../content/landing';
import { Section } from '../ui/Section';
import styles from './Problems.module.css';

export function Problems() {
  return (
    <Section tone="muted">
      <div className={styles.content}>
        <div>
          <h2>
            No alcanza con enviar currículums. <span className={styles.highlight}>Necesitás una estrategia.</span>
          </h2>
          <p className={styles.text}>
            Muchas personas tienen formación, experiencia o ganas de ingresar a Oil &amp; Gas, pero no siempre saben cómo
            presentar su perfil, acercarse a las empresas o gestionar sus próximos pasos.
          </p>
        </div>
        <div className={styles.cards}>
          {problems.map((problem, index) => (
            <div key={problem} className={styles.card}>
              <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
              <p>{problem}</p>
            </div>
          ))}
        </div>
      </div>
      <p className={styles.quote}>Tu experiencia tiene valor. Aprendé a mostrarla.</p>
    </Section>
  );
}
