import { useEffect, useRef } from 'react';
import { Icon } from './Icon';
import styles from './Lightbox.module.css';

interface Props {
  pages: { src: string; alt: string; caption: string }[];
  index: number;
  /** Nueva página a mostrar, o null para cerrar. */
  onChange: (index: number | null) => void;
}

/** Páginas en grande. Se maneja con los botones, las flechas del teclado y Escape. */
export function Lightbox({ pages, index, onChange }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const page = pages[index];
  // close() devuelve el foco a la página que se tocó; recién después se desmonta (onClose).
  const close = () => dialog.current?.close();
  const move = (step: number) => onChange((index + step + pages.length) % pages.length);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-label="Páginas del ebook"
      onClose={() => onChange(null)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
      }}
    >
      <div className={styles.stage} onClick={(event) => event.target === event.currentTarget && close()}>
        <img src={page.src} alt={page.alt} />
        <div className={styles.controls}>
          <button type="button" className={styles.button} onClick={() => move(-1)} aria-label="Página anterior"><Icon name="left" size={20} /></button>
          <p className={styles.caption} aria-live="polite">{page.caption}<br />{index + 1} de {pages.length}</p>
          <button type="button" className={styles.button} onClick={() => move(1)} aria-label="Página siguiente"><Icon name="right" size={20} /></button>
        </div>
      </div>
      <button type="button" className={`${styles.button} ${styles.close}`} onClick={close} aria-label="Cerrar"><Icon name="close" size={20} /></button>
    </dialog>
  );
}
