import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
import { createRequire } from 'node:module';
const realRequire = createRequire(import.meta.url);
function load(path, mocks = {}) {
  const source = fs.readFileSync(path, 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } }).outputText;
  const mod = { exports: {} };
  const req = (name) => Object.hasOwn(mocks, name) ? mocks[name] : realRequire(name);
  new Function('exports', 'module', 'require', compiled)(mod.exports, mod, req);
  return mod.exports;
}
const helper = load('lib/public-request.ts');
const next = { NextResponse: { json: (body, init) => Response.json(body, init) }, after: () => {} };
const req = (body) => new Request('http://localhost', {method:'POST',body});

test('OAuth endpoints return 410 without making an exchange', async () => {
  for (const path of ['app/api/auth/zoho/callback/route.ts','app/api/bookings/callback/route.ts']) {
    const res = await load(path).GET();
    assert.equal(res.status, 410); assert.equal(res.headers.get('cache-control'), 'no-store');
    assert.doesNotMatch(await res.text(), /token/i);
  }
});
test('lead route rejects malformed and oversized bodies without provider calls', async () => {
  let calls = 0;
  const route = load('app/api/leads/route.ts', {'@/lib/public-request': helper, 'next/server': next, '@/lib/leads': {submitLead: () => { calls++; }}, '@/lib/meta-capi': {}});
  assert.equal((await route.POST(req('{'))).status, 400);
  assert.equal((await route.POST(req('x'.repeat(32769)))).status, 400);
  assert.equal(calls, 0);
});
test('concurrent duplicate lead is rejected and provider is called once', async () => {
  let calls = 0, release;
  const pending = new Promise(resolve => { release = resolve; });
  const route = load('app/api/leads/route.ts', {'@/lib/public-request': helper, 'next/server': next, '@/lib/leads': {submitLead: async () => { calls++; await pending; return {success:true}; }}, '@/lib/meta-capi': {requestContext: () => ({})}});
  const body = JSON.stringify({formType:'contact', Lead_Reference:'synthetic-unique'});
  const first = route.POST(req(body));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal((await route.POST(req(body))).status, 409);
  release(); assert.equal((await first).status, 200); assert.equal(calls, 1);
});
test('provider rejection and timeout are not exposed by lead route', async () => {
  const route = load('app/api/leads/route.ts', {'@/lib/public-request': helper, 'next/server': next, '@/lib/leads': {submitLead: async () => { throw new Error('private provider detail'); }}, '@/lib/meta-capi': {}});
  const response = await route.POST(req('{"formType":"contact"}'));
  assert.equal(response.status, 500); assert.doesNotMatch(await response.text(), /private provider detail/);
});
test('booking rejects impossible and past dates before provider call', async () => {
  let calls = 0;
  const booking = load('lib/booking.ts', {'@/lib/zoho-bookings': {createZohoBookingsAppointment: () => { calls++; }}, '@/lib/forms/options': {DISCUSSION_TOPIC_OPTIONS: []}, '@/lib/leads': {formatAttribution: () => ''}});
  for (const date of ['2027-02-30','2000-01-01']) {
    const result = await booking.submitConsultationBooking({firstName:'Test',lastName:'User',email:'test@example.invalid',date,time:'10:00'});
    assert.equal(result.success, false); assert.equal(result.status, 400);
  }
  assert.equal(calls, 0);
});
test('Nia refuses model supplied confirmation for writes', async () => {
  let calls = 0;
  const nia = load('lib/nia/tools.ts', {'@/lib/leads': {submitLead: () => {calls++;}}, '@/lib/booking': {submitConsultationBooking: () => {calls++;}}, '@/lib/zoho-bookings': {}, '@/lib/forms/options': {}});
  for (const name of ['submit_growth_audit','submit_service_request','submit_partner_application','book_consultation']) assert.equal((await nia.executeNiaTool(name, {confirmed:true})).isError, true);
  assert.equal(calls, 0);
});
test('proposal route passes valid requests and rejects invalid actions from processor', async () => {
  let calls = 0;
  const route = load('app/api/proposal/respond/route.ts', {'@/lib/public-request': helper, 'next/server': next, '@/lib/proposal-response': {processProposalResponse: async (_token, action) => {calls++; return action === 'proceed' ? {status:'success',action} : {status:'error',code:'invalid_action'};}}});
  assert.equal((await route.POST(req(JSON.stringify({token:'synthetic',action:'proceed'})))).status, 200);
  assert.equal((await route.POST(req(JSON.stringify({token:'synthetic',action:'invalid'})))).status, 400);
  assert.equal((await route.POST(req('{}'))).status, 400); assert.equal(calls, 2);
});

test('proposal landing submits only on explicit confirmation and blocks repeated clicks', async () => {
  const refs = []; let refIndex = 0; let sent = 0;
  const react = { useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}], useRef: (v) => refs[refIndex++] ?? (refs[refIndex-1] = {current:v}) };
  const jsx = { jsx: (type, props) => ({type, props}), jsxs: (type, props) => ({type, props}) };
  const Button = () => null, ErrorView = () => null;
  const component = load('components/proposal/ProposalResponseClient.tsx', {'react':react, 'react/jsx-runtime':jsx, '@/components/proposal/ProposalProcessing':{}, '@/components/proposal/ProposalConfirmation':{}, '@/components/proposal/ProposalError':{ProposalError:ErrorView}, '@/components/ui/Container':{Container:()=>null}, '@/components/ui/Heading':{Heading:()=>null}, '@/components/ui/Button':{Button}, '@/lib/analytics':{trackConversion:()=>{}}, '@/lib/motion':{prefersReducedMotion:()=>true,wait:async()=>{}}});
  const original = globalThis.fetch;
  globalThis.fetch = async () => { sent++; return Response.json({status:'success',action:'proceed'}); };
  try {
    const tree = component.ProposalResponseClient({token:'synthetic',action:'proceed'});
    assert.equal(sent,0);
    function find(node) { if (!node || typeof node !== 'object') return; if (node.type === Button) return node; const children = node.props?.children; for (const child of Array.isArray(children) ? children : [children]) { const result = find(child); if (result) return result; } }
    const button = find(tree); assert.ok(button); button.props.onClick(); button.props.onClick(); assert.equal(sent,1);
    refIndex = 0; const invalid = component.ProposalResponseClient({token:'synthetic',action:'__proto__'}); assert.equal(invalid.type, ErrorView);
  } finally { globalThis.fetch = original; }
});

test('CRM provider requests carry a timeout and propagate abort without leaking details', async () => {
  const keys = ['ZOHO_CLIENT_ID','ZOHO_CLIENT_SECRET','ZOHO_REFRESH_TOKEN'];
  const old = keys.map(key => process.env[key]);
  keys.forEach(key => {process.env[key] = 'synthetic';});
  const original = globalThis.fetch; let signal;
  globalThis.fetch = async (_url, options) => { signal = options.signal; throw new DOMException('timeout', 'TimeoutError'); };
  try {
    const zoho = load('lib/zoho.ts');
    await assert.rejects(zoho.createZohoLead({First_Name:'Synthetic'}), {name:'TimeoutError'});
    assert.ok(signal instanceof AbortSignal);
  } finally {globalThis.fetch = original; keys.forEach((key, index) => { if (old[index] === undefined) delete process.env[key]; else process.env[key] = old[index]; });}
});
