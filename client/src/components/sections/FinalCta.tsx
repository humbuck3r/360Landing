import { images } from '../../content/landing';
import { links } from '../../lib/config';
import { discountLabel, formatPrice, type Offer } from '../../lib/offer';
import { ButtonLink } from '../ui/ButtonLink';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './FinalCta.module.css';

export function FinalCta({ offer }: { offer: Offer | null }) {
  const discount = discountLabel(offer);
  return (
    <Section tone="green" width="narrow" background={images.hero} className={styles.content}>
      <h2>Tu próximo paso profesional empieza por cómo gestionás tu empleabilidad.</h2>
      <p className={styles.text}>
        Conocé tu perfil, aprendé a mostrarlo y desarrollá una estrategia para acercarte a nuevas oportunidades.
      </p>
      {offer && (
        <div className={styles.offer}>
          {discount && <span className={styles.badge}>{discount}</span>}
          {discount && <s className={styles.regular}>Antes: {formatPrice(offer, offer.regularPrice)}</s>}
          <span className={styles.price}>{discount && 'Ahora: '}{formatPrice(offer, offer.price)}</span>
        </div>
      )}
      <ButtonLink href={links.checkout}>
        Quiero comprar el Método 360° <Icon name="arrow" />
      </ButtonLink>
    </Section>
  );
}
