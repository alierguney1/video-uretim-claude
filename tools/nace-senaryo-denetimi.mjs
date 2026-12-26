#!/usr/bin/env node
// Nace Drex senaryo denetimi: her animasyonun voice.json satırlarını brief.md gerçekleri ve yasaklarıyla karşılaştırır.
// Kullanım:
//   node tools/nace-senaryo-denetimi.mjs --dry-run
//   export NACE_API_KEY="nace_sk_..." && node tools/nace-senaryo-denetimi.mjs [--only hys-01] [--limit 13]
// Anahtar yalnız ortam değişkeninden okunur; hiçbir dosyaya/loga yazılmaz. Nace erişilemezse çıkış kodu 1.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NACE_URL = process.env.NACE_API_URL || 'https://console.nace.ai/v1/systemone';
export const DEFAULT_MODEL = 'drex-max-v2.5';

function arg(name, fallback = undefined, argv = process.argv.slice(2)) {
  const i = argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const next = argv[i + 1];
  return next === undefined || next.startsWith('--') ? true : next;
}

/** Brief markdown'ından hedef, yasaklar ve gerçekler bölümlerini çıkarır. */
export function briefOzeti(md) {
  const lines = String(md || '').replace(/\r/g, '').split('\n');
  const sections = { hedef: [], yasaklar: [], gercekler: [] };
  let active = null;
  const startOf = (line) => {
    const heading = /^\s{0,3}#{1,6}\s+(.*)$/.exec(line);
    if (heading) return heading[1];
    // "- **Hedef:** ...", "- **Yasaklar:** ...", "- **Gerçekler ve kaynaklar:** ..."
    const bullet = /^\s{0,2}[-*]\s+\*\*([^*]+?):?\*\*:?\s*(.*)$/.exec(line);
    if (bullet) return `${bullet[1]}: ${bullet[2]}`;
    return null;
  };
  for (const line of lines) {
    const head = startOf(line);
    if (head !== null) {
      const h = head.toLowerCase();
      if (/hedef/.test(h)) active = 'hedef';
      else if (/yasak/.test(h)) active = 'yasaklar';
      else if (/gerçek|gercek|kaynak/.test(h)) active = 'gercekler';
      else active = null;
      if (active) sections[active].push(head.replace(/^[^:]+:\s*/, ''));
      continue;
    }
    if (active && line.trim()) sections[active].push(line.replace(/^\s{2,}/, '').trim());
  }
  const clean = (arr, limit) => arr.join('\n').trim().slice(0, limit);
  const out = {
    hedef: clean(sections.hedef, 800),
    yasaklar: clean(sections.yasaklar, 1800),
    gercekler: clean(sections.gercekler, 3800),
  };
  if (!out.hedef && !out.yasaklar && !out.gercekler) {
    out.gercekler = String(md || '').trim().slice(0, 5000);
  }
  return out;
}

export function buildState(briefMd, voice) {
  const lines = (voice?.lines || [])
    .filter((l) => l && typeof l.text === 'string')
    .map((l, i) => ({ id: String(l.id || `l${i + 1}`), text: l.text }));
  return { brief: briefOzeti(briefMd), lines };
}

function lineQuestion(line) {
  return {
    type: 'noul',
    instructions:
      `Is narration line lines.${line.id} factually consistent with the brief's facts (brief.gercekler, brief.hedef) ` +
      `and free of the brief's listed prohibitions (brief.yasaklar)? Judge the line's own factual claims and forbidden ` +
      `statements only; wording style is free.`,
    criteria: {
      true: 'Every factual claim in the line agrees with the brief and the line contains no forbidden statement.',
      false: 'The line contains a claim absent from or contradicted by the brief, or violates a listed prohibition.',
    },
  };
}

export function buildPayload(briefMd, voice, model = DEFAULT_MODEL) {
  const state = buildState(briefMd, voice);
  const questions = {};
  for (const line of state.lines) questions[`satir_${line.id}`] = lineQuestion(line);
  questions.karar = {
    type: 'choice',
    instructions:
      'Should this animation go to production as is, or does it need fixes before production? Pick one: ' +
      'yayina_hazir (every line is supported and clean), duzeltme_gerekli (only specific lines need a correction) ' +
      'or yeniden_yaz (the narration needs a substantial rewrite).',
    criteria: {
      yayina_hazir: 'All lines are consistent with the brief and no prohibition is violated.',
      duzeltme_gerekli: 'The narration is mostly fine but one or more specific lines make an unsupported/forbidden claim.',
      yeniden_yaz: 'The narration has a structural or factual problem that requires rewriting.',
    },
  };
  return { model, state, questions };
}

function num(v) {
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}

export function parseResult(body, state, model = DEFAULT_MODEL) {
  const answers = body?.answers;
  if (!answers || typeof answers !== 'object') return null;
  const lineRows = state.lines.map((line) => {
    const ans = answers[`satir_${line.id}`];
    const p = num(ans?.noul);
    if (p === null) return null;
    return { id: line.id, text: line.text, dogru: p, bayrak: p < 0.5, zayif: p < 0.7 };
  });
  if (lineRows.some((r) => r === null)) return null;
  const karar = answers.karar;
  if (!karar || !['yayina_hazir', 'duzeltme_gerekli', 'yeniden_yaz'].includes(karar.choice)) return null;
  return {
    ok: true,
    model: body.model || model,
    karar: karar.choice,
    guven: num(karar.confidence),
    satirlar: lineRows,
    bayraklar: lineRows.filter((r) => r.bayrak).map((r) => r.id),
    zayiflar: lineRows.filter((r) => r.zayif).map((r) => r.id),
    usage: body.usage || {},
    request_id: body.request_id || null,
  };
}

export async function askNace(payload, { apiKey, fetchImpl = fetch, timeoutMs = 30000 } = {}) {
  if (!apiKey) return { ok: false, error: 'nace_not_configured' };
  const t0 = Date.now();
  try {
    const res = await fetchImpl(NACE_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) {
      return { ok: false, error: res.status === 401 || res.status === 403 ? 'nace_auth_error' : 'nace_unavailable', status: res.status, latency_ms: Date.now() - t0 };
    }
    const body = await res.json();
    return { body, latency_ms: Date.now() - t0 };
  } catch (err) {
    return { ok: false, error: err?.name === 'TimeoutError' || err?.name === 'AbortError' ? 'timeout' : 'network', latency_ms: Date.now() - t0 };
  }
}

export function bulDosyalar(dir, only = '') {
  const ad = path.join(ROOT, dir);
  if (!fs.existsSync(ad)) return [];
  return fs
    .readdirSync(ad)
    .filter((f) => f.endsWith('.voice.json') && (!only || f.includes(only)))
    .sort()
    .map((f) => {
      const slug = f.replace(/\.voice\.json$/, '');
      return {
        slug,
        voice: path.join(ad, f),
        brief: path.join(ad, `${slug}.brief.md`),
      };
    })
    .filter((x) => fs.existsSync(x.brief));
}

function metinTemizle(md) {
  // API anahtarı içermediğinden emin olmak için yalnız brief dosyası okunur; ekstra maskeleme yok.
  return md;
}

export async function main(argv = process.argv.slice(2)) {
  const dir = arg('dizin', 'animasyonlar', argv);
  const only = arg('only', '', argv);
  const limit = Number(arg('limit', 0, argv)) || 0;
  const dryRun = Boolean(arg('dry-run', false, argv));
  const model = arg('model', process.env.NACE_MODEL || DEFAULT_MODEL, argv);
  const out = arg('out', path.join('out', 'nace-senaryo-denetimi.json'), argv);
  let files = bulDosyalar(dir, only);
  if (limit) files = files.slice(0, limit);
  if (!files.length) {
    console.error(`${dir} altında voice.json + brief.md çifti bulunamadı.`);
    process.exit(1);
  }
  if (dryRun) {
    const f = files[0];
    const payload = buildPayload(metinTemizle(fs.readFileSync(f.brief, 'utf8')), JSON.parse(fs.readFileSync(f.voice, 'utf8')), model);
    const chars = JSON.stringify(payload).length;
    console.log(`${files.length} animasyon | örnek ${f.slug}: ${payload.state.lines.length} satır, ${chars} kar (~${Math.round(chars / 4)} token)`);
    console.log(JSON.stringify(payload.state.brief, null, 1).slice(0, 900));
    return 0;
  }
  const apiKey = (process.env.NACE_API_KEY || '').trim();
  if (!apiKey) {
    console.error('NACE_API_KEY tanımlı değil. Örnek: export NACE_API_KEY="nace_sk_..."');
    process.exit(1);
  }
  const sonuclar = [];
  let hata = 0;
  for (const f of files) {
    const briefMd = fs.readFileSync(f.brief, 'utf8');
    const voice = JSON.parse(fs.readFileSync(f.voice, 'utf8'));
    const payload = buildPayload(briefMd, voice, model);
    const state = payload.state;
    const r = await askNace(payload, { apiKey });
    if (!r.body) {
      hata += 1;
      console.error(`✗ ${f.slug}: ${r.error}`);
      sonuclar.push({ slug: f.slug, ok: false, error: r.error });
      continue;
    }
    const parsed = parseResult(r.body, state, model);
    if (!parsed) {
      hata += 1;
      console.error(`✗ ${f.slug}: invalid_response`);
      sonuclar.push({ slug: f.slug, ok: false, error: 'invalid_response' });
      continue;
    }
    parsed.slug = f.slug;
    parsed.latency_ms = r.latency_ms;
    sonuclar.push(parsed);
    console.log(`${parsed.karar === 'yayina_hazir' ? '✓' : '!'} ${f.slug}: ${parsed.karar}${parsed.bayraklar.length ? ` (bayrak: ${parsed.bayraklar.join(', ')})` : ''}`);
  }
  const outPath = path.resolve(ROOT, String(out));
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify({ model, generated_at: new Date().toISOString(), sonuclar }, null, 1));
  console.log(`yazıldı: ${outPath} | ${sonuclar.length - hata}/${sonuclar.length} başarılı`);
  return hata ? 1 : 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().then((code) => process.exit(code || 0));
}
