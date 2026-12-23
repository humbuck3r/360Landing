import type { IconName } from '../components/ui/Icon';

// Textos de la landing. Las imágenes están en client/public/images.
export const images = {
  hero: '/images/hero.jpg',
  cover: '/images/tapa.jpg',
  index: '/images/indice.jpg',
  author: '/images/autor.jpg',
  simulator: '/images/hero.jpg',
};

export const heroPoints = [
  'Mejorá tu CV y perfil profesional.',
  'Aprendé a posicionarte en Oil & Gas.',
  'Organizá tu búsqueda laboral con estrategia.',
];

// Temas que trabaja el ebook: cinta que se desplaza al bajar.
export const topics = ['CV', 'LinkedIn', 'Entrevistas', 'Contactos', 'Psicotécnicos', 'Preocupacionales', 'Primeros 30 días', 'Oil & Gas'];

// Datos reales del ebook y del autor.
export const facts = [
  { value: '94', label: 'páginas' },
  { value: '5', label: 'módulos' },
  { value: '45 min', label: 'de encuentro grupal online' },
  { value: '+10 años', label: 'de experiencia en RRHH' },
];

export const problems = [
  { before: 'Enviás CV y no recibís respuestas.', after: 'Mejorás tu CV y tu perfil profesional.' },
  { before: 'No sabés cómo destacar tu experiencia.', after: 'Aprendés a comunicar lo que podés aportar.' },
  {
    before: 'No tenés una estrategia clara para acercarte a las empresas.',
    after: 'Organizás tu búsqueda, identificás empresas y desarrollás contactos.',
  },
];

export const pillars: { icon: IconName; title: string; text: string }[] = [
  { icon: 'user', title: 'Lo que sabés hacer.', text: 'Identificá tus fortalezas, competencias y experiencia. Trabajá tu CV y aprendé a comunicar lo que podés aportar.' },
  { icon: 'eye', title: 'Cómo lo mostrás.', text: 'Mejorá tu presentación profesional, optimizá LinkedIn y comunicá tu propuesta de valor.' },
  { icon: 'compass', title: 'Cómo te movés.', text: 'Organizá tu búsqueda, identificá empresas, desarrollá contactos y preparate para entrevistas.' },
];

// Temas y resultado de cada módulo, tal como figuran en el ebook. Son los títulos, sin el contenido.
export const modules = [
  {
    name: 'Qué hacés', image: '/images/modulo-01.jpg', text: 'Tu base profesional: qué sabés hacer y a qué puesto apuntás.',
    topics: ['Experiencia bien definida', 'Formación que realmente suma', 'Posicionamiento', 'Mapa de la industria y puestos', 'Cómo entrar desde otro rubro', 'Documentación y requisitos'],
    result: 'tu frase de posicionamiento y tres experiencias reescritas.',
  },
  {
    name: 'Cómo lo mostrás', image: '/images/modulo-02.jpg', text: 'Tu perfil: CV, LinkedIn y entrevistas que comunican tu valor.',
    topics: ['CV estratégico, no genérico', 'CV antes y después', 'Palabras clave y filtros ATS', 'LinkedIn en 10 puntos', 'Tu presentación en entrevistas', 'Preguntas frecuentes'],
    result: 'tu CV en PDF, tu LinkedIn alineado y tu presentación practicada.',
  },
  {
    name: 'Cómo conseguir trabajo', image: '/images/modulo-03.jpg', text: 'Tu estrategia: canales, contactos y seguimiento.',
    topics: ['Cómo funciona el mercado', 'Canales reales de búsqueda', 'Contacto estratégico', 'Seguimiento de postulaciones', 'Plantillas de mensajes', 'Diagnóstico de tu búsqueda'],
    result: 'una rutina diaria de postulaciones y contactos en marcha.',
  },
  {
    name: 'Cómo destacar', image: '/images/modulo-04.jpg', text: 'Pasar procesos reales y sostener el trabajo.',
    topics: ['Entrevistas en Oil & Gas', 'Cómo hablar de seguridad', 'Psicotécnicos', 'Preocupacionales', 'Adaptación a campo y diagrama', 'Tus primeros 30 días'],
    result: 'respuestas preparadas y tu documentación lista.',
  },
  {
    name: 'Cómo crecer', image: '/images/modulo-05.jpg', text: 'Dejar de ser uno más y construir una carrera.',
    topics: ['De operario a perfil calificado', 'Formación estratégica', 'Visibilidad interna', 'Relación con supervisores', 'Rutas de crecimiento', 'Cómo pedir un ascenso'],
    result: 'tu plan de crecimiento personal.',
  },
];

export const simulatorPoints = [
  'Un puntaje de 0 a 100 y tu nivel: Base, Profesional o Premium.',
  'Tus fortalezas y los puntos donde te conviene enfocarte.',
  'Cuánto te falta para llegar al siguiente nivel.',
];

// Resultado de muestra que se dibuja en la sección del simulador.
export const simulatorExample = { score: 72, levels: ['Base', 'Profesional', 'Premium'], level: 'Profesional' };

// layout: 'ebook' es la tarjeta grande con las páginas; 'wide' ocupa dos columnas.
export const includes: { layout: 'ebook' | 'normal' | 'wide'; icon: IconName; title: string; text: string }[] = [
  { layout: 'ebook', icon: 'file', title: 'Ebook digital', text: 'Más de 90 páginas con contenidos, recomendaciones y herramientas para gestionar tu empleabilidad.' },
  { layout: 'normal', icon: 'pen', title: 'Ejercicios prácticos', text: 'Actividades para trabajar tu CV, LinkedIn, presentación profesional y estrategia de búsqueda, con un checklist al cierre de cada módulo.' },
  { layout: 'normal', icon: 'chat', title: 'Comunidad WhatsApp', text: 'Acceso gratuito a la comunidad Empleabilidad 360° para compartir información, experiencias y conectar.' },
  { layout: 'wide', icon: 'video', title: 'Encuentro grupal', text: 'Un encuentro grupal online único de 45 minutos, donde vamos a despejar dudas sobre el material, explicar cómo ejecutar cada módulo y anticipar los errores o dificultades más frecuentes que pueden aparecer durante el proceso, para que sepas cómo superarlos.' },
];

// La primera es la tapa: se muestra más grande que el resto.
// Los adelantos tienen la parte de abajo borroneada en la propia imagen: el contenido completo no se publica.
export const previews = [
  { src: '/images/tapa.jpg', alt: 'Tapa del ebook Método 360°', caption: 'Tapa del ebook · 94 páginas' },
  { src: '/images/como-funciona.jpg', alt: 'Cómo funciona el Método 360°', caption: 'Cómo funciona el Método 360°' },
  { src: '/images/adelanto-puestos.jpg', alt: 'Adelanto de la página 1.5: los niveles de puestos, de ingreso a conducción', caption: 'Adelanto 1.5 · Puestos: por dónde se entra' },
  { src: '/images/adelanto-ats.jpg', alt: 'Adelanto de la página 2.5: qué es un ATS', caption: 'Adelanto 2.5 · ATS y palabras clave' },
  { src: '/images/adelanto-diagnostico.jpg', alt: 'Adelanto de la página 3.8: embudo de postulaciones, respuestas, entrevistas y ofertas', caption: 'Adelanto 3.8 · Dónde se traba tu búsqueda' },
  { src: '/images/adelanto-30-dias.jpg', alt: 'Adelanto de la página 4.11: la primera semana de trabajo', caption: 'Adelanto 4.11 · Tus primeros 30 días' },
  { src: '/images/checklists.jpg', alt: 'Checklists al final de cada módulo', caption: 'Checklists al final de cada módulo' },
];

export const authorBio = [
  'Juan Pablo Ibarra es un profesional de Recursos Humanos con más de 10 años de experiencia, 8 de ellos vinculados a la industria Oil & Gas.',
  'Creó Empleabilidad 360° para compartir herramientas reales y ayudar a las personas a desarrollar su empleabilidad, conseguir trabajo, crecer y desarrollarse profesionalmente.',
];

// Frase del cierre del módulo 3 del ebook.
export const authorQuote = 'No es el que más CV manda. Es el que mejor estrategia tiene.';

export const authorCompanies = ['Techint', 'Pecom'];

export const authorStats = [
  { value: '+10', label: 'Años en Recursos Humanos' },
  { value: '8', label: 'Años en Oil & Gas' },
];

// Dato del cliente: personas que pasaron por el programa (no por el ebook ni contratadas). Actualizar número y año juntos.
export const programStat = { value: '78', text: 'personas pasaron por el programa Empleabilidad 360° en 2026.' };

// Casos reales, con autorización de cada persona. Textos tal como los pasó el cliente: no agregar datos sin confirmar.
export const cases = [
  {
    name: 'Ramiro Biscardi', role: 'Ingeniero junior · quería entrar', photo: '/images/caso-ramiro.jpg',
    before: 'Recién recibido, no conseguía entrevistas ni sabía hacia dónde orientar su búsqueda.',
    after: 'Con el Plan Base 360° empezó a tener entrevistas, hizo un assessment del grupo Techint y consiguió su primera oportunidad en la industria (diagrama 21x7).',
  },
  {
    name: 'Joel Rodríguez', role: 'Quería su oportunidad en Oil & Gas', photo: '/images/caso-joel.jpg',
    before: 'Buscaba una oportunidad en la industria sin obtener respuesta.',
    after: 'Trabajó su empleabilidad con el Método 360° y consiguió su oportunidad en Oil & Gas.',
  },
  {
    name: 'Cliber Rodríguez', role: 'Ingeniero extranjero · quería crecer', photo: '/images/caso-cliber.jpg',
    before: 'Quería crecer en Oil & Gas y, a la vez, ganar calidad de vida.',
    after: 'Trabajó su empleabilidad y dio un nuevo paso profesional en la industria.',
  },
];

export const purchaseItems = [
  'Ebook digital Método 360°.',
  'Ejercicios prácticos.',
  'Encuentro grupal online de 45 minutos.',
  'Acceso a comunidad de WhatsApp.',
];

export const communityPoints: { icon: IconName; text: string }[] = [
  { icon: 'chat', text: 'Compartí información del sector.' },
  { icon: 'users', text: 'Intercambiá experiencias con otras personas.' },
  { icon: 'compass', text: 'Conectá con quienes también se interesan en Oil & Gas.' },
];

export const purchaseSteps: { icon: IconName; title: string; text: string }[] = [
  { icon: 'lock', title: 'Pagás en Hotmart', text: 'Elegís el medio de pago y completás la compra de forma segura.' },
  { icon: 'mail', title: 'Recibís el acceso', text: 'Llega al correo que ingresaste al comprar, una vez confirmado el pago.' },
  { icon: 'users', title: 'Te sumás al encuentro', text: 'Te avisamos la fecha y el horario del encuentro grupal online.' },
];

export const faq = [
  { question: '¿Necesito experiencia en Oil & Gas?', answer: 'No. Está pensado tanto para quienes quieren ingresar a la industria como para quienes ya trabajan en ella y buscan crecer o cambiar laboralmente.' },
  { question: 'Vengo de otro rubro, ¿me sirve?', answer: 'Sí. El módulo 1 dedica un apartado a traducir la experiencia de otros sectores, como construcción, transporte, gastronomía o fábrica, al idioma de Oil & Gas.' },
  { question: '¿Cuánto tiempo necesito para aplicarlo?', answer: 'El ebook trae un plan de 30 días, organizado semana a semana. El ritmo recomendado es de 30 a 60 minutos por día.' },
  { question: '¿Cómo recibo el ebook?', answer: 'Una vez confirmado el pago, recibirás el acceso al material digital.' },
  { question: '¿Incluye un encuentro grupal?', answer: 'Sí. Incluye un encuentro grupal online único de 45 minutos, donde vamos a despejar dudas sobre el material, explicar cómo ejecutar cada módulo y anticipar los errores o dificultades más frecuentes que pueden aparecer durante el proceso.' },
  { question: '¿La comunidad tiene costo?', answer: 'No. La comunidad de WhatsApp es gratuita y abierta. El encuentro grupal es un beneficio para compradores.' },
  { question: '¿Me garantiza conseguir trabajo?', answer: 'No es una agencia de empleo ni un servicio de colocación laboral. Es una herramienta para aprender a gestionar mejor tu empleabilidad y desarrollar tus propias oportunidades.' },
];

// El punto 8 (Contacto) lleva un link y está en components/sections/Terms.tsx.
export const terms = [
  { title: 'Producto', text: 'El Método 360° – Empleabilidad Oil & Gas es un producto digital creado por Juan Pablo Ibarra. Incluye un ebook en formato digital con ejercicios prácticos, un encuentro grupal online único de 45 minutos y acceso gratuito a la comunidad de WhatsApp Empleabilidad 360°.' },
  { title: 'Compra y pago', text: 'La compra y el pago se realizan a través de la plataforma Hotmart, que procesa la transacción de forma segura. El precio publicado está expresado en pesos argentinos (ARS). Los medios de pago disponibles son los que ofrece Hotmart al momento de la compra.' },
  { title: 'Entrega', text: 'Al tratarse de un producto digital, no hay envío físico. Una vez confirmado el pago, recibirás el acceso al material en el correo electrónico que ingresaste al comprar. Si no lo recibís, revisá la carpeta de spam o escribinos.' },
  { title: 'Encuentro grupal', text: 'El encuentro grupal es un beneficio exclusivo para compradores. Se realiza una única vez, de forma online y con una duración de 45 minutos. La fecha y el horario se comunican a los compradores por los canales de contacto del proyecto. No participar del encuentro no da derecho a reprogramación individual ni a reembolso.' },
  { title: 'Uso del material', text: 'El material es para uso personal. No está permitido copiarlo, revenderlo, compartirlo ni distribuirlo, total o parcialmente, sin autorización por escrito del autor. Todos los contenidos están protegidos por los derechos de propiedad intelectual.' },
  { title: 'Alcance y resultados', text: 'Empleabilidad 360° no es una agencia de empleo ni un servicio de colocación laboral. El Método 360° brinda herramientas para gestionar la empleabilidad y el desarrollo profesional, pero no garantiza contrataciones, entrevistas, ingresos a empresas ni resultados económicos. Los resultados dependen de la aplicación personal de cada persona y de las condiciones del mercado.' },
  { title: 'Reembolsos', text: 'Las solicitudes de reembolso se gestionan a través de Hotmart, de acuerdo con su política de garantía vigente y con la normativa de defensa del consumidor aplicable.' },
];
