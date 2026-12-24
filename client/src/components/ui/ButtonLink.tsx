import type { ReactNode } from 'react';
import { externalProps } from '../../lib/links';
import styles from './ButtonLink.module.css';

interface Props {
  href: string;
  children: ReactNode;
  /** primary: agendar el diagnóstico. outline: acción secundaria. dark: sobre tarjetas claras. light: sobre verde. */
  variant?: 'primary' | 'outline' | 'dark' | 'light';
  className?: string;
}

export function ButtonLink({ href, children, variant = 'primary', className = '' }: Props) {
  return (
    <a
      href={href}
      {...externalProps(href)}
      data-cta={href === '#diagnostico' || undefined}
      className={`${styles.button} ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
