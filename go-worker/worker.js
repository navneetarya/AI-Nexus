const DEST = {
  elevenlabs: 'https://try.elevenlabs.io/earuakibkmz9',
  murf: 'https://get.murf.ai/ilypoqhxvxsj',
};
const BOT = /bot|crawl|spider|slurp|preview|headless|python|curl|wget|fetch/i;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const slug = url.pathname.split('/')[2];
    if (!Object.hasOwn(DEST, slug)) return new Response('Not found', { status: 404 });

    const ua = req.headers.get('user-agent') || '';
    const purpose = req.headers.get('sec-purpose') || '';
    const bot = !ua || BOT.test(ua) || /prefetch|prerender/i.test(purpose) || req.method !== 'GET';

    env.CLICKS?.writeDataPoint({
      indexes: [slug],
      blobs: [
        slug,
        url.searchParams.get('sid2') || '',
        req.cf?.country || '',
        req.cf?.asOrganization || '',
        ua.slice(0, 200),
        bot ? 'bot' : 'human',
      ],
    });
    if (bot) return new Response(null, { status: 204, headers: { 'x-robots-tag': 'noindex' } });

    const out = new URL(DEST[slug]);
    for (const key of ['sid1', 'sid2']) {
      const value = url.searchParams.get(key);
      if (value) out.searchParams.set(key, value);
    }
    return new Response(null, {
      status: 302,
      headers: { location: out.toString(), 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
    });
  },
};
