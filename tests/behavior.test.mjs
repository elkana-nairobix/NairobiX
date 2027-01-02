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
  const body = JSON.stringify({formType:'general-enquiry', Lead_Reference:'synthetic-unique'});
  const first = route.POST(req(body));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal((await route.POST(req(body))).status, 409);
  release(); assert.equal((await first).status, 200);
  assert.equal((await route.POST(req(body))).status, 200);
  assert.equal((await route.POST(req(JSON.stringify({...JSON.parse(body),name:'Different'})))).status,409);
  assert.equal(calls, 1);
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

test('general enquiries validate before CRM access and omit missing business details', async () => {
  const sent = [];
  const leads = load('lib/leads.ts', {
    '@/lib/partnership': load('lib/partnership.ts', {'@/lib/engagement': load('lib/engagement.ts')}),
    '@/lib/engagement': load('lib/engagement.ts'),
    '@/lib/zoho': { createZohoLead: async data => { sent.push(data); return {ok: true}; } },
    '@/lib/attribution': { isLeadSource: () => false },
  });
  const data = {First_Name:'Synthetic', Email:'test@example.org', Description:'Test message'};
  for (const field of Object.keys(data)) {
    assert.equal((await leads.submitLead('contact', {...data, [field]:' '})).status, 400);
  }
  assert.equal((await leads.submitLead('contact', {...data, Email:'invalid'})).status, 400);
  assert.equal(sent.length, 0);
  assert.ok((await leads.submitLead('contact', data)).success);
  assert.equal(sent[0].Last_Name, data.First_Name);
  assert.ok(!sent[0].First_Name && !sent[0].Phone && !sent[0].Company);
  assert.match(sent[0].Description, /Test message/);
});

test('CRM HTTP success without a confirmed lead is not acceptance', async (t) => {
  const keys = ['ZOHO_CLIENT_ID', 'ZOHO_CLIENT_SECRET', 'ZOHO_REFRESH_TOKEN'];
  const old = keys.map(key => process.env[key]);
  keys.forEach(key => { process.env[key] = 'synthetic'; });
  t.after(() => keys.forEach((key, i) => {
    if (old[i] === undefined) delete process.env[key];
    else process.env[key] = old[i];
  }));
  const replies = [{access_token:'synthetic'}, {data:[]}, {data:[{status:'error'}]}, {data:[{status:'success',code:'SUCCESS',details:{id:'123'}}]}];
  t.mock.method(globalThis, 'fetch', async () => Response.json(replies.shift()));
  const zoho = load('lib/zoho.ts');
  for (const accepted of [false, false, true]) {
    assert.equal((await zoho.createZohoLead({Last_Name:'Synthetic'})).ok, accepted);
  }
});

test('Get started validates the seven fields and maps only approved commercial data', async () => {
  const sent = [];
  const engagement = load('lib/engagement.ts');
  const leads = load('lib/leads.ts', {
    '@/lib/partnership': load('lib/partnership.ts', {'@/lib/engagement': load('lib/engagement.ts')}),
    '@/lib/engagement': engagement,
    '@/lib/zoho': { createZohoLead: async data => { sent.push(data); return {ok:true}; } },
    '@/lib/attribution': { isLeadSource: () => false },
  });
  const request = {
    Lead_Reference:'NX-GS-00000000-0000-4000-a000-000000000001',
    solutions:['digital-marketing','ai-automation'], company:'Proposed Studio', objectives:'Reach customers.',
    name:'Synthetic Example', email:'synthetic@example.org',
  };
  for (const key of ['solutions','company','objectives','name','email','Lead_Reference']) {
    assert.equal((await leads.submitLead('get-started',{...request,[key]:undefined})).status,400);
  }
  for (const invalid of [
    {solutions:['guidance','crm-business-systems']}, {solutions:['unrecognized']}, {solutions:['guidance','guidance']},
    {phone:'-------'}, {email:'not-an-email'}, {objectives:'a'.repeat(4001)}, {website:'javascript:alert(1)'},
    {website:'https://user:password@example.org'}, {website:'ftp://example.org'}, {website:'bad link'},
  ]) assert.equal((await leads.submitLead('get-started',{...request,...invalid})).status,400);
  assert.equal(sent.length,0);
  assert.ok((await leads.submitLead('get-started',{...request,Industry:'ignore',Estimated_Investment:'ignore'})).success);
  const first = sent[0];
  assert.deepEqual(first, {
    Lead_Source:'Website', Lead_Type:'Service Request', Lead_Status:'New',
    First_Name:'Synthetic', Last_Name:'Example', Company:request.company, Email:request.email,
    Solutions_of_Interest:['Digital Marketing','AI & Automation'], Business_Requirement:request.objectives,
  });
  assert.ok((await leads.submitLead('get-started',{...request,solutions:['guidance'],name:'Synthetic',
    phone:'+44 (20) 7946 0000',website:'example.org/profile'})).success);
  assert.equal(sent[1].Phone,'+442079460000');
  assert.equal(sent[1].Website,'https://example.org/profile');
  assert.equal(sent[1].Last_Name,'Synthetic');
  assert.deepEqual(sent[1].Solutions_of_Interest,['Not Sure Yet']);
  assert.ok(!('First_Name' in sent[1]));
  assert.deepEqual(engagement.initialSolutions('ai-solutions'),['ai-automation']);
  assert.deepEqual(engagement.initialSolutions(['ai-solutions']),[]);
  assert.deepEqual(engagement.initialSolutions('unknown'),[]);
});

test('Get started schedules one consented Meta Lead only after backend success', async () => {
  const events = [];
  const jobs = [];
  const eventId = crypto.randomUUID();
  const url = 'https://www.nairobix.com';
  const meta = load('lib/meta-capi.ts', { '@/lib/tracking-config': { TRACKING: {} } });
  const route = load('app/api/leads/route.ts', {
    '@/lib/public-request': { ...helper, allowPublicRequest: () => true },
    'next/server': { ...next, after: job => jobs.push(job) },
    '@/lib/leads': { submitLead: async (_, data) => data.fail ? { success: false, status: 400 } : { success: true } },
    '@/lib/meta-capi': { ...meta, sendMetaEvent: event => events.push(event) },
  });
  function post(extra = {}, headers = {}) {
    return route.POST(new Request(url + '/api/leads', { method: 'POST', headers, body: JSON.stringify({
      formType: 'get-started', Lead_Reference: 'local-only', Email: 'PRIVATE', First_Name: 'PRIVATE',
      Tracking: { eventId, pageUrl: url + '/get-started', adConsent: true }, ...extra,
    }) }));
  }
  await post({fail:true});
  await post({Lead_Reference:'gpc'}, {'Sec-GPC':'1'});
  await post({Lead_Reference:'network', formType:'partner'});
  await post({Lead_Reference:'declined', Tracking:{eventId, pageUrl:url+'/get-started', adConsent:false}});
  assert.equal(jobs.length, 0);
  await post();
  await post();
  assert.equal(jobs.length, 1);
  await jobs[0]();
  assert.equal(events[0].eventName, 'Lead');
  assert.equal(events[0].eventId, eventId);
  assert.doesNotMatch(JSON.stringify(events), /PRIVATE|local-only/);
});

test('commercial applications validate both applicant types and all pathways before writing to Zoho', async () => {
  const sent = [];
  const engagement = load('lib/engagement.ts');
  const partnership = load('lib/partnership.ts', {'@/lib/engagement': engagement});
  const leads = load('lib/leads.ts', {
    '@/lib/engagement': engagement,
    '@/lib/partnership': partnership,
    '@/lib/zoho': { createZohoLead: async data => { sent.push(data); return {ok: true}; } },
    '@/lib/attribution': { isLeadSource: () => false },
  });
  const form = {
    applicant: 'Individual', name: 'Sample', activity: 'Business advisor', email: 'a@example.org',
    interest: 'referrals', context: 'I advise retailers. I could introduce their teams with permission.',
    status: partnership.opportunities[2], acknowledged: true, Lead_Reference: 'NX-ON-' + crypto.randomUUID(),
  };
  for (const change of [
    ...Object.keys(form).map(key => ({[key]:undefined})),
    {applicant:'Organization'}, {organization:' ',applicant:'Organization'}, {email:'invalid'},
    {profile:'javascript:bad'}, {profile:'https://user:pass@example.org'}, {interest:'freelance'},
    {context:'x'.repeat(801)}, {activity:['designer']}, {acknowledged:'true'}, {acknowledged:false},
    {fax:'robot'}, {status:'unknown'}, {Lead_Reference:'unexpected'},
  ]) assert.equal((await leads.submitLead('partner', {...form, ...change})).status, 400, JSON.stringify(change));
  assert.equal(sent.length, 0);
  const selections = { referrals:['Generate Opportunities'], projects:['Collaborate on Projects'], both:['Generate Opportunities','Collaborate on Projects'] };
  for (const applicant of partnership.applicants) {
    for (const [interest, expected] of Object.entries(selections)) {
      const org = applicant === 'Organization';
      const result = await leads.submitLead('partner', {...form, applicant, interest, organization:'Sample Ltd',
        name: org ? 'Alex Doe' : 'Sample', profile:org ? 'example.org/about' : '',
        Lead_Source:'Business Opportunity', Partner_Qualification:'Approved', Phone:'PRIVATE', Description:'PRIVATE'});
      assert.equal(result.success,true);
      const record = sent.at(-1);
      assert.equal(record.Partner_Type,applicant);
      assert.equal(record.Company,org ? 'Sample Ltd' : 'Sample');
      assert.equal(record.Last_Name,org ? 'Doe' : 'Sample');
      assert.equal(record.Website,org ? 'https://example.org/about' : '');
      assert.equal(record.Partner_Qualification,'Unreviewed');
      assert.equal(record.Lead_Type,'Network Application');
      assert.equal(record.Lead_Source,'Network Opportunity');
      assert.deepEqual(record.Partnership_Interest,expected);
      assert.equal(record.Partnership_Motivation,form.context);
      assert.ok(record.Description.includes(form.activity) && record.Description.includes(form.status));
      assert.doesNotMatch(JSON.stringify(record),/PRIVATE/);
    }
  }
});

test('website names preserve spelling and enforce individual name limits', () => {
  const {splitFullName} = load('lib/engagement.ts');
  assert.deepEqual(splitFullName("  Anne-Marie   Njeri\tO’Néil "), {first:'Anne-Marie Njeri',last:'O’Néil'});
  assert.deepEqual(splitFullName("Ng'ang'a"), {first:'',last:"Ng'ang'a"});
  assert.ok(splitFullName('a'.repeat(40)+' '+'b'.repeat(80)));
  for (const name of ['', 123, ' --- ', 'Mary 123', 'a'.repeat(41)+' B', 'a'.repeat(81)]) {
    assert.equal(splitFullName(name), null);
  }
});

test('homepage validates and forwards only enquiry fields to Standard layout', async () => {
  const sent = [];
  const leads = load('lib/leads.ts', {
    '@/lib/engagement':load('lib/engagement.ts'), '@/lib/partnership':{}, '@/lib/attribution':{},
    '@/lib/zoho':{createZohoLead: async (...args) => { sent.push(args); return {ok:true}; }},
  });
  const input = {name:'Mary Jane Wanjiku',email:'test@example.org',message:' Hello ',
    Lead_Reference:'NX-GE-'+crypto.randomUUID(), Lead_Type:'Other', Lead_Source:'Other',
    Lead_Status:'Other', phone:'123456789',solutions:['guidance'],Description:'ignore'};
  const submit = extra => leads.submitLead('general-enquiry',{...input,...extra});
  for (const invalid of [{name:' '},{message:[]},{email:'bad'},{Lead_Reference:''},{company:{}}]) {
    assert.equal((await submit(invalid)).status,400);
  }
  assert.equal(sent.length,0);
  assert.ok((await submit({})).success);
  assert.deepEqual(sent[0],[{First_Name:'Mary Jane',Last_Name:'Wanjiku',Email:input.email,
    Description:'Hello',Lead_Type:'General Enquiry',Lead_Source:'Website',Lead_Status:'New'},'7524557000000091055']);
  await submit({name:'Brian',company:' Studio '});
  assert.equal(sent[1][0].Company,'Studio');
  assert.equal(sent[1][0].Last_Name,'Brian');
  assert.ok(!('First_Name' in sent[1][0]));
});

function mockCRM(t, handler) {
  const env = {ZOHO_CLIENT_ID:'test',ZOHO_CLIENT_SECRET:'test',ZOHO_REFRESH_TOKEN:'test',
    ZOHO_ACCOUNTS_URL:'https://accounts.zoho.eu',ZOHO_API_URL:'https://www.zohoapis.eu'};
  for (const [key,value] of Object.entries(env)) {
    const old = process.env[key];
    t.after(() => { if (old === undefined) delete process.env[key]; else process.env[key] = old; });
    process.env[key] = value;
  }
  t.mock.method(globalThis,'fetch',handler);
  return load('lib/zoho.ts');
}

test('concurrent leads share refreshes, including after explicit token rejection', async t => {
  let tokens = 0, posts = 0;
  const zoho = mockCRM(t,async (url,options) => {
    if (url === 'https://accounts.zoho.eu/oauth/v2/token') {
      assert.equal(options.body.get('grant_type'),'refresh_token');
      return Response.json({access_token:'test'+(++tokens),api_domain:'https://www.zohoapis.eu'});
    }
    assert.equal(url,'https://www.zohoapis.eu/crm/v8/Leads');
    assert.deepEqual(JSON.parse(options.body).data[0].Layout,{id:'123'});
    posts++;
    if (options.headers.Authorization === 'Zoho-oauthtoken test1') {
      return Response.json({code:'INVALID_TOKEN'},{status:401});
    }
    return Response.json({data:[{status:'success',code:'SUCCESS',details:{id:'123'}}]});
  });
  const submit = () => zoho.createZohoLead({Last_Name:'Test'},'123');
  assert.ok((await Promise.all([submit(),submit()])).every(r => r.ok));
  assert.equal(tokens,2);
  assert.equal(posts,4);
});

test('missing configuration, revoked refresh and conflicting region fail closed', async t => {
  let calls = 0;
  const zoho = mockCRM(t,async () => Response.json(++calls === 1 ? {error:'invalid_grant'} :
    {access_token:'test',api_domain:'https://www.zohoapis.com'}));
  delete process.env.ZOHO_REFRESH_TOKEN;
  assert.equal((await zoho.createZohoLead({})).ok,false);
  assert.equal(calls,0);
  process.env.ZOHO_REFRESH_TOKEN = 'test';
  for (let i=0;i<2;i++) assert.equal((await zoho.createZohoLead({})).ok,false);
  assert.equal(calls,2);
});

test('record rejection, HTTP errors and ambiguous timeouts never trigger replay', async t => {
  let calls = 0;
  const zoho = mockCRM(t,async () => {
    switch (++calls) {
      case 1: return Response.json({access_token:'test'});
      case 2: return Response.json({data:[{status:'error',code:'INVALID_DATA',message:'private'}]});
      case 3: return Response.json({code:'OAUTH_SCOPE_MISMATCH'},{status:401});
      case 4: return Response.json({data:[{status:'success',code:'SUCCESS',details:{id:'123'}}]},{status:500});
      default: throw new DOMException('timeout','TimeoutError');
    }
  });
  for (let i=0;i<3;i++) {
    const result = await zoho.createZohoLead({});
    assert.equal(result.ok,false);
    assert.doesNotMatch(result.error,/private/);
  }
  await assert.rejects(zoho.createZohoLead({}),{name:'TimeoutError'});
  assert.equal(calls,5);
});

test('lead route separates OAuth, CRM and confirmation failures without logging provider or visitor data', async t => {
  const privateText = 'PRIVATE_VISITOR_DATA';
  const replies = [
    () => Response.json({error:'invalid_client',error_description:privateText},{status:400}),
    () => Response.json({access_token:privateText,api_domain:'https://www.zohoapis.com'}),
    () => Response.json({access_token:privateText}),
    () => Response.json({code:'OAUTH_SCOPE_MISMATCH',message:privateText},{status:401}),
    () => Response.json({data:[{status:'error',code:'INVALID_DATA',details:{api_name:'Lead_Type',value:privateText}}]}),
    () => Response.json({data:[{status:'error',code:privateText,details:{api_name:privateText}}]},{status:400}),
    () => Response.json({data:[{status:'success',code:'SUCCESS',details:{}}]}),
    () => { throw new Error(privateText); },
    () => Response.json({data:[{status:'success',code:'SUCCESS',details:{id:'123'}}]},{status:201}),
  ];
  const writes = [];
  const zoho = mockCRM(t,async (url, options) => {
    if (url.endsWith('/Leads')) writes.push(JSON.parse(options.body).data[0]);
    return replies.shift()();
  });
  const leads = load('lib/leads.ts', {
    '@/lib/engagement':load('lib/engagement.ts'), '@/lib/partnership':{}, '@/lib/attribution':{}, '@/lib/zoho':zoho,
  });
  const route = load('app/api/leads/route.ts', {
    '@/lib/public-request':load('lib/public-request.ts'), 'next/server':next, '@/lib/leads':leads,
    '@/lib/meta-capi':{requestContext:()=>({})},
  });
  const logs = [];
  t.mock.method(console,'error',(...args)=>logs.push(args));
  const submit = (service=false) => route.POST(req(JSON.stringify({
    formType:service?'get-started':'general-enquiry',
    Lead_Reference:(service?'NX-GS-':'NX-GE-')+crypto.randomUUID(),
    name:'Mary Jane Wanjiku', email:'test@example.org', message:privateText,
    ...(service && {company:privateText,objectives:privateText,solutions:['web-digital-solutions','crm-business-systems']}),
  })));
  const ids = new Set();
  async function check(status, stage, upstreamStatus, zohoCode, field, service=false) {
    const response = await submit(service);
    assert.equal(response.status,status);
    const [label,entry] = logs.at(-1);
    assert.equal(label,'Zoho CRM submission failed');
    const {correlationId,...rest} = entry;
    assert.match(correlationId,/^[0-9a-f-]{36}$/);
    assert.ok(!ids.has(correlationId));
    ids.add(correlationId);
    assert.deepEqual(rest,{formType:service?'get-started':'general-enquiry',stage,upstreamStatus,zohoCode,field});
    assert.doesNotMatch(await response.text(),/PRIVATE|Zoho|invalid_client|INVALID_DATA|MISMATCH|Lead_Type/);
  }
  delete process.env.ZOHO_REFRESH_TOKEN;
  await check(422,'configuration');
  process.env.ZOHO_REFRESH_TOKEN = 'test';
  await check(422,'oauth_refresh',400,'invalid_client');
  await check(422,'oauth_region',200);
  await check(422,'crm_request',401,'OAUTH_SCOPE_MISMATCH');
  await check(422,'crm_record',200,'INVALID_DATA','Lead_Type',true);
  await check(500,'crm_record',400);
  await check(500,'crm_confirmation',200);
  await check(500,'crm_request');
  assert.equal((await submit()).status,200);
  assert.equal(logs.length,8);
  assert.doesNotMatch(JSON.stringify(logs),/PRIVATE|Wanjiku|example.org/);
  assert.deepEqual(writes[1].Solutions_of_Interest,['Web & Digital Solutions','CRM & Business Systems']);
  assert.equal(writes[1].First_Name,'Mary Jane');
  assert.equal(writes[1].Last_Name,'Wanjiku');
  assert.equal(writes[1].Lead_Type,'Service Request');
  assert.equal(writes[0].Lead_Type,'General Enquiry');
  assert.equal(writes[0].Lead_Source,'Website');
  assert.equal(writes[0].Lead_Status,'New');
  assert.equal(writes[0].Layout.id,'7524557000000091055');
  assert.equal(writes.length,6);
  assert.equal(replies.length,0);
});
