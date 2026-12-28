import { useEffect } from 'react';

/** Al entrar con un enlace a una sección (por ejemplo /#planes, desde la landing del e-book), baja hasta ella. */
export function useInitialHash() {
  useEffect(() => {
    // El navegador busca la sección antes de que React la dibuje, así que no la encuentra solo.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);
}
