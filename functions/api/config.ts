import { getSettingsMap, json, type Env } from './_auth';
import { getCachedPublicConfig, setCachedPublicConfig } from './_auth';
import { SITE } from '../../src/config/site';

export const onRequestGet = async (context: { request: Request; env: Env }) => {
  const cached = getCachedPublicConfig(60_000);
  if (cached) return json(cached, 200, { 'Cache-Control': 'public, max-age=60' });
  const map = await getSettingsMap(context.env.DB);
  let affiliates: { slug: string; name: string; desc: string; enabled: boolean }[] = [];
  try {
    const parsed = map.affiliates_json ? JSON.parse(map.affiliates_json) : [];
    if (Array.isArray(parsed)) {
      affiliates = parsed
        .filter((a: any) => a && a.enabled && a.url && a.slug)
        .map((a: any) => ({
          slug: String(a.slug),
          name: String(a.name || a.slug),
          desc: String(a.desc || ''),
          enabled: true,
        }));
    }
  } catch {}

  const payload = {
    ok: true,
    checkoutUrl: map.checkout_url || '',
    backupCheckoutUrl: map.backup_checkout_url || '',
    priceUsd: Number(map.price_usd || String(SITE.priceUsd)) || SITE.priceUsd,
    affiliates,
  };
  setCachedPublicConfig(payload);
  return json(payload, 200, { 'Cache-Control': 'public, max-age=60' });
};
