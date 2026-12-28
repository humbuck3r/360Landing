import { useState } from 'react';
import { Icon } from './Icon';
import styles from './VideoPlayer.module.css';

interface Props {
  src: string;
  poster: string;
  title: string;
}

/** Video vertical. Muestra la portada, con el título y el botón encima, y descarga el video recién cuando lo piden. */
export function VideoPlayer({ src, poster, title }: Props) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return <video src={src} poster={poster} aria-label={title} controls autoPlay playsInline tabIndex={0} ref={(video) => video?.focus()} className={styles.frame} />;
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} className={styles.poster}>
      <img src={poster} alt="" width={720} height={1280} className={styles.frame} />
      <span className={styles.overlay}>
        <span className={styles.title}>{title}</span>
        <span className={styles.play}><Icon name="play" size={18} /> Mirá el video</span>
      </span>
    </button>
  );
}
