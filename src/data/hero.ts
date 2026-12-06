export interface TechNode {
  label: string;
  icon: string;
  x: number;
  y: number;
  route: string;
  secondary?: boolean;
}

export const hero = {
  eyebrow: 'Desarrollo de software',
  discover: 'Conoce World Tech',
  title: ['Software que', 'habla tu idioma.'],
  subtitle: 'Diseñamos sistemas, tiendas y catálogos digitales a la medida de tu negocio.',
  primary: { label: 'Cotiza tu proyecto', href: '#contacto' },
  secondary: { label: 'Explora los productos', href: '#productos' },
  technologies: [
    { label: 'Web', x: 110, y: 86, icon: 'M2 4h20v15H2z M2 8h20 M8 22h8', route: 'M110 86v42l99 55h53' },
    { label: 'Sistemas', x: 464, y: 70, icon: 'm8 7-5 5 5 5m8-10 5 5-5 5m-3-14-3 18', route: 'M464 70v49l-106 59h-28' },
    { label: 'Tiendas', x: 80, y: 197, icon: 'M2 3h3l3 12h11l3-9H6 M10 20h.1 M18 20h.1', route: 'M80 197l51 28h47l65-36', secondary: true },
    { label: 'Catálogos', x: 522, y: 191, icon: 'M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3z M12 6v14', route: 'M522 191l-56 31h-41l-65-36' },
    { label: 'Datos', x: 139, y: 303, icon: 'M3 6c0-5 18-5 18 0s-18 5-18 0v12c0 5 18 5 18 0V6 M3 12c0 5 18 5 18 0', route: 'M139 303v-33l110-61h19' },
    { label: 'Forense', x: 457, y: 307, icon: 'M16 16l6 6 M18 10a8 8 0 1 0-16 0 8 8 0 0 0 16 0z', route: 'M457 307v-39l-103-57h-29', secondary: true },
  ] satisfies TechNode[],
};
