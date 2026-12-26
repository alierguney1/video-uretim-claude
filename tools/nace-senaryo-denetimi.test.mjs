import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { briefOzeti, buildPayload, buildState, parseResult, askNace } from './nace-senaryo-denetimi.mjs';

const BRIEF = fs.readFileSync(new URL('../animasyonlar/hys-01-kirsehir.brief.md', import.meta.url), 'utf8');
const VOICE = JSON.parse(fs.readFileSync(new URL('../animasyonlar/hys-01-kirsehir.voice.json', import.meta.url), 'utf8'));

test('briefOzeti hedef, yasaklar ve gerçekleri çıkarır', () => {
  const b = briefOzeti(BRIEF);
  assert.match(b.hedef, /Dünyanın merkezi|merkez/);
  assert.match(b.yasaklar, /Türkiye merkez değil/);
  assert.match(b.gercekler, /Woods/);
  assert.ok(b.gercekler.length <= 3800);
});

test('buildPayload satır başına soru ve karar üretir; uçuş/kişi verisi yok', () => {
  const payload = buildPayload(BRIEF, VOICE);
  assert.equal(payload.model, 'drex-max-v2.5');
  assert.equal(payload.state.lines.length, VOICE.lines.length);
  assert.ok(payload.questions.karar);
  assert.equal(Object.keys(payload.questions).filter((k) => k.startsWith('satir_')).length, VOICE.lines.length);
  const raw = JSON.stringify(payload);
  assert.ok(raw.length < 30000, `payload çok büyük: ${raw.length}`);
});

test('parseResult eşikleri ve karar doğrular', () => {
  const state = buildState(BRIEF, VOICE);
  const answers = { karar: { type: 'choice', choice: 'duzeltme_gerekli', confidence: 0.8 } };
  state.lines.forEach((l, i) => {
    answers[`satir_${l.id}`] = { type: 'noul', noul: i === 0 ? 0.3 : 0.9 };
  });
  const r = parseResult({ model: 'drex-max-v2.5', answers, usage: { input_tokens: 900 }, request_id: 'req_1' }, state);
  assert.equal(r.ok, true);
  assert.equal(r.karar, 'duzeltme_gerekli');
  assert.deepEqual(r.bayraklar, [state.lines[0].id]);
  assert.equal(parseResult({ answers: { karar: { choice: 'bilinmeyen' } } }, state), null);
  assert.equal(parseResult({ answers: {} }, state), null);
});

test('askNace anahtar yok/HTTP hata başarısız ve başarılı', async () => {
  assert.equal((await askNace({}, { apiKey: '' })).error, 'nace_not_configured');
  const bad = await askNace({}, { apiKey: 'k', fetchImpl: async () => ({ ok: false, status: 401 }) });
  assert.equal(bad.error, 'nace_auth_error');
  let seen = null;
  const ok = await askNace({ model: 'x' }, {
    apiKey: 'k',
    fetchImpl: async (url, init) => {
      seen = { url, auth: init.headers.Authorization };
      return { ok: true, json: async () => ({ model: 'drex-max-v2.5', answers: {}, request_id: 'r' }) };
    },
  });
  assert.equal(seen.url, 'https://console.nace.ai/v1/systemone');
  assert.equal(seen.auth, 'Bearer k');
  assert.equal(ok.body.request_id, 'r');
});

test('dry-run CLI çalışır', () => {
  const script = fileURLToPath(new URL('./nace-senaryo-denetimi.mjs', import.meta.url));
  const out = execFileSync(process.execPath, [script, '--dry-run', '--only', 'hys-01'], { encoding: 'utf8' });
  assert.match(out, /animasyon/);
  assert.match(out, /hys-01/);
});
