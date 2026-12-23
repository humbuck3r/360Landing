import { includes } from '../../content/landing';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Includes.module.css';

export function Includes() {
  return (
    <Section tone="green">
      <h2 className={styles.title}>Todo lo que necesitás para empezar a trabajar tu empleabilidad.</h2>
      <div className={styles.cards}>
        {includes.map((item) => (
          <div key={item.title} className={styles.card}>
            <Icon name={item.icon} size={32} strokeWidth={1.6} className={styles.icon} />
            <h3>{item.title}</h3>
            <p className={styles.text}>{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
