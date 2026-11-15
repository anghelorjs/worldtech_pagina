import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { servicios } from '../../../data/servicios';
import { whatsappUrl } from '../../../data/site';
import { contactMessage, initialContact, validateContact } from '../../lib/contact';
import type { ContactData, ContactErrors } from '../../lib/contact';
import Button from './Button';
import Icon from './Icon';

const options = [...servicios.map(service => ({ value: service.id, label: service.label })), { value: 'productos', label: 'Información sobre productos' }, { value: 'otro', label: 'Otra consulta' }];
const allowedServices = options.map(option => option.value);

export default function ContactForm() {
  const [data, setData] = useState<ContactData>(initialContact);
  const [touched, setTouched] = useState<Partial<Record<keyof ContactData, boolean>>>({});
  const [preparedUrl, setPreparedUrl] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const errors = validateContact(data, allowedServices);
  const visibleErrors: ContactErrors = Object.fromEntries(Object.entries(errors).filter(([key]) => touched[key as keyof ContactData]));

  const change = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setData(previous => ({ ...previous, [event.target.name]: event.target.value }));
    setPreparedUrl('');
  };
  const field = (name: keyof ContactData) => ({
    id: name, name, value: data[name], onChange: change,
    onBlur: () => setTouched(previous => ({ ...previous, [name]: true })),
    'aria-invalid': Boolean(visibleErrors[name]),
    'aria-describedby': visibleErrors[name] ? `${name}-error` : undefined,
    className: 'form-input',
  });
  const error = (name: keyof ContactData) => visibleErrors[name] && <p id={`${name}-error`} className="field-error">{visibleErrors[name]}</p>;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ nombre: true, email: true, telefono: true, servicio: true, mensaje: true });
    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) { formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus(); return; }
    const serviceName = options.find(option => option.value === data.servicio)?.label ?? data.servicio;
    const url = whatsappUrl(contactMessage(data, serviceName));
    setPreparedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return <form ref={formRef} onSubmit={submit} noValidate aria-labelledby="form-title" className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
    <h3 id="form-title" className="text-xl font-semibold tracking-tight">Cuéntanos qué necesitas.</h3>
    <p className="mb-7 mt-2 text-xs leading-relaxed text-muted">Los campos con * son obligatorios. Revisarás y enviarás tu consulta en WhatsApp.</p>
    <div className="grid gap-5 sm:grid-cols-2">
      <div><label htmlFor="nombre" className="form-label">Nombre completo *</label><input {...field('nombre')} type="text" autoComplete="name" required minLength={3} maxLength={100} placeholder="Tu nombre" />{error('nombre')}</div>
      <div><label htmlFor="email" className="form-label">Correo electrónico *</label><input {...field('email')} type="email" autoComplete="email" required maxLength={254} placeholder="tu@empresa.com" />{error('email')}</div>
      <div><label htmlFor="telefono" className="form-label">Teléfono <span className="text-muted">(opcional)</span></label><input {...field('telefono')} type="tel" autoComplete="tel" maxLength={25} placeholder="+591 ..." />{error('telefono')}</div>
      <div><label htmlFor="servicio" className="form-label">¿En qué te ayudamos? *</label><select {...field('servicio')} required><option value="">Selecciona un servicio</option>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select>{error('servicio')}</div>
      <div className="sm:col-span-2"><label htmlFor="mensaje" className="form-label">Tu mensaje *</label><textarea {...field('mensaje')} required minLength={10} maxLength={1500} rows={4} placeholder="Cuéntanos sobre tu proyecto o el problema de tu equipo." className="form-input min-h-32 resize-y" />{error('mensaje')}</div>
    </div>
    <Button type="submit" className="mt-6 w-full">Continuar en WhatsApp <Icon name="chat" /></Button>
    {preparedUrl && <div role="status" className="mt-4 rounded-lg border border-accent/30 bg-accent/10 p-4 text-xs leading-relaxed"><p>Tu consulta está preparada. Completa el envío en WhatsApp.</p><a href={preparedUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block rounded font-semibold underline underline-offset-4">Si no se abrió, abrir WhatsApp</a></div>}
    <p className="mt-4 text-[11px] leading-relaxed text-muted">Al continuar, tus datos se incorporan al mensaje de WhatsApp para atender tu consulta. Evita incluir contraseñas o información sensible.</p>
  </form>;
}
