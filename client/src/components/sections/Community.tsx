import { communityPoints, images } from '../../content/landing';
import { links } from '../../lib/config';
import { ButtonLink } from '../ui/ButtonLink';
import { Eyebrow } from '../ui/Eyebrow';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Community.module.css';

export function Community() {
  return (
    <Section id="comunidad" className={styles.content}>
      <div>
        <Eyebrow>Comunidad gratuita y abierta</Eyebrow>
        <h2 className={styles.title}>No estás solo/a en tu desarrollo profesional.</h2>
        <p className={styles.text}>
          También podés sumarte gratuitamente a la comunidad Empleabilidad 360°, un espacio para crecer junto a otras
          personas.
        </p>
        <ul className={styles.points}>
          {communityPoints.map((point) => (
            <li key={point.text}>
              <span className={styles.pointIcon}><Icon name={point.icon} size={20} /></span>
              {point.text}
            </li>
          ))}
        </ul>
        {links.community && (
          <ButtonLink href={links.community} variant="outline">
            <Icon name="chat" /> Sumarme por WhatsApp
          </ButtonLink>
        )}
      </div>
      <div className={styles.profile}>
        <div className={styles.ring}>
          <img src={images.author} alt="" loading="lazy" className={styles.avatar} />
        </div>
        <p className={styles.handle}>@empleabilidad.360.oilgas</p>
        <p className={styles.by}>Empleabilidad 360° Oil &amp; Gas · por Juan Pablo Ibarra</p>
        <ButtonLink href={links.instagram} variant="outline">
          <Icon name="instagram" /> Seguinos en Instagram
        </ButtonLink>
      </div>
    </Section>
  );
}
