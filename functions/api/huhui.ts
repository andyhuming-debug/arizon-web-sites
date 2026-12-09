export const onRequestGet = async (context: any) => {
  const kv = context.env?.HUHUI_KV;
  if (kv) {
    const saved = await kv.get('site_data', 'json');
    if (saved) {
      return new Response(JSON.stringify(saved), {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      });
    }
  }
  return new Response(JSON.stringify(null), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
};

export const onRequestPost = async (context: any) => {
  try {
    const env = context.env || {};
    const adminPass = String(env.ADMIN_PASSWORD || 'huhui2026').trim();
    const body = await context.request.json();
    const inputPass = String(body.password || '').trim();

    if (!inputPass || inputPass !== adminPass) {
      return new Response(
        JSON.stringify({ ok: false, error: '管理密码错误，请核对后重新输入' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const kv = env.HUHUI_KV;
    if (!kv) {
      return new Response(
        JSON.stringify({ ok: false, error: '存储空间未绑定：请在 Cloudflare Settings -> Bindings 绑定 HUHUI_KV' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (body.action === 'login') {
      const saved = await kv.get('site_data', 'json');
      return new Response(JSON.stringify({ ok: true, data: saved }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    await kv.put('site_data', JSON.stringify(body.data));
    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ ok: false, error: err?.message || '服务器处理失败' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
