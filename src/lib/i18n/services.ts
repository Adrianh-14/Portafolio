import type { Locale } from './config';

type ServiceText = {
  slug: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  includes: string[];
  idealFor: string[];
  faq: { q: string; a: string }[];
};

export type Service = { id: string; relatedTags: string[] } & Record<Locale, ServiceText>;

/**
 * Páginas de servicios. Cada una apunta a búsquedas concretas
 * ("desarrollo de software Higüey", "web developer Punta Cana"…).
 * Edita aquí el texto si quieres cambiar lo que ofreces.
 */
export const SERVICES: Service[] = [
  {
    id: 'software-a-medida',
    relatedTags: ['HR', '.NET', 'SaaS', 'Sistema'],
    es: {
      slug: 'desarrollo-de-software-a-medida',
      name: 'Creación de sistemas y software a medida',
      short: 'Sistemas de inventario, facturación con NCF, punto de venta, nómina y gestión hechos para cómo trabaja tu negocio.',
      metaTitle: 'Creación y desarrollo de sistemas a medida en Higüey y Punta Cana',
      metaDescription:
        'Creación y desarrollo de sistemas a medida en Higüey, Punta Cana y República Dominicana: inventario, facturación con NCF, punto de venta, nómina y gestión. Desarrollador full stack independiente.',
      h1: 'Creación de sistemas y software a medida en Higüey, Punta Cana y República Dominicana',
      intro: [
        'Si tu negocio funciona con hojas de Excel, cuadernos o un programa que no se adapta a tu forma de trabajar, un sistema a medida te ahorra horas cada semana. Desarrollo sistemas de gestión pensados para negocios de Higüey, Punta Cana y el resto de La Altagracia: colmados, ferreterías, farmacias, distribuidoras, consultorios, hoteles y empresas de servicios.',
        'Como desarrollador full stack me encargo de todo: base de datos, servidor, panel web, usuarios y permisos, reportes y la puesta en producción. Ya construí un sistema de recursos humanos con nómina automatizada y ponche por reconocimiento facial, así que sé lo que implica un sistema que se usa todos los días.',
      ],
      includes: [
        'Inventario, compras y control de existencias por almacén o sucursal',
        'Facturación con comprobantes fiscales (NCF), facturación electrónica e-CF mediante proveedor autorizado y reportes para la DGII',
        'Pagos con tarjeta mediante Azul, CardNet, Stripe o PayPal',
        'Punto de venta (POS) y cuadre de caja',
        'Nómina, ponche y gestión de empleados',
        'Usuarios, roles y permisos, con acceso desde la computadora o el celular',
        'Reportes, gráficos y exportación a Excel o PDF',
      ],
      idealFor: ['Comercios y distribuidoras de Higüey', 'Hoteles, villas y tour operadores de Punta Cana y Bávaro', 'Consultorios, colegios y oficinas', 'Empresas que quieren dejar el Excel'],
      faq: [
        { q: '¿Por qué un sistema a medida y no uno ya hecho?', a: 'Un sistema a medida se adapta a tus procesos, no al revés. Pagas por lo que usas, sin licencias por usuario, y el sistema puede crecer con tu negocio.' },
        { q: '¿El sistema funciona en la nube o en mi computadora?', a: 'Normalmente en la nube, para que puedas entrar desde cualquier lugar, pero también puede funcionar en tu red local si lo prefieres.' },
        { q: '¿Puedo migrar los datos que ya tengo en Excel?', a: 'Sí. Importo tus productos, clientes y empleados desde Excel u otro sistema para que empieces con todo cargado.' },
        { q: '¿De quién es el código del sistema?', a: 'Tuyo. Al terminar te entrego el código fuente, la base de datos y los accesos. No pagas licencias por usar tu propio sistema.' },
      ],
    },
    en: {
      slug: 'custom-software-development',
      name: 'Custom software and management systems',
      short: 'Inventory, invoicing, point of sale, payroll and management systems built around how your business actually works.',
      metaTitle: 'Custom software development in Punta Cana, Dominican Republic',
      metaDescription:
        'Custom software development in Punta Cana and the Dominican Republic: inventory, invoicing, point of sale, payroll and management systems. Independent full stack developer, remote-friendly.',
      h1: 'Custom software development in Punta Cana and the Dominican Republic',
      intro: [
        'If your business runs on spreadsheets, notebooks or software that does not fit the way you work, a custom system saves you hours every week. I build management systems for businesses in Punta Cana, Bávaro, Higüey and across the Dominican Republic, and for clients abroad: retail, distributors, clinics, hotels, villas and service companies.',
        'As a full stack developer I handle everything: database, backend, web dashboard, users and permissions, reports and deployment. I have already built an HR system with automated payroll and facial-recognition time tracking, so I know what a system used every day requires.',
      ],
      includes: [
        'Inventory, purchasing and stock control per warehouse or branch',
        'Invoicing, including Dominican fiscal receipts (NCF) when needed',
        'Point of sale (POS) and cash register closing',
        'Payroll, time tracking and employee management',
        'Users, roles and permissions, accessible from desktop or mobile',
        'Reports, charts and Excel or PDF export',
      ],
      idealFor: ['Hotels, villas and tour operators in Punta Cana', 'Retailers and distributors', 'Clinics, schools and offices', 'Companies abroad that need a remote developer'],
      faq: [
        { q: 'Why custom software instead of an off-the-shelf product?', a: 'Custom software adapts to your processes, not the other way around. No per-user licenses, and it grows with your business.' },
        { q: 'Is it cloud-based?', a: 'Usually yes, so you can access it from anywhere, but it can also run on your local network if you prefer.' },
        { q: 'Can you import my existing data?', a: 'Yes. I import your products, customers and employees from Excel or your current system.' },
      ],
    },
    pt: {
      slug: 'desenvolvimento-de-software-sob-medida',
      name: 'Software sob medida e sistemas de gestão',
      short: 'Sistemas de estoque, faturamento, ponto de venda, folha de pagamento e gestão feitos para o jeito que sua empresa trabalha.',
      metaTitle: 'Desenvolvimento de software sob medida | Desenvolvedor full stack remoto',
      metaDescription:
        'Desenvolvimento de software sob medida: estoque, faturamento, ponto de venda, folha de pagamento e gestão. Desenvolvedor full stack independente em Punta Cana, República Dominicana, com trabalho remoto.',
      h1: 'Desenvolvimento de software sob medida, em Punta Cana e remoto',
      intro: [
        'Se a sua empresa funciona com planilhas, cadernos ou um programa que não se adapta ao seu jeito de trabalhar, um sistema sob medida economiza horas toda semana. Desenvolvo sistemas de gestão para empresas de Punta Cana, Higüey e de toda a República Dominicana, e para clientes de outros países de forma remota.',
        'Como desenvolvedor full stack cuido de tudo: banco de dados, backend, painel web, usuários e permissões, relatórios e publicação. Já construí um sistema de RH com folha de pagamento automatizada e ponto por reconhecimento facial.',
      ],
      includes: [
        'Estoque, compras e controle por depósito ou filial',
        'Faturamento e emissão de comprovantes',
        'Ponto de venda (PDV) e fechamento de caixa',
        'Folha de pagamento, ponto e gestão de funcionários',
        'Usuários, perfis e permissões, acessível do computador ou celular',
        'Relatórios, gráficos e exportação para Excel ou PDF',
      ],
      idealFor: ['Comércios e distribuidoras', 'Hotéis e operadores de turismo', 'Clínicas, escolas e escritórios', 'Empresas que querem sair das planilhas'],
      faq: [
        { q: 'Por que um sistema sob medida e não um pronto?', a: 'Um sistema sob medida se adapta aos seus processos. Sem licenças por usuário, e cresce junto com a sua empresa.' },
        { q: 'O sistema funciona na nuvem?', a: 'Normalmente sim, para acessar de qualquer lugar, mas também pode rodar na sua rede local.' },
        { q: 'Posso importar os dados que já tenho?', a: 'Sim. Importo produtos, clientes e funcionários a partir do Excel ou do seu sistema atual.' },
      ],
    },
  },
  {
    id: 'paginas-web',
    relatedTags: ['Web', 'Landing'],
    es: {
      slug: 'diseno-de-paginas-web',
      name: 'Creación de páginas web',
      short: 'Sitios rápidos, bonitos y preparados para salir en Google, con botón de WhatsApp y formulario de contacto.',
      metaTitle: 'Creación y diseño de páginas web en Higüey y Punta Cana',
      metaDescription:
        'Creación, diseño y desarrollo de páginas web en Higüey, Punta Cana y La Altagracia: sitios rápidos, adaptados al celular, con SEO para salir en Google y botón de WhatsApp.',
      h1: 'Creación y diseño de páginas web en Higüey y Punta Cana',
      intro: [
        'Tu página web es lo primero que ve un cliente cuando te busca en Google. Diseño páginas web para negocios de Higüey, Punta Cana, Bávaro y todo el país: rápidas, adaptadas al celular y preparadas para posicionarse en buscadores.',
        'No uso plantillas pesadas: cada sitio está programado para cargar en menos de dos segundos, con la información que tus clientes buscan y un camino directo para escribirte por WhatsApp o cotizar.',
      ],
      includes: [
        'Diseño a medida adaptado a celular, tableta y computadora',
        'SEO técnico: títulos, descripciones, sitemap y datos estructurados para Google',
        'Botón de WhatsApp y formulario de contacto o cotización',
        'Panel para que cambies textos, fotos y productos tú mismo',
        'Dominio propio, certificado SSL y alojamiento rápido',
        'Versión en varios idiomas para clientes y turistas extranjeros',
      ],
      idealFor: ['Restaurantes, tiendas y salones de Higüey', 'Hoteles, villas, excursiones y rent-a-car en Punta Cana', 'Profesionales independientes', 'Negocios que hoy solo tienen Instagram'],
      faq: [
        { q: '¿La página va a salir en Google?', a: 'La dejo preparada con SEO técnico y la registro en Google Search Console. El posicionamiento depende también de tu contenido, tus reseñas y el tiempo, pero parte con una base sólida.' },
        { q: '¿Puedo editar la página yo mismo?', a: 'Sí. Si lo necesitas incluyo un panel sencillo para cambiar textos, fotos y precios sin saber programar.' },
        { q: '¿Puede estar en inglés para turistas?', a: 'Sí. Hago sitios en español, inglés y otros idiomas, algo muy útil para negocios de Punta Cana y Bávaro.' },
      ],
    },
    en: {
      slug: 'web-design-and-development',
      name: 'Business websites',
      short: 'Fast, good-looking websites ready to rank on Google, with WhatsApp button and contact form.',
      metaTitle: 'Web design and development in Punta Cana and Bávaro',
      metaDescription:
        'Web design and development in Punta Cana, Bávaro and the Dominican Republic: fast, mobile-first websites with SEO, multilingual content and WhatsApp contact. Independent full stack developer.',
      h1: 'Web design and development in Punta Cana and the Dominican Republic',
      intro: [
        'Your website is the first thing clients see when they search for you. I build websites for businesses in Punta Cana, Bávaro, Cap Cana and across the Dominican Republic, and for clients abroad: fast, mobile-first and ready to rank on search engines.',
        'No heavy templates: every site is coded to load in under two seconds, with the information your customers look for and a direct path to contact you or book.',
      ],
      includes: [
        'Custom design for phone, tablet and desktop',
        'Technical SEO: titles, descriptions, sitemap and structured data',
        'WhatsApp button and contact or quote form',
        'Admin panel so you can edit texts, photos and products yourself',
        'Custom domain, SSL certificate and fast hosting',
        'Multilingual versions (English, Spanish and more) for international guests',
      ],
      idealFor: ['Hotels, villas, excursions and car rentals in Punta Cana', 'Restaurants and shops', 'Freelancers and consultants', 'Businesses that only have Instagram today'],
      faq: [
        { q: 'Will my website show up on Google?', a: 'I ship it with technical SEO and set up Google Search Console. Rankings also depend on your content, reviews and time, but you start on a solid foundation.' },
        { q: 'Can I edit the website myself?', a: 'Yes. When needed I include a simple admin panel to change texts, photos and prices without coding.' },
        { q: 'Can the site be in English and Spanish?', a: 'Yes. Multilingual sites are especially useful for tourism businesses in Punta Cana and Bávaro.' },
      ],
    },
    pt: {
      slug: 'criacao-de-sites',
      name: 'Sites para empresas',
      short: 'Sites rápidos, bonitos e prontos para aparecer no Google, com botão de WhatsApp e formulário de contato.',
      metaTitle: 'Criação de sites profissionais | Desenvolvedor full stack remoto',
      metaDescription:
        'Criação de sites rápidos, responsivos e otimizados para o Google, com botão de WhatsApp e versões em vários idiomas. Desenvolvedor full stack independente em Punta Cana, com trabalho remoto.',
      h1: 'Criação de sites profissionais, em Punta Cana e remoto',
      intro: [
        'Seu site é a primeira coisa que o cliente vê quando procura por você. Crio sites para empresas da República Dominicana, do Brasil e de outros países: rápidos, pensados para o celular e prontos para aparecer nos buscadores.',
        'Sem modelos pesados: cada site é programado para carregar em menos de dois segundos, com as informações que seus clientes procuram e um caminho direto para entrar em contato.',
      ],
      includes: [
        'Design sob medida para celular, tablet e computador',
        'SEO técnico: títulos, descrições, sitemap e dados estruturados',
        'Botão de WhatsApp e formulário de contato ou orçamento',
        'Painel para você editar textos, fotos e produtos',
        'Domínio próprio, certificado SSL e hospedagem rápida',
        'Versões em vários idiomas',
      ],
      idealFor: ['Pousadas, hotéis e turismo', 'Restaurantes e lojas', 'Profissionais autônomos', 'Negócios que hoje só têm Instagram'],
      faq: [
        { q: 'Meu site vai aparecer no Google?', a: 'Entrego com SEO técnico e configuro o Google Search Console. O posicionamento também depende do conteúdo, das avaliações e do tempo.' },
        { q: 'Posso editar o site sozinho?', a: 'Sim. Se precisar, incluo um painel simples para mudar textos, fotos e preços sem programar.' },
        { q: 'O site pode ter vários idiomas?', a: 'Sim. Faço sites em português, espanhol, inglês e outros idiomas.' },
      ],
    },
  },
  {
    id: 'aplicaciones-web',
    relatedTags: ['SaaS', 'TS', 'Web App'],
    es: {
      slug: 'desarrollo-de-aplicaciones-web',
      name: 'Aplicaciones web y SaaS',
      short: 'Plataformas con usuarios, pagos, reservas y paneles de control, listas para crecer.',
      metaTitle: 'Desarrollo de aplicaciones web y SaaS en República Dominicana',
      metaDescription:
        'Desarrollo de aplicaciones web, plataformas SaaS, sistemas de reservas y portales de clientes en República Dominicana. Desarrollador full stack en Higüey y Punta Cana, React, Next.js y .NET.',
      h1: 'Desarrollo de aplicaciones web y plataformas SaaS',
      intro: [
        'Una aplicación web es software que tus clientes o tu equipo usan desde el navegador, sin instalar nada: un sistema de reservas, un portal de clientes, una plataforma por suscripción o una herramienta interna. Las desarrollo de punta a punta con tecnologías modernas como React, Next.js, .NET y PostgreSQL.',
        'Trabajo con emprendedores y empresas de Higüey, Punta Cana, Santo Domingo y de otros países que quieren lanzar un producto digital o automatizar un proceso, desde la primera versión hasta que está en manos de usuarios reales.',
      ],
      includes: [
        'Registro e inicio de sesión de usuarios, roles y permisos',
        'Pagos en línea, suscripciones y facturación',
        'Reservas, citas y calendarios',
        'Paneles de control con métricas en tiempo real',
        'Integraciones con WhatsApp, correo, APIs y otros sistemas',
        'Infraestructura en la nube escalable y copias de seguridad',
      ],
      idealFor: ['Emprendedores que quieren lanzar un SaaS', 'Tour operadores y empresas de turismo con reservas', 'Empresas que necesitan un portal de clientes', 'Startups que buscan un desarrollador full stack'],
      faq: [
        { q: '¿Cuál es la diferencia entre una página web y una aplicación web?', a: 'Una página web informa; una aplicación web hace cosas: guarda datos, tiene usuarios, procesa pagos o reservas.' },
        { q: '¿Puedes empezar con una versión pequeña (MVP)?', a: 'Sí, y lo recomiendo. Lanzamos lo esencial rápido, lo pruebas con clientes reales y luego crecemos sobre esa base.' },
        { q: '¿Funciona también en el celular?', a: 'Sí. Todas mis aplicaciones son responsivas y pueden instalarse en el celular como app (PWA).' },
      ],
    },
    en: {
      slug: 'web-application-development',
      name: 'Web applications and SaaS',
      short: 'Platforms with users, payments, bookings and dashboards, built to scale.',
      metaTitle: 'Web application and SaaS development | Remote full stack developer',
      metaDescription:
        'Web application and SaaS development: booking systems, client portals, dashboards and subscription platforms with React, Next.js and .NET. Remote full stack developer based in Punta Cana.',
      h1: 'Web application and SaaS development',
      intro: [
        'A web application is software your customers or team use in the browser, with nothing to install: a booking system, a client portal, a subscription platform or an internal tool. I build them end to end with modern technologies such as React, Next.js, .NET and PostgreSQL.',
        'I work with founders and companies in the Dominican Republic, the United States and elsewhere who want to launch a digital product or automate a process, from the first version until it is in the hands of real users.',
      ],
      includes: [
        'User sign-up and login, roles and permissions',
        'Online payments, subscriptions and billing',
        'Bookings, appointments and calendars',
        'Dashboards with real-time metrics',
        'Integrations with WhatsApp, email, APIs and other systems',
        'Scalable cloud infrastructure and backups',
      ],
      idealFor: ['Founders launching a SaaS', 'Tour operators and tourism companies with bookings', 'Companies that need a client portal', 'Startups looking for a nearshore full stack developer'],
      faq: [
        { q: "What's the difference between a website and a web app?", a: 'A website informs; a web app does things: it stores data, has users and processes payments or bookings.' },
        { q: 'Can we start with an MVP?', a: 'Yes, and I recommend it. We ship the essentials fast, validate with real users and grow from there.' },
        { q: 'Does it work on mobile?', a: 'Yes. All my apps are responsive and can be installed on a phone as a PWA.' },
      ],
    },
    pt: {
      slug: 'desenvolvimento-de-aplicacoes-web',
      name: 'Aplicações web e SaaS',
      short: 'Plataformas com usuários, pagamentos, reservas e painéis, prontas para crescer.',
      metaTitle: 'Desenvolvimento de aplicações web e SaaS | Desenvolvedor full stack remoto',
      metaDescription:
        'Desenvolvimento de aplicações web e SaaS: reservas, portais de clientes, painéis e plataformas por assinatura com React, Next.js e .NET. Desenvolvedor full stack remoto.',
      h1: 'Desenvolvimento de aplicações web e plataformas SaaS',
      intro: [
        'Uma aplicação web é um software que seus clientes ou sua equipe usam no navegador, sem instalar nada: um sistema de reservas, um portal de clientes, uma plataforma por assinatura ou uma ferramenta interna. Desenvolvo de ponta a ponta com React, Next.js, .NET e PostgreSQL.',
        'Trabalho com empreendedores e empresas da República Dominicana, do Brasil e de outros países que querem lançar um produto digital ou automatizar um processo.',
      ],
      includes: [
        'Cadastro e login de usuários, perfis e permissões',
        'Pagamentos online, assinaturas e cobrança',
        'Reservas, agendamentos e calendários',
        'Painéis com métricas em tempo real',
        'Integrações com WhatsApp, e-mail, APIs e outros sistemas',
        'Infraestrutura em nuvem escalável e backups',
      ],
      idealFor: ['Empreendedores lançando um SaaS', 'Empresas de turismo com reservas', 'Empresas que precisam de um portal de clientes', 'Startups buscando um desenvolvedor full stack'],
      faq: [
        { q: 'Qual a diferença entre site e aplicação web?', a: 'Um site informa; uma aplicação web faz coisas: guarda dados, tem usuários e processa pagamentos ou reservas.' },
        { q: 'Podemos começar com um MVP?', a: 'Sim, e recomendo. Lançamos o essencial rápido, validamos com usuários reais e crescemos a partir daí.' },
        { q: 'Funciona no celular?', a: 'Sim. Todas as minhas aplicações são responsivas e podem ser instaladas como app (PWA).' },
      ],
    },
  },
  {
    id: 'tiendas-online',
    relatedTags: ['E-commerce'],
    es: {
      slug: 'tiendas-online-ecommerce',
      name: 'Tiendas online (e-commerce)',
      short: 'Vende por internet con catálogo, carrito, pagos con tarjeta y pedidos por WhatsApp.',
      metaTitle: 'Tiendas online y e-commerce en Higüey, Punta Cana y RD',
      metaDescription:
        'Desarrollo de tiendas online en República Dominicana: catálogo, carrito, pagos con tarjeta, pedidos por WhatsApp e inventario. Desarrollador full stack en Higüey y Punta Cana.',
      h1: 'Tiendas online y e-commerce en República Dominicana',
      intro: [
        'Vender por internet ya no es solo para grandes empresas. Desarrollo tiendas online para negocios de Higüey, Punta Cana y todo el país, con catálogo, carrito de compras, pagos con tarjeta y pedidos por WhatsApp, conectadas a tu inventario.',
        'Ya construí Mis Gustos Shop, un e-commerce de cosméticos, perfumes y artículos del hogar, así que conozco los retos reales de vender en línea en República Dominicana: envíos, métodos de pago y atención al cliente.',
      ],
      includes: [
        'Catálogo con categorías, filtros y búsqueda',
        'Carrito, checkout y pagos con tarjeta o transferencia',
        'Pedidos directos por WhatsApp',
        'Inventario sincronizado y alertas de existencias',
        'Panel para gestionar productos, pedidos y clientes',
        'SEO para que tus productos aparezcan en Google',
      ],
      idealFor: ['Tiendas de ropa, cosméticos y perfumes', 'Ferreterías y distribuidoras', 'Emprendedores que venden por Instagram', 'Tiendas de souvenirs y productos para turistas'],
      faq: [
        { q: '¿Qué métodos de pago se pueden usar?', a: 'Tarjeta de crédito y débito mediante pasarelas de pago, transferencia bancaria y pago contra entrega, según lo que prefieras.' },
        { q: '¿Me cobras comisión por venta?', a: 'No. A diferencia de las plataformas por suscripción, la tienda es tuya y no pagas comisiones al desarrollador.' },
        { q: '¿Puedo conectar la tienda a mi inventario?', a: 'Sí. La tienda puede compartir inventario con tu punto de venta o sistema de gestión.' },
      ],
    },
    en: {
      slug: 'ecommerce-development',
      name: 'Online stores (e-commerce)',
      short: 'Sell online with a catalog, cart, card payments and WhatsApp orders.',
      metaTitle: 'E-commerce development in Punta Cana and the Dominican Republic',
      metaDescription:
        'Online store development: product catalog, cart, card payments, WhatsApp orders and inventory sync. Independent full stack developer in Punta Cana, Dominican Republic, working remotely.',
      h1: 'E-commerce and online store development',
      intro: [
        'I build online stores with a product catalog, shopping cart, card payments and WhatsApp orders, connected to your inventory, for businesses in the Dominican Republic and abroad.',
        'I built Mis Gustos Shop, an e-commerce store for cosmetics, perfumes and home goods, so I know the real challenges of selling online: shipping, payment methods and customer service.',
      ],
      includes: [
        'Catalog with categories, filters and search',
        'Cart, checkout and card or bank-transfer payments',
        'Direct orders over WhatsApp',
        'Synced inventory and stock alerts',
        'Admin panel for products, orders and customers',
        'SEO so your products show up on Google',
      ],
      idealFor: ['Fashion, cosmetics and perfume stores', 'Distributors and wholesalers', 'Brands selling on Instagram', 'Souvenir and tourist shops'],
      faq: [
        { q: 'Which payment methods can I use?', a: 'Credit and debit cards through payment gateways, bank transfer and cash on delivery, depending on your needs.' },
        { q: 'Do you charge a commission per sale?', a: 'No. Unlike subscription platforms, the store is yours and you pay no commissions to the developer.' },
        { q: 'Can the store connect to my inventory?', a: 'Yes. It can share inventory with your point of sale or management system.' },
      ],
    },
    pt: {
      slug: 'criacao-de-loja-virtual',
      name: 'Lojas virtuais (e-commerce)',
      short: 'Venda pela internet com catálogo, carrinho, pagamentos com cartão e pedidos pelo WhatsApp.',
      metaTitle: 'Criação de loja virtual e e-commerce | Desenvolvedor full stack',
      metaDescription:
        'Criação de lojas virtuais: catálogo, carrinho, pagamentos com cartão, pedidos pelo WhatsApp e estoque integrado. Desenvolvedor full stack independente com trabalho remoto.',
      h1: 'Criação de loja virtual e e-commerce',
      intro: [
        'Crio lojas virtuais com catálogo, carrinho, pagamentos com cartão e pedidos pelo WhatsApp, integradas ao seu estoque, para empresas da República Dominicana, do Brasil e de outros países.',
        'Já construí a Mis Gustos Shop, um e-commerce de cosméticos, perfumes e artigos para o lar, e conheço os desafios reais de vender online: frete, meios de pagamento e atendimento.',
      ],
      includes: [
        'Catálogo com categorias, filtros e busca',
        'Carrinho, checkout e pagamentos com cartão ou transferência',
        'Pedidos diretos pelo WhatsApp',
        'Estoque sincronizado e alertas',
        'Painel para produtos, pedidos e clientes',
        'SEO para seus produtos aparecerem no Google',
      ],
      idealFor: ['Lojas de moda, cosméticos e perfumes', 'Distribuidoras', 'Marcas que vendem pelo Instagram', 'Lojas de souvenirs'],
      faq: [
        { q: 'Quais meios de pagamento posso usar?', a: 'Cartão de crédito e débito via gateways, transferência bancária e pagamento na entrega, conforme sua necessidade.' },
        { q: 'Você cobra comissão por venda?', a: 'Não. A loja é sua e você não paga comissões ao desenvolvedor.' },
        { q: 'A loja pode se conectar ao meu estoque?', a: 'Sim. Ela pode compartilhar o estoque com seu PDV ou sistema de gestão.' },
      ],
    },
  },
  {
    id: 'automatizacion',
    relatedTags: ['API', 'Automatización'],
    es: {
      slug: 'automatizacion-e-integraciones',
      name: 'Automatización e integraciones',
      short: 'Conecta tus sistemas, WhatsApp y correo para eliminar trabajo manual y reportes repetitivos.',
      metaTitle: 'Automatización de procesos e integraciones en República Dominicana',
      metaDescription:
        'Automatización de procesos, integraciones con WhatsApp, APIs, bancos y sistemas existentes, y mejoras a software que ya tienes. Desarrollador full stack en Higüey y Punta Cana.',
      h1: 'Automatización de procesos e integraciones de sistemas',
      intro: [
        'Muchas horas de trabajo se pierden copiando datos de un sistema a otro, armando reportes a mano o respondiendo los mismos mensajes. Automatizo esos procesos y conecto los sistemas que ya usas para que trabajen juntos.',
        'También mejoro y doy mantenimiento a sistemas existentes: si ya tienes un software y necesitas una función nueva, corregir errores o hacerlo más rápido, puedo ayudarte.',
      ],
      includes: [
        'Notificaciones y mensajes automáticos por WhatsApp y correo',
        'Integración entre sistemas mediante APIs',
        'Reportes automáticos diarios, semanales o mensuales',
        'Importación y limpieza de datos desde Excel',
        'Mejoras, nuevas funciones y mantenimiento de software existente',
        'Migración de sistemas antiguos a la nube',
      ],
      idealFor: ['Empresas con procesos manuales repetitivos', 'Negocios con varios sistemas que no se comunican', 'Empresas con un software que necesita mejoras', 'Equipos que pierden tiempo armando reportes'],
      faq: [
        { q: '¿Puedes trabajar sobre un sistema que hizo otra persona?', a: 'Sí. Reviso el código, te digo con honestidad en qué estado está y propongo mejoras o una migración si conviene.' },
        { q: '¿Se puede conectar con WhatsApp?', a: 'Sí, mediante la API oficial de WhatsApp Business para enviar confirmaciones, recordatorios y avisos automáticos.' },
        { q: '¿Ofreces mantenimiento mensual?', a: 'Sí. Puedo darte soporte y mantenimiento continuo para que tu sistema siga funcionando y mejorando.' },
      ],
    },
    en: {
      slug: 'automation-and-integrations',
      name: 'Automation and integrations',
      short: 'Connect your systems, WhatsApp and email to remove manual work and repetitive reporting.',
      metaTitle: 'Process automation and system integrations | Remote full stack developer',
      metaDescription:
        'Process automation, integrations with WhatsApp, APIs and existing systems, and maintenance of software you already have. Remote full stack developer based in Punta Cana, Dominican Republic.',
      h1: 'Process automation and system integrations',
      intro: [
        'A lot of time is lost copying data between systems, building reports by hand or answering the same messages. I automate those processes and connect the tools you already use so they work together.',
        'I also improve and maintain existing systems: if you already have software and need a new feature, bug fixes or better performance, I can help.',
      ],
      includes: [
        'Automated WhatsApp and email notifications',
        'System integrations through APIs',
        'Automatic daily, weekly or monthly reports',
        'Data import and cleanup from Excel',
        'Improvements, new features and maintenance for existing software',
        'Migration of legacy systems to the cloud',
      ],
      idealFor: ['Companies with repetitive manual processes', 'Businesses with systems that do not talk to each other', 'Teams with software that needs improvements', 'Teams that lose time on reports'],
      faq: [
        { q: 'Can you work on a system someone else built?', a: 'Yes. I review the code, tell you honestly what state it is in and propose improvements or a migration if it makes sense.' },
        { q: 'Can it connect to WhatsApp?', a: 'Yes, through the official WhatsApp Business API for confirmations, reminders and automatic alerts.' },
        { q: 'Do you offer monthly maintenance?', a: 'Yes. I provide ongoing support and maintenance so your system keeps running and improving.' },
      ],
    },
    pt: {
      slug: 'automacao-e-integracoes',
      name: 'Automação e integrações',
      short: 'Conecte seus sistemas, WhatsApp e e-mail para eliminar trabalho manual e relatórios repetitivos.',
      metaTitle: 'Automação de processos e integrações de sistemas | Desenvolvedor remoto',
      metaDescription:
        'Automação de processos, integrações com WhatsApp, APIs e sistemas existentes, e manutenção do software que você já tem. Desenvolvedor full stack remoto.',
      h1: 'Automação de processos e integrações de sistemas',
      intro: [
        'Muito tempo se perde copiando dados entre sistemas, montando relatórios à mão ou respondendo as mesmas mensagens. Automatizo esses processos e conecto as ferramentas que você já usa.',
        'Também melhoro e mantenho sistemas existentes: novas funções, correção de erros ou mais desempenho.',
      ],
      includes: [
        'Notificações automáticas por WhatsApp e e-mail',
        'Integração entre sistemas via APIs',
        'Relatórios automáticos diários, semanais ou mensais',
        'Importação e limpeza de dados do Excel',
        'Melhorias, novas funções e manutenção de software existente',
        'Migração de sistemas antigos para a nuvem',
      ],
      idealFor: ['Empresas com processos manuais repetitivos', 'Negócios com sistemas que não se comunicam', 'Equipes com software que precisa de melhorias', 'Equipes que perdem tempo com relatórios'],
      faq: [
        { q: 'Você trabalha em um sistema feito por outra pessoa?', a: 'Sim. Reviso o código, digo com honestidade em que estado está e proponho melhorias ou uma migração se fizer sentido.' },
        { q: 'Dá para integrar com o WhatsApp?', a: 'Sim, pela API oficial do WhatsApp Business, para confirmações, lembretes e avisos automáticos.' },
        { q: 'Você oferece manutenção mensal?', a: 'Sim. Ofereço suporte e manutenção contínuos.' },
      ],
    },
  },
];

export const findService = (lang: Locale, slug: string) => SERVICES.find((s) => s[lang].slug === slug) ?? null;
