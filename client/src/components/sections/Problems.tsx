import { problems } from '../../content/landing';
import { links } from '../../lib/config';
import { ButtonLink } from '../ui/ButtonLink';
import { Section } from '../ui/Section';
import styles from './Problems.module.css';

export function Problems() {
  return (
    <Section>
      <h2>¿Te pasa alguno de estos?</h2>
      <ol className={styles.list} data-reveal="wait">
        {problems.map((problem, index) => (
          <li key={problem}><span className={styles.number}>0{index + 1}</span>{problem}</li>
        ))}
      </ol>
      <div className={styles.banner}>
        <p>No es falta de capacidad. Es que el sector todavía no ve lo que sabés hacer.</p>
        {links.simulator && <ButtonLink href={links.simulator} variant="light">Descubrí qué te frena · test gratis</ButtonLink>}
      </div>
    </Section>
  );
}
