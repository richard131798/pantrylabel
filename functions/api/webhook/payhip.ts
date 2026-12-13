import {getSettingsMap, json, type Env, invalidateOverviewCache } from '../_auth';
import { SITE } from '../../../src/config/site';

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function generateUnlockCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const arr = new Uint8Array(8);
  crypto.getRandomValues(arr);
  return `${SITE.initials}-` + Array.from(arr, (b) => chars[b % chars.length]).join('');
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    if (!context.env.DB) return json({ ok: false, error: 'Database unavailable.' }, 500);

    const body = (await context.request.json().catch(() => ({}))) as Record<string, any>;
    const settings = await getSettingsMap(context.env.DB);

    let apiKey = '';
    try {
      const providers = settings.payment_providers_json ? JSON.parse(settings.payment_providers_json) : [];
      const payhip = Array.isArray(providers) ? providers.find((p: any) => p.id === 'payhip') : null;
      apiKey = String(payhip?.secretKey || '').trim();
    } catch {}

    if (!apiKey) {
      return json({ ok: false, error: 'Payhip API key not configured in /admin.' }, 403);
    }

    const incomingSig = String(body.signature || '').trim().toLowerCase();
    const expectedSig = await sha256Hex(apiKey);
    if (!incomingSig || !timingSafeEqual(incomingSig, expectedSig)) {
      return json({ ok: false, error: 'Invalid Payhip webhook signature.' }, 401);
    }

    const eventType = String(body.type || body.event || '').toLowerCase();
    const email = String(body.email || '').trim().toLowerCase();
    const orderId = String(body.id || `PAYHIP_${Date.now()}`).trim().slice(0, 64);

    // Multi-site Payhip guard: ignore sales belonging to other sites (e.g. SelfHostAlt)
    const items = Array.isArray(body.items) ? body.items : [];
    if (items.length > 0) {
      const payhipRe = new RegExp(SITE.payhipProductMatch, 'i');
      const matchesProduct = items.some((it: any) =>
        payhipRe.test(`${it?.product_key || ''} ${it?.product_name || ''} ${it?.product_link || ''}`)
      );
      if (!matchesProduct) {
        return json({ ok: true, ignored: true, reason: 'different_product' });
      }
    }

    const rawPrice = Number(body.price || 0);
    const amountUsd = rawPrice >= 100 ? Number((rawPrice / 100).toFixed(2)) : rawPrice > 0 ? rawPrice : 14.9;

    if (eventType === 'paid') {
      const unlockCode = generateUnlockCode();
      
      // Direct paid-order attribution closure: explicit webhook metadata -> 45-min recent checkout_click fallback (zero new D1 indexes)
      let orderReferrer = '';
      try {
        try { await context.env.DB.prepare("ALTER TABLE orders ADD COLUMN referrer TEXT DEFAULT ''").run(); } catch {}
        const rawMetaRef = String(
          (typeof payload !== 'undefined' && (payload?.object?.metadata?.mf_attr || payload?.object?.metadata?.referrer || payload?.data?.metadata?.mf_attr || payload?.metadata?.mf_attr || payload?.passthrough)) ||
          (typeof body !== 'undefined' && (body?.data?.metadata?.mf_attr || body?.data?.passthrough || body?.metadata?.mf_attr)) ||
          (typeof data !== 'undefined' && (data?.metadata?.mf_attr || data?.passthrough)) ||
          ''
        ).trim().slice(0, 200);
        if (rawMetaRef) {
          orderReferrer = rawMetaRef;
        } else {
          const recentCk = await context.env.DB.prepare(
            "SELECT referrer FROM events WHERE type = 'checkout_click' AND referrer != '' AND created_at >= datetime('now', '-45 minutes') ORDER BY id DESC LIMIT 1"
          ).first<{ referrer?: string }>();
          if (recentCk?.referrer) orderReferrer = String(recentCk.referrer).slice(0, 200);
        }
      } catch {}
      try {
        await context.env.DB.prepare(
          `INSERT INTO orders (order_id, buyer_email, unlock_code, amount_usd, provider, status, referrer)
           VALUES (?, ?, ?, ?, 'payhip', 'paid', ?)
           ON CONFLICT(order_id) DO UPDATE SET status = 'paid', buyer_email = excluded.buyer_email, referrer = COALESCE(NULLIF(orders.referrer, ''), excluded.referrer)`
        )
          .bind(orderId, email || `buyer@${SITE.domain}`, unlockCode, amountUsd, orderReferrer)
          .run();
      } catch {
        await context.env.DB.prepare(
          `INSERT INTO orders (order_id, buyer_email, unlock_code, amount_usd, provider, status)
           VALUES (?, ?, ?, ?, 'payhip', 'paid')
           ON CONFLICT(order_id) DO UPDATE SET status = 'paid', buyer_email = excluded.buyer_email`
        )
          .bind(orderId, email || `buyer@${SITE.domain}`, unlockCode, amountUsd)
          .run();
      }

      const saved = await context.env.DB.prepare('SELECT unlock_code FROM orders WHERE order_id = ?')
        .bind(orderId)
        .first<{ unlock_code?: string }>();
      const finalCode = saved?.unlock_code || unlockCode;

      const resendKey = (settings.resend_api_key_override || '').trim() || context.env.RESEND_API_KEY || '';
      const resendFrom = (settings.resend_from || '').trim() || `${SITE.name} <${SITE.email}>`;

      if (resendKey && email && email.includes('@')) {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: resendFrom,
            to: [email],
            subject: `Your ${SITE.name} Unlock Code: ${finalCode}`,
            html: `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;padding:24px;color:#1c1917;background:#faf8f4;border-radius:12px;border:1px solid #e7e2d9;">
              <h2 style="margin:0 0 10px;color:${SITE.guideTheme.accent};">Thank you for your order!</h2>
              <p style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#44403c;">Your ${SITE.productName} is unlocked. Use the code below (or simply enter your purchase email <strong>${email}</strong>) in the editor:</p>
              <div style="margin:18px 0;padding:14px;background:#ffffff;border:1px solid #d9d2c5;border-radius:8px;text-align:center;font-family:monospace;font-size:22px;font-weight:bold;letter-spacing:2px;color:#1c1917;">${finalCode}</div>
              <p style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;"><a href="${SITE.url}${SITE.primaryCtaHref}#unlock=${encodeURIComponent(finalCode)}" style="display:inline-block;padding:10px 18px;background:${SITE.guideTheme.accent};color:#ffffff;text-decoration:none;border-radius:8px;font-weight:bold;">1-Click Activate &amp; Open Editor →</a></p>
              <p style="font-family:Arial,sans-serif;font-size:12px;color:#78716c;margin-top:18px;">Order ID: ${orderId} · Includes unlimited recipe edits, SVG/PDF exports &amp; re-downloads. Need help? Simply reply to this email.</p>
            </div>`,
          }),
        }).catch(() => {});
      }

      invalidateOverviewCache();
      return json({ ok: true, action: 'paid', order_id: orderId, unlock_code: finalCode });
    }

    if (eventType === 'refunded') {
      await context.env.DB.prepare(
        "UPDATE orders SET status = 'refunded' WHERE order_id = ? OR (LOWER(buyer_email) = ? AND provider = 'payhip' AND status = 'paid')"
      )
        .bind(orderId, email)
        .run();
      invalidateOverviewCache();
      return json({ ok: true, action: 'refunded', order_id: orderId });
    }

    return json({ ok: true, ignored: true, event: eventType || 'unknown' });
  } catch (e: any) {
    return json({ ok: false, error: e?.message || 'Payhip webhook processing failed.' }, 500);
  }
};
