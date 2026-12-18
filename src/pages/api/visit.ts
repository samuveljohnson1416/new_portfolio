import type { NextApiRequest, NextApiResponse } from 'next';

export const config = { api: { bodyParser: false } };

export default async function visit(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control','no-store');
  if (req.method !== 'POST') return res.status(405).end();
  if (req.headers.dnt === '1' || req.headers['sec-gpc'] === '1') return res.status(204).end();
  const { VISIT_ORIGIN, VISIT_DISCORD_WEBHOOK, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN } = process.env;
  if (!VISIT_ORIGIN || req.headers.origin !== VISIT_ORIGIN || req.headers['sec-fetch-site'] !== 'same-origin')
    return res.status(403).end();
  if (process.env.NEXT_PUBLIC_VISIT_ALERTS !== '1' || !VISIT_DISCORD_WEBHOOK?.startsWith('https://discord.com/api/webhooks/')
      || !UPSTASH_REDIS_REST_URL?.startsWith('https://') || !UPSTASH_REDIS_REST_TOKEN)
    return res.status(503).end();

  try {
    // One atomic cooldown across function instances. No visitor identifier.
    const lock = await fetch(UPSTASH_REDIS_REST_URL, {
      method:'POST', redirect:'error', signal:AbortSignal.timeout(2500),
      headers:{Authorization:'Bearer '+UPSTASH_REDIS_REST_TOKEN,'Content-Type':'application/json'},
      body:JSON.stringify(['SET','portfolio:alert:'+VISIT_ORIGIN,'1','NX','EX',60])
    });
    if (!lock.ok) return res.status(503).end();
    const {result} = await lock.json();
    if (result === null) return res.status(204).end();
    if (result !== 'OK') return res.status(503).end();
    const sent = await fetch(VISIT_DISCORD_WEBHOOK, {
      method:'POST', redirect:'error', signal:AbortSignal.timeout(3000),
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({content:'Someone visited your portfolio.'})
    });
    return res.status(sent.ok ? 204 : 502).end();
  } catch { return res.status(503).end(); }
}
