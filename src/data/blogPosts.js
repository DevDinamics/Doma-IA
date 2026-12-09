// src/data/blogPosts.js

export const BLOG_CATEGORIES = [
  'Todos',
  'Experiencia',
  'Innovación',
  'Negocios',
  'Industrias',
];

export const blogPosts = [
  {
    slug: 'comprar-en-linea-es-rapido-por-que-clientes-siguen-acudiendo-a-tienda',
    title: 'Comprar en línea es rápido, ¿por qué los clientes siguen acudiendo a tienda?',
    excerpt:
      'Aunque el comercio electrónico domina la conveniencia, el espacio físico sigue siendo el escenario decisivo para la confianza, el descubrimiento y la asesoría inmediata.',
    category: 'Experiencia',
    industry: 'Retail & Mall',
    date: '9 Dic 2026',
    readTime: '5 min de lectura',
    featured: true,
    // Soporta .webp, .jpg, .png o .gif
    image: 'https://images.unsplash.com/photo-1555529669-e69e788fe9f4?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Clientes recorriendo un centro comercial moderno',
    content: [
      'A pesar del crecimiento acelerado del e-commerce, más del 70% de las decisiones de compra de alto valor siguen ocurriendo o cerrándose en espacios físicos. El consumidor moderno no busca elegir entre lo digital y lo presencial: espera la velocidad y precisión de lo digital dentro de la tienda física.',
      'El reto actual no es atraer tráfico a sucursal, sino evitar la fricción una vez que el cliente cruza la puerta. Filas extensas, falta de visibilidad de inventario y tiempos de espera prolongados erosionan la experiencia en cuestión de minutos.',
      'Integrar empleados digitales con inteligencia artificial en puntos estratégicos permite responder consultas al instante, guiar al visitante por el establecimiento y liberar al equipo humano para cerrar ventas consultivas de mayor valor.',
    ],
  },
  {
    slug: 'self-checkout-aumento-experiencias-self-service-retail',
    title: 'Self-checkout y el aumento de las experiencias self-service en la industria retail',
    excerpt:
      'Cómo la autonomía asistida está redefiniendo los puntos de venta y reduciendo los tiempos de espera en horas pico.',
    category: 'Innovación',
    industry: 'Retail & Mall',
    date: '4 Dic 2026',
    readTime: '4 min de lectura',
    featured: false,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Experiencia de autoservicio en tienda retail',
    content: [
      'Las terminales de autoservicio evolucionaron de simples cajas rápidas a puntos de contacto inteligentes capaces de resolver dudas sobre productos, promociones y disponibilidad en tiempo real.',
      'Cuando el self-service se combina con conversación natural por voz y apoyo visual dinámico, la barrera tecnológica desaparece para cualquier perfil de visitante.',
    ],
  },
  {
    slug: 'burnout-equipos-atencion-clientes-como-mitigarlo',
    title: '+52% de burnout en equipos de atención a clientes, ¿qué puede hacer tu empresa para mitigarlo?',
    excerpt:
      'La sobrecarga de consultas repetitivas dispara la rotación operativa. Descubre cómo equilibrar la operación con tecnología conversacional.',
    category: 'Negocios',
    industry: 'Banca & Seguros',
    date: '28 Nov 2026',
    readTime: '6 min de lectura',
    featured: false,
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Equipo de atención a clientes en operación diaria',
    content: [
      'La rotación anual en primera línea supera el 30% en sectores de alta demanda. Gran parte del desgaste proviene de responder cientos de veces al día las mismas preguntas sobre horarios, ubicaciones y requisitos básicos.',
      'Delegar la atención repetitiva a un tótem interactivo permite que el personal operativo se concentre en casos complejos, reduciendo drásticamente el estrés laboral y el costo de reemplazo de talento.',
    ],
  },
  {
    slug: 'ia-conversacional-espacios-hospitalidad-transporte',
    title: 'IA conversacional en aeropuertos y hoteles: atención multilingüe 24/7 sin fricción',
    excerpt:
      'Orientación en tiempo real, mapas interactivos y asistencia en múltiples idiomas para viajeros internacionales.',
    category: 'Industrias',
    industry: 'Transporte & Hospitalidad',
    date: '20 Nov 2026',
    readTime: '4 min de lectura',
    featured: false,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Recepción moderna de hotel y hospitalidad',
    content: [
      'En entornos de hospitalidad y transporte, cada segundo cuenta. Un viajero necesita respuestas inmediatas en su propio idioma sobre puertas de embarque, servicios del recinto o recomendaciones locales.',
      'DOMA Concierge y DOMA Guide permiten escalar la hospitalidad a toda hora sin perder la calidez de una conversación natural.',
    ],
  },
];