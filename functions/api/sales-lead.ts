export const onRequestPost = async (context: any) => {
  try {
    const body = await context.request.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const profileCode = String(body.profileCode || '').trim();
    const scores = body.scores || {};

    if (!name || !email) {
      return new Response(
        JSON.stringify({ ok: false, error: '请填写您的姓名和邮箱地址' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const kv = context.env?.HUHUI_KV;
    if (kv) {
      const existing = (await kv.get('sales_leads', 'json')) || [];
      existing.unshift({
        id: String(Date.now()),
        name,
        email,
        profileCode,
        scores,
        createdAt: new Date().toISOString(),
      });
      await kv.put('sales_leads', JSON.stringify(existing.slice(0, 500)));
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
