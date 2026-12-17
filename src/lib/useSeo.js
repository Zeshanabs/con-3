// Per-page <title>, description and canonical. Edit page titles where each page calls useSeo().
import { useEffect } from 'react';

const SITE = 'https://kharalsventures.com';

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    const m = selector.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/);
    if (m) el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export default function useSeo({ title, description, path = '/' }) {
  useEffect(() => {
    const full = title ? `${title} | Kharal's Ventures` : "Kharal's Ventures | Contractor · Developer · Real Estate";
    document.title = full;
    if (description) {
      setMeta('meta[name="description"]', 'content', description);
      setMeta('meta[property="og:description"]', 'content', description);
    }
    setMeta('meta[property="og:title"]', 'content', full);
    setMeta('meta[property="og:url"]', 'content', SITE + path);
    setMeta('link[rel="canonical"]', 'href', SITE + path);
  }, [title, description, path]);
}
