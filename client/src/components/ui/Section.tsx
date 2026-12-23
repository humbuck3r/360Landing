import type { ReactNode } from 'react';
import styles from './Section.module.css';

interface Props {
  children: ReactNode;
  id?: string;
  tone?: 'dark' | 'muted' | 'green';
  width?: 'wide' | 'narrow';
  className?: string;
  /** Foto de fondo, cubierta con un velo verde. */
  background?: string;
}

/** Banda de ancho completo con su contenedor centrado; className se aplica al contenedor. */
export function Section({ children, id, tone = 'dark', width = 'wide', className = '', background }: Props) {
  return (
    <section id={id} className={`${styles.section} ${styles[tone] ?? ''}`}>
      {background && <img src={background} alt="" loading="lazy" className={styles.background} />}
      <div className={`${styles.container} ${styles[width]} ${className}`} data-reveal="wait">{children}</div>
    </section>
  );
}
