import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/inquiry.mjs';
test('only confirms a valid inquiry after provider acceptance', async t => {
  const env = {RESEND_API_KEY:'test', RESEND_FROM_EMAIL:'test@example.org', INQUIRY_LIMIT:{limit:async()=>({success:true})}};
  const data = {name:'Demo',email:'demo@example.org',kind:'project',service:'Website build',details:'Example inquiry',source:'referral',business:'',website:'',id:crypto.randomUUID()};
  const send = (values=data) => worker.fetch(new Request('https://example.org/api/inquiries', {method:'POST',headers:{Origin:'https://example.org','Content-Type':'application/json'},body:JSON.stringify(values)}),env);
  const provider=t.mock.method(globalThis,'fetch',async()=>new Response(null,{status:503}));
  assert.equal((await send({...data,kind:'transfer'})).status,400);
  assert.equal(provider.mock.callCount(),0);
  assert.equal((await send()).status,503);
  provider.mock.mockImplementation(async()=>new Response('{}'));
  assert.deepEqual(await (await send()).json(),{accepted:true});
  const options=provider.mock.calls.at(-1).arguments[1];
  assert.equal(JSON.parse(options.body).reply_to,data.email);
  assert.match(JSON.parse(options.body).text,/source: referral/);
  assert.equal(options.headers['Idempotency-Key'],'baymori-inquiry-'+data.id);
});
