import { previews } from '../../content/landing';
import { links } from '../../lib/config';
import { ButtonLink } from '../ui/ButtonLink';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Preview.module.css';

export function Preview() {
  return (
    <Section id="ebook">
      <h2 className={styles.title}>Descubrí qué vas a encontrar dentro del Método 360°.</h2>
      <div className={styles.gallery} role="region" aria-label="Páginas de muestra del ebook" tabIndex={0}>
        {previews.map((page) => (
          <figure key={page.src} className={styles.page}>
            <img src={page.src} alt={page.alt} loading="lazy" />
            <figcaption>{page.caption}</figcaption>
          </figure>
        ))}
      </div>
      {links.ebook && (
        <ButtonLink href={links.ebook} variant="outline">
          Conocer más sobre el ebook <Icon name="arrow" />
        </ButtonLink>
      )}
    </Section>
  );
}
