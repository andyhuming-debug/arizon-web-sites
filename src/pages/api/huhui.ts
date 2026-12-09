import type { APIRoute } from 'astro';

export interface CaseItem {
  id: string;
  tag: string;
  title: string;
  desc: string;
  date: string;
  image?: string;
}

export interface HuhuiSiteData {
  notice: string;
  phone: string;
  address: string;
  cases: CaseItem[];
}

export const DEFAULT_HUHUI_DATA: HuhuiSiteData = {
  notice: '九江市柴桑区门店现场快修 + 上门检测服务，智能手机、家用电器、液晶大屏工程先检测后报价！',
  phone: '139 7020 5868',
  address: '江西省九江市柴桑区庐山西路152号',
  cases: [
    {
      id: '1',
      tag: '智能手机维修 · 现场立等可取',
      title: '苹果 / 华为 / 小米等智能手机内外屏碎裂、电池老化与主板芯片精修',
      desc: '提供原厂品质屏幕总成更换、高容量安全电池换新、手机进水除湿清洗及不开机/无信号主板芯片级维修，到店立等可取，数据安全有保障。',
      date: '2026-12',
    },
    {
      id: '2',
      tag: '家用电器维修 · 快速上门',
      title: '液晶电视有声音无图像 / 屏幕闪烁？背光灯条与电源板上门排查精修',
      desc: '针对主流品牌液晶电视黑屏、花屏，以及空调、洗衣机、冰箱等家用电器故障，提供九江柴桑区及周边快速上门检测与芯片级维修服务。',
      date: '2026-12',
    },
    {
      id: '3',
      tag: '商显工程 · 液晶显示屏安装',
      title: '企业会议室大屏与商超液晶拼接屏：承重支架安装与信号调试工程',
      desc: '承接九江本地企事业单位、学校、医院及连锁商超的液晶拼接屏、广告机墙面/落地支架安装、矩阵布线及画面校准工程维保。',
      date: '2026-12',
    },
  ],
};

export const GET: APIRoute = async ({ locals }) => {
  try {
    const kv = (locals as any)?.runtime?.env?.HUHUI_KV;
    if (kv) {
      const saved = await kv.get('site_data', 'json');
      if (saved) {
        return new Response(JSON.stringify(saved), {
          headers: { 'Content-Type': 'application/json' },
        });
      }
    }
  } catch (e) {
    console.error(e);
  }
  return new Response(JSON.stringify(DEFAULT_HUHUI_DATA), {
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const env = (locals as any)?.runtime?.env || {};
    const adminPass = String(env.ADMIN_PASSWORD || import.meta.env.ADMIN_PASSWORD || 'huhui2026').trim();
    const body = await request.json();
    const inputPass = String(body.password || '').trim();

    if (!inputPass || inputPass !== adminPass) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: '管理密码错误（请核对 Cloudflare Variables 中的 ADMIN_PASSWORD 值，注意区分大小写）',
        }),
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

    const newData: HuhuiSiteData = {
      notice: String(body.data.notice || ''),
      phone: String(body.data.phone || '139 7020 5868'),
      address: String(body.data.address || '江西省九江市柴桑区庐山西路152号'),
      cases: Array.isArray(body.data.cases) ? body.data.cases : [],
    };

    await kv.put('site_data', JSON.stringify(newData));
    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ ok: false, error: err?.message || '保存失败' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
