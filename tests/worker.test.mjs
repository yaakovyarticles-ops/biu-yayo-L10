import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/worker.js';

const call = (path, method = 'GET') => worker.fetch(new Request('https://example.test/' + path, {method}));
test('catalog and dish queries agree', async () => {
  const { menu } = await call('').json();
  assert.equal(menu.length, 3);
  for (const {id, dish} of menu) {
    const r = call('?dish=' + id);
    assert.equal(r.status, 200);
    assert.match(r.headers.get('Content-Type'), /application\/json/);
    assert.equal(r.headers.get('Access-Control-Allow-Origin'), '*');
    const item = await r.json();
    assert.equal(item.dish, dish);
    assert.equal(item.nuts, [true, false, true][id - 1]);
    assert.match(item.answer, item.nuts ? /^כן/ : /^לא/);
  }
});
test('unknown, missing or ambiguous dish number', async () => {
  for (const id of ['0','', '4', '01', 'abc', '1&dish=2']) {
    const r = call('?dish=' + id);
    assert.equal(r.status, 400);
    assert.equal(r.headers.get('Access-Control-Allow-Origin'), '*');
    assert.ok((await r.json()).error);
  }
});
test('route and HTTP methods', () => {
  assert.equal(call('other').status, 404);
  assert.equal(call('', 'POST').status, 405);
  assert.equal(call('', 'OPTIONS').status, 204);
});
