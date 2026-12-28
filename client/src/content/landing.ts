import { formatPrice } from '../lib/offer';

// Textos de la landing. Las imágenes están en client/public/images.
export const images = {
  logo: '/images/logo.png',
  hero: '/images/hero.jpg',
  /** Portada del video de presentación. */
  video: '/images/video.jpg',
  author: '/images/autor.jpg',
  simulator: '/images/hero.jpg',
};

export const introVideo = '/videos/presentacion.mp4';

// Datos de confianza de la portada. "78 en 2026" es un dato del cliente: actualizar número y año juntos.
export const trust = [
  { value: '+10 años', text: 'en Recursos Humanos' },
  { value: '8 años', text: 'en Oil & Gas' },
  { value: 'Techint y PECOM', text: 'donde lideré el área de Reclutamiento y Selección' },
  { value: '78 personas', text: 'acompañadas en 2026' },
  { value: '100% online', text: 'No ofrecemos contrataciones' },
];

export const problems = [
  'Mandás CV y nadie te llama',
  'Creés que sin contactos no entrás',
  'No sabés cómo contar tu experiencia',
  'Tu LinkedIn no te ayuda',
  'Te trabás en las entrevistas',
  'Estás estancado en tu puesto',
];

export const pillars = [
  { title: 'Lo que sabés hacer', text: 'Tus fortalezas y tu experiencia traducidas al lenguaje del sector.' },
  { title: 'Cómo mostrás tu perfil', text: 'CV ATS, carta, foto y LinkedIn en el idioma de operadoras y contratistas.' },
  { title: 'Cómo generás oportunidades', text: 'Empresas objetivo, networking, entrevistas y plan de carrera.' },
];

export const simulatorPoints = [
  'Un puntaje de 0 a 100 y tu nivel: Base, Profesional o Premium.',
  'Tus fortalezas y los puntos donde te conviene enfocarte.',
  'Cuánto te falta para llegar al siguiente nivel.',
];

// Resultado de muestra que se dibuja en la sección del simulador.
export const simulatorExample = { score: 72, levels: ['Base', 'Profesional', 'Premium'], level: 'Profesional' };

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

// Precios en pesos argentinos. El del ebook no está acá: sale de server/.env.
export const programs = [
  {
    moment: 'Quiero entrar', name: 'Base 360°', price: 180000, duration: '15 días', featured: false,
    summary: '3 encuentros grupales · armás tus herramientas con nuestras plantillas',
    includes: ['Diagnóstico y calendario día por día', 'CV, LinkedIn y carta: los corregimos y aprobamos', 'Guía de foto y de empresas objetivo', 'Preparación para entrevistas', 'Consultas por WhatsApp 2 días por semana'],
    idealFor: 'Etapas iniciales · Transiciones · Perfiles sin avances',
  },
  {
    moment: 'Quiero volver o cambiar', name: 'Profesional 360°', price: 350000, duration: '30 días', featured: true,
    summary: '5 sesiones individuales · te entregamos las herramientas listas',
    includes: ['CV, carta, foto y LinkedIn hechos por el equipo', '4 empresas objetivo', 'Simulacro de entrevista con devolución', 'Cómo evaluar una oferta y tus primeros 30 días', 'Consultas por WhatsApp 3 días por semana'],
    idealFor: 'Técnicos y profesionales con experiencia · Reposicionamiento',
  },
  {
    moment: 'Quiero crecer', name: 'Premium 360°', price: 550000, duration: '45 días', featured: false,
    summary: '9 sesiones individuales · seguimiento semanal',
    includes: ['Todo lo del Profesional', '2 CV adaptados y 10 empresas objetivo', '2 simulacros y preparaciones exprés', 'Marca personal, negociación y plan de carrera', 'Consultas de lunes a viernes'],
    idealFor: 'Cambios profundos · Búsquedas activas · Procesos complejos',
  },
];

export const services = [
  {
    name: 'Optimización de CV (formato ATS)', price: 50000,
    description: 'Rediseño estratégico de tu CV para que pase los filtros automáticos (ATS) que usan las empresas de Oil & Gas y llegue a manos de un reclutador.',
  },
  {
    name: 'Optimización de LinkedIn', price: 60000,
    description: 'Ajuste completo de tu perfil (titular, extracto, experiencia, palabras clave) para que se posicione mejor en las búsquedas de reclutadores del sector.',
  },
  {
    name: 'Combo CV + LinkedIn', price: 90000,
    description: 'Optimización conjunta de tu CV y tu perfil de LinkedIn, para que ambas herramientas trabajen alineadas en tu búsqueda.',
  },
];

export const faq = [
  { question: '¿Ustedes me consiguen trabajo?', answer: 'No. No ofrecemos puestos ni recibimos CV para búsquedas. Te preparamos para que el sector te vea y generes tus oportunidades.' },
  { question: '¿Necesito experiencia previa en Oil & Gas?', answer: 'No. Si venís de otro rubro, trabajamos cómo traducir tu experiencia. Si no tenés formación del sector, te orientamos sobre qué curso sumar.' },
  { question: '¿Cuánto tiempo tengo que dedicarle?', answer: 'Entre 2 y 5 horas por semana, según el programa.' },
  { question: '¿Es todo online?', answer: 'Sí. Las sesiones y encuentros son por videollamada y las consultas, por WhatsApp.' },
  // Falta que el cliente confirme los medios de pago.
  { question: '¿Cómo pago? ¿Y si estoy fuera de Argentina?', answer: 'Consultanos los medios de pago por WhatsApp. Si estás fuera de Argentina, te pasamos el valor en dólares.' },
  { question: '¿Me piden la contraseña de LinkedIn?', answer: 'Nunca. Te entregamos los textos y la guía, y vos los cargás.' },
];

export const diagnosisSteps = [
  { title: 'Respondés unas preguntas', text: 'tu situación y tu objetivo' },
  { title: 'Elegís tu horario', text: 'te confirmamos por WhatsApp' },
  { title: 'Diagnóstico sin costo', text: 'vemos qué te está frenando' },
  { title: 'Tu próximo paso', text: 'a veces alcanza con el e-book' },
];

// Preguntas del formulario previo a la agenda. Además pide nombre y apellido, correo y WhatsApp.
export const diagnosisQuestions = [
  { question: '¿Cuál es tu objetivo?', options: ['Ingresar a la industria', 'Reinsertarme', 'Desarrollo profesional'] },
  { question: '¿Qué te frena hoy?', options: ['CV', 'LinkedIn', 'Entrevistas', 'Todos'] },
  {
    question: '¿Qué plan te interesa?',
    options: [...programs.map((program) => `${program.name} · ${formatPrice(program.price)}`), 'Todavía no lo sé'],
  },
  { question: '¿Cuándo te gustaría arrancar?', options: ['Ya mismo', 'En 2 a 4 semanas', 'Más adelante'] },
];

interface Term {
  title: string;
  text: string;
  list?: string[];
  closing?: string;
}

// Copiados de la landing anterior. El aviso final está en components/sections/Terms.tsx.
export const terms: Term[] = [
  {
    title: 'Aceptación',
    text: 'Al acceder y contratar los servicios de Empleabilidad 360° Oil & Gas, aceptás estos términos y condiciones en su totalidad.',
  },
  {
    title: 'Servicios',
    text: 'Empleabilidad 360° Oil & Gas ofrece servicios orientados al desarrollo profesional y mejora de la empleabilidad dentro de la industria, incluyendo:',
    list: [
      'Optimización de CV (formato ATS)',
      'Optimización de perfil de LinkedIn',
      'Simulación de entrevistas laborales',
      'Mentorías y asesorías personalizadas',
      'Programas de empleabilidad (Base, Profesional y Premium)',
      'Recursos educativos (ebook y materiales de formación)',
    ],
    closing: 'Importante: La contratación de estos servicios no garantiza la obtención de empleo.',
  },
  {
    title: 'Naturaleza del servicio',
    text: 'Empleabilidad 360° Oil & Gas no es una bolsa de trabajo, ni una consultora de reclutamiento.',
    list: [
      'No se envían CVs a empresas',
      'No se intermedia en procesos de selección',
      'No se garantiza ingreso a ninguna compañía',
    ],
    closing: 'El enfoque es estratégico: mejorar tu posicionamiento y toma de decisiones en el mercado laboral.',
  },
  {
    title: 'Recopilación y uso de datos',
    text: 'Para brindar el servicio, se recopilan datos personales tales como:',
    list: [
      'Nombre completo',
      'Correo electrónico',
      'Número de contacto',
      'Información laboral y académica',
      'Objetivos profesionales',
    ],
    closing: 'Estos datos serán utilizados exclusivamente para el desarrollo del servicio contratado. Se garantiza confidencialidad de la información, no cesión a terceros sin consentimiento y uso únicamente con fines profesionales. Se implementan medidas de seguridad para proteger la información frente a accesos no autorizados.',
  },
  {
    title: 'Responsabilidad del cliente',
    text: 'Al contratar los servicios, el cliente se compromete a:',
    list: [
      'Proporcionar información veraz y actualizada',
      'Cumplir con los tiempos y entregables solicitados',
      'Participar activamente del proceso',
      'No utilizar el material entregado con fines indebidos',
    ],
    closing: 'El resultado del proceso depende en gran parte del nivel de compromiso del cliente.',
  },
  {
    title: 'Limitación de responsabilidad',
    text: 'Empleabilidad 360° Oil & Gas no garantiza resultados específicos en procesos de selección. La inserción laboral depende de múltiples factores externos, entre ellos:',
    list: [
      'Situación del mercado laboral',
      'Nivel de competencia',
      'Perfil profesional del candidato',
      'Decisiones de las empresas',
      'Nivel de ejecución en la búsqueda',
    ],
    closing: 'El servicio brinda estrategia, herramientas y acompañamiento, pero no controla los resultados finales.',
  },
  {
    title: 'Ámbito de aplicación',
    text: 'Estos términos aplican a clientes en Argentina y otros países donde el servicio pueda ser contratado de manera remota.',
  },
  {
    title: 'Legislación aplicable',
    text: 'El servicio se rige por la normativa vigente en la República Argentina, incluyendo:',
    list: [
      'Ley N° 25.326 de Protección de Datos Personales',
      'Decreto Reglamentario N° 1558/2001',
      'Normativas de la Dirección Nacional de Protección de Datos Personales',
    ],
  },
  {
    title: 'Reembolsos',
    text: 'Los servicios cuentan con un plazo de 7 días corridos desde la compra para solicitar reembolso. Luego de ese período, no se realizan devoluciones, especialmente en servicios ya iniciados o entregados.',
  },
  {
    title: 'Modificaciones',
    text: 'Empleabilidad 360° Oil & Gas se reserva el derecho de modificar estos términos en cualquier momento. Las modificaciones entrarán en vigencia desde su publicación.',
  },
];
