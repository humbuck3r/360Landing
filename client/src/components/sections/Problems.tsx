import { problems } from '../../content/landing';
import { useSelection } from '../../hooks/useSelection';
import { links } from '../../lib/config';
import { ButtonLink } from '../ui/ButtonLink';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Problems.module.css';

/** Las casillas son solo para que la persona se reconozca: no se guardan ni se envían. */
export function Problems() {
  const { selected, toggle } = useSelection();
  const count = selected.length;

  return (
    <Section className={styles.content}>
      <div className={styles.intro}>
        <h2>¿Te pasa alguno de estos?</h2>
        <p className={styles.hint}>Marcá los que te suenan.</p>
      </div>
      <ul className={styles.list} data-reveal="wait">
        {problems.map((problem) => (
          <li key={problem}>
            <label className={styles.option}>
              <input type="checkbox" checked={selected.includes(problem)} onChange={() => toggle(problem)} />
              <span className={styles.box}><Icon name="check" size={18} strokeWidth={3} /></span>
              {problem}
            </label>
          </li>
        ))}
      </ul>
      <div className={styles.banner}>
        <div>
          <p className={styles.count} aria-live="polite">
            {count > 0 && `Marcaste ${count} de ${problems.length}.`}
          </p>
          <p className={styles.message}>No es falta de capacidad. Es que el sector todavía no ve lo que sabés hacer.</p>
        </div>
        {links.simulator && <ButtonLink href={links.simulator} variant="light">Descubrí qué te frena · test gratis</ButtonLink>}
      </div>
    </Section>
  );
}
