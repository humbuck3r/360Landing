import { discountLabel, type Offer } from '../../lib/offer';
import { Brand } from '../ui/Brand';
import styles from './Header.module.css';

export function Header({ offer }: { offer: Offer | null }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Brand />
        <a href="#comprar" className={styles.offer}>{discountLabel(offer) ?? 'Comprar'}</a>
      </div>
    </header>
  );
}
