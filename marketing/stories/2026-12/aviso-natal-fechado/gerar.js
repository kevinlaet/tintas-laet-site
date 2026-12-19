// Aviso de Natal 2026 — lojas fechadas de 24 a 27/12 (Kevin, 19/12/2026)
// Uso: PW_MOD=... PW_EXEC=... node gerar.js
// Gera story.html (1080x1920) e feed.html (1080x1350) e renderiza em saida/
const fs = require('fs'), path = require('path');
const { chromium } = require(process.env.PW_MOD || 'playwright');
const D = __dirname;

const LOGO = '../../../../identidade/logotipo branco-remove-bg-io.png';
const WA = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';
const IC = {
  ok: '<svg viewBox="0 0 24 24" fill="none" stroke="#FFC107" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M8.6 15.2l2.3 2.2 4.6-4.6"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M9.5 13l5 5M14.5 13l-5 5"/></svg>',
  porta: '<svg viewBox="0 0 24 24" fill="none" stroke="#FFC107" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21h16M6 21V4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21"/><circle cx="14.5" cy="12.5" r="1" fill="#FFC107"/></svg>',
};

function bola(x, y, fio, r, cor, escura) {
  const id = 'b' + x + y;
  const h = fio + r * 2 + 20;
  return `<svg class="bola" style="left:${x}px;top:0" width="${r * 2 + 8}" height="${h}">
<defs><radialGradient id="${id}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".18" stop-color="${cor}"/><stop offset="1" stop-color="${escura}"/></radialGradient></defs>
<line x1="${r + 4}" y1="0" x2="${r + 4}" y2="${fio}" stroke="#FFE082" stroke-width="2" opacity=".8"/>
<rect x="${r - 8}" y="${fio - 4}" width="24" height="16" rx="3" fill="#D9A400"/>
<circle cx="${r + 4}" cy="${fio + 12 + r}" r="${r}" fill="url(#${id})"/>
<path d="M${r * .3 + 4},${fio + 12 + r} A${r * .7},${r * .25} 0 0 0 ${r * 1.7 + 4},${fio + 12 + r}" stroke="#FFE082" stroke-width="3" fill="none" opacity=".7"/></svg>`;
}

const CSS_BASE = `
@font-face { font-family:'Bebas Neue'; src:url('fonts/bebas-neue-latin-400-normal.woff2') format('woff2'); }
@font-face { font-family:'Montserrat'; font-weight:700; src:url('fonts/montserrat-latin-700-normal.woff2') format('woff2'); }
@font-face { font-family:'Montserrat'; font-weight:800; src:url('fonts/montserrat-latin-800-normal.woff2') format('woff2'); }
@font-face { font-family:'Poppins'; font-weight:600; src:url('fonts/poppins-latin-600-normal.woff2') format('woff2'); }
@font-face { font-family:'Poppins'; font-weight:700; src:url('fonts/poppins-latin-700-normal.woff2') format('woff2'); }
*,*::before,*::after { margin:0; padding:0; box-sizing:border-box; }
body { background:#010812; }
.slide { width:1080px; position:relative; overflow:hidden; color:#fff;
  background:radial-gradient(ellipse 900px 700px at 50% 40%, rgba(48,120,240,.55) 0%, rgba(13,71,161,0) 70%),linear-gradient(180deg,#0B3E8F 0%,#08367F 22%,#062B63 52%,#041F4A 78%,#021430 100%); }
.grain { position:absolute; inset:0; z-index:40; pointer-events:none; opacity:.08; mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .9 0'/></filter><rect width='220' height='220' filter='url(%23n)'/></svg>"); }
.vig { position:absolute; inset:0; z-index:39; pointer-events:none; background:radial-gradient(ellipse 760px 1150px at 50% 45%, transparent 60%, rgba(0,4,14,.6) 100%); }
.frame { position:absolute; inset:34px; z-index:38; border:2px solid rgba(255,224,130,.42); border-radius:40px; pointer-events:none; }
.frame::after { content:''; position:absolute; inset:10px; border:1px solid rgba(255,224,130,.18); border-radius:32px; }
.fx { position:absolute; inset:0; z-index:2; } .fx2 { position:absolute; inset:0; z-index:30; pointer-events:none; }
.bola { position:absolute; z-index:12; overflow:visible; }
.spk { position:absolute; z-index:31; filter:drop-shadow(0 0 12px rgba(255,224,130,.95)); }
.logo { position:absolute; left:0; right:0; z-index:10; text-align:center; }
.logo img { object-fit:contain; filter:drop-shadow(0 4px 18px rgba(0,0,0,.45)); }
.lbl { position:absolute; left:0; right:0; z-index:10; display:flex; align-items:center; justify-content:center; gap:22px;
  font:700 27px/1 'Montserrat',sans-serif; letter-spacing:.34em; color:#FFE082; padding-left:.34em; }
.lbl::before,.lbl::after { content:''; width:96px; height:2px; background:linear-gradient(90deg,rgba(255,224,130,0),#FFE082); }
.lbl::after { transform:scaleX(-1); }
.ouro { background:linear-gradient(180deg,#FFFBEA 0%,#FFE9A6 30%,#FFD24D 60%,#F2B200 100%); -webkit-background-clip:text; background-clip:text; color:transparent; }
.h1 { position:absolute; z-index:10; font:400 150px/.9 'Bebas Neue',sans-serif; letter-spacing:.02em; padding-top:24px;
  filter:drop-shadow(0 4px 0 #062B63) drop-shadow(0 18px 30px rgba(0,0,0,.55)); }
.glow { position:absolute; z-index:3; border-radius:50%; background:radial-gradient(circle, rgba(255,214,90,.30) 0%, rgba(255,193,7,.10) 38%, rgba(255,193,7,0) 68%); }
.masc { position:absolute; z-index:8; filter:drop-shadow(0 28px 34px rgba(0,0,0,.5)); }
.panel { position:absolute; z-index:20; border-radius:34px;
  background:linear-gradient(180deg,#0A2C68,#03163A); border:2px solid rgba(255,224,130,.55);
  box-shadow:0 30px 60px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.25); }
.hd { text-align:center; font:800 25px/1 'Montserrat',sans-serif; letter-spacing:.3em; color:#FFE082; padding-left:.3em; }
.hd small { display:block; margin-top:9px; font:600 23px/1 'Poppins',sans-serif; letter-spacing:.02em; color:rgba(255,255,255,.75); }
.row { display:flex; align-items:center; gap:24px; border-radius:24px; }
.row .ic { flex:none; width:76px; height:76px; border-radius:50%; display:flex; align-items:center; justify-content:center;
  background:rgba(255,193,7,.12); border:2px solid rgba(255,193,7,.55); }
.row .ic svg { width:42px; height:42px; }
.row .k { font:800 24px/1 'Montserrat',sans-serif; letter-spacing:.18em; color:#FFE082; }
.row .v { font:400 84px/.9 'Bebas Neue',sans-serif; letter-spacing:.01em; padding-top:8px; white-space:nowrap; }
.row .v small { font-size:.62em; color:rgba(255,255,255,.8); margin-right:.18em; }
.row .s { font:600 24px/1.2 'Poppins',sans-serif; color:rgba(255,255,255,.78); margin-top:4px; }
.row.ab { background:rgba(255,255,255,.06); border:1px solid rgba(255,224,130,.22); }
.row.fe { background:linear-gradient(135deg,#E53935 0%,#C62828 55%,#9E1B1B 100%); border:2px solid rgba(255,205,210,.55);
  box-shadow:0 14px 30px rgba(120,0,0,.45), inset 0 2px 0 rgba(255,255,255,.28); }
.row.fe .ic { background:rgba(255,255,255,.16); border-color:rgba(255,255,255,.7); }
.row.fe .k { color:#FFE082; } .row.fe .s { color:rgba(255,255,255,.9); }
.row.vo { border-top:1px solid rgba(255,224,130,.22); border-radius:0; }
.cta { position:absolute; left:50%; transform:translateX(-50%); z-index:20; display:flex; align-items:center; gap:16px; white-space:nowrap;
  background:linear-gradient(180deg,#FFD54F,#FFC107); color:#062B63; font:800 40px/1 'Montserrat',sans-serif; padding:18px 46px; border-radius:60px;
  box-shadow:0 14px 30px rgba(0,0,0,.5), 0 0 0 6px rgba(255,193,7,.16), inset 0 2px 0 rgba(255,255,255,.5); }
.cta svg { width:44px; height:44px; fill:#062B63; }
.sub { position:absolute; left:0; right:0; z-index:20; text-align:center; font:700 28px/1 'Poppins',sans-serif; }
.sub b { color:#FFE082; }
`;

const linhas = (cls) => `
  <div class="row ab ${cls}"><div class="ic">${IC.ok}</div><div><div class="k">ABERTAS ATÉ</div><div class="v"><small>QUARTA,</small>23/12</div></div></div>
  <div class="row fe ${cls}"><div class="ic">${IC.x}</div><div><div class="k">LOJAS FECHADAS</div><div class="v">24 A 27/12</div><div class="s">de quinta a domingo</div></div></div>
  <div class="row vo ${cls}"><div class="ic">${IC.porta}</div><div><div class="k">VOLTAMOS</div><div class="v"><small>SEGUNDA,</small>28/12</div><div class="s">em horário normal</div></div></div>`;

const efeitos = (alt, livre) => `<script>
const sl=document.querySelector('.slide'),fx=sl.querySelector('.fx'),fx2=sl.querySelector('.fx2'); let s=9; const r=()=>{s=(s*9301+49297)%233280;return s/233280;};
const spark=(x,y,sz,c)=>sl.insertAdjacentHTML('beforeend',\`<svg class="spk" style="left:\${x}px;top:\${y}px;width:\${sz}px;height:\${sz}px" viewBox="0 0 40 40"><path d="M20 0 C21.5 14 26 18.5 40 20 C26 21.5 21.5 26 20 40 C18.5 26 14 21.5 0 20 C14 18.5 18.5 14 20 0Z" fill="\${c}"/></svg>\`);
for(let i=0;i<22;i++){const x=r()*1080,y=r()*${alt * .7},d=24+r()*90; const b=document.createElement('div'); Object.assign(b.style,{position:'absolute',borderRadius:'50%',left:x+'px',top:y+'px',width:d+'px',height:d+'px',background:r()<.6?'rgba(255,214,90,.16)':'rgba(140,190,255,.14)',filter:\`blur(\${6+r()*14}px)\`}); fx.appendChild(b);}
const livre=${JSON.stringify(livre)};
for(let i=0;i<90;i++){const x=r()*1080,y=r()*${alt - 40}; if(livre.some(([a,b,c,d])=>x>a&&x<c&&y>b&&y<d)) continue; const d=4+r()*12,bl=r()<.35?2.5:0; const f=document.createElement('div'); Object.assign(f.style,{position:'absolute',left:x+'px',top:y+'px',width:d+'px',height:d+'px',borderRadius:'50%',background:'#fff',opacity:.45+r()*.5,filter:bl?\`blur(\${bl}px)\`:'none',boxShadow:'0 0 10px rgba(255,255,255,.6)'}); (r()<.75?fx:fx2).appendChild(f);}
</script>`;

const pagina = (titulo, css, corpo) => `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>${titulo}</title><style>${CSS_BASE}${css}</style></head><body>${corpo}</body></html>`;

// ---------- STORY 1080x1920 ----------
const story = pagina('Tintas Laet — Aviso de Natal (story)', `
.slide { height:1920px; }
.logo { top:96px; } .logo img { height:180px; margin:-44px 0 -40px; }
.lbl { top:286px; }
.h1 { left:0; right:0; top:318px; text-align:center; font-size:158px; }
.h1 .l2 { color:#fff; }
.glow { left:50%; top:560px; width:760px; height:760px; transform:translateX(-50%); }
.masc { left:50%; top:566px; width:640px; transform:translateX(-50%); clip-path:inset(0 0 400px 0); }
.panel { left:64px; right:64px; top:1062px; padding:20px 28px 8px; }
.row { margin-top:10px; padding:10px 22px; }
.row .v { font-size:80px; }
.row.vo { margin-top:8px; padding:12px 22px 4px; }
.cta { top:1640px; } .sub { top:1734px; }
`, `<div class="slide">
 <div class="fx"></div>
 ${bola(66, 0, 150, 46, '#FF5252', '#9E1414')}${bola(176, 0, 70, 32, '#FFD54F', '#B88600')}${bola(838, 0, 90, 36, '#64A8FF', '#0D47A1')}${bola(914, 0, 180, 48, '#FFD54F', '#B88600')}
 <div class="logo"><img src="${LOGO}" alt="Tintas Laet"></div>
 <div class="lbl">AVISO DE NATAL</div>
 <div class="h1"><span class="ouro">ANTECIPE SUAS</span><br><span class="l2">COMPRAS!</span></div>
 <div class="glow"></div>
 <img class="masc" src="laetinho-natal.png" alt="Laetinho, mascote da Tintas Laet">
 <div class="panel">
  <div class="hd">HORÁRIO DE NATAL<small>Vale para as 6 lojas Tintas Laet</small></div>
  ${linhas('')}
 </div>
 <div class="cta">${WA}(11) 97714-0964</div>
 <div class="sub"><b>@Tintaslaet</b> · tintaslaet.com</div>
 <div class="fx2"></div><div class="vig"></div><div class="frame"></div><div class="grain"></div>
</div>${efeitos(1920, [[40, 1060, 1040, 1800]])}
<script>[[86,560,44,'#FFFFFF'],[960,470,36,'#FFE082'],[150,930,30,'#FFE082'],[935,900,48,'#FFFFFF'],[880,700,26,'#FFFFFF']].forEach(a=>spark(...a));</script>`);

// ---------- FEED 1080x1350 ----------
const feed = pagina('Tintas Laet — Aviso de Natal (feed)', `
.slide { height:1350px; }
.frame { inset:28px; }
.logo { top:70px; } .logo img { height:150px; margin:-36px 0 -34px; }
.lbl { top:236px; font-size:24px; }
.h1 { left:0; right:0; top:266px; text-align:center; font-size:106px; white-space:nowrap; }
.h1 .l2 { color:#fff; }
.glow { left:-40px; top:520px; width:640px; height:640px; }
.masc { left:-6px; top:476px; width:510px; -webkit-mask-image:linear-gradient(180deg,#000 70%,transparent 83%); mask-image:linear-gradient(180deg,#000 70%,transparent 83%); }
.panel { left:462px; right:58px; top:430px; padding:22px 22px 12px; }
.hd { font-size:21px; } .hd small { font-size:19px; }
.row { margin-top:12px; padding:12px 16px; gap:18px; }
.row .ic { width:64px; height:64px; } .row .ic svg { width:36px; height:36px; }
.row .k { font-size:20px; } .row .v { font-size:76px; } .row .s { font-size:21px; }
.row { margin-top:14px; padding:14px 16px; }
.row.vo { margin-top:8px; padding:14px 16px 4px; }
.cta { top:1140px; font-size:36px; padding:16px 42px; } .cta svg { width:40px; height:40px; }
.sub { top:1226px; font-size:25px; }
`, `<div class="slide">
 <div class="fx"></div>
 ${bola(60, 0, 90, 36, '#FF5252', '#9E1414')}${bola(150, 0, 40, 24, '#FFD54F', '#B88600')}${bola(880, 0, 50, 28, '#64A8FF', '#0D47A1')}${bola(950, 0, 110, 38, '#FFD54F', '#B88600')}
 <div class="logo"><img src="${LOGO}" alt="Tintas Laet"></div>
 <div class="lbl">AVISO DE NATAL</div>
 <div class="h1"><span class="ouro">ANTECIPE SUAS </span><span class="l2">COMPRAS!</span></div>
 <div class="glow"></div>
 <img class="masc" src="laetinho-natal.png" alt="Laetinho, mascote da Tintas Laet">
 <div class="panel">
  <div class="hd">HORÁRIO DE NATAL<small>Vale para as 6 lojas</small></div>
  ${linhas('')}
 </div>
 <div class="cta">${WA}(11) 97714-0964</div>
 <div class="sub"><b>@Tintaslaet</b> · tintaslaet.com</div>
 <div class="fx2"></div><div class="vig"></div><div class="frame"></div><div class="grain"></div>
</div>${efeitos(1350, [[450, 440, 1040, 1300], [200, 1130, 880, 1300]])}
<script>[[70,430,36,'#FFFFFF'],[400,520,28,'#FFE082'],[60,880,30,'#FFE082']].forEach(a=>spark(...a));</script>`);

(async () => {
  fs.writeFileSync(path.join(D, 'story.html'), story);
  fs.writeFileSync(path.join(D, 'feed.html'), feed);
  fs.mkdirSync(path.join(D, 'saida'), { recursive: true });
  const b = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
  for (const [nome, h] of [['story', 1920], ['feed', 1350]]) {
    const p = await b.newPage({ viewport: { width: 1080, height: h } });
    await p.goto('file://' + path.join(D, nome + '.html'), { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
    // checagem: nada saindo da peça
    const fora = await p.evaluate(() => [...document.querySelectorAll('.panel,.cta,.sub,.h1,.row')].filter(e => { const r = e.getBoundingClientRect(); return r.left < 40 || r.right > 1040; }).map(e => e.className));
    if (fora.length) console.log('ATENÇÃO fora da margem:', nome, fora);
    await p.locator('.slide').screenshot({ path: path.join(D, 'saida', `aviso-natal-fechado-${nome}.png`) });
    console.log('ok', nome);
  }
  await b.close();
})();
