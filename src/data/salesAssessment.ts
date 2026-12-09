export type DiscType = 'D' | 'I' | 'S' | 'C';

export interface SalesQuestion {
  id: number;
  scenario: string;
  options: {
    text: string;
    type: DiscType;
  }[];
}

export const SALES_QUESTIONS: SalesQuestion[] = [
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
];

export interface SalesProfileResult {
  primary: DiscType;
  secondary: DiscType | null;
  code: string;
  scores: Record<DiscType, number>;
  title: string;
  badge: string;
  summary: string;
  priorities: string[];
  blindSpots: string[];
  buyerPlaybook: {
    buyerType: string;
    buyerLabel: string;
    cues: string;
    strategy: string;
  }[];
}

const TYPE_META: Record<DiscType, {
  name: string;
  badge: string;
  summary: string;
  priorities: string[];
  blindSpots: string[];
}> = {
  D: {
    name: '掌控结果型 (D)',
    badge: '快节奏 · 结果导向 · 决断力强',
    summary: '你在销售中目标极其明确，擅长直击核心商业价值，不惧怕客户的强硬挑战，在推进大单拍板和突破决策僵局方面具备天然优势。',
    priorities: ['聚焦最终结果与 ROI 回报', '快速推进销售进程与行动', '展现驾驭复杂局面的胜任力'],
    blindSpots: [
      '面对注重人情关系的客户（I/S 型）时，过快切入业务容易显得生硬或缺乏温度。',
      '在客户尚未充分消化细节前急于施压成交，可能引发严谨型（C 型）客户的防御心理。',
    ],
  },
  I: {
    name: '热情影响型 (I)',
    badge: '快节奏 · 感染力强 · 关系破冰',
    summary: '你拥有极强的社交感染力与乐观能量，擅长在短时间内打破陌生壁垒、点燃客户对合作愿景的兴奋感，是天生的关系拓展与高层破冰高手。',
    priorities: ['激发客户对方案的热情与愿景', '建立友好互信的个人连接', '保持高能量的快速行动节奏'],
    blindSpots: [
      '面对高度理性、只看数据证据的采购或技术决策人（C/DC 型）时，过度热情易被视为“不够务实”。',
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
      '在初次沟通时呈现过多技术细节，容易让只关心核心结果的买家（D/I 型）失去耐心。',
      '过度谨慎与分析可能延缓报单和逼单节奏，让竞争对手抢占先机。',
    ],
  },
};

export function evaluateSalesProfile(answers: Record<number, DiscType>): SalesProfileResult {
  const scores: Record<DiscType, number> = { D: 0, I: 0, S: 0, C: 0 };
  Object.values(answers).forEach((t) => {
    if (scores[t] !== undefined) scores[t] += 1;
  });

  const sorted = (['D', 'I', 'S', 'C'] as DiscType[]).sort((a, b) => scores[b] - scores[a]);
  const primary = sorted[0];
  const second = sorted[1];
  const diff = scores[primary] - scores[second];
  const secondary = diff <= 2 && scores[second] >= 3 ? second : null;
  const code = secondary ? `${primary}${secondary}` : primary;
  const meta = TYPE_META[primary];

  return {
    primary,
    secondary,
    code,
    scores,
    title: secondary ? `${meta.name} · 兼具 ${second} 倾向` : meta.name,
    badge: meta.badge,
    summary: meta.summary,
    priorities: meta.priorities,
    blindSpots: meta.blindSpots,
    buyerPlaybook: [
      {
        buyerType: 'D',
        buyerLabel: '掌控型买家 (D) · 要结果、怕浪费时间',
        cues: '说话直接、打断寒暄、频繁看表、直问“最终能省多少钱/提升多少效率”。',
        strategy: '结论先行，3 分钟内给出核心 ROI 摘要与 2 个清晰选项；展现专业自信，不纠缠细枝末节。',
      },
      {
        buyerType: 'I',
        buyerLabel: '影响型买家 (I) · 重感觉、爱创新、讲交情',
        cues: '热情健谈、爱聊行业趋势与个人故事、对枯燥参数表容易走神。',
        strategy: '先建立轻松友好的个人连接，用标杆客户故事与创新亮点点燃其兴奋感，再简明敲定下一步。',
      },
      {
        buyerType: 'S',
        buyerLabel: '沉稳型买家 (S) · 求稳妥、怕担责、重真诚',
        cues: '语速温和、善于倾听、反复确认“实施会不会影响现有团队、售后谁来负责”。',
        strategy: '放慢节奏真诚倾听，重点展示平滑过渡方案、售后服务承诺与同行业稳健落地案例。',
      },
      {
        buyerType: 'C',
        buyerLabel: '严谨型买家 (C) · 抠细节、重逻辑、持怀疑态度',
        cues: '表情克制、追问技术参数与合同条款、对任何夸大宣传本能反感。',
        strategy: '用详实数据、测试报告与对比矩阵说话，不催促拍板，给足其独立分析验证的时间与材料。',
      },
    ],
  };
}
