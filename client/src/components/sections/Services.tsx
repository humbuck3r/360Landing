import { services } from '../../content/landing';
import { links, whatsappLink } from '../../lib/config';
import { externalProps } from '../../lib/links';
import { formatPrice, type Offer } from '../../lib/offer';
import { ButtonLink } from '../ui/ButtonLink';
import { Eyebrow } from '../ui/Eyebrow';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Services.module.css';

/** Servicios sueltos, por WhatsApp, y el ebook, que tiene su propia landing. El precio del ebook viene de la API. */
export function Services({ offer }: { offer: Offer | null }) {
  return (
    <Section id="servicios" className={styles.content}>
      <div>
        <Eyebrow>Servicios individuales</Eyebrow>
        <h2 className={styles.title}>Para resolver algo puntual</h2>
        <p className={styles.delivery}>Entrega en hasta 72 hs hábiles desde la confirmación del pago.</p>
      </div>
      <ul className={styles.list}>
        {services.map((service, index) => (
          <li key={service.name} className={styles.service}>
            <details open={index === 0} className={styles.details}>
              <summary>
                <span><strong>{service.name}</strong> {formatPrice(service.price)}</span>
                <Icon name="chevron" size={20} />
              </summary>
              <p className={styles.text}>{service.description}</p>
            </details>
            <ButtonLink
              href={whatsappLink(`Hola, me interesa el servicio ${service.name}.`) || '#diagnostico'}
              variant="dark"
            >
              <Icon name="whatsapp" size={18} /> Quiero este servicio
            </ButtonLink>
          </li>
        ))}
      </ul>
      {links.ebook && (
        <a href={links.ebook} {...externalProps(links.ebook)} className={styles.ebook}>
          <span>
            <strong>¿Preferís empezar por tu cuenta?</strong>
            E-book Método 360°{offer && ` · ${formatPrice(offer.price, offer.currency)}`}
          </span>
          <Icon name="arrow" size={22} />
        </a>
      )}
    </Section>
  );
}
