import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  twitterCard?: 'summary' | 'summary_large_image';
  noIndex?: boolean;
  structuredData?: object;
}

const defaultMeta = {
  title: 'DevStudio - Custom Web Development for Growing Businesses',
  description: 'Professional website and web application development services for startups and SMBs. Quality code, modern design, ongoing support.',
  ogImage: 'https://lovable.dev/opengraph-image-p98pqg.png',
};

export function SEO({
  title,
  description,
  canonical,
  ogImage,
  ogType = 'website',
  twitterCard = 'summary_large_image',
  noIndex = false,
  structuredData,
}: SEOProps) {
  const fullTitle = title ? `${title} | DevStudio` : defaultMeta.title;
  const metaDescription = description || defaultMeta.description;
  const image = ogImage || defaultMeta.ogImage;
  const canonicalUrl = canonical || (typeof window !== 'undefined' ? window.location.href : '');

  useEffect(() => {
    // Update document title
    document.title = fullTitle;

    // Helper to update or create meta tag
    const updateMetaTag = (selector: string, content: string, property?: string) => {
      let meta = document.querySelector(selector) as HTMLMetaElement | null;
      if (!meta) {
        meta = document.createElement('meta');
        if (property) {
          meta.setAttribute(selector.includes('property') ? 'property' : 'name', property);
        }
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    // Update meta description
    updateMetaTag('meta[name="description"]', metaDescription, 'description');

    // Update Open Graph tags
    updateMetaTag('meta[property="og:title"]', fullTitle, 'og:title');
    updateMetaTag('meta[property="og:description"]', metaDescription, 'og:description');
    updateMetaTag('meta[property="og:image"]', image, 'og:image');
    updateMetaTag('meta[property="og:type"]', ogType, 'og:type');
    updateMetaTag('meta[property="og:url"]', canonicalUrl, 'og:url');

    // Update Twitter tags
    updateMetaTag('meta[name="twitter:card"]', twitterCard, 'twitter:card');
    updateMetaTag('meta[name="twitter:title"]', fullTitle, 'twitter:title');
    updateMetaTag('meta[name="twitter:description"]', metaDescription, 'twitter:description');
    updateMetaTag('meta[name="twitter:image"]', image, 'twitter:image');

    // Handle canonical link
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (canonical) {
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonicalUrl;
    } else if (link) {
      link.remove();
    }

    // Handle noindex
    let robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (noIndex) {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.name = 'robots';
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.content = 'noindex, nofollow';
    } else if (robotsMeta) {
      robotsMeta.remove();
    }

    // Handle structured data
    if (structuredData) {
      let script = document.querySelector('script[type="application/ld+json"]') as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredData);
    }

    // Cleanup function
    return () => {
      // Reset title on unmount (optional)
    };
  }, [fullTitle, metaDescription, image, canonicalUrl, ogType, twitterCard, noIndex, structuredData]);

  return null;
}

// Organization structured data
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'DevStudio',
  description: 'Custom web development for growing businesses',
  url: 'https://devstudio.com',
  logo: 'https://devstudio.com/logo.png',
  sameAs: [
    'https://twitter.com/devstudio',
    'https://linkedin.com/company/devstudio',
    'https://github.com/devstudio',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-555-123-4567',
    contactType: 'customer service',
    availableLanguage: ['English'],
  },
};

// Service structured data
export const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Web Development',
  provider: {
    '@type': 'Organization',
    name: 'DevStudio',
  },
  areaServed: 'Worldwide',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Web Development Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom Website Development',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Web Application Development',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'UI/UX Design',
        },
      },
    ],
  },
};

// FAQ structured data helper
export function createFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

// Breadcrumb structured data helper
export function createBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
