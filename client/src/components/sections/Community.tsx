import { links } from '../../lib/config';
import { ButtonLink } from '../ui/ButtonLink';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Community.module.css';

export function Community() {
  return (
    <Section tone="muted" width="narrow" className={styles.content}>
      <h2>No estás solo/a en tu desarrollo profesional.</h2>
      <p className={styles.text}>
        También podés sumarte gratuitamente a la comunidad Empleabilidad 360°: un espacio para compartir información,
        intercambiar experiencias y conectar con personas interesadas en Oil &amp; Gas y el desarrollo profesional.
      </p>
      <p className={styles.note}>La comunidad es gratuita y abierta.</p>
      <ButtonLink href={links.instagram} variant="outline">
        <Icon name="instagram" /> Seguinos en Instagram
      </ButtonLink>
    </Section>
  );
}
