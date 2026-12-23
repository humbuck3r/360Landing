const env = import.meta.env;

export const apiUrl: string = env.VITE_API_URL || 'http://localhost:4002';

export const links = {
  checkout: env.VITE_CHECKOUT_URL || '#',
  instagram: env.VITE_INSTAGRAM_URL || '#',
  /** Vacío = no se muestra el botón de WhatsApp. */
  community: env.VITE_COMMUNITY_URL || '',
  // Otras webs del proyecto. Vacío = no se muestra el enlace.
  simulator: env.VITE_SIMULATOR_URL || '',
  ebook: env.VITE_EBOOK_URL || '',
};
