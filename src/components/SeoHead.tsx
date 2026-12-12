import { useEffect } from 'react';
import { PROFILE } from '../data/portfolioData';

function upsertMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string,
) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function SeoHead() {
  useEffect(() => {
    const isLocalhost =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';

    if (!isLocalhost && window.location.protocol === 'http:') {
      window.location.replace(
        `https://${window.location.host}${window.location.pathname}${window.location.search}${window.location.hash}`,
      );
      return;
    }

    const protocol = isLocalhost ? window.location.protocol : 'https:';
    const canonicalUrl = `${protocol}//${window.location.host}${window.location.pathname}`;
    const absoluteAvatarUrl = new URL(PROFILE.avatarUrl, canonicalUrl).href;

    // Canonical link
    let canonicalLink = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // Absolute social URLs for OpenGraph & Twitter/X cards
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMetaTag(
      'meta[property="og:image"]',
      'property',
      'og:image',
      absoluteAvatarUrl,
    );
    upsertMetaTag(
      'meta[name="twitter:image"]',
      'name',
      'twitter:image',
      absoluteAvatarUrl,
    );

    // Hydrate JSON-LD structured data with absolute live URL & image
    const ldScript = document.getElementById('naman-structured-data');
    if (ldScript && ldScript.textContent) {
      try {
        const parsed = JSON.parse(ldScript.textContent);
        if (Array.isArray(parsed['@graph'])) {
          parsed['@graph'] = parsed['@graph'].map(
            (node: Record<string, unknown>) => {
              if (node['@id'] === '#person') {
                return {
                  ...node,
                  url: canonicalUrl,
                  image: absoluteAvatarUrl,
                };
              }
              if (node['@id'] === '#website' || node['@id'] === '#webpage') {
                return {
                  ...node,
                  url: canonicalUrl,
                };
              }
              return node;
            },
          );
          ldScript.textContent = JSON.stringify(parsed);
        }
      } catch {
        // Keep static JSON-LD intact if parsing fails
      }
    }
  }, []);

  return null;
}
