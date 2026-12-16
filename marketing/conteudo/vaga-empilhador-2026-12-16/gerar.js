// Vaga urgente: Empilhador (Sertãozinho, Mauá) — story 1080x1920 + feed 1080x1350 + status WhatsApp.
// Estética do catálogo final do Kevin: azul royal, barra amarela, ondas de tinta da capa do catálogo, cartões azul-marinho.
// Uso: PW_MOD=... PW_EXEC=... node gerar.js
const fs = require('fs');
const path = require('path');
const { chromium } = require(process.env.PW_MOD || 'playwright');
const DIR = __dirname;
const NAVY = '#062B63', BLUE = '#0D47A1', Y = '#FFC107';

const ICO = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/></svg>',
  wa: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.3-.5-.3h-.4a.8.8 0 0 0-.6.3 2.5 2.5 0 0 0-.8 1.9 4.4 4.4 0 0 0 .9 2.3 10 10 0 0 0 3.8 3.4c1.4.6 1.9.7 2.6.6a2.2 2.2 0 0 0 1.5-1.1 1.8 1.8 0 0 0 .1-1.1c-.1-.1-.2-.2-.4-.3z"/></svg>',
  // empilhadeira desenhada (traço simples, sem IA)
  forklift: `<svg viewBox="0 0 220 170" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <rect x="152" y="28" width="9" height="112" rx="3" fill="${Y}"/><rect x="164" y="28" width="9" height="112" rx="3" fill="${Y}"/>
    <path d="M170 132 H215" stroke="#fff" stroke-width="8"/><path d="M170 104 H215" stroke="#fff" stroke-width="8"/>
    <rect x="182" y="58" width="34" height="42" rx="3" fill="#fff" opacity=".95"/><path d="M182 79 H216 M199 58 V100" stroke="${BLUE}" stroke-width="2.5"/>
    <path d="M40 72 L70 30 H118 L134 72" stroke="#fff" stroke-width="8" fill="rgba(255,255,255,.06)"/>
    <rect x="22" y="72" width="128" height="56" rx="10" fill="${Y}"/><rect x="22" y="72" width="40" height="56" rx="8" fill="#E0A800"/>
    <circle cx="52" cy="134" r="22" fill="${NAVY}" stroke="#fff" stroke-width="7"/><circle cx="124" cy="134" r="18" fill="${NAVY}" stroke="#fff" stroke-width="7"/>
    <path d="M86 72 V50 H104" stroke="#fff" stroke-width="6"/>
  </svg>`,
};

function peca(W, H) {
  const st = H === 1920, fe = H === 1350;
  const k = st ? 1 : .8;
  const M = st
    ? { logo: 150, lh: 124, urg: 340, t1: 410, t1s: 200, t2: 690, t2s: 86, wave: 760, waveH: 400, fork: 800, card: 1170, cta: 1540, rod: 1740 }
    : { logo: 50, lh: 92, urg: 184, t1: 232, t1s: 150, t2: 450, t2s: 60, wave: 500, waveH: 290, fork: 522, card: 790, cta: 1106, rod: 1268 };
  const SC = Math.max(M.waveH / 835, W / 2553);
  const req = [
    ['Experiência como empilhador', 'obrigatória'],
    ['Morar em Mauá', 'obrigatório'],
  ];
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>Vaga Empilhador</title><style>
@font-face { font-family:'Bebas Neue'; src:url('fonts/BebasNeue-Regular.woff2') format('woff2'); }
@font-face { font-family:'Montserrat'; font-weight:400 900; src:url('fonts/Montserrat-Variable.woff2') format('woff2'); }
@font-face { font-family:'Poppins'; font-weight:500; src:url('fonts/Poppins-Medium.woff2') format('woff2'); }
@font-face { font-family:'Poppins'; font-weight:600; src:url('fonts/Poppins-SemiBold.woff2') format('woff2'); }
@font-face { font-family:'Poppins'; font-weight:700; src:url('fonts/Poppins-Bold.woff2') format('woff2'); }
*,*::before,*::after { margin:0; padding:0; box-sizing:border-box; }
html,body { width:${W}px; height:${H}px; }
.pg { position:relative; width:${W}px; height:${H}px; overflow:hidden; color:#fff; font-family:'Poppins',sans-serif;
  background:radial-gradient(ellipse 900px 700px at 50% 20%, #1E63CF 0%, rgba(30,99,207,0) 70%), linear-gradient(180deg, #1550B8 0%, #0D47A1 40%, #0B3C8C 70%, #082F70 100%); }
.abs { position:absolute; }
.bar { position:absolute; left:0; right:0; top:0; height:${st ? 18 : 14}px; background:${Y}; }
.logo { position:absolute; left:0; right:0; top:${M.logo}px; text-align:center; }
.logo img { height:${M.lh}px; }
.urg { position:absolute; left:0; right:0; top:${M.urg}px; text-align:center; }
.urg span { display:inline-flex; align-items:center; gap:14px; background:#E53935; color:#fff; font:800 ${32 * k}px/1 'Montserrat',sans-serif; letter-spacing:.2em; padding:${14 * k}px ${30 * k}px; border-radius:60px; padding-left:${36 * k}px;
  box-shadow:0 0 0 ${8 * k}px rgba(229,57,53,.25), 0 14px 30px rgba(0,0,0,.35); }
.urg i { width:${14 * k}px; height:${14 * k}px; border-radius:50%; background:#fff; }
.t0 { position:absolute; left:0; right:0; top:${M.urg - (st ? 0 : 0)}px; }
.t1 { position:absolute; left:0; right:0; top:${M.t1}px; text-align:center; font:400 ${M.t1s}px/.88 'Bebas Neue',sans-serif; letter-spacing:.01em; padding-top:14px; }
.t1 small { display:block; font-size:.42em; color:${Y}; letter-spacing:.12em; margin-bottom:6px; }
.t2 { position:absolute; left:0; right:0; top:${M.t2}px; text-align:center; font:400 ${M.t2s}px/.9 'Bebas Neue',sans-serif; color:${Y}; letter-spacing:.04em; padding-top:8px; }
.wave { position:absolute; left:0; top:${M.wave}px; width:${W}px; height:${M.waveH}px; background:url('img/catalogo-capa.jpg') no-repeat;
  background-size:${Math.round(2553 * SC)}px auto; background-position:${Math.round((W - 2553 * SC) / 2)}px ${-Math.round(1545 * SC + (835 * SC - M.waveH) / 2)}px;
  -webkit-mask-image:linear-gradient(180deg, transparent 0%, #000 16%, #000 78%, transparent 100%); mask-image:linear-gradient(180deg, transparent 0%, #000 16%, #000 78%, transparent 100%); }
.fork { position:absolute; left:50%; top:${M.fork}px; width:${st ? 420 : 280}px; margin-left:${st ? -210 : -140}px; z-index:5; filter:drop-shadow(0 22px 26px rgba(0,0,0,.55)); }
.fork svg { width:100%; height:auto; }
.card { position:absolute; left:${st ? 70 : 70}px; right:${st ? 70 : 70}px; top:${M.card}px; background:linear-gradient(135deg, #0B3C8C 0%, ${NAVY} 100%); border-radius:${22 * k}px; border:2px solid rgba(255,255,255,.16);
  box-shadow:0 20px 40px rgba(0,0,0,.35); padding:${30 * k}px ${36 * k}px; }
.card::before { content:''; position:absolute; left:0; top:${34 * k}px; width:7px; height:${46 * k}px; background:${Y}; border-radius:0 4px 4px 0; }
.card h3 { font:800 ${24 * k}px/1 'Montserrat',sans-serif; letter-spacing:.22em; color:${Y}; }
.rq { display:flex; align-items:center; gap:${18 * k}px; margin-top:${22 * k}px; }
.rq .ck { flex:none; width:${52 * k}px; height:${52 * k}px; border-radius:50%; background:${Y}; color:${NAVY}; padding:${11 * k}px; }
.rq b { display:block; font:800 ${38 * k}px/1.05 'Montserrat',sans-serif; }
.rq span { display:block; font:700 ${22 * k}px/1 'Poppins',sans-serif; color:${Y}; margin-top:${5 * k}px; text-transform:uppercase; letter-spacing:.12em; }
.loc { display:flex; align-items:center; gap:${14 * k}px; margin-top:${26 * k}px; padding-top:${22 * k}px; border-top:1px solid rgba(255,255,255,.18); font:600 ${28 * k}px/1.2 'Poppins',sans-serif; }
.loc svg { width:${40 * k}px; height:${40 * k}px; color:${Y}; flex:none; }
.loc b { font-weight:800; font-family:'Montserrat',sans-serif; }
.cta { position:absolute; left:0; right:0; top:${M.cta}px; text-align:center; }
.cta .q { font:600 ${30 * k}px/1.2 'Poppins',sans-serif; color:rgba(255,255,255,.9); }
.cta .w { margin-top:${16 * k}px; display:inline-flex; align-items:center; gap:${14 * k}px; background:linear-gradient(180deg,#FFD54F,${Y}); color:${NAVY}; border-radius:90px; padding:${20 * k}px ${46 * k}px; font:800 ${60 * k}px/1 'Montserrat',sans-serif; white-space:nowrap;
  box-shadow:0 16px 36px rgba(0,0,0,.4), inset 0 3px 0 rgba(255,255,255,.5); }
.cta .w svg { width:${62 * k}px; height:${62 * k}px; }
.rod { position:absolute; left:0; right:0; top:${M.rod}px; text-align:center; font:700 ${26 * k}px/1 'Poppins',sans-serif; color:rgba(255,255,255,.85); }
.rod em { font-style:normal; color:${Y}; }
</style></head><body><div class="pg">
<div class="bar"></div>
<div class="logo"><img src="img/logo-branco.png" alt="Tintas Laet"></div>
<div class="urg"><span><i></i>VAGA URGENTE</span></div>
<div class="t1"><small>ESTAMOS CONTRATANDO</small>EMPILHADOR</div>
<div class="t2">COM EXPERIÊNCIA</div>
<div class="wave"></div>
<div class="fork">${ICO.forklift}</div>
<div class="card"><h3>REQUISITOS</h3>
 ${req.map(([a, b]) => `<div class="rq"><div class="ck">${ICO.check}</div><div><b>${a}</b><span>${b}</span></div></div>`).join('')}
 <div class="loc">${ICO.pin}<div>Local de trabalho: <b>Sertãozinho, Mauá</b></div></div>
</div>
<div class="cta"><div class="q">Mande seu currículo pelo WhatsApp</div><div class="w">${ICO.wa}(11) 97714-0964</div></div>
<div class="rod"><em>@tintaslaet</em> · tintaslaet.com</div>
</div></body></html>`;
}

(async () => {
  const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
  const page = await browser.newPage();
  for (const [nome, W, H] of [['vaga-empilhador-story', 1080, 1920], ['vaga-empilhador-feed', 1080, 1350]]) {
    const src = path.join(DIR, nome + '.html'); fs.writeFileSync(src, peca(W, H));
    await page.setViewportSize({ width: W, height: H });
    await page.goto('file://' + src, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(DIR, nome + '.jpg'), type: 'jpeg', quality: 93 }); console.log('✓', nome);
  }
  await browser.close();
})();
