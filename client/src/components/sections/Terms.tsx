import { useEffect } from 'react';
import { terms } from '../../content/landing';
import { useHash } from '../../hooks/useHash';
import { links, phone } from '../../lib/config';
import { externalProps } from '../../lib/links';
import { Section } from '../ui/Section';
import styles from './Terms.module.css';

const hash = '#terminos';

/** Oculta hasta que se entra a #terminos. */
export function Terms() {
  const open = useHash() === hash;

  // Al hacer clic la sección todavía no existe, así que el navegador no puede bajar solo.
  useEffect(() => {
    if (open) document.querySelector(hash)?.scrollIntoView();
  }, [open]);

  if (!open) return null;
  return (
    <Section id="terminos" tone="soft" width="narrow">
      <div className={styles.header}>
        <h2>Términos y condiciones del e-book</h2>
        <a href="#" className={styles.close}>Cerrar</a>
      </div>
      <div className={styles.items}>
        {terms.map((term, index) => (
          <div key={term.title}>
            <h3>{index + 1}. {term.title}</h3>
            <p>{term.text}</p>
          </div>
        ))}
        <div>
          <h3>{terms.length + 1}. Contacto</h3>
          <p>
            Para consultas sobre tu compra o el material, escribinos por Instagram a{' '}
            <a href={links.instagram} {...externalProps(links.instagram)}>@empleabilidad.360.oilgas</a>
            {links.whatsapp && <> o por WhatsApp al <a href={links.whatsapp} {...externalProps(links.whatsapp)}>{phone}</a></>}.
          </p>
        </div>
        <p className={styles.last}>Al realizar la compra, aceptás estos términos y condiciones.</p>
      </div>
    </Section>
  );
}
