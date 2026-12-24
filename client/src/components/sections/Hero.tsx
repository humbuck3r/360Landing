import { images, trust } from '../../content/landing';
import { links } from '../../lib/config';
import { externalProps } from '../../lib/links';
import { ButtonLink } from '../ui/ButtonLink';
import { Eyebrow } from '../ui/Eyebrow';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={`${styles.hero} ${links.video ? styles.withVideo : ''}`}>
      <img src={images.hero} alt="" width={1280} height={1600} className={styles.image} />
      <div className={styles.shade} />
      <div className={styles.inner}>
        <div className={styles.copy} data-reveal="wait">
          <Eyebrow>Para entrar, volver o crecer en Oil &amp; Gas</Eyebrow>
          <h1 className={styles.title}>Dejá de postularte sin respuesta y empezá a posicionarte en la industria.</h1>
          <p className={styles.lead}>
            Probablemente no sea falta de experiencia: <strong>es falta de estrategia.</strong>
          </p>
          <div className={styles.actions}>
            <ButtonLink href="#diagnostico">Agendá tu diagnóstico sin costo</ButtonLink>
            {links.simulator && (
              <ButtonLink href={links.simulator} variant="outline">Medí tu empleabilidad en 3 min</ButtonLink>
            )}
          </div>
        </div>
        {links.video && (
          <a href={links.video} {...externalProps(links.video)} className={styles.video}>
            <img src={images.video} alt="Fui reclutador en Oil & Gas: por esto no te llaman. Mirá el video" width={290} height={514} />
            <span>Mirá en 40 segundos cómo trabajamos</span>
          </a>
        )}
      </div>
      <ul className={styles.trust}>
        {trust.map((item) => <li key={item.value ?? item.text}>{item.before} {item.value && <strong>{item.value}</strong>} {item.text}</li>)}
      </ul>
    </section>
  );
}
