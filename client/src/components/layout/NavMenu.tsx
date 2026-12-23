import { links } from '../../lib/config';
import styles from './NavMenu.module.css';

/** Accesos a las secciones, solo en escritorio. */
export function NavMenu() {
  return (
    <nav className={styles.menu} aria-label="Secciones">
      <a href="#metodo">Método</a>
      {links.simulator && <a href="#simulador">Simulador</a>}
      <a href="#ebook">Ebook</a>
      <a href="#autor">Autor</a>
      <a href="#preguntas">Preguntas</a>
    </nav>
  );
}
