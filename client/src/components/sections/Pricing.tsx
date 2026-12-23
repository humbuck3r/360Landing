import { purchaseItems } from '../../content/landing';
import { links } from '../../lib/config';
import { discountLabel, formatPrice, type Offer } from '../../lib/offer';
import { ButtonLink } from '../ui/ButtonLink';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Pricing.module.css';

export function Pricing({ offer, failed }: { offer: Offer | null; failed: boolean }) {
  const discount = discountLabel(offer);
  return (
    <Section id="comprar">
      <div className={styles.card}>
        {discount && <span className={styles.badge}>{discount}</span>}
        <h2>Empezá hoy a transformar tu estrategia laboral.</h2>
        <p className={styles.lead}>
          Accedé al Método 360° y empezá a gestionar tu empleabilidad con herramientas prácticas.
        </p>
        {offer && (
          <div className={styles.prices}>
            {discount && <s className={styles.regular}>{formatPrice(offer, offer.regularPrice)}</s>}
            <div className={styles.price}>{formatPrice(offer, offer.price)}</div>
            {discount && <div className={styles.savings}>Ahorrás {formatPrice(offer, offer.savings)}</div>}
          </div>
        )}
        {failed && <p className={styles.lead}>Vas a ver el precio actualizado en Hotmart antes de pagar.</p>}
        <ul className={styles.items}>
          {purchaseItems.map((item) => (
            <li key={item}><Icon name="check" size={20} />{item}</li>
          ))}
        </ul>
        <ButtonLink href={links.checkout} pulse block>
          Quiero mi ebook{discount && ` con ${discount}`} <Icon name="arrow" />
        </ButtonLink>
        <p className={`${styles.small} ${styles.secure}`}>
          <Icon name="lock" size={14} /> Pago seguro · Producto digital · Acceso después de la confirmación del pago.
        </p>
        <p className={styles.small}>
          Al comprar aceptás los <a href="#terminos">términos y condiciones</a>.
        </p>
      </div>
    </Section>
  );
}
