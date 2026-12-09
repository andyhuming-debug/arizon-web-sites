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
    badgeSales: string;
    badgeHuhui: string;
    titleTM: string;
    titleHRD: string;
    titleSales: string;
    titleHuhui: string;
    ctaBtn: string;
    secondaryBtn: string;
  };
  cards: {
    tm: { c1Title: string; c1Desc: string; c2Title: string; c2Desc: string; c3Title: string; c3Desc: string };
    chinahrd: { c1Title: string; c1Desc: string; c2Title: string; c2Desc: string; c3Title: string; c3Desc: string };
    salesmap: { c1Title: string; c1Desc: string; c2Title: string; c2Desc: string; c3Title: string; c3Desc: string };
    huhuitech: { c1Title: string; c1Desc: string; c2Title: string; c2Desc: string; c3Title: string; c3Desc: string };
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
    nav: { home: 'Home', articles: 'Playbooks & Tools', assessment: 'Free Assessment', about: 'About' },
    hero: {
      badgeTM: 'FOR L&D LEADERS & HR MANAGERS',
      badgeHRD: 'HRD · OD · LEADERSHIP INSIGHTS',
      badgeSales: 'B2B SALES PLAYBOOKS & DEAL MAPPING',
      badgeHuhui: 'LOCAL REPAIR & COMMERCIAL DISPLAY ENGINEERING',
      titleTM: 'Actionable Training Templates, Workshop Guides & Team Diagnostics',
      titleHRD: 'Building High-Performing Organizations: Talent & Leadership Hub',
      titleSales: 'Navigate Complex B2B Buying Committees & Close High-Value Deals',
      titleHuhui: 'Home Appliance Repair & Commercial LCD Display Installation',
      ctaBtn: 'Start 3-Min Free Assessment →',
      secondaryBtn: 'Explore Guides',
    },
    cards: {
      tm: {
        c1Title: 'Training Needs Analysis (TNA)',
        c1Desc: 'Structured templates to align employee skill gaps with measurable business KPIs.',
        c2Title: 'Leadership & Team Dynamics',
        c2Desc: 'Behavioral style frameworks to resolve workplace conflict and strengthen cross-team trust.',
        c3Title: 'ROI & Kirkpatrick Evaluation',
        c3Desc: 'Ready-to-use survey sheets and 90-day post-training behavior transfer checklists.',
      },
      chinahrd: {
        c1Title: 'Training Needs Analysis (TNA)',
        c1Desc: 'Structured templates to align employee skill gaps with measurable business KPIs.',
        c2Title: 'Leadership & Team Dynamics',
        c2Desc: 'Behavioral style frameworks to resolve workplace conflict and strengthen cross-team trust.',
        c3Title: 'ROI & Kirkpatrick Evaluation',
        c3Desc: 'Ready-to-use survey sheets and 90-day post-training behavior transfer checklists.',
      },
      salesmap: {
        c1Title: 'Account & Power Mapping',
        c1Desc: 'Visual templates to identify Economic Buyers, Champions, and hidden blockers in complex deals.',
        c2Title: 'Buyer Behavioral Styles (DISC)',
        c2Desc: 'Decode executive decision-making styles and tailor your sales pitch to close faster.',
        c3Title: 'Discovery & Objection Scripts',
        c3Desc: 'Field-tested MEDDIC discovery questions and executive value-proposition frameworks.',
      },
      huhuitech: {
        c1Title: 'Home Appliance On-Site Repair',
        c1Desc: 'Fast diagnostics and component-level repair for TVs, air conditioners, washing machines, and kitchen appliances.',
        c2Title: 'Commercial LCD & Video Wall Installation',
        c2Desc: 'Turnkey mounting, calibration, and signal debugging for conference rooms, retail stores, and command centers.',
        c3Title: 'Engineering Maintenance & Support',
        c3Desc: 'Scheduled inspection, backlight/power board replacement, and rapid local response in Jiujiang.',
      },
    },
    articles: {
      heading: 'Practical Guides & Case Studies',
      sub: 'Field-tested solutions, maintenance checklists, and engineering cases.',
      readMore: 'Read Full Guide →',
      back: '← Back to All Articles',
    },
    ctaBox: {
      title: 'Free 3-Minute Communication & Behavioral Style Check',
      desc: 'Discover your natural communication style and learn how to adapt to key decision-makers.',
      btn: 'Take Free Assessment Now →',
    },
    footer: { about: 'About Us', privacy: 'Privacy & Cookie Policy', contact: 'Contact' },
  },
  zh: {
    nav: { home: '首页', articles: '实战工具与智库', assessment: '免费行为测评', about: '关于我们' },
    hero: {
      badgeTM: '企业培训管理者与 L&D 实战工具库',
      badgeHRD: 'HRD · 组织发展 · 领导力实战智库',
      badgeSales: 'B2B 销售顾问实战地图与成单指南',
      badgeHuhui: '九江柴桑区实体门店 · 上门快修与弱电商显工程',
      titleTM: '可落地的企业培训模板、工作坊指南与团队诊断工具',
      titleHRD: '打造高绩效组织：企业人才发展与领导力实战智库',
      titleSales: '洞察大客户决策链与采购心理，让复杂 B2B 销售可预测',
      titleHuhui: '专业家庭电器上门维修 · 液晶显示屏安装与工程维保',
      ctaBtn: '免费体验3分钟沟通风格测评 →',
      secondaryBtn: '浏览服务与案例',
    },
    cards: {
      tm: {
        c1Title: '培训需求诊断 (TNA)',
        c1Desc: '从业务痛点出发，建立与业务 KPI 深度对齐的年度人才培养地图与课程体系。',
        c2Title: '跨部门协作与领导力',
        c2Desc: '基于职场行为风格洞察与团队协作模型，破解部门墙与沟通壁垒。',
        c3Title: '培训效果评估与转化',
        c3Desc: '柯氏四级评估实战表单与训后90天行为落地追踪指南。',
      },
      chinahrd: {
        c1Title: '培训需求诊断 (TNA)',
        c1Desc: '从业务痛点出发，建立与业务 KPI 深度对齐的年度人才培养地图与课程体系。',
        c2Title: '跨部门协作与领导力',
        c2Desc: '基于职场行为风格洞察与团队协作模型，破解部门墙与沟通壁垒。',
        c3Title: '培训效果评估与转化',
        c3Desc: '柯氏四级评估实战表单与训后90天行为落地追踪指南。',
      },
      salesmap: {
        c1Title: '大客户权力地图 (Power Map)',
        c1Desc: '精准识别关键决策人（EB）、内部教练（Champion）与潜在反对者，告别盲目跟单。',
        c2Title: '买家行为风格洞察 (DISC)',
        c2Desc: '3分钟识别 D/I/S/C 四类客户决策偏好，用对方听得进的方式推进成交。',
        c3Title: '高价值需求挖掘话术',
        c3Desc: '实战版 SPIN 与 MEDDIC 提问清单，帮销售顾问在首次拜访中切中业务痛点。',
      },
      huhuitech: {
        c1Title: '家庭电器快速上门维修',
        c1Desc: '精修各类液晶电视、空调、洗衣机、冰箱及厨房电器，芯片级故障排查，明码标价。',
        c2Title: '液晶显示屏安装与工程施工',
        c2Desc: '承接企业会议室大屏、商超广告机、监控中心液晶拼接屏挂装、布线与画面调试。',
        c3Title: '商业显示设备定期维保',
        c3Desc: '提供背光灯条更换、电源主板维修、信号矩阵调试及九江本地快速应急上门服务。',
      },
    },
    articles: {
      heading: '服务项目与工程案例',
      sub: '常见问题自查指南、施工标准与维保解决方案。',
      readMore: '查看详情 →',
      back: '← 返回列表',
    },
    ctaBox: {
      title: '免费体验：3分钟测出你的销售沟通与影响力风格',
      desc: '了解自己的天生沟通优势，掌握与不同性格大客户高效破冰的实战策略。',
      btn: '立即开始免费测评 →',
    },
    footer: { about: '关于我们', privacy: '隐私与Cookie政策', contact: '联系我们' },
  },
  fr: {
    nav: { home: 'Accueil', articles: 'Outils & Guides', assessment: 'Évaluation Gratuite', about: 'À propos' },
    hero: {
      badgeTM: 'POUR RESPONSABLES FORMATION & RH',
      badgeHRD: 'DRH · DÉVELOPPEMENT ORGANISATIONNEL',
      badgeSales: 'STRATÉGIE COMMERCIALE B2B & CARTOGRAPHIE',
      badgeHuhui: 'RÉPARATION À DOMICILE & ÉCRANS LCD PRO',
      titleTM: 'Modèles de Formation, Guides d’Ateliers et Diagnostics d’Équipe',
      titleHRD: 'Bâtir des Organisations Performantes : Centre RH & Leadership',
      titleSales: 'Cartographiez vos Comptes Clés et Accélérez vos Ventes B2B',
      titleHuhui: 'Réparation d’Électroménager & Installation d’Écrans LCD',
      ctaBtn: 'Démarrer le Test Gratuit (3 min) →',
      secondaryBtn: 'Découvrir nos Services',
    },
    cards: {
      tm: {
        c1Title: 'Analyse des Besoins (TNA)',
        c1Desc: 'Modèles structurés pour aligner les compétences des équipes sur vos objectifs business.',
        c2Title: 'Leadership & Dynamique d’Équipe',
        c2Desc: 'Approches comportementales pour résoudre les conflits et renforcer la cohésion.',
        c3Title: 'Évaluation ROI & Kirkpatrick',
        c3Desc: 'Grilles d’évaluation prêtes à l’emploi et suivi des acquis à 90 jours.',
      },
      chinahrd: {
        c1Title: 'Analyse des Besoins (TNA)',
        c1Desc: 'Modèles structurés pour aligner les compétences des équipes sur vos objectifs business.',
        c2Title: 'Leadership & Dynamique d’Équipe',
        c2Desc: 'Approches comportementales pour résoudre les conflits et renforcer la cohésion.',
        c3Title: 'Évaluation ROI & Kirkpatrick',
        c3Desc: 'Grilles d’évaluation prêtes à l’emploi et suivi des acquis à 90 jours.',
      },
      salesmap: {
        c1Title: 'Cartographie des Décideurs',
        c1Desc: 'Identifiez les acheteurs clés, les champions internes et les bloqueurs dans chaque compte.',
        c2Title: 'Styles Comportementaux Acheteurs',
        c2Desc: 'Adaptez votre discours commercial au profil psychologique de votre interlocuteur.',
        c3Title: 'Guides de Découverte MEDDIC',
        c3Desc: 'Questions structurées pour qualifier les enjeux business dès le premier rendez-vous.',
      },
      huhuitech: {
        c1Title: 'Réparation Électroménager',
        c1Desc: 'Diagnostic rapide et réparation à domicile de téléviseurs, climatiseurs et appareils ménagers.',
        c2Title: 'Installation d’Écrans LCD Pro',
        c2Desc: 'Pose murale, câblage et calibrage de murs d’images pour salles de réunion et commerces.',
        c3Title: 'Maintenance & Dépannage',
        c3Desc: 'Remplacement de cartes d’alimentation, rétroéclairage et support technique rapide.',
      },
    },
    articles: {
      heading: 'Guides Pratiques & Études de Cas',
      sub: 'Solutions éprouvées sur le terrain et conseils de maintenance.',
      readMore: 'Lire l’article →',
      back: '← Retour aux articles',
    },
    ctaBox: {
      title: 'Test Gratuit : Votre Style de Communication et d’Influence en 3 min',
      desc: 'Obtenez votre profil personnalisé et des conseils concrets pour convaincre vos clients.',
      btn: 'Faire le Test Gratuit →',
    },
    footer: { about: 'À propos', privacy: 'Confidentialité & Cookies', contact: 'Contact' },
  },
  es: {
    nav: { home: 'Inicio', articles: 'Herramientas y Guías', assessment: 'Evaluación Gratis', about: 'Nosotros' },
    hero: {
      badgeTM: 'PARA LÍDERES DE FORMACIÓN Y RR.HH.',
      badgeHRD: 'RR.HH. · DESARROLLO ORGANIZACIONAL',
      badgeSales: 'MAPAS DE VENTAS B2B Y CONSULTORÍA COMERCIAL',
      badgeHuhui: 'REPARACIÓN EN HOGAR E INGENIERÍA DE PANTALLAS LCD',
      titleTM: 'Plantillas de Capacitación, Guías de Talleres y Diagnóstico de Equipos',
      titleHRD: 'Organizaciones de Alto Rendimiento: Centro de Talento y Liderazgo',
      titleSales: 'Domina los Comités de Compra B2B y Cierra Ventas Complejas',
      titleHuhui: 'Reparación de Electrodomésticos e Instalación de Pantallas LCD',
      ctaBtn: 'Iniciar Evaluación Gratuita (3 min) →',
      secondaryBtn: 'Explorar Servicios',
    },
    cards: {
      tm: {
        c1Title: 'Diagnóstico de Necesidades (DNC)',
        c1Desc: 'Plantillas estructuradas para alinear las brechas de habilidades con los KPI del negocio.',
        c2Title: 'Liderazgo y Dinámica de Equipos',
        c2Desc: 'Marcos de estilos conductuales para resolver conflictos y mejorar la colaboración.',
        c3Title: 'Evaluación ROI y Kirkpatrick',
        c3Desc: 'Encuestas listas para usar y listas de seguimiento de transferencia a 90 días.',
      },
      chinahrd: {
        c1Title: 'Diagnóstico de Necesidades (DNC)',
        c1Desc: 'Plantillas estructuradas para alinear las brechas de habilidades con los KPI del negocio.',
        c2Title: 'Liderazgo y Dinámica de Equipos',
        c2Desc: 'Marcos de estilos conductuales para resolver conflictos y mejorar la colaboración.',
        c3Title: 'Evaluación ROI y Kirkpatrick',
        c3Desc: 'Encuestas listas para usar y listas de seguimiento de transferencia a 90 días.',
      },
      salesmap: {
        c1Title: 'Mapa de Poder y Decisores',
        c1Desc: 'Plantillas visuales para identificar compradores económicos, aliados y bloqueadores.',
        c2Title: 'Estilos Conductuales del Cliente',
        c2Desc: 'Descifra el estilo de decisión del ejecutivo y adapta tu propuesta comercial.',
        c3Title: 'Guiones de Descubrimiento MEDDIC',
        c3Desc: 'Preguntas probadas en campo para descubrir el dolor real del negocio.',
      },
      huhuitech: {
        c1Title: 'Reparación de Electrodomésticos',
        c1Desc: 'Diagnóstico rápido a domicilio para televisores, aires acondicionados y línea blanca.',
        c2Title: 'Instalación de Pantallas LCD',
        c2Desc: 'Montaje, cableado y calibración de videowalls para salas de juntas y comercios.',
        c3Title: 'Mantenimiento Técnico',
        c3Desc: 'Reparación de fuentes, retroiluminación y soporte técnico local garantizado.',
      },
    },
    articles: {
      heading: 'Guías Prácticas y Casos de Estudio',
      sub: 'Soluciones probadas en campo y guías de mantenimiento.',
      readMore: 'Leer guía completa →',
      back: '← Volver a los artículos',
    },
    ctaBox: {
      title: 'Evaluación Gratuita de 3 Minutos: Tu Estilo de Comunicación e Influencia',
      desc: 'Descubre tu perfil conductual y obtén consejos prácticos para cerrar más ventas.',
      btn: 'Hacer Evaluación Gratis →',
    },
    footer: { about: 'Nosotros', privacy: 'Privacidad y Cookies', contact: 'Contacto' },
  },
};
