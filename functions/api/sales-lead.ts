export const onRequestPost = async (context: any) => {
  try {
    const body = await context.request.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const profileCode = String(body.profileCode || '').trim().toUpperCase();
    const scores = body.scores || {};
    const siteId = String(body.siteId || context.env?.SITE_ID || 'salesmap').trim();
    const lang = String(body.lang || 'zh').trim();
    const report = body.report || null;

    if (!name || !email) {
      return new Response(
        JSON.stringify({ ok: false, error: '请填写您的姓名和邮箱地址' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 1. 写入 Cloudflare KV 潜客线索库
    const kv = context.env?.SALES_KV || context.env?.LEADS_KV || context.env?.HUHUI_KV;
    if (kv) {
      const storageKey = siteId === 'salesmap' ? 'sales_leads' : `leads_${siteId}`;
      const existing = (await kv.get(storageKey, 'json')) || [];
      existing.unshift({
        id: String(Date.now()),
        siteId,
        lang,
        name,
        email,
        profileCode,
        scores,
        createdAt: new Date().toISOString(),
      });
      await kv.put(storageKey, JSON.stringify(existing.slice(0, 1000)));
    }

    // 2. 调用 Resend HTTP API 发送完整测评报告邮件
    let emailSent = false;
    let emailError = '';
    const resendKey = String(context.env?.RESEND_API_KEY || '').trim();
    const fromEmail = String(context.env?.REPORT_FROM_EMAIL || 'Arizon Assessment <onboarding@resend.dev>').trim();

    if (resendKey && report) {
      const siteNames: Record<string, string> = {
        salesmap: 'SalesMap 101',
        tm: 'Training Manager',
        chinahrd: 'ChinaHRD Club',
      };
      const brandName = siteNames[siteId] || 'Arizon Assessment';
      const siteDomains: Record<string, string> = {
        salesmap: 'https://salesmap101.com',
        tm: 'https://training-manager.com',
        chinahrd: 'https://chinahrd.club',
      };
      const siteUrl = siteDomains[siteId] || 'https://salesmap101.com';

      const subjectMap: Record<string, string> = {
        zh: `【${brandName}】${name}，您的专属 DISC 行为风格测评报告（${profileCode}）`,
        en: `[${brandName}] ${name}, Your Personalized DISC Behavioral Profile (${profileCode})`,
        fr: `[${brandName}] ${name}, Votre Profil Comportemental DISC (${profileCode})`,
        es: `[${brandName}] ${name}, Tu Perfil Conductual DISC (${profileCode})`,
      };

      const totalQ = 16;
      const pct = (val: number) => Math.round(((val || 0) / totalQ) * 100);

      const prioritiesHtml = (report.priorities || [])
        .map((p: string) => `<li style="margin-bottom:6px;color:#065f46;">${p}</li>`)
        .join('');
      const blindSpotsHtml = (report.blindSpots || [])
        .map((b: string) => `<li style="margin-bottom:6px;color:#92400e;">${b}</li>`)
        .join('');
      const playbookHtml = (report.playbook || [])
        .map(
          (item: any) => `
          <div style="border:1px solid #e2e8f0;border-radius:10px;padding:14px;margin-bottom:12px;background:#f8fafc;">
            <div style="font-weight:bold;color:#0f172a;font-size:14px;margin-bottom:6px;">${item.label}</div>
            <div style="font-size:12px;color:#475569;margin-bottom:6px;"><strong>${report.cuePrefix || ''}</strong>${item.cues}</div>
            <div style="font-size:12px;color:#1e293b;background:#ffffff;padding:8px 10px;border-radius:6px;border:1px solid #e2e8f0;">
              <strong>${report.stratPrefix || ''}</strong>${item.strategy}
            </div>
          </div>`
        )
        .join('');

      const htmlBody = `
      <!doctype html>
      <html>
      <body style="margin:0;padding:0;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
        <div style="max-width:640px;margin:24px auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
          <div style="background:#0f172a;color:#ffffff;padding:28px 32px;">
            <div style="font-size:12px;letter-spacing:1px;color:#94a3b8;text-transform:uppercase;margin-bottom:6px;">${brandName} · DISC ASSESSMENT REPORT</div>
            <h1 style="margin:0;font-size:22px;line-height:1.4;">${report.title}</h1>
            <p style="margin:8px 0 0;font-size:13px;color:#cbd5e1;">${report.badge} · ${name} (${profileCode})</p>
          </div>

          <div style="padding:28px 32px;">
            <p style="font-size:14px;line-height:1.7;color:#334155;margin-top:0;">${report.summary}</p>

            <table style="width:100%;border-collapse:collapse;margin:20px 0;background:#f8fafc;border-radius:10px;">
              <tr>
                <td style="padding:12px;text-align:center;border-right:1px solid #e2e8f0;">
                  <div style="font-size:12px;color:#64748b;font-weight:bold;">D</div>
                  <div style="font-size:18px;font-weight:bold;color:#0f172a;">${pct(scores.D)}%</div>
                </td>
                <td style="padding:12px;text-align:center;border-right:1px solid #e2e8f0;">
                  <div style="font-size:12px;color:#64748b;font-weight:bold;">I</div>
                  <div style="font-size:18px;font-weight:bold;color:#0f172a;">${pct(scores.I)}%</div>
                </td>
                <td style="padding:12px;text-align:center;border-right:1px solid #e2e8f0;">
                  <div style="font-size:12px;color:#64748b;font-weight:bold;">S</div>
                  <div style="font-size:18px;font-weight:bold;color:#0f172a;">${pct(scores.S)}%</div>
                </td>
                <td style="padding:12px;text-align:center;">
                  <div style="font-size:12px;color:#64748b;font-weight:bold;">C</div>
                  <div style="font-size:18px;font-weight:bold;color:#0f172a;">${pct(scores.C)}%</div>
                </td>
              </tr>
            </table>

            <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:10px;padding:16px;margin-bottom:16px;">
              <div style="font-weight:bold;font-size:14px;color:#065f46;margin-bottom:8px;">${report.advTitle}</div>
              <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.6;">${prioritiesHtml}</ul>
            </div>

            <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:16px;margin-bottom:24px;">
              <div style="font-weight:bold;font-size:14px;color:#92400e;margin-bottom:8px;">${report.blindTitle}</div>
              <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.6;">${blindSpotsHtml}</ul>
            </div>

            <h2 style="font-size:16px;color:#0f172a;margin-bottom:12px;">${report.playbookTitle}</h2>
            ${playbookHtml}

            <div style="margin-top:28px;padding-top:20px;border-top:1px solid #e2e8f0;text-align:center;">
              <a href="${siteUrl}/articles" style="display:inline-block;background:#0f172a;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:8px;font-size:13px;font-weight:bold;">
                ${report.ctaExploreBtn || 'Explore Playbooks & Tools →'}
              </a>
              <p style="font-size:11px;color:#94a3b8;margin-top:16px;">
                © ${new Date().getFullYear()} ${brandName} · Powered by Arizon 毕铂谛为
              </p>
            </div>
          </div>
        </div>
      </body>
      </html>`;

      try {
        const mailRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [email],
            subject: subjectMap[lang] || subjectMap.en,
            html: htmlBody,
          }),
        });
        if (mailRes.ok) {
          emailSent = true;
        } else {
          const errText = await mailRes.text();
          emailError = errText;
          console.error('Resend API error:', errText);
        }
      } catch (mailErr: any) {
        emailError = mailErr?.message || 'Email fetch error';
        console.error('Email send exception:', mailErr);
      }
    }

    return new Response(JSON.stringify({ ok: true, emailSent, emailError }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ ok: false, error: err?.message || '提交失败' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
