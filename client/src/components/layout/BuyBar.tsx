import { useBuyButtonVisible } from '../../hooks/useBuyButtonVisible';
import { discountLabel, formatPrice, type Offer } from '../../lib/offer';
import styles from './BuyBar.module.css';

/** Barra de compra fija del celular. Se esconde cuando ya hay otro botón de compra en pantalla. */
export function BuyBar({ offer }: { offer: Offer | null }) {
  const hidden = useBuyButtonVisible();
  return (
    <aside className={`${styles.bar} ${hidden ? styles.hidden : ''}`} aria-label="Comprar el ebook">
      <div>
        {discountLabel(offer) && offer && <s className={styles.regular}>{formatPrice(offer, offer.regularPrice)}</s>}
        <p className={styles.price}>{offer ? formatPrice(offer, offer.price) : 'Método 360°'}</p>
      </div>
      <a href="#comprar" className={styles.button}>Quiero mi ebook</a>
    </aside>
  );
}
