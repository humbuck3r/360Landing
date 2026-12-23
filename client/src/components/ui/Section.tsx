import type { ReactNode } from 'react';
import styles from './Section.module.css';

interface Props {
  children: ReactNode;
  id?: string;
  tone?: 'dark' | 'muted' | 'green';
  width?: 'wide' | 'narrow';
  className?: string;
}

/** Banda de ancho completo con su contenedor centrado; className se aplica al contenedor. */
export function Section({ children, id, tone = 'dark', width = 'wide', className = '' }: Props) {
  return (
    <section id={id} className={`${styles.section} ${styles[tone] ?? ''}`}>
      <div className={`${styles.container} ${styles[width]} ${className}`}>{children}</div>
    </section>
  );
}
