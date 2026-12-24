import { useCtaVisible } from '../../hooks/useCtaVisible';
import { links } from '../../lib/config';
import { externalProps } from '../../lib/links';
import { Icon } from '../ui/Icon';
import styles from './WhatsAppButton.module.css';

/** Botón flotante de contacto. En el celular sube cuando aparece la barra del diagnóstico (DiagnosisBar). */
export function WhatsAppButton() {
  const barHidden = useCtaVisible();
  if (!links.whatsapp) return null;
  return (
    <a
      href={links.whatsapp}
      {...externalProps(links.whatsapp)}
      aria-label="Escribinos por WhatsApp"
      className={`${styles.button} ${barHidden ? '' : styles.raised}`}
    >
      <Icon name="whatsapp" size={30} />
    </a>
  );
}
