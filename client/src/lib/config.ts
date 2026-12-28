const env = import.meta.env;

export const apiUrl: string = env.VITE_API_URL || 'http://localhost:4002';

const whatsapp: string = env.VITE_WHATSAPP_NUMBER || '';

/** Abre WhatsApp con el mensaje ya escrito. Sin número configurado devuelve '' y el enlace no se muestra. */
export const whatsappLink = (message: string) =>
  whatsapp && `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

/** Teléfono para mostrar: 5492616659200 → +54 9 261 665-9200. */
export const phone = whatsapp.replace(/^54(9)(\d{3})(\d{3})(\d{4})$/, '+54 $1 $2 $3-$4');

/** Agenda del diagnóstico. VITE_CALENDLY_URL permite cambiarla; definida pero vacía, se coordina por WhatsApp. */
const calendly: string = env.VITE_CALENDLY_URL ?? 'https://calendly.com/empleabilidad360oilgas/asesoriasincosto';

export interface DiagnosisRequest {
  name: string;
  email: string;
  whatsapp: string;
  answers: { question: string; answer: string }[];
}

const answersText = ({ answers }: DiagnosisRequest) =>
  answers.map(({ question, answer }) => `${question} ${answer}`).join('\n');

/**
 * Agenda para incrustar, sin la presentación del evento, que ya está contada en la landing.
 * Completa el formulario de Calendly: aN es la pregunta número N del evento, así que dependen de su orden.
 * a2 = WhatsApp, a3 = respuestas del formulario previo.
 */
export function calendlyLink(request?: DiagnosisRequest): string {
  if (!calendly) return '';
  const params: Record<string, string> = {
    hide_event_type_details: '1',
    embed_type: 'Inline',
    embed_domain: location.hostname,
    ...(request && { name: request.name, email: request.email, a2: request.whatsapp, a3: answersText(request) }),
  };
  const query = Object.entries(params).map(([key, value]) => `${key}=${encodeURIComponent(value)}`);
  return `${calendly}?${query.join('&')}`;
}

export const diagnosisWhatsappLink = (request: DiagnosisRequest) =>
  whatsappLink(`Hola, soy ${request.name} y quiero agendar mi diagnóstico sin costo.\n${answersText(request)}\nCorreo: ${request.email}`);

export const links = {
  instagram: env.VITE_INSTAGRAM_URL || '',
  whatsapp: whatsappLink('Hola, vengo de la web de Empleabilidad 360° y tengo una consulta.'),
  // Vacío = no se muestra.
  linkedin: env.VITE_LINKEDIN_URL || '',
  // Otras webs del proyecto. Vacío = no se muestra el enlace.
  simulator: env.VITE_SIMULATOR_URL || '',
  ebook: env.VITE_EBOOK_URL || '',
};
