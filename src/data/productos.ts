import catalogo from '../frontend/assets/images/producto-catalogo.webp';
import hotel from '../frontend/assets/images/producto-hotel.webp';

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  caracteristicas: readonly string[];
  imagen: string;
  textoAlternativo: string;
  url: string;
  accion: string;
  demo?: boolean;
}

export const productos: readonly Producto[] = [
  {
    id: 'producto-chiti',
    nombre: 'Chiti Emprendimiento',
    descripcion: 'Un SaaS de catálogos para emprendedores. Crea una vitrina digital y compártela con tus clientes.',
    caracteristicas: ['Catálogo de productos en línea', 'Vitrina propia para tu negocio', 'Enlace para compartir con clientes'],
    imagen: catalogo,
    textoAlternativo: 'Portada de Chiti con el catálogo digital en móvil y computadora',
    url: 'https://chitiemprendimiento.com/',
    accion: 'Visitar plataforma',
  },
  {
    id: 'producto-hotel',
    nombre: 'Sistema de gestión para hoteles',
    descripcion: 'Centraliza las operaciones de tu hotel y explora el sistema desde su entorno de demostración.',
    caracteristicas: ['Gestión de operaciones hoteleras', 'Acceso con usuario y contraseña', 'Demo en línea desde el navegador'],
    imagen: hotel,
    textoAlternativo: 'Pantalla de acceso al sistema de gestión hotelera',
    url: 'https://demohotel.technologicalworldbolivia.com/auth/login',
    accion: 'Ver demo',
    demo: true,
  },
];
