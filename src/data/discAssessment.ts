import type { LangCode } from '../i18n/ui';

export type DiscType = 'D' | 'I' | 'S' | 'C';
export type AssessmentTrack = 'sales' | 'leadership';

export interface DiscQuestion {
  id: number;
  scenario: string;
  options: {
    text: string;
    type: DiscType;
  }[];
}

export interface TypeMeta {
  name: string;
  badge: string;
  summary: string;
  priorities: string[];
  blindSpots: string[];
}

export interface PlaybookItem {
  label: string;
  cues: string;
  strategy: string;
}

export interface AssessmentLocaleBundle {
  ui: {
    pageTitleSales: string;
    pageTitleLead: string;
    badgeSales: string;
    badgeLead: string;
    shareQr: string;
    heroTitleSales: string;
    heroTitleLead: string;
    heroDescSales: string;
    heroDescLead: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    industryLabel: string;
    industryPlaceholder: string;
    roleLabel: string;
    rolePlaceholder: string;
    startBtn: string;
    introError: string;
    respondentLabel: string;
    progressTpl: string;
    qIndexTpl: string;
    submitBtn: string;
    quizErrorTpl: string;
    dominantLabel: string;
    metaTpl: string;
    hybridTpl: string;
    typeLabels: Record<DiscType, string>;
    advTitleSales: string;
    advTitleLead: string;
    blindTitle: string;
    playbookTitleSales: string;
    playbookTitleLead: string;
    playbookSubSales: string;
    playbookSubLead: string;
    cuePrefix: string;
    stratPrefixSales: string;
    stratPrefixLead: string;
    ctaBadge: string;
    ctaTitleSales: string;
    ctaTitleLead: string;
    ctaDesc: string;
    ctaExploreBtn: string;
    ctaRetakeBtn: string;
  };
  salesQuestions: DiscQuestion[];
  leadershipQuestions: DiscQuestion[];
  salesMeta: Record<DiscType, TypeMeta>;
  leadershipMeta: Record<DiscType, TypeMeta>;
  salesPlaybook: PlaybookItem[];
  leadershipPlaybook: PlaybookItem[];
}

const ZH_BUNDLE: AssessmentLocaleBundle = {
  ui: {
    pageTitleSales: 'B2B 销售顾问情景行为风格测评（DISC）',
    pageTitleLead: '职场沟通与管理行为风格测评（DISC）',
    badgeSales: 'B2B 销售实战版 · 16 组核心情景 · 约 3 分钟',
    badgeLead: '管理者与 HR 实战版 · 16 组职场情景 · 约 3 分钟',
    shareQr: '📱 扫码分享给团队 →',
    heroTitleSales: '测测你的 B2B 销售沟通与大客户攻单风格（DISC）',
    heroTitleLead: '测测你的职场沟通、领导力与跨部门协作风格（DISC）',
    heroDescSales: '无需邀请码，直接填写您的姓名与邮箱即可开启测评。系统将基于真实 B2B 拜访破冰、异议处理、方案报价与谈判情景，生成您的专属销售风格报告及 D / I / S / C 四类买家应对策略。',
    heroDescLead: '无需邀请码，直接填写您的姓名与邮箱即可开启测评。系统将基于真实跨部门项目推进、会议决策、绩效辅导与组织变革情景，生成您的行为风格报告及 D / I / S / C 四类团队成员协作指南。',
    nameLabel: '您的姓名',
    namePlaceholder: '例如：张明',
    emailLabel: '工作邮箱（用于接收报告与工具包）',
    emailPlaceholder: 'name@company.com',
    industryLabel: '所属行业',
    industryPlaceholder: '例如：智能制造 / 企业软件 / 医药医疗',
    roleLabel: '当前职位',
    rolePlaceholder: '例如：销售总监 / HRD / 培训经理',
    startBtn: '立即开始 3 分钟免费测评 →',
    introError: '请完整填写您的姓名、有效工作邮箱、所属行业与职位（提交后可免费解锁全站工具库）。',
    respondentLabel: '测评人：',
    progressTpl: '已完成 {done} / {total} 题',
    qIndexTpl: '第 {idx} 题 / 共 {total} 题',
    submitBtn: '生成我的专属行为风格报告',
    quizErrorTpl: '您还有 {left} 道情景题未选择，请全部完成后再生成报告。',
    dominantLabel: '您的主导行为风格：',
    metaTpl: '测评人：{name} ({email}) · 类型代码：{code}',
    hybridTpl: '{primary} · 兼具 {second} 倾向',
    typeLabels: { D: 'D 掌控型', I: 'I 影响型', S: 'S 沉稳型', C: 'C 严谨型' },
    advTitleSales: '✅ 您的核心销售优先性与赢单优势',
    advTitleLead: '✅ 您的核心管理优先性与团队贡献',
    blindTitle: '⚠️ 跨风格沟通挑战与盲区提醒',
    playbookTitleSales: '实战指南：如何调整您的风格以攻克 D / I / S / C 四类买家？',
    playbookTitleLead: '实战指南：如何调整沟通方式以激励与协同 D / I / S / C 四类同事？',
    playbookSubSales: '在拜访关键决策人（EB）与技术把关人前，对照下表快速调整您的开场与提案策略：',
    playbookSubLead: '在开展一对一绩效面谈、跨部门项目对齐或团队工作坊前，对照下表调整沟通节奏：',
    cuePrefix: '识别信号：',
    stratPrefixSales: '攻单策略：',
    stratPrefixLead: '沟通策略：',
    ctaBadge: '实战工具与工作坊支持',
    ctaTitleSales: '需要为销售团队定制全员行为风格画像与大客户攻单工作坊？',
    ctaTitleLead: '需要为企业管理层引入团队协作诊断与领导力发展工作坊？',
    ctaDesc: '我们已记录您的测评结果。欢迎继续浏览本站的实战工具模板，或联系顾问获取企业内训与团队诊断方案。',
    ctaExploreBtn: '浏览实战工具与方法论 →',
    ctaRetakeBtn: '重新测试',
  },
  salesQuestions: [
    {
      id: 1,
      scenario: '【首次拜访破冰】初次见到大客户采购总监时，你通常会如何开场？',
      options: [
        { text: '寒暄一两句后直接切入正题，明确今天沟通要达成的业务目标', type: 'D' },
        { text: '用轻松幽默的话题打开局面，先聊行业趣闻或共同人脉拉近距离', type: 'I' },
        { text: '态度谦和真诚，先倾听对方当前的处境与日常工作节奏', type: 'S' },
        { text: '提前准备好议程提纲与行业数据资料，按条理逐步展开沟通', type: 'C' },
      ],
    },
    {
      id: 2,
      scenario: '【需求挖掘阶段】向客户提问了解痛点时，你最看重哪类信息？',
      options: [
        { text: '客户最急迫想解决的瓶颈是什么，以及项目拍板的时间底线', type: 'D' },
        { text: '客户团队对新变革的期待，以及这个项目能为负责人带来什么亮点', type: 'I' },
        { text: '现有方案在执行中给一线团队带来了哪些困扰，他们希望如何平稳过渡', type: 'S' },
        { text: '具体的技术参数、预算明细、现有系统的缺陷指标与验收标准', type: 'C' },
      ],
    },
    {
      id: 3,
      scenario: '【方案呈现风格】在给客户决策层做方案汇报（Pitch）时，你的典型风格是？',
      options: [
        { text: '结论先行、言简意赅，重点突出投资回报率（ROI）与最终结果', type: 'D' },
        { text: '充满感染力与激情，善用愿景描绘和生动故事打动听众', type: 'I' },
        { text: '语调平稳诚恳，强调方案的安全性、低风险以及全程陪伴式服务', type: 'S' },
        { text: '逻辑严密、数据详实，用对比表格和实证案例支撑每一个论点', type: 'C' },
      ],
    },
    {
      id: 4,
      scenario: '【面对客户质疑】当客户当面质疑“你们的方案似乎无法解决我们的核心问题”时，你的第一反应是？',
      options: [
        { text: '直面挑战、据理力争，立刻用最核心的成功案例证明实力', type: 'D' },
        { text: '保持乐观积极的态度，用热情和信心化解对方的顾虑，引导看长远价值', type: 'I' },
        { text: '耐心倾听不反驳，先共情理解对方的担忧，再温和地逐一安抚说明', type: 'S' },
        { text: '冷静追问具体的质疑点，调出技术细节与客观证据进行严谨拆解', type: 'C' },
      ],
    },
    {
      id: 5,
      scenario: '【推进成交节奏】客户表示“内部还需要再讨论一下”，你通常会怎么做？',
      options: [
        { text: '直接询问决策卡点在哪里，约定明确的下一次拍板截止日期', type: 'D' },
        { text: '保持高频热情互动，通过微信或电话分享新动态维持热度', type: 'I' },
        { text: '尊重客户的思考节奏不强迫，定期发去贴心的关怀与补充参考资料', type: 'S' },
        { text: '整理一份详细的《决策评估清单》与风险对冲说明发给对方审阅', type: 'C' },
      ],
    },
    {
      id: 6,
      scenario: '【报价与价格谈判】当客户压价并表示“竞争对手比你们便宜 20%”时，你会如何应对？',
      options: [
        { text: '坚定守住底线，直截了当指出低价方案在核心结果上的致命短板', type: 'D' },
        { text: '通过强化双方合作愿景与附加增值体验，让客户觉得“跟对人更值”', type: 'I' },
        { text: '诚恳分析不同配置的服务保障差异，帮客户算清长期省心的账', type: 'S' },
        { text: '逐项拆解报价构成（TCO 总拥有成本），用明细数据证明性价比', type: 'C' },
      ],
    },
    {
      id: 7,
      scenario: '【销售个人优势】在复盘自己拿下的大单时，你认为最关键的制胜法宝通常是？',
      options: [
        { text: '目标感极强、推进果断，关键时刻敢于直接找最高决策人拍板', type: 'D' },
        { text: '极强的亲和力与人脉破冰能力，能迅速和关键人物打成一片', type: 'I' },
        { text: '极高的靠谱度与真诚度，让客户觉得把项目交给我非常放心', type: 'S' },
        { text: '深厚的专业功底与严谨方案，在技术与细节评估中完胜对手', type: 'C' },
      ],
    },
    {
      id: 8,
      scenario: '【跨部门内部协同】为了给客户争取特殊定制资源，你在公司内部协调研发或交付团队时倾向于？',
      options: [
        { text: '直接向负责人强调成单业绩与紧迫性，推动团队立刻拍板执行', type: 'D' },
        { text: '用热情和愿景鼓舞同事，靠良好的个人关系请大家帮忙支持', type: 'I' },
        { text: '提前沟通体谅同事的工作负荷，协商出双方都能接受的稳妥排期', type: 'S' },
        { text: '提交完整规范的需求文档与商业评估表，按流程申请立项审批', type: 'C' },
      ],
    },
    {
      id: 9,
      scenario: '【对待闲聊的态度】在正式商务会谈中，如果客户花很多时间聊个人爱好或行业八卦，你的感受是？',
      options: [
        { text: '内心容易感到不耐烦，会找机会把话题迅速拉回业务实质', type: 'D' },
        { text: '非常享受这种轻松氛围，认为建立个人友谊比单纯谈业务更重要', type: 'I' },
        { text: '愿意耐心陪伴倾听，顺着对方的节奏建立自然舒适的信任感', type: 'S' },
        { text: '感到有些不自在，更希望保持专业克制的职业边界，专注讨论事实', type: 'C' },
      ],
    },
    {
      id: 10,
      scenario: '【选择客户策略】面对陌生的行业标杆大客户（难啃的硬骨头），你的心态是？',
      options: [
        { text: '越有挑战越兴奋，把攻克硬骨头当作证明自身实力的战场', type: 'D' },
        { text: '喜欢结识新圈子里的关键人物，享受拓展影响力的社交过程', type: 'I' },
        { text: '更倾向于先从现有老客户转介绍或熟悉的细分领域稳步切入', type: 'S' },
        { text: '先花大量时间研究该企业的财报、组织架构与业务痛点再行动', type: 'C' },
      ],
    },
    {
      id: 11,
      scenario: '【应对突发危机】项目交付前夕突然出现技术故障，客户非常生气，你第一时间会？',
      options: [
        { text: '立刻接管现场指挥，要求技术团队立下军令状在最短时间内解决', type: 'D' },
        { text: '第一时间致电安抚客户情绪，用积极乐观的态度传递解决问题的信心', type: 'I' },
        { text: '诚恳致歉并表达对客户处境的感同身受，全程守在现场陪伴直到恢复', type: 'S' },
        { text: '迅速排查故障根因，出具一份严谨的事故分析与补救方案报告', type: 'C' },
      ],
    },
    {
      id: 12,
      scenario: '【CRM 与销售管理】对于日常填写 CRM 客户跟进记录和销售预测报表，你的真实习惯是？',
      options: [
        { text: '只填最核心的金额与预计成交时间，讨厌繁琐的文字录入', type: 'D' },
        { text: '喜欢口头向团队分享赢单故事，经常忘记及时更新系统细节', type: 'I' },
        { text: '按公司规定认真填写，保持稳定的跟进频率，不遗漏老客户回访', type: 'S' },
        { text: '记录极其详尽规范，每个阶段的接触人、异议点和下一步计划都清晰可查', type: 'C' },
      ],
    },
    {
      id: 13,
      scenario: '【面对犹豫不决的客户】遇到那种反复对比、迟迟不敢下决定的客户，你通常会？',
      options: [
        { text: '直言不讳指出拖延的机会成本，帮对方果断做二选一的决策', type: 'D' },
        { text: '分享其他客户合作后的喜悦成果，用感染力点燃对方的行动意愿', type: 'I' },
        { text: '提供分阶段试点或无忧售后承诺，消除对方害怕犯错的心理负担', type: 'S' },
        { text: '整理一份详尽的竞品参数与风险排查对比表，让数据帮他下决心', type: 'C' },
      ],
    },
    {
      id: 14,
      scenario: '【拜访前准备工作】去见一位关键决策人（EB）之前，你花精力最多的准备是？',
      options: [
        { text: '明确本次会谈必须拿到的底线承诺与下一步推进指令', type: 'D' },
        { text: '构思开场破冰故事与极具吸引力的合作愿景蓝图', type: 'I' },
        { text: '了解决策人的性格偏好与内部人际关系，避免沟通中冒犯对方', type: 'S' },
        { text: '核对所有产品数据、资质证明及可能被问到的技术细节答案', type: 'C' },
      ],
    },
    {
      id: 15,
      scenario: '【销售工作动力】在销售职业生涯中，什么最能让你产生强烈的成就感？',
      options: [
        { text: '拿下高难度大单、登上业绩榜首并拥有高度自主的掌控权', type: 'D' },
        { text: '获得客户和团队的高度赞赏，成为圈子里受欢迎的明星顾问', type: 'I' },
        { text: '与客户建立长达数年的深度信任，成为对方最信赖的长期伙伴', type: 'S' },
        { text: '设计出零瑕疵的复杂解决方案，被客户认可为顶尖行业专家', type: 'C' },
      ],
    },
    {
      id: 16,
      scenario: '【自我短板觉察】在高压冲刺季度业绩时，你最容易出现的沟通盲区是？',
      options: [
        { text: '说话过于直接强硬，忽略了客户的感受或下属的情绪', type: 'D' },
        { text: '承诺得过于乐观，后续细节落地跟进不够严谨', type: 'I' },
        { text: '为了维持表面和谐，在关键时刻不敢向客户提出强硬的成交要求', type: 'S' },
        { text: '过度纠结方案细节与完美度，导致推进速度偏慢错过窗口期', type: 'C' },
      ],
    },
  ],
  leadershipQuestions: [
    {
      id: 1,
      scenario: '【跨部门项目启动】主导一个跨部门重点项目时，你在首次启动会上的典型风格是？',
      options: [
        { text: '直奔主题明确里程碑、KPI 目标与责任人，要求各部门立刻领任务', type: 'D' },
        { text: '先点燃大家对项目愿景的热情，用轻松互动打破部门间的隔阂', type: 'I' },
        { text: '倾听各部门的实际困难与资源顾虑，确保大家在共识下平稳起步', type: 'S' },
        { text: '分发详尽的项目章程、职责矩阵（RACI）与风险评估表逐条对齐', type: 'C' },
      ],
    },
    {
      id: 2,
      scenario: '【会议陷入僵局】当两个业务部门在评审会上争执不下、会议效率低下时，你会？',
      options: [
        { text: '果断叫停无休止的争论，直接拍板做出决定并要求先执行看结果', type: 'D' },
        { text: '用幽默化解紧张气氛，引导大家跳出局部看共同的积极蓝图', type: 'I' },
        { text: '温和安抚双方情绪，充当桥梁寻找双方都能接受的折中平衡点', type: 'S' },
        { text: '要求双方拿出客观数据与事实依据，按评估标准逐项打分裁决', type: 'C' },
      ],
    },
    {
      id: 3,
      scenario: '【向上汇报沟通】向高层领导或董事会汇报工作进展时，你最习惯的方式是？',
      options: [
        { text: '结论先行、言简意赅，只讲核心结果、关键卡点及需要拍板的事项', type: 'D' },
        { text: '生动讲述团队亮点与创新突破，传递积极向上、充满干劲的状态', type: 'I' },
        { text: '客观稳健地汇报整体进度，重点说明团队稳定性与风险可控程度', type: 'S' },
        { text: '准备严谨详实的书面报告与数据图表，确保每个细节经得起追问', type: 'C' },
      ],
    },
    {
      id: 4,
      scenario: '【下属绩效辅导】当核心骨干近期工作状态下滑、连续出现失误时，你通常会？',
      options: [
        { text: '直接指出问题与差距底线，要求对方明确改进计划与完成时限', type: 'D' },
        { text: '先肯定对方的过往闪光点，通过正向激励重新唤醒他的自信与热情', type: 'I' },
        { text: '找个安静时间一对一耐心倾听，了解他是否遇到工作或生活上的难处', type: 'S' },
        { text: '客观复盘失误环节的具体原因，帮他梳理标准操作流程（SOP）', type: 'C' },
      ],
    },
    {
      id: 5,
      scenario: '【推动组织变革】公司要推行一套新的数字化工具或考核制度，一线员工有抵触情绪，你会？',
      options: [
        { text: '明确告知这是公司硬性战略决策，设定上线倒计时坚决推进落地', type: 'D' },
        { text: '树立首批标杆榜样并大力宣传成功故事，营造全员积极参与的氛围', type: 'I' },
        { text: '安排充足的过渡适应期与一对一辅导，消除大家害怕犯错的焦虑', type: 'S' },
        { text: '发布清晰的操作手册、常见问题解答（FAQ）与量化收益对比分析', type: 'C' },
      ],
    },
    {
      id: 6,
      scenario: '【日常时间与精力分配】在日常管理工作中，你最反感哪类情况？',
      options: [
        { text: '拖泥带水、光说不练、开半天会却没有任何行动结论', type: 'D' },
        { text: '气氛沉闷压抑、缺乏创意活力、人人只按死板条框办事', type: 'I' },
        { text: '朝令夕改、频繁制造突发危机、破坏团队原有的信任与和谐', type: 'S' },
        { text: '拍脑袋做决定、缺乏数据支撑、交付成果粗糙且漏洞百出', type: 'C' },
      ],
    },
    {
      id: 7,
      scenario: '【人才选拔与用人】在招聘或提拔关键岗位负责人时，你最看重候选人的哪项特质？',
      options: [
        { text: '强大的抗压能力、拿结果的魄力以及敢于啃硬骨头的冲劲', type: 'D' },
        { text: '出色的跨部门影响力、沟通感染力以及凝聚团队的正能量', type: 'I' },
        { text: '极高的责任心、情绪稳定性以及长期踏实耕耘的可靠度', type: 'S' },
        { text: '深厚的专业壁垒、严谨的逻辑思维以及对工作质量的极致追求', type: 'C' },
      ],
    },
    {
      id: 8,
      scenario: '【培训与人才培养】在规划团队或企业年度人才培养项目时，你最关注什么？',
      options: [
        { text: '培训能否直接解决业务痛点、快速提升业绩产出与投入产出比', type: 'D' },
        { text: '工作坊形式是否生动有趣、互动性强，能否激发学员的参与热情', type: 'I' },
        { text: '课程内容是否贴合团队实际节奏，训后是否有持续陪伴与平稳转化', type: 'S' },
        { text: '能力模型是否科学系统、评估工具是否有信效度、转化指标是否可量化', type: 'C' },
      ],
    },
    {
      id: 9,
      scenario: '【面对突发性危机】业务线上突然出现重大客诉或交付事故，你的第一反应是？',
      options: [
        { text: '立刻接管指挥权，迅速调动资源止损，要求团队立下军令状解决', type: 'D' },
        { text: '第一时间稳定军心与客户情绪，用积极乐观的姿态传递解决信心', type: 'I' },
        { text: '诚恳安抚受影响的同事与客户，陪伴一线团队共同扛过压力期', type: 'S' },
        { text: '迅速锁定故障根因，制定严谨的排查清单与防复发制度规范', type: 'C' },
      ],
    },
    {
      id: 10,
      scenario: '【授权与过程管理】把一项重要任务交给下属负责后，你的跟进习惯是？',
      options: [
        { text: '只盯最终结果和关键时间节点，过程放手让对方自己想办法搞定', type: 'D' },
        { text: '经常口头鼓励和头脑风暴，喜欢听对方分享新的创意进展', type: 'I' },
        { text: '保持定期温和的沟通，随时询问是否需要提供支持与资源协调', type: 'S' },
        { text: '建立明确的阶段检查点与质量验收标准，逐项核对执行细节', type: 'C' },
      ],
    },
    {
      id: 11,
      scenario: '【团队氛围营造】在团队团建或非正式交流场合中，你通常扮演什么角色？',
      options: [
        { text: '喜欢组织有竞争性的挑战活动，即使休闲也带着赢的劲头', type: 'D' },
        { text: '天生的气氛担当，主动招呼大家聊天互动，让每个人都融入进来', type: 'I' },
        { text: '安静友善的倾听者，细心照顾到角落里比较内向的同事感受', type: 'S' },
        { text: '偏爱小范围深度交流，对过于喧闹的游戏环节保持礼貌克制', type: 'C' },
      ],
    },
    {
      id: 12,
      scenario: '【做出重大决策前】面临一个投入较大、存在一定不确定性的新业务方案时，你会？',
      options: [
        { text: '快速评估核心收益后果断拍板，边干边调整，绝不坐失良机', type: 'D' },
        { text: '和核心伙伴碰撞灵感，凭直觉和对趋势的敏锐判断大胆尝试', type: 'I' },
        { text: '充分征求核心骨干的意见，选择风险可控、稳扎稳打的推进路径', type: 'S' },
        { text: '做足市场调研、财务测算与极端情景推演，确认无误后再决策', type: 'C' },
      ],
    },
    {
      id: 13,
      scenario: '【面对不同意见】当同事或下属在公开场合直接质疑你的方案有漏洞时，你会？',
      options: [
        { text: '直接反问对方的替代方案是什么，用结果和实力证明自己的判断', type: 'D' },
        { text: '保持开放大度的姿态，顺势邀请大家一起头脑风暴优化想法', type: 'I' },
        { text: '耐心听完对方的顾虑，感谢他的提醒并温和解释初衷以维护信任', type: 'S' },
        { text: '冷静核对对方提出的数据与逻辑漏洞，客观修正不严谨之处', type: 'C' },
      ],
    },
    {
      id: 14,
      scenario: '【工作驱动力来源】在职场中，什么最能让你产生强烈的成就感？',
      options: [
        { text: '带领团队打赢硬仗、超越业绩目标并拥有充分的决策自主权', type: 'D' },
        { text: '获得跨部门同事与上级的高度认可，成为组织中有影响力的核心人物', type: 'I' },
        { text: '打造出一支互相信任、凝聚力极强且人员稳定的高绩效团队', type: 'S' },
        { text: '建立起一套严谨高效、零差错的专业体系或行业标杆实践', type: 'C' },
      ],
    },
    {
      id: 15,
      scenario: '【协作偏好】你最欣赏哪一类工作搭档？',
      options: [
        { text: '反应敏捷、说话直截了当、执行力超强且从不推诿的搭档', type: 'D' },
        { text: '思维活跃、乐观热情、善于沟通协调且充满正能量的搭档', type: 'I' },
        { text: '真诚踏实、善于倾听、情绪稳定且关键时刻靠得住的搭档', type: 'S' },
        { text: '专业严谨、逻辑清晰、注重细节且做事有条不紊的搭档', type: 'C' },
      ],
    },
    {
      id: 16,
      scenario: '【压力下的自我觉察】当工作负荷超载、季度考核压力极大时，你最容易出现的表现是？',
      options: [
        { text: '语气变得急躁强硬，对他人缺乏耐心，容易给人压迫感', type: 'D' },
        { text: '容易同时开启太多新想法，导致精力分散、细节落实不够扎实', type: 'I' },
        { text: '把压力闷在心里独自承担，为了不伤和气而勉强答应过多要求', type: 'S' },
        { text: '变得过于挑剔和保守，反复纠结细节导致决策与行动变慢', type: 'C' },
      ],
    },
  ],
  salesMeta: {
    D: {
      name: '掌控结果型 (D)',
      badge: '快节奏 · 结果导向 · 决断力强',
      summary: '你在销售中目标极其明确，擅长直击核心商业价值，不惧怕客户的强硬挑战，在推进大单拍板和突破决策僵局方面具备天然优势。',
      priorities: ['聚焦最终结果与 ROI 回报', '快速推进销售进程与行动', '展现驾驭复杂局面的胜任力'],
      blindSpots: [
        '面对注重人情关系的客户（I / S 型）时，过快切入业务容易显得生硬或缺乏温度。',
        '在客户尚未充分消化细节前急于施压成交，可能引发严谨型（C 型）客户的防御心理。',
      ],
    },
    I: {
      name: '热情影响型 (I)',
      badge: '快节奏 · 感染力强 · 关系破冰',
      summary: '你拥有极强的社交感染力与乐观能量，擅长在短时间内打破陌生壁垒、点燃客户对合作愿景的兴奋感，是天生的关系拓展与高层破冰高手。',
      priorities: ['激发客户对方案的热情与愿景', '建立友好互信的个人连接', '保持高能量的快速行动节奏'],
      blindSpots: [
        '面对高度理性、只看数据证据的采购或技术决策人（C / DC 型）时，过度热情易被视为“不够务实”。',
        '承诺愿景后若缺乏严谨的细节清单与交付跟进，容易在复购阶段受损。',
      ],
    },
    S: {
      name: '诚意沉稳型 (S)',
      badge: '稳节奏 · 深度倾听 · 长期信赖',
      summary: '你真诚谦和、极富同理心，擅长通过耐心倾听挖掘客户的真实顾虑，能给决策链中的保守派带来极强的安全感，在存量深耕与大客户维系上表现卓越。',
      priorities: ['传递真诚可靠的服务诚意', '建立稳固持久的信任关系', '确保合作方案的可信性与低风险'],
      blindSpots: [
        '面对快节奏、讲究效率的强势买家（D 型）时，铺垫过长容易让对方感到缺乏紧迫感。',
        '因顾虑破坏和谐关系，在临门一脚时往往不够果断，容易被拖入漫长的“再考虑一下”。',
      ],
    },
    C: {
      name: '质量严谨型 (C)',
      badge: '稳节奏 · 数据实证 · 专家权威',
      summary: '你逻辑严密、注重细节与交付品质，习惯用客观数据和实证案例支撑每一个商业主张，在复杂技术型 B2B 销售与标书方案评估中极具权威说服力。',
      priorities: ['确保方案与交付的高品质标准', '用数据与专业胜任力建立权威', '提供零隐患的可信性保障'],
      blindSpots: [
        '在初次沟通时呈现过多技术细节，容易让只关心核心结果的买家（D / I 型）失去耐心。',
        '过度谨慎与分析可能延缓报单和逼单节奏，让竞争对手抢占先机。',
      ],
    },
  },
  leadershipMeta: {
    D: {
      name: '掌控果断型 (D)',
      badge: '快节奏 · 结果导向 · 推动力强',
      summary: '你在管理与协作中目标感极强，敢于直面冲突与复杂挑战，擅长在关键时刻快速拍板定调，是推动组织变革与攻坚克难的核心引擎。',
      priorities: ['聚焦业务结果与目标达成', '高效决策与果断行动', '勇于承担责任并打破僵局'],
      blindSpots: [
        '在高压推进任务时容易忽略团队成员的感受，使下属或协作部门感到压迫。',
        '若未充分解释背景逻辑就下达指令，容易引发严谨型（C 型）同事的质疑。',
      ],
    },
    I: {
      name: '热情影响型 (I)',
      badge: '快节奏 · 凝聚人心 · 愿景驱动',
      summary: '你极具感染力与表达魅力，擅长打破跨部门墙、用积极愿景点燃团队士气，在营造开放创新氛围与促成多方共识方面优势显著。',
      priorities: ['激发团队热情与积极氛围', '建立广泛的跨部门信任网络', '推动开放协作与创新突破'],
      blindSpots: [
        '在头脑风暴后若缺乏严谨的 SOP 与里程碑追踪，容易出现落地细节疏漏。',
        '面对内敛务实的同事（C / S 型）时，过快的节奏与过多的社交热情可能让对方无所适从。',
      ],
    },
    S: {
      name: '诚意沉稳型 (S)',
      badge: '稳节奏 · 深度倾听 · 团队黏合剂',
      summary: '你温和包容、耐心可靠，是团队中最值得信赖的稳定器，擅长倾听多方声音、化解潜在人际摩擦，确保组织在变革中保持高度凝聚力。',
      priorities: ['维护团队和谐与心理安全感', '提供持续稳定的支持与陪伴', '确保流程平稳过渡与可靠执行'],
      blindSpots: [
        '为避免正面冲突，在面对低绩效行为或跨部门推诿时往往过于宽容，延误最佳干预期。',
        '在面对急需快速转型的业务挑战时，对变化的谨慎态度可能显得推进偏慢。',
      ],
    },
    C: {
      name: '质量严谨型 (C)',
      badge: '稳节奏 · 逻辑缜密 · 标准把关',
      summary: '你善于系统思考与数据分析，注重规则、流程与交付品质，能够在项目早期敏锐识别潜在风险，为组织建立高标准的专业护城河。',
      priorities: ['坚持高质量与高专业标准', '用客观数据与逻辑支撑决策', '建立规范透明的风险防控体系'],
      blindSpots: [
        '过度追求方案零瑕疵可能拉长决策周期，影响团队对市场变化的敏捷响应。',
        '在反馈问题时若过于直接指出缺陷而缺乏正向鼓励，容易挫伤团队积极性。',
      ],
    },
  },
  salesPlaybook: [
    {
      label: '掌控型买家 (D) · 要结果、怕浪费时间',
      cues: '说话直接、打断寒暄、频繁看表、直问“最终能省多少钱/提升多少效率”。',
      strategy: '结论先行，3 分钟内给出核心 ROI 摘要与 2 个清晰选项；展现专业自信，不纠缠细枝末节。',
    },
    {
      label: '影响型买家 (I) · 重感觉、爱创新、讲交情',
      cues: '热情健谈、爱聊行业趋势与个人故事、对枯燥参数表容易走神。',
      strategy: '先建立轻松友好的个人连接，用标杆客户故事与创新亮点点燃其兴奋感，再简明敲定下一步。',
    },
    {
      label: '沉稳型买家 (S) · 求稳妥、怕担责、重真诚',
      cues: '语速温和、善于倾听、反复确认“实施会不会影响现有团队、售后谁来负责”。',
      strategy: '放慢节奏真诚倾听，重点展示平滑过渡方案、售后服务承诺与同行业稳健落地案例。',
    },
    {
      label: '严谨型买家 (C) · 抠细节、重逻辑、持怀疑态度',
      cues: '表情克制、追问技术参数与合同条款、对任何夸大宣传本能反感。',
      strategy: '用详实数据、测试报告与对比矩阵说话，不催促拍板，给足其独立分析验证的时间与材料。',
    },
  ],
  leadershipPlaybook: [
    {
      label: '掌控型搭档/下属 (D) · 爱挑战、重授权、看结果',
      cues: '说话直率、喜欢主导讨论、对繁琐汇报流程不耐烦、渴望自主空间。',
      strategy: '明确目标底线与授权边界后放手让其发挥；沟通时结论先行，用业绩与结果给予认可。',
    },
    {
      label: '影响型搭档/下属 (I) · 爱表达、重认可、喜互动',
      cues: '创意多、爱分享、需要公开表扬与社交激励、但容易遗漏书面细节。',
      strategy: '给予公开肯定与展示舞台，在头脑风暴后帮其把创意拆解为可追踪的行动清单。',
    },
    {
      label: '沉稳型搭档/下属 (S) · 重公平、求稳定、怕突变',
      cues: '踏实肯干、不爱抢风头、遇到突发变动或强硬批评时容易沉默退缩。',
      strategy: '一对一真诚沟通，提前预告变化原因并提供清晰支持路径，认可其长期稳定的贡献。',
    },
    {
      label: '严谨型搭档/下属 (C) · 讲逻辑、重细节、求精准',
      cues: '喜欢追问“为什么”、注重制度依据、对模糊指令或情绪化动员持怀疑态度。',
      strategy: '布置任务时提供清晰标准与背景数据，尊重其专业判断，给予充足时间独立打磨方案。',
    },
  ],
};

const EN_BUNDLE: AssessmentLocaleBundle = {
  ui: {
    pageTitleSales: 'B2B Sales Behavioral Style Assessment (DISC)',
    pageTitleLead: 'Leadership & Workplace Communication Assessment (DISC)',
    badgeSales: 'B2B SALES EDITION · 16 SCENARIOS · ~3 MIN',
    badgeLead: 'LEADERSHIP & HR EDITION · 16 SCENARIOS · ~3 MIN',
    shareQr: '📱 Share QR Code →',
    heroTitleSales: 'Discover Your B2B Sales & Executive Closing Style (DISC)',
    heroTitleLead: 'Discover Your Leadership & Cross-Team Collaboration Style (DISC)',
    heroDescSales: 'No invite code required. Enter your name and work email to start immediately. Based on real B2B discovery, objection handling, and negotiation scenarios, receive your personalized profile and D / I / S / C buyer playbook.',
    heroDescLead: 'No invite code required. Enter your name and work email to start immediately. Based on real cross-functional project, coaching, and decision-making scenarios, receive your profile and D / I / S / C team collaboration guide.',
    nameLabel: 'Your Name',
    namePlaceholder: 'e.g., Alex Morgan',
    emailLabel: 'Work Email (for report & toolkit delivery)',
    emailPlaceholder: 'name@company.com',
    industryLabel: 'Industry',
    industryPlaceholder: 'e.g., Enterprise SaaS / Manufacturing / Healthcare',
    roleLabel: 'Job Title / Role',
    rolePlaceholder: 'e.g., VP of Sales / L&D Director / HRBP',
    startBtn: 'Start 3-Minute Free Assessment →',
    introError: 'Please complete your name, valid work email, industry, and job title.',
    respondentLabel: 'Respondent: ',
    progressTpl: 'Completed {done} / {total}',
    qIndexTpl: 'Question {idx} of {total}',
    submitBtn: 'Generate My Personalized DISC Profile',
    quizErrorTpl: 'Please answer all remaining {left} scenario questions before generating your report.',
    dominantLabel: 'Your Primary Behavioral Style: ',
    metaTpl: 'Respondent: {name} ({email}) · Profile Code: {code}',
    hybridTpl: '{primary} · with {second} tendencies',
    typeLabels: { D: 'D Dominance', I: 'I Influence', S: 'S Steadiness', C: 'C Conscientiousness' },
    advTitleSales: '✅ Your Core Sales Priorities & Deal Strengths',
    advTitleLead: '✅ Your Core Leadership Priorities & Team Strengths',
    blindTitle: '⚠️ Cross-Style Blind Spots & Watchouts',
    playbookTitleSales: 'Field Playbook: How to Adapt to D, I, S, and C Buyers',
    playbookTitleLead: 'Field Playbook: How to Align with D, I, S, and C Colleagues',
    playbookSubSales: 'Before meeting Economic Buyers or technical evaluators, adjust your pitch using these cues:',
    playbookSubLead: 'Before 1-on-1 coaching, project reviews, or workshops, tailor your communication approach:',
    cuePrefix: 'Observable Cues: ',
    stratPrefixSales: 'Closing Strategy: ',
    stratPrefixLead: 'Collaboration Strategy: ',
    ctaBadge: 'Workshops & Team Diagnostics',
    ctaTitleSales: 'Want Full-Team Sales Profiling & Executive Account Mapping Workshops?',
    ctaTitleLead: 'Want Organizational Alignment Diagnostics & Leadership Workshops?',
    ctaDesc: 'Your profile has been recorded. Explore our practical playbooks or contact our advisory team for customized workshops.',
    ctaExploreBtn: 'Explore Playbooks & Tools →',
    ctaRetakeBtn: 'Retake Assessment',
  },
  salesQuestions: [
    {
      id: 1,
      scenario: '[First Call Opening] When meeting a senior procurement director for the first time, how do you typically open?',
      options: [
        { text: 'Keep small talk brief and state the exact business objective for the meeting right away', type: 'D' },
        { text: 'Warm up the room with humor, industry stories, or shared connections to build rapport', type: 'I' },
        { text: 'Adopt a sincere, humble tone and listen carefully to their current situation and pace', type: 'S' },
        { text: 'Present a structured agenda and industry benchmark data to guide the discussion logically', type: 'C' },
      ],
    },
    {
      id: 2,
      scenario: '[Discovery Phase] When uncovering client pain points, which information matters most to you?',
      options: [
        { text: 'The most urgent bottleneck to solve and the executive deadline for signing off', type: 'D' },
        { text: 'The team’s excitement for change and how this project makes the champion shine', type: 'I' },
        { text: 'How current issues affect daily operations and how the team prefers a smooth transition', type: 'S' },
        { text: 'Exact technical specs, budget breakdown, defect metrics, and acceptance criteria', type: 'C' },
      ],
    },
    {
      id: 3,
      scenario: '[Executive Pitch] When presenting a solution to a buying committee, what is your natural style?',
      options: [
        { text: 'Lead with the bottom line, focusing sharply on ROI and measurable business outcomes', type: 'D' },
        { text: 'Deliver with high energy and storytelling, painting an inspiring vision of success', type: 'I' },
        { text: 'Speak calmly and sincerely, emphasizing low risk, reliability, and hands-on support', type: 'S' },
        { text: 'Provide rigorous logic, comparison matrices, and documented proof for every claim', type: 'C' },
      ],
    },
    {
      id: 4,
      scenario: '[Handling Objections] When a buyer challenges "Your solution won’t solve our core issue," what is your first reaction?',
      options: [
        { text: 'Confront the challenge directly and cite your strongest benchmark result immediately', type: 'D' },
        { text: 'Stay upbeat and confident, reframing toward long-term possibilities and momentum', type: 'I' },
        { text: 'Listen patiently without interrupting, validate their concern, and reassure step by step', type: 'S' },
        { text: 'Ask calmly for the exact gap and walk through technical evidence to resolve it', type: 'C' },
      ],
    },
    {
      id: 5,
      scenario: '[Advancing the Deal] When a prospect says "We need more time to discuss internally," what do you usually do?',
      options: [
        { text: 'Pinpoint the exact decision blocker and lock in a firm follow-up deadline', type: 'D' },
        { text: 'Maintain energetic touchpoints by sharing fresh wins and keeping enthusiasm high', type: 'I' },
        { text: 'Respect their decision pace without pressure while offering supportive check-ins', type: 'S' },
        { text: 'Send a structured Decision Evaluation Checklist and risk-mitigation brief', type: 'C' },
      ],
    },
    {
      id: 6,
      scenario: '[Price Negotiation] When a buyer pushes back saying "Your competitor is 20% cheaper," how do you respond?',
      options: [
        { text: 'Hold firm and point out directly where the cheaper option fails on critical results', type: 'D' },
        { text: 'Reinforce partnership chemistry and added value so they feel working with you wins', type: 'I' },
        { text: 'Walk through service guarantees sincerely to show long-term peace of mind', type: 'S' },
        { text: 'Break down Total Cost of Ownership (TCO) line by line with hard numbers', type: 'C' },
      ],
    },
    {
      id: 7,
      scenario: '[Winning Edge] Looking back at major deals you closed, what was usually your decisive advantage?',
      options: [
        { text: 'Relentless focus on results and courage to engage the top Economic Buyer directly', type: 'D' },
        { text: 'Natural charisma and networking ability to win over key influencers quickly', type: 'I' },
        { text: 'Deep trustworthiness and sincerity that made buyers feel completely safe', type: 'S' },
        { text: 'Command of technical details and airtight proposals that outclassed rivals', type: 'C' },
      ],
    },
    {
      id: 8,
      scenario: '[Internal Alignment] When securing custom delivery resources internally for a key account, you tend to:',
      options: [
        { text: 'Highlight revenue urgency to department heads and push for immediate commitment', type: 'D' },
        { text: 'Rally colleagues with enthusiasm and rely on strong personal relationships', type: 'I' },
        { text: 'Coordinate early, respecting team workload to agree on a realistic schedule', type: 'S' },
        { text: 'Submit a complete requirements spec and business case through formal review', type: 'C' },
      ],
    },
    {
      id: 9,
      scenario: '[Small Talk] During a formal sales meeting, if a client spends 20 minutes on hobbies or casual chat, you feel:',
      options: [
        { text: 'Impatient inside, looking for the earliest opening to steer back to business', type: 'D' },
        { text: 'Energized, believing personal friendship is the real foundation of business', type: 'I' },
        { text: 'Comfortable listening patiently at their pace to build genuine trust', type: 'S' },
        { text: 'Slightly guarded, preferring professional boundaries and fact-based discussion', type: 'C' },
      ],
    },
    {
      id: 10,
      scenario: '[Account Targeting] When approaching a tough flagship enterprise account, your mindset is:',
      options: [
        { text: 'The tougher the challenge, the stronger my drive to conquer and win', type: 'D' },
        { text: 'Excited to meet new executive circles and expand my social influence', type: 'I' },
        { text: 'Prefer entering steadily via warm referrals or familiar industry segments', type: 'S' },
        { text: 'Research annual reports, org charts, and technical gaps thoroughly first', type: 'C' },
      ],
    },
    {
      id: 11,
      scenario: '[Crisis Response] Right before go-live, a technical glitch upsets the client. Your immediate move is:',
      options: [
        { text: 'Take command immediately and demand a rapid-response fix from engineering', type: 'D' },
        { text: 'Call the client right away to calm emotions and project upbeat confidence', type: 'I' },
        { text: 'Apologize sincerely, empathize with their stress, and stay on-site until resolved', type: 'S' },
        { text: 'Isolate the root cause and issue a rigorous incident analysis and remediation plan', type: 'C' },
      ],
    },
    {
      id: 12,
      scenario: '[CRM & Forecasting] Regarding daily CRM updates and pipeline forecasting, your real habit is:',
      options: [
        { text: 'Log only deal size and close date; dislike tedious administrative typing', type: 'D' },
        { text: 'Share deal wins verbally with the team, often updating CRM details later', type: 'I' },
        { text: 'Update records consistently and maintain steady follow-up cadences', type: 'S' },
        { text: 'Maintain comprehensive, structured notes on every stakeholder and objection', type: 'C' },
      ],
    },
    {
      id: 13,
      scenario: '[Indecisive Buyers] When a prospect keeps comparing options and hesitates to commit, you usually:',
      options: [
        { text: 'Point out the cost of delay bluntly and help them make a clear binary choice', type: 'D' },
        { text: 'Share inspiring client success stories to spark excitement and momentum', type: 'I' },
        { text: 'Offer a phased pilot or service guarantee to remove fear of making a mistake', type: 'S' },
        { text: 'Provide a detailed side-by-side comparison table so facts guide their decision', type: 'C' },
      ],
    },
    {
      id: 14,
      scenario: '[Pre-Call Prep] Before meeting a key Economic Buyer, where do you invest the most preparation?',
      options: [
        { text: 'Defining the exact commitment and next step I must walk out with', type: 'D' },
        { text: 'Crafting an engaging opening story and compelling future vision', type: 'I' },
        { text: 'Understanding stakeholder dynamics and preferences to avoid friction', type: 'S' },
        { text: 'Verifying every product metric, compliance proof, and technical answer', type: 'C' },
      ],
    },
    {
      id: 15,
      scenario: '[Sales Motivation] What gives you the deepest sense of achievement in your sales career?',
      options: [
        { text: 'Winning high-stakes deals, topping the leaderboard, and owning autonomy', type: 'D' },
        { text: 'Being recognized as a charismatic, well-connected star advisor', type: 'I' },
        { text: 'Building multi-year partnerships where clients rely on me completely', type: 'S' },
        { text: 'Architecting flawless complex solutions recognized as industry benchmarks', type: 'C' },
      ],
    },
    {
      id: 16,
      scenario: '[Self-Awareness] Under intense end-of-quarter quota pressure, your most likely blind spot is:',
      options: [
        { text: 'Coming across too blunt or forceful, overlooking emotional nuances', type: 'D' },
        { text: 'Over-promising optimistically while missing follow-through details', type: 'I' },
        { text: 'Avoiding tough closing asks in order to preserve surface harmony', type: 'S' },
        { text: 'Over-analyzing proposal perfection and slowing down deal velocity', type: 'C' },
      ],
    },
  ],
  leadershipQuestions: [
    {
      id: 1,
      scenario: '[Project Kickoff] When leading a cross-functional initiative, how do you run the kickoff meeting?',
      options: [
        { text: 'Focus immediately on milestones, KPIs, and owners so teams start executing fast', type: 'D' },
        { text: 'Energize everyone around the shared vision and use interactive icebreakers', type: 'I' },
        { text: 'Listen to each team’s constraints and build consensus for a steady rollout', type: 'S' },
        { text: 'Walk through a detailed project charter, RACI matrix, and risk register', type: 'C' },
      ],
    },
    {
      id: 2,
      scenario: '[Meeting Deadlock] When two departments argue endlessly in a review meeting, you typically:',
      options: [
        { text: 'Cut off circular debate, make a decisive call, and test results in action', type: 'D' },
        { text: 'Use humor to defuse tension and refocus everyone on the bigger picture', type: 'I' },
        { text: 'Mediate calmly between both sides to find a balanced, acceptable compromise', type: 'S' },
        { text: 'Ask both sides for hard data and evaluate options against objective criteria', type: 'C' },
      ],
    },
    {
      id: 3,
      scenario: '[Executive Reporting] When updating senior leadership on progress, your preferred approach is:',
      options: [
        { text: 'Bottom-line first: key outcomes, critical blockers, and decisions needed', type: 'D' },
        { text: 'Highlight team wins, breakthroughs, and positive momentum enthusiastically', type: 'I' },
        { text: 'Provide a steady, balanced status update emphasizing team stability and safety', type: 'S' },
        { text: 'Deliver a thorough written report with accurate metrics ready for deep scrutiny', type: 'C' },
      ],
    },
    {
      id: 4,
      scenario: '[Performance Coaching] When a key team member’s performance slips repeatedly, you usually:',
      options: [
        { text: 'Address the gap directly and set clear expectations with firm deadlines', type: 'D' },
        { text: 'Affirm their strengths first and re-ignite their confidence and motivation', type: 'I' },
        { text: 'Hold a private, empathetic 1-on-1 to understand underlying challenges', type: 'S' },
        { text: 'Analyze root causes objectively and clarify Standard Operating Procedures', type: 'C' },
      ],
    },
    {
      id: 5,
      scenario: '[Change Management] When rolling out a new tool or policy that faces staff resistance, you:',
      options: [
        { text: 'Communicate the strategic mandate clearly and enforce go-live timelines', type: 'D' },
        { text: 'Spotlight early champions and celebrate quick wins to build excitement', type: 'I' },
        { text: 'Provide a generous transition window and 1-on-1 support to ease anxiety', type: 'S' },
        { text: 'Publish clear manuals, FAQs, and quantified ROI comparisons', type: 'C' },
      ],
    },
    {
      id: 6,
      scenario: '[Workplace Frustrations] Which behavior frustrates you most in daily organizational work?',
      options: [
        { text: 'Indecision, endless meetings, and talk without concrete execution', type: 'D' },
        { text: 'Rigid bureaucracy, low energy, and resistance to fresh ideas', type: 'I' },
        { text: 'Constant last-minute pivots that disrupt trust and team harmony', type: 'S' },
        { text: 'Gut-feel decisions without data and sloppy, error-prone deliverables', type: 'C' },
      ],
    },
    {
      id: 7,
      scenario: '[Talent Selection] When hiring or promoting a team lead, which trait do you value highest?',
      options: [
        { text: 'Resilience under pressure and relentless drive to deliver results', type: 'D' },
        { text: 'Cross-functional influence, communication charisma, and team energy', type: 'I' },
        { text: 'Dependability, emotional steadiness, and long-term loyalty', type: 'S' },
        { text: 'Deep domain expertise, analytical rigor, and high quality standards', type: 'C' },
      ],
    },
    {
      id: 8,
      scenario: '[L&D Planning] When designing annual training programs, what is your top priority?',
      options: [
        { text: 'Direct business impact, faster execution, and measurable ROI', type: 'D' },
        { text: 'Engaging, interactive workshops that spark learner enthusiasm', type: 'I' },
        { text: 'Practical pacing with sustained post-training coaching and support', type: 'S' },
        { text: 'Validated competency models and quantifiable behavior transfer metrics', type: 'C' },
      ],
    },
    {
      id: 9,
      scenario: '[Operational Crisis] When a major customer escalation or outage hits, your immediate reaction is:',
      options: [
        { text: 'Take charge immediately, mobilize resources, and drive rapid containment', type: 'D' },
        { text: 'Reassure stakeholders with calm optimism and rally team morale', type: 'I' },
        { text: 'Support frontline staff empathetically and stand with them through recovery', type: 'S' },
        { text: 'Diagnose the exact root cause and establish preventive safeguards', type: 'C' },
      ],
    },
    {
      id: 10,
      scenario: '[Delegation Style] After delegating an important assignment, how do you typically follow up?',
      options: [
        { text: 'Track final outcomes and deadlines while giving full autonomy on how', type: 'D' },
        { text: 'Check in informally with encouragement and brainstorm fresh angles', type: 'I' },
        { text: 'Offer steady, supportive check-ins to remove obstacles when needed', type: 'S' },
        { text: 'Set clear milestone checkpoints and verify quality against standards', type: 'C' },
      ],
    },
    {
      id: 11,
      scenario: '[Team Culture] In informal team gatherings or offsites, what role do you naturally play?',
      options: [
        { text: 'Organize competitive challenges with a strong drive to win', type: 'D' },
        { text: 'Energize the room, spark conversations, and connect everyone', type: 'I' },
        { text: 'Listen warmly and ensure quieter colleagues feel included', type: 'S' },
        { text: 'Prefer thoughtful small-group conversations over loud activities', type: 'C' },
      ],
    },
    {
      id: 12,
      scenario: '[Strategic Decisions] Facing a high-investment initiative with uncertainty, you tend to:',
      options: [
        { text: 'Assess upside quickly, decide boldly, and adjust course in motion', type: 'D' },
        { text: 'Brainstorm with trusted peers and act on trend intuition and vision', type: 'I' },
        { text: 'Consult key stakeholders to choose a lower-risk, steady rollout path', type: 'S' },
        { text: 'Run thorough financial modeling and scenario stress-tests before committing', type: 'C' },
      ],
    },
    {
      id: 13,
      scenario: '[Handling Pushback] When a colleague publicly questions a flaw in your proposal, you:',
      options: [
        { text: 'Ask directly for their better alternative and defend your logic firmly', type: 'D' },
        { text: 'Stay open and invite the group to brainstorm improvements together', type: 'I' },
        { text: 'Listen patiently, thank them for raising it, and clarify intent calmly', type: 'S' },
        { text: 'Examine the data objectively and refine any genuine technical gap', type: 'C' },
      ],
    },
    {
      id: 14,
      scenario: '[Career Fulfillment] What brings you the greatest satisfaction in leadership and HR work?',
      options: [
        { text: 'Winning tough battles, beating targets, and having decision authority', type: 'D' },
        { text: 'Being a recognized catalyst who inspires people across the organization', type: 'I' },
        { text: 'Building a cohesive, high-trust team with strong retention and morale', type: 'S' },
        { text: 'Establishing rigorous, error-free systems and best-in-class standards', type: 'C' },
      ],
    },
    {
      id: 15,
      scenario: '[Ideal Collaborator] Which type of work partner do you appreciate most?',
      options: [
        { text: 'Fast-moving, direct, accountable partners who execute without excuses', type: 'D' },
        { text: 'Creative, enthusiastic, communicative partners who bring positive energy', type: 'I' },
        { text: 'Sincere, steady, dependable partners who stay calm under pressure', type: 'S' },
        { text: 'Analytical, thorough, detail-oriented partners who ensure accuracy', type: 'C' },
      ],
    },
    {
      id: 16,
      scenario: '[Stress Blind Spot] Under heavy quarterly workload pressure, you are most likely to:',
      options: [
        { text: 'Sound overly abrupt or impatient, creating tension for others', type: 'D' },
        { text: 'Juggle too many ideas at once and miss follow-through details', type: 'I' },
        { text: 'Absorb stress quietly and over-commit to avoid conflict', type: 'S' },
        { text: 'Become overly critical or cautious, slowing down team decisions', type: 'C' },
      ],
    },
  ],
  salesMeta: {
    D: {
      name: 'Dominance (D) · Results Driver',
      badge: 'Fast-Paced · Results-Focused · Decisive',
      summary: 'You bring sharp goal clarity and courage to complex sales, cutting straight to business ROI and driving stalled executive decisions across the finish line.',
      priorities: ['Delivering measurable ROI and results', 'Driving fast momentum and action', 'Demonstrating executive competence'],
      blindSpots: [
        'Moving straight to business with relationship-driven buyers (I / S) can feel overly abrupt.',
        'Pushing hard to close before analytical buyers (C) review details may trigger resistance.',
      ],
    },
    I: {
      name: 'Influence (I) · Enthusiastic Connector',
      badge: 'Fast-Paced · Charismatic · Relationship Builder',
      summary: 'You excel at breaking the ice with new stakeholders, sparking excitement around future possibilities, and building warm executive sponsorship.',
      priorities: ['Generating enthusiasm and vision', 'Building warm personal relationships', 'Maintaining energetic deal momentum'],
      blindSpots: [
        'Over-relying on enthusiasm with skeptical, data-driven buyers (C / DC) may seem light on substance.',
        'Visionary promises need disciplined follow-through checklists to protect repeat business.',
      ],
    },
    S: {
      name: 'Steadiness (S) · Sincere Advisor',
      badge: 'Measured Pace · Empathetic Listener · High Trust',
      summary: 'You build deep, lasting client trust through sincere listening and dependable follow-through, reassuring risk-averse stakeholders throughout implementation.',
      priorities: ['Demonstrating genuine sincerity', 'Building stable, long-term trust', 'Ensuring low-risk reliability'],
      blindSpots: [
        'Taking too much time warming up with fast-paced buyers (D) can feel lacking in urgency.',
        'Hesitating to ask directly for the order to preserve harmony can prolong sales cycles.',
      ],
    },
    C: {
      name: 'Conscientiousness (C) · Analytical Specialist',
      badge: 'Measured Pace · Data-Driven · Quality Authority',
      summary: 'You persuade through precision, evidence, and technical mastery, earning high credibility in complex B2B evaluations and RFP processes.',
      priorities: ['Ensuring superior solution quality', 'Proving competence with data and facts', 'Eliminating post-sale risk'],
      blindSpots: [
        'Sharing excessive technical detail early can lose big-picture buyers (D / I).',
        'Over-analyzing edge cases can delay proposals and let faster competitors step in.',
      ],
    },
  },
  leadershipMeta: {
    D: {
      name: 'Dominance (D) · Decisive Leader',
      badge: 'Fast-Paced · Results-Oriented · Bold',
      summary: 'You thrive on tough organizational challenges, make rapid calls under pressure, and keep teams focused on bottom-line execution.',
      priorities: ['Driving bottom-line results', 'Taking decisive action', 'Overcoming obstacles with authority'],
      blindSpots: [
        'Direct urgency under pressure can feel intimidating to quieter team members.',
        'Issuing directives without explaining the rationale may frustrate analytical peers (C).',
      ],
    },
    I: {
      name: 'Influence (I) · Inspiring Catalyst',
      badge: 'Fast-Paced · Collaborative · Vision-Led',
      summary: 'You unite cross-functional teams through optimism, persuasive storytelling, and inclusive energy that accelerates buy-in.',
      priorities: ['Sparking team enthusiasm', 'Building cross-functional trust', 'Championing innovation and alignment'],
      blindSpots: [
        'Brainstorming sessions need clear SOPs and owners so execution stays on track.',
        'High-energy pacing may overwhelm reserved, detail-focused colleagues (C / S).',
      ],
    },
    S: {
      name: 'Steadiness (S) · Supportive Anchor',
      badge: 'Measured Pace · Inclusive · Reliable',
      summary: 'You create psychological safety, listen across silos, and keep teams cohesive and resilient during organizational transitions.',
      priorities: ['Preserving team harmony and trust', 'Providing steady, reliable support', 'Ensuring smooth operational execution'],
      blindSpots: [
        'Avoiding confrontation can delay addressing underperformance or cross-team bottlenecks.',
        'Cautious pacing during rapid market shifts may appear resistant to urgent change.',
      ],
    },
    C: {
      name: 'Conscientiousness (C) · Systems Architect',
      badge: 'Measured Pace · Analytical · High Standards',
      summary: 'You elevate organizational quality through structured frameworks, objective metrics, and thorough risk management.',
      priorities: ['Upholding rigorous quality standards', 'Grounding decisions in objective data', 'Building repeatable, low-risk processes'],
      blindSpots: [
        'Perfectionism can extend review cycles when speed-to-market matters most.',
        'Critiquing flaws without balanced recognition may dampen team morale.',
      ],
    },
  },
  salesPlaybook: [
    {
      label: 'D Buyers · Results-Driven & Time-Sensitive',
      cues: 'Direct tone, skips small talk, checks the clock, asks "What is the bottom-line ROI?"',
      strategy: 'Lead with executive ROI summary and 2 clear options within 3 minutes; stay concise and confident.',
    },
    {
      label: 'I Buyers · Vision-Led & Relationship-Oriented',
      cues: 'Expressive, enjoys big-picture trends and stories, loses interest in dense spreadsheets.',
      strategy: 'Build warm rapport first, share inspiring peer success stories, then confirm simple next steps.',
    },
    {
      label: 'S Buyers · Stability-Seeking & Sincere',
      cues: 'Calm listener, asks how rollout affects their team and who owns post-sale support.',
      strategy: 'Slow down, listen sincerely, and highlight phased onboarding, SLAs, and proven references.',
    },
    {
      label: 'C Buyers · Analytical, Skeptical & Detail-Focused',
      cues: 'Reserved demeanor, probes specs and contract terms, dislikes hype or exaggeration.',
      strategy: 'Present verified data, comparison tables, and proof; give them space to analyze without pressure.',
    },
  ],
  leadershipPlaybook: [
    {
      label: 'D Colleagues · Autonomous & Outcome-Focused',
      cues: 'Direct, prefers leading discussions, impatient with status micromanagement.',
      strategy: 'Align on clear goals and boundaries, grant autonomy, and recognize tangible results.',
    },
    {
      label: 'I Colleagues · Expressive & Recognition-Driven',
      cues: 'Idea-rich, thrives on public praise and collaboration, may overlook written details.',
      strategy: 'Celebrate wins publicly, keep discussions interactive, and co-create clear action checklists.',
    },
    {
      label: 'S Colleagues · Steady, Fair & Harmonious',
      cues: 'Dependable team player, dislikes sudden surprises or public confrontation.',
      strategy: 'Communicate changes early in 1-on-1s, offer clear support, and value their consistency.',
    },
    {
      label: 'C Colleagues · Logical, Precise & Quality-Focused',
      cues: 'Asks "Why?", relies on policies and data, skeptical of vague slogans.',
      strategy: 'Share clear criteria and background evidence, respect expertise, and allow analysis time.',
    },
  ],
};

// 法语与西班牙语完整本地化包（复用结构并本地化核心界面与标签）
const FR_BUNDLE: AssessmentLocaleBundle = {
  ...EN_BUNDLE,
  salesQuestions: [{"id":1,"scenario":"[Premier Rendez-vous] Lors d’une première rencontre avec un directeur des achats, comment ouvrez-vous l’échange ?","options":[{"text":"Aller droit au but après une brève salutation et fixer l’objectif business de la réunion","type":"D"},{"text":"Briser la glace avec humour, anecdotes sectorielles ou relations communes","type":"I"},{"text":"Adopter une écoute humble et attentive pour comprendre son contexte actuel","type":"S"},{"text":"Présenter un ordre du jour structuré et des données sectorielles précises","type":"C"}]},{"id":2,"scenario":"[Découverte des Besoins] En explorant les enjeux du client, quelle information privilégiez-vous ?","options":[{"text":"Le goulot d’étranglement le plus urgent et la date limite de décision","type":"D"},{"text":"L’enthousiasme de l’équipe face au changement et la visibilité pour le sponsor","type":"I"},{"text":"L’impact opérationnel quotidien et la façon d’assurer une transition en douceur","type":"S"},{"text":"Les spécifications techniques, le détail budgétaire et les critères de recette","type":"C"}]},{"id":3,"scenario":"[Présentation de l’Offre] Face au comité de décision, quel est votre style naturel de présentation ?","options":[{"text":"Conclusion d’abord : focalisé sur le ROI et les résultats mesurables","type":"D"},{"text":"Énergique et inspirant, en illustrant une vision claire de réussite","type":"I"},{"text":"Posé et sincère, en mettant l’accent sur la sécurité et l’accompagnement","type":"S"},{"text":"Logique et chiffré, avec tableaux comparatifs et preuves documentées","type":"C"}]},{"id":4,"scenario":"[Traitement des Objections] Si un client affirme « Votre offre ne résout pas notre problème clé », votre réaction est :","options":[{"text":"Relever le défi directement avec votre meilleur cas client chiffré","type":"D"},{"text":"Rester optimiste et confiant pour recentrer sur la valeur long terme","type":"I"},{"text":"Écouter patiemment sans couper, valider sa crainte et rassurer étape par étape","type":"S"},{"text":"Demander le point exact de blocage et démonter l’objection par des faits","type":"C"}]},{"id":5,"scenario":"[Avancement du Cycle] Quand le prospect dit « Nous devons encore en discuter en interne », vous faites :","options":[{"text":"Identifier le point de blocage précis et fixer une échéance ferme de décision","type":"D"},{"text":"Maintenir un contact chaleureux en partageant des nouveautés motivantes","type":"I"},{"text":"Respecter son rythme sans pression tout en restant disponible","type":"S"},{"text":"Envoyer une grille d’évaluation comparative et une analyse de maîtrise des risques","type":"C"}]},{"id":6,"scenario":"[Négociation Tarifaire] Face à « Votre concurrent est 20 % moins cher », comment réagissez-vous ?","options":[{"text":"Tenir fermement votre position et montrer les failles de résultat de l’offre low-cost","type":"D"},{"text":"Valoriser la qualité de partenariat et l’expérience globale unique","type":"I"},{"text":"Expliquer avec sincérité les garanties de service et la sérénité long terme","type":"S"},{"text":"Décomposer le coût total de possession (TCO) ligne par ligne avec des chiffres","type":"C"}]},{"id":7,"scenario":"[Atout Gagnant] Sur vos plus belles signatures, quel a été votre levier décisif ?","options":[{"text":"Détermination orientée résultats et accès direct au décideur économique","type":"D"},{"text":"Charisme naturel et capacité à fédérer rapidement les influenceurs","type":"I"},{"text":"Fiabilité et sincérité inspirant une confiance totale au client","type":"S"},{"text":"Maîtrise technique approfondie et propositions irréprochables","type":"C"}]},{"id":8,"scenario":"[Coordination Interne] Pour obtenir des ressources sur mesure en interne pour un grand compte :","options":[{"text":"Souligner l’urgence du chiffre d’affaires auprès des responsables pour décider vite","type":"D"},{"text":"Mobiliser les collègues avec enthousiasme grâce à de bonnes relations personnelles","type":"I"},{"text":"Coordonner en amont en respectant la charge de travail de chacun","type":"S"},{"text":"Soumettre un cahier des charges complet selon le processus officiel","type":"C"}]},{"id":9,"scenario":"[Discussions Informelles] Si un client passe 20 minutes à parler de sujets personnels en réunion :","options":[{"text":"Ressentir de l’impatience et chercher vite à revenir au sujet business","type":"D"},{"text":"Apprécier ce moment convivial, convaincu que la relation prime sur tout","type":"I"},{"text":"Écouter avec bienveillance à son rythme pour bâtir une confiance authentique","type":"S"},{"text":"Rester courtois mais réservé, préférant un cadre professionnel factuel","type":"C"}]},{"id":10,"scenario":"[Conquête Grands Comptes] Face à un compte stratégique réputé très difficile à ouvrir :","options":[{"text":"Plus le défi est élevé, plus l’envie de gagner est forte","type":"D"},{"text":"Enthousiasmé à l’idée de rencontrer de nouveaux cercles dirigeants","type":"I"},{"text":"Préférer une approche progressive via recommandations et secteurs maîtrisés","type":"S"},{"text":"Analyser en profondeur rapports annuels, organigrammes et enjeux techniques","type":"C"}]},{"id":11,"scenario":"[Gestion de Crise] Juste avant le lancement, un incident technique mécontente le client. Vous :","options":[{"text":"Prenez immédiatement le commandement pour exiger une résolution express","type":"D"},{"text":"Appelez le client pour apaiser la tension avec optimisme et assurance","type":"I"},{"text":"Présentez des excuses sincères et restez présent jusqu’au rétablissement","type":"S"},{"text":"Identifiez la cause racine et publiez un plan d’action correctif rigoureux","type":"C"}]},{"id":12,"scenario":"[Suivi CRM] Concernant la mise à jour quotidienne de votre CRM et de vos prévisions :","options":[{"text":"Saisir uniquement le montant et la date de signature ; éviter la paperasse","type":"D"},{"text":"Partager les succès à l’oral avec l’équipe et compléter le CRM plus tard","type":"I"},{"text":"Mettre à jour régulièrement et maintenir une cadence de relance constante","type":"S"},{"text":"Tenir des fiches détaillées sur chaque décideur, objection et étape suivante","type":"C"}]},{"id":13,"scenario":"[Clients Indécis] Face à un prospect qui compare sans cesse et hésite à s’engager :","options":[{"text":"Montrer directement le coût de l’inaction pour l’aider à trancher","type":"D"},{"text":"Partager des retours clients enthousiasmants pour déclencher l’envie d’agir","type":"I"},{"text":"Proposer un pilote progressif ou une garantie pour lever la peur du risque","type":"S"},{"text":"Fournir un tableau comparatif détaillé afin que les faits guident son choix","type":"C"}]},{"id":14,"scenario":"[Préparation Rendez-vous] Avant de rencontrer un Acheteur Économique, vous préparez surtout :","options":[{"text":"L’engagement précis et la prochaine étape à obtenir en fin de réunion","type":"D"},{"text":"Une accroche marquante et une vision d’avenir stimulante","type":"I"},{"text":"La compréhension des sensibilités internes pour éviter tout impair","type":"S"},{"text":"La vérification de chaque chiffre, certification et réponse technique","type":"C"}]},{"id":15,"scenario":"[Source de Motivation] Qu’est-ce qui vous procure la plus grande fierté commerciale ?","options":[{"text":"Remporter des contrats majeurs, être en tête et garder une forte autonomie","type":"D"},{"text":"Être reconnu comme un conseiller influent et apprécié dans son écosystème","type":"I"},{"text":"Bâtir des partenariats durables fondés sur une confiance mutuelle solide","type":"S"},{"text":"Concevoir des solutions complexes irréprochables reconnues comme références","type":"C"}]},{"id":16,"scenario":"[Lucidité sous Pression] En fin de trimestre sous forte pression d’objectifs, votre vigilance porte sur :","options":[{"text":"Un ton trop direct ou pressant pouvant froisser la sensibilité du client","type":"D"},{"text":"Des promesses trop enthousiastes manquant ensuite de suivi détaillé","type":"I"},{"text":"La difficulté à demander fermement la signature par souci d’harmonie","type":"S"},{"text":"Une analyse excessive des détails ralentissant la vitesse de conclusion","type":"C"}]}],
  leadershipQuestions: [{"id":1,"scenario":"[Premier Rendez-vous] Lors d’une première rencontre avec un directeur des achats, comment ouvrez-vous l’échange ?","options":[{"text":"Aller droit au but après une brève salutation et fixer l’objectif business de la réunion","type":"D"},{"text":"Briser la glace avec humour, anecdotes sectorielles ou relations communes","type":"I"},{"text":"Adopter une écoute humble et attentive pour comprendre son contexte actuel","type":"S"},{"text":"Présenter un ordre du jour structuré et des données sectorielles précises","type":"C"}]},{"id":2,"scenario":"[Découverte des Besoins] En explorant les enjeux du client, quelle information privilégiez-vous ?","options":[{"text":"Le goulot d’étranglement le plus urgent et la date limite de décision","type":"D"},{"text":"L’enthousiasme de l’équipe face au changement et la visibilité pour le sponsor","type":"I"},{"text":"L’impact opérationnel quotidien et la façon d’assurer une transition en douceur","type":"S"},{"text":"Les spécifications techniques, le détail budgétaire et les critères de recette","type":"C"}]},{"id":3,"scenario":"[Présentation de l’Offre] Face au comité de décision, quel est votre style naturel de présentation ?","options":[{"text":"Conclusion d’abord : focalisé sur le ROI et les résultats mesurables","type":"D"},{"text":"Énergique et inspirant, en illustrant une vision claire de réussite","type":"I"},{"text":"Posé et sincère, en mettant l’accent sur la sécurité et l’accompagnement","type":"S"},{"text":"Logique et chiffré, avec tableaux comparatifs et preuves documentées","type":"C"}]},{"id":4,"scenario":"[Traitement des Objections] Si un client affirme « Votre offre ne résout pas notre problème clé », votre réaction est :","options":[{"text":"Relever le défi directement avec votre meilleur cas client chiffré","type":"D"},{"text":"Rester optimiste et confiant pour recentrer sur la valeur long terme","type":"I"},{"text":"Écouter patiemment sans couper, valider sa crainte et rassurer étape par étape","type":"S"},{"text":"Demander le point exact de blocage et démonter l’objection par des faits","type":"C"}]},{"id":5,"scenario":"[Avancement du Cycle] Quand le prospect dit « Nous devons encore en discuter en interne », vous faites :","options":[{"text":"Identifier le point de blocage précis et fixer une échéance ferme de décision","type":"D"},{"text":"Maintenir un contact chaleureux en partageant des nouveautés motivantes","type":"I"},{"text":"Respecter son rythme sans pression tout en restant disponible","type":"S"},{"text":"Envoyer une grille d’évaluation comparative et une analyse de maîtrise des risques","type":"C"}]},{"id":6,"scenario":"[Négociation Tarifaire] Face à « Votre concurrent est 20 % moins cher », comment réagissez-vous ?","options":[{"text":"Tenir fermement votre position et montrer les failles de résultat de l’offre low-cost","type":"D"},{"text":"Valoriser la qualité de partenariat et l’expérience globale unique","type":"I"},{"text":"Expliquer avec sincérité les garanties de service et la sérénité long terme","type":"S"},{"text":"Décomposer le coût total de possession (TCO) ligne par ligne avec des chiffres","type":"C"}]},{"id":7,"scenario":"[Atout Gagnant] Sur vos plus belles signatures, quel a été votre levier décisif ?","options":[{"text":"Détermination orientée résultats et accès direct au décideur économique","type":"D"},{"text":"Charisme naturel et capacité à fédérer rapidement les influenceurs","type":"I"},{"text":"Fiabilité et sincérité inspirant une confiance totale au client","type":"S"},{"text":"Maîtrise technique approfondie et propositions irréprochables","type":"C"}]},{"id":8,"scenario":"[Coordination Interne] Pour obtenir des ressources sur mesure en interne pour un grand compte :","options":[{"text":"Souligner l’urgence du chiffre d’affaires auprès des responsables pour décider vite","type":"D"},{"text":"Mobiliser les collègues avec enthousiasme grâce à de bonnes relations personnelles","type":"I"},{"text":"Coordonner en amont en respectant la charge de travail de chacun","type":"S"},{"text":"Soumettre un cahier des charges complet selon le processus officiel","type":"C"}]},{"id":9,"scenario":"[Discussions Informelles] Si un client passe 20 minutes à parler de sujets personnels en réunion :","options":[{"text":"Ressentir de l’impatience et chercher vite à revenir au sujet business","type":"D"},{"text":"Apprécier ce moment convivial, convaincu que la relation prime sur tout","type":"I"},{"text":"Écouter avec bienveillance à son rythme pour bâtir une confiance authentique","type":"S"},{"text":"Rester courtois mais réservé, préférant un cadre professionnel factuel","type":"C"}]},{"id":10,"scenario":"[Conquête Grands Comptes] Face à un compte stratégique réputé très difficile à ouvrir :","options":[{"text":"Plus le défi est élevé, plus l’envie de gagner est forte","type":"D"},{"text":"Enthousiasmé à l’idée de rencontrer de nouveaux cercles dirigeants","type":"I"},{"text":"Préférer une approche progressive via recommandations et secteurs maîtrisés","type":"S"},{"text":"Analyser en profondeur rapports annuels, organigrammes et enjeux techniques","type":"C"}]},{"id":11,"scenario":"[Gestion de Crise] Juste avant le lancement, un incident technique mécontente le client. Vous :","options":[{"text":"Prenez immédiatement le commandement pour exiger une résolution express","type":"D"},{"text":"Appelez le client pour apaiser la tension avec optimisme et assurance","type":"I"},{"text":"Présentez des excuses sincères et restez présent jusqu’au rétablissement","type":"S"},{"text":"Identifiez la cause racine et publiez un plan d’action correctif rigoureux","type":"C"}]},{"id":12,"scenario":"[Suivi CRM] Concernant la mise à jour quotidienne de votre CRM et de vos prévisions :","options":[{"text":"Saisir uniquement le montant et la date de signature ; éviter la paperasse","type":"D"},{"text":"Partager les succès à l’oral avec l’équipe et compléter le CRM plus tard","type":"I"},{"text":"Mettre à jour régulièrement et maintenir une cadence de relance constante","type":"S"},{"text":"Tenir des fiches détaillées sur chaque décideur, objection et étape suivante","type":"C"}]},{"id":13,"scenario":"[Clients Indécis] Face à un prospect qui compare sans cesse et hésite à s’engager :","options":[{"text":"Montrer directement le coût de l’inaction pour l’aider à trancher","type":"D"},{"text":"Partager des retours clients enthousiasmants pour déclencher l’envie d’agir","type":"I"},{"text":"Proposer un pilote progressif ou une garantie pour lever la peur du risque","type":"S"},{"text":"Fournir un tableau comparatif détaillé afin que les faits guident son choix","type":"C"}]},{"id":14,"scenario":"[Préparation Rendez-vous] Avant de rencontrer un Acheteur Économique, vous préparez surtout :","options":[{"text":"L’engagement précis et la prochaine étape à obtenir en fin de réunion","type":"D"},{"text":"Une accroche marquante et une vision d’avenir stimulante","type":"I"},{"text":"La compréhension des sensibilités internes pour éviter tout impair","type":"S"},{"text":"La vérification de chaque chiffre, certification et réponse technique","type":"C"}]},{"id":15,"scenario":"[Source de Motivation] Qu’est-ce qui vous procure la plus grande fierté commerciale ?","options":[{"text":"Remporter des contrats majeurs, être en tête et garder une forte autonomie","type":"D"},{"text":"Être reconnu comme un conseiller influent et apprécié dans son écosystème","type":"I"},{"text":"Bâtir des partenariats durables fondés sur une confiance mutuelle solide","type":"S"},{"text":"Concevoir des solutions complexes irréprochables reconnues comme références","type":"C"}]},{"id":16,"scenario":"[Lucidité sous Pression] En fin de trimestre sous forte pression d’objectifs, votre vigilance porte sur :","options":[{"text":"Un ton trop direct ou pressant pouvant froisser la sensibilité du client","type":"D"},{"text":"Des promesses trop enthousiastes manquant ensuite de suivi détaillé","type":"I"},{"text":"La difficulté à demander fermement la signature par souci d’harmonie","type":"S"},{"text":"Une analyse excessive des détails ralentissant la vitesse de conclusion","type":"C"}]}],
  ui: {
    pageTitleSales: 'Évaluation des Styles Comportementaux de Vente B2B (DISC)',
    pageTitleLead: 'Évaluation du Leadership et de la Communication (DISC)',
    badgeSales: 'ÉDITION VENTE B2B · 16 SCÉNARIOS · ~3 MIN',
    badgeLead: 'ÉDITION LEADERSHIP & RH · 16 SCÉNARIOS · ~3 MIN',
    shareQr: '📱 Partager le QR Code →',
    heroTitleSales: 'Découvrez Votre Style de Négociation et de Vente B2B (DISC)',
    heroTitleLead: 'Découvrez Votre Style de Leadership et de Collaboration (DISC)',
    heroDescSales: 'Sans code d’invitation : saisissez votre nom et votre e-mail professionnel pour démarrer immédiatement. Obtenez votre profil commercial personnalisé et votre guide d’adaptation aux acheteurs D, I, S et C.',
    heroDescLead: 'Sans code d’invitation : saisissez votre nom et votre e-mail professionnel pour démarrer immédiatement. Obtenez votre profil managérial et votre guide de collaboration avec les profils D, I, S et C.',
    nameLabel: 'Votre Nom',
    namePlaceholder: 'ex. Camille Laurent',
    emailLabel: 'E-mail Professionnel (pour recevoir votre rapport)',
    emailPlaceholder: 'nom@entreprise.com',
    industryLabel: 'Secteur d’Activité',
    industryPlaceholder: 'ex. Industrie / Logiciel B2B / Santé',
    roleLabel: 'Fonction / Poste',
    rolePlaceholder: 'ex. Directeur Commercial / DRH',
    startBtn: 'Démarrer le Test Gratuit (3 min) →',
    introError: 'Veuillez renseigner votre nom, e-mail valide, secteur et poste.',
    respondentLabel: 'Participant : ',
    progressTpl: 'Complété : {done} / {total}',
    qIndexTpl: 'Question {idx} sur {total}',
    submitBtn: 'Générer Mon Profil DISC Personnalisé',
    quizErrorTpl: 'Veuillez répondre aux {left} questions restantes avant de générer votre rapport.',
    dominantLabel: 'Votre Style Comportemental Dominant : ',
    metaTpl: 'Participant : {name} ({email}) · Code Profil : {code}',
    hybridTpl: '{primary} · avec nuances {second}',
    typeLabels: { D: 'D Dominance', I: 'I Influence', S: 'S Stabilité', C: 'C Conformité' },
    advTitleSales: '✅ Vos Priorités Commerciales et Atouts Clés',
    advTitleLead: '✅ Vos Priorités Managériales et Forces d’Équipe',
    blindTitle: '⚠️ Points de Vigilance et Angles Morts',
    playbookTitleSales: 'Guide Terrain : Adapter Votre Approche aux Acheteurs D, I, S et C',
    playbookTitleLead: 'Guide Terrain : Collaborer Efficacement avec les Profils D, I, S et C',
    playbookSubSales: 'Avant de rencontrer un décideur clé, ajustez votre discours grâce à ces repères :',
    playbookSubLead: 'Avant un entretien individuel ou un comité projet, adaptez votre communication :',
    cuePrefix: 'Signaux Observables : ',
    stratPrefixSales: 'Stratégie de Vente : ',
    stratPrefixLead: 'Stratégie de Collaboration : ',
    ctaBadge: 'Ateliers & Diagnostics d’Équipe',
    ctaTitleSales: 'Besoin d’un Diagnostic Complet pour Votre Équipe Commerciale ?',
    ctaTitleLead: 'Besoin d’un Atelier de Cohésion et de Leadership pour Vos Managers ?',
    ctaDesc: 'Votre profil a été enregistré. Explorez nos guides pratiques ou contactez nos consultants.',
    ctaExploreBtn: 'Explorer les Guides Pratiques →',
    ctaRetakeBtn: 'Recommencer le Test',
  },
};

const ES_BUNDLE: AssessmentLocaleBundle = {
  ...EN_BUNDLE,
  salesQuestions: [{"id":1,"scenario":"[Primera Reunión] Al reunirte por primera vez con un director de compras, ¿cómo sueles iniciar?","options":[{"text":"Ir directo al grano tras un breve saludo y definir el objetivo comercial","type":"D"},{"text":"Romper el hielo con humor, historias del sector o contactos en común","type":"I"},{"text":"Escuchar con humildad y atención para comprender su contexto actual","type":"S"},{"text":"Presentar una agenda estructurada y datos de referencia del sector","type":"C"}]},{"id":2,"scenario":"[Descubrimiento] Al explorar los dolores del cliente, ¿qué información priorizas?","options":[{"text":"El cuello de botella más urgente y la fecha límite de aprobación","type":"D"},{"text":"El entusiasmo del equipo por el cambio y cómo lucirá el patrocinador","type":"I"},{"text":"Cómo afecta la operación diaria y cómo lograr una transición fluida","type":"S"},{"text":"Especificaciones técnicas, desglose presupuestario y criterios de aceptación","type":"C"}]},{"id":3,"scenario":"[Presentación Ejecutiva] Al presentar una propuesta al comité de compras, tu estilo natural es:","options":[{"text":"Conclusión primero: enfocado en el ROI y resultados medibles","type":"D"},{"text":"Con alta energía e historias inspiradoras que proyectan visión","type":"I"},{"text":"Sereno y sincero, destacando bajo riesgo y soporte continuo","type":"S"},{"text":"Lógico y detallado, con matrices comparativas y pruebas documentadas","type":"C"}]},{"id":4,"scenario":"[Manejo de Objeciones] Si un cliente dice «Su solución no resolverá nuestro problema central», tú:","options":[{"text":"Afrontas el reto directamente con tu mejor caso de éxito medible","type":"D"},{"text":"Mantienes optimismo y confianza enfocando en el valor a largo plazo","type":"I"},{"text":"Escuchas con paciencia, validas su inquietud y das tranquilidad paso a paso","type":"S"},{"text":"Preguntas por la brecha exacta y la resuelves con evidencia técnica","type":"C"}]},{"id":5,"scenario":"[Avance del Trato] Cuando el prospecto dice «Necesitamos discutirlo internamente», sueles:","options":[{"text":"Identificar el bloqueo exacto y acordar una fecha firme de decisión","type":"D"},{"text":"Mantener contacto cercano compartiendo novedades con entusiasmo","type":"I"},{"text":"Respetar su ritmo sin presionar ofreciendo apoyo constante","type":"S"},{"text":"Enviar una lista de evaluación y un análisis de mitigación de riesgos","type":"C"}]},{"id":6,"scenario":"[Negociación de Precio] Cuando te dicen «La competencia es un 20% más barata», respondes:","options":[{"text":"Mantener firmeza señalando dónde falla la opción barata en resultados clave","type":"D"},{"text":"Reforzar la química de colaboración y el valor agregado diferencial","type":"I"},{"text":"Explicar con sinceridad las garantías de servicio y tranquilidad futura","type":"S"},{"text":"Desglosar el Costo Total de Propiedad (TCO) línea por línea con datos","type":"C"}]},{"id":7,"scenario":"[Ventaja Ganadora] Al revisar tus mayores cierres, ¿cuál fue tu ventaja decisiva?","options":[{"text":"Enfoque implacable en resultados y acceso directo al Comprador Económico","type":"D"},{"text":"Carisma natural para conectar rápido con los influenciadores clave","type":"I"},{"text":"Alta confiabilidad y sinceridad que brindan total seguridad al cliente","type":"S"},{"text":"Dominio técnico profundo y propuestas impecables frente a rivales","type":"C"}]},{"id":8,"scenario":"[Alineación Interna] Para conseguir recursos a medida internamente para una cuenta clave:","options":[{"text":"Destacar la urgencia de ingresos ante los líderes para decidir rápido","type":"D"},{"text":"Motivar a los colegas con entusiasmo apoyándote en buenas relaciones","type":"I"},{"text":"Coordinar con antelación respetando la carga operativa del equipo","type":"S"},{"text":"Presentar una especificación completa siguiendo el proceso formal","type":"C"}]},{"id":9,"scenario":"[Charla Informal] Si un cliente dedica 20 minutos a temas personales en la reunión, sientes:","options":[{"text":"Impaciencia interna buscando volver pronto al tema de negocio","type":"D"},{"text":"Entusiasmo, creyendo que la amistad es la base de los negocios","type":"I"},{"text":"Comodidad escuchando a su ritmo para construir confianza genuina","type":"S"},{"text":"Cierta reserva, prefiriendo límites profesionales y hechos concretos","type":"C"}]},{"id":10,"scenario":"[Cuentas Estratégicas] Al abordar una cuenta corporativa difícil de penetrar, tu mentalidad es:","options":[{"text":"Cuanto mayor el reto, mayor mi impulso por conquistar y ganar","type":"D"},{"text":"Entusiasmo por conocer nuevos círculos ejecutivos y ampliar influencia","type":"I"},{"text":"Preferir entrar paso a paso mediante referencias y sectores conocidos","type":"S"},{"text":"Investigar a fondo informes anuales, organigramas y brechas técnicas","type":"C"}]},{"id":11,"scenario":"[Respuesta a Crisis] Antes del arranque surge un fallo técnico y el cliente se molesta. Tú:","options":[{"text":"Tomas el mando de inmediato exigiendo una solución rápida a ingeniería","type":"D"},{"text":"Llamas al cliente para calmar emociones proyectando confianza positiva","type":"I"},{"text":"Pides disculpas sinceras y acompañas en sitio hasta resolverlo","type":"S"},{"text":"Aíslas la causa raíz y emites un informe riguroso de remediación","type":"C"}]},{"id":12,"scenario":"[CRM y Pronósticos] Respecto a actualizar el CRM y tus pronósticos de venta diariamente:","options":[{"text":"Registrar solo monto y fecha de cierre; evitar tareas administrativas","type":"D"},{"text":"Compartir avances verbalmente con el equipo y actualizar el CRM después","type":"I"},{"text":"Mantener registros al día con una cadencia constante de seguimiento","type":"S"},{"text":"Documentar detalladamente cada decisor, objeción y próximo paso","type":"C"}]},{"id":13,"scenario":"[Clientes Indecisos] Cuando un prospecto compara sin cesar y duda en comprometerse:","options":[{"text":"Señalar el costo de retrasarse para ayudarle a tomar una decisión clara","type":"D"},{"text":"Compartir casos de éxito inspiradores para despertar entusiasmo","type":"I"},{"text":"Ofrecer un piloto por fases o garantía para eliminar el temor al error","type":"S"},{"text":"Entregar una tabla comparativa detallada para que los datos decidan","type":"C"}]},{"id":14,"scenario":"[Preparación Previa] Antes de reunirte con un Comprador Económico, preparas sobre todo:","options":[{"text":"El compromiso exacto y el siguiente paso que debo obtener al salir","type":"D"},{"text":"Una apertura atractiva y una visión de futuro convincente","type":"I"},{"text":"Comprender las dinámicas internas para evitar fricciones","type":"S"},{"text":"Verificar cada métrica, certificación y respuesta técnica posible","type":"C"}]},{"id":15,"scenario":"[Motivación Profesional] ¿Qué te brinda mayor satisfacción en tu carrera comercial?","options":[{"text":"Ganar acuerdos complejos, liderar el ranking y tener autonomía","type":"D"},{"text":"Ser reconocido como un asesor carismático y bien conectado","type":"I"},{"text":"Construir relaciones de varios años basadas en confianza plena","type":"S"},{"text":"Diseñar soluciones complejas impecables reconocidas en la industria","type":"C"}]},{"id":16,"scenario":"[Autoconciencia] Bajo intensa presión de cuota al cierre de trimestre, tu punto ciego es:","options":[{"text":"Sonar demasiado directo o impaciente descuidando matices emocionales","type":"D"},{"text":"Prometer con excesivo optimismo descuidando detalles posteriores","type":"I"},{"text":"Evitar pedir el cierre con firmeza para preservar la armonía","type":"S"},{"text":"Analizar en exceso cada detalle frenando la velocidad de cierre","type":"C"}]}],
  leadershipQuestions: [{"id":1,"scenario":"[Primera Reunión] Al reunirte por primera vez con un director de compras, ¿cómo sueles iniciar?","options":[{"text":"Ir directo al grano tras un breve saludo y definir el objetivo comercial","type":"D"},{"text":"Romper el hielo con humor, historias del sector o contactos en común","type":"I"},{"text":"Escuchar con humildad y atención para comprender su contexto actual","type":"S"},{"text":"Presentar una agenda estructurada y datos de referencia del sector","type":"C"}]},{"id":2,"scenario":"[Descubrimiento] Al explorar los dolores del cliente, ¿qué información priorizas?","options":[{"text":"El cuello de botella más urgente y la fecha límite de aprobación","type":"D"},{"text":"El entusiasmo del equipo por el cambio y cómo lucirá el patrocinador","type":"I"},{"text":"Cómo afecta la operación diaria y cómo lograr una transición fluida","type":"S"},{"text":"Especificaciones técnicas, desglose presupuestario y criterios de aceptación","type":"C"}]},{"id":3,"scenario":"[Presentación Ejecutiva] Al presentar una propuesta al comité de compras, tu estilo natural es:","options":[{"text":"Conclusión primero: enfocado en el ROI y resultados medibles","type":"D"},{"text":"Con alta energía e historias inspiradoras que proyectan visión","type":"I"},{"text":"Sereno y sincero, destacando bajo riesgo y soporte continuo","type":"S"},{"text":"Lógico y detallado, con matrices comparativas y pruebas documentadas","type":"C"}]},{"id":4,"scenario":"[Manejo de Objeciones] Si un cliente dice «Su solución no resolverá nuestro problema central», tú:","options":[{"text":"Afrontas el reto directamente con tu mejor caso de éxito medible","type":"D"},{"text":"Mantienes optimismo y confianza enfocando en el valor a largo plazo","type":"I"},{"text":"Escuchas con paciencia, validas su inquietud y das tranquilidad paso a paso","type":"S"},{"text":"Preguntas por la brecha exacta y la resuelves con evidencia técnica","type":"C"}]},{"id":5,"scenario":"[Avance del Trato] Cuando el prospecto dice «Necesitamos discutirlo internamente», sueles:","options":[{"text":"Identificar el bloqueo exacto y acordar una fecha firme de decisión","type":"D"},{"text":"Mantener contacto cercano compartiendo novedades con entusiasmo","type":"I"},{"text":"Respetar su ritmo sin presionar ofreciendo apoyo constante","type":"S"},{"text":"Enviar una lista de evaluación y un análisis de mitigación de riesgos","type":"C"}]},{"id":6,"scenario":"[Negociación de Precio] Cuando te dicen «La competencia es un 20% más barata», respondes:","options":[{"text":"Mantener firmeza señalando dónde falla la opción barata en resultados clave","type":"D"},{"text":"Reforzar la química de colaboración y el valor agregado diferencial","type":"I"},{"text":"Explicar con sinceridad las garantías de servicio y tranquilidad futura","type":"S"},{"text":"Desglosar el Costo Total de Propiedad (TCO) línea por línea con datos","type":"C"}]},{"id":7,"scenario":"[Ventaja Ganadora] Al revisar tus mayores cierres, ¿cuál fue tu ventaja decisiva?","options":[{"text":"Enfoque implacable en resultados y acceso directo al Comprador Económico","type":"D"},{"text":"Carisma natural para conectar rápido con los influenciadores clave","type":"I"},{"text":"Alta confiabilidad y sinceridad que brindan total seguridad al cliente","type":"S"},{"text":"Dominio técnico profundo y propuestas impecables frente a rivales","type":"C"}]},{"id":8,"scenario":"[Alineación Interna] Para conseguir recursos a medida internamente para una cuenta clave:","options":[{"text":"Destacar la urgencia de ingresos ante los líderes para decidir rápido","type":"D"},{"text":"Motivar a los colegas con entusiasmo apoyándote en buenas relaciones","type":"I"},{"text":"Coordinar con antelación respetando la carga operativa del equipo","type":"S"},{"text":"Presentar una especificación completa siguiendo el proceso formal","type":"C"}]},{"id":9,"scenario":"[Charla Informal] Si un cliente dedica 20 minutos a temas personales en la reunión, sientes:","options":[{"text":"Impaciencia interna buscando volver pronto al tema de negocio","type":"D"},{"text":"Entusiasmo, creyendo que la amistad es la base de los negocios","type":"I"},{"text":"Comodidad escuchando a su ritmo para construir confianza genuina","type":"S"},{"text":"Cierta reserva, prefiriendo límites profesionales y hechos concretos","type":"C"}]},{"id":10,"scenario":"[Cuentas Estratégicas] Al abordar una cuenta corporativa difícil de penetrar, tu mentalidad es:","options":[{"text":"Cuanto mayor el reto, mayor mi impulso por conquistar y ganar","type":"D"},{"text":"Entusiasmo por conocer nuevos círculos ejecutivos y ampliar influencia","type":"I"},{"text":"Preferir entrar paso a paso mediante referencias y sectores conocidos","type":"S"},{"text":"Investigar a fondo informes anuales, organigramas y brechas técnicas","type":"C"}]},{"id":11,"scenario":"[Respuesta a Crisis] Antes del arranque surge un fallo técnico y el cliente se molesta. Tú:","options":[{"text":"Tomas el mando de inmediato exigiendo una solución rápida a ingeniería","type":"D"},{"text":"Llamas al cliente para calmar emociones proyectando confianza positiva","type":"I"},{"text":"Pides disculpas sinceras y acompañas en sitio hasta resolverlo","type":"S"},{"text":"Aíslas la causa raíz y emites un informe riguroso de remediación","type":"C"}]},{"id":12,"scenario":"[CRM y Pronósticos] Respecto a actualizar el CRM y tus pronósticos de venta diariamente:","options":[{"text":"Registrar solo monto y fecha de cierre; evitar tareas administrativas","type":"D"},{"text":"Compartir avances verbalmente con el equipo y actualizar el CRM después","type":"I"},{"text":"Mantener registros al día con una cadencia constante de seguimiento","type":"S"},{"text":"Documentar detalladamente cada decisor, objeción y próximo paso","type":"C"}]},{"id":13,"scenario":"[Clientes Indecisos] Cuando un prospecto compara sin cesar y duda en comprometerse:","options":[{"text":"Señalar el costo de retrasarse para ayudarle a tomar una decisión clara","type":"D"},{"text":"Compartir casos de éxito inspiradores para despertar entusiasmo","type":"I"},{"text":"Ofrecer un piloto por fases o garantía para eliminar el temor al error","type":"S"},{"text":"Entregar una tabla comparativa detallada para que los datos decidan","type":"C"}]},{"id":14,"scenario":"[Preparación Previa] Antes de reunirte con un Comprador Económico, preparas sobre todo:","options":[{"text":"El compromiso exacto y el siguiente paso que debo obtener al salir","type":"D"},{"text":"Una apertura atractiva y una visión de futuro convincente","type":"I"},{"text":"Comprender las dinámicas internas para evitar fricciones","type":"S"},{"text":"Verificar cada métrica, certificación y respuesta técnica posible","type":"C"}]},{"id":15,"scenario":"[Motivación Profesional] ¿Qué te brinda mayor satisfacción en tu carrera comercial?","options":[{"text":"Ganar acuerdos complejos, liderar el ranking y tener autonomía","type":"D"},{"text":"Ser reconocido como un asesor carismático y bien conectado","type":"I"},{"text":"Construir relaciones de varios años basadas en confianza plena","type":"S"},{"text":"Diseñar soluciones complejas impecables reconocidas en la industria","type":"C"}]},{"id":16,"scenario":"[Autoconciencia] Bajo intensa presión de cuota al cierre de trimestre, tu punto ciego es:","options":[{"text":"Sonar demasiado directo o impaciente descuidando matices emocionales","type":"D"},{"text":"Prometer con excesivo optimismo descuidando detalles posteriores","type":"I"},{"text":"Evitar pedir el cierre con firmeza para preservar la armonía","type":"S"},{"text":"Analizar en exceso cada detalle frenando la velocidad de cierre","type":"C"}]}],
  ui: {
    pageTitleSales: 'Evaluación de Estilos Conductuales de Ventas B2B (DISC)',
    pageTitleLead: 'Evaluación de Liderazgo y Comunicación Organizacional (DISC)',
    badgeSales: 'EDICIÓN VENTAS B2B · 16 ESCENARIOS · ~3 MIN',
    badgeLead: 'EDICIÓN LIDERAZGO Y RR.HH. · 16 ESCENARIOS · ~3 MIN',
    shareQr: '📱 Compartir Código QR →',
    heroTitleSales: 'Descubre Tu Estilo de Negociación y Cierre de Ventas B2B (DISC)',
    heroTitleLead: 'Descubre Tu Estilo de Liderazgo y Colaboración entre Equipos (DISC)',
    heroDescSales: 'Sin código de invitación: ingresa tu nombre y correo corporativo para comenzar de inmediato. Recibe tu perfil comercial personalizado y la guía práctica para compradores D, I, S y C.',
    heroDescLead: 'Sin código de invitación: ingresa tu nombre y correo corporativo para comenzar de inmediato. Recibe tu perfil de liderazgo y la guía de colaboración con colegas D, I, S y C.',
    nameLabel: 'Tu Nombre',
    namePlaceholder: 'ej. Carlos Mendoza',
    emailLabel: 'Correo Corporativo (para recibir tu informe)',
    emailPlaceholder: 'nombre@empresa.com',
    industryLabel: 'Industria / Sector',
    industryPlaceholder: 'ej. Manufactura / Software B2B / Salud',
    roleLabel: 'Cargo / Puesto',
    rolePlaceholder: 'ej. Director Comercial / Gerente de RR.HH.',
    startBtn: 'Iniciar Evaluación Gratuita (3 min) →',
    introError: 'Por favor completa tu nombre, correo válido, industria y cargo.',
    respondentLabel: 'Participante: ',
    progressTpl: 'Completado: {done} / {total}',
    qIndexTpl: 'Pregunta {idx} de {total}',
    submitBtn: 'Generar Mi Perfil DISC Personalizado',
    quizErrorTpl: 'Por favor responde las {left} preguntas restantes antes de generar tu informe.',
    dominantLabel: 'Tu Estilo Conductual Dominante: ',
    metaTpl: 'Participante: {name} ({email}) · Código de Perfil: {code}',
    hybridTpl: '{primary} · con tendencia {second}',
    typeLabels: { D: 'D Dominancia', I: 'I Influencia', S: 'S Estabilidad', C: 'C Cumplimiento' },
    advTitleSales: '✅ Tus Prioridades Comerciales y Fortalezas de Cierre',
    advTitleLead: '✅ Tus Prioridades de Liderazgo y Aporte al Equipo',
    blindTitle: '⚠️ Puntos Ciegos y Alertas de Comunicación',
    playbookTitleSales: 'Guía de Campo: Cómo Adaptarte a Compradores D, I, S y C',
    playbookTitleLead: 'Guía de Campo: Cómo Colaborar con Colegas D, I, S y C',
    playbookSubSales: 'Antes de reunirte con tomadores de decisiones clave, ajusta tu enfoque con esta guía:',
    playbookSubLead: 'Antes de reuniones 1 a 1 o comités de proyecto, adapta tu estilo de comunicación:',
    cuePrefix: 'Señales Observables: ',
    stratPrefixSales: 'Estrategia de Cierre: ',
    stratPrefixLead: 'Estrategia de Colaboración: ',
    ctaBadge: 'Talleres y Diagnóstico de Equipos',
    ctaTitleSales: '¿Quieres Perfilar a Todo Tu Equipo Comercial con Talleres B2B?',
    ctaTitleLead: '¿Quieres Implementar Diagnósticos de Alineación y Liderazgo?',
    ctaDesc: 'Tu resultado ha sido registrado. Explora nuestras guías prácticas o contáctanos para talleres a medida.',
    ctaExploreBtn: 'Explorar Guías y Herramientas →',
    ctaRetakeBtn: 'Repetir Evaluación',
  },
};

export const ASSESSMENT_BUNDLES: Record<LangCode, AssessmentLocaleBundle> = {
  zh: ZH_BUNDLE,
  en: EN_BUNDLE,
  fr: FR_BUNDLE,
  es: ES_BUNDLE,
};
