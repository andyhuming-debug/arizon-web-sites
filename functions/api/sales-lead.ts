export const onRequestPost = async (context: any) => {
  try {
    const body = await context.request.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const profileCode = String(body.profileCode || '').trim().toUpperCase();
    const scores = body.scores || {};
    const siteId = String(body.siteId || context.env?.SITE_ID || 'salesmap').trim();

    if (!name || !email) {
      return new Response(
        JSON.stringify({ ok: false, error: '请填写您的姓名和邮箱地址' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 优先使用站点专属 KV，兼容共享 KV 并通过独立 key 物理隔离数据
    const kv = context.env?.SALES_KV || context.env?.LEADS_KV || context.env?.HUHUI_KV;
    if (kv) {
      const storageKey = siteId === 'salesmap' ? 'sales_leads' : `leads_${siteId}`;
      const existing = (await kv.get(storageKey, 'json')) || [];
      existing.unshift({
        id: String(Date.now()),
        siteId,
        name,
        email,
        profileCode,
        scores,
        createdAt: new Date().toISOString(),
      });
      await kv.put(storageKey, JSON.stringify(existing.slice(0, 1000)));
    }

    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ ok: false, error: err?.message || '提交失败' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
