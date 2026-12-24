import { links, phone } from '../../lib/config';
import { externalProps } from '../../lib/links';
import { Icon, type IconName } from '../ui/Icon';
import { Logo } from '../ui/Logo';
import styles from './Footer.module.css';

interface Item {
  label: string;
  href: string;
  icon?: IconName;
}

const columns: { title: string; items: Item[] }[] = [
  {
    title: 'Empezá',
    items: [
      { label: 'Agendá tu diagnóstico', href: '#diagnostico' },
      { label: 'Simulador', href: links.simulator },
      { label: 'E-book Método 360°', href: links.ebook },
    ],
  },
  {
    title: 'Contacto',
    items: [
      { label: phone, href: links.whatsapp, icon: 'whatsapp' },
      { label: 'Instagram', href: links.instagram, icon: 'instagram' },
      { label: 'LinkedIn', href: links.linkedin },
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.about}>
          <Logo width={220} />
          <p>
            Empleabilidad 360° no es una bolsa de trabajo: no ofrecemos puestos, no recibimos CV para búsquedas y no
            garantizamos contrataciones ni ingresos.
          </p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} className={styles.column} aria-label={column.title}>
            <h2>{column.title}</h2>
            {column.items.filter((item) => item.href).map((item) => (
              <a key={item.label} href={item.href} {...externalProps(item.href)}>
                {item.icon && <Icon name={item.icon} size={18} />}{item.label}
              </a>
            ))}
          </nav>
        ))}
        <p className={styles.legal}>
          © 2026 Empleabilidad 360° Oil &amp; Gas <a href="#terminos">Términos y condiciones</a>
        </p>
      </div>
    </footer>
  );
}
