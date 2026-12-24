import { programs, services } from '../../content/landing';
import { links, whatsappLink } from '../../lib/config';
import { externalProps } from '../../lib/links';
import { formatPrice, type Offer } from '../../lib/offer';
import { ButtonLink } from '../ui/ButtonLink';
import { Eyebrow } from '../ui/Eyebrow';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Programs.module.css';

/** El precio del ebook viene de la API; los de programas y servicios están en content/landing.ts. */
export function Programs({ offer }: { offer: Offer | null }) {
  const options = [
    { name: 'E-book Método 360°', price: offer && formatPrice(offer.price, offer.currency), href: links.ebook },
    ...services.map(({ name, price }) => ({
      name,
      price: formatPrice(price),
      href: whatsappLink(`Hola, quiero consultar por el servicio: ${name}.`),
    })),
  ];

  return (
    <Section id="programas" tone="soft">
      <Eyebrow>Programas</Eyebrow>
      <h2 className={styles.title}>Elegí según el momento en que estás</h2>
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
            <ButtonLink href="#diagnostico" variant={program.featured ? 'primary' : 'dark'}>Agendá tu diagnóstico</ButtonLink>
            <details open className={styles.includes}>
              <summary>Qué incluye<Icon name="chevron" /></summary>
              <ul>
                {program.includes.map((item) => <li key={item}><Icon name="check" size={18} />{item}</li>)}
              </ul>
            </details>
          </article>
        ))}
      </div>
      <div className={styles.alone}>
        <h3 className={styles.aloneTitle}>¿Preferís empezar por tu cuenta?</h3>
        <ul className={styles.options}>
          {options.map(({ name, price, href }) => {
            const content = <><strong>{name}</strong><span>{price}</span></>;
            return (
              <li key={name}>
                {href ? <a href={href} {...externalProps(href)}>{content}<Icon name="arrow" size={18} /></a> : <p>{content}</p>}
              </li>
            );
          })}
        </ul>
      </div>
      <p className={styles.note}>
        Valores en pesos argentinos (fuera de Argentina, en dólares). Los tres programas incluyen el e-book con sus 4 bonus.
      </p>
    </Section>
  );
}
