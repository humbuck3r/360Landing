import { useState } from 'react';

/** Conjunto de opciones marcadas (casillas). */
export function useSelection() {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (item: string) =>
    setSelected((current) => (current.includes(item) ? current.filter((other) => other !== item) : [...current, item]));
  return { selected, toggle };
}
