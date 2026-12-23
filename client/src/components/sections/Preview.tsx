import { useState } from 'react';
import { previews } from '../../content/landing';
import { links } from '../../lib/config';
import { ButtonLink } from '../ui/ButtonLink';
import { Icon } from '../ui/Icon';
import { Lightbox } from '../ui/Lightbox';
import { Section } from '../ui/Section';
import styles from './Preview.module.css';

export function Preview() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Section id="ebook">
      <h2 className={styles.title}>Descubrí qué vas a encontrar dentro del Método 360°.</h2>
      <div className={styles.gallery} role="region" aria-label="Páginas de muestra del ebook" data-reveal="wait">
        {previews.map((page, index) => (
          <figure key={page.src} className={styles.page}>
            <button type="button" className={styles.open} onClick={() => setOpen(index)} aria-label={`Ampliar: ${page.caption}`}>
              <img src={page.src} alt={page.alt} loading="lazy" />
              <span className={styles.zoom}><Icon name="zoom" size={18} /></span>
            </button>
            <figcaption>{page.caption}</figcaption>
          </figure>
        ))}
      </div>
      {links.ebook && (
        <ButtonLink href={links.ebook} variant="outline">
          Conocer más sobre el ebook <Icon name="arrow" />
        </ButtonLink>
      )}
      {open !== null && <Lightbox pages={previews} index={open} onChange={setOpen} />}
    </Section>
  );
}
