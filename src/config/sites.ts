import type { LangCode } from '../i18n/ui';

export interface SiteConfig {
  id: 'tm' | 'chinahrd';
  domain: string;
  url: string;
  defaultLang: LangCode;
  name: string;
  tagline: Record<LangCode, string>;
  primaryColor: string;
  contactEmail: string;
}

export const SITES: Record<'tm' | 'chinahrd', SiteConfig> = {
  tm: {
    id: 'tm',
    domain: 'training-manager.com',
    url: 'https://training-manager.com',
    defaultLang: 'en',
    name: 'Training Manager',
    tagline: {
      en: 'Practical L&D Toolkits, Templates & Management Guides',
      zh: '面向全球培训管理者与 HR 的实战工具包与培训模板库',
      fr: 'Boîte à outils L&D, modèles et guides de gestion pratiques',
      es: 'Herramientas prácticas de L&D, plantillas y guías de gestión',
    },
    primaryColor: '#1d4ed8',
    contactEmail: 'hello@training-manager.com',
  },
  chinahrd: {
    id: 'chinahrd',
    domain: 'chinahrd.club',
    url: 'https://chinahrd.club',
    defaultLang: 'zh',
    name: 'ChinaHRD 人才发展智库',
    tagline: {
      zh: '中国企业人力资源与组织发展（OD）实战案例与社群',
      en: 'China HR & Organizational Development (OD) Case Studies & Insights',
      fr: 'Études de cas RH et développement organisationnel en Chine',
      es: 'Casos de estudio de RR.HH. y desarrollo organizacional en China',
    },
    primaryColor: '#0f766e',
    contactEmail: 'admin@chinahrd.club',
  },
};

const currentSiteId = (import.meta.env.SITE_ID || 'tm') as 'tm' | 'chinahrd';
export const currentSite = SITES[currentSiteId];

export function getLangPrefix(lang: LangCode): string {
  return lang === currentSite.defaultLang ? '' : `/${lang}`;
}
