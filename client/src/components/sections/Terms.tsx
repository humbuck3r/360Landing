import { useEffect } from 'react';
import { terms } from '../../content/landing';
import { useHash } from '../../hooks/useHash';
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
    <Section id="terminos" tone="soft" width="narrow" reveal={false}>
      <div className={styles.header}>
        <h2>Términos y condiciones</h2>
        <a href="#" className={styles.close}>Cerrar</a>
      </div>
      <div className={styles.items}>
        {terms.map((term, index) => (
          <div key={term.title}>
            <h3>{index + 1}. {term.title}</h3>
            <p>{term.text}</p>
            {term.list && <ul>{term.list.map((item) => <li key={item}>{item}</li>)}</ul>}
            {term.closing && <p>{term.closing}</p>}
          </div>
        ))}
        <p className={styles.last}>
          Al contratar cualquiera de los servicios, el cliente declara haber leído, comprendido y aceptado estos términos y condiciones.
        </p>
      </div>
    </Section>
  );
}
