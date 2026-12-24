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
export const trust: { before?: string; value?: string; text?: string }[] = [
  { value: '+10 años', text: 'en Recursos Humanos' },
  { value: '8 años', text: 'en Oil & Gas' },
  { before: 'Lideré selección en', value: 'Techint y PECOM' },
  { value: '78 personas', text: 'acompañadas en 2026' },
  { text: '100% online · No vendemos puestos' },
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
  },
  {
    moment: 'Quiero volver o cambiar', name: 'Profesional 360°', price: 350000, duration: '30 días', featured: true,
    summary: '5 sesiones individuales · te entregamos las herramientas listas',
    includes: ['CV, carta, foto y LinkedIn hechos por el equipo', '4 empresas objetivo', 'Simulacro de entrevista con devolución', 'Cómo evaluar una oferta y tus primeros 30 días', 'Consultas por WhatsApp 3 días por semana'],
  },
  {
    moment: 'Quiero crecer', name: 'Premium 360°', price: 550000, duration: '45 días', featured: false,
    summary: '9 sesiones individuales · seguimiento semanal',
    includes: ['Todo lo del Profesional', '2 CV adaptados y 10 empresas objetivo', '2 simulacros y preparaciones exprés', 'Marca personal, negociación y plan de carrera', 'Consultas de lunes a viernes'],
  },
];

export const services = [
  { name: 'CV profesional', price: 50000 },
  { name: 'LinkedIn', price: 60000 },
  { name: 'Pack CV + LinkedIn', price: 90000 },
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

// Son los términos del ebook. Faltan los de los programas y servicios.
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
