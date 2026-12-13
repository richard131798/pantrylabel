import { clearSessionCookie, createSessionCookie, json, type Env } from '../_auth';

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const body = (await context.request.json().catch(() => ({}))) as { password?: string };
  const expected = context.env.ADMIN_PASSWORD || '';
  if (!expected || body.password !== expected) {
    return json({ ok: false, error: 'Invalid password.' }, 401);
  }
  const cookie = await createSessionCookie(context.env);
  return json({ ok: true }, 200, { 'Set-Cookie': cookie });
};

export const onRequestDelete = async () => {
  return json({ ok: true }, 200, { 'Set-Cookie': clearSessionCookie() });
};
