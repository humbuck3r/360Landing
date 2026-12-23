import { images, simulatorExample, simulatorPoints } from '../../content/landing';
import { links } from '../../lib/config';
import { ButtonLink } from '../ui/ButtonLink';
import { Eyebrow } from '../ui/Eyebrow';
import { Icon } from '../ui/Icon';
import { ScoreGauge } from '../ui/ScoreGauge';
import { Section } from '../ui/Section';
import styles from './Simulator.module.css';

/** Invitación al simulador, que es otra aplicación. */
export function Simulator() {
  if (!links.simulator) return null;
  const { score, level, levels } = simulatorExample;

  return (
    <Section id="simulador" tone="muted" className={styles.content}>
      <div>
        <Eyebrow>Simulador de Empleabilidad 360°</Eyebrow>
        <h2 className={styles.title}>¿Qué tan preparado está tu perfil para Oil &amp; Gas?</h2>
        <p className={styles.text}>
          Respondé unas preguntas sobre tu perfil y tu búsqueda laboral, y conocé en minutos en qué nivel estás. Al
          terminar vas a ver:
        </p>
        <ul className={styles.points}>
          {simulatorPoints.map((point) => (
            <li key={point}><Icon name="check" size={20} />{point}</li>
          ))}
        </ul>
        <ButtonLink href={links.simulator} variant="outline">
          Hacer el simulador gratis <Icon name="arrow" />
        </ButtonLink>
        <p className={styles.note}>Sin registro. Ves tu resultado completo sin dejar tus datos.</p>
      </div>
      <div className={styles.visual} role="img" aria-label={`Ejemplo de resultado: ${score} de 100, nivel ${level}`}>
        <img src={images.simulator} alt="" loading="lazy" className={styles.photo} />
        <div className={styles.card} aria-hidden="true">
          <Eyebrow tone="muted">Ejemplo de resultado</Eyebrow>
          <div className={styles.gauge}><ScoreGauge score={score} /></div>
          <p className={styles.level}>Nivel {level}</p>
          <ul className={styles.levels}>
            {levels.map((name) => (
              <li key={name} className={name === level ? styles.current : undefined}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
