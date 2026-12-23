import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';

test('GET /health answers ok', async (t) => {
  const port = 3000 + Math.floor(Math.random() * 1000);
  const server = spawn(process.execPath, ['src/server.js'], { env: { ...process.env, PORT: String(port) } });
  t.after(() => server.kill());

  let res;
  for (let attempt = 0; attempt < 50 && !res; attempt += 1) {
    res = await fetch(`http://127.0.0.1:${port}/health`).catch(() => delay(100));
  }

  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
});
