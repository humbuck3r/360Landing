import { useState } from 'react';
import { Icon } from './Icon';
import styles from './VideoPlayer.module.css';

interface Props {
  src: string;
  poster: string;
  title: string;
  caption: string;
}

/** Video vertical con su título y botón debajo. Muestra la portada y descarga el video recién cuando lo piden. */
export function VideoPlayer({ src, poster, title, caption }: Props) {
  const [playing, setPlaying] = useState(false);
  const play = () => setPlaying(true);

  return (
    <div className={styles.player}>
      {playing ? (
        <video src={src} poster={poster} aria-label={title} controls autoPlay playsInline tabIndex={0} ref={(video) => video?.focus()} className={styles.frame} />
      ) : (
        // El botón de abajo hace lo mismo: este queda fuera del recorrido con teclado para no repetirlo.
        <button type="button" onClick={play} tabIndex={-1} aria-hidden="true" className={styles.poster}>
          <img src={poster} alt="" width={720} height={1280} className={styles.frame} />
        </button>
      )}
      <p className={styles.title}>{title}</p>
      {playing ? (
        <p className={styles.caption}>{caption}</p>
      ) : (
        <button type="button" onClick={play} className={styles.play}><Icon name="play" size={18} /> Mirá el video</button>
      )}
    </div>
  );
}
