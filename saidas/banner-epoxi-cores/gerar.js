// Banner de loja 100 x 150 cm (vertical) — Epóxi Base Água em 16 cores. SEM PREÇO.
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
.pg { position:relative; width:${W}px; height:${H}px; overflow:hidden; background:#F4F7FC; color:${INK}; font-family:'Poppins',sans-serif; }
.abs { position:absolute; }
.top { position:absolute; left:0; top:0; width:${W}px; height:760px; background:linear-gradient(160deg, ${BLUE} 0%, ${NAVY} 62%, #041F4A 100%);
  clip-path:polygon(0 0, 100% 0, 100% 640px, 0 760px); }
.top::after { content:''; position:absolute; inset:0; opacity:.16; background-image:radial-gradient(rgba(255,255,255,.9) 1.4px, transparent 1.7px); background-size:22px 22px;
  -webkit-mask-image:radial-gradient(ellipse 80% 90% at 100% 0%, #000, transparent 70%); mask-image:radial-gradient(ellipse 80% 90% at 100% 0%, #000, transparent 70%); }
.faixa { position:absolute; left:0; top:0; width:${W}px; height:${H}px; background:${Y}; clip-path:polygon(0 760px, 100% 640px, 100% 652px, 0 772px); }
.logo { position:absolute; left:44px; top:72px; height:130px; }
.kick { position:absolute; left:52px; top:230px; display:inline-flex; align-items:center; gap:12px; background:${Y}; color:${NAVY};
  font:800 26px/1 'Montserrat',sans-serif; letter-spacing:.14em; padding:12px 22px 11px; border-radius:8px; }
.t1 { position:absolute; left:48px; top:280px; width:520px; font:400 108px/.9 'Bebas Neue',sans-serif; color:#fff; letter-spacing:.005em; padding-top:16px; }
.t1 b { color:${Y}; font-weight:400; }
.t2 { position:absolute; left:52px; top:590px; width:470px; font:600 22px/1.35 'Poppins',sans-serif; color:rgba(255,255,255,.92); }
.t2 b { color:${Y}; font-weight:700; }
.lata { position:absolute; left:560px; top:120px; width:420px; z-index:5; filter:drop-shadow(0 28px 30px rgba(0,0,0,.45)); }
.selo { position:absolute; left:730px; top:520px; width:210px; height:210px; z-index:7; border-radius:50%; background:${Y}; color:${NAVY};
  display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; transform:rotate(-8deg);
  box-shadow:0 0 0 10px #fff, 0 18px 34px rgba(0,0,0,.35); }
.selo .a { font:800 19px/1 'Montserrat',sans-serif; letter-spacing:.12em; }
.selo .n { font:400 100px/.85 'Bebas Neue',sans-serif; padding-top:10px; }
.selo .c { font:400 42px/.9 'Bebas Neue',sans-serif; letter-spacing:.04em; }
.sec { position:absolute; left:56px; right:56px; top:800px; display:flex; align-items:center; gap:16px; }
.sec h3 { font:800 32px/1 'Montserrat',sans-serif; color:${NAVY}; letter-spacing:-.01em; white-space:nowrap; }
.sec h3 em { font-style:normal; color:${BLUE}; }
.sec i { flex:1; height:4px; border-radius:2px; background:linear-gradient(90deg, ${Y} 0 40%, #D6DFEE 40%); }
/* parede de azulejos: cada azulejo é uma cor */
.wall { position:absolute; left:56px; right:56px; top:852px; display:grid; grid-template-columns:repeat(8, 1fr); gap:14px 10px;
  background:#fff; border:2px solid #DCE4F2; border-radius:18px; padding:22px 20px 16px; box-shadow:0 18px 40px rgba(13,71,161,.10); }
.tile .sq { aspect-ratio:1/1; border-radius:6px; box-shadow:inset 0 0 0 2px rgba(0,0,0,.07), inset 0 -10px 18px rgba(0,0,0,.05), inset 0 8px 14px rgba(255,255,255,.35); position:relative; }
.tile .sq::after { content:''; position:absolute; left:10%; top:8%; width:34%; height:18%; border-radius:50%; background:rgba(255,255,255,.35); filter:blur(3px); transform:rotate(-20deg); }
.tile .nm { margin-top:7px; font:700 15px/1.12 'Montserrat',sans-serif; color:${NAVY}; text-align:center; min-height:38px; }
.aviso { position:absolute; left:56px; right:56px; top:1210px; display:flex; justify-content:space-between; font:500 17px/1.3 'Poppins',sans-serif; color:#6A7184; }
.ben { position:absolute; left:56px; right:56px; top:1242px; display:grid; grid-template-columns:repeat(4,1fr); gap:12px; }
.ben div { display:flex; align-items:center; gap:12px; background:${NAVY}; color:#fff; border-radius:14px; padding:12px 14px; font:700 19px/1.15 'Montserrat',sans-serif; }
.ben svg { flex:none; width:38px; height:38px; color:${Y}; }
.cta { position:absolute; left:0; right:0; top:1330px; height:120px; background:linear-gradient(90deg, ${NAVY}, ${BLUE}); display:flex; align-items:center; justify-content:space-between; padding:0 56px; color:#fff; }
.cta .l b { display:block; font:400 46px/.95 'Bebas Neue',sans-serif; color:${Y}; letter-spacing:.02em; padding-top:6px; }
.cta .l span { display:block; margin-top:4px; font:600 18px/1.2 'Poppins',sans-serif; color:rgba(255,255,255,.85); }
.cta .r { text-align:right; }
.cta .r .w { display:inline-flex; align-items:center; gap:10px; background:${Y}; color:${NAVY}; border-radius:50px; padding:10px 22px; white-space:nowrap; font:800 28px/1 'Montserrat',sans-serif; }
.cta .r .w svg { width:30px; height:30px; }
.cta .r .s { margin-top:8px; font:700 18px/1 'Poppins',sans-serif; }
.cta .r .s em { font-style:normal; color:${Y}; }
.base { position:absolute; left:0; right:0; top:1450px; bottom:0; background:#041F4A; }
.guia { position:absolute; pointer-events:none; z-index:99; }
</style></head><body><div class="pg">
<div class="top"></div><div class="faixa"></div>
${splash(770, 360, 160, Y, 13, 120, 420, .45, 12)}
${splash(1000, 120, 52, '#5B9BF0', 31, 90, 270, .6)}

<img class="logo" src="img/logo-branco.png" alt="Tintas Laet">
<div class="kick">NOVAS CORES</div>
<div class="t1">AZULEJO NOVO<br><b>SEM QUEBRAR</b><br>NADA</div>
<div class="t2">Pinte azulejo, cozinha, banheiro e metal com a <b>Epóxi Base Água Laet</b>. Agora na cor que combina com a sua casa.</div>
<img class="lata" src="img/epoxibaseagua.png" alt="Tinta Epóxi Base Água Laet">
<div class="selo"><div class="a">AGORA EM</div><div class="n">16</div><div class="c">CORES</div></div>
<div class="sec"><h3>Cartela <em>Epóxi Base Água</em></h3><i></i></div>
<div class="wall">${tiles}</div>
<div class="aviso"><span>As cores impressas podem variar. Confira no leque da loja.</span><span>Galão 3,6L · Quarto 900ml</span></div>
<div class="ben">
 <div>${ICO.azulejo}Renova sem quebrar</div>
 <div>${ICO.relogio}Secagem rápida</div>
 <div>${ICO.gota}Totalmente lavável</div>
 <div>${ICO.ar}Sem cheiro forte</div>
</div>
<div class="cta"><div class="l"><b>ESCOLHA SUA COR NO BALCÃO</b><span>Parcele em até 12x sem juros (consulte as condições)</span></div>
 <div class="r"><div class="w">${ICO.wa}(11) 97714-0964</div><div class="s"><em>@Tintaslaet</em> · tintaslaet.com</div></div></div>
<div class="base"></div>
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
