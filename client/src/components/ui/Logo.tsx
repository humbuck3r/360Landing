import { images } from '../../content/landing';

/** Logo blanco: usarlo solo sobre fondos oscuros. */
export function Logo({ width }: { width: number }) {
  return <img src={images.logo} alt="Empleabilidad 360° Oil & Gas" width={width} height={Math.round((width * 96) / 500)} />;
}
