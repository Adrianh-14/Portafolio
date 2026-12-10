/**
 * Páginas locales en español: /programador/higuey y /programador/punta-cana.
 * Están escritas con las palabras que usa un cliente que no es técnico
 * ("hacer una página web", "programador", "sistema para mi negocio"…).
 */
export const CITY_SEGMENT = 'programador';

export type City = {
  slug: string;
  name: string;
  /** Nombre para schema.org (areaServed). */
  places: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  searches: string[];
  sectors: { title: string; text: string }[];
  whyLocal: string[];
  faq: { q: string; a: string }[];
};

export const CITIES: City[] = [
  {
    slug: 'higuey',
    name: 'Higüey',
    places: ['Higüey', 'Salvaleón de Higüey', 'La Otra Banda', 'La Altagracia'],
    metaTitle: 'Programador en Higüey | Creación de páginas web y sistemas',
    metaDescription:
      'Programador, desarrollador e ingeniero de software en Higüey, La Altagracia. Creación de páginas web, creación de sistemas, aplicaciones y software a medida para negocios de Higüey. Trato directo y precio cerrado.',
    h1: 'Programador, desarrollador e ingeniero de software en Higüey',
    intro: [
      '¿Necesitas una página web para tu negocio, un sistema para llevar el inventario y la facturación, o una tienda para vender por internet? Soy Adrián Hendrix de Jesús Rubio, programador full stack e ingeniero de software, y vivo en Higüey. Me dedico a la creación de páginas web, la creación de sistemas y la programación de aplicaciones para negocios de Higüey y de toda La Altagracia.',
      'No tienes que saber de tecnología. Me cuentas cómo trabaja tu negocio, en persona aquí en Higüey o por WhatsApp, y yo me encargo de todo: el diseño, la programación, el dominio, el alojamiento y enseñarte a usarlo. Hablas siempre conmigo, la persona que hace el trabajo.',
    ],
    searches: [
      'Programador en Higüey',
      'Desarrollador de software en Higüey',
      'Ingeniero en sistemas en Higüey',
      'Servicios de programación en Higüey',
      'Creación de páginas web en Higüey',
      'Creación de sistemas en Higüey',
      'Diseño de páginas web en Higüey',
      'Desarrollo de sistemas en Higüey',
      'Sistema de facturación con NCF',
      'Sistema de inventario y punto de venta',
      'Ingeniero de software en Higüey',
      'Tienda online para mi negocio',
      'Arreglar o mejorar un sistema que ya tengo',
    ],
    sectors: [
      { title: 'Comercios y colmados', text: 'Punto de venta, inventario, cuentas por cobrar y facturación con NCF para no depender del cuaderno ni del Excel.' },
      { title: 'Ferreterías, agropecuarias y distribuidoras', text: 'Control de existencias por almacén, compras a suplidores, cotizaciones y reportes de ventas.' },
      { title: 'Clínicas, consultorios y farmacias', text: 'Citas, expedientes, inventario de medicamentos y recordatorios por WhatsApp.' },
      { title: 'Colegios, academias y oficinas', text: 'Inscripciones, pagos, notas y portales para padres o clientes.' },
      { title: 'Restaurantes, salones y tiendas', text: 'Página web con menú o catálogo, reservas y pedidos directos por WhatsApp.' },
      { title: 'Profesionales independientes', text: 'Una página propia para que te encuentren en Google y te escriban sin intermediarios.' },
    ],
    whyLocal: [
      'Vivo en Higüey: podemos reunirnos en persona y te atiendo rápido si algo falla.',
      'Conozco cómo trabajan los negocios de la zona: NCF, DGII, pagos por transferencia y clientes que escriben por WhatsApp.',
      'Precio cerrado por escrito antes de empezar, sin cobros sorpresa.',
      'Desarrollador independiente: sin vendedores ni intermediarios, por eso el precio es más justo.',
    ],
    faq: [
      { q: '¿Qué hace un programador o ingeniero de software por mi negocio?', a: 'Crea las herramientas digitales que tu negocio necesita: un sistema para facturar y llevar el inventario, una aplicación para tus clientes, una página web o la automatización de tareas que hoy haces a mano. Tú me dices el problema y yo programo la solución.' },
      { q: '¿Cuánto cuesta una página web en Higüey?', a: 'Depende de lo que necesites. Una página sencilla para presentar tu negocio cuesta mucho menos que una tienda online o un sistema. Escríbeme, te hago preguntas cortas y te doy un precio cerrado por escrito.' },
      { q: '¿Puedes hacerme un sistema de facturación con NCF?', a: 'Sí. Hago sistemas de facturación, inventario y punto de venta con comprobantes fiscales (NCF) y reportes para la DGII, adaptados a cómo trabaja tu negocio.' },
      { q: '¿Nos podemos reunir en persona?', a: 'Sí. Vivo en Higüey y puedo reunirme contigo en tu negocio o en un lugar cercano. También trabajo por WhatsApp y videollamada si lo prefieres.' },
      { q: '¿Qué pasa si después necesito un cambio?', a: 'Sigo disponible después de la entrega para cambios, mejoras y soporte. Si quieres, acordamos un mantenimiento mensual.' },
    ],
  },
  {
    slug: 'punta-cana',
    name: 'Punta Cana',
    places: ['Punta Cana', 'Bávaro', 'Cap Cana', 'Verón', 'Friusa', 'Macao', 'Uvero Alto'],
    metaTitle: 'Programador en Punta Cana y Bávaro | Creación de páginas web y sistemas',
    metaDescription:
      'Programador, desarrollador e ingeniero de software para Punta Cana, Bávaro y Cap Cana: programación de sistemas, aplicaciones, páginas web en varios idiomas y software a medida para hoteles, villas, excursiones y negocios.',
    h1: 'Programador, desarrollador e ingeniero de software en Punta Cana y Bávaro',
    intro: [
      'En Punta Cana tus clientes te buscan desde el celular, muchas veces en inglés y desde otro país. Una buena página web, rápida y en varios idiomas, es la diferencia entre que te reserven a ti o a la competencia. Soy Adrián Hendrix de Jesús Rubio, programador full stack e ingeniero de software con base en Higüey, a minutos de Punta Cana. Me dedico a la creación de páginas web, la creación de sistemas (reservas, inventario, facturación) y la programación de aplicaciones para negocios de Punta Cana, Bávaro, Cap Cana y Verón.',
      'Trabajas directamente conmigo, sin agencias ni intermediarios. Me encargo del diseño, la programación, el dominio, el alojamiento y de que tu página esté lista para salir en Google.',
    ],
    searches: [
      'Programador en Punta Cana',
      'Desarrollador de software en Punta Cana',
      'Ingeniero en sistemas en Punta Cana',
      'Programador en Bávaro',
      'Creación de páginas web en Punta Cana',
      'Creación de sistemas en Punta Cana',
      'Diseño de páginas web en Punta Cana',
      'Desarrollo de páginas web en Bávaro',
      'Página web en inglés y español',
      'Sistema de reservas para excursiones o villas',
      'Tienda online en Punta Cana',
      'Desarrollo de software en Punta Cana',
      'Sistema de inventario para restaurante o tienda',
    ],
    sectors: [
      { title: 'Villas, apartamentos y alquileres', text: 'Página con fotos, disponibilidad, reservas directas y contacto por WhatsApp para depender menos de las plataformas.' },
      { title: 'Excursiones y tour operadores', text: 'Catálogo de tours, reservas en línea, pagos y confirmaciones automáticas en inglés y español.' },
      { title: 'Restaurantes y bares', text: 'Menú digital, reservas, pedidos y una página que aparezca cuando un turista busca dónde comer.' },
      { title: 'Rent-a-car y transporte', text: 'Flota, tarifas, reservas y control de contratos desde un panel.' },
      { title: 'Inmobiliarias', text: 'Listado de propiedades con filtros, fichas en varios idiomas y formulario para interesados.' },
      { title: 'Tiendas y servicios', text: 'Tienda online, inventario, facturación con NCF y punto de venta.' },
    ],
    whyLocal: [
      'Estoy a minutos de Punta Cana: podemos reunirnos en persona en Bávaro, Punta Cana o Verón.',
      'Páginas en español, inglés y otros idiomas, pensadas para turistas e inversionistas extranjeros.',
      'Precio cerrado por escrito antes de empezar, sin cobros sorpresa.',
      'Desarrollador independiente: hablas con la persona que hace el trabajo.',
    ],
    faq: [
      { q: '¿Necesito un programador o una agencia en Punta Cana?', a: 'Si buscas trato directo y un precio justo, un programador independiente es ideal: hablas con quien hace el trabajo, sin intermediarios, y yo me encargo de todo el proyecto de principio a fin.' },
      { q: '¿Haces páginas web en inglés para turistas?', a: 'Sí. Hago páginas en español, inglés y otros idiomas, y cada visitante ve automáticamente la versión de su idioma.' },
      { q: '¿Puedo recibir reservas directas sin pagar comisiones?', a: 'Sí. Puedo hacerte un sistema de reservas propio con calendario, pagos y confirmación por correo o WhatsApp, sin comisiones por reserva.' },
      { q: '¿Cuánto tarda una página web?', a: 'Una página web suele estar lista en 1 a 3 semanas. Un sistema de reservas o una tienda online, entre 1 y 2 meses según lo que necesites.' },
      { q: '¿Atiendes en Bávaro, Cap Cana y Verón?', a: 'Sí. Vivo en Higüey y trabajo con negocios de toda la zona de Punta Cana, en persona o en remoto.' },
    ],
  },
];

export const findCity = (slug: string) => CITIES.find((c) => c.slug === slug) ?? null;
export const cityPath = (slug: string) => `/${CITY_SEGMENT}/${slug}`;
