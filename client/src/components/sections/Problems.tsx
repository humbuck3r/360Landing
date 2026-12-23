import { problems } from '../../content/landing';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Problems.module.css';

export function Problems() {
  return (
    <Section tone="muted">
      <div className={styles.heading}>
        <h2>
          No alcanza con enviar currículums. <span className={styles.highlight}>Necesitás una estrategia.</span>
        </h2>
        <p className={styles.text}>
          Muchas personas tienen formación, experiencia o ganas de ingresar a Oil &amp; Gas, pero no siempre saben cómo
          presentar su perfil, acercarse a las empresas o gestionar sus próximos pasos.
        </p>
      </div>
      <div className={styles.rows} data-reveal="wait">
        {problems.map((problem) => (
          <div key={problem.before} className={styles.row}>
            <div className={`${styles.side} ${styles.before}`}>
              <Icon name="close" size={20} />
              <div>
                <p className={styles.label}>Hoy</p>
                <p>{problem.before}</p>
              </div>
            </div>
            <div className={`${styles.side} ${styles.after}`}>
              <Icon name="check" size={20} />
              <div>
                <p className={styles.label}>Con el Método 360°</p>
                <p>{problem.after}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className={styles.quote}>Tu experiencia tiene valor. Aprendé a mostrarla.</p>
    </Section>
  );
}
