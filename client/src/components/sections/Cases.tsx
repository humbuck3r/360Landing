import { cases, programStat } from '../../content/landing';
import { Eyebrow } from '../ui/Eyebrow';
import { Section } from '../ui/Section';
import styles from './Cases.module.css';

export function Cases() {
  return (
    <Section id="casos">
      <Eyebrow>Casos de éxito</Eyebrow>
      <h2 className={styles.title}>Personas que dejaron de postularse al voleo.</h2>
      <p className={styles.stat}><strong>{programStat.value}</strong> {programStat.text}</p>
      <ul className={styles.cards} data-reveal="wait">
        {cases.map((item) => (
          <li key={item.name} className={styles.card}>
            <div className={styles.person}>
              <img src={item.photo} alt={`Foto de ${item.name}`} width={320} height={320} loading="lazy" className={styles.photo} />
              <div>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.role}>{item.role}</p>
              </div>
            </div>
            <div className={styles.before}>
              <p className={styles.label}>Antes</p>
              <p>{item.before}</p>
            </div>
            <div className={styles.after}>
              <p className={styles.label}>Después</p>
              <p>{item.after}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className={styles.note}>Solo casos reales, con autorización. Nunca prometemos contrataciones.</p>
    </Section>
  );
}
