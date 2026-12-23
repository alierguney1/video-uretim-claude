// lib/sahne.js — hys-25 ve sonrası bölümlerin ortak parçaları. harita-motoru.js'den sonra yüklenir.
// Başlık (vurgulu kelime *böyle*), durdur-bul tablosu, rozet, ışıltılı çizgi, kamera sarsıntısı, anahtar kare.
'use strict';
(function () {
  const { C, SANS, MONO, W, H, SAFE, ctx, clamp, lerp, prog, ease, text, textTab, fmtNum } = HYS;
  const UP = s => s.toLocaleUpperCase('tr');

  /** Kelimenin söylendiği an: satır süresi karakter oranıyla bölünür. */
  const wt = (VO, i, sub, off = 0) => {
    const l = VO.lines[i], k = Math.max(0, l.text.indexOf(sub)) / l.text.length;
    return l.start + (l.end - l.start) * k + off;
  };

  /** [[t, değer | dizi], …] arasında yumuşak geçiş. */
  const seg = (t, keys, e = ease.inOutCubic) => {
    let i = 0; while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
    const a = keys[i], b = keys[i + 1], k = e(prog(t, a[0], b[0]));
    return Array.isArray(a[1]) ? a[1].map((v, j) => lerp(v, b[1][j], k)) : lerp(a[1], b[1], k);
  };

  const pop = (t, t0, d = .35) => ease.outBackSoft(prog(t, t0, t0 + d));

  const sars = (t, t0, amp = 14, sure = .45) => {
    const k = t - t0;
    if (k < 0 || k > sure) return [0, 0];
    const a = amp * Math.pow(1 - k / sure, 2);
    return [a * Math.sin(k * 92), a * Math.cos(k * 73)];
  };

  /** "*vurgulu*" parçaları renklendirerek tek satır yazar; sığmazsa küçültür. */
  function zengin(str, x, y, size, { color = C.text, vurgu = C.accent, weight = 800, maxW = SAFE.x1 - SAFE.x0, alpha = 1, align = 'left', font = SANS, golge = true } = {}) {
    if (alpha <= .001 || !str) return;
    const parca = String(str).split('*').map((s, i) => ({ s, v: i % 2 === 1 }));
    ctx.save();
    ctx.font = `${weight} ${size}px ${font}`;
    let w = parca.reduce((a, p) => a + ctx.measureText(p.s).width, 0);
    if (w > maxW) { size *= maxW / w * .995; ctx.font = `${weight} ${size}px ${font}`; w = maxW; }
    let cx = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    ctx.globalAlpha = alpha; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    if (golge) { ctx.shadowColor = 'rgba(0,0,0,.65)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 4; }
    for (const p of parca) {
      ctx.fillStyle = p.v ? vurgu : color; ctx.fillText(p.s, cx, y);
      cx += ctx.measureText(p.s).width;
    }
    ctx.restore();
  }

  /**
   * Üst başlık dizisi. items: [{ a, b, baslik, alt, boy?, vurgu? }] — b verilmezse sıradakinin a'sı.
   * Yeni başlık alttan kayarak girer, eski hızla çıkar.
   */
  function basliklar(t, items, { y = SAFE.y0 + 100, golgeAlpha = .92 } = {}) {
    const i = items.reduce((k, it, j) => (t >= it.a ? j : k), -1);
    if (i < 0) return;
    const it = items[i], b = it.b ?? (items[i + 1] ? items[i + 1].a : 1e9);
    if (t >= b) return;
    const g = ctx.createLinearGradient(0, 0, 0, y + 190);
    g.addColorStop(0, `rgba(8,15,22,${golgeAlpha})`); g.addColorStop(.7, `rgba(8,15,22,${golgeAlpha * .7})`); g.addColorStop(1, 'rgba(8,15,22,0)');
    ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, 0, W, y + 190); ctx.restore();
    const giris = it.ani === false ? 1 : ease.outCubic(prog(t, it.a, it.a + .22));
    const cikis = items[i + 1] || it.b ? 1 - prog(t, b - .1, b) : 1;
    const alpha = Math.min(lerp(.2, 1, giris), lerp(.2, 1, cikis)), dy = (1 - giris) * 30;
    zengin(typeof it.baslik === 'function' ? it.baslik(t) : it.baslik, SAFE.x0, y + dy, it.boy || 90, { alpha, vurgu: it.vurgu || C.accent });
    if (it.alt) zengin(typeof it.alt === 'function' ? it.alt(t) : it.alt, SAFE.x0, y + 66 + dy, 44, { alpha, color: '#C3CFD6', weight: 600, vurgu: it.vurgu || C.accent });
  }

  /** Yuvarlak köşeli etiket; k (0..1+) ölçek — belirme için pop() ver. */
  function rozet(x, y, str, { size = 46, bg = '#FFFFFF', color = '#0B141B', k = 1, font = SANS, weight = 800, nokta = null, alpha = 1, sinirla = true } = {}) {
    if (k <= .001 || alpha <= .001) return;
    ctx.save();
    ctx.font = `${weight} ${size}px ${font}`;
    const w = ctx.measureText(str).width + size * .8, h = size * 1.45;
    if (sinirla) x = clamp(x, SAFE.x0 + w / 2 - 20, SAFE.x1 - w / 2);
    ctx.globalAlpha = alpha * clamp(k);
    if (nokta) {
      ctx.strokeStyle = bg; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(nokta[0], nokta[1]); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(nokta[0], nokta[1], 9, 0, 7); ctx.fill();
    }
    ctx.translate(x, y); ctx.scale(k, k);
    ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
    ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h * .26); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(str, 0, size * .05);
    ctx.restore();
  }

  /** Neon çizgi: geniş soluk hale + ince parlak çekirdek. pts: [[x,y],…] (null = kopuk) */
  function isik(pts, color, { w = 4, alpha = 1, hale = true, c = ctx } = {}) {
    if (alpha <= .001 || pts.length < 2) return;
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalCompositeOperation = 'lighter'; c.strokeStyle = color;
    const yol = () => { c.beginPath(); let kalem = false; for (const p of pts) { if (!p) { kalem = false; continue; } kalem ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); kalem = true; } };
    if (hale) { c.globalAlpha = alpha * .16; c.lineWidth = w * 4.5; yol(); c.stroke(); c.globalAlpha = alpha * .34; c.lineWidth = w * 2.2; yol(); c.stroke(); }
    c.globalAlpha = alpha; c.lineWidth = w; yol(); c.stroke();
    c.restore();
  }

  function hale(x, y, r, color, alpha = 1) {
    if (alpha <= .001 || r <= .5) return;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = alpha; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.restore();
  }

  /**
   * Durdur-bul tablosu: 81 satır, 3 sütun. satirlar: [{ ad, deger, renk?, vurgu? }]
   * alt yazı (çağrı cümlesi) tablonun altında büyük durur; altyazı kutusu bu cümlede kapatılır (captionSkip).
   */
  const KISA = { Afyonkarahisar: 'Afyon', Kahramanmaraş: 'K.Maraş' };
  function tablo(t, t0, { baslik, not, satirlar, cagri, anahtar = null, bitis = 1e9, degerFont = MONO, punto = 27 }) {
    const a = Math.min(prog(t, t0, t0 + .22), 1 - prog(t, bitis - .25, bitis));
    if (a <= .001) return;
    ctx.save();
    ctx.globalAlpha = a; ctx.fillStyle = '#0A121A'; ctx.fillRect(0, 0, W, H);
    ctx.restore();
    zengin(baslik, W / 2 - 22, SAFE.y0 + 58, 66, { alpha: a, align: 'center', maxW: 920, golge: false });
    if (not) zengin(not, W / 2 - 22, SAFE.y0 + 102, 29, { alpha: a, align: 'center', color: '#8FA1AD', weight: 600, maxW: 940, golge: false });
    let ust = SAFE.y0 + 150;
    if (anahtar) {
      ctx.font = `700 26px ${SANS}`;
      const gen = anahtar.map(k => ctx.measureText(k.ad).width + 40), top = gen.reduce((s, g) => s + g + 18, -18);
      let x = W / 2 - 22 - top / 2;
      anahtar.forEach((k, i) => {
        ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = k.renk; ctx.beginPath(); ctx.arc(x + 11, ust - 8, 11, 0, 7); ctx.fill(); ctx.restore();
        text(k.ad, x + 30, ust + 1, 26, { weight: 700, alpha: a, color: C.text });
        x += gen[i] + 18;
      });
      ust += 34;
    }
    const n = Math.ceil(satirlar.length / 3), h = Math.min(40, (SAFE.y1 - 100 - ust) / n), x0 = 44, sw = 318;
    satirlar.forEach((s, i) => {
      const col = Math.floor(i / n), row = i % n, x = x0 + col * sw, y = ust + h * (row + .75);
      const k = prog(t, t0 + .02 + row * .006, t0 + .2 + row * .006) * a;
      if (row % 2 === 0) { ctx.save(); ctx.globalAlpha = k * .06; ctx.fillStyle = '#fff'; ctx.fillRect(x - 8, y - h * .75, sw - 10, h); ctx.restore(); }
      if (s.vurgu) { ctx.save(); ctx.globalAlpha = k * .28; ctx.fillStyle = s.renk || C.accent; ctx.fillRect(x - 8, y - h * .75, sw - 10, h); ctx.restore(); }
      text(KISA[s.ad] || s.ad, x, y, punto, { weight: 600, alpha: k, maxW: sw * .49 });
      text(s.deger, x + sw - 26, y, punto, { font: degerFont, weight: degerFont === MONO ? 500 : 700, color: s.renk || C.text, align: 'right', alpha: k, maxW: sw * .40 });
    });
    if (cagri) zengin(cagri, W / 2 - 22, SAFE.y1 - 36, 46, { alpha: a * prog(t, t0 + .3, t0 + .55), align: 'center', maxW: 920 });
  }

  window.SAHNE = { wt, seg, pop, sars, zengin, basliklar, rozet, isik, hale, tablo, UP, KISA };
})();
