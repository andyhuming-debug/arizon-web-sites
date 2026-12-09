export const LANGUAGES = { en: "English", zh: "简体中文", fr: "Français", es: "Español" } as const;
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
        "c1Title": "Training Needs Analysis (TNA)",
        "c1Desc": "Structured templates to align employee skill gaps with measurable business KPIs.",
        "c2Title": "Leadership & Team Dynamics",
        "c2Desc": "Behavioral style frameworks to resolve workplace conflict and strengthen cross-team trust.",
        "c3Title": "ROI & Kirkpatrick Evaluation",
        "c3Desc": "Ready-to-use survey sheets and 90-day post-training behavior transfer checklists."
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
      "heading": "Practical Guides & Case Studies",
      "sub": "Field-tested templates and guides.",
      "readMore": "Read Full Guide →",
      "back": "← Back"
    },
    "ctaBox": {
      "title": "Free 3-Minute Communication & Behavioral Style Check",
      "desc": "Discover your natural communication style.",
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
      "secondaryBtn": "浏览服务与案例"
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
        "c1Title": "Training Needs Analysis (TNA)",
        "c1Desc": "Structured templates to align employee skill gaps with measurable business KPIs.",
        "c2Title": "Leadership & Team Dynamics",
        "c2Desc": "Behavioral style frameworks to resolve workplace conflict and strengthen cross-team trust.",
        "c3Title": "ROI & Kirkpatrick Evaluation",
        "c3Desc": "Ready-to-use survey sheets and 90-day post-training behavior transfer checklists."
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
        "c1Title": "智能手机芯片级快修",
        "c1Desc": "精修苹果、华为、小米、OPPO/vivo等各品牌手机碎屏更换、原装电池、进水不开机及主板故障。",
        "c2Title": "家庭电器快速上门维修",
        "c2Desc": "承接液晶电视、空调、洗衣机、冰箱及厨房电器上门检测与芯片级维修，先检测后报价。",
        "c3Title": "液晶显示屏安装与工程维保",
        "c3Desc": "企业会议室大屏、商超广告机、监控中心液晶拼接屏挂装施工、信号调试与定期维保。"
      }
    },
    "articles": {
      "heading": "服务项目与工程案例",
      "sub": "常见问题自查指南、施工标准与维保解决方案。",
      "readMore": "查看详情 →",
      "back": "← 返回列表"
    },
    "ctaBox": {
      "title": "Free 3-Minute Communication & Behavioral Style Check",
      "desc": "Discover your natural communication style.",
      "btn": "Take Free Assessment Now →"
    },
    "footer": {
      "about": "关于我们",
      "privacy": "隐私与Cookie政策",
      "contact": "联系我们"
    }
  },
  "fr": {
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
        "c1Title": "Training Needs Analysis (TNA)",
        "c1Desc": "Structured templates to align employee skill gaps with measurable business KPIs.",
        "c2Title": "Leadership & Team Dynamics",
        "c2Desc": "Behavioral style frameworks to resolve workplace conflict and strengthen cross-team trust.",
        "c3Title": "ROI & Kirkpatrick Evaluation",
        "c3Desc": "Ready-to-use survey sheets and 90-day post-training behavior transfer checklists."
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
      "heading": "Practical Guides & Case Studies",
      "sub": "Field-tested templates and guides.",
      "readMore": "Read Full Guide →",
      "back": "← Back"
    },
    "ctaBox": {
      "title": "Free 3-Minute Communication & Behavioral Style Check",
      "desc": "Discover your natural communication style.",
      "btn": "Take Free Assessment Now →"
    },
    "footer": {
      "about": "About Us",
      "privacy": "Privacy & Cookie Policy",
      "contact": "Contact"
    }
  },
  "es": {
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
        "c1Title": "Training Needs Analysis (TNA)",
        "c1Desc": "Structured templates to align employee skill gaps with measurable business KPIs.",
        "c2Title": "Leadership & Team Dynamics",
        "c2Desc": "Behavioral style frameworks to resolve workplace conflict and strengthen cross-team trust.",
        "c3Title": "ROI & Kirkpatrick Evaluation",
        "c3Desc": "Ready-to-use survey sheets and 90-day post-training behavior transfer checklists."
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
      "heading": "Practical Guides & Case Studies",
      "sub": "Field-tested templates and guides.",
      "readMore": "Read Full Guide →",
      "back": "← Back"
    },
    "ctaBox": {
      "title": "Free 3-Minute Communication & Behavioral Style Check",
      "desc": "Discover your natural communication style.",
      "btn": "Take Free Assessment Now →"
    },
    "footer": {
      "about": "About Us",
      "privacy": "Privacy & Cookie Policy",
      "contact": "Contact"
    }
  }
};
