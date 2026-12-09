import type { LangCode } from '../i18n/ui';

export type SiteKey = 'tm' | 'chinahrd' | 'salesmap' | 'huhuitech';

export interface SiteConfig {
  id: SiteKey;
  domain: string;
  url: string;
  defaultLang: LangCode;
  name: string;
  tagline: Record<LangCode, string>;
  primaryColor: string;
  contactEmail: string;
  contactPerson?: string;
  contactPhone?: string;
  address?: string;
}

export const SITES: Record<SiteKey, SiteConfig> = {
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
  salesmap: {
    id: 'salesmap',
    domain: 'salesmap101.com',
    url: 'https://salesmap101.com',
    defaultLang: 'en',
    name: 'SalesMap 101',
    tagline: {
      en: 'B2B Account Mapping, Buyer Psychology & Consultative Selling Playbooks',
      zh: '大客户关系地图、买家决策心理与顾问式销售实战指南',
      fr: 'Cartographie de comptes B2B, psychologie d’achat et guides de vente consultative',
      es: 'Mapas de cuentas B2B, psicología del comprador y guías de venta consultiva',
    },
    primaryColor: '#b45309',
    contactEmail: 'hello@salesmap101.com',
  },
  huhuitech: {
    id: 'huhuitech',
    domain: 'huhuitech.com',
    url: 'https://huhuitech.com',
    defaultLang: 'zh',
    name: '胡晖科技 · 家电维修与商显工程',
    tagline: {
      zh: '九江本地专业家庭电器上门维修 · 液晶拼接屏/LED大屏安装调试与工程维保',
      en: 'Professional Home Appliance Repair & Commercial LCD Display Engineering',
      fr: 'Réparation d’appareils ménagers et installation d’écrans LCD professionnels',
      es: 'Reparación de electrodomésticos e ingeniería de pantallas LCD comerciales',
    },
    primaryColor: '#0369a1',
    contactEmail: 'service@huhuitech.com',
    contactPerson: '胡晖',
    contactPhone: '139 7020 5868',
    address: '江西省九江市柴桑区庐山西路152号',
  },
};

const currentSiteId = (import.meta.env.SITE_ID || 'tm') as SiteKey;
export const currentSite = SITES[currentSiteId];

export function getLangPrefix(lang: LangCode): string {
  return lang === currentSite.defaultLang ? '' : `/${lang}`;
}
