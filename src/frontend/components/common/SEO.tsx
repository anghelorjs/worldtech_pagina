import { site } from '../../../data/site';

// React 19 admite metadatos nativos. La página principal usa HTML estático
// generado por scripts/generate-seo.mjs; reserva este componente para otras páginas.
interface SEOProps {
  title?: string; description?: string; keywords?: string; image?: string; url?: string;
  type?: string; publishedTime?: string; modifiedTime?: string; author?: string;
  section?: string; tags?: string[]; noindex?: boolean;
}
export default function SEO({ title = site.title, description = site.description, image = '/og-cover.png', url = '/', type = 'website', noindex = false }: SEOProps) {
  const canonical = new URL(url, site.url).href;
  const imageUrl = new URL(image, site.url).href;
  return <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />
    <meta property="og:type" content={type} /><meta property="og:title" content={title} />
    <meta property="og:description" content={description} /><meta property="og:url" content={canonical} />
    <meta property="og:image" content={imageUrl} /><meta property="og:locale" content="es_BO" />
    <meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} /><meta name="twitter:image" content={imageUrl} />
  </>;
}
