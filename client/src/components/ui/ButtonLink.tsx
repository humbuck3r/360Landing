import type { ReactNode } from 'react';
import { externalProps } from '../../lib/links';
import styles from './ButtonLink.module.css';

interface Props {
  href: string;
  children: ReactNode;
  /** buy: solo para comprar. outline: el resto. */
  variant?: 'buy' | 'outline';
  block?: boolean;
}

export function ButtonLink({ href, children, variant = 'buy', block = false }: Props) {
  const classes = [styles.button, styles[variant], block && styles.block];
  return (
    <a href={href} {...externalProps(href)} data-buy={variant === 'buy' || undefined} className={classes.filter(Boolean).join(' ')}>
      {children}
    </a>
  );
}
