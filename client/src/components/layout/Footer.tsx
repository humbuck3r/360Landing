import { links, phone } from '../../lib/config';
import { externalProps } from '../../lib/links';
import { Icon } from '../ui/Icon';
import { Logo } from '../ui/Logo';
import styles from './Footer.module.css';

const social = [
  { label: 'Instagram', href: links.instagram },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'E-book Método 360°', href: links.ebook },
  { label: 'Simulador', href: links.simulator },
].filter((item) => item.href);

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Logo width={200} />
        <p className={styles.notice}>
          Empleabilidad 360° no es una bolsa de trabajo: no ofrecemos puestos, no recibimos CV para búsquedas y no
          garantizamos contrataciones ni ingresos.
        </p>
        <nav className={styles.links} aria-label="Enlaces del pie">
          {links.whatsapp && (
            <a href={links.whatsapp} {...externalProps(links.whatsapp)}><Icon name="whatsapp" size={18} /> {phone}</a>
          )}
          {social.map((item) => <a key={item.label} href={item.href} {...externalProps(item.href)}>{item.label}</a>)}
          <a href="#terminos">Términos y condiciones</a>
        </nav>
        <p className={styles.copy}>© 2026 Empleabilidad 360° Oil &amp; Gas</p>
      </div>
    </footer>
  );
}
