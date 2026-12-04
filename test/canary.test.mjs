import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/index.mjs';
test('synthetic worker response', async () => {
  const result = await worker.fetch();
  assert.equal(result.status, 200);
  assert.match(result.headers.get('content-type'), /^text\/plain/);
  assert.equal(await result.text(), 'IDV BUILD CANARY PASS');
});
