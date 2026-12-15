// Banner de loja 100 x 150 cm (vertical) — Epóxi Base Água em 16 cores. SEM PREÇO.
// v2 (15/12): estética do catálogo final do Kevin (azul royal, barra amarela, ondas de tinta da capa do catálogo, cartões azul-marinho).
// Arte com 1 cm de sangria em cada lado (102 x 152 cm). 1 px CSS = 1 mm.
// Faixa de 6 cm no topo e na base sem texto (bastão/ilhós). Margem de segurança de 3 cm nas laterais.
// Render: PNG ~100 dpi no tamanho final (4080 x 6080 px) + PDF de 1 página 102 x 152 cm.
// Uso: PW_MOD=.../playwright PW_EXEC=.../chrome node gerar.js
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require(process.env.PW_MOD || 'playwright');
const DIR = __dirname;

const NAVY = '#062B63', BLUE = '#0D47A1', Y = '#FFC107', INK = '#1E2433';
// 16 cores da Epóxi Base Água (site/produto.html na main, PR #35). Areia Bege com hex provisório.
const CORES = [
  ['Branco', '#FFFFFF'], ['Marfim', '#FAF1C6'], ['Pérola', '#FFDEBF'], ['Gelo', '#DADEC3'],
  ['Crômio', '#D5D8CF'], ['Areia Bege', '#DFD4C6'], ['Cinza Claro', '#BCC1BA'], ['Platina', '#B4B8AA'],
  ['Amarelo', '#F4BC4F'], ['Laranja Suave', '#FFAA69'], ['Rosa Big‑Big', '#EC9493'], ['Argila', '#BA8A76'],
  ['Camurça', '#C4A286'], ['Verde Uva', '#9FBB93'], ['Verde Casual', '#77A48F'], ['Azul Cadeirante', '#5A99E6'],
];

function splash(cx, cy, r, cor, seed, ang0 = 0, ang1 = 360, far = 1.2, gotasN = 16) {
  let s = seed; const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const pts = []; const N = 22;
  for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; const rr = r * (.78 + rnd() * .34) * (rnd() < .18 ? 1.28 : 1); pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < N; i++) { const p0 = pts[(i - 1 + N) % N], p1 = pts[i], p2 = pts[(i + 1) % N], p3 = pts[(i + 2) % N];
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`; }
  let g = '';
  for (let i = 0; i < gotasN; i++) { const a = (ang0 + rnd() * (ang1 - ang0)) * Math.PI / 180, dist = r * (1.15 + rnd() * far), gr = r * (.03 + rnd() * .09);
    g += `<circle cx="${Math.cos(a) * dist}" cy="${Math.sin(a) * dist}" r="${gr}"/>`; }
  for (let i = 0; i < 5; i++) { const a = (ang0 + rnd() * (ang1 - ang0)) * Math.PI / 180, l = r * (.5 + rnd() * .6), w = r * (.06 + rnd() * .05), x = Math.cos(a) * r * .8, y = Math.sin(a) * r * .8;
    g += `<path d="M${x - Math.sin(a) * w},${y + Math.cos(a) * w} Q${x + Math.cos(a) * l * .7},${y + Math.sin(a) * l * .7} ${x + Math.cos(a) * l},${y + Math.sin(a) * l} Q${x + Math.cos(a) * l * .7},${y + Math.sin(a) * l * .7} ${x + Math.sin(a) * w},${y - Math.cos(a) * w} Z"/><circle cx="${x + Math.cos(a) * (l + w * 1.4)}" cy="${y + Math.sin(a) * (l + w * 1.4)}" r="${w * 1.15}"/>`; }
  const S = r * 3.2;
  return `<svg class="abs" style="left:${cx - S}px;top:${cy - S}px;pointer-events:none" width="${S * 2}" height="${S * 2}" viewBox="${-S} ${-S} ${S * 2} ${S * 2}">
<defs><radialGradient id="sg${seed}" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<g fill="${cor}"><path d="${d} Z"/>${g}</g><path d="${d} Z" fill="url(#sg${seed})"/></svg>`;
}

const ICO = {
  azulejo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 12h18"/></svg>',
  relogio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  gota: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/></svg>',
  ar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 9h11a3 3 0 1 0-3-3M3 15h15a3 3 0 1 1-3 3M3 12h7"/></svg>',
  wa: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.3-.5-.3h-.4a.8.8 0 0 0-.6.3 2.5 2.5 0 0 0-.8 1.9 4.4 4.4 0 0 0 .9 2.3 10 10 0 0 0 3.8 3.4c1.4.6 1.9.7 2.6.6a2.2 2.2 0 0 0 1.5-1.1 1.8 1.8 0 0 0 .1-1.1c-.1-.1-.2-.2-.4-.3z"/></svg>',
};

const W = 1020, H = 1520; // mm com sangria
const tiles = CORES.map(([n, h]) => `<div class="tile"><div class="sq" style="background:${h}"></div><div class="nm">${n}</div></div>`).join('');

const html = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>Banner Epóxi 16 cores</title><style>
@font-face { font-family:'Bebas Neue'; src:url('fonts/BebasNeue-Regular.woff2') format('woff2'); }
@font-face { font-family:'Montserrat'; font-weight:400 900; src:url('fonts/Montserrat-Variable.woff2') format('woff2'); }
@font-face { font-family:'Poppins'; font-weight:500; src:url('fonts/Poppins-Medium.woff2') format('woff2'); }
@font-face { font-family:'Poppins'; font-weight:600; src:url('fonts/Poppins-SemiBold.woff2') format('woff2'); }
@font-face { font-family:'Poppins'; font-weight:700; src:url('fonts/Poppins-Bold.woff2') format('woff2'); }
*,*::before,*::after { margin:0; padding:0; box-sizing:border-box; }
html,body { width:${W}px; height:${H}px; background:#fff; }
/* mesma estética do catálogo final: azul royal, barra amarela no topo, ondas de tinta coloridas, cartões azul-marinho */
.pg { position:relative; width:${W}px; height:${H}px; overflow:hidden; color:#fff; font-family:'Poppins',sans-serif;
  background:radial-gradient(ellipse 900px 700px at 50% 22%, #1E63CF 0%, rgba(30,99,207,0) 70%), linear-gradient(180deg, #1550B8 0%, #0D47A1 40%, #0B3C8C 70%, #082F70 100%); }
.abs { position:absolute; }
.bar { position:absolute; left:0; right:0; top:0; height:22px; background:${Y}; }
.logo { position:absolute; left:0; right:0; top:84px; text-align:center; }
.logo img { height:178px; }
.ln { position:absolute; left:50%; top:282px; width:70px; height:5px; margin-left:-35px; background:${Y}; border-radius:3px; }
.t1 { position:absolute; left:0; right:0; top:300px; text-align:center; font:400 146px/.9 'Bebas Neue',sans-serif; letter-spacing:.01em; padding-top:14px; }
.t2 { position:absolute; left:0; right:0; top:440px; text-align:center; font:400 92px/.9 'Bebas Neue',sans-serif; color:${Y}; letter-spacing:.03em; padding-top:10px; }
.t3 { position:absolute; left:0; right:0; top:536px; text-align:center; font:700 15px/1 'Montserrat',sans-serif; letter-spacing:.42em; color:rgba(255,255,255,.85); padding-left:.42em; }
.wave { position:absolute; left:0; top:580px; width:${W}px; height:430px; background:url('img/catalogo-capa.jpg') no-repeat; background-size:1253px auto; background-position:-116px -759px;
  -webkit-mask-image:linear-gradient(180deg, transparent 0%, #000 14%, #000 80%, transparent 100%); mask-image:linear-gradient(180deg, transparent 0%, #000 14%, #000 80%, transparent 100%); }
.lata { position:absolute; left:50%; top:600px; width:420px; margin-left:-210px; z-index:5; filter:drop-shadow(0 30px 32px rgba(0,0,0,.55)); }
.chao { position:absolute; left:50%; top:985px; width:420px; height:40px; margin-left:-210px; border-radius:50%; background:radial-gradient(ellipse, rgba(0,0,0,.5), rgba(0,0,0,0) 70%); z-index:4; }
.selo { position:absolute; left:742px; top:640px; width:196px; height:196px; z-index:7; border-radius:50%; background:${Y}; color:${NAVY};
  display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; transform:rotate(10deg); box-shadow:0 0 0 8px #fff, 0 16px 30px rgba(0,0,0,.4); }
.selo .a { font:800 17px/1 'Montserrat',sans-serif; letter-spacing:.12em; }
.selo .n { font:400 96px/.85 'Bebas Neue',sans-serif; padding-top:8px; }
.selo .c { font:400 40px/.9 'Bebas Neue',sans-serif; letter-spacing:.05em; }
.tag2 { left:auto !important; right:78px; top:780px !important; transform:rotate(4deg) !important; text-align:right; }
.tag { position:absolute; left:82px; top:700px; z-index:7; background:#fff; color:${NAVY}; border-radius:14px; padding:14px 18px; transform:rotate(-4deg); box-shadow:0 16px 30px rgba(0,0,0,.35); }
.tag b { display:block; font:400 40px/.95 'Bebas Neue',sans-serif; letter-spacing:.02em; padding-top:4px; }
.tag span { display:block; font:700 15px/1.2 'Montserrat',sans-serif; color:${BLUE}; margin-top:2px; }
/* cartão azul-marinho com a cartela, igual aos cartões do catálogo */
.card { position:absolute; left:52px; right:52px; top:1030px; height:312px; background:linear-gradient(135deg, #0B3C8C 0%, ${NAVY} 100%); border-radius:20px; border:2px solid rgba(255,255,255,.16);
  box-shadow:0 20px 40px rgba(0,0,0,.35); padding:22px 26px 0; }
.card::before { content:''; position:absolute; left:0; top:28px; width:7px; height:42px; background:${Y}; border-radius:0 4px 4px 0; }
.card h3 { font:800 25px/1 'Montserrat',sans-serif; letter-spacing:.01em; }
.card h3 span { color:${Y}; }
.card h3 small { font:500 15px/1 'Poppins',sans-serif; color:rgba(255,255,255,.65); margin-left:10px; letter-spacing:0; }
.grid { margin-top:16px; display:grid; grid-template-columns:repeat(8,1fr); gap:10px 10px; }
.tile .sq { height:74px; border-radius:7px; box-shadow:inset 0 0 0 2px rgba(255,255,255,.18), 0 4px 10px rgba(0,0,0,.25); }
.tile .nm { margin-top:6px; font:600 13px/1.12 'Poppins',sans-serif; color:#fff; text-align:center; min-height:30px; white-space:nowrap; }
.spec { position:absolute; left:52px; right:52px; top:1356px; display:flex; justify-content:space-between; align-items:center; font:500 15px/1.3 'Poppins',sans-serif; color:rgba(255,255,255,.75); }
.spec b { color:${Y}; font-weight:700; }
.cta { position:absolute; left:52px; right:52px; top:1384px; height:64px; display:flex; align-items:center; justify-content:space-between; }
.cta .l b { display:block; font:400 40px/.95 'Bebas Neue',sans-serif; color:#fff; letter-spacing:.03em; padding-top:4px; }
.cta .l span { display:block; margin-top:2px; font:600 14px/1.2 'Poppins',sans-serif; color:rgba(255,255,255,.8); }
.cta .r { display:flex; align-items:center; gap:14px; }
.cta .w { display:inline-flex; align-items:center; gap:9px; background:${Y}; color:${NAVY}; border-radius:50px; padding:10px 20px; font:800 25px/1 'Montserrat',sans-serif; white-space:nowrap; }
.cta .w svg { width:26px; height:26px; }
.cta .s { font:700 15px/1.35 'Poppins',sans-serif; text-align:right; }
.cta .s em { font-style:normal; color:${Y}; }
.guia { position:absolute; pointer-events:none; z-index:99; }
</style></head><body><div class="pg">
<div class="bar"></div>
<div class="logo"><img src="img/logo-branco.png" alt="Tintas Laet"></div>
<div class="ln"></div>
<div class="t1">EPÓXI BASE ÁGUA</div>
<div class="t2">AGORA EM 16 CORES</div>
<div class="t3">RENOVE SEM QUEBRAR</div>
<div class="wave"></div><div class="chao"></div>
<img class="lata" src="img/epoxibaseagua.png" alt="Tinta Epóxi Base Água Laet">
<div class="tag"><b>AZULEJO NOVO</b><span>sem quebrar nada</span></div>
<div class="tag tag2"><b>SECA RÁPIDO</b><span>e sem cheiro forte</span></div>
<div class="card"><h3>CARTELA <span>EPÓXI BASE ÁGUA</span><small>· 16 cores</small></h3><div class="grid">${CORES.map(([n, h]) => `<div class="tile"><div class="sq" style="background:${h}"></div><div class="nm">${n}</div></div>`).join('')}</div></div>
<div class="spec"><span>Azulejo · pastilha · PVC · alvenaria · madeira · metal</span><span><b>Acetinado</b> · Galão 3,6L e 900ml · Cores aproximadas, confira na loja</span></div>
<div class="cta"><div class="l"><b>ESCOLHA SUA COR NO BALCÃO</b><span>Parcele em até 12x sem juros (consulte as condições)</span></div>
 <div class="r"><div class="w">${ICO.wa}(11) 97714-0964</div><div class="s"><em>@tintaslaet</em><br>tintaslaet.com</div></div></div>
${process.argv.includes('--guias') ? `<div class="guia" style="inset:10px;border:3px dashed red"></div><div class="guia" style="left:40px;right:40px;top:70px;bottom:70px;border:3px dashed lime"></div>` : ''}
</div></body></html>`;

(async () => {
  fs.writeFileSync(path.join(DIR, 'banner.html'), html);
  const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 4 });
  await page.goto('file://' + path.join(DIR, 'banner.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(600);
  const out = process.argv.includes('--guias') ? 'banner-guias.png' : 'banner-epoxi-16-cores-100x150cm.png';
  await page.screenshot({ path: path.join(DIR, out) });
  console.log('✓', out);
  if (!process.argv.includes('--guias')) {
    // prévia leve
    const p2 = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    await p2.goto('file://' + path.join(DIR, 'banner.html'), { waitUntil: 'networkidle' }); await p2.waitForTimeout(400);
    await p2.screenshot({ path: path.join(DIR, 'banner-epoxi-previa.jpg'), type: 'jpeg', quality: 88 });
    // PDF de 1 página no tamanho final com sangria (imagem achatada)
    const hp = path.join(DIR, '_pdf.html');
    fs.writeFileSync(hp, `<!DOCTYPE html><html><head><style>@page{size:${W}mm ${H}mm;margin:0}html,body{margin:0}img{display:block;width:${W}mm;height:${H}mm}</style></head><body><img src="file://${path.join(DIR, out)}"></body></html>`);
    await p2.goto('file://' + hp, { waitUntil: 'networkidle' });
    await p2.pdf({ path: path.join(DIR, 'banner-epoxi-16-cores-100x150cm.pdf'), preferCSSPageSize: true, printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    fs.unlinkSync(hp); console.log('✓ PDF');
  }
  await browser.close();
})();
