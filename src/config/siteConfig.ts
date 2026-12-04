/**
 * CONFIGURACIÓN ÚNICA DE CONTACTO Y SERVICIOS — Otro Ángulo
 */

export const SITE_CONFIG = {
  whatsappNumber: '5491121909703',
  whatsappDefaultMessage:
    'Hola Juli, quiero ordenar la imagen de mi local con Otro Ángulo.',
};

export function getWhatsAppLink(customMessage?: string): string {
  const message = customMessage || SITE_CONFIG.whatsappDefaultMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = getWhatsAppLink();

export interface ServiceCardItem {
  id: string;
  title: string;
  price: string;
  priceDetail?: string;
  description: string;
}

export const SERVICES_LIST: ServiceCardItem[] = [
  {
    id: 'fotos-local',
    title: '25 fotos con luz natural',
    price: '$90.000',
    description:
      'Fotos reales de tu local, productos o servicios. Sin poses raras ni IA.',
  },
  {
    id: 'fotos-equipo',
    title: 'Fotos del equipo',
    price: '$10.000',
    priceDetail: 'por persona',
    description:
      'Una foto por integrante trabajando, con su consentimiento y sin posar.',
  },
  {
    id: 'guia-canales',
    title: 'Guía de canales (PDF)',
    price: '$30.000',
    description:
      'Paso a paso con qué poner en Google, WhatsApp, Instagram o apps. Lo cargás vos sin dar contraseñas.',
  },
  {
    id: 'publicaciones',
    title: 'Publicaciones ML / PedidosYa / Rappi',
    price: '$45.000',
    priceDetail: 'por 10 publicaciones · $5.000 c/u',
    description:
      'Títulos, descripciones y respuestas claras usando fotos reales de tus productos.',
  },
  {
    id: 'carta-menu',
    title: 'Carta, menú o lista de precios',
    price: '$30.000',
    description:
      'Diseño limpio para imprimir o mandar por WhatsApp y redes, adaptado a tu rubro.',
  },
  {
    id: 'manual-marca',
    title: 'Manual de marca (PDF)',
    price: '$60.000',
    description:
      'Tus colores, tus tipografías elegidas y piezas visuales en un PDF listo para imprimir.',
  },
  {
    id: 'vidriera',
    title: 'Vidriera',
    price: '$80.000',
    priceDetail: '· Mantenimiento $40.000',
    description:
      'Diseño, armado y plotter para el frente de tu local. Los materiales se pagan aparte.',
  },
  {
    id: 'logo',
    title: 'Diseño de logo',
    price: 'Desde $60.000',
    description:
      'Logo adaptable a vidriera, redes y envases. Se presupuesta según lo que necesite tu marca.',
  },
];

export type PortfolioCardGroup =
  | 'gato-veggie'
  | 'sano'
  | 'inmuebles'
  | 'comercios'
  | 'cuadros';

export interface PortfolioCardPhoto {
  id: string;
  src: string;
  category: string;
  group: PortfolioCardGroup;
  code: string;
}

const CURATED_PHOTOS_BY_GROUP: Record<
  PortfolioCardGroup,
  { category: string; files: string[] }
> = {
  'gato-veggie': {
    category: 'Gato Veggie',
    files: [
      '/fotos/gato-veggie/5.jpg',
      '/fotos/gato-veggie/6.jpg',
      '/fotos/gato-veggie/2.jpg',
      '/fotos/gato-veggie/4.jpg',
      '/fotos/gato-veggie/3.jpg',
      '/fotos/gato-veggie/8.jpg',
    ],
  },
  sano: {
    category: 'Sano · Libros',
    files: [
      '/fotos/sano/3.jpg',
      '/fotos/sano/5.jpg',
      '/fotos/sano/2.jpg',
      '/fotos/sano/4.jpg',
      '/fotos/sano/6.jpg',
      '/fotos/sano/8.jpg',
    ],
  },
  inmuebles: {
    category: 'Espacios e inmuebles',
    files: [
      '/fotos/molino/7.jpg',
      '/fotos/molino/8.jpg',
      '/fotos/molino/3.jpg',
      '/fotos/molino/1.jpg',
      '/fotos/molino/5.jpg',
    ],
  },
  comercios: {
    category: 'Comercios',
    files: [
      '/fotos/barberia/7.jpg',
      '/fotos/barberia/1.jpg',
      '/fotos/barberia/8.jpg',
      '/fotos/barberia/6.jpg',
      '/fotos/barberia/2.jpg',
    ],
  },
  cuadros: {
    category: 'Cuadros',
    files: [
      '/fotos/cuadros/2.jpg',
      '/fotos/cuadros/5.jpg',
      '/fotos/cuadros/7.jpg',
      '/fotos/cuadros/8.jpg',
    ],
  },
};

const GROUP_ORDER: PortfolioCardGroup[] = [
  'gato-veggie',
  'sano',
  'inmuebles',
  'comercios',
  'cuadros',
];

const PORTFOLIO_GROUPS: PortfolioCardPhoto[][] = GROUP_ORDER.map((group) => {
  const { category, files } = CURATED_PHOTOS_BY_GROUP[group];
  return files.map((src, idx) => ({
    id: `${group}-0${idx + 1}`,
    src,
    category,
    group,
    code: group,
  }));
});

const maxGroupLen = Math.max(...PORTFOLIO_GROUPS.map((g) => g.length));

// Selección curada (solo fotos 9/10+) intercalada por rubro para mostrar versatilidad real
export const PORTFOLIO_CARDS: PortfolioCardPhoto[] = Array.from(
  { length: maxGroupLen },
  (_, idx) => PORTFOLIO_GROUPS.map((group) => group[idx]).filter(Boolean)
).flat();

export interface WorkCaseItem {
  id: PortfolioCardGroup;
  name: string;
  subtitle: string;
  items: string[];
  photos: string[];
  quote?: string;
}

export const WORK_CASES: WorkCaseItem[] = [
  {
    id: 'gato-veggie',
    name: 'Gato Veggie',
    subtitle: 'Comidas, venta por Instagram',
    items: [
      'Fotos reales de cada plato con luz natural y sin filtros raros',
      'Identidad completa de marca',
      'Grilla ordenada para Instagram',
    ],
    photos: CURATED_PHOTOS_BY_GROUP['gato-veggie'].files,
    quote:
      'Cocinábamos con muchísimo cariño, pero las fotos parecían oscuras porque las sacábamos con el celular. Con Otro Ángulo logramos una identidad digital mucho mejor y más profesional.',
  },
  {
    id: 'sano',
    name: 'Sano · Librería de usados',
    subtitle: 'Fotos de producto + publicaciones armadas a medida',
    items: [
      'A partir de las fotos reales de los libros, diseñé piezas listas para subir a redes',
      'Armé collages y placas usando los fondos y la estética que me pidió la marca',
      'Me adapté a su necesidad: no solo fotos crudas, sino publicaciones terminadas',
    ],
    photos: CURATED_PHOTOS_BY_GROUP.sano.files,
    quote:
      'Nuestros clientes pensaban que, al ser libros usados, iban a estar en mal estado. Gracias a la identidad visual de Otro Ángulo quedó claro que vendemos calidad y trabajamos con profesionalismo.',
  },
  {
    id: 'inmuebles',
    name: 'Espacios e inmuebles',
    subtitle: 'Muestra fotográfica de interiores y arquitectura',
    items: [
      'Registro real de ambientes, luz natural y amplitud',
      'Detalle de aberturas, terminaciones y arquitectura',
      'Muestra pensada para inmobiliarias, alquileres y salones',
    ],
    photos: CURATED_PHOTOS_BY_GROUP.inmuebles.files,
  },
  {
    id: 'comercios',
    name: 'Comercios',
    subtitle: 'Fotos reales de locales, mostradores y espacios',
    items: [
      'Fotos reales del local con luz natural',
      'Álbumes ordenados para Google y redes',
      'Registro de herramientas, mostrador y clima del negocio',
    ],
    photos: CURATED_PHOTOS_BY_GROUP.comercios.files,
  },
  {
    id: 'cuadros',
    name: 'Cuadros',
    subtitle: 'Obra propia',
    items: [
      'Fotografía fiel de cada cuadro',
      'Registro visual de la obra sin deformar colores',
      'Imágenes listas para catálogo y redes de venta',
    ],
    photos: CURATED_PHOTOS_BY_GROUP.cuadros.files,
  },
];

export const WORK_STEPS = [
  {
    number: '01',
    title: 'Reservás con el 50%',
    text: 'Me escribís por WhatsApp y señás con el 50% por transferencia o Mercado Pago.',
  },
  {
    number: '02',
    title: 'Contás tu negocio',
    text: 'Completás un formulario corto sobre qué vendés y qué querés destacar.',
  },
  {
    number: '03',
    title: 'Voy a tu local',
    text: 'Saco las fotos reales con luz natural fuera de tu horario pico.',
  },
  {
    number: '04',
    title: 'Recibís todo listo',
    text: 'Te entrego el material terminado en fecha acordada y abonás el 50% restante al recibir.',
  },
];

export const PAIN_POINTS = [
  {
    kicker: '01 · Las fotos',
    title: 'Salen oscuras o apuradas.',
    text: 'No muestran la calidad real de lo que vendés ni el cuidado de tu local.',
  },
  {
    kicker: '02 · La confianza',
    title: 'Las imágenes falsas alejan clientes.',
    text: 'La gente se da cuenta enseguida cuando una foto está hecha con IA.',
  },
  {
    kicker: '03 · Dónde te buscan',
    title: 'Información desordenada en mapas y apps.',
    text: 'Si no quedan claros tus horarios, menú o precios, el cliente sigue de largo.',
  },
  {
    kicker: '04 · Tu tiempo',
    title: 'Atender el negocio te lleva el día.',
    text: 'Necesitás dejar tu imagen lista y prolija sin perder horas editando.',
  },
];

export const SERVICE_FAQS = [
  {
    q: '¿Las fotos son reales?',
    a: 'Sí. Las saco yo en tu local con luz natural. No uso inteligencia artificial ni bancos de imágenes.',
  },
  {
    q: '¿Cómo se paga y en qué moneda están los precios?',
    a: 'Todos los valores están en pesos argentinos, por trabajo cerrado y sin abonos mensuales. Señás el 50% por transferencia o Mercado Pago y pagás el resto al recibir todo.',
  },
  {
    q: '¿Cuánto tarda?',
    a: 'Alrededor de 10 días según lo que incluya tu pedido, siempre acordando la fecha de entrega antes de empezar.',
  },
  {
    q: '¿Necesitás mis contraseñas o manejás mis redes?',
    a: 'No. Te entrego todo armado y una guía simple para que lo cargues vos tranquilo, sin dar contraseñas.',
  },
  {
    q: '¿Salen caras de clientes o de mi equipo?',
    a: 'No, salvo que me lo pidas con su consentimiento. Las fotos del equipo son en su trabajo diario y sin posar.',
  },
  {
    q: '¿Qué pasa si quiero sumar algo después?',
    a: 'Antes de empezar te detallo qué incluye con ejemplos claros. Lo acordado se entrega tal cual y cualquier extra se presupuesta aparte.',
  },
  {
    q: '¿Dónde trabajás?',
    a: 'En tu local en Lanús y zona sur. Para otras zonas cercanas, escribime y lo veo con vos.',
  },
];
