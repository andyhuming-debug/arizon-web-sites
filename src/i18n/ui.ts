export const LANGUAGES = {
  en: 'English',
  zh: '简体中文',
  fr: 'Français',
  es: 'Español',
} as const;

export type LangCode = keyof typeof LANGUAGES;

export const UI_TEXT: Record<LangCode, {
  nav: { home: string; articles: string; assessment: string; about: string };
  hero: {
    badgeTM: string;
    badgeHRD: string;
    titleTM: string;
    titleHRD: string;
    ctaBtn: string;
    secondaryBtn: string;
  };
  cards: {
    c1Title: string; c1Desc: string;
    c2Title: string; c2Desc: string;
    c3Title: string; c3Desc: string;
  };
  articles: {
    heading: string;
    sub: string;
    readMore: string;
    back: string;
  };
  ctaBox: {
    title: string;
    desc: string;
    btn: string;
  };
  footer: {
    about: string;
    privacy: string;
    contact: string;
  };
}> = {
  en: {
    nav: { home: 'Home', articles: 'Toolkits & Insights', assessment: 'Free Assessment', about: 'About' },
    hero: {
      badgeTM: 'FOR L&D LEADERS & HR MANAGERS',
      badgeHRD: 'HRD · OD · LEADERSHIP INSIGHTS',
      titleTM: 'Actionable Training Templates, Workshop Guides & Team Diagnostics',
      titleHRD: 'Building High-Performing Organizations: Talent & Leadership Hub',
      ctaBtn: 'Start 3-Min Free Assessment →',
      secondaryBtn: 'Explore Frameworks',
    },
    cards: {
      c1Title: 'Training Needs Analysis (TNA)',
      c1Desc: 'Structured templates to align employee skill gaps with measurable business KPIs.',
      c2Title: 'Leadership & Team Dynamics',
      c2Desc: 'Behavioral style frameworks to resolve workplace conflict and strengthen cross-team trust.',
      c3Title: 'ROI & Kirkpatrick Evaluation',
      c3Desc: 'Ready-to-use survey sheets and 90-day post-training behavior transfer checklists.',
    },
    articles: {
      heading: 'Practical Toolkits & Case Studies',
      sub: 'Field-tested templates, diagnostic guides, and leadership frameworks.',
      readMore: 'Read Full Guide →',
      back: '← Back to All Articles',
    },
    ctaBox: {
      title: 'Free 3-Minute Leadership & Communication Style Check',
      desc: 'Discover your workplace behavioral style and unlock actionable team collaboration tips.',
      btn: 'Take Free Assessment Now →',
    },
    footer: { about: 'About Us', privacy: 'Privacy & Cookie Policy', contact: 'Contact' },
  },
  zh: {
    nav: { home: '首页', articles: '实战工具与智库', assessment: '免费行为测评', about: '关于我们' },
    hero: {
      badgeTM: '企业培训管理者与 L&D 实战工具库',
      badgeHRD: 'HRD · 组织发展 · 领导力实战智库',
      titleTM: '可落地的企业培训模板、工作坊指南与团队诊断工具',
      titleHRD: '打造高绩效组织：企业人才发展与领导力实战智库',
      ctaBtn: '免费体验3分钟职场行为测评 →',
      secondaryBtn: '了解核心方法论',
    },
    cards: {
      c1Title: '培训需求诊断 (TNA)',
      c1Desc: '从业务痛点出发，建立与业务 KPI 深度对齐的年度人才培养地图与课程体系。',
      c2Title: '跨部门协作与领导力',
      c2Desc: '基于职场行为风格洞察与团队协作模型，破解部门墙与沟通壁垒。',
      c3Title: '培训效果评估与转化',
      c3Desc: '柯氏四级评估实战表单与训后90天行为落地追踪指南。',
    },
    articles: {
      heading: '实战工具包与深度案例',
      sub: '经过一线企业验证的培训模板、诊断工具与组织发展指南。',
      readMore: '阅读全文 →',
      back: '← 返回文章列表',
    },
    ctaBox: {
      title: '免费体验：3分钟测出你的职场行为与沟通风格',
      desc: '立即获取专属个性化分析报告，解锁高绩效团队协作实战指南。',
      btn: '立即开始免费测评 →',
    },
    footer: { about: '关于我们', privacy: '隐私与Cookie政策', contact: '联系我们' },
  },
  fr: {
    nav: { home: 'Accueil', articles: 'Outils & Guides', assessment: 'Évaluation Gratuite', about: 'À propos' },
    hero: {
      badgeTM: 'POUR RESPONSABLES FORMATION & RH',
      badgeHRD: 'DRH · DÉVELOPPEMENT ORGANISATIONNEL',
      titleTM: 'Modèles de Formation, Guides d’Ateliers et Diagnostics d’Équipe',
      titleHRD: 'Bâtir des Organisations Performantes : Centre RH & Leadership',
      ctaBtn: 'Démarrer le Test Gratuit (3 min) →',
      secondaryBtn: 'Découvrir nos Méthodes',
    },
    cards: {
      c1Title: 'Analyse des Besoins (TNA)',
      c1Desc: 'Modèles structurés pour aligner les compétences des équipes sur vos objectifs business.',
      c2Title: 'Leadership & Dynamique d’Équipe',
      c2Desc: 'Approches comportementales pour résoudre les conflits et renforcer la cohésion.',
      c3Title: 'Évaluation ROI & Kirkpatrick',
      c3Desc: 'Grilles d’évaluation prêtes à l’emploi et suivi des acquis à 90 jours.',
    },
    articles: {
      heading: 'Boîte à Outils & Études de Cas',
      sub: 'Guides pratiques et modèles éprouvés sur le terrain pour les managers.',
      readMore: 'Lire l’article →',
      back: '← Retour aux articles',
    },
    ctaBox: {
      title: 'Test Gratuit : Votre Style de Leadership et de Communication en 3 min',
      desc: 'Obtenez votre profil personnalisé et des conseils concrets pour la collaboration d’équipe.',
      btn: 'Faire le Test Gratuit →',
    },
    footer: { about: 'À propos', privacy: 'Confidentialité & Cookies', contact: 'Contact' },
  },
  es: {
    nav: { home: 'Inicio', articles: 'Herramientas y Guías', assessment: 'Evaluación Gratis', about: 'Nosotros' },
    hero: {
      badgeTM: 'PARA LÍDERES DE FORMACIÓN Y RR.HH.',
      badgeHRD: 'RR.HH. · DESARROLLO ORGANIZACIONAL',
      titleTM: 'Plantillas de Capacitación, Guías de Talleres y Diagnóstico de Equipos',
      titleHRD: 'Organizaciones de Alto Rendimiento: Centro de Talento y Liderazgo',
      ctaBtn: 'Iniciar Evaluación Gratuita (3 min) →',
      secondaryBtn: 'Explorar Marcos',
    },
    cards: {
      c1Title: 'Diagnóstico de Necesidades (DNC)',
      c1Desc: 'Plantillas estructuradas para alinear las brechas de habilidades con los KPI del negocio.',
      c2Title: 'Liderazgo y Dinámica de Equipos',
      c2Desc: 'Marcos de estilos conductuales para resolver conflictos y mejorar la colaboración.',
      c3Title: 'Evaluación ROI y Kirkpatrick',
      c3Desc: 'Encuestas listas para usar y listas de seguimiento de transferencia a 90 días.',
    },
    articles: {
      heading: 'Herramientas Prácticas y Casos de Estudio',
      sub: 'Plantillas probadas en campo y guías de desarrollo organizacional.',
      readMore: 'Leer guía completa →',
      back: '← Volver a los artículos',
    },
    ctaBox: {
      title: 'Evaluación Gratuita de 3 Minutos: Tu Estilo de Liderazgo y Comunicación',
      desc: 'Descubre tu perfil conductual y obtén consejos prácticos para potenciar tu equipo.',
      btn: 'Hacer Evaluación Gratis →',
    },
    footer: { about: 'Nosotros', privacy: 'Privacidad y Cookies', contact: 'Contacto' },
  },
};
