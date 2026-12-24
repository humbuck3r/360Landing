import { Logo } from '../ui/Logo';
import { NavMenu } from './NavMenu';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#" className={styles.logo}><Logo width={170} /></a>
        <div className={styles.actions}>
          <a href="#diagnostico" className={styles.cta}>Diagnóstico sin costo</a>
          <NavMenu />
        </div>
      </div>
    </header>
  );
}
