export interface Servicio {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'shield' | 'database' | 'monitor';
  features: readonly string[];
  label: string;
}

export const servicios: readonly Servicio[] = [
  {
    id: 'desarrollo-software', title: 'Software que impulsa tu negocio.',
    description: 'Convertimos tus procesos e ideas en herramientas digitales útiles, claras y hechas a tu medida.',
    icon: 'code', label: 'Desarrollo de software',
    features: ['Sistemas web a medida', 'Landing pages y portafolios', 'E-commerce y catálogos digitales'],
  },
  {
    id: 'informatica-forense', title: 'Claridad en la evidencia digital.',
    description: 'Análisis de información digital con un enfoque metódico, confidencial y orientado a tu caso.',
    icon: 'shield', label: 'Informática forense',
    features: ['Análisis de dispositivos', 'Preservación de evidencia', 'Documentación de hallazgos'],
  },
  {
    id: 'recuperacion-datos', title: 'Tu información merece otra oportunidad.',
    description: 'Evaluamos tu dispositivo y las posibilidades de recuperar archivos importantes antes de intervenir.',
    icon: 'database', label: 'Recuperación de datos',
    features: ['Discos y unidades de almacenamiento', 'Archivos eliminados o inaccesibles', 'Evaluación según el estado del medio'],
  },
  {
    id: 'servicio-tecnico', title: 'Equipos listos para seguir contigo.',
    description: 'Diagnóstico, mantenimiento y soporte para que tus computadoras acompañen el ritmo de tu trabajo.',
    icon: 'monitor', label: 'Servicio técnico de computadoras',
    features: ['Diagnóstico de hardware y software', 'Mantenimiento preventivo y correctivo', 'Instalación y optimización de sistemas'],
  },
];
