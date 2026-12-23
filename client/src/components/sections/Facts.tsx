import { facts } from '../../content/landing';
import styles from './Facts.module.css';

export function Facts() {
  return (
    <div className={styles.band}>
      <dl className={styles.list} data-reveal="wait">
        {facts.map((fact) => (
          <div key={fact.label} className={styles.fact}>
            <dt className={styles.label}>{fact.label}</dt>
            <dd className={styles.value}>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
