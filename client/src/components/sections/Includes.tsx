import { images, includes } from '../../content/landing';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import styles from './Includes.module.css';

const layout = { ebook: styles.ebook, wide: styles.wide, normal: '' };

export function Includes() {
  return (
    <Section tone="green">
      <h2 className={styles.title}>Todo lo que necesitás para empezar a trabajar tu empleabilidad.</h2>
      <div className={styles.cards} data-reveal="wait">
        {includes.map((item) => (
          <div key={item.title} className={`${styles.card} ${layout[item.layout]}`}>
            <Icon name={item.icon} size={32} strokeWidth={1.6} className={styles.icon} />
            <h3>{item.title}</h3>
            <p className={styles.text}>{item.text}</p>
            {item.layout === 'ebook' && (
              <div className={styles.pages}>
                <img src={images.cover} alt="" width={745} height={1053} loading="lazy" />
                <img src={images.index} alt="" width={579} height={819} loading="lazy" />
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
