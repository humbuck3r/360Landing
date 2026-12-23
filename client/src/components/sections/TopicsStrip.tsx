import { topics } from '../../content/landing';
import styles from './TopicsStrip.module.css';

/** Cinta decorativa con los temas del ebook, repetidos para cubrir pantallas anchas. */
export function TopicsStrip() {
  return (
    <div className={styles.strip} aria-hidden="true">
      <div className={styles.track}>
        {[...topics, ...topics, ...topics, ...topics].map((topic, index) => <span key={index}>{topic}</span>)}
      </div>
    </div>
  );
}
