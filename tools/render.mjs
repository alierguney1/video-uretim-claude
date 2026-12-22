#!/usr/bin/env node
// Kare kare render: her kareyi window.__setTime(t) ile çiz, PNG kaydet, FFmpeg ile MP4 yap.
// Kullanım:
//   npm run render -- animasyonlar/ad.html [--fps 60] [--scale 1] [--workers 4]
//                     [--from 0] [--to 10] [--audio ses.mp3] [--no-audio] [--no-loudnorm] [--keep-frames] [--crf 18]
// Ses: --audio verilirse o dosya; yoksa sayfada SOUNDS varsa __renderAudio() ile sentezlenen WAV.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { parseArgs, resolveInput, outDir, openAnimation, frameAt, requireContract, launchBrowser } from './lib.mjs';

const args = parseArgs();
const file = resolveInput(args._[0]);
const dir = outDir(file, args.out);
const name = path.basename(file, path.extname(file));

if (spawnSync('ffmpeg', ['-version']).status !== 0) { console.error('FFmpeg bulunamadı.'); process.exit(1); }

const browser = await launchBrowser();
const scale = +args.scale || 1;
const main = await openAnimation(file, { browser, scale });
requireContract(main.meta);
const meta = main.meta;

const fps = +args.fps || meta.fps || 60;
const t0 = +args.from || 0;
const t1 = args.to !== undefined ? +args.to : meta.duration;
const total = Math.round((t1 - t0) * fps);
const framesDir = path.join(dir, 'frames');
fs.rmSync(framesDir, { recursive: true, force: true });
fs.mkdirSync(framesDir, { recursive: true });

// Paralel: her işçi kendi sayfasında kendi kare dilimini çizer (draw(t) saf olduğu için güvenli).
const workers = Math.max(1, Math.min(+args.workers || 4, total));
const pages = [main];
for (let i = 1; i < workers; i++) pages.push(await openAnimation(file, { scale })); // ayrı tarayıcı: WebGL sahnelerde ~3 kat hızlı

console.log(`${name}: ${total} kare, ${fps} fps, ${meta.width * scale}x${meta.height * scale}, ${workers} işçi`);
let done = 0, lastLog = 0;
const started = Date.now();
await Promise.all(pages.map(async (p, w) => {
  for (let i = w; i < total; i += workers) {
    const t = t0 + i / fps;
    const buf = await frameAt(p.page, meta, t);
    fs.writeFileSync(path.join(framesDir, String(i).padStart(6, '0') + '.png'), buf);
    done++;
    if (Date.now() - lastLog > 1000) {
      lastLog = Date.now();
      process.stdout.write(`\r  ${done}/${total} kare (%${Math.round(done / total * 100)})`);
    }
  }
}));
await Promise.all(pages.slice(1).map(p => p.close()));
process.stdout.write(`\r  ${total}/${total} kare · ${((Date.now() - started) / 1000).toFixed(1)} sn\n`);

// Ses: --audio (seslendirme/müzik) veya otomatik ses/<ad>/voice.wav varsa sayfa sentez sesleriyle (SOUNDS) karıştırılır.
// --no-synth sadece dış sesi, --no-voice otomatik voice.wav aramayı, --no-audio tüm sesi kapatır.
let audio = null, synthWav = null;
if (!args['no-audio'] && !args['no-synth'] && meta.hasAudio) {
  const b64 = await main.page.evaluate(() => window.__renderAudio());
  if (b64) { synthWav = path.join(dir, 'synth.wav'); fs.writeFileSync(synthWav, Buffer.from(b64, 'base64')); }
}
// Kütüphane dosyaları (window.__sfx = [{t, dosya, gain, hiz, pan}], lib/ses.js SES.dosyalar üretir):
// sentez sesinin üstüne FFmpeg ile örnek-kesin yerleştirilir. --no-sfx atlar.
const sfx = args['no-audio'] || args['no-sfx'] ? [] : await main.page.evaluate(() => window.__sfx || []);
if (sfx.length) {
  const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
  const files = [...new Set(sfx.map(s => s.dosya))];
  for (const f of files) if (!fs.existsSync(path.resolve(ROOT, f))) { console.error(`Ses dosyası yok: ${f}`); process.exit(1); }
  const inputs = synthWav ? ['-i', synthWav] : ['-f', 'lavfi', '-t', String(meta.duration), '-i', 'anullsrc=r=48000:cl=stereo'];
  files.forEach(f => inputs.push('-i', path.resolve(ROOT, f)));
  const uses = files.map(f => sfx.filter(s => s.dosya === f).length), seen = files.map(() => 0);
  const parts = ['[0:a]aformat=sample_rates=48000:channel_layouts=stereo[b]'];
  files.forEach((f, k) => parts.push(`[${k + 1}:a]aformat=sample_rates=48000:channel_layouts=stereo,` +
    (uses[k] > 1 ? `asplit=${uses[k]}` + uses.slice(k, k + 1).flatMap(n => Array.from({ length: n }, (_, j) => `[f${k}_${j}]`)).join('') : `anull[f${k}_0]`)));
  sfx.forEach((s, i) => {
    const k = files.indexOf(s.dosya), j = seen[k]++, ms = Math.max(0, Math.round(s.t * 1000)), p = Math.max(-1, Math.min(1, s.pan || 0));
    const rate = s.hiz && s.hiz !== 1 ? `asetrate=${Math.round(48000 * s.hiz)},aresample=48000,` : '';
    const pan = p ? `pan=stereo|c0=${Math.min(1, 1 - p).toFixed(3)}*c0|c1=${Math.min(1, 1 + p).toFixed(3)}*c1,` : '';
    parts.push(`[f${k}_${j}]${rate}${pan}volume=${(s.gain ?? 1).toFixed(3)},adelay=${ms}|${ms}[e${i}]`);
  });
  parts.push('[b]' + sfx.map((_, i) => `[e${i}]`).join('') + `amix=inputs=${sfx.length + 1}:normalize=0:duration=first[a]`);
  const script = path.join(dir, 'efekt-filtre.txt'), out = path.join(dir, 'efekt.wav');
  fs.writeFileSync(script, parts.join(';\n'));
  const m = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex_script', script, '-map', '[a]', '-ar', '48000', out], { stdio: 'inherit' });
  if (m.status !== 0) { console.error('Kütüphane sesleri karıştırılamadı.'); process.exit(1); }
  synthWav = out;
  console.log(`  ses: ${sfx.length} kütüphane olayı (${files.length} dosya) karıştırıldı`);
}
const autoVoice = path.resolve('ses', name, 'voice.wav');
const extAudio = args.audio ? path.resolve(args.audio) : (!args['no-voice'] && fs.existsSync(autoVoice) ? autoVoice : null);
if (!args.audio && extAudio) console.log(`Seslendirme otomatik eklendi: ${path.relative('.', extAudio)}`);
if (extAudio && !args['no-audio']) {
  if (synthWav) {
    audio = path.join(dir, 'audio.wav');
    const m = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', extAudio, '-i', synthWav, '-filter_complex',
      '[0:a]aformat=sample_rates=48000:channel_layouts=stereo[v];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[s];' +
      '[v][s]amix=inputs=2:normalize=0:duration=longest[a]', '-map', '[a]', audio], { stdio: 'inherit' });
    if (m.status !== 0) { console.error('Ses karıştırılamadı.'); process.exit(1); }
  } else audio = extAudio;
} else audio = synthWav;
// Kapak karesi
const coverT = await main.page.evaluate(() => typeof window.__cover === 'number' ? window.__cover : 0);
fs.writeFileSync(path.join(dir, 'cover.png'), await frameAt(main.page, meta, coverT));
for (const p of pages) await p.close();
await browser.close();

const mp4 = path.join(dir, `${name}.mp4`);
const ff = ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(framesDir, '%06d.png')];
if (audio) ff.push('-ss', String(t0), '-i', audio);
ff.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', String(args.crf || 18), '-preset', 'slow',
  '-r', String(fps), '-movflags', '+faststart');
// Ses seviyesi: hedef −14 LUFS, tepe −1 dBTP. İki geçiş: önce ölç, sonra doğrusal uygula
// (dinamikleri ezmez). Seyrek efekt seslerinde tepe sınırı yüzünden hedefin altında kalabilir.
let loud = null;
if (audio && !args['no-loudnorm']) {
  const m = spawnSync('ffmpeg', ['-hide_banner', '-ss', String(t0), '-i', audio, '-t', String(t1 - t0),
    '-af', 'loudnorm=I=-14:TP=-1:LRA=11:print_format=json', '-f', 'null', '-'], { encoding: 'utf8' });
  const js = m.stderr.slice(m.stderr.lastIndexOf('{'), m.stderr.lastIndexOf('}') + 1);
  try {
    const j = JSON.parse(js);
    ff.push('-af', `loudnorm=I=-14:TP=-1:LRA=11:linear=true:measured_I=${j.input_i}:measured_TP=${j.input_tp}` +
      `:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}`, '-ar', '48000');
    loud = true;
  } catch { console.warn('  ! Ses ölçülemedi, normalize edilmeden eklenecek.'); }
}
if (audio) ff.push('-c:a', 'aac', '-b:a', '192k', '-shortest');
ff.push(mp4);
const r = spawnSync('ffmpeg', ff, { stdio: 'inherit' });
if (r.status !== 0) { console.error('FFmpeg başarısız.'); process.exit(1); }
if (!args['keep-frames']) fs.rmSync(framesDir, { recursive: true, force: true });
let loudMsg = '';
if (audio) {
  const e = spawnSync('ffmpeg', ['-hide_banner', '-i', mp4, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' });
  const I = e.stderr.match(/I:\s+(-?[\d.]+) LUFS/g)?.pop()?.match(/-?[\d.]+/)?.[0];
  const P = e.stderr.match(/Peak:\s+(-?[\d.]+) dBFS/g)?.pop()?.match(/-?[\d.]+/)?.[0];
  loudMsg = ` (ses: ${I} LUFS, tepe ${P} dBTP` + (I && +I < -16 ? ' — hedef −14; seyrek efektlerde tepe sınırı yüzünden düşük kalır, müzik/seslendirme eklenince tutar)' : ')');
}
console.log(`MP4: ${mp4}${loudMsg}\nKapak: ${path.join(dir, 'cover.png')} (${coverT} sn)`);
