import { authorBio, authorCompanies, authorQuote, authorStats, images } from '../../content/landing';
import { Eyebrow } from '../ui/Eyebrow';
import { Section } from '../ui/Section';
import styles from './Author.module.css';

export function Author() {
  return (
    <Section id="autor" tone="muted" className={styles.content}>
      <div className={styles.portrait}>
        <img src={images.author} alt="Juan Pablo Ibarra" loading="lazy" className={styles.photo} />
        <div className={styles.stats}>
          {authorStats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <p className={styles.value}>{stat.value}</p>
              <p className={styles.label}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <Eyebrow>Sobre el autor</Eyebrow>
        <h2 className={styles.title}>Aprendé de la experiencia real en Recursos Humanos y Oil &amp; Gas.</h2>
        <div className={styles.bio}>
          {authorBio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <blockquote className={styles.quote}>“{authorQuote}”</blockquote>
        <div className={styles.track}>
          <p className={styles.label}>Trabajó en selección y gestión de personas en empresas como</p>
          <ul className={styles.companies}>
            {authorCompanies.map((company) => <li key={company}>{company}</li>)}
          </ul>
        </div>
      </div>
    </Section>
  );
}
