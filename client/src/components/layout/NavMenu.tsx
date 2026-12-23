import { useEffect, useState } from 'react';
import { useActiveSection } from '../../hooks/useActiveSection';
import { links } from '../../lib/config';
import { Icon } from '../ui/Icon';
import styles from './NavMenu.module.css';

const items = [
  { id: 'metodo', label: 'Método' },
  ...(links.simulator ? [{ id: 'simulador', label: 'Simulador' }] : []),
  { id: 'ebook', label: 'Ebook' },
  { id: 'autor', label: 'Autor' },
  { id: 'casos', label: 'Casos' },
  { id: 'preguntas', label: 'Preguntas' },
  { id: 'comunidad', label: 'Comunidad' },
];
const ids = items.map((item) => item.id);

/** Accesos a las secciones: en fila en escritorio, desplegable en pantallas chicas. */
export function NavMenu() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button type="button" className={styles.toggle} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
        <Icon name={open ? 'close' : 'menu'} size={20} />
      </button>
      <nav id="menu" className={`${styles.menu} ${open ? styles.open : ''}`} aria-label="Secciones">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={active === item.id ? styles.active : undefined}
            aria-current={active === item.id ? 'true' : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </>
  );
}
