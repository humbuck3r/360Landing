import styles from './ScoreGauge.module.css';

const arc = 'M 20 100 A 80 80 0 0 1 180 100';

/** Medidor semicircular de 0 a 100, como el de la pantalla de resultado del simulador. */
export function ScoreGauge({ score }: { score: number }) {
  return (
    <div className={styles.gauge}>
      <svg viewBox="0 0 200 112" fill="none" strokeWidth={16} strokeLinecap="round">
        <path d={arc} className={styles.track} />
        <path d={arc} className={styles.fill} pathLength={100} strokeDasharray={`${score} 100`} />
      </svg>
      <div className={styles.score}>
        <span className={styles.value}>{score}</span>
        <span className={styles.total}>/100</span>
      </div>
    </div>
  );
}
