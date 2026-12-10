import { currentSite } from '../config/sites';
import type { LangCode } from '../i18n/ui';

export function buildLocalizedHref(lang: LangCode, path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (currentSite.id === 'huhuitech' || lang === currentSite.defaultLang) {
    return cleanPath;
  }
  return cleanPath === '/' ? `/${lang}` : `/${lang}${cleanPath}`;
}
