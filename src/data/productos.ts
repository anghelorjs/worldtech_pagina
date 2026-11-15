export interface Producto {
  id: string;
  nombre: string;
  marca: string;
  descripcion: string;
  caracteristicas: readonly string[];
  imagen: string;
  alt: string;
  url: string;
  accion: string;
  categoria: string;
  demo: boolean;
  mockup: boolean;
}

export const productos: readonly Producto[] = [
  {
    id: 'chiti', nombre: 'Tu emprendimiento, en un solo enlace.', marca: 'Chiti Emprendimiento',
    descripcion: 'SaaS de catálogos para emprendedores: crea una vitrina digital para tus productos y compártela con tus clientes.',
    caracteristicas: ['Catálogo de productos en línea', 'Un enlace para compartir tu oferta', 'Presentación digital de tu emprendimiento'],
    imagen: '/productos/catalogo.svg',
    alt: 'Mockup ilustrativo de un catálogo Chiti con productos de un emprendimiento',
    url: 'https://chitiemprendimiento.com/', accion: 'Visitar plataforma',
    categoria: 'Catálogos digitales · SaaS', demo: false, mockup: true,
  },
  {
    id: 'hotel', nombre: 'Una nueva forma de gestionar tu hotel.', marca: 'Gestión hotelera',
    descripcion: 'Conoce la demo de nuestro sistema para administrar operaciones hoteleras y conversemos sobre las necesidades de tu establecimiento.',
    caracteristicas: ['Administración de operaciones hoteleras', 'Entorno de demostración en línea', 'Evaluación para tu establecimiento'],
    imagen: '/productos/hotel.svg',
    alt: 'Mockup ilustrativo de un panel de gestión hotelera con habitaciones y reservas de ejemplo',
    url: 'https://demohotel.technologicalworldbolivia.com/auth/login', accion: 'Ver demo',
    categoria: 'Software para hoteles', demo: true, mockup: true,
  },
];
