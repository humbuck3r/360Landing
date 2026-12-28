import { useEffect, useRef } from 'react';
import styles from './WelcomeNotice.module.css';

const storageKey = 'aviso-visto';

/** Aviso inicial. Se muestra una vez por navegador. */
export function WelcomeNotice() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!localStorage.getItem(storageKey) && !dialog.current?.open) dialog.current?.showModal();
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="aviso" onClose={() => localStorage.setItem(storageKey, '1')} className={styles.notice}>
      <h2 id="aviso">Empleabilidad 360° no es una bolsa de trabajo</h2>
      <p>No ofrecemos empleo ni recibimos CV para búsquedas. Te preparamos para que el sector te vea y generes tus oportunidades.</p>
      <form method="dialog"><button className={styles.button}>Continuar</button></form>
    </dialog>
  );
}
