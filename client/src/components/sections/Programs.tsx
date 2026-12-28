import { programs } from '../../content/landing';
import { whatsappLink } from '../../lib/config';
import { formatPrice } from '../../lib/offer';
import { ButtonLink } from '../ui/ButtonLink';
import { Eyebrow } from '../ui/Eyebrow';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Programs.module.css';

export function Programs() {
  return (
    <Section id="planes" tone="soft">
      <Eyebrow>Planes personalizados</Eyebrow>
      <h2 className={styles.title}>Elegí el nivel de acompañamiento</h2>
      <div className={styles.cards} data-reveal="wait">
        {programs.map((program) => (
          <article key={program.name} className={`${styles.card} ${program.featured ? styles.featured : ''}`}>
            <div className={styles.top}>
              <h3 className={styles.name}>{program.name}</h3>
              {program.featured && <span className={styles.badge}>Más elegido</span>}
            </div>
            <p className={styles.moment}>{program.moment}</p>
            <p className={styles.price}>{formatPrice(program.price)} <span>{program.duration}</span></p>
            <p className={styles.summary}>{program.summary}</p>
            <ButtonLink
              href={whatsappLink(`Hola, me interesa el Plan ${program.name} (${program.duration}).`) || '#diagnostico'}
              variant={program.featured ? 'primary' : 'dark'}
            >
              Quiero este plan
            </ButtonLink>
            <details open className={styles.includes}>
              <summary>Qué incluye<Icon name="chevron" /></summary>
              <ul>
                {program.includes.map((item) => <li key={item}><Icon name="check" size={18} />{item}</li>)}
              </ul>
            </details>
            <p className={styles.ideal}><strong>Ideal para</strong> {program.idealFor}</p>
          </article>
        ))}
      </div>
      <p className={styles.note}>
        Valores en pesos argentinos (fuera de Argentina, en dólares). Los tres programas incluyen el e-book con sus 4 bonus.
      </p>
    </Section>
  );
}
