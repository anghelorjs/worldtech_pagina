import { site, socialLinks } from './site.ts';
import { servicios } from './servicios.ts';
import { productos } from './productos.ts';

export const socialImage = `${site.url}/og-cover.png`;
const businessId = `${site.url}/#organization`;
export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': businessId,
      name: site.name, url: `${site.url}/`, description: site.description,
      logo: `${site.url}/brand-logo.webp`, image: socialImage,
      telephone: site.phone, email: site.email,
      address: { '@type': 'PostalAddress', streetAddress: site.address, addressLocality: 'El Alto', addressRegion: 'La Paz', addressCountry: 'BO' },
      areaServed: { '@type': 'Country', name: 'Bolivia' },
      hasMap: site.mapUrl,
      sameAs: socialLinks.map(link => link.url),
      contactPoint: { '@type': 'ContactPoint', telephone: site.phone, email: site.email, contactType: 'customer service', availableLanguage: 'es', areaServed: 'BO' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: 'Servicios tecnológicos',
        itemListElement: servicios.map(service => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': `${site.url}/#${service.id}`, name: service.label, description: service.description, provider: { '@id': businessId }, areaServed: 'Bolivia' } })),
      },
    },
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: `${site.url}/`, name: site.name, inLanguage: 'es-BO', publisher: { '@id': businessId } },
    ...productos.map(producto => ({
      '@type': ['Product', 'SoftwareApplication'],
      '@id': `${site.url}/#producto-${producto.id}`,
      name: producto.marca,
      description: producto.descripcion,
      url: producto.url,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      inLanguage: 'es',
      featureList: producto.caracteristicas.join(', '),
      provider: { '@id': businessId },
      brand: { '@type': 'Brand', name: site.name },
      ...(producto.demo ? { keywords: 'Demo, gestión hotelera' } : {}),
    })),
  ],
};
