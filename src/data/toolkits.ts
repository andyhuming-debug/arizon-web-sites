import type { LangCode } from '../i18n/ui';

export interface ToolkitSection {
  heading: Record<LangCode, string>;
  paragraphs: Record<LangCode, string[]>;
  table?: {
    headers: Record<LangCode, string[]>;
    rows: Record<LangCode, string[][]>;
  };
  checklist?: Record<LangCode, string[]>;
}

export interface ToolkitArticle {
  slug: string;
  category: Record<LangCode, string>;
  readTime: Record<LangCode, string>;
  title: Record<LangCode, string>;
  summary: Record<LangCode, string>;
  sections: ToolkitSection[];
}

export const SITE_TOOLKITS: Record<string, ToolkitArticle[]> = {
  salesmap: [
    {
      slug: 'account-power-mapping',
      category: {
        en: 'ENTERPRISE SALES · POWER MAPPING',
        zh: '大客户攻单 · 权力地图',
        fr: 'VENTE GRANDS COMPTES · CARTOGRAPHIE',
        es: 'VENTAS B2B · MAPA DE PODER',
      },
      readTime: { en: '12 min field guide', zh: '12 分钟深度实操', fr: 'Guide 12 min', es: 'Guía 12 min' },
      title: {
        en: 'Enterprise Account & Power Mapping Playbook: Navigating Complex B2B Buying Committees',
        zh: '大客户权力地图（Power Map）与多角色决策链攻单实战手册',
        fr: 'Guide de Cartographie des Décideurs : Maîtriser les Comités d’Achat B2B',
        es: 'Manual de Mapa de Poder: Cómo Dominar Comités de Compra B2B Complejos',
      },
      summary: {
        en: 'A complete diagnostic framework to map Economic Buyers, Internal Champions, Technical Gatekeepers, and Hidden Blockers—including behavioral adaptation rules and deal-risk scoring.',
        zh: '彻底告别“单线联系”导致的莫名丢单。包含决策链四维角色评估矩阵、内部教练（Champion）测试标准、跨层级触达话术及高风险预警清单。',
        fr: 'Cadre complet pour cartographier acheteurs économiques, champions internes et bloqueurs avec matrice de risque.',
        es: 'Marco completo para mapear compradores económicos, aliados internos y bloqueadores con matriz de riesgo.',
      },
      sections: [
        {
          heading: {
            en: '1. Why Single-Threaded B2B Deals Fail (And How Power Mapping Fixes It)',
            zh: '一、为什么 70% 的大客户丢单源于“单线联系”？',
            fr: '1. Pourquoi les Ventes Mono-Interlocuteur Échouent',
            es: '1. Por Qué Fracasan las Ventas con un Solo Contacto',
          },
          paragraphs: {
            en: [
              'In modern B2B enterprise deals, an average of 6 to 10 stakeholders influence the final purchase decision across Business, IT/Technical, Finance, Legal, and Procurement. When a sales rep relies solely on one mid-level contact, they lose visibility into hidden political vetoes and budget reallocations.',
              'Power Mapping transforms intuition into a visual battleboard by plotting every stakeholder along three axes: Formal Decision Authority, Attitude Toward Change (Champion vs. Blocker), and DISC Behavioral Style.',
            ],
            zh: [
              '在当代复杂 B2B 采购中，平均有 6 至 10 名来自业务、技术、财务、法务与采购部门的关键人参与决策。当销售顾问仅依赖一位中层接口人传话时，往往直到竞标落败才发现真正的预算拍板人（EB）从未认可过方案价值，或某个平级部门投了反对票。',
              '大客户权力地图（Power Map）的核心价值，是将模糊的“感觉关系不错”转化为可量化的作战沙盘：从【组织权力等级】、【对本方案的态度立场】以及【个人 DISC 行为风格】三个维度锁定每一位关键人物的突破策略。',
            ],
            fr: [
              'Dans les ventes B2B complexes, 6 à 10 décideurs influencent la décision finale. Dépendre d’un seul contact expose l’affaire à des vetos invisibles.',
              'La cartographie du pouvoir croise l’autorité formelle, l’attitude envers le changement et le style comportemental DISC de chaque acteur.',
            ],
            es: [
              'En ventas B2B complejas, entre 6 y 10 personas influyen en la compra. Depender de un solo contacto expone el trato a vetos ocultos.',
              'El Mapa de Poder cruza autoridad formal, postura ante el cambio y estilo conductual DISC de cada decisor.',
            ],
          },
        },
        {
          heading: {
            en: '2. Four-Role Buying Committee Evaluation Matrix',
            zh: '二、B2B 采购决策链四类核心角色评估矩阵',
            fr: '2. Matrice d’Évaluation des Quatre Rôles du Comité d’Achat',
            es: '2. Matriz de Evaluación de los Cuatro Roles del Comité',
          },
          paragraphs: {
            en: [
              'Use the matrix below during weekly pipeline reviews to audit whether your deal has real executive sponsorship or merely polite technical interest:',
            ],
            zh: [
              '在每周重点项目复盘（Pipeline Review）中，对照下表逐一核验你在目标客户内部的渗透深度：',
            ],
            fr: ['Utilisez cette matrice lors de vos revues de pipeline hebdomadaires :'],
            es: ['Usa esta matriz en tus revisiones semanales de oportunidades:'],
          },
          table: {
            headers: {
              en: ['Stakeholder Role', 'Primary Evaluation Lens', 'Win-Over Strategy', 'Red Flag Warning'],
              zh: ['决策链角色', '核心关注视角', '高胜率攻单策略', '丢单高危预警信号'],
              fr: ['Rôle', 'Critère Principal', 'Stratégie Gagnante', 'Signal d’Alerte'],
              es: ['Rol', 'Enfoque Principal', 'Estrategia Ganadora', 'Señal de Alerta'],
            },
            rows: {
              en: [
                ['Economic Buyer (EB)', 'Strategic ROI, P&L impact, payback period', 'Lead with executive business case; quantify cost of inaction', 'Never met directly; contact refuses to introduce'],
                ['Internal Champion', 'Solving personal KPI bottleneck & career visibility', 'Co-author internal pitch deck; test willingness to act', 'Gives verbal praise only; takes zero internal action'],
                ['Technical Gatekeeper', 'Architecture fit, security, integration effort', 'Provide sandbox proof, specs & peer engineering access', 'Requests endless custom RFPs without budget clarity'],
                ['Procurement / Legal', 'Risk mitigation, TCO, contract terms & SLAs', 'Anchor value early; prepare pre-approved concession tiers', 'Engaged only in the final week to squeeze price'],
              ],
              zh: [
                ['关键决策人 (EB)', '战略投资回报率 (ROI)、业绩增长与可控风险', '用一页纸高管商业论证（Business Case）直击财务收益', '全程未见过面，中层接口人以各种理由阻拦引荐'],
                ['内部教练 (Champion)', '解决自身部门 KPI 痛点并获得高层认可', '共同打磨向高层汇报的内部立项 PPT，赋予其话语权', '嘴上说“你们方案很好”，但不愿透露内部评分标准'],
                ['技术/业务把关人', '系统兼容性、信息安全、实施工作量与稳定性', '提供技术白皮书、测试沙箱与同行标杆技术交流', '频繁要求免费定制测试，却回避预算与时间表'],
                ['采购与法务部门', '总拥有成本 (TCO)、合规条款与违约赔付保障', '提前锁定价值锚点，准备阶梯式商务让步预案', '招标最后一周才突然介入，只按最低价一刀切'],
              ],
              fr: [
                ['Acheteur Économique (EB)', 'ROI stratégique et impact financier', 'Présenter un business case synthétique orienté résultats', 'Jamais rencontré directement'],
                ['Champion Interne', 'Résolution de ses enjeux KPI personnels', 'Co-construire le dossier de présentation interne', 'Soutien uniquement verbal sans action'],
                ['Évaluateur Technique', 'Sécurité, intégration et fiabilité', 'Fournir preuves techniques et benchmarks', 'Demandes de tests sans budget validé'],
                ['Achats / Juridique', 'Coût total (TCO) et clauses SLA', 'Préparer des paliers de négociation structurés', 'Intervention tardive uniquement sur le prix'],
              ],
              es: [
                ['Comprador Económico (EB)', 'ROI estratégico e impacto en resultados', 'Presentar caso de negocio ejecutivo con retorno claro', 'Nunca reunido cara a cara'],
                ['Campeón Interno', 'Resolver su cuello de botella y ganar visibilidad', 'Co-crear la presentación interna para dirección', 'Solo elogios verbales sin acciones'],
                ['Evaluador Técnico', 'Integración, seguridad y estabilidad', 'Entregar pruebas técnicas y casos de referencia', 'Pide pruebas infinitas sin presupuesto'],
                ['Compras / Legal', 'Costo total (TCO) y términos contractuales', 'Preparar concesiones escalonadas con antelación', 'Aparece al final solo para recortar precio'],
              ],
            },
          },
        },
        {
          heading: {
            en: '3. Field Scripts: Testing a Champion & Requesting EB Access',
            zh: '三、一线实战话术：如何测试真假教练并借力触达高层？',
            fr: '3. Scripts Terrain : Tester un Champion et Accéder au Décideur',
            es: '3. Guiones de Campo: Validar al Campeón y Llegar al Decisor',
          },
          paragraphs: {
            en: [
              'Weak Script: "Could you introduce me to your VP so I can pitch our product?" (Triggers defensiveness and makes your contact feel bypassed.)',
              'High-Converting Script: "Based on our technical review, we can cut your onboarding cycle by 35%. When you present this to VP Chen next Tuesday, what financial questions will she challenge first? Let’s co-build a 3-slide executive summary together, and I’d be glad to join for 10 minutes to back up the ROI numbers."',
            ],
            zh: [
              '❌ 低效话术（容易引发防备）：“王经理，能不能帮我约一下你们分管副总，我想亲自给他汇报一下我们的产品？”（中层会觉得你想绕开他，直接拒绝。）',
              '✅ 高转化话术（赋能并借力）：“王经理，根据咱们刚才的技术测算，这套方案能帮您部门把交付周期缩短 35%。下周二您向陈总做季度汇报时，陈总最可能会追问哪几个财务或风险问题？我帮您把这 3 页高管汇报摘要先整理好，如果您需要，我也可以陪您一起参加 10 分钟，专门帮您回答 ROI 测算细节。”',
            ],
            fr: [
              'Script efficace : « Préparons ensemble 3 diapositives exécutives pour votre réunion avec la direction afin de sécuriser la validation du ROI. »',
            ],
            es: [
              'Guion efectivo: «Preparemos juntos 3 láminas ejecutivas para tu reunión con dirección y respaldemos los números de ROI.»',
            ],
          },
          checklist: {
            en: [
              'Mapped at least 4 distinct stakeholders across Business, Technical, and Executive levels.',
              'Verified Champion status through at least one concrete internal action taken on your behalf.',
              'Prepared tailored DISC messaging for both the Economic Buyer and Technical Gatekeeper.',
            ],
            zh: [
              '已在权力地图上标出业务、技术、财务/采购与高层至少 4 位关键决策链成员。',
              '已通过“共同打磨汇报材料”或“获取内部评审标准”验证了内部教练（Champion）的真实意愿。',
              '已针对关键决策人（EB）与技术把关人的不同 DISC 风格准备了差异化沟通摘要。',
            ],
            fr: [
              'Au moins 4 décideurs clés cartographiés sur le compte.',
              'Engagement concret obtenu de la part du Champion interne.',
              'Messages adaptés selon les styles DISC des décideurs.',
            ],
            es: [
              'Al menos 4 actores clave mapeados en la cuenta.',
              'Acción concreta verificada por parte del Campeón interno.',
              'Mensajes adaptados según el estilo DISC de cada decisor.',
            ],
          },
        },
      ],
    },
    {
      slug: 'buyer-disc-playbook',
      category: {
        en: 'BUYER PSYCHOLOGY · DISC',
        zh: '买家心理 · DISC 攻单',
        fr: 'PSYCHOLOGIE ACHETEUR · DISC',
        es: 'PSICOLOGÍA COMPRADOR · DISC',
      },
      readTime: { en: '10 min field guide', zh: '10 分钟深度实操', fr: 'Guide 10 min', es: 'Guía 10 min' },
      title: {
        en: 'Decoding D, I, S, and C Buyer Styles: Executive Pitch & Objection Matrix',
        zh: 'D / I / S / C 四类买家采购心理与高层破冰实战手册',
        fr: 'Décoder les Acheteurs D, I, S et C : Pitch et Traitement des Objections',
        es: 'Decodificando Compradores D, I, S y C: Pitch y Manejo de Objeciones',
      },
      summary: {
        en: 'Recognize buyer behavioral cues in the first 180 seconds and adapt your pacing, evidence level, and closing ask to match how they naturally buy.',
        zh: '从开场 3 分钟的语速、眼神、提问习惯精准识别客户购买风格，附针对 D / I / S / C 四类买家的提案结构调整与价格异议反击话术。',
        fr: 'Identifiez les signaux d’achat dès les 3 premières minutes et adaptez votre proposition.',
        es: 'Identifica señales de compra en los primeros 3 minutos y adapta tu cierre.',
      },
      sections: [
        {
          heading: {
            en: '1. The Platinum Rule of Consultative Selling',
            zh: '一、顾问式销售的“白金法则”：按客户喜欢的方式卖',
            fr: '1. La Règle de Platine de la Vente Consultative',
            es: '1. La Regla de Platino de la Venta Consultiva',
          },
          paragraphs: {
            en: [
              'Most sales reps pitch using their own natural communication style: analytical C-type reps overwhelm fast-paced D-type executives with 40-page slide decks, while enthusiastic I-type reps frustrate detail-oriented procurement directors with big-picture promises lacking hard proof.',
              'By observing two behavioral axes—Pace (Fast & Outspoken vs. Measured & Reflective) and Focus (Questioning & Skeptical vs. Accepting & Warm)—you can diagnose a buyer’s style within 3 minutes.',
            ],
            zh: [
              '绝大多数销售顾问习惯用“自己最舒服的方式”去推销：严谨型（C 型）销售面对急于看结果的掌控型（D 型）老板时，非要从头讲 40 页技术架构图，结果 5 分钟就被打断送客；而热情型（I 型）销售面对多疑的采购总监（C 型）时大谈愿景情怀，反而被认为“不专业、没干货”。',
              '只需观察两个核心维度——【行动节奏：快节奏直言不讳 vs 稳节奏谨慎思考】与【关注焦点：好问持怀疑态度 vs 容易认同重关系】，即可在首访前 3 分钟锁定买家的 DISC 象限。',
            ],
            fr: [
              'La plupart des commerciaux vendent selon leur propre style naturel au lieu de s’adapter à celui de l’acheteur.',
              'Observez deux axes : le rythme (rapide vs posé) et l’orientation (sceptique/analytique vs relationnelle).',
            ],
            es: [
              'La mayoría de los vendedores presentan según su propio estilo en lugar de adaptarse al comprador.',
              'Observa dos ejes: ritmo (rápido vs pausado) y enfoque (escéptico/analítico vs relacional).',
            ],
          },
        },
        {
          heading: {
            en: '2. Complete D / I / S / C Buyer Adaptation Matrix',
            zh: '二、D / I / S / C 四类买家识别信号与应对策略对照表',
            fr: '2. Matrice Complète d’Adaptation aux Acheteurs D, I, S et C',
            es: '2. Matriz Completa de Adaptación a Compradores D, I, S y C',
          },
          paragraphs: {
            en: ['Apply the exact adjustments below across discovery, proposal presentation, and closing:'],
            zh: ['在需求诊断、方案呈现与临门一脚逼单阶段，严格执行以下差异化策略：'],
            fr: ['Appliquez ces ajustements précis à chaque étape du cycle de vente :'],
            es: ['Aplica estos ajustes precisos en cada fase de la negociación:'],
          },
          table: {
            headers: {
              en: ['Buyer Style', 'First-3-Min Cues', 'What Never to Do', 'Winning Closing Move'],
              zh: ['买家风格', '开场 3 分钟识别信号', '绝对禁忌动作', '高胜率成交推进策略'],
              fr: ['Style', 'Signaux 3 Min', 'À Éviter', 'Action de Clôture'],
              es: ['Estilo', 'Señales 3 Min', 'Qué Evitar', 'Cierre Ganador'],
            },
            rows: {
              en: [
                ['D (Dominance)', 'Checks watch, skips small talk, asks "What is the bottom line?"', 'Over-explaining background details or sounding hesitant', 'Present 2 clear options with ROI & immediate start date'],
                ['I (Influence)', 'Warm smile, shares stories, loves innovative big ideas', 'Drowning them in dry spreadsheets or ignoring rapport', 'Highlight industry recognition, innovation & mutual wins'],
                ['S (Steadiness)', 'Soft tone, listens patiently, asks how team will adapt', 'Pushing aggressively for an instant signature', 'Offer phased rollout, dedicated support & peer references'],
                ['C (Conscientiousness)', 'Reserved posture, probes specs, questions assumptions', 'Making exaggerated claims or using emotional pressure', 'Provide TCO data sheet, SLA guarantees & review time'],
              ],
              zh: [
                ['D 掌控型买家', '频繁看表、打断寒暄、直问“最终能省多少钱/多久见效”', '铺垫冗长公司历史、犹豫不决或呈现过多技术细节', '结论先行，给出 2 个清晰方案选项与明确的上线倒计时'],
                ['I 影响型买家', '热情健谈、爱聊行业趋势与个人经历、对创新亮点兴奋', '一上来就念枯燥参数表、冷漠拒绝社交寒暄', '用标杆客户故事点燃热情，赋予其内部创新引领者形象'],
                ['S 沉稳型买家', '语速温和、耐心倾听、反复确认“实施会不会乱、售后谁管”', '强硬施压逼单、频繁变更方案条款制造不安全感', '放慢节奏真诚共情，提供分阶段试点与无忧售后承诺'],
                ['C 严谨型买家', '表情克制、追问技术参数与合同细节、对夸大宣传反感', '拍胸脯做口头保证、没有数据支撑或催促当场拍板', '用对比测试报告、TCO 成本明细说话，给足分析时间'],
              ],
              fr: [
                ['D (Dominance)', 'Regarde sa montre, va droit au but', 'S’attarder sur les détails techniques', 'Proposer 2 options claires avec ROI immédiat'],
                ['I (Influence)', 'Chaleureux, aime les idées novatrices', 'Noyer sous les tableaux chiffrés', 'Valoriser l’innovation et les références'],
                ['S (Stabilité)', 'Écoute calme, soucieux de l’équipe', 'Forcer une décision immédiate', 'Garantir un déploiement progressif sécurisé'],
                ['C (Conformité)', 'Réservé, analyse chaque détail', 'Promesses vagues ou pression émotionnelle', 'Fournir preuves chiffrées et temps d’analyse'],
              ],
              es: [
                ['D (Dominancia)', 'Mira el reloj, va directo al grano', 'Extenderse en detalles técnicos', 'Presentar 2 opciones claras con ROI inmediato'],
                ['I (Influencia)', 'Expresivo, entusiasta con ideas nuevas', 'Aburrir con hojas de cálculo densas', 'Destacar innovación y casos de éxito'],
                ['S (Estabilidad)', 'Tono pausado, cuida la armonía interna', 'Presionar agresivamente el cierre', 'Ofrecer piloto gradual y soporte dedicado'],
                ['C (Cumplimiento)', 'Reservado, cuestiona especificaciones', 'Exageraciones o presión emocional', 'Entregar matriz de datos y tiempo de análisis'],
              ],
            },
          },
        },
      ],
    },
    {
      slug: 'meddic-discovery-scripts',
      category: {
        en: 'ENTERPRISE DISCOVERY · MEDDIC',
        zh: '需求挖掘 · MEDDIC 实战',
        fr: 'DÉCOUVERTE B2B · MEDDIC',
        es: 'DESCUBRIMIENTO B2B · MEDDIC',
      },
      readTime: { en: '11 min field guide', zh: '11 分钟深度实操', fr: 'Guide 11 min', es: 'Guía 11 min' },
      title: {
        en: 'Field-Tested MEDDIC Discovery Questions & Value Quantification Guide',
        zh: 'MEDDIC 复杂大单需求挖掘提问清单与痛点量化实战指南',
        fr: 'Questions de Découverte MEDDIC et Quantification de la Valeur',
        es: 'Preguntas de Descubrimiento MEDDIC y Cuantificación de Valor',
      },
      summary: {
        en: 'Structured discovery script bank covering Metrics, Economic Buyer, Decision Criteria, Decision Process, Identify Pain, and Champion qualification.',
        zh: '覆盖六大核心维度的 18 个高价值实战提问话术，帮你把客户模糊的“有点兴趣”转化为必须立项的“刚性商业痛点”。',
        fr: '18 questions structurées couvrant les 6 piliers MEDDIC pour qualifier vos opportunités B2B.',
        es: '18 preguntas estructuradas sobre los 6 pilares MEDDIC para calificar oportunidades B2B.',
      },
      sections: [
        {
          heading: {
            en: '1. Turning Technical Symptoms into Quantified Business Pain',
            zh: '一、把“技术表象”挖深为“高管愿意买单的财务痛点”',
            fr: '1. Transformer un Symptôme Technique en Enjeu Financier',
            es: '1. Convertir Síntomas Técnicos en Dolor Financiero Cuantificado',
          },
          paragraphs: {
            en: [
              'Junior reps stop at surface-level pain ("Our reporting is slow"). Top enterprise advisors quantify the financial consequence ("Slow reporting delays monthly inventory adjustments by 9 days, tying up $1.4M in working capital").',
              'Use the 6-dimension MEDDIC question bank below to uncover both the hard financial metrics and the internal approval mechanics.',
            ],
            zh: [
              '普通销售听到客户说“我们现在的报表统计太慢了”就开始急着介绍产品功能；而顶尖 B2B 顾问会继续追问三层，把技术表象转化为财务损失：“报表延迟 9 天出炉，导致月度库存调拨滞后，每个季度多占用了 800 万流动资金”。',
              '只有当痛点被量化为金钱、时间或风险损失时，关键决策人（EB）才会批出预算。请直接收藏并使用以下六大维度的提问清单：',
            ],
            fr: [
              'Les meilleurs conseillers B2B transforment un irritant opérationnel en impact financier chiffré pour déclencher la décision budgétaire.',
            ],
            es: [
              'Los mejores asesores B2B convierten un problema operativo en impacto financiero cuantificado para activar el presupuesto.',
            ],
          },
          table: {
            headers: {
              en: ['MEDDIC Pillar', 'High-Impact Discovery Question', 'What You Are Listening For'],
              zh: ['MEDDIC 维度', '高价值实战提问话术', '背后的信息验证目标'],
              fr: ['Pilier MEDDIC', 'Question Clé', 'Information Recherchée'],
              es: ['Pilar MEDDIC', 'Pregunta Clave', 'Información Buscada'],
            },
            rows: {
              en: [
                ['M · Metrics', '"Which 2 KPIs on your executive dashboard will prove this project paid for itself within 6 months?"', 'Hard baseline numbers to anchor your ROI business case'],
                ['E · Economic Buyer', '"Beyond your department budget, whose final sign-off is needed for investments at this tier?"', 'True P&L owner and their personal strategic priorities'],
                ['D · Decision Criteria', '"When your committee compares shortlisted vendors, what are the top 3 weighted scoring criteria?"', 'Technical, commercial, and risk weights to shape the RFP'],
                ['D · Decision Process', '"Walk me backwards from your target go-live date—what legal, security, and PO steps must happen?"', 'Realistic timeline and hidden approval bottlenecks'],
                ['I · Identify Pain', '"What happens to your Q4 targets if this bottleneck stays unresolved for another two quarters?"', 'Urgency and cost of doing nothing (Status Quo bias)'],
                ['C · Champion', '"If you sponsor this internally, what resistance do you expect from peer departments?"', 'Political landscape and coaching readiness'],
              ],
              zh: [
                ['M · 量化指标', '“如果这个项目半年后向董事会汇报成功，您最看重哪 2 个核心财务或效率 KPI 的改善？”', '获取基线数据，构建无法反驳的 ROI 商业论证'],
                ['E · 关键决策人', '“除了您部门的常规预算外，达到这个量级的投入最终需要哪位高层领导签字拍板？”', '锁定真正的预算主人及其战略关注点'],
                ['D · 评估标准', '“评审小组在对比最终入围的几家供应商时，技术、价格、交付案例各占多大权重？”', '摸清评分规则，提前引导对我方有利的评估项'],
                ['D · 决策流程', '“从您期望的上线日期往回倒推，中间需要经过信息安全审计、法务审合同与招投标的哪些节点？”', '识别隐形审批卡点，避免年底预算冻结'],
                ['I · 痛点紧迫度', '“如果这个问题再拖延半年不解决，对您今年的核心业绩考核会造成什么直接损失？”', '打破客户“再等等看”的拖延惯性'],
                ['C · 内部教练', '“如果您在内部主推这个方案，兄弟部门中最可能会提出反对意见的是谁？理由是什么？”', '测试对方是否愿意交底，并提前制定防阻击预案'],
              ],
              fr: [
                ['M · Métriques', '« Quels 2 KPI prouveront le retour sur investissement d’ici 6 mois ? »', 'Chiffres de référence pour le business case'],
                ['E · Décideur (EB)', '« Qui détient la validation budgétaire finale pour ce montant ? »', 'Propriétaire réel du budget'],
                ['D · Critères', '« Quels sont vos 3 critères pondérés de sélection ? »', 'Grille d’évaluation interne'],
                ['D · Processus', '« Quelles étapes juridiques et achats précèdent la signature ? »', 'Calendrier réel de décision'],
                ['I · Douleur', '« Quel est l’impact sur vos objectifs annuels si rien ne change ? »', 'Urgence d’agir'],
                ['C · Champion', '« Quelles objections internes anticipez-vous lors de la présentation ? »', 'Engagement du sponsor interne'],
              ],
              es: [
                ['M · Métricas', '«¿Qué 2 KPI demostrarán que el proyecto se pagó solo en 6 meses?»', 'Línea base numérica para el ROI'],
                ['E · Comprador (EB)', '«¿Quién tiene la firma final de presupuesto para este nivel de inversión?»', 'Dueño real del presupuesto'],
                ['D · Criterios', '«¿Cuáles son los 3 criterios con mayor peso en su evaluación?»', 'Matriz de puntuación interna'],
                ['D · Proceso', '«¿Qué pasos legales, de seguridad y compras ocurren antes de firmar?»', 'Ruta crítica de aprobación'],
                ['I · Dolor', '«¿Qué ocurre con sus metas anuales si esto no se resuelve este trimestre?»', 'Urgencia real de cambio'],
                ['C · Campeón', '«¿Qué resistencia esperas de otras áreas al presentar esta iniciativa?»', 'Mapa político interno'],
              ],
            },
          },
        },
      ],
    },
  ],
  tm: [
    {
      slug: 'tna-interview-guide',
      category: {
        en: 'L&D TOOLKIT · TNA DIAGNOSTICS',
        zh: '培训管理 · 需求诊断',
        fr: 'OUTIL FORMATION · DIAGNOSTIC TNA',
        es: 'HERRAMIENTA L&D · DIAGNÓSTICO DNC',
      },
      readTime: { en: '12 min field guide', zh: '12 分钟深度实操', fr: 'Guide 12 min', es: 'Guía 12 min' },
      title: {
        en: 'Business-Aligned Training Needs Analysis (TNA): 3-Step Executive Interview Guide',
        zh: '年度培训需求诊断（TNA）业务对齐访谈指南与绩效差距拆解表单',
        fr: 'Analyse des Besoins en Formation (TNA) Alignée Business : Guide en 3 Étapes',
        es: 'Diagnóstico de Necesidades de Capacitación (DNC) Alineado al Negocio',
      },
      summary: {
        en: 'Stop collecting generic course wishlists. Use this structured diagnostic interview framework with BU heads to isolate skill gaps from process or incentive blockers.',
        zh: '告别发问卷“点菜式定课”。包含与业务总监 1 对 1 访谈的结构化提问提纲、绩效归因诊断矩阵（能力问题 vs 机制问题）及年度学习地图立项标准。',
        fr: 'Remplacez les catalogues génériques par un diagnostic structuré avec les directeurs opérationnels.',
        es: 'Reemplaza listas genéricas de cursos con entrevistas de diagnóstico estructuradas con líderes de área.',
      },
      sections: [
        {
          heading: {
            en: '1. Separating Skill Gaps from System & Incentive Blockers',
            zh: '一、核心诊断原则：先区分“不会做”还是“不想做/流程卡住”',
            fr: '1. Distinguer Manque de Compétences et Blocages Organisationnels',
            es: '1. Separar Brechas de Habilidad de Bloqueos de Proceso',
          },
          paragraphs: {
            en: [
              'Over 60% of corporate training budgets fail to move business KPIs because L&D teams treat every operational bottleneck as a classroom training problem. Before designing any curriculum, L&D leaders must separate Knowledge/Skill gaps from Workflow, Tool, and Incentive barriers.',
              'Conducting a 45-minute structured diagnostic interview with each Business Unit (BU) head positions L&D as a strategic performance partner rather than an administrative order-taker.',
            ],
            zh: [
              '超过 60% 的企业培训投入之所以难以看到业务产出，是因为培训部门习惯把所有业务难题都当成“开一门课就能解决”。在设计任何课程表之前，专业 L&D 必须先剥离出【能力/技能短板】与【流程/工具/考核机制障碍】。',
              '通过与各业务部门总监开展 45 分钟的结构化绩效访谈，培训管理者将从“接单办班的行政支持”跃升为“驱动业务增长的绩效伙伴”。',
            ],
            fr: [
              'Plus de 60 % des budgets formation échouent faute de distinguer les lacunes de compétences des freins opérationnels.',
            ],
            es: [
              'Más del 60 % de los programas fallan por no separar brechas de habilidad de problemas de proceso o incentivos.',
            ],
          },
          table: {
            headers: {
              en: ['Diagnostic Stage', 'Exact Question to Ask BU Head', 'Actionable Output for L&D'],
              zh: ['诊断阶段', '对业务总监的精准提问话术', 'L&D 转化输出物'],
              fr: ['Étape', 'Question au Directeur Métier', 'Livrable Formation'],
              es: ['Etapa', 'Pregunta al Líder de Área', 'Entregable L&D'],
            },
            rows: {
              en: [
                ['1. Business KPI Gap', '"Which Q3/Q4 department metric is furthest behind target, and what is the financial cost?"', 'Anchor training project to 1–2 measurable business KPIs'],
                ['2. Top-Performer Behaviors', '"What 3 concrete actions do your top 20% performers take differently in that exact scenario?"', 'Extract observable competency standards & case studies'],
                ['3. Environmental Blockers', '"If we train the team next month, what workflow or KPI misalignment would still stop them?"', 'Escalate non-training fixes to HRBP & BU leadership'],
              ],
              zh: [
                ['一、锁定业务 KPI 差距', '“贵部门今年最核心的业绩或交付指标中，哪一项距离目标差距最大？如果不解决会损失多少？”', '将培训项目锚定到 1–2 个可量化的业务硬指标'],
                ['二、萃取绩优者关键行为', '“在这个关键业务场景下，排名前 20% 的绩优员工做对了哪 3 个具体动作，而普通员工没做到？”', '提炼真实业务场景案例库与岗位胜任力标尺'],
                ['三、排查非培训环境障碍', '“如果我们下个月教会了员工这些方法，回到岗位后，还有哪些审批流程或绩效考核会阻碍他们落地？”', '联动 HRBP 与业务老大同步调整机制，扫除落地障碍'],
              ],
              fr: [
                ['1. Écart KPI Business', '« Quel indicateur clé est le plus en retard et quel en est l’impact ? »', 'Ancrer le programme sur 1 à 2 KPI mesurables'],
                ['2. Comportements Clés', '« Que font concrètement vos 20 % meilleurs éléments ? »', 'Référentiel de compétences observables'],
                ['3. Freins Terrain', '« Quels processus bloqueraient l’application après le stage ? »', 'Plan d’alignement managérial'],
              ],
              es: [
                ['1. Brecha de KPI', '«¿Qué indicador clave está más rezagado y cuál es su impacto financiero?»', 'Anclar el programa a 1–2 KPI medibles'],
                ['2. Conductas Top', '«¿Qué 3 acciones concretas hace diferente tu 20 % superior?»', 'Estándar de competencias observables'],
                ['3. Barreras Entorno', '«¿Qué procesos o incentivos impedirían aplicar lo aprendido?»', 'Alineación con líderes y HRBP'],
              ],
            },
          },
          checklist: {
            en: [
              'Interviewed at least 3 key department heads prior to finalizing the annual training calendar.',
              'Documented baseline business metrics before launching any flagship leadership or sales program.',
            ],
            zh: [
              '在敲定年度培训计划前，已完成至少 3 个核心业务部门负责人的 1 对 1 结构化访谈。',
              '已记录项目启动前的业务基线数据，作为训后 90 天复盘对比依据。',
            ],
            fr: ['Au moins 3 directeurs opérationnels interviewés avant validation du plan.'],
            es: ['Al menos 3 líderes de área entrevistados antes de cerrar el plan anual.'],
          },
        },
      ],
    },
    {
      slug: 'cross-team-disc-workshop',
      category: {
        en: 'FACILITATION · TEAM ALIGNMENT',
        zh: '工作坊引导 · 跨部门协作',
        fr: 'FACILITATION · COHÉSION',
        es: 'FACILITACIÓN · ALINEACIÓN',
      },
      readTime: { en: '14 min facilitator guide', zh: '14 分钟引导师手册', fr: 'Guide 14 min', es: 'Guía 14 min' },
      title: {
        en: 'Half-Day Cross-Department Communication & DISC Alignment Workshop Guide',
        zh: '跨部门协作与 D / I / S / C 团队沟通工作坊完整引导手册',
        fr: 'Guide d’Animation : Atelier Demi-Journée Communication & Styles DISC',
        es: 'Guía de Facilitación: Taller de Medio Día de Comunicación y DISC',
      },
      summary: {
        en: 'Complete 3.5-hour facilitator run-of-show, debrief prompts, and team charter templates to resolve friction between Sales, R&D, and Operations.',
        zh: '专为企业内训师与 HRBP 设计的 3.5 小时实战工作坊引导脚本，含破冰设计、四象限站位演练、跨部门痛点拆解及《协作三项公约》共创模板。',
        fr: 'Déroulé complet de 3h30 pour résoudre les tensions entre Ventes, R&D et Opérations.',
        es: 'Guion completo de 3.5 horas para resolver fricciones entre Ventas, Producto y Operaciones.',
      },
      sections: [
        {
          heading: {
            en: '1. 3.5-Hour Facilitator Run-of-Show',
            zh: '一、3.5 小时工作坊标准时间轴与引导师核心动作',
            fr: '1. Déroulé Chronologique de l’Atelier (3h30)',
            es: '1. Cronograma Estándar del Taller (3.5 Horas)',
          },
          paragraphs: {
            en: [
              'Cross-functional friction rarely stems from bad intentions; it stems from behavioral style clashes—such as fast-paced D/I sales leaders clashing with methodical C/S engineering and finance teams.',
              'Run this structured half-day session with intact cross-functional project teams to turn mutual frustration into clear operating agreements:',
            ],
            zh: [
              '跨部门推诿与内耗极少源于恶意，90% 源于行为风格错位——例如快节奏、拍脑袋定方向的 D/I 型业务前端，与重逻辑、求零差错的 C/S 型产研与财务中后台之间的天然节奏冲突。',
              '按以下 4 个阶段引导跨部门项目组共创，可在半天内建立清晰可执行的协作机制：',
            ],
            fr: ['Animez cette session avec les équipes projet transverses pour transformer les frictions en règles claires :'],
            es: ['Facilita esta sesión con equipos multifuncionales para convertir fricciones en acuerdos operativos:'],
          },
          table: {
            headers: {
              en: ['Time Block', 'Module & Exercise', 'Facilitator Debrief Key'],
              zh: ['时间模块', '核心环节与分组演练', '引导师点睛核心'],
              fr: ['Durée', 'Module et Exercice', 'Clé d’Animation'],
              es: ['Bloque', 'Módulo y Ejercicio', 'Clave de Facilitación'],
            },
            rows: {
              en: [
                ['00:00–00:45', 'Four-Quadrant Team Map & Pace Exercise', 'Normalize differences: fast pace ≠ reckless; cautious pace ≠ obstructive'],
                ['00:45–01:45', 'Cross-Team "Start / Stop / Keep" Gallery Walk', 'Focus strictly on observable behaviors, never personal labels'],
                ['01:45–02:45', 'Real Project Bottleneck Role-Play (DISC Switch)', 'Practice adapting pitch & escalation style to the receiving team'],
                ['02:45–03:30', 'Co-Creating the 3-Point Team Collaboration Charter', 'Lock in response SLAs, meeting cadence & escalation owners'],
              ],
              zh: [
                ['00:00–00:45', '团队 DISC 四象限站位与“节奏差异”体验', '去标签化：快节奏不等于鲁莽，谨慎求稳不等于故意拖延'],
                ['00:45–01:45', '跨部门“停止 / 开始 / 保持”痛点画廊漫步', '引导双方聚焦具体工作行为，禁止人身攻击与翻旧账'],
                ['01:45–02:45', '真实项目卡点角色互换演练（风格切换）', '演练如何用对方听得进的语言（结论先行 vs 数据细节）提需求'],
                ['02:45–03:30', '共创签署《跨部门协作三项公约》', '白纸黑字约定需求响应时效（SLA）、对齐频次与升级决策人'],
              ],
              fr: [
                ['00:00–00:45', 'Cartographie d’Équipe en 4 Quadrants', 'Dépasser les jugements de valeur entre styles'],
                ['00:45–01:45', 'Atelier Croisé « Stop / Start / Continue »', 'Rester sur des faits observables'],
                ['01:45–02:45', 'Jeu de Rôle sur un Cas Projet Réel', 'S’entraîner à adapter son discours'],
                ['02:45–03:30', 'Signature de la Charte en 3 Engagements', 'Fixer des délais de réponse concrets'],
              ],
              es: [
                ['00:00–00:45', 'Mapa Grupal en Cuatro Cuadrantes DISC', 'Normalizar diferencias de ritmo y enfoque'],
                ['00:45–01:45', 'Galería Cruzada «Dejar / Empezar / Mantener»', 'Enfocar en conductas observables, no etiquetas'],
                ['01:45–02:45', 'Juego de Roles sobre un Proyecto Real', 'Practicar adaptación de mensaje entre áreas'],
                ['02:45–03:30', 'Firma del Acuerdo de Colaboración (3 Reglas)', 'Definir tiempos de respuesta y escalamiento'],
              ],
            },
          },
        },
      ],
    },
    {
      slug: 'kirkpatrick-90day-transfer',
      category: {
        en: 'TRAINING ROI · KIRKPATRICK',
        zh: '效果评估 · 柯氏四级',
        fr: 'ÉVALUATION ROI · KIRKPATRICK',
        es: 'EVALUACIÓN ROI · KIRKPATRICK',
      },
      readTime: { en: '10 min field guide', zh: '10 分钟深度实操', fr: 'Guide 10 min', es: 'Guía 10 min' },
      title: {
        en: 'Kirkpatrick Level 1–4 Evaluation & 90-Day Behavior Transfer Playbook',
        zh: '柯氏四级评估与训后 90 天行为转化追踪实操表单',
        fr: 'Évaluation Kirkpatrick Niveaux 1 à 4 et Plan de Transfert à 90 Jours',
        es: 'Evaluación Kirkpatrick Niveles 1–4 y Seguimiento a 90 Días',
      },
      summary: {
        en: 'Complete evaluation metrics and 30-60-90 day manager reinforcement checklists to prove training ROI to executive leadership.',
        zh: '包含柯氏四级量化评估指标表与训后 30/60/90 天直线经理跟进动作清单，让老板直观看到培训对业务指标的真实拉动。',
        fr: 'Indicateurs complets et jalons managers à 30, 60 et 90 jours pour prouver le ROI.',
        es: 'Métricas completas y hitos de seguimiento a 30, 60 y 90 días para demostrar ROI.',
      },
      sections: [
        {
          heading: {
            en: '1. Four-Level Measurement Matrix & 90-Day Reinforcement Cadence',
            zh: '一、柯氏四级评估落地指标与 90 天转化追踪节奏',
            fr: '1. Matrice des 4 Niveaux et Cadence à 90 Jours',
            es: '1. Matriz de 4 Niveles y Seguimiento a 90 Días',
          },
          paragraphs: {
            en: [
              'Without structured post-training reinforcement, learners forget up to 75% of workshop concepts within 30 days. Embedding line managers into a simple 30-60-90 day follow-up loop triples behavior transfer:',
            ],
            zh: [
              '如果没有训后强化机制，学员在 30 天内会遗忘高达 75% 的课堂内容。将直线经理纳入 30–60–90 天追踪闭环，可将行为转化率提升 3 倍以上：',
            ],
            fr: ['Sans suivi post-formation, 75 % des acquis s’estompent en 30 jours. Voici la boucle de transfert :'],
            es: ['Sin refuerzo posterior, se pierde el 75 % en 30 días. Aplica este ciclo de transferencia:'],
          },
          table: {
            headers: {
              en: ['Level / Milestone', 'Measurement Focus', 'Concrete Evidence Collected'],
              zh: ['评估层级 / 节点', '核心衡量焦点', '收集的客观证据物'],
              fr: ['Niveau / Jalon', 'Objectif de Mesure', 'Preuve Collectée'],
              es: ['Nivel / Hito', 'Enfoque de Medición', 'Evidencia Recolectada'],
            },
            rows: {
              en: [
                ['Level 1 & 2 (Day 0)', 'Relevance & skill mastery', 'Action commitment pledge & role-play rubric score'],
                ['Level 3 · Day 30', 'On-the-job behavior application', '1 real client/team case reviewed in 1-on-1 with manager'],
                ['Level 3 · Day 60', 'Habit consolidation & peer coaching', '60-min peer clinic troubleshooting real field obstacles'],
                ['Level 4 · Day 90', 'Measurable business KPI shift', 'Before/after comparison of win rate, cycle time, or retention'],
              ],
              zh: [
                ['一级 & 二级（结业当天）', '课程业务相关性与技能掌握度', '现场实战演练评分表 + 个人《30 天行动承诺卡》'],
                ['三级转化（训后第 30 天）', '岗位真实场景应用动作', '提交 1 份真实客户/团队应用案例，直线经理 1 对 1 点评'],
                ['三级巩固（训后第 60 天）', '行为习惯固化与难点攻克', '60 分钟小组复盘诊所，拆解一线应用中的共性阻力'],
                ['四级结果（训后第 90 天）', '业务硬指标对比改善', '训前 vs 训后赢单率、项目交付周期或核心骨干留存率对比'],
              ],
              fr: [
                ['Niveaux 1 & 2 (Jour J)', 'Pertinence et maîtrise pratique', 'Grille de mise en situation et plan d’action'],
                ['Niveau 3 · Jour 30', 'Application terrain', '1 cas réel débriefé avec le manager direct'],
                ['Niveau 3 · Jour 60', 'Ancrage des habitudes', 'Atelier collectif de résolution de blocages'],
                ['Niveau 4 · Jour 90', 'Impact KPI business', 'Comparatif chiffré avant/après à 90 jours'],
              ],
              es: [
                ['Niveles 1 y 2 (Día 0)', 'Relevancia y dominio práctico', 'Rúbrica de simulación y compromiso de acción'],
                ['Nivel 3 · Día 30', 'Aplicación en el puesto', '1 caso real revisado en 1 a 1 con el jefe'],
                ['Nivel 3 · Día 60', 'Consolidación de hábitos', 'Clínica grupal de resolución de obstáculos'],
                ['Nivel 4 · Día 90', 'Impacto en KPI de negocio', 'Comparativa de métricas antes y después'],
              ],
            },
          },
        },
      ],
    },
  ],
  chinahrd: [
    {
      slug: 'talent-review-9box',
      category: {
        en: 'TALENT MANAGEMENT · 9-BOX',
        zh: '人才盘点 · 九宫格实操',
        fr: 'GESTION DES TALENTS · 9 CASES',
        es: 'GESTIÓN DE TALENTO · 9 CAJAS',
      },
      readTime: { en: '13 min executive guide', zh: '13 分钟深度实操', fr: 'Guide 13 min', es: 'Guía 13 min' },
      title: {
        en: 'Leadership Pipeline & 9-Box Talent Review Calibration Playbook',
        zh: '高绩效干部梯队建设与九宫格人才盘点校准会实操指南',
        fr: 'Guide de Calibration des Talents et Matrice 9 Cases',
        es: 'Manual de Calibración de Talento y Matriz de 9 Cajas',
      },
      summary: {
        en: 'Standardized calibration rules to separate past performance from future leadership potential, with differentiated IDP actions for each talent tier.',
        zh: '解决人才盘点会上“老好人打分偏高、标准不统一”的顽疾。含业绩与潜能双维评估标尺、校准会主持人引导流程及九宫格差异化培养动作。',
        fr: 'Règles de calibration pour distinguer performance passée et potentiel futur.',
        es: 'Reglas de calibración para separar desempeño pasado de potencial futuro.',
      },
      sections: [
        {
          heading: {
            en: '1. Calibrating Performance vs. Leadership Potential',
            zh: '一、人才盘点校准会的核心规则：打破“唯业绩论”与“老好人打分”',
            fr: '1. Calibrer la Performance et le Potentiel Managérial',
            es: '1. Calibrar Desempeño Frente a Potencial de Liderazgo',
          },
          paragraphs: {
            en: [
              'The most common trap in talent reviews is promoting high-performing individual contributors into senior leadership without assessing learning agility, cross-functional influence, and emotional resilience.',
              'Use this 9-Box calibration action matrix during executive talent review sessions to align on objective evidence and concrete Individual Development Plans (IDPs):',
            ],
            zh: [
              '企业人才盘点中最常见的误区，是把“业绩优秀的业务尖兵”直接等同于“高潜管理者”，忽略了学习敏锐度、跨部门影响力和抗压韧性，结果提拔后既损失了一名销冠又多了一名平庸总监。',
              '在人才盘点校准会上，使用下表统一高管团队的评估标尺与盘点后的人才动作：',
            ],
            fr: ['Évitez de confondre performance individuelle et potentiel managérial grâce à cette grille :'],
            es: ['Evita confundir desempeño individual con potencial directivo usando esta matriz:'],
          },
          table: {
            headers: {
              en: ['9-Box Tier', 'Observable Evidence Standard', 'Retention & Development Action'],
              zh: ['九宫格定位', '客观行为与业绩举证标准', '盘点后差异化发展与保留动作'],
              fr: ['Position 9 Cases', 'Preuves Observables', 'Plan d’Action RH'],
              es: ['Posición 9 Cajas', 'Evidencia Observable', 'Plan de Acción'],
            },
            rows: {
              en: [
                ['Star (High Perf + High Pot)', 'Consistently exceeds KPIs + thrives in ambiguous cross-BU roles', 'Assign P&L stretch project, executive mentor & succession slot'],
                ['Core Backbone (High Perf + Mod Pot)', 'Reliable domain expert + stabilizes team execution', 'Expand specialist career track, retention bonus & peer mentoring'],
                ['Rising Potential (Mod Perf + High Pot)', 'Fast learner + strong leadership traits, new to role', '6-month milestone coaching + DISC behavioral style feedback'],
                ['Underperformer (Low Perf + Low Pot)', 'Misses targets across 2 cycles despite clear coaching', 'Initiate structured 60-day PIP or role reassignment'],
              ],
              zh: [
                ['明星人才（高绩效 + 高潜能）', '连续两个周期超额完成 KPI，且在跨部门复杂项目中展现统筹力', '授予战略级攻坚项目负责人，配置高管导师并纳入继任者池'],
                ['中坚骨干（高绩效 + 中潜能）', '专业壁垒深厚、执行极度稳健，是团队业务基本盘的压舱石', '拓宽专家职级通道与核心项目奖金，发挥其传帮带作用'],
                ['潜力新星（待提升绩效 + 高潜能）', '学习敏锐度极高、格局与推动力强，因刚转岗或新业务尚在爬坡', '开展 DISC 行为风格反馈与 6 个月针对性实战辅导'],
                ['待调整人员（低绩效 + 低潜能）', '经过明确辅导后仍连续两个周期未达标，且缺乏改进意愿', '启动 60 天绩效改进计划（PIP）或进行岗位优化调整'],
              ],
              fr: [
                ['Star (Perf + Potentiel Élevés)', 'Dépasse les KPI et réussit sur des missions transverses', 'Projet stratégique, mentorat dirigeant et plan de succession'],
                ['Pilier Expert (Perf Élevée)', 'Expertise fiable et stabilité opérationnelle', 'Filière expertise, fidélisation et tutorat'],
                ['Haut Potentiel en Croissance', 'Forte agilité d’apprentissage dans un nouveau périmètre', 'Coaching ciblé à 6 mois et feedback comportemental'],
                ['Sous-Performance Persistante', 'Objectifs non atteints sur 2 cycles malgré accompagnement', 'Plan d’amélioration (PIP) ou repositionnement'],
              ],
              es: [
                ['Estrella (Alto Desempeño + Potencial)', 'Supera KPI y lidera retos multifuncionales complejos', 'Proyecto estratégico, mentor ejecutivo y plan de sucesión'],
                ['Pilar Experto (Alto Desempeño)', 'Dominio técnico sólido y estabilidad del equipo', 'Carrera de especialista, retención y mentoría'],
                ['Potencial Emergente', 'Alta agilidad de aprendizaje en rol reciente', 'Coaching a 6 meses y retroalimentación DISC'],
                ['Bajo Desempeño Persistente', 'No alcanza metas en 2 ciclos tras acompañamiento', 'Plan de mejora (PIP) o reubicación'],
              ],
            },
          },
        },
      ],
    },
    {
      slug: 'executive-team-alignment',
      category: {
        en: 'OD · EXECUTIVE ALIGNMENT',
        zh: '组织发展 · 高管对齐',
        fr: 'DO · ALIGNEMENT CODIR',
        es: 'DO · ALINEACIÓN EJECUTIVA',
      },
      readTime: { en: '11 min executive guide', zh: '11 分钟深度实操', fr: 'Guide 11 min', es: 'Guía 11 min' },
      title: {
        en: 'Executive Team Alignment & Organizational Friction Diagnostic Framework',
        zh: '高管团队战略对齐与组织内耗诊断实战工具包',
        fr: 'Cadre de Diagnostic d’Alignement du Comité de Direction',
        es: 'Marco de Diagnóstico de Alineación del Equipo Directivo',
      },
      summary: {
        en: 'Identify hidden trust deficits, artificial harmony, and siloed accountability across senior leadership teams before strategy execution stalls.',
        zh: '破解“会上全票通过、会后各自为政”的组织内耗困局。包含高管团队健康度五大诊断维度、匿名调研问卷设计及高管共创工作坊切入点。',
        fr: 'Diagnostiquez les déficits de confiance et les silos au sein de votre équipe dirigeante.',
        es: 'Diagnostica brechas de confianza y silos en el equipo directivo antes de que frenen la estrategia.',
      },
      sections: [
        {
          heading: {
            en: '1. Five Organizational Health Diagnostic Dimensions',
            zh: '一、高管团队协作健康度五大诊断标尺',
            fr: '1. Cinq Dimensions de Santé d’Équipe Dirigeante',
            es: '1. Cinco Dimensiones de Salud del Equipo Directivo',
          },
          paragraphs: {
            en: [
              'When strategy execution slows down, the root cause is rarely a lack of intelligence—it is a lack of executive alignment. High-performing leadership teams treat their peer executives as their "First Team" rather than merely defending their own functional silos.',
            ],
            zh: [
              '当企业战略执行走样、跨部门协作阻力重重时，根因往往不在战略本身，而在于高管团队缺乏真正的“第一团队（First Team）”意识——每位高管都只站在自己部门利益角度防守，而非共同对公司整体结果负责。',
            ],
            fr: ['Lorsque l’exécution stratégique ralentit, la cause réside souvent dans le manque d’alignement du CODIR :'],
            es: ['Cuando la estrategia se frena, la raíz suele estar en la falta de alineación del equipo directivo:'],
          },
          table: {
            headers: {
              en: ['Diagnostic Pillar', 'Healthy Executive Team Signal', 'Siloed / Dysfunctional Warning'],
              zh: ['诊断维度', '高绩效高管团队表现', '组织内耗高危预警信号'],
              fr: ['Pilier', 'Signal Équipe Performante', 'Signal d’Alerte'],
              es: ['Pilar', 'Señal Equipo Sano', 'Señal de Alerta'],
            },
            rows: {
              en: [
                ['1. Vulnerability Trust', 'Leaders openly admit blind spots and ask peers for help', 'Guarded posturing; hiding departmental risks until crisis'],
                ['2. Constructive Conflict', 'Vigorous, unfiltered debate on key trade-offs in meetings', 'Polite silence in meetings followed by hallway politics'],
                ['3. Clarity & Buy-In', 'Everyone leaves the room repeating the exact same priority', 'Ambiguous decisions re-interpreted differently by each BU'],
                ['4. Peer Accountability', 'Executives directly challenge peers on missed commitments', 'Waiting for the CEO to police cross-department delays'],
                ['5. Collective Results', 'Company P&L overrides individual departmental ego', 'Optimizing local metrics at the expense of customer value'],
              ],
              zh: [
                ['一、基于坦诚的信任', '高管敢于在会上承认自身局限与部门风险，主动向同级求助', '互相防备、报喜不报忧，直到问题爆发才被动甩锅'],
                ['二、建设性冲突', '围绕战略取舍在会议桌上激烈辩论，对事不对人', '会上“一团和气、无人反对”，会后私下抱怨不执行'],
                ['三、清晰共识与投入', '散会后所有高管对公司前三项核心优先级表述完全一致', '决议含糊不清，各业务单元按各自理解选择性执行'],
                ['四、同级彼此担责', '当兄弟部门承诺延误时，同级高管敢于直接提醒与对齐', '怕得罪同级，任何跨部门卡点都上交 CEO 裁决'],
                ['五、关注整体结果', '公司整体商业成功高于单一部门的短期指标或地盘利益', '部门本位主义严重，局部指标达标但整体客户流失'],
              ],
              fr: [
                ['1. Confiance Authentique', 'Partage ouvert des défis sans jeu politique', 'Posture défensive et rétention d’information'],
                ['2. Débat Constructif', 'Discussions franches en séance sur les priorités', 'Consensus de façade suivi de résistance passive'],
                ['3. Clarté et Adhésion', 'Alignement total sur les 3 priorités clés', 'Interprétations divergentes selon les directions'],
                ['4. Responsabilité Mutuelle', 'Interpellation directe entre pairs', 'Attente systématique d’un arbitrage du PDG'],
                ['5. Résultats Collectifs', 'La performance globale prime sur les silos', 'Optimisation locale au détriment du client'],
              ],
              es: [
                ['1. Confianza Auténtica', 'Reconocimiento abierto de retos sin política interna', 'Actitud defensiva y ocultamiento de riesgos'],
                ['2. Debate Constructivo', 'Discusión abierta y sin filtros en la sala', 'Silencio cortés en junta y resistencia en pasillos'],
                ['3. Claridad y Compromiso', 'Todos salen comunicando exactamente la misma prioridad', 'Decisiones ambiguas interpretadas distinto por área'],
                ['4. Responsabilidad Pares', 'Los directivos se exigen compromisos directamente', 'Esperar siempre que el CEO intervenga'],
                ['5. Resultados Colectivos', 'El éxito global supera el ego departamental', 'Optimización local a costa del valor al cliente'],
              ],
            },
          },
        },
      ],
    },
    {
      slug: 'action-learning-blueprint',
      category: {
        en: 'LEADERSHIP · ACTION LEARNING',
        zh: '行动学习 · 训战闭环',
        fr: 'LEADERSHIP · ACTION LEARNING',
        es: 'LIDERAZGO · ACCIÓN',
      },
      readTime: { en: '12 min program guide', zh: '12 分钟深度实操', fr: 'Guide 12 min', es: 'Guía 12 min' },
      title: {
        en: '90-Day Action Learning Project Charter & Executive Defense Playbook',
        zh: '中高层行动学习（Action Learning）训战结合 90 天闭环模板',
        fr: 'Charte de Projet Action Learning à 90 Jours et Soutenance Exécutive',
        es: 'Carta de Proyecto de Aprendizaje en Acción a 90 Días',
      },
      summary: {
        en: 'Turn leadership training into measurable P&L impact with real business challenges, executive sponsors, bi-weekly sprints, and defense scorecards.',
        zh: '让中高层领导力发展项目直接产出真金白银的业务成果。含课题立项书标准结构、双周行动学习催化节奏及高管答辩评审打分表。',
        fr: 'Transformez vos programmes dirigeants en résultats financiers mesurables en 90 jours.',
        es: 'Convierte programas directivos en impacto financiero medible en 90 días.',
      },
      sections: [
        {
          heading: {
            en: '1. Project Charter & Executive Defense Scorecard',
            zh: '一、行动学习课题立项规范与高管答辩评审标准',
            fr: '1. Charte de Projet et Grille de Soutenance',
            es: '1. Carta de Proyecto y Rúbrica de Defensa Ejecutiva',
          },
          paragraphs: {
            en: [
              'Every high-impact Action Learning program pairs cross-functional leader cohorts with a real, unsolved business challenge sponsored by an executive VP—such as entering a new regional market, cutting delivery cycle time by 25%, or improving enterprise renewal rates.',
            ],
            zh: [
              '真正有商业价值的行动学习，必须把跨部门中高层学员编入真实业务攻坚小组，由业务 VP 担任课题赞助人（Sponsor），围绕“新市场破局、交付周期缩短 25%、大客户续约率提升”等真实课题展开 90 天实战闭环：',
            ],
            fr: ['Chaque équipe transverse travaille pendant 90 jours sur un enjeu réel sponsorisé par un dirigeant :'],
            es: ['Cada equipo multifuncional resuelve durante 90 días un reto real patrocinado por un vicepresidente:'],
          },
          table: {
            headers: {
              en: ['Governance Phase', 'Key Deliverables', 'Success Gate Criteria'],
              zh: ['治理阶段', '核心交付物', '通关验收标准'],
              fr: ['Phase', 'Livrables Clés', 'Critère de Validation'],
              es: ['Fase', 'Entregables Clave', 'Criterio de Aprobación'],
            },
            rows: {
              en: [
                ['Week 1–2 · Chartering', 'Problem statement, baseline KPIs & stakeholder map', 'Signed off by Executive Sponsor with clear target ROI'],
                ['Week 3–8 · Bi-Weekly Sprints', 'Root-cause field data, pilot experiments & DISC team retro', '3 documented field experiments with measurable traction'],
                ['Week 9–12 · Executive Defense', '15-min board pitch, financial impact & SOP rollout plan', 'Scored on Financial ROI (40%), Scalability (30%) & Leadership Shift (30%)'],
              ],
              zh: [
                ['第 1–2 周 · 课题立项', '《商业痛点定义书》、基线 KPI 数据与关键干系人地图', '业务 VP 正式签字立项，明确预期财务收益目标'],
                ['第 3–8 周 · 双周敏捷冲刺', '一线客户/业务调研数据、小范围试点验证与团队协作复盘', '完成至少 3 轮真实业务场景试点并验证有效路径'],
                ['第 9–12 周 · 高管答辩验收', '15 分钟高管汇报、财务产出测算与标准化复制方案（SOP）', '按财务产出（40%）、可复制性（30%）与团队领导力提升（30%）打分'],
              ],
              fr: [
                ['Semaines 1–2 · Cadrage', 'Charte projet, KPI de départ et sponsor', 'Validation signée par le sponsor exécutif'],
                ['Semaines 3–8 · Sprints', 'Données terrain, pilotes et rétrospectives d’équipe', '3 expérimentations terrain mesurées'],
                ['Semaines 9–12 · Soutenance', 'Présentation comité, ROI et plan de déploiement', 'Noté sur ROI (40 %), Scalabilité (30 %) et Leadership (30 %)'],
              ],
              es: [
                ['Semanas 1–2 · Carta', 'Definición de problema, KPI base y mapa de actores', 'Aprobación firmada por el Sponsor Ejecutivo'],
                ['Semanas 3–8 · Sprints', 'Datos de campo, pilotos y retrospectiva de equipo', '3 experimentos reales con tracción medible'],
                ['Semanas 9–12 · Defensa', 'Pitch ejecutivo de 15 min, impacto financiero y SOP', 'Evaluado en ROI (40 %), Escalabilidad (30 %) y Liderazgo (30 %)'],
              ],
            },
          },
        },
      ],
    },
  ],
};
