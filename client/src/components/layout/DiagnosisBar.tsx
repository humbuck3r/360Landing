import { useCtaVisible } from '../../hooks/useCtaVisible';
import styles from './DiagnosisBar.module.css';

/** Barra fija del celular para agendar. Se esconde cuando ya hay otro botón de diagnóstico en pantalla. */
export function DiagnosisBar() {
  const hidden = useCtaVisible();
  return (
    <aside className={`${styles.bar} ${hidden ? styles.hidden : ''}`} aria-label="Agendar diagnóstico">
      <a href="#diagnostico" className={styles.button}>Agendá tu diagnóstico sin costo</a>
    </aside>
  );
}
