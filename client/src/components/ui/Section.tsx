import type { ReactNode } from 'react';
import styles from './Section.module.css';

interface Props {
  children: ReactNode;
  id?: string;
  /** Cada tono define sus propios colores de texto, tarjeta y borde (ver Section.module.css). */
  tone?: 'light' | 'soft' | 'dark' | 'green';
  width?: 'wide' | 'narrow';
  className?: string;
  /** false para las secciones que aparecen después de cargar la página: useReveal ya no las ve y quedarían invisibles. */
  reveal?: boolean;
}

/** Banda de ancho completo con su contenedor centrado; className se aplica al contenedor. */
export function Section({ children, id, tone = 'light', width = 'wide', className = '', reveal = true }: Props) {
  return (
    <section id={id} className={`${styles.section} ${styles[tone]}`}>
      <div className={`${styles.container} ${styles[width]} ${className}`} data-reveal={reveal ? 'wait' : undefined}>{children}</div>
    </section>
  );
}
