/**
 * Páginas "servicio + ciudad" en español, p. ej.
 * /servicios/desarrollo-de-software-a-medida/punta-cana.
 * Compiten con las páginas locales de agencias en búsquedas como
 * "software a medida Punta Cana" o "creación de páginas web Higüey".
 */
import { SERVICES } from './services';

export type LocalService = {
  service: string; // id de SERVICES
  city: string; // slug de CITIES
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  examples: { title: string; text: string }[];
  differences: string[];
  faq: { q: string; a: string }[];
};

const COMMON_DIFFERENCES = [
  'El código es tuyo: al terminar te entrego el código fuente y los accesos. No quedas atado a mí ni pagas licencias.',
  'Trato directo con el programador que hace el trabajo, sin vendedores ni intermediarios.',
  'Precio cerrado por escrito y entregas parciales para que veas el avance desde las primeras semanas.',
  'Soporte después de la entrega por WhatsApp, y en persona en La Altagracia.',
];

export const LOCAL_SERVICES: LocalService[] = [
  {
    service: 'software-a-medida',
    city: 'punta-cana',
    metaTitle: 'Desarrollo de software a medida en Punta Cana | Programador independiente',
    metaDescription:
      'Desarrollo de software a medida en Punta Cana y Bávaro: sistemas para hoteles, villas, restaurantes, tour operadores y comercios. Facturación con NCF y e-CF, pagos con Azul y CardNet. El código es tuyo.',
    h1: 'Desarrollo de software a medida en Punta Cana',
    intro: [
      'Los negocios de Punta Cana y Bávaro trabajan distinto: reservas que llegan por varias plataformas, clientes que pagan en dólares, personal por turnos e inventario que se mueve todos los días. Un programa genérico obliga a tu equipo a adaptarse a él. Un sistema a medida se adapta a cómo ya trabajas.',
      'Soy Adrián Hendrix de Jesús Rubio, programador full stack e ingeniero de software. Vivo en Higüey, a minutos de Punta Cana, y desarrollo sistemas de gestión, aplicaciones web y móviles y portales para empresas de la zona. Me encargo de todo: levantamiento de requerimientos, base de datos, programación, pruebas, puesta en producción y capacitación de tu equipo.',
    ],
    examples: [
      { title: 'Hoteles, villas y alquileres', text: 'Reservas propias, calendario de ocupación, limpieza y mantenimiento, cobros y reportes por propiedad.' },
      { title: 'Tour operadores y excursiones', text: 'Cotizaciones automáticas, reservas, asignación de guías y transporte, pagos y confirmaciones por WhatsApp.' },
      { title: 'Restaurantes y bares', text: 'Inventario en tiempo real, recetas y costos, comandas, cierre de caja y facturación con NCF.' },
      { title: 'Comercios y distribuidoras', text: 'Punto de venta, inventario por sucursal, cuentas por cobrar y facturación electrónica e-CF.' },
      { title: 'Rent-a-car y transporte', text: 'Flota, contratos, tarifas por temporada, depósitos y mantenimiento de vehículos.' },
      { title: 'Inmobiliarias', text: 'Propiedades, clientes interesados, seguimiento de ventas y portal en varios idiomas.' },
    ],
    differences: COMMON_DIFFERENCES,
    faq: [
      { q: '¿Cuánto tarda desarrollar un sistema para mi empresa en Punta Cana?', a: 'Un sistema básico suele estar listo en 4 a 8 semanas y uno más completo en 2 a 4 meses. Trabajo por etapas, así que puedes empezar a usar las primeras funciones antes de que todo esté terminado.' },
      { q: '¿De quién es el código del sistema?', a: 'Tuyo. Al terminar te entrego el código fuente, la base de datos y todos los accesos. Si un día quieres que otra persona lo mantenga, puede hacerlo.' },
      { q: '¿Se puede conectar con pasarelas de pago y con la DGII?', a: 'Sí. Puedo integrar pagos con Azul, CardNet, Stripe o PayPal, facturación con NCF y facturación electrónica e-CF a través de un proveedor autorizado, además de cualquier sistema que tenga API.' },
      { q: '¿También haces aplicaciones móviles?', a: 'Sí. Hago aplicaciones web que se instalan en el celular (PWA) y aplicaciones móviles con React Native, como Catálogo Flash, un sistema de inventario, facturación y caja que funciona en web y en app.' },
    ],
  },
  {
    service: 'software-a-medida',
    city: 'higuey',
    metaTitle: 'Desarrollo de software y creación de sistemas en Higüey | Programador',
    metaDescription:
      'Creación de sistemas a medida en Higüey: facturación con NCF y e-CF, inventario, punto de venta, nómina y gestión para comercios, ferreterías, clínicas y colegios. Programador local, el código es tuyo.',
    h1: 'Desarrollo de software y creación de sistemas en Higüey',
    intro: [
      'Muchos negocios de Higüey todavía llevan el inventario en un cuaderno, facturan en Excel o pagan cada mes por un programa que no hace lo que necesitan. Un sistema a medida pone en orden tus ventas, tu inventario y tus cuentas, y te da reportes claros desde la computadora o el celular.',
      'Soy Adrián Hendrix de Jesús Rubio, programador full stack e ingeniero de software, y vivo en Higüey. Desarrollo sistemas para negocios de Higüey y de toda La Altagracia. Puedo ir a tu negocio, ver cómo trabajas y construir el sistema exacto que necesitas.',
    ],
    examples: [
      { title: 'Colmados, comercios y supermercados', text: 'Punto de venta, inventario, fiao y cuentas por cobrar, cierre de caja y facturación con NCF.' },
      { title: 'Ferreterías y agropecuarias', text: 'Miles de productos con existencias por almacén, cotizaciones, compras a suplidores y reportes de ventas.' },
      { title: 'Clínicas y consultorios', text: 'Citas, historial de pacientes, facturación a seguros y recordatorios por WhatsApp.' },
      { title: 'Colegios y academias', text: 'Inscripciones, mensualidades, calificaciones y portal para padres.' },
      { title: 'Empresas con empleados', text: 'Nómina, ponche (incluso por reconocimiento facial), vacaciones y descuentos de ley.' },
      { title: 'Distribuidoras y fincas', text: 'Rutas de entrega, pedidos de clientes, producción y control de gastos.' },
    ],
    differences: COMMON_DIFFERENCES,
    faq: [
      { q: '¿Cuánto cuesta un sistema para mi negocio en Higüey?', a: 'Depende de lo que necesites. Un punto de venta con inventario cuesta mucho menos que un sistema con varias sucursales y nómina. Te visito o hablamos por WhatsApp y te doy un precio cerrado por escrito.' },
      { q: '¿El sistema funciona si se va el internet?', a: 'Se puede preparar para seguir vendiendo sin internet y sincronizar cuando vuelva la conexión, algo importante en la zona.' },
      { q: '¿De quién es el código del sistema?', a: 'Tuyo. Te entrego el código fuente y los accesos; no pagas licencias mensuales por usar tu propio sistema.' },
      { q: '¿Puedes mejorar un sistema que ya tengo?', a: 'Sí. Reviso lo que tienes, te digo con honestidad en qué estado está y propongo mejoras o una migración si conviene.' },
    ],
  },
  {
    service: 'paginas-web',
    city: 'punta-cana',
    metaTitle: 'Creación y diseño de páginas web en Punta Cana y Bávaro',
    metaDescription:
      'Creación de páginas web en Punta Cana y Bávaro, en español e inglés: rápidas, adaptadas al celular, con reservas, WhatsApp y SEO para salir en Google. Programador independiente con trato directo.',
    h1: 'Creación y diseño de páginas web en Punta Cana',
    intro: [
      'En Punta Cana, la mayoría de tus clientes te encuentra desde el celular y muchos buscan en inglés. Si tu página tarda en cargar, no tiene versión en inglés o no tiene un botón claro para reservar o escribir, ese cliente se va a la competencia.',
      'Hago páginas web para villas, excursiones, restaurantes, rent-a-car, inmobiliarias y negocios de Punta Cana, Bávaro, Cap Cana y Verón. Cada página está programada a medida, carga en menos de dos segundos, está en los idiomas que necesites y queda preparada para salir en Google.',
    ],
    examples: [
      { title: 'Villas y alquileres', text: 'Galería de fotos, disponibilidad, reservas directas sin comisiones y contacto por WhatsApp.' },
      { title: 'Excursiones', text: 'Catálogo de tours con precios, reservas y pagos en línea en inglés y español.' },
      { title: 'Restaurantes', text: 'Menú digital, reservas, ubicación y reseñas para atraer turistas.' },
      { title: 'Inmobiliarias', text: 'Listado de propiedades con filtros y fichas en varios idiomas para inversionistas.' },
      { title: 'Profesionales y clínicas', text: 'Página de presentación con servicios, citas y testimonios.' },
      { title: 'Tiendas', text: 'Catálogo o tienda online con pagos y pedidos por WhatsApp.' },
    ],
    differences: COMMON_DIFFERENCES,
    faq: [
      { q: '¿Cuánto cuesta una página web en Punta Cana?', a: 'Una página de presentación cuesta mucho menos que una con reservas o tienda. Te doy un precio cerrado por escrito antes de empezar, con dominio y alojamiento incluidos si los necesitas.' },
      { q: '¿La página puede estar en inglés y español?', a: 'Sí, y cada visitante ve automáticamente su idioma. Puedo añadir otros idiomas como francés o portugués.' },
      { q: '¿Podré cambiar fotos y precios yo mismo?', a: 'Sí. Incluyo un panel sencillo para que actualices fotos, textos y precios sin saber programar.' },
    ],
  },
  {
    service: 'paginas-web',
    city: 'higuey',
    metaTitle: 'Creación y diseño de páginas web en Higüey | Programador local',
    metaDescription:
      'Creación de páginas web en Higüey para negocios, profesionales y tiendas: rápidas, adaptadas al celular, con botón de WhatsApp y preparadas para salir en Google. Programador de Higüey, trato directo.',
    h1: 'Creación y diseño de páginas web en Higüey',
    intro: [
      'Cuando alguien en Higüey busca un servicio en Google y tu negocio no aparece, ese cliente se va con otro. Una página web propia te da presencia, confianza y una forma directa de que te escriban por WhatsApp, sin depender solo de Instagram o Facebook.',
      'Vivo en Higüey y hago páginas web para negocios de la ciudad y de toda La Altagracia. Te ayudo con los textos, las fotos, el dominio y el alojamiento, y te enseño a actualizarla tú mismo.',
    ],
    examples: [
      { title: 'Comercios y tiendas', text: 'Catálogo de productos con precios y pedidos por WhatsApp.' },
      { title: 'Profesionales', text: 'Abogados, médicos, contadores e ingenieros: servicios, experiencia y contacto.' },
      { title: 'Restaurantes y repostería', text: 'Menú, pedidos, horarios y ubicación en el mapa.' },
      { title: 'Salones y barberías', text: 'Servicios, precios, fotos de trabajos y citas.' },
      { title: 'Colegios y academias', text: 'Información de inscripción, cursos y contacto para padres.' },
      { title: 'Iglesias, fundaciones y eventos', text: 'Actividades, galería, donaciones y formularios.' },
    ],
    differences: COMMON_DIFFERENCES,
    faq: [
      { q: '¿Cuánto cuesta una página web en Higüey?', a: 'Depende de cuántas secciones y funciones necesites. Te hago unas preguntas cortas y te doy un precio cerrado por escrito.' },
      { q: '¿Cuánto tarda en estar lista?', a: 'Una página de presentación suele estar lista en 1 a 3 semanas, según lo rápido que tengamos textos y fotos.' },
      { q: '¿Me ayudas a salir en Google y Google Maps?', a: 'Sí. Dejo la página preparada para Google, la registro en Search Console y te guío para crear tu Perfil de Empresa en Google Maps.' },
    ],
  },
  {
    service: 'aplicaciones-web',
    city: 'punta-cana',
    metaTitle: 'Desarrollo de aplicaciones web y móviles en Punta Cana',
    metaDescription:
      'Desarrollo de aplicaciones web y móviles en Punta Cana: sistemas de reservas, portales de clientes y plataformas para turismo y negocios. React, Next.js, React Native y .NET.',
    h1: 'Desarrollo de aplicaciones web y móviles en Punta Cana',
    intro: [
      'Si tu idea o tu negocio en Punta Cana necesita algo más que una página, como un sistema de reservas, un portal donde tus clientes vean sus pedidos o una app para tu equipo, necesitas una aplicación web o móvil.',
      'Desarrollo aplicaciones de punta a punta con tecnologías modernas como React, Next.js, React Native, .NET y PostgreSQL, desde la primera versión hasta que la usan clientes reales.',
    ],
    examples: [
      { title: 'Reservas y pagos', text: 'Para excursiones, villas, transporte y actividades, con pagos en línea.' },
      { title: 'Portales de clientes', text: 'Para que tus clientes vean pedidos, facturas, contratos o el estado de su servicio.' },
      { title: 'Apps para tu equipo', text: 'Para choferes, guías o técnicos: tareas, rutas, fotos y reportes desde el celular.' },
      { title: 'Plataformas por suscripción (SaaS)', text: 'Para emprendedores que quieren lanzar un producto digital.' },
    ],
    differences: COMMON_DIFFERENCES,
    faq: [
      { q: '¿Haces apps para Android e iPhone?', a: 'Sí, con React Native o como aplicación web instalable (PWA), según lo que más convenga a tu proyecto y presupuesto.' },
      { q: '¿Podemos empezar con una versión pequeña?', a: 'Sí, y lo recomiendo: lanzamos lo esencial rápido, lo pruebas con clientes reales y crecemos desde ahí.' },
      { q: '¿De quién es la aplicación?', a: 'Tuya. Te entrego el código fuente, la base de datos y las cuentas.' },
    ],
  },
  {
    service: 'aplicaciones-web',
    city: 'higuey',
    metaTitle: 'Desarrollo de aplicaciones web y móviles en Higüey',
    metaDescription:
      'Desarrollo de aplicaciones web y móviles en Higüey: apps para negocios, portales de clientes, pedidos y reservas. Programador full stack de Higüey con React, React Native y .NET.',
    h1: 'Desarrollo de aplicaciones web y móviles en Higüey',
    intro: [
      '¿Tienes una idea de aplicación o tu negocio en Higüey necesita una app para tomar pedidos, citas o controlar a tu equipo en la calle? Desarrollo aplicaciones web y móviles a medida, pensadas para usarse desde el celular.',
      'Como programador full stack me encargo del diseño, la programación, el servidor y la publicación, y te acompaño después del lanzamiento.',
    ],
    examples: [
      { title: 'Pedidos y delivery', text: 'Catálogo, pedidos y seguimiento para colmados, restaurantes y tiendas.' },
      { title: 'Citas y turnos', text: 'Para clínicas, salones, talleres y consultorios.' },
      { title: 'Equipos en la calle', text: 'Vendedores, cobradores y técnicos: rutas, cobros y reportes.' },
      { title: 'Ideas de negocio', text: 'Plataformas y apps para emprendedores, desde la primera versión.' },
    ],
    differences: COMMON_DIFFERENCES,
    faq: [
      { q: '¿Cuánto cuesta una aplicación?', a: 'Depende de las funciones. Empezamos con una versión pequeña y te doy precio cerrado por escrito para cada etapa.' },
      { q: '¿La app puede estar en Play Store y App Store?', a: 'Sí, o como aplicación web instalable que no necesita tienda. Te explico qué conviene en tu caso.' },
      { q: '¿De quién es la aplicación?', a: 'Tuya. Te entrego el código fuente y los accesos.' },
    ],
  },
];

export const findLocalService = (serviceId: string, city: string) => LOCAL_SERVICES.find((l) => l.service === serviceId && l.city === city) ?? null;
export const localServicesFor = (serviceId: string) => LOCAL_SERVICES.filter((l) => l.service === serviceId);
export const localServicesInCity = (city: string) => LOCAL_SERVICES.filter((l) => l.city === city);

/** URL pública (español): /servicios/<slug del servicio>/<ciudad>. */
export const localServicePath = (l: LocalService) => `/servicios/${SERVICES.find((s) => s.id === l.service)!.es.slug}/${l.city}`;
