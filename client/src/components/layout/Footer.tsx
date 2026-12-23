import { links, phone } from '../../lib/config';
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
            <a href={links.instagram} {...externalProps(links.instagram)} aria-label="Instagram" className={styles.social}>
              <Icon name="instagram" size={20} />
            </a>
          </div>
          <nav className={styles.links} aria-labelledby="pie-recursos">
            <p id="pie-recursos" className={styles.heading}>Recursos</p>
            {links.ebook && <a href={links.ebook} {...externalProps(links.ebook)}>Ebook Método 360°</a>}
            {links.simulator && <a href={links.simulator} {...externalProps(links.simulator)}>Simulador</a>}
            <a href="#comunidad">Comunidad</a>
          </nav>
          <nav className={styles.links} aria-labelledby="pie-ayuda">
            <p id="pie-ayuda" className={styles.heading}>Ayuda</p>
            <a href="#preguntas">Preguntas frecuentes</a>
            <a href="#terminos">Términos y condiciones</a>
            {links.whatsapp && (
              <a href={links.whatsapp} {...externalProps(links.whatsapp)} className={styles.phone}>
                <Icon name="whatsapp" size={18} /> {phone}
              </a>
            )}
          </nav>
        </div>
        <p className={styles.notice}>
          Empleabilidad 360° no garantiza contrataciones ni ingresos a empresas. El Método 360° proporciona herramientas
          para gestionar la empleabilidad y el desarrollo profesional.
        </p>
      </div>
    </footer>
  );
}
