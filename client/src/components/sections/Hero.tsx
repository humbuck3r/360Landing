import { heroPoints, images } from '../../content/landing';
import { discountLabel, type Offer } from '../../lib/offer';
import { ButtonLink } from '../ui/ButtonLink';
import { Eyebrow } from '../ui/Eyebrow';
import { Icon } from '../ui/Icon';
import styles from './Hero.module.css';

export function Hero({ offer }: { offer: Offer | null }) {
  const discount = discountLabel(offer);
  return (
    <section className={styles.hero}>
      <img src={images.hero} alt="" width={1280} height={1600} className={styles.image} />
      <div className={styles.shade} />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <Eyebrow>Empleabilidad 360° Oil &amp; Gas</Eyebrow>
          <h1 className={styles.title}>
            ¿Querés trabajar en Oil &amp; Gas o dar un próximo paso en tu carrera profesional?
          </h1>
          <p className={styles.subtitle}>No alcanza con enviar CV. Necesitás una estrategia.</p>
          <p className={styles.lead}>
            El Método 360° es una guía práctica para aprender a mostrar lo que sabés hacer, posicionarte profesionalmente
            y moverte estratégicamente en el mercado laboral.
          </p>
          <ul className={styles.points}>
            {heroPoints.map((point) => (
              <li key={point}>
                <span className={styles.check}><Icon name="check" /></span>
                {point}
              </li>
            ))}
          </ul>
          <ButtonLink href="#comprar" pulse>
            Quiero mi ebook{discount && ` con ${discount}`} <Icon name="arrow" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
