import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
const source = fs.readFileSync('lib/public-request.ts', 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const mod = { exports: {} };
new Function('exports', 'module', compiled)(mod.exports, mod);
const { readLimitedJson, allowPublicRequest } = mod.exports;

test('bounded JSON accepts normal input and rejects oversized streams', async () => {
  assert.deepEqual(await readLimitedJson(new Request('http://localhost', { method: 'POST', body: '{"ok":true}' }), 20), { ok: true });
  await assert.rejects(readLimitedJson(new Request('http://localhost', { method: 'POST', body: 'x'.repeat(21) }), 20));
});
test('limiter rejects excess requests within a scope', () => {
  const req = new Request('http://localhost');
  assert.equal(allowPublicRequest(req, 'test', 1), true);
  assert.equal(allowPublicRequest(req, 'test', 1), false);
});
test('proposal landing does not submit in an effect', () => {
  const component = fs.readFileSync('components/proposal/ProposalResponseClient.tsx', 'utf8');
  assert.doesNotMatch(component, /useEffect/);
  assert.match(component, /onClick=\{submit\}/);
});
test('public OAuth callbacks do not exchange or disclose tokens', () => {
  for (const path of ['app/api/auth/zoho/callback/route.ts', 'app/api/bookings/callback/route.ts']) {
    const route = fs.readFileSync(path, 'utf8');
    assert.match(route, /status: 410/);
    assert.doesNotMatch(route, /fetch\(|refresh_token/);
  }
});
