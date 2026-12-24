import { images } from '../../content/landing';
import { Section } from '../ui/Section';
import styles from './Author.module.css';

export function Author() {
  return (
    <Section id="autor" tone="dark" className={styles.content}>
      <img src={images.author} alt="Juan Pablo Ibarra" loading="lazy" className={styles.photo} />
      <div>
        <h2>Soy Juan Pablo Ibarra. Estuve del otro lado del escritorio.</h2>
        <p className={styles.text}>
          Lideré reclutamiento y selección en Techint y PECOM. Vi a gente capaz quedarse afuera por no saber mostrarse.
          Por eso creé Empleabilidad 360°.
        </p>
        <div className={styles.fit}>
          <div>
            <h3 className={styles.yes}>Es para vos si…</h3>
            <p>querés entrar, volver o crecer en Oil &amp; Gas, mandaste CV sin respuesta y podés dedicarle 2 h por semana.</p>
          </div>
          <div>
            <h3 className={styles.no}>No es para vos si…</h3>
            <p>buscás que te consigan un puesto o resultados de un día para el otro. Si te piden plata por un puesto, es estafa.</p>
          </div>
        </div>
        <p className={styles.motto}>No busques trabajo. Volvete empleable.</p>
      </div>
    </Section>
  );
}
