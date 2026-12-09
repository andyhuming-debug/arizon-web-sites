export const LANGUAGES = {
  en: English,
  zh: 简体中文,
  fr: Français,
  es: Español,
} as const;

export type LangCode = keyof typeof LANGUAGES;

export const UI_TEXT: Record<LangCode, any> = {
  "en": {
    "nav": {
      "home": "Home",
      "articles": "Playbooks & Tools",
      "assessment": "Free Assessment",
      "about": "About"
    },
    "hero": {
      "badgeTM": "FOR L&D LEADERS & HR MANAGERS",
      "badgeHRD": "HRD · OD · LEADERSHIP INSIGHTS",
      "badgeSales": "B2B SALES PLAYBOOKS & DEAL MAPPING",
      "badgeHuhui": "LOCAL REPAIR & COMMERCIAL DISPLAY ENGINEERING",
      "titleTM": "Actionable Training Templates, Workshop Guides & Team Diagnostics",
      "titleHRD": "Building High-Performing Organizations: Talent & Leadership Hub",
      "titleSales": "Navigate Complex B2B Buying Committees & Close High-Value Deals",
      "titleHuhui": "Smartphone, Home Appliance Repair & Commercial LCD Display Engineering",
      "ctaBtn": "Start 3-Min Free Assessment →",
      "secondaryBtn": "Explore Guides"
    },
    "cards": {
      "tm": {
        "c1Title": "Training Needs Analysis (TNA)",
        "c1Desc": "Structured templates to align employee skill gaps with measurable business KPIs.",
        "c2Title": "Leadership & Team Dynamics",
        "c2Desc": "Behavioral style frameworks to resolve workplace conflict and strengthen cross-team trust.",
        "c3Title": "ROI & Kirkpatrick Evaluation",
        "c3Desc": "Ready-to-use survey sheets and 90-day post-training behavior transfer checklists."
      },
      "chinahrd": {
        "c1Title": "Talent & Competency Architecture",
        "c1Desc": "Practical frameworks for building leadership pipelines and high-performing enterprise teams.",
        "c2Title": "Organizational Development (OD)",
        "c2Desc": "Diagnostic tools to align cross-functional collaboration and executive decision-making.",
        "c3Title": "Training Impact & Transfer",
        "c3Desc": "Action-learning templates and 90-day post-workshop behavior tracking checklists."
      },
      "salesmap": {
        "c1Title": "Account & Power Mapping",
        "c1Desc": "Visual templates to identify Economic Buyers, Champions, and hidden blockers in complex deals.",
        "c2Title": "Buyer Behavioral Styles (DISC)",
        "c2Desc": "Decode executive decision-making styles and tailor your sales pitch to close faster.",
        "c3Title": "Discovery & Objection Scripts",
        "c3Desc": "Field-tested MEDDIC discovery questions and executive value-proposition frameworks."
      },
      "huhuitech": {
        "c1Title": "Smartphone Chip-Level Repair",
        "c1Desc": "Fast screen, battery, and motherboard repair for iPhone, Huawei, Xiaomi, OPPO, and vivo.",
        "c2Title": "Home Appliance On-Site Repair",
        "c2Desc": "Fast diagnostics and repair for TVs, air conditioners, washing machines, and kitchen appliances.",
        "c3Title": "Commercial LCD & Video Wall Engineering",
        "c3Desc": "Turnkey mounting, calibration, and maintenance for conference rooms and retail displays."
      }
    },
    "articles": {
      "heading": "Practical Playbooks & Case Studies",
      "sub": "Field-tested templates, diagnostic guides, and actionable B2B frameworks.",
      "readMore": "Read Full Guide →",
      "back": "← Back to All Articles"
    },
    "ctaBox": {
      "title": "Free 3-Minute Communication & Behavioral Style Check",
      "desc": "Discover your natural communication style and learn how to adapt to key decision-makers.",
      "btn": "Take Free Assessment Now →"
    },
    "footer": {
      "about": "About Us",
      "privacy": "Privacy & Cookie Policy",
      "contact": "Contact"
    }
  },
  "zh": {
    "nav": {
      "home": "首页",
      "articles": "实战工具与智库",
      "assessment": "免费行为测评",
      "about": "关于我们"
    },
    "hero": {
      "badgeTM": "企业培训管理者与 L&D 实战工具库",
      "badgeHRD": "HRD · 组织发展 · 领导力实战智库",
      "badgeSales": "B2B 销售顾问实战地图与成单指南",
      "badgeHuhui": "九江柴桑区实体门店 · 智能手机/家电快修与商显工程",
      "titleTM": "可落地的企业培训模板、工作坊指南与团队诊断工具",
      "titleHRD": "打造高绩效组织：企业人才发展与领导力实战智库",
      "titleSales": "洞察大客户决策链与采购心理，让复杂 B2B 销售可预测",
      "titleHuhui": "智能手机精修 · 家庭电器上门维修 · 液晶显示屏安装工程",
      "ctaBtn": "免费体验3分钟沟通风格测评 →",
      "secondaryBtn": "浏览实战工具与案例"
    },
    "cards": {
      "tm": {
        "c1Title": "培训需求诊断 (TNA)",
        "c1Desc": "从业务痛点出发，建立与业务 KPI 深度对齐的年度人才培养地图与课程体系。",
        "c2Title": "跨部门协作与领导力",
        "c2Desc": "基于职场行为风格洞察与团队协作模型，破解部门墙与沟通壁垒。",
        "c3Title": "培训效果评估与转化",
        "c3Desc": "柯氏四级评估实战表单与训后90天行为落地追踪指南。"
      },
      "chinahrd": {
        "c1Title": "人才盘点与胜任力建模",
        "c1Desc": "面向中国成长型与集团企业的干部梯队建设与关键岗位能力评估实战工具。",
        "c2Title": "组织发展（OD）与团队效能",
        "c2Desc": "运用行为风格分析与高管团队工作坊，提升跨部门协同与决策效率。",
        "c3Title": "行动学习与训战转化",
        "c3Desc": "从课堂到业务战场的90天落地追踪机制与业务复盘表单。"
      },
      "salesmap": {
        "c1Title": "大客户权力地图 (Power Map)",
        "c1Desc": "精准识别关键决策人（EB）、内部教练（Champion）与潜在反对者，告别盲目跟单。",
        "c2Title": "买家行为风格洞察 (DISC)",
        "c2Desc": "3分钟识别 D / I / S / C 四类客户决策偏好，用对方听得进的方式推进成交。",
        "c3Title": "高价值需求挖掘话术",
        "c3Desc": "实战版 SPIN 与 MEDDIC 提问清单，帮销售顾问在首次拜访中切中业务痛点。"
      },
      "huhuitech": {
        "c1Title": "智能手机芯片级快修",
        "c1Desc": "精修苹果、华为、小米、OPPO/vivo等各品牌手机碎屏更换、原装电池、进水不开机及主板故障。",
        "c2Title": "家庭电器快速上门维修",
        "c2Desc": "承接液晶电视、空调、洗衣机、冰箱及厨房电器上门检测与芯片级维修，先检测后报价。",
        "c3Title": "液晶显示屏安装与工程维保",
        "c3Desc": "企业会议室大屏、商超广告机、监控中心液晶拼接屏挂装施工、信号调试与定期维保。"
      }
    },
    "articles": {
      "heading": "实战工具包与深度解析",
      "sub": "经过一线业务验证的销售攻略、组织诊断表单与实战案例。",
      "readMore": "阅读全文 →",
      "back": "← 返回全部文章"
    },
    "ctaBox": {
      "title": "免费体验：3分钟测出你的沟通与影响力风格",
      "desc": "了解自己的天生沟通优势，掌握与不同性格关键决策人高效破冰的实战策略。",
      "btn": "立即开始免费测评 →"
    },
    "footer": {
      "about": "关于我们",
      "privacy": "隐私与Cookie政策",
      "contact": "联系我们"
    }
  },
  "fr": {
    "nav": {
      "home": "Accueil",
      "articles": "Outils & Guides",
      "assessment": "Évaluation Gratuite",
      "about": "À propos"
    },
    "hero": {
      "badgeTM": "POUR RESPONSABLES FORMATION & RH",
      "badgeHRD": "DRH · DÉVELOPPEMENT ORGANISATIONNEL",
      "badgeSales": "STRATÉGIE COMMERCIALE B2B & CARTOGRAPHIE",
      "badgeHuhui": "RÉPARATION SMARTPHONES & ÉCRANS LCD PRO",
      "titleTM": "Modèles de Formation, Guides d’Ateliers et Diagnostics d’Équipe",
      "titleHRD": "Bâtir des Organisations Performantes : Centre RH & Leadership",
      "titleSales": "Cartographiez vos Comptes Clés et Accélérez vos Ventes B2B",
      "titleHuhui": "Réparation Smartphones, Électroménager & Installation Écrans LCD",
      "ctaBtn": "Démarrer le Test Gratuit (3 min) →",
      "secondaryBtn": "Explorer les Guides"
    },
    "cards": {
      "tm": {
        "c1Title": "Analyse des Besoins (TNA)",
        "c1Desc": "Modèles structurés pour aligner les compétences des équipes sur vos objectifs business.",
        "c2Title": "Leadership & Dynamique d’Équipe",
        "c2Desc": "Approches comportementales pour résoudre les conflits et renforcer la cohésion.",
        "c3Title": "Évaluation ROI & Kirkpatrick",
        "c3Desc": "Grilles d’évaluation prêtes à l’emploi et suivi des acquis à 90 jours."
      },
      "chinahrd": {
        "c1Title": "Architecture des Talents",
        "c1Desc": "Cadres pratiques pour développer vos futurs leaders et équipes performantes.",
        "c2Title": "Développement Organisationnel",
        "c2Desc": "Outils de diagnostic pour fluidifier la collaboration interfonctionnelle.",
        "c3Title": "Impact & Transfert des Acquis",
        "c3Desc": "Listes de suivi post-formation à 90 jours orientées résultats."
      },
      "salesmap": {
        "c1Title": "Cartographie des Décideurs",
        "c1Desc": "Identifiez les acheteurs clés, les champions internes et les bloqueurs dans chaque compte.",
        "c2Title": "Styles Comportementaux Acheteurs (DISC)",
        "c2Desc": "Décodez le style de décision de vos interlocuteurs et adaptez votre approche commerciale.",
        "c3Title": "Guides de Découverte MEDDIC",
        "c3Desc": "Questions structurées pour qualifier les enjeux business dès le premier rendez-vous."
      },
      "huhuitech": {
        "c1Title": "Réparation Smartphones",
        "c1Desc": "Remplacement d’écrans, batteries et réparation carte mère pour toutes marques.",
        "c2Title": "Réparation Électroménager",
        "c2Desc": "Diagnostic rapide et réparation à domicile de téléviseurs, climatiseurs et appareils ménagers.",
        "c3Title": "Installation d’Écrans LCD Pro",
        "c3Desc": "Pose murale, câblage et calibrage de murs d’images pour salles de réunion et commerces."
      }
    },
    "articles": {
      "heading": "Guides Pratiques & Études de Cas",
      "sub": "Modèles éprouvés sur le terrain, grilles de diagnostic et cadres d’action B2B.",
      "readMore": "Lire l’article →",
      "back": "← Retour aux articles"
    },
    "ctaBox": {
      "title": "Test Gratuit : Votre Style de Communication et d’Influence en 3 min",
      "desc": "Découvrez votre profil naturel et apprenez à vous adapter aux décideurs clés.",
      "btn": "Faire le Test Gratuit →"
    },
    "footer": {
      "about": "À propos",
      "privacy": "Confidentialité & Cookies",
      "contact": "Contact"
    }
  },
  "es": {
    "nav": {
      "home": "Inicio",
      "articles": "Herramientas y Guías",
      "assessment": "Evaluación Gratis",
      "about": "Nosotros"
    },
    "hero": {
      "badgeTM": "PARA LÍDERES DE FORMACIÓN Y RR.HH.",
      "badgeHRD": "RR.HH. · DESARROLLO ORGANIZACIONAL",
      "badgeSales": "MAPAS DE VENTAS B2B Y CONSULTORÍA COMERCIAL",
      "badgeHuhui": "REPARACIÓN DE MÓVILES E INGENIERÍA DE PANTALLAS LCD",
      "titleTM": "Plantillas de Capacitación, Guías de Talleres y Diagnóstico de Equipos",
      "titleHRD": "Organizaciones de Alto Rendimiento: Centro de Talento y Liderazgo",
      "titleSales": "Domina los Comités de Compra B2B y Cierra Ventas Complejas",
      "titleHuhui": "Reparación de Smartphones, Electrodomésticos y Pantallas LCD",
      "ctaBtn": "Iniciar Evaluación Gratuita (3 min) →",
      "secondaryBtn": "Explorar Guías"
    },
    "cards": {
      "tm": {
        "c1Title": "Diagnóstico de Necesidades (DNC)",
        "c1Desc": "Plantillas estructuradas para alinear las brechas de habilidades con los KPI del negocio.",
        "c2Title": "Liderazgo y Dinámica de Equipos",
        "c2Desc": "Marcos de estilos conductuales para resolver conflictos y mejorar la colaboración.",
        "c3Title": "Evaluación ROI y Kirkpatrick",
        "c3Desc": "Encuestas listas para usar y listas de seguimiento de transferencia a 90 días."
      },
      "chinahrd": {
        "c1Title": "Arquitectura de Talento",
        "c1Desc": "Marcos prácticos para desarrollar líderes y equipos de alto rendimiento.",
        "c2Title": "Desarrollo Organizacional",
        "c2Desc": "Herramientas de diagnóstico para alinear la colaboración entre áreas.",
        "c3Title": "Impacto y Transferencia",
        "c3Desc": "Listas de seguimiento a 90 días enfocadas en resultados reales."
      },
      "salesmap": {
        "c1Title": "Mapa de Poder y Decisores",
        "c1Desc": "Plantillas visuales para identificar compradores económicos, aliados y bloqueadores.",
        "c2Title": "Estilos Conductuales del Cliente (DISC)",
        "c2Desc": "Descifra el estilo de decisión del ejecutivo y adapta tu propuesta comercial.",
        "c3Title": "Guiones de Descubrimiento MEDDIC",
        "c3Desc": "Preguntas probadas en campo para descubrir el dolor real del negocio."
      },
      "huhuitech": {
        "c1Title": "Reparación de Smartphones",
        "c1Desc": "Cambio de pantallas, baterías y reparación de placa base para todas las marcas.",
        "c2Title": "Reparación de Electrodomésticos",
        "c2Desc": "Diagnóstico rápido a domicilio para televisores, aires acondicionados y línea blanca.",
        "c3Title": "Instalación de Pantallas LCD",
        "c3Desc": "Montaje, cableado y calibración de videowalls para salas de juntas y comercios."
      }
    },
    "articles": {
      "heading": "Guías Prácticas y Casos de Estudio",
      "sub": "Plantillas probadas en campo, guías de diagnóstico y marcos de acción B2B.",
      "readMore": "Leer guía completa →",
      "back": "← Volver a los artículos"
    },
    "ctaBox": {
      "title": "Evaluación Gratuita de 3 Minutos: Tu Estilo de Comunicación e Influencia",
      "desc": "Descubre tu estilo natural y aprende a adaptarte a los tomadores de decisiones clave.",
      "btn": "Hacer Evaluación Gratis →"
    },
    "footer": {
      "about": "Nosotros",
      "privacy": "Privacidad y Cookies",
      "contact": "Contacto"
    }
  }
};
