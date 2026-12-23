import type { ReactNode } from 'react';
import styles from './Eyebrow.module.css';

interface Props {
  children: ReactNode;
  tone?: 'accent' | 'muted' | 'light';
}

export function Eyebrow({ children, tone = 'accent' }: Props) {
  return <p className={`${styles.eyebrow} ${styles[tone]}`}>{children}</p>;
}
