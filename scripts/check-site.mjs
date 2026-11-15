import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import vm from 'node:vm';
import { initialContact, validateContact, contactMessage } from '../src/frontend/lib/contact.ts';
import { site, whatsappUrl } from '../src/data/site.ts';
import { clientes } from '../src/data/clientes.ts';
import { productos } from '../src/data/productos.ts';
import { servicios } from '../src/data/servicios.ts';

const root = new URL('../', import.meta.url);
const serviceIds = servicios.map(service => service.id);
const valid = { nombre: 'Persona de prueba', email: 'prueba@example.com', telefono: '+591 77575921', servicio: serviceIds[0], mensaje: 'Necesito un catálogo con tildes, ñ, & y #.' };
assert.deepEqual(validateContact(valid, serviceIds), {});
assert.deepEqual(validateContact({ ...valid, telefono: '' }, serviceIds), {});
assert.equal(Object.keys(validateContact(initialContact, serviceIds)).length, 4);
for (const [field, value] of [['nombre', '   '], ['email', 'prueba@'], ['telefono', '-------'], ['telefono', '123'], ['servicio', 'no-existe'], ['mensaje', 'corto'], ['mensaje', 'a'.repeat(1501)]]) {
  assert.ok(validateContact({ ...valid, [field]: value }, serviceIds)[field], `Debe rechazar ${field}: ${value.slice(0, 25)}`);
}
const message = contactMessage(valid, servicios[0].label);
const url = new URL(whatsappUrl(message));
assert.equal(url.pathname, `/${site.whatsapp}`);
assert.equal(url.searchParams.get('text'), message, 'WhatsApp debe conservar tildes, saltos de línea, & y #.');
assert.equal(url.hash, '');

const html = await readFile(new URL('index.html', root), 'utf8');
const themeScript = html.match(/<script>\s*([\s\S]*?)<\/script>/)?.[1];
assert.ok(themeScript, 'Debe existir el script previo al render.');
for (const testCase of [
  { saved: 'dark', system: false, expected: true },
  { saved: 'light', system: true, expected: false },
  { saved: null, system: true, expected: true },
  { saved: null, system: false, expected: false },
  { saved: 'invalido', system: true, expected: true },
  { blocked: true, system: true, expected: true },
]) {
  let applied;
  const style = {};
  vm.runInNewContext(themeScript, {
    localStorage: { getItem: () => { if (testCase.blocked) throw new Error('Almacenamiento bloqueado'); return testCase.saved; } },
    window: { matchMedia: () => ({ matches: testCase.system }) },
    document: { documentElement: { classList: { toggle: (name, value) => { assert.equal(name, 'dark'); applied = value; } }, style } },
  });
  assert.equal(applied, testCase.expected);
  assert.equal(style.colorScheme, testCase.expected ? 'dark' : 'light');
}

assert.equal((html.match(/<title>/g) ?? []).length, 1);
assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1);
assert.equal((html.match(/name="description"/g) ?? []).length, 1);
assert.ok(html.includes('<html lang="es">'));
const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
assert.equal(schema['@graph'].filter(item => item['@type'].includes('SoftwareApplication')).length, 2);
assert.ok(!JSON.stringify(schema).includes('SearchAction'), 'No anunciar un buscador inexistente.');
for (const asset of [...clientes.map(cliente => cliente.logo), ...productos.map(producto => producto.imagen), '/og-cover.png', '/favicon.svg', '/apple-touch-icon.png', '/brand-logo.webp', '/sitemap.xml', '/robots.txt']) {
  await access(new URL(`public${asset}`, root));
}
assert.equal(new Set(servicios.map(service => service.id)).size, servicios.length);
assert.equal(new Set(productos.map(producto => producto.id)).size, productos.length);
for (const producto of productos) assert.equal(new URL(producto.url).protocol, 'https:');
console.log('OK: validación de contacto, URL de WhatsApp, seis casos de tema inicial, SEO y recursos públicos.');
