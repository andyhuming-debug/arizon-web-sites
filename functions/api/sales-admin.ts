export const onRequestPost = async (context: any) => {
  try {
    const env = context.env || {};
    const adminPass = String(env.SALES_ADMIN_PASSWORD || env.ADMIN_PASSWORD || 'arizon2026').trim();
    const body = await context.request.json();
    const inputPass = String(body.password || '').trim();

    if (!inputPass || inputPass !== adminPass) {
      return new Response(
        JSON.stringify({ ok: false, error: '管理密码错误，请核对后重新输入' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const kv = env.SALES_KV;
    if (!kv) {
      return new Response(
        JSON.stringify({ ok: false, error: '存储空间未绑定：请在 Cloudflare salesmap101 项目的 Settings -> Bindings 绑定 SALES_KV' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const leads: any[] = (await kv.get('sales_leads', 'json')) || [];

    if (body.action === 'delete' && body.id) {
      const filtered = leads.filter((item) => item.id !== body.id);
      await kv.put('sales_leads', JSON.stringify(filtered));
      return new Response(JSON.stringify({ ok: true, leads: filtered }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ ok: true, leads }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ ok: false, error: err?.message || '服务器处理失败' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
