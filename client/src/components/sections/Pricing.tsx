import { purchaseItems, purchaseSteps } from '../../content/landing';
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
        <div className={styles.info}>
          <h2>Empezá hoy a transformar tu estrategia laboral.</h2>
          <p className={styles.lead}>
            Accedé al Método 360° y empezá a gestionar tu empleabilidad con herramientas prácticas.
          </p>
          <ul className={styles.items}>
            {purchaseItems.map((item) => (
              <li key={item}><Icon name="check" size={20} />{item}</li>
            ))}
          </ul>
        </div>
        <div className={styles.buy}>
          {discount && <span className={styles.badge}>{discount}</span>}
          {offer && (
            <div>
              {discount && <s className={styles.regular}>{formatPrice(offer, offer.regularPrice)}</s>}
              <div className={styles.price}>{formatPrice(offer, offer.price)}</div>
              {discount && <div className={styles.savings}>Ahorrás {formatPrice(offer, offer.savings)}</div>}
            </div>
          )}
          {failed && <p className={styles.lead}>Vas a ver el precio actualizado en Hotmart antes de pagar.</p>}
          <ButtonLink href={links.checkout} block>
            Quiero mi ebook <Icon name="arrow" />
          </ButtonLink>
          <p className={styles.small}>
            Pago seguro · Producto digital · Al comprar aceptás los <a href="#terminos">términos y condiciones</a>.
          </p>
        </div>
      </div>
      <h3 className={styles.stepsTitle}>Cómo es la compra</h3>
      <ol className={styles.steps} data-reveal="wait">
        {purchaseSteps.map((step) => (
          <li key={step.title}>
            <span className={styles.stepIcon}><Icon name={step.icon} size={20} /></span>
            <div>
              <p className={styles.stepName}>{step.title}</p>
              <p className={styles.stepText}>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
