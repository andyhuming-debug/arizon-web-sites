import fs from 'node:fs';
import path from 'node:path';

const API_KEY = (process.env.GEMINI_API_KEY || '').trim();
if (!API_KEY) {
  console.error('❌ Missing GEMINI_API_KEY environment variable.');
  process.exit(1);
}

const DATA_FILE = path.resolve('src/data/generatedFaqArticles.json');
const existing = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));

const SITE_BRIEFS = [
  {
    id: 'salesmap',
    domain: 'salesmap101.com',
    topicFocus: 'B2B复杂大客户销售、采购总监谈判、MEDDIC需求挖掘、跨部门决策链推进、D/I/S/C四类买家沟通心理学（严格使用全大写 D、I、S、C 与 DISC）',
    sampleQuestions: [
      'B2B 销售在首访时如何用 3 个问题快速判断客户属于 D、I、S 还是 C 型买家？',
      '客户说“我们今年没有这笔预算”时，大客户顾问如何把需求转化为跨部门立项？',
      '面对技术把关人（Gatekeeper）的刁难，B2B 销售顾问如何借力内部教练（Champion）破局？',
      'B2B 销售如何应对 S 型沉稳型客户“害怕实施风险、迟迟不敢拍板”的拖延？',
    ],
  },
  {
    id: 'tm',
    domain: 'training-manager.com',
    topicFocus: '企业培训管理（L&D）、年度培训需求诊断（TNA）、跨部门沟通工作坊、柯氏四级评估与90天训战转化、D/I/S/C团队协作工作坊引导（严格使用全大写 D、I、S、C 与 DISC）',
    sampleQuestions: [
      '业务总监只想要“一堂激励课”时，培训经理如何通过 TNA 访谈挖掘真实绩效短板？',
      '如何设计一场 3 小时的跨部门 D / I / S / C 沟通工作坊，化解销售与研发团队的摩擦？',
      '企业内训师如何防止学员“课堂很激动、回去一动不动”？附 30-60-90 天追踪清单',
      '如何用业务语言向 CFO 汇报年度领导力培训项目的投入产出比（ROI）？',
    ],
  },
  {
    id: 'chinahrd',
    domain: 'chinahrd.club',
    topicFocus: 'HRD人力资源战略、九宫格人才盘点校准会、高管团队对齐（Executive Alignment）、组织内耗诊断、行动学习（Action Learning）训战结合（严格使用全大写 D、I、S、C 与 DISC）',
    sampleQuestions: [
      '九宫格人才盘点校准会上，HRD 如何防止业务老大“老好人打分偏高”？',
      '业绩顶尖的销售冠军提拔为销售总监后水土不服，HRD 该如何做角色转身辅导？',
      '企业快速扩张期跨部门推诿严重，HRD 如何诊断高管团队的协作盲区？',
      '如何设计 90 天行动学习项目，让中高层管理者在解决真实业务课题中完成梯队历练？',
    ],
  },
];

const LANG_STRING_SCHEMA = {
  type: 'OBJECT',
  properties: {
    en: { type: 'STRING' },
    zh: { type: 'STRING' },
    fr: { type: 'STRING' },
    es: { type: 'STRING' },
  },
  required: ['en', 'zh', 'fr', 'es'],
};

const LANG_ARRAY_SCHEMA = {
  type: 'OBJECT',
  properties: {
    en: { type: 'ARRAY', items: { type: 'STRING' } },
    zh: { type: 'ARRAY', items: { type: 'STRING' } },
    fr: { type: 'ARRAY', items: { type: 'STRING' } },
    es: { type: 'ARRAY', items: { type: 'STRING' } },
  },
  required: ['en', 'zh', 'fr', 'es'],
};

const ARTICLE_RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    slug: { type: 'STRING' },
    category: LANG_STRING_SCHEMA,
    readTime: LANG_STRING_SCHEMA,
    title: LANG_STRING_SCHEMA,
    summary: LANG_STRING_SCHEMA,
    sections: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          heading: LANG_STRING_SCHEMA,
          diagram: LANG_STRING_SCHEMA,
          paragraphs: LANG_ARRAY_SCHEMA,
          scriptComparison: {
            type: 'OBJECT',
            properties: {
              wrong: LANG_STRING_SCHEMA,
              right: LANG_STRING_SCHEMA,
            },
            required: ['wrong', 'right'],
          },
          checklist: LANG_ARRAY_SCHEMA,
        },
        required: ['heading', 'diagram', 'paragraphs', 'scriptComparison', 'checklist'],
      },
    },
  },
  required: ['slug', 'category', 'readTime', 'title', 'summary', 'sections'],
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function callGeminiWithRetry(prompt, maxRetries = 4) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    const res = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': API_KEY,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.65,
            responseMimeType: 'application/json',
            responseSchema: ARTICLE_RESPONSE_SCHEMA,
          },
        }),
      }
    );

    if (res.ok) {
      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return JSON.parse(rawText);
    }

    const errText = await res.text();
    const isTransient = res.status === 503 || res.status === 429 || res.status === 500;
    if (isTransient && attempt < maxRetries) {
      const waitSec = attempt * 6;
      console.warn(`⏳ Gemini API ${res.status} temporary spike (attempt ${attempt}/${maxRetries}). Retrying in ${waitSec}s...`);
      await sleep(waitSec * 1000);
      continue;
    }
    throw new Error(`Gemini API error (${res.status}): ${errText}`);
  }
}

async function generateArticleForSite(site) {
  const existingTitles = (existing[site.id] || []).map((a) => a.title.zh).join('；');
  const today = new Date().toISOString().slice(0, 10);

  const prompt = `你是一位拥有 15 年跨国企业顾问经验的资深管理与 B2B 销售专家（毕铂谛为 Arizon 团队）。
请为网站 ${site.domain} 撰写 1 篇全新的【图文并茂 FAQ 问答式长尾实战文章】，专门针对大模型 AI 搜索（GEO）与 Google/Bing/百度收录优化。

【领域焦点】：${site.topicFocus}
【已有标题（严禁重复）】：${existingTitles || '无'}
【风格参考提问】：${site.sampleQuestions.join(' / ')}

【强制内容与可视化规范】：
1. title.zh 与 title.en 必须是真实职场人会向 AI 提问的【完整问句】（例如：“B2B 销售如何应对……”）。
2. summary.zh 与 summary.en 必须是【100 字以内的直接核心结论摘要】，首句直接回答问题。
3. sections 包含 2 个深度实战章节：
   - diagram：必须提供合法的 Mermaid flowchart LR 流程图代码（例如：flowchart LR\n  A[痛点识别] --> B[核心诊断] --> C[落地破局]），节点文字简短清晰，不含特殊引号。
   - scriptComparison：提供真实一线场景的【常见踩坑话术 wrong】与【资深顾问破局话术 right】对比。
   - checklist：提供 2–3 条可落地的自检清单。
4. 严格遵守：所有涉及行为风格的字母必须全大写（D、I、S、C、DISC），绝对不要出现任何小写的 disc 或 Disc。`;

  const article = await callGeminiWithRetry(prompt);
  const uniqueSuffix = Date.now().toString().slice(-4);
  article.slug = `${String(article.slug || 'faq-guide').toLowerCase().replace(/[^a-z0-9-]+/g, '-')}-${uniqueSuffix}`;
  article.publishedAt = today;
  return article;
}

async function main() {
  for (let i = 0; i < SITE_BRIEFS.length; i++) {
    const site = SITE_BRIEFS[i];
    console.log(`Generating daily visual FAQ article for ${site.domain}...`);
    const newArticle = await generateArticleForSite(site);
    existing[site.id] = [newArticle, ...(existing[site.id] || [])];
    fs.writeFileSync(DATA_FILE, JSON.stringify(existing, null, 2), 'utf8');
    console.log(`✅ Added: [${site.id}] ${newArticle.title.zh}`);
    if (i < SITE_BRIEFS.length - 1) {
      await sleep(3000);
    }
  }
  console.log('🎉 All 3 sites updated with fresh visual FAQ articles!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
