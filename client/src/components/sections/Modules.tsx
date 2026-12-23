import { useRef, useState, type KeyboardEvent } from 'react';
import { modules } from '../../content/landing';
import { Eyebrow } from '../ui/Eyebrow';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Modules.module.css';

const number = (index: number) => `0${index + 1}`;

/** Los 5 módulos del ebook en pestañas: qué temas trabaja cada uno y con qué terminás. */
export function Modules() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = modules[active];

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    const next = (active + step + modules.length) % modules.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <Section id="modulos" tone="muted">
      <Eyebrow>El recorrido del ebook</Eyebrow>
      <h2 className={styles.title}>Cinco módulos, de definir tu perfil a crecer en la industria.</h2>
      <div className={styles.tabs} role="tablist" aria-label="Módulos del ebook" onKeyDown={onKeyDown}>
        {modules.map((module, index) => (
          <button
            key={module.name}
            ref={(element) => { tabs.current[index] = element; }}
            type="button"
            role="tab"
            id={`modulo-${index + 1}`}
            className={styles.tab}
            aria-controls="modulo-panel"
            aria-selected={index === active}
            aria-label={`Módulo ${index + 1}: ${module.name}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            <span className={styles.number}>{number(index)}</span>
            <span className={styles.name}>{module.name}</span>
          </button>
        ))}
      </div>
      <div key={active} id="modulo-panel" role="tabpanel" aria-labelledby={`modulo-${active + 1}`} className={styles.panel}>
        <img src={current.image} alt="" width={780} height={1103} loading="lazy" className={styles.image} />
        <div>
          <p className={styles.label}>Módulo {number(active)}</p>
          <h3 className={styles.heading}>{current.name}</h3>
          <p className={styles.text}>{current.text}</p>
          <ul className={styles.topics}>
            {current.topics.map((topic) => <li key={topic}><Icon name="check" size={18} />{topic}</li>)}
          </ul>
          <p className={styles.result}><strong>Terminás con:</strong> {current.result}</p>
        </div>
      </div>
      <p className={styles.plan}>
        <strong>Incluye un plan de 30 días</strong> para aplicarlo semana a semana, con 30 a 60 minutos por día.
      </p>
    </Section>
  );
}
