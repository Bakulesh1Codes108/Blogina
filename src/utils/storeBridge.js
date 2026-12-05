const STORE_URL_STORAGE_KEY = 'blogina_store_url_v1';
const DEFAULT_WHATSAPP_NUMBER = '919619001470';
export const WHATSAPP_COMMUNITY_URL = 'https://chat.whatsapp.com/GlpPCduoRi2G6O0Gr8ghzl';

export function sanitizeHttpUrl(raw) {
  if (!raw) return '';
  try {
    const parsed = new URL(String(raw).trim());
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.origin;
    }
  } catch {
    return '';
  }
  return '';
}

export function resolveStoreUrl() {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  const fromQuery = sanitizeHttpUrl(params.get('store'));
  if (fromQuery) {
    try {
      localStorage.setItem(STORE_URL_STORAGE_KEY, fromQuery);
    } catch {
      // ignore storage quota errors
    }
    return fromQuery;
  }

  try {
    const saved = sanitizeHttpUrl(localStorage.getItem(STORE_URL_STORAGE_KEY));
    if (saved) return saved;
  } catch {
    // ignore storage access errors
  }

  const fromRef = sanitizeHttpUrl(document.referrer);
  if (fromRef && !fromRef.includes('github.io')) {
    return fromRef;
  }

  return '';
}

export function buildWhatsAppLink(message, phone = DEFAULT_WHATSAPP_NUMBER) {
  const digits = String(phone).replace(/\D/g, '') || DEFAULT_WHATSAPP_NUMBER;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildStoreSearchUrl(storeUrl, query) {
  if (storeUrl) {
    return `${storeUrl}/search?q=${encodeURIComponent(query)}`;
  }
  return buildWhatsAppLink(`Hi MoonStar Cart Aqua, I read Blogina and want to order: ${query}`);
}
