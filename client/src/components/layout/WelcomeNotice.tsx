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
      <h2 id="aviso">Antes de continuar, queremos aclararte algo</h2>
      <p>Empleabilidad 360° no es una bolsa de trabajo ni una consultora de selección.</p>
      <p>
        No ofrecemos puestos laborales ni recibimos CV para búsquedas. Trabajamos con vos para que puedas mejorar tu perfil
        profesional, mostrar tu experiencia y desarrollar una estrategia para ingresar, reinsertarte o crecer en la industria
        Oil &amp; Gas.
      </p>
      <form method="dialog"><button className={styles.button}>Entendido, quiero continuar</button></form>
    </dialog>
  );
}
