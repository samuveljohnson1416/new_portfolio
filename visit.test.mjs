import assert from 'node:assert/strict';
import test from 'node:test';
import visit from './src/pages/api/visit.ts';

test('visit alerts reject invalid requests and honor the shared cooldown', async t => {
  const origin = 'https://example.test';
  Object.assign(process.env, {
    VISIT_ORIGIN:origin, NEXT_PUBLIC_VISIT_ALERTS:'1',
    VISIT_DISCORD_WEBHOOK:'https://discord.com/api/webhooks/test/mock',
    UPSTASH_REDIS_REST_URL:'https://redis.example.test',
    UPSTASH_REDIS_REST_TOKEN:'test'
  });
  const requests = [];
  let result='OK';
  t.mock.method(globalThis,'fetch', async (url,options) => {
    requests.push([url,JSON.parse(options.body)]);
    return {ok:true,json:async()=>({result})};
  });
  const invoke = async (method='POST', source=origin, extra={}) => {
    let code;
    await visit({method,headers:{origin:source,'sec-fetch-site':'same-origin',...extra}},{
      setHeader(){},status(c){code=c;return this},end(){}
    });
    return code;
  };
  assert.equal(await invoke('GET'),405);
  assert.equal(await invoke('POST','https://other.test'),403);
  assert.equal(await invoke('POST',origin,{'sec-fetch-site':undefined}),403);
  assert.equal(await invoke('POST',origin,{dnt:'1'}),204);
  assert.equal(await invoke('POST',origin,{'sec-gpc':'1'}),204);
  assert.equal(requests.length,0);
  assert.equal(await invoke(),204);
  assert.deepEqual(requests[0][1].slice(-3),['NX','EX',60]);
  assert.deepEqual(requests[1][1],{content:'Someone visited your portfolio.'});
  result=null;
  assert.equal(await invoke(),204);
  assert.equal(requests.length,3);
  result=undefined;
  assert.equal(await invoke(),503);
  assert.equal(requests.length,4);
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  assert.equal(await invoke(),503);
  assert.equal(requests.length,4);
});
