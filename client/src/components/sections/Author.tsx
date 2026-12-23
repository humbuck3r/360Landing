import { authorBio, authorStats, images } from '../../content/landing';
import { Eyebrow } from '../ui/Eyebrow';
import { Section } from '../ui/Section';
import styles from './Author.module.css';

export function Author() {
  return (
    <Section id="autor" tone="muted" className={styles.content}>
      <img src={images.author} alt="Juan Pablo Ibarra" loading="lazy" className={styles.photo} />
      <div>
        <Eyebrow>Sobre el autor</Eyebrow>
        <h2 className={styles.title}>Aprendé de la experiencia real en Recursos Humanos y Oil &amp; Gas.</h2>
        <div className={styles.bio}>
          {authorBio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className={styles.stats}>
          {authorStats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <div className={styles.value}>{stat.value}</div>
              <Eyebrow tone="muted">{stat.label}</Eyebrow>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
