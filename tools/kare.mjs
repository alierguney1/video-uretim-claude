#!/usr/bin/env node
// Tek kare(ler)i tam çözünürlükte PNG olarak alır (kontak sayfasında küçük kalan ayrıntıyı incelemek için).
// Kullanım: node tools/kare.mjs animasyonlar/<ad>.html 12.5,30 [--out klasör]
import fs from 'node:fs';
import path from 'node:path';
import { resolveInput, outDir, openAnimation, frameAt } from './lib.mjs';
const file = resolveInput(process.argv[2]);
const times = (process.argv[3] || '0').split(',').map(Number);
const dir = outDir(file);
fs.mkdirSync(dir, { recursive: true });
const { browser, page, meta } = await openAnimation(file);
for (const t of times) {
  const out = path.join(dir, `kare-${t.toFixed(2)}.png`);
  fs.writeFileSync(out, await frameAt(page, meta, t));
  console.log(out);
}
await browser.close();
