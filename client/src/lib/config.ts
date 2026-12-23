const env = import.meta.env;

export const apiUrl: string = env.VITE_API_URL || 'http://localhost:4002';

const whatsapp: string = env.VITE_WHATSAPP_NUMBER || '';
const whatsappText = 'Hola, vengo de la web de Empleabilidad 360° y tengo una consulta.';

/** Teléfono para mostrar: 5492616659200 → +54 9 261 665-9200. */
export const phone = whatsapp.replace(/^54(9)(\d{3})(\d{3})(\d{4})$/, '+54 $1 $2 $3-$4');

export const links = {
  checkout: env.VITE_CHECKOUT_URL || '#',
  instagram: env.VITE_INSTAGRAM_URL || '#',
  /** Contacto directo, con el mensaje ya escrito. Vacío = no se muestra. */
  whatsapp: whatsapp && `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappText)}`,
  /** Invitación al grupo de la comunidad. Vacío = no se muestra el botón. */
  community: env.VITE_COMMUNITY_URL || '',
  // Otras webs del proyecto. Vacío = no se muestra el enlace.
  simulator: env.VITE_SIMULATOR_URL || '',
  ebook: env.VITE_EBOOK_URL || '',
};
