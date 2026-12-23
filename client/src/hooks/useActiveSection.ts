import { useEffect, useState } from 'react';

/** Devuelve el id de la sección que está en el medio de la pantalla, o '' si no es ninguna de la lista. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setActive((current) => (isIntersecting ? target.id : current === target.id ? '' : current));
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
