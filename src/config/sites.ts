export interface SiteConfig {
  id: 'tm' | 'chinahrd';
  domain: string;
  url: string;
  lang: string;
  name: string;
  tagline: string;
  primaryColor: string;
  nav: { label: string; href: string }[];
  cta: { title: string; desc: string; buttonText: string; link: string };
  adsenseClient?: string;
}

export const SITES: Record<'tm' | 'chinahrd', SiteConfig> = {
  tm: {
    id: 'tm',
    domain: 'training-manager.com',
    url: 'https://training-manager.com',
    lang: 'en',
    name: 'Training Manager',
    tagline: 'Practical L&D Toolkits, Templates & Management Guides',
    primaryColor: '#1d4ed8',
    nav: [
      { label: 'Home', href: '/' },
      { label: 'Toolkits & Templates', href: '/articles' },
      { label: 'Assessment', href: 'https://app.discthinking.com' },
      { label: 'About', href: '/about' },
    ],
    cta: {
      title: 'Free 3-Minute Leadership & Communication Style Check',
      desc: 'Discover your team collaboration dynamics and download actionable workshop templates.',
      buttonText: 'Start Free Assessment →',
      link: 'https://app.discthinking.com',
    },
  },
  chinahrd: {
    id: 'chinahrd',
    domain: 'chinahrd.club',
    url: 'https://chinahrd.club',
    lang: 'zh-CN',
    name: 'ChinaHRD 人才发展智库',
    tagline: '中国企业人力资源与组织发展（OD）实战案例与社群',
    primaryColor: '#0f766e',
    nav: [
      { label: '首页', href: '/' },
      { label: '实战案例与智库', href: '/articles' },
      { label: '免费性格/团队测评', href: 'https://app.discthinking.com' },
      { label: '关于社群', href: '/about' },
    ],
    cta: {
      title: '免费体验：3分钟测出你的职场行为与沟通风格',
      desc: '获取专属个性化分析报告，解锁高绩效团队协作实战指南。',
      buttonText: '立即免费测评 →',
      link: 'https://app.discthinking.com',
    },
  },
};

const currentSiteId = (import.meta.env.SITE_ID || 'tm') as 'tm' | 'chinahrd';
export const currentSite = SITES[currentSiteId];
