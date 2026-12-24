import { programs, services } from '../../content/landing';
import { links } from '../../lib/config';
import { externalProps } from '../../lib/links';
import { formatPrice, type Offer } from '../../lib/offer';
import { ButtonLink } from '../ui/ButtonLink';
import { Eyebrow } from '../ui/Eyebrow';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Programs.module.css';

/** El precio del ebook viene de la API; los de programas y servicios están en content/landing.ts. */
export function Programs({ offer }: { offer: Offer | null }) {
  const ebook = `E-book Método 360°${offer ? ` · ${formatPrice(offer.price, offer.currency)}` : ''}`;
  return (
    <Section id="programas" tone="soft">
      <Eyebrow>Programas</Eyebrow>
      <h2 className={styles.title}>Elegí según el momento en que estás</h2>
      <div className={styles.cards} data-reveal="wait">
        {programs.map((program) => (
          <article key={program.name} className={`${styles.card} ${program.featured ? styles.featured : ''}`}>
            <div className={styles.top}>
              <Eyebrow>{program.moment}</Eyebrow>
              {program.featured && <span className={styles.badge}>Más elegido</span>}
            </div>
            <h3 className={styles.name}>{program.name}</h3>
            <p className={styles.price}>{formatPrice(program.price)} <span>· {program.duration}</span></p>
            <p className={styles.summary}>{program.summary}</p>
            <details open className={styles.includes}>
              <summary>Qué incluye<Icon name="chevron" /></summary>
              <ul>
                {program.includes.map((item) => <li key={item}><Icon name="check" size={18} />{item}</li>)}
              </ul>
            </details>
            <ButtonLink href="#diagnostico" variant="dark" className={styles.button}>Agendá tu diagnóstico</ButtonLink>
          </article>
        ))}
      </div>
      <div className={styles.alone}>
        <h3>¿Preferís empezar por tu cuenta?</h3>
        <ul>
          <li>{links.ebook ? <a href={links.ebook} {...externalProps(links.ebook)}>{ebook}</a> : ebook}</li>
          {services.map((service) => <li key={service.name}>{service.name} · {formatPrice(service.price)}</li>)}
        </ul>
      </div>
      <p className={styles.note}>
        Valores en pesos argentinos (fuera de Argentina, en dólares). Los tres programas incluyen el e-book con sus 4 bonus.
      </p>
    </Section>
  );
}
