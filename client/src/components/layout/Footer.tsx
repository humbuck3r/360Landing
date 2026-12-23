import { links } from '../../lib/config';
import { externalProps } from '../../lib/links';
import { Brand } from '../ui/Brand';
import { Icon } from '../ui/Icon';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div>
            <Brand onDark />
            <p className={styles.by}>por Juan Pablo Ibarra</p>
          </div>
          <a href={links.instagram} {...externalProps(links.instagram)} aria-label="Instagram" className={styles.social}>
            <Icon name="instagram" />
          </a>
        </div>
        <nav className={styles.links} aria-label="Enlaces del pie">
          {links.simulator && <a href={links.simulator} {...externalProps(links.simulator)}>Simulador</a>}
          {links.ebook && <a href={links.ebook} {...externalProps(links.ebook)}>Ebook Método 360°</a>}
          <a href="#terminos">Términos y condiciones</a>
        </nav>
        <p className={styles.notice}>
          Empleabilidad 360° no garantiza contrataciones ni ingresos a empresas. El Método 360° proporciona herramientas
          para gestionar la empleabilidad y el desarrollo profesional.
        </p>
      </div>
    </footer>
  );
}
