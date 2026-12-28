import { images, introVideo, trust } from '../../content/landing';
import { links } from '../../lib/config';
import { ButtonLink } from '../ui/ButtonLink';
import { Eyebrow } from '../ui/Eyebrow';
import { VideoPlayer } from '../ui/VideoPlayer';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero}>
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
        <div className={styles.video}>
          <VideoPlayer
            src={introVideo}
            poster={images.video}
            title={'Fui reclutador en Oil\u00a0&\u00a0Gas: por esto no te llaman'}
            caption="Mirá en 40 segundos cómo trabajamos"
          />
        </div>
      </div>
      <ul className={styles.trust}>
        {trust.map((item) => <li key={item.value}><strong>{item.value}</strong>{item.text}</li>)}
      </ul>
    </section>
  );
}
