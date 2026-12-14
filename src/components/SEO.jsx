import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { seoRoutes } from '../config/seoRoutes';
import { useApp } from '../context/AppContext';

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Runtime SEO manager that synchronizes title, description, canonical URL,
 * Open Graph tags, and Schema.org JSON-LD structured data per route and locale.
 */
export default function SEO({
  title,
  description,
  keywords,
  breadcrumbs = [],
  schemaData = null,
  noindex = false,
}) {
  const location = useLocation();
  const { lang, content } = useApp();

  useEffect(() => {
    const routeMeta = seoRoutes[location.pathname] || seoRoutes['/'];
    const resolvedTitle =
      title ||
      (typeof routeMeta.title === 'object' ? routeMeta.title[lang] : routeMeta.title);
    const resolvedDesc =
      description ||
      (typeof routeMeta.description === 'object'
        ? routeMeta.description[lang]
        : routeMeta.description);
    const resolvedKeywords = keywords || routeMeta.keywords;
    const isNoindex = noindex || Boolean(routeMeta.noindex);
    const canonicalUrl = `${siteConfig.siteUrl}${location.pathname === '/' ? '/' : location.pathname}`;

    document.title = resolvedTitle;

    upsertMeta('name', 'description', resolvedDesc);
    upsertMeta('name', 'keywords', resolvedKeywords);
    upsertMeta('name', 'robots', isNoindex ? 'noindex, nofollow' : 'index, follow');

    upsertMeta('property', 'og:title', resolvedTitle);
    upsertMeta('property', 'og:description', resolvedDesc);
    upsertMeta('property', 'og:type', routeMeta.ogType || 'website');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:locale', lang === 'id' ? 'id_ID' : 'en_US');
    upsertMeta('property', 'og:site_name', siteConfig.companyName);

    upsertMeta('name', 'twitter:title', resolvedTitle);
    upsertMeta('name', 'twitter:description', resolvedDesc);

    upsertLink('canonical', canonicalUrl);

    // Structured JSON-LD Graph (Organization + WebSite + BreadcrumbList + Page-specific)
    const graph = [
      {
        '@type': 'Organization',
        '@id': `${siteConfig.siteUrl}/#organization`,
        name: content.company.name,
        url: siteConfig.siteUrl,
        logo: `${siteConfig.siteUrl}/assets/logo.png`,
        email: content.company.email || siteConfig.primaryEmail,
        description:
          lang === 'id'
            ? content.overview.headline.id
            : content.overview.headline.en,
        industry: 'Energy Trading and Multi-Disciplinary Industrial Services',
        contactPoint: {
          '@type': 'ContactPoint',
          email: content.company.email || siteConfig.primaryEmail,
          contactType: 'sales',
          availableLanguage: ['Indonesian', 'English'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.siteUrl}/#website`,
        url: siteConfig.siteUrl,
        name: content.company.name,
        inLanguage: lang === 'id' ? 'id-ID' : 'en-US',
        publisher: { '@id': `${siteConfig.siteUrl}/#organization` },
      },
    ];

    if (breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: lang === 'id' ? 'Beranda' : 'Home',
            item: `${siteConfig.siteUrl}/`,
          },
          ...breadcrumbs.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 2,
            name: item.label,
            ...(item.to ? { item: `${siteConfig.siteUrl}${item.to}` } : {}),
          })),
        ],
      });
    }

    if (Array.isArray(schemaData)) {
      graph.push(...schemaData);
    } else if (schemaData) {
      graph.push(schemaData);
    }

    let script = document.head.querySelector('script[data-petroshield-ld="true"]');
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-petroshield-ld', 'true');
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [location.pathname, lang, title, description, keywords, breadcrumbs, schemaData, noindex, content]);

  return null;
}
