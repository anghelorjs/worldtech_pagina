import React from 'react';
import { site, socialLinks } from '../../../data/site';

interface SchemaOrgProps {
  type: 'Organization' | 'WebSite' | 'LocalBusiness' | 'Service' | 'Product';
  name?: string;
  url?: string;
  logo?: string;
  description?: string;
  image?: string;
  telephone?: string;
  email?: string;
  address?: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode?: string;
    addressCountry: string;
  };
  sameAs?: string[]; 
  price?: string;
  currency?: string;
  areaServed?: string;
}

const SchemaOrg: React.FC<SchemaOrgProps> = ({
  type,
  name = site.name,
  url = site.url,
  logo = '/brand-logo.webp',
  description = site.description,
  image = '/og-cover.png',
  telephone = site.phone,
  email = site.email,
  address = {
    streetAddress: site.address,
    addressLocality: 'El Alto',
    addressRegion: 'La Paz',
    addressCountry: 'BO',
  },
  sameAs = socialLinks.map(link => link.url),
  price,
  currency = 'BOB',
  areaServed = 'Bolivia',
}) => {
  
  const generateSchema = () => {
    const baseSchema = {
      '@context': 'https://schema.org',
      '@type': type,
      name,
      url,
      description,
      image: new URL(image, site.url).href,
    };

    switch (type) {
      case 'Organization':
        return {
          ...baseSchema,
          logo: new URL(logo, site.url).href,
          sameAs,
          contactPoint: {
            '@type': 'ContactPoint',
            telephone,
            contactType: 'Servicio al Cliente',
            email,
            areaServed,
          },
        };

      case 'LocalBusiness':
        return {
          ...baseSchema,
          '@type': 'LocalBusiness',
          telephone,
          email,
          address: {
            '@type': 'PostalAddress',
            ...address,
          },
          sameAs,
        };

      case 'WebSite':
        return {
          ...baseSchema,
          inLanguage: 'es-BO',
        };

      case 'Service':
        return {
          ...baseSchema,
          '@type': 'Service',
          provider: {
            '@type': 'Organization',
            name: site.name,
            url: site.url,
          },
          areaServed: {
            '@type': 'Country',
            name: areaServed,
          },
          offers: price ? {
            '@type': 'Offer',
            price,
            priceCurrency: currency,
          } : undefined,
        };

      case 'Product':
        return {
          ...baseSchema,
          '@type': 'Product',
          offers: price ? {
            '@type': 'Offer',
            price,
            priceCurrency: currency,
            availability: 'https://schema.org/InStock',
          } : undefined,
        };

      default:
        return baseSchema;
    }
  };

  return (
    <script type="application/ld+json">
      {JSON.stringify(generateSchema()).replaceAll('<', '\\u003c')}
    </script>
  );
};

export default SchemaOrg;
