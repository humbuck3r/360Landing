import { useEffect, useState } from 'react';

/** true mientras haya algún botón de diagnóstico (marcado con data-cta) a la vista. */
export function useCtaVisible() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setVisible(onScreen.size > 0);
    });
    document.querySelectorAll('[data-cta]').forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, []);

  return visible;
}
