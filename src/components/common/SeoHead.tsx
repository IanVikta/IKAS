import { useEffect } from 'react';
import { siteConfig } from '@/data/siteConfig';

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({ title, description, path = '/' }: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes(siteConfig.company.shortName)
      ? title
      : `${title} | ${siteConfig.company.legalName}`;

    document.title = fullTitle;
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);

    if (siteConfig.integrations.siteUrl) {
      const canonicalUrl = `${siteConfig.integrations.siteUrl.replace(/\/$/, '')}${path}`;
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', canonicalUrl);
      setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    }
  }, [title, description, path]);

  return null;
}
