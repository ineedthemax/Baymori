const reply = (status) => Response.json({accepted: status === 200}, {
  status, headers: {'Cache-Control': 'no-store'}
});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/inquiries') return reply(404);
    if (request.method !== 'POST') return reply(405);
    if (request.headers.get('Origin') !== url.origin) return reply(403);
    if (!request.headers.get('Content-Type')?.startsWith('application/json')) return reply(415);
    if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL || !env.INQUIRY_LIMIT) return reply(503);
    try {
      const limit = await env.INQUIRY_LIMIT.limit({key: request.headers.get('CF-Connecting-IP') || 'unknown'});
      if (!limit.success) return reply(429);
      const reader = request.body?.getReader();
      if (!reader) return reply(400);
      const chunks = [];
      let size = 0;
      while (true) {
        const {done, value} = await reader.read();
        if (done) break;
        size += value.length;
        if (size > 16384) { await reader.cancel(); return reply(413); }
        chunks.push(value);
      }
      let data;
      try { data = JSON.parse(await new Blob(chunks).text()); } catch { return reply(400); }
      const lengths = {name:100, email:254, business:150, website:300, service:100, details:1200, source:80};
      if (!data || Object.entries(lengths).some(([key, max]) =>
        typeof data[key] !== 'string' || data[key].length > max)) return reply(400);
      if (!['project','transfer'].includes(data.kind) || !data.name.trim() ||
          !data.service.trim() || data.details.trim().length < 10 ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
          !/^[0-9a-f-]{36}$/i.test(data.id) ||
          (data.kind === 'transfer' && !data.website.trim())) return reply(400);
      const sent = await fetch('https://api.resend.com/emails', {
        method:'POST', signal: AbortSignal.timeout(12000),
        headers:{Authorization:'Bearer '+env.RESEND_API_KEY, 'Content-Type':'application/json', 'Idempotency-Key':'baymori-inquiry-'+data.id},
        body:JSON.stringify({from:env.RESEND_FROM_EMAIL, to:['max@kijijimgmt.com'], reply_to:data.email,
          subject:'Baymori '+data.kind+' inquiry',
          text:Object.keys(lengths).map(key => key+': '+data[key]).join('\n')})
      });
      return reply(sent.ok ? 200 : 503);
    } catch { return reply(503); }
  }
};
