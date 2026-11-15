# Technological World Bolivia: guía de personalización

Se mantuvo React 19 + TypeScript estricto + Tailwind CSS 3 y Vite 7. No se añadieron dependencias de ejecución. La web es una sola página, con anclas; no tiene rutas independientes ni servidor de formularios.

## Ejecutar y verificar

Usa Node.js 22.18 o superior: el generador de SEO lee directamente los datos TypeScript. Las dependencias ya están en `package-lock.json`.

```sh
npm install
npm run dev
npm run lint
npm run build
npm run seo:check
npm run check:site
npm run preview
```

En PowerShell con scripts deshabilitados usa `npm.cmd` en lugar de `npm`, sin cambiar la política del equipo. `build` y `dev` regeneran metadatos, JSON-LD, robots y sitemap antes de iniciar. Si cambias datos mientras Vite ya está abierto, ejecuta `npm run seo` y recarga para actualizar el HTML inicial.

## Dónde cambiar cada cosa

| Contenido | Archivo |
| --- | --- |
| Nombre, dominio canónico, título SEO, descripción, teléfono, correo, dirección, mapa y redes | `src/data/site.ts` |
| Cuatro especialidades, descripciones y características | `src/data/servicios.ts` |
| Nombres de clientes, rutas y dimensiones de logos | `src/data/clientes.ts` |
| Productos, descripciones, características, imágenes, enlaces y etiquetas Demo | `src/data/productos.ts` |
| Paleta de ambos temas | Variables en `src/index.css` |
| Tokens de colores, tipografía y sombras de Tailwind | `tailwind.config.js` |
| Portada, narrativa de la empresa y proceso | `Hero.tsx` y `About.tsx` dentro de `src/frontend/components/sections/` |
| Hero tipográfico sin imágenes | `src/frontend/components/sections/Hero.tsx` y `.hero-section` en `src/index.css` |
| Fotografías de servicios y equipo | Importaciones de `service-bg-2.webp` y `profile-central.webp` en `Services.tsx` y `About.tsx` |
| Identidad visual del encabezado y pie | `src/frontend/components/common/Brand.tsx` |
| Datos estructurados | `src/data/seo.ts` |

Los datos de contacto y el dominio `https://technologicalworld.website` se conservaron del proyecto original. Confirma estos datos antes de publicar. El dominio `technologicalworldbolivia.com` se usa para la demo hotelera porque es el enlace proporcionado; no se asumió que fuera el dominio de esta web.

## Logos de clientes

1. Coloca los logos autorizados en `public/clientes/`. Prefiere SVG para marcas vectoriales o WebP optimizado para imágenes rasterizadas.
2. Sustituye el array `clientes` de `src/data/clientes.ts` con los nombres, rutas públicas, dimensiones y `placeholder: false` de tus clientes reales.
3. Usa un fondo transparente compatible con ambos temas o una placa neutra dentro de cada logo. Los ejemplos actuales incluyen su propia placa clara.
4. El aviso de muestra desaparece cuando todos los elementos tienen `placeholder: false`. No se han inventado clientes ni testimonios.

El carrusel se pausa al pasar el cursor y tiene un botón para pausarlo con teclado o en pantallas táctiles. Con `prefers-reduced-motion` se convierte en una lista estática, sin duplicados para lectores de pantalla.

## Productos y mockups

`public/productos/catalogo.svg` y `public/productos/hotel.svg` son diseños ilustrativos propios. No representan capturas reales ni una promesa de módulos disponibles. Los enlaces suministrados no fueron accesibles desde la herramienta de consulta web, por lo que las características se limitaron a la información proporcionada.

Para usar capturas reales: exporta WebP con una proporción 8:5 (por ejemplo 1200×750), colócalas en `public/productos/`, actualiza `imagen` y `alt` en `productos.ts` y cambia `mockup` a `false`. Mantén `demo: true` para el hotel. Confirma las características concretas de cada plataforma antes de ampliar el listado. Los enlaces externos incluyen nueva pestaña y `noopener noreferrer`.

## Tema, animación y accesibilidad

Tailwind usa `darkMode: 'class'`. El script de `index.html` aplica la preferencia antes de cargar React; el contexto y `useTheme` comparten el estado. Se respeta el tema del sistema cuando no hay una preferencia guardada y se sincronizan cambios entre pestañas. Si localStorage está bloqueado, el selector sigue funcionando durante la sesión.

Los iconos SVG comparten trazo y tamaño, sin añadir una librería. Los efectos de aparición usan IntersectionObserver y dejan el contenido visible si no está disponible. Menú móvil con estado ARIA, cierre con Escape, enlaces por teclado, foco visible, enlace para saltar al contenido y validación asociada a cada campo.

Las animaciones de scroll se ejecutan una vez al entrar en pantalla. El componente `Reveal` acepta `variant="up"`, `variant="zoom"` o `variant="fade"`, `delay` en milisegundos y `stagger` para escalonar sus hijos directos. Por ejemplo: `<Reveal stagger={90}>...</Reveal>`. La transición dura 700 ms y las demoras se limitan a 400 ms. El hero usa aparición escalonada; las tarjetas y columnas tienen demoras cortas. No hay listeners de scroll por fotograma ni dependencias nuevas. Al activar movimiento reducido, o al enfocar contenido con el teclado, el componente revela su contenido y desconecta el observador.

## Contacto: flujo real

El formulario valida nombre, correo, teléfono opcional, servicio y mensaje. Prepara una URL de WhatsApp con `encodeURIComponent`; conserva los datos escritos y abre una pestaña protegida con `noopener,noreferrer`. La persona debe completar el envío en WhatsApp. No existe confirmación de recepción ni envío por correo automático. Si el navegador bloquea la pestaña, se muestra un enlace alternativo.

Para recibir consultas directamente desde la web se necesitaría un backend o proveedor de formularios, sus credenciales y protección contra spam. No se añadió un servicio externo sin configuración.

## SEO, recursos y publicación

El HTML inicial contiene una sola colección de título, descripción, canonical, Open Graph, Twitter Cards y JSON-LD. El generador `scripts/generate-seo.mjs` obtiene los datos de los arrays tipados; evita metadatos diferentes por cada sección. El sitemap incluye únicamente `/`: las anclas no son páginas independientes.

`public/og-cover.png` mide 1200×630 para compartir enlaces. Puedes reemplazarlo conservando el nombre y dimensiones. `public/favicon.svg`, `public/apple-touch-icon.png` y `public/brand-logo.webp` son recursos públicos estables. `scripts/create-brand-assets.py` permite regenerar la tarjeta e icono con Pillow, que es opcional y no participa en el build. Los dos PNG de Chiti que ya existían sin seguimiento se conservaron sin modificaciones.

El contenido principal sigue renderizándose en el navegador: tener metadatos estáticos no equivale a SSR. Google puede ejecutar JavaScript, pero otros rastreadores pueden no hacerlo y el renderizado puede demorar. Como siguiente mejora conviene prerenderizar esta página estática; una migración a Next.js tendría sentido si crece a páginas independientes, blog o contenido dinámico. No se implementó ninguna migración. Referencia: [Google Search Central: JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

Publica el contenido de `dist/`, verifica HTTPS y que el dominio coincida con `site.url`, y registra `sitemap.xml` en Search Console. Los metadatos Product/SoftwareApplication no incluyen precios, reseñas ni garantías inventadas; no garantizan resultados enriquecidos. Mantén las fuentes con `display=swap`. Para alojar Inter localmente, sustituye el enlace de Google Fonts por archivos WOFF2 y una regla `@font-face` con `font-display: swap`.

## Archivos principales creados o modificados

- Nuevos: `src/data/{site,servicios,clientes,productos,seo}.ts`, componentes `Brand`, `Icon`, `Reveal`, `ClientMarquee`, secciones `Clients` y `Products`, hook `useHashNavigation`, `theme-context.ts`, utilidades `lib/contact.ts` y scripts de SEO y recursos.
- Modificados: `App.tsx`, `main.tsx`, `index.css`, navegación, pie, portada, servicios, nosotros, contacto, formulario, botón, selector/contexto de tema y utilidades heredadas con errores de lint.
- Configuración: `index.html`, `tailwind.config.js`, `vite.config.ts` y scripts de `package.json`.
- Recursos públicos: seis logos de muestra, dos mockups, favicon, tarjeta social, icono táctil, logo, `robots.txt` y `sitemap.xml`.

Los componentes heredados que no se usan en la página principal siguen disponibles; no forman parte del bundle activo. GSAP y styled-components permanecen en las dependencias existentes para no romper esos componentes. Se retiró react-helmet-async: su versión instalada declaraba compatibilidad hasta React 18 y el proyecto usa React 19. Los componentes SEO heredados ahora usan las etiquetas nativas de React. La página actual usa Tailwind, animación CSS e HTML estático para SEO.

## Verificación y límites

Además de build y lint, `npm run check:site` prueba casos válidos e inválidos del formulario, codificación de WhatsApp con caracteres reservados, preferencia inicial de tema con almacenamiento bloqueado, unicidad de metadatos y existencia de recursos. `npm run seo:check` detecta divergencias entre los datos y el HTML generado.

Se inspeccionó visualmente la web en escritorio y una ventana estrecha. La automatización del navegador encontró ventanas minimizadas e interrupciones de entrada, por lo que no se completó una auditoría interactiva exhaustiva en todos los dispositivos. Antes de publicar conviene confirmar en un teléfono real el menú, el selector de tema y el salto a WhatsApp. No se envió ningún mensaje real. Los destinos externos y las restricciones del servicio de mapas dependen de sus proveedores.
