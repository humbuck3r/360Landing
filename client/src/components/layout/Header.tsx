import { discountLabel, type Offer } from '../../lib/offer';
import { Brand } from '../ui/Brand';
import { NavMenu } from './NavMenu';
import styles from './Header.module.css';

export function Header({ offer }: { offer: Offer | null }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Brand />
        <div className={styles.actions}>
          <a href="#comprar" className={styles.offer}>{discountLabel(offer) ?? 'Comprar'}</a>
          <NavMenu />
        </div>
      </div>
    </header>
  );
}
