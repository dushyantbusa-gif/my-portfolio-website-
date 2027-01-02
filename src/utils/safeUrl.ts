/**
 * Validates dynamic URLs before rendering them in href/src attributes.
 * Blocks unsafe schemes (such as javascript:, data:, vbscript:) and
 * protocol-relative URLs (//example.com) that can cause unexpected redirects.
 */
const SAFE_FRAGMENT_RE = /^#[A-Za-z0-9_-]+$/;
const SAFE_PROTOCOLS = new Set(['https:', 'http:', 'mailto:', 'tel:']);
const SAFE_IMAGE_PROTOCOLS = new Set(['https:', 'http:']);

export function getSafeHref(rawUrl: string | undefined | null): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Same-page section anchors (#home, #work, etc.)
  if (trimmed.startsWith('#')) {
    return SAFE_FRAGMENT_RE.test(trimmed) ? trimmed : null;
  }

  // Same-origin root-relative paths (/Dushyant_Busa_Resume.pdf)
  if (trimmed.startsWith('/')) {
    if (trimmed.startsWith('//') || trimmed.includes('\\')) return null;
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    return SAFE_PROTOCOLS.has(parsed.protocol) ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export function getSafeImageSrc(rawSrc: string | undefined | null): string | null {
  if (!rawSrc) return null;
  const trimmed = rawSrc.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('/')) {
    if (trimmed.startsWith('//') || trimmed.includes('\\')) return null;
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    return SAFE_IMAGE_PROTOCOLS.has(parsed.protocol) ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export function isExternalHttpUrl(safeUrl: string): boolean {
  return safeUrl.startsWith('https://') || safeUrl.startsWith('http://');
}

export function getSafeAnchorId(rawUrl: string | undefined | null): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!SAFE_FRAGMENT_RE.test(trimmed)) return null;
  return trimmed.slice(1);
}
