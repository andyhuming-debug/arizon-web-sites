import type { LangCode } from '../i18n/ui';

export interface ToolkitArticle {
  slug: string;
  category: Record<LangCode, string>;
  title: Record<LangCode, string>;
  summary: Record<LangCode, string>;
  sections: {
    heading: Record<LangCode, string>;
    body: Record<LangCode, string[]>;
    checklist?: Record<LangCode, string[]>;
  }[];
}

export const SITE_TOOLKITS: Record<string, ToolkitArticle[]> = {
  salesmap: [
    {
      slug: 'account-power-mapping',
      category: {
        en: 'TOOLKIT · POWER MAPPING',
        zh: '实战工具 · 权力地图',
        fr: 'OUTIL · CARTOGRAPHIE',
        es: 'HERRAMIENTA · MAPA DE PODER',
      },
      title: {
        en: 'Enterprise Account & Power Mapping Template (EB, Champion & Blockers)',
        zh: '大客户权力地图（Power Map）与决策链评估实操模板',
        fr: 'Modèle de Cartographie des Décideurs (Acheteur Économique, Champion et Bloqueurs)',
        es: 'Plantilla de Mapa de Poder y Comité de Compras B2B',
      },
      summary: {
        en: 'Visual framework to map decision authority, influence attitude, and coaching readiness across complex B2B buying committees.',
        zh: '告别“单线联系”丢单风险，用四维角色矩阵精准定位关键决策人（EB）、内部教练（Champion）与技术把关人。',
        fr: 'Identifiez les décideurs clés, les champions internes et les bloqueurs potentiels dans vos comptes complexes.',
        es: 'Identifica compradores económicos, aliados internos y bloqueadores ocultos en ventas complejas.',
      },
      sections: [
        {
          heading: {
            en: '1. Four Core Roles in Every Complex B2B Deal',
            zh: '一、复杂 B2B 采购决策链中的四类核心角色',
            fr: '1. Les Quatre Rôles Clés d’un Comité d’Achat B2B',
            es: '1. Los Cuatro Roles Clave en Toda Venta B2B Compleja',
          },
          body: {
            en: [
              'Economic Buyer (EB): Holds final budget sign-off authority and cares about strategic ROI, payback period, and organizational risk.',
              'Internal Champion: Actively sells on your behalf when you are not in the room because your solution solves their personal KPI pain.',
              'Technical / Procurement Gatekeeper: Evaluates compliance, security, SLAs, and Total Cost of Ownership (TCO); can say "No" even if they cannot say "Yes".',
            ],
            zh: [
              '关键决策人（Economic Buyer, EB）：拥有最终预算审批与拍板权，核心关注投资回报率（ROI）、战略价值与可控风险。',
              '内部教练（Champion）：因为你的方案能解决其个人业务痛点，愿意在你不在场时主动帮你向高层游说与传递内部情报。',
              '技术/采购把关人（Gatekeeper）：负责参数合规、安全审计与商务比价；他们往往没有最终拍板权，但拥有“一票否决权”。',
            ],
            fr: [
              'Acheteur Économique (EB) : Détient l’autorité finale sur le budget et évalue le retour sur investissement (ROI).',
              'Champion Interne : Défend activement votre solution en interne car elle résout ses propres enjeux opérationnels.',
              'Évaluateur Technique / Achats : Vérifie la conformité, les SLA et le coût total de possession (TCO).',
            ],
            es: [
              'Comprador Económico (EB): Tiene la autoridad final de presupuesto y evalúa el ROI estratégico.',
              'Campeón Interno: Vende tu solución internamente cuando no estás presente porque resuelve su dolor directo.',
              'Evaluador Técnico / Compras: Valida especificaciones, cumplimiento y costo total de propiedad (TCO).',
            ],
          },
          checklist: {
            en: [
              'Have I met the Economic Buyer directly rather than relying solely on middle-management relays?',
              'Has my Champion demonstrated concrete action (e.g., sharing internal evaluation criteria or booking executive access)?',
              'Have I mapped each stakeholder’s DISC behavioral style to tailor my next touchpoint?',
            ],
            zh: [
              '我是否已经直接见到了关键决策人（EB），而不是仅靠中层传话？',
              '我的内部教练（Champion）是否付出过实际行动（如透露内部评分标准、帮忙引荐高层）？',
              '我是否已标出每位关键人的 D / I / S / C 行为风格并准备了差异化沟通策略？',
            ],
            fr: [
              'Ai-je rencontré directement l’Acheteur Économique sans dépendre uniquement d’intermédiaires ?',
              'Mon Champion a-t-il posé une action concrète en ma faveur ?',
              'Ai-je identifié le style DISC de chaque interlocuteur clé ?',
            ],
            es: [
              '¿Me he reunido directamente con el Comprador Económico sin depender solo de intermediarios?',
              '¿Mi Campeón interno ha tomado acciones concretas para impulsar el acuerdo?',
              '¿He mapeado el estilo DISC de cada decisor clave?',
            ],
          },
        },
      ],
    },
    {
      slug: 'buyer-disc-playbook',
      category: {
        en: 'PLAYBOOK · BUYER PSYCHOLOGY',
        zh: '成单攻略 · 买家心理',
        fr: 'GUIDE · PSYCHOLOGIE ACHETEUR',
        es: 'GUÍA · PSICOLOGÍA DEL COMPRADOR',
      },
      title: {
        en: 'Decoding D, I, S, and C Buyer Styles: Executive Pitch & Objection Matrix',
        zh: 'D / I / S / C 四类买家采购心理与高层破冰话术手册',
        fr: 'Décoder les Acheteurs D, I, S et C : Pitch et Traitement des Objections',
        es: 'Decodificando Compradores D, I, S y C: Pitch y Manejo de Objeciones',
      },
      summary: {
        en: 'Practical field guide to recognize buyer behavioral cues in the first 3 minutes and adapt your value proposition.',
        zh: '在拜访前 3 分钟通过语言节奏与关注点快速识别客户行为风格，用对方最容易接受的方式推进成交。',
        fr: 'Repérez les signaux comportementaux dès les 3 premières minutes et adaptez votre discours commercial.',
        es: 'Identifica señales conductuales en los primeros 3 minutos y adapta tu propuesta de valor.',
      },
      sections: [
        {
          heading: {
            en: '1. Rapid Recognition & Pitch Adjustment Rules',
            zh: '一、四类买家的快速识别信号与提案调整法则',
            fr: '1. Signaux d’Identification et Ajustement du Discours',
            es: '1. Señales Rápidas y Ajuste de Propuesta',
          },
          body: {
            en: [
              'D-Style Buyers (Dominance): Fast-paced, bottom-line focused. Skip lengthy company history; lead with ROI, timeline, and 2 decisive options.',
              'I-Style Buyers (Influence): Expressive, vision-driven. Build warm rapport first, highlight innovative differentiation, and share peer success stories.',
              'S-Style Buyers (Steadiness): Measured, risk-averse, team-oriented. Emphasize smooth implementation, dedicated support SLAs, and low disruption.',
              'C-Style Buyers (Conscientiousness): Analytical, skeptical, detail-driven. Provide hard benchmarks, technical documentation, and space to verify facts.',
            ],
            zh: [
              'D 型买家（掌控结果型）：语速快、直奔主题、反感冗长寒暄。前 3 分钟直接亮出核心 ROI 数据、落地周期与 2 个清晰选项。',
              'I 型买家（热情影响型）：重感觉、爱聊趋势与创新亮点。先建立轻松友好的个人连接，用标杆客户故事点燃其兴奋感。',
              'S 型买家（诚意沉稳型）：重稳定、怕实施风险、关心团队接受度。放慢节奏真诚倾听，重点展示平滑过渡方案与售后保障。',
              'C 型买家（质量严谨型）：重逻辑、抠细节、对夸大宣传本能怀疑。提供详实测试报告、对比参数矩阵，留足其独立分析时间。',
            ],
            fr: [
              'Acheteurs D : Allez droit au but avec le ROI et deux options claires.',
              'Acheteurs I : Créez un lien chaleureux et partagez des réussites inspirantes.',
              'Acheteurs S : Rassurez sur la stabilité, l’accompagnement et la continuité.',
              'Acheteurs C : Appuyez chaque argument par des données vérifiables et des preuves.',
            ],
            es: [
              'Compradores D: Ve directo al grano con ROI medible y dos opciones claras.',
              'Compradores I: Construye rapport cálido y comparte historias de éxito.',
              'Compradores S: Enfócate en estabilidad, soporte postventa y bajo riesgo.',
              'Compradores C: Respalda cada afirmación con datos, métricas y pruebas técnicas.',
            ],
          },
        },
      ],
    },
    {
      slug: 'meddic-discovery-scripts',
      category: {
        en: 'SCRIPTS · DISCOVERY',
        zh: '话术清单 · 需求挖掘',
        fr: 'SCRIPTS · DÉCOUVERTE',
        es: 'GUIONES · DESCUBRIMIENTO',
      },
      title: {
        en: 'Field-Tested MEDDIC Discovery Questions for Enterprise Sales Calls',
        zh: 'MEDDIC 复杂大单需求挖掘提问清单（实战高价值话术）',
        fr: 'Questions de Découverte MEDDIC Éprouvées pour Ventes Complexes',
        es: 'Preguntas de Descubrimiento MEDDIC Probadas en Ventas B2B',
      },
      summary: {
        en: 'Structured discovery questions covering Metrics, Economic Buyer, Decision Criteria, Decision Process, Identify Pain, and Champion.',
        zh: '覆盖量化指标、决策人、评估标准、审批流程、核心痛点与内部教练六大维度的实战提问模板。',
        fr: 'Questions structurées couvrant les métriques, le décideur, les critères, le processus, la douleur et le champion.',
        es: 'Preguntas estructuradas sobre métricas, decisor económico, criterios, proceso, dolor y campeón.',
      },
      sections: [
        {
          heading: {
            en: '1. High-Impact Discovery Questions by Dimension',
            zh: '一、六大核心维度的实战提问清单',
            fr: '1. Questions Clés par Dimension MEDDIC',
            es: '1. Preguntas Clave por Dimensión MEDDIC',
          },
          body: {
            en: [
              'Metrics (M): "If this project succeeds over the next 6 months, which 2 KPIs on your executive dashboard will move most?"',
              'Decision Criteria & Process (DC/DP): "Beyond technical fit, what legal, security, and procurement sign-offs are required before PO issuance?"',
              'Identify Pain (I): "What happens to your department’s Q4 targets if this bottleneck remains unresolved for another two quarters?"',
            ],
            zh: [
              '量化指标（Metrics）：如果这个项目在未来 6 个月顺利落地，您向董事会汇报时最看重哪 2 个核心 KPI 指标的改善？',
              '决策标准与流程（Decision Criteria & Process）：除了技术参数匹配外，从立项到最终合同盖章，还需要经过法务、信息安全与采购的哪些审批节点？',
              '痛点紧迫度（Identify Pain）：如果当前这个业务瓶颈再拖延两个季度不解决，对您部门今年的核心业绩目标会造成什么直接损失？',
            ],
            fr: [
              'Métriques : Quels sont les 2 KPI prioritaires que ce projet doit améliorer d’ici 6 mois ?',
              'Processus de Décision : Quelles validations juridiques, sécurité et achats sont requises avant signature ?',
              'Douleur Métier : Quel est le coût de l’inaction si ce problème persiste encore deux trimestres ?',
            ],
            es: [
              'Métricas: ¿Qué 2 KPI ejecutivos deben mejorar en los próximos 6 meses con este proyecto?',
              'Proceso de Decisión: ¿Qué aprobaciones legales, de seguridad y compras se requieren antes de firmar?',
              'Dolor del Negocio: ¿Cuál es el costo de no resolver este cuello de botella este trimestre?',
            ],
          },
        },
      ],
    },
  ],
  tm: [
    {
      slug: 'tna-interview-guide',
      category: {
        en: 'TOOLKIT · TNA DIAGNOSTICS',
        zh: '实战工具 · 需求诊断',
        fr: 'OUTIL · DIAGNOSTIC TNA',
        es: 'HERRAMIENTA · DIAGNÓSTICO DNC',
      },
      title: {
        en: '3-Step Training Needs Analysis (TNA) Interview Guide for Business Leaders',
        zh: '年度培训需求诊断（TNA）业务对齐访谈指南与表单',
        fr: 'Guide d’Entretien d’Analyse des Besoins en Formation (TNA) en 3 Étapes',
        es: 'Guía de Entrevista de Diagnóstico de Necesidades (DNC) en 3 Pasos',
      },
      summary: {
        en: 'Move beyond generic course wishlists with structured diagnostic questions for department heads.',
        zh: '告别“拍脑袋定课”，直接用于业务部门总监 1 对 1 访谈的结构化业务痛点拆解清单。',
        fr: 'Alignez vos plans de formation sur les vrais enjeux opérationnels des directeurs métier.',
        es: 'Alinea tu plan anual de capacitación con los verdaderos KPI del negocio.',
      },
      sections: [
        {
          heading: {
            en: '1. Diagnostic Interview Framework with Department Heads',
            zh: '一、与业务部门负责人的三步诊断提问法',
            fr: '1. Trame d’Entretien avec les Directeurs Opérationnels',
            es: '1. Estructura de Entrevista con Líderes de Área',
          },
          body: {
            en: [
              'Step 1 — Business Gap: "Which strategic goal in your department is currently lagging behind plan, and what is the root operational cause?"',
              'Step 2 — Critical Behavior: "What specific observable actions do your top 20% performers take differently from average performers?"',
              'Step 3 — Non-Training Blockers: "If we train the team on these skills, what workflow, incentive, or tool barriers must leadership remove so they apply it?"',
            ],
            zh: [
              '第一步（锁定业务差距）：贵部门今年最核心的业务指标中，哪一项目前距离目标差距最大？背后的业务根因是什么？',
              '第二步（萃取关键行为）：在解决这一业务难题时，团队里排名前 20% 的绩优员工做对了哪 3 个具体动作，而普通员工没有做到？',
              '第三步（扫除环境障碍）：如果我们通过培训教会了员工这些方法，回到岗位后，公司流程、考核机制或工具上还需要同步调整什么？',
            ],
            fr: [
              'Étape 1 — Écart Business : Quel objectif stratégique est en retard et quelle en est la cause racine ?',
              'Étape 2 — Comportements Clés : Quels gestes concrets distinguent vos meilleurs éléments ?',
              'Étape 3 — Leviers Terrain : Quels freins organisationnels devons-nous lever après la formation ?',
            ],
            es: [
              'Paso 1 — Brecha de Negocio: ¿Qué meta estratégica está rezagada y cuál es su causa raíz?',
              'Paso 2 — Conductas Clave: ¿Qué hacen diferente tus mejores colaboradores frente al promedio?',
              'Paso 3 — Barreras del Entorno: ¿Qué procesos o herramientas deben ajustarse para aplicar lo aprendido?',
            ],
          },
        },
      ],
    },
    {
      slug: 'cross-team-disc-workshop',
      category: {
        en: 'WORKSHOP · COLLABORATION',
        zh: '工作坊指南 · 跨部门协作',
        fr: 'ATELIER · COLLABORATION',
        es: 'TALLER · COLABORACIÓN',
      },
      title: {
        en: 'Half-Day Cross-Department Communication & DISC Alignment Workshop Guide',
        zh: '跨部门协作与 D / I / S / C 团队沟通工作坊引导手册',
        fr: 'Guide d’Atelier Demi-Journée : Communication Inter-Équipes et DISC',
        es: 'Guía de Taller de Medio Día: Comunicación entre Áreas y DISC',
      },
      summary: {
        en: 'Ready-to-run facilitator agenda and group exercises to break down silos between Sales, R&D, and Delivery teams.',
        zh: '适用于销售、研发、交付等跨部门冲突化解的半天工作坊完整议程、分组练习与共识公约模板。',
        fr: 'Agenda complet et exercices pratiques pour fluidifier la collaboration entre services.',
        es: 'Agenda completa y ejercicios prácticos para eliminar silos entre departamentos.',
      },
      sections: [
        {
          heading: {
            en: '1. Workshop Agenda & Team Charter Exercise',
            zh: '一、工作坊核心议程与“跨部门协作公约”共创',
            fr: '1. Déroulé de l’Atelier et Charte de Collaboration',
            es: '1. Agenda del Taller y Carta de Colaboración',
          },
          body: {
            en: [
              'Module 1 (45 min): Debriefing individual D, I, S, and C communication styles and recognizing natural pace vs. skepticism.',
              'Module 2 (60 min): Cross-functional friction mapping — "What does our team need from you to succeed, and what slows us down?"',
              'Module 3 (45 min): Co-creating the 3-Point Team Collaboration Charter with clear escalation SLAs.',
            ],
            zh: [
              '模块一（45 分钟）：团队 D / I / S / C 风格分布图解读，理解“快节奏 vs 稳节奏”、“重事 vs 重人”的天然差异。',
              '模块二（60 分钟）：跨部门痛点对对碰——各小组分别写出“我们最希望协作部门保持的做法”与“最容易卡壳的沟通盲区”。',
              '模块三（45 分钟）：共创《跨部门协作三项公约》，明确项目对齐频率、信息同步标准与升级决策机制。',
            ],
            fr: [
              'Module 1 (45 min) : Lecture de la cartographie D, I, S et C de l’équipe.',
              'Module 2 (60 min) : Diagnostic croisé des frictions inter-services.',
              'Module 3 (45 min) : Co-construction de la charte de collaboration en 3 engagements.',
            ],
            es: [
              'Módulo 1 (45 min): Lectura del mapa grupal D, I, S y C.',
              'Módulo 2 (60 min): Diagnóstico cruzado de fricciones entre áreas.',
              'Módulo 3 (45 min): Co-creación del acuerdo de colaboración en 3 compromisos.',
            ],
          },
        },
      ],
    },
    {
      slug: 'kirkpatrick-90day-transfer',
      category: {
        en: 'EVALUATION · ROI',
        zh: '效果评估 · 训战转化',
        fr: 'ÉVALUATION · ROI',
        es: 'EVALUACIÓN · ROI',
      },
      title: {
        en: 'Kirkpatrick Level 1–4 Evaluation & 90-Day Behavior Transfer Checklist',
        zh: '柯氏四级评估与训后 90 天行为转化追踪表',
        fr: 'Grille d’Évaluation Kirkpatrick Niveaux 1 à 4 et Suivi à 90 Jours',
        es: 'Matriz de Evaluación Kirkpatrick Niveles 1–4 y Seguimiento a 90 Días',
      },
      summary: {
        en: 'Practical metrics and line-manager coaching checkpoints at Day 30, Day 60, and Day 90 post-training.',
        zh: '将培训效果从“满意度打分”升级为“业务指标改善”，含训后 30/60/90 天直线经理追踪动作清单。',
        fr: 'Mesurez le transfert réel des compétences à 30, 60 et 90 jours après la formation.',
        es: 'Mide la transferencia real de conductas a los 30, 60 y 90 días post-capacitación.',
      },
      sections: [
        {
          heading: {
            en: '1. 30-60-90 Day Post-Training Follow-Up Cadence',
            zh: '一、训后 30 / 60 / 90 天行为落地追踪节奏',
            fr: '1. Cadence de Suivi à 30, 60 et 90 Jours',
            es: '1. Cadencia de Seguimiento a 30, 60 y 90 Días',
          },
          body: {
            en: [
              'Day 30 (Application Check): Learner submits 1 real workplace case applying the framework; line manager reviews in 1-on-1.',
              'Day 60 (Peer Clinic): 60-minute group coaching clinic to troubleshoot real execution obstacles.',
              'Day 90 (Business Impact): Compare pre- and post-training KPIs (e.g., deal cycle time, cross-team SLA adherence, retention).',
            ],
            zh: [
              '第 30 天（实战应用检核）：每位学员提交 1 份真实工作场景应用案例，直线经理在 1 对 1 面谈中进行点评反馈。',
              '第 60 天（难题复盘诊所）：组织 60 分钟线上/线下小组复盘会，针对落地过程中的共性卡点进行实战演练。',
              '第 90 天（业务结果验收）：对比训前与训后核心业务指标变化（如成单周期缩短比例、跨部门交付准时率等）。',
            ],
            fr: [
              'Jour 30 : Présentation d’un cas réel d’application au manager direct.',
              'Jour 60 : Atelier collectif de résolution des blocages terrain.',
              'Jour 90 : Bilan chiffré des KPI opérationnels avant/après formation.',
            ],
            es: [
              'Día 30: Entrega de 1 caso real aplicado revisado con el jefe directo.',
              'Día 60: Clínica grupal de resolución de obstáculos en campo.',
              'Día 90: Comparativa de KPI de negocio antes y después del programa.',
            ],
          },
        },
      ],
    },
  ],
  chinahrd: [
    {
      slug: 'talent-review-9box',
      category: {
        en: 'TALENT · 9-BOX GRID',
        zh: '人才盘点 · 九宫格',
        fr: 'TALENTS · MATRICE 9 CASES',
        es: 'TALENTO · MATRIZ 9 CAJAS',
      },
      title: {
        en: 'Leadership Pipeline & 9-Box Talent Review Calibration Guide',
        zh: '高绩效干部梯队建设与九宫格人才盘点实操指南',
        fr: 'Guide de Calibration des Talents et Matrice 9 Cases',
        es: 'Guía de Calibración de Talento y Matriz de 9 Cajas',
      },
      summary: {
        en: 'Standardized calibration criteria for assessing performance results alongside learning agility and leadership potential.',
        zh: '统一高管团队对“业绩表现”与“领导力潜能”的评估标尺，附九宫格各类人才的差异化发展与保留策略。',
        fr: 'Alignez votre comité de direction sur les critères de performance et de potentiel.',
        es: 'Unifica criterios de desempeño y potencial en tus comités de revisión de talento.',
      },
      sections: [
        {
          heading: {
            en: '1. Calibration Rules & Differentiated Action Plans',
            zh: '一、人才盘点校准会规则与差异化培养动作',
            fr: '1. Règles de Calibration et Plans d’Action Différenciés',
            es: '1. Reglas de Calibración y Planes de Acción',
          },
          body: {
            en: [
              'High Potential + High Performance (Stars): Assign cross-functional stretch assignments, executive sponsorship, and succession readiness plans.',
              'High Performance + Moderate Potential (Core Backbone): Recognize expertise, expand coaching responsibilities, and protect retention.',
              'High Potential + Developing Performance (Rising Talent): Pair with structured behavioral feedback (DISC) and clear 6-month milestone coaching.',
            ],
            zh: [
              '高潜能 + 高绩效（明星人才）：授予跨部门攻坚项目负责人角色，配置高管导师与继任者培养计划。',
              '中潜能 + 高绩效（核心骨干）：给予专业职级认可与核心业务激励，发挥其传帮带与稳定器作用。',
              '高潜能 + 待提升绩效（潜力新星）：通过行为风格诊断（DISC）找出管理短板，制定 6 个月针对性辅导计划。',
            ],
            fr: [
              'Haut Potentiel + Haute Performance : Missions transverses stratégiques et mentorat dirigeant.',
              'Performance Solide + Potentiel Modéré : Reconnaissance d’expertise et fidélisation.',
              'Haut Potentiel + Performance en Développement : Coaching ciblé à 6 mois.',
            ],
            es: [
              'Alto Potencial + Alto Desempeño: Proyectos estratégicos transversales y mentoría ejecutiva.',
              'Desempeño Sólido + Potencial Moderado: Reconocimiento técnico y retención clave.',
              'Alto Potencial + Desempeño en Desarrollo: Coaching estructurado a 6 meses.',
            ],
          },
        },
      ],
    },
    {
      slug: 'executive-team-alignment',
      category: {
        en: 'OD · EXECUTIVE ALIGNMENT',
        zh: '组织发展 · 高管对齐',
        fr: 'DO · ALIGNEMENT DIRIGEANTS',
        es: 'DO · ALINEACIÓN EJECUTIVA',
      },
      title: {
        en: 'Executive Team Alignment & Organizational Friction Diagnostic Framework',
        zh: '高管团队战略对齐与组织内耗诊断工具包',
        fr: 'Cadre de Diagnostic d’Alignement du Comité de Direction',
        es: 'Marco de Diagnóstico de Alineación del Equipo Directivo',
      },
      summary: {
        en: 'Diagnose hidden trust gaps, constructive conflict avoidance, and accountability silos across senior leadership teams.',
        zh: '从信任基础、良性冲突、全情投入、彼此担责与结果导向五大维度，诊断高管团队执行力卡点。',
        fr: 'Diagnostiquez les freins de confiance, de débat constructif et de responsabilisation au sein du CODIR.',
        es: 'Diagnostica brechas de confianza, conflicto constructivo y rendición de cuentas en la alta dirección.',
      },
      sections: [
        {
          heading: {
            en: '1. Five Organizational Health Checkpoints',
            zh: '一、高管团队健康度五大诊断维度',
            fr: '1. Cinq Dimensions Clés de Santé Organisationnelle',
            es: '1. Cinco Dimensiones Clave de Salud Organizacional',
          },
          body: {
            en: [
              'Vulnerability-Based Trust: Do leaders openly admit mistakes and ask for cross-departmental help without fear of politics?',
              'Productive Debate: Are tough strategic disagreements surfaced and resolved in the room rather than in hallway side-conversations?',
              'Peer-to-Peer Accountability: Do department heads hold each other accountable for missed commitments instead of waiting for the CEO to intervene?',
            ],
            zh: [
              '基于坦诚的信任：高管成员在会议上是否敢于公开承认自身短板与失误，并主动向兄弟部门求助？',
              '建设性冲突：面对战略分歧，团队是在会议桌上充分辩论达成共识，还是会后各自按自己理解执行？',
              '同级彼此担责：当某部门协作承诺未兑现时，同级高管是否敢于直接提醒，而不是事事等 CEO 出面协调？',
            ],
            fr: [
              'Confiance Authentique : Les dirigeants partagent-ils ouvertement leurs défis sans jeu politique ?',
              'Débat Constructif : Les désaccords stratégiques sont-ils tranchés en séance ?',
              'Responsabilisation Mutuelle : Les pairs s’interpellent-ils directement sur leurs engagements ?',
            ],
            es: [
              'Confianza Auténtica: ¿Los líderes reconocen errores abiertamente sin temor político?',
              'Debate Constructivo: ¿Se resuelven los desacuerdos en la sala y no en pasillos?',
              'Responsabilidad entre Pares: ¿Se exigen compromisos mutuamente sin esperar al CEO?',
            ],
          },
        },
      ],
    },
    {
      slug: 'action-learning-blueprint',
      category: {
        en: 'LEARNING · ACTION BLUEPRINT',
        zh: '行动学习 · 训战闭环',
        fr: 'APPRENTISSAGE · ACTION',
        es: 'APRENDIZAJE · ACCIÓN',
      },
      title: {
        en: '90-Day Action Learning Project Charter & Executive Defense Template',
        zh: '行动学习（Action Learning）训战结合 90 天闭环模板',
        fr: 'Charte de Projet Action Learning à 90 Jours et Soutenance Exécutive',
        es: 'Carta de Proyecto de Aprendizaje en Acción a 90 Días',
      },
      summary: {
        en: 'Structure leadership development around real P&L business challenges with sponsor governance and ROI review.',
        zh: '将中高层领导力项目与真实业务增长/降本课题绑定，附课题立项书、辅导节奏与高管答辩评审表。',
        fr: 'Ancrez le développement du leadership sur des projets business réels avec sponsors dirigeants.',
        es: 'Vincula el desarrollo de líderes con retos reales de negocio y patrocinio ejecutivo.',
      },
      sections: [
        {
          heading: {
            en: '1. Action Learning Project Governance Structure',
            zh: '一、行动学习课题立项与答辩评审标准',
            fr: '1. Gouvernance des Projets Action Learning',
            es: '1. Gobernanza de Proyectos de Aprendizaje en Acción',
          },
          body: {
            en: [
              'Sponsor Mandate: Every team of 5–6 leaders tackles a real cross-functional P&L challenge sponsored by a VP/BU Head.',
              'Bi-Weekly Sprint Reviews: Combine behavioral coaching (DISC) with data-driven root-cause iteration.',
              'Executive Defense: Evaluate projects on financial ROI, cross-department scalability, and leadership behavior shift.',
            ],
            zh: [
              '高管赞助人机制：每 5–6 名跨部门学员组成课题组，承接一位业务 VP 发布的真实增长或降本课题。',
              '双周敏捷复盘：将行为风格协作工具（DISC）融入双周推进会，边解决业务卡点边打磨团队协作模式。',
              '高管答辩验收：从财务投入产出比（ROI）、跨部门可复制性及管理者行为改变三个维度进行最终评审。',
            ],
            fr: [
              'Parrainage Exécutif : Chaque groupe traite un enjeu business réel sponsorisé par un dirigeant.',
              'Revues Bi-Mensuelles : Itération opérationnelle combinée au coaching comportemental.',
              'Soutenance Finale : Évaluation sur le ROI financier et la scalabilité.',
            ],
            es: [
              'Patrocinio Ejecutivo: Cada equipo resuelve un reto real patrocinado por un VP.',
              'Revisiones Quincenales: Iteración de negocio combinada con coaching conductual.',
              'Defensa Ejecutiva: Evaluación por impacto financiero y escalabilidad.',
            ],
          },
        },
      ],
    },
  ],
};
