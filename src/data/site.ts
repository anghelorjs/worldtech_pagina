export const site = {
  name: 'Technological World Bolivia',
  shortName: 'World Tech',
  url: 'https://technologicalworld.website',
  title: 'Software, informática forense y soporte en Bolivia | World Tech',
  description: 'Desarrollo de software, informática forense, recuperación de datos y servicio técnico de computadoras en Bolivia. Conoce Technological World Bolivia.',
  email: 'technological.world.dev@gmail.com',
  phone: '+59177575921',
  phoneLabel: '+591 77575921',
  whatsapp: '59177575921',
  location: 'La Paz · El Alto, Bolivia',
  address: 'Av. 6 de Marzo Nro. 150, entre calles 2 y 3, piso 1',
  mapUrl: 'https://maps.app.goo.gl/HWmuf5E2ntze7nQD6',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1912.6921113591238!2d-68.16426039734885!3d-16.506689168030906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915edf004a2c9d19%3A0x398a83c451db3ee0!2sTechnological%20World!5e0!3m2!1ses-419!2sbo!4v1775762660466!5m2!1ses-419!2sbo',
} as const;

export const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Productos', href: '#productos' },
  { label: 'Nosotros', href: '#sobre-nosotros' },
  { label: 'Contacto', href: '#contacto' },
] as const;

export const socialLinks = [
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61576156485234' },
  { name: 'YouTube', url: 'https://www.youtube.com/@TechnologicalWorld-b1z' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@world_tech.0101' },
] as const;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
