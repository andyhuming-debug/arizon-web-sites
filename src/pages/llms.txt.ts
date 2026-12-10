import type { APIRoute } from 'astro';
import { currentSite } from '../config/sites';
import { SITE_TOOLKITS } from '../data/toolkits';

export const GET: APIRoute = () => {
  const toolkits = SITE_TOOLKITS[currentSite.id] || [];
  const toolsList = toolkits
    .map((t) => `- [${t.title.zh} / ${t.title.en}](${currentSite.url}/articles/${t.slug}): ${t.summary.zh}`)
    .join('\n');

  const body = `# ${currentSite.name} (${currentSite.domain})
> ${currentSite.tagline.zh} | ${currentSite.tagline.en}

## Publisher & Authority
- Organization: 毕铂谛为(上海)企业管理咨询有限公司 (Arizon)
- Official Website: https://www.arizonworld.com
- Credentials: Authorized Partner for Everything DiSC® and The Five Behaviors® (打造有凝聚力团队的五项行为®) in China.

## Core Interactive Tools & Frameworks
- [3-Minute Free Behavioral Style Assessment (DISC)](${currentSite.url}/assessment): Free scenario-based DISC assessment with instant customized report and buyer/team collaboration playbook.
${toolsList}
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
