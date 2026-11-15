export interface ContactData {
  nombre: string;
  email: string;
  telefono: string;
  servicio: string;
  mensaje: string;
}
export type ContactErrors = Partial<Record<keyof ContactData, string>>;
export const initialContact: ContactData = { nombre: '', email: '', telefono: '', servicio: '', mensaje: '' };

export function validateContact(data: ContactData, services: readonly string[]): ContactErrors {
  const errors: ContactErrors = {};
  if (data.nombre.trim().length < 3) errors.nombre = 'Escribe tu nombre (al menos 3 caracteres).';
  if (data.nombre.length > 100) errors.nombre = 'Usa un máximo de 100 caracteres.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Escribe un correo electrónico válido.';
  if (data.email.length > 254) errors.email = 'Usa un máximo de 254 caracteres.';
  if (data.telefono.trim() && (!/^\+?[\d\s().-]+$/.test(data.telefono.trim()) || data.telefono.replace(/\D/g, '').length < 7 || data.telefono.replace(/\D/g, '').length > 15)) errors.telefono = 'Escribe un teléfono válido, con 7 a 15 dígitos.';
  if (!services.includes(data.servicio)) errors.servicio = 'Selecciona un servicio.';
  if (data.mensaje.trim().length < 10) errors.mensaje = 'Cuéntanos un poco más (al menos 10 caracteres).';
  if (data.mensaje.length > 1500) errors.mensaje = 'Usa un máximo de 1500 caracteres.';
  return errors;
}

export function contactMessage(data: ContactData, serviceName: string): string {
  return ['Hola, World Tech. Me gustaría hacer una consulta.', '', `Nombre: ${data.nombre.trim()}`, `Correo: ${data.email.trim()}`, `Teléfono: ${data.telefono.trim() || 'No proporcionado'}`, `Servicio: ${serviceName}`, '', data.mensaje.trim()].join('\n');
}
