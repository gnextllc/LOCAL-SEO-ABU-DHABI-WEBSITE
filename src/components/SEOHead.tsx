import { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  schema?: object;
  h1: string;
  noindex?: boolean;
}

export function SEOHead({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage = 'https://localseoabudhabi.com/og-image.webp',
  schema,
  noindex = false,
}: SEOHeadProps) {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update meta tags
    const metaTags = {
      'name="description"': description,
      'name="keywords"': keywords || '',
      'property="og:title"': title,
      'property="og:description"': description,
      'property="og:image"': ogImage,
      'property="twitter:title"': title,
      'property="twitter:description"': description,
      'property="twitter:image"': ogImage,
    };

    Object.entries(metaTags).forEach(([selector, content]) => {
      if (content) {
        const meta = document.querySelector(`meta[${selector}]`);
        if (meta) {
          meta.setAttribute('content', content);
        }
      }
    });

    // Update canonical URL
    if (canonicalUrl) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
    }

    // Add noindex if needed
    if (noindex) {
      let robotsMeta = document.querySelector('meta[name="robots"]');
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute('content', 'noindex, nofollow');
    }

    // Add schema if provided
    if (schema) {
      const existingSchema = document.querySelector('script[data-page-schema]');
      if (existingSchema) {
        existingSchema.remove();
      }
      const script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('data-page-schema', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      // Cleanup schema on unmount
      const pageSchema = document.querySelector('script[data-page-schema]');
      if (pageSchema) {
        pageSchema.remove();
      }
    };
  }, [title, description, keywords, canonicalUrl, ogImage, schema, noindex]);

  return null;
}
