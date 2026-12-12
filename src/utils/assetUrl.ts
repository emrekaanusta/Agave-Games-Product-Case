const RUNTIME_BASE_URL =
  typeof import.meta !== 'undefined' && typeof import.meta.env !== 'undefined'
    ? import.meta.env.BASE_URL
    : '/';

export function resolveAssetUrl(src: string, baseUrl = RUNTIME_BASE_URL): string {
  if (
    !src ||
    /^([a-z]+:)?\/\//i.test(src) ||
    src.startsWith('data:') ||
    src.startsWith('blob:')
  ) {
    return src;
  }

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const cleanPath = src.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
