import { useState } from 'react';
import styles from './VideoPlayer.module.css';

interface Props {
  src: string;
  poster: string;
  /** Texto de la imagen de portada, para lectores de pantalla. */
  label: string;
}

/** Video vertical. Muestra solo la portada y descarga el video recién cuando lo piden. */
export function VideoPlayer({ src, poster, label }: Props) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return <video src={src} poster={poster} aria-label={label} controls autoPlay playsInline tabIndex={0} ref={(video) => video?.focus()} className={styles.frame} />;
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} className={styles.play}>
      <img src={poster} alt={`Reproducir: ${label}`} width={290} height={514} className={styles.frame} />
    </button>
  );
}
