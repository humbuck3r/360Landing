import type { ReactNode } from 'react';
import { externalProps } from '../../lib/links';
import styles from './ButtonLink.module.css';

interface Props {
  href: string;
  children: ReactNode;
  /** buy: solo para comprar. outline: el resto. */
  variant?: 'buy' | 'outline';
  /** Animación de latido de los botones de compra. */
  pulse?: boolean;
  block?: boolean;
}

export function ButtonLink({ href, children, variant = 'buy', pulse = false, block = false }: Props) {
  const classes = [styles.button, styles[variant], pulse && styles.pulse, block && styles.block];
  return (
    <a href={href} {...externalProps(href)} className={classes.filter(Boolean).join(' ')}>
      {children}
    </a>
  );
}
