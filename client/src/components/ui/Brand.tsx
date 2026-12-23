import styles from './Brand.module.css';
import { Eyebrow } from './Eyebrow';

export function Brand({ onDark = false }: { onDark?: boolean }) {
  return (
    <div className={styles.brand}>
      <span className={`${styles.name} ${onDark ? styles.onDark : ''}`}>
        Empleabilidad <span>360°</span>
      </span>
      <Eyebrow tone={onDark ? 'light' : 'muted'}>Oil &amp; Gas</Eyebrow>
    </div>
  );
}
