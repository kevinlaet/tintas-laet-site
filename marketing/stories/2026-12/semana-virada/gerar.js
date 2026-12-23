// Stories da semana da virada (27/12/2026 a 03/01/2027) — 17 stories x 2 versões
// Instagram (botão WhatsApp 0964) e balconista (botão "Chame a Tintas Laet", sem número).
// Uso: PW_MOD=.../playwright PW_EXEC=.../chrome node gerar.js [id]
// Saída: saida/instagram/*.png, saida/balconista/*.png, preview.html, html/ (fontes de cada peça)
const fs = require('fs'), path = require('path');
const { chromium } = require(process.env.PW_MOD || 'playwright');
const D = __dirname;

// ---------- ícones ----------
const WA = '<svg viewBox="0 0 24 24" class="wa"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';
const I = (p, w = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICO = {
  sala: I('<path d="M4 12V9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M3 12h18v5H3z"/><path d="M5 17v2M19 17v2"/>'),
  quarto: I('<path d="M3 18V7"/><path d="M3 14h18v4"/><path d="M21 18v-6a2 2 0 0 0-2-2h-8v4"/><circle cx="7" cy="11" r="1.6"/>'),
  cozinha: I('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 10h14M9 6.5h.01M9 13v3"/>'),
  banheiro: I('<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M6 12V5a2 2 0 0 1 3.5-1.3"/><path d="M7 19l-1 2M17 19l1 2"/>'),
  fachada: I('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>'),
  check: I('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 3),
  cal: I('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/>'),
  gota: I('<path d="M12 2.8s6.5 7.2 6.5 11.7a6.5 6.5 0 0 1-13 0C5.5 10 12 2.8 12 2.8z"/>'),
};

// ---------- fundo: ondas de tinta (estética do catálogo final) ----------
function ondas(v = 'baixo') {
  if (v === 'baixo') return `<svg class="ondas" viewBox="0 0 1080 1920" preserveAspectRatio="none">
  <defs>
   <linearGradient id="oA" x1="0" x2="1"><stop offset="0" stop-color="#FFD54F"/><stop offset="1" stop-color="#F5A800"/></linearGradient>
   <linearGradient id="oB" x1="0" x2="1"><stop offset="0" stop-color="#EF5350"/><stop offset="1" stop-color="#C62828"/></linearGradient>
   <linearGradient id="oC" x1="0" x2="1"><stop offset="0" stop-color="#64B5F6"/><stop offset="1" stop-color="#1E88E5"/></linearGradient>
   <filter id="oS"><feDropShadow dx="0" dy="-8" stdDeviation="14" flood-color="#000" flood-opacity=".35"/></filter>
  </defs>
  <g transform="translate(0,262)"><path filter="url(#oS)" fill="url(#oC)" d="M-40 1500 C 220 1410 430 1560 700 1490 S 1010 1380 1140 1420 L1140 1960 L-40 1960Z"/>
  <path filter="url(#oS)" fill="url(#oB)" d="M-40 1580 C 240 1500 470 1650 740 1580 S 1020 1480 1140 1520 L1140 1960 L-40 1960Z"/>
  <path filter="url(#oS)" fill="url(#oA)" d="M-40 1660 C 260 1590 500 1730 770 1665 S 1030 1580 1140 1610 L1140 1960 L-40 1960Z"/>
  <path fill="#062B63" opacity=".97" d="M-40 1735 C 270 1675 520 1800 790 1745 S 1040 1670 1140 1695 L1140 1960 L-40 1960Z"/></g>
 </svg>`;
  return '';
}

const CSS = `
@import url('../fonts/fonts.css');
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
body{background:#000}
.s{width:1080px;height:1920px;position:relative;overflow:hidden;color:#fff;font-family:'Poppins',sans-serif;
  background:radial-gradient(ellipse 900px 760px at 70% 30%,rgba(66,140,255,.55),rgba(13,71,161,0) 70%),linear-gradient(170deg,#1453B8 0%,#0D47A1 30%,#083A8A 60%,#062B63 100%)}
.s.creme{color:#062B63;background:radial-gradient(ellipse 900px 800px at 50% 30%,#FFFFFF 0%,#FBF7EE 55%,#F1EADB 100%)}
.s.noite{background:radial-gradient(ellipse 900px 800px at 50% 38%,rgba(60,110,220,.55),rgba(0,0,0,0) 70%),linear-gradient(180deg,#0A2F75 0%,#061F52 50%,#020E2A 100%)}
.s.agua{background:radial-gradient(ellipse 900px 800px at 50% 40%,rgba(64,196,255,.35),rgba(0,0,0,0) 70%),linear-gradient(180deg,#0B3C7A 0%,#07306A 45%,#041B42 100%)}
.grid{position:absolute;inset:0;z-index:1;pointer-events:none;opacity:.07;
  background-image:linear-gradient(rgba(255,255,255,.9) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.9) 1px,transparent 1px);background-size:90px 90px;
  -webkit-mask-image:radial-gradient(ellipse 700px 900px at 50% 40%,#000 0%,transparent 75%);mask-image:radial-gradient(ellipse 700px 900px at 50% 40%,#000 0%,transparent 75%)}
.creme .grid{opacity:.06;background-image:linear-gradient(rgba(6,43,99,.9) 1px,transparent 1px),linear-gradient(90deg,rgba(6,43,99,.9) 1px,transparent 1px)}
.grain{position:absolute;inset:0;z-index:60;pointer-events:none;opacity:.07;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .9 0'/></filter><rect width='220' height='220' filter='url(%23n)'/></svg>")}
.topo{position:absolute;top:0;left:0;right:0;height:12px;z-index:50;background:linear-gradient(90deg,#FFC107,#FFD54F,#FFC107)}
.ondas{position:absolute;inset:0;width:100%;height:100%;z-index:2}
.logo{position:absolute;top:118px;left:50%;transform:translateX(-50%);z-index:30;height:112px}
.creme .logo{filter:none}
.tag{position:absolute;top:262px;left:0;right:0;z-index:30;display:flex;justify-content:center}
.tag span{display:inline-flex;align-items:center;gap:14px;font:800 26px/1 'Montserrat',sans-serif;letter-spacing:.26em;padding:15px 26px 15px 32px;border-radius:60px;
  color:#062B63;background:#FFC107;box-shadow:0 10px 24px rgba(0,0,0,.25)}
.tag span i{width:10px;height:10px;border-radius:50%;background:#062B63;display:block}
.h{position:absolute;left:70px;right:70px;z-index:30;text-align:center;font:400 128px/.92 'Bebas Neue',sans-serif;letter-spacing:.01em;padding-top:18px;
  text-shadow:0 6px 24px rgba(0,0,0,.35)}
.h em{font-style:normal;color:#FFC107}
.creme .h{text-shadow:none;color:#062B63} .creme .h em{color:#1565C0}
.p{position:absolute;left:90px;right:90px;z-index:30;text-align:center;font:600 40px/1.32 'Poppins',sans-serif;color:rgba(255,255,255,.94)}
.p b{color:#FFD54F;font-weight:700}
.creme .p{color:#1D3557} .creme .p b{color:#1565C0}
.glass{background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.06));border:1.5px solid rgba(255,255,255,.28);
  box-shadow:0 24px 60px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.35);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-radius:32px}
.masc{position:absolute;z-index:20;filter:drop-shadow(0 26px 30px rgba(0,0,0,.45))}
.glow{position:absolute;z-index:3;border-radius:50%;background:radial-gradient(circle,rgba(255,214,90,.34) 0%,rgba(255,193,7,.1) 40%,rgba(255,193,7,0) 70%)}
.nota{position:absolute;left:110px;right:110px;z-index:31;display:flex;align-items:center;justify-content:center;gap:14px;text-align:center;
  font:600 28px/1.25 'Poppins',sans-serif;color:#fff;padding:16px 26px;border-radius:22px;background:rgba(2,14,42,.55);border:1.5px solid rgba(255,213,79,.5)}
.nota svg{flex:none;width:34px;height:34px;color:#FFD54F}
.creme .nota{background:#062B63;color:#fff}
/* rodapé CTA */
.cta{position:absolute;left:50%;top:1606px;transform:translateX(-50%);z-index:40;display:flex;align-items:center;gap:16px;white-space:nowrap;
  background:linear-gradient(180deg,#FFD54F,#FFC107);color:#062B63;font:800 42px/1 'Montserrat',sans-serif;padding:20px 50px;border-radius:70px;
  box-shadow:0 14px 30px rgba(0,0,0,.45),0 0 0 7px rgba(255,193,7,.18),inset 0 2px 0 rgba(255,255,255,.55)}
.cta .wa{width:46px;height:46px;fill:#062B63}
.sub{position:absolute;left:0;right:0;top:1702px;z-index:40;text-align:center;font:600 26px/1 'Poppins',sans-serif;color:rgba(255,255,255,.92)}
.sub b{color:#FFD54F}
.creme .sub{color:#062B63}.creme .sub b{color:#1565C0}
`;

function base({ cls = '', fundo = ondas('baixo'), corpo, cta, logo = 'branco', grid = true }) {
  const botao = cta === 'ig'
    ? `<div class="cta">${WA}(11) 97714-0964</div>`
    : `<div class="cta">${WA}Chame a Tintas Laet</div>`;
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><style>${CSS}</style></head><body>
<div class="s ${cls}">
 ${grid ? '<div class="grid"></div>' : ''}${fundo}
 <div class="topo"></div>
 <img class="logo" src="../assets/logo-${logo}.png" alt="Tintas Laet">
 ${corpo}
 ${botao}
 <div class="sub"><b>@Tintaslaet</b> · tintaslaet.com</div>
 <div class="grain"></div>
</div></body></html>`;
}

const tag = (t) => `<div class="tag"><span><i></i>${t}</span></div>`;
const chip = (nome, hex, legenda, x, y, w, h, rot = 0, extra = '') => `<div class="chip" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);${extra}">
 <div class="cor" style="background:${hex}"></div><div class="nm"><b>${nome}</b>${legenda ? `<span>${legenda}</span>` : ''}</div></div>`;
const CHIP_CSS = `<style>
.chip{position:absolute;z-index:22;background:#fff;border-radius:22px;padding:16px 16px 0;box-shadow:0 26px 50px rgba(0,0,0,.35),0 2px 0 rgba(255,255,255,.6) inset;display:flex;flex-direction:column}
.chip .cor{flex:1;border-radius:12px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}
.chip .nm{padding:16px 6px 18px;color:#062B63}
.chip .nm b{display:block;font:800 30px/1.1 'Montserrat',sans-serif}
.chip .nm span{display:block;font:600 23px/1.2 'Poppins',sans-serif;color:#51627E;margin-top:6px}
</style>`;

// ---------- os 17 stories ----------
const W = (ig, sim, nao) => ig ? sim : nao; // texto que muda entre versões
const S = [];

// 1 — DOM 27/12 06:02
S.push({ id: '01-dom-27-12-0602-comodo-2027', dia: 'Dom 27/12', hora: '06:02', titulo: 'Qual cômodo ganha cor nova em 2027?', html: (ig) => base({ cta: ig ? 'ig' : 'bal', corpo: `
 ${tag('DOMINGO DE DESCANSO')}
 <div class="h" style="top:330px;font-size:116px">QUAL CÔMODO VAI<br>GANHAR <em>COR NOVA</em><br>EM 2027?</div>
 <div class="glow" style="left:380px;top:690px;width:760px;height:760px"></div>
 <img class="masc" src="../assets/masc-natal.png" style="left:520px;top:720px;height:800px">
 <style>.cm{position:absolute;left:80px;z-index:25;width:450px;display:flex;align-items:center;gap:22px;padding:18px 26px;font:700 38px/1 'Poppins',sans-serif}
 .cm .ic{flex:none;width:66px;height:66px;border-radius:18px;background:#FFC107;color:#062B63;display:flex;align-items:center;justify-content:center}.cm .ic svg{width:40px;height:40px}</style>
 ${['sala', 'quarto', 'cozinha', 'banheiro', 'fachada'].map((k, i) => `<div class="cm glass" style="top:${716 + i * 116}px;border-radius:26px"><div class="ic">${ICO[k]}</div>${k[0].toUpperCase() + k.slice(1)}</div>`).join('')}
 <div class="p" style="top:1306px;left:80px;right:540px;text-align:left;font-size:32px">Responde esse story com o cômodo. O Laetinho quer saber!</div>
 <div class="nota" style="top:1460px;left:80px;right:80px">${ICO.cal}Hoje as lojas estão fechadas. Voltamos segunda, 28/12.</div>
`}) });

// 2 — SEG 28/12 06:01
S.push({ id: '02-seg-28-12-0601-mito-seladora', dia: 'Seg 28/12', hora: '06:01', titulo: 'Mito ou verdade: seladora', html: (ig) => base({ cta: ig ? 'ig' : 'bal', corpo: `
 ${tag('MITO OU VERDADE?')}
 <div class="h" style="top:330px;font-size:112px">PAREDE NOVA PRECISA<br>DE <em>SELADORA</em><br>ANTES DA TINTA?</div>
 <div class="glow" style="left:120px;top:760px;width:840px;height:840px"></div>
 <img src="../assets/seladora.png" style="position:absolute;z-index:20;left:150px;top:690px;width:480px;filter:drop-shadow(0 30px 34px rgba(0,0,0,.5))">
 <div style="position:absolute;z-index:26;left:600px;top:840px;transform:rotate(-8deg);font:400 84px/1 'Bebas Neue',sans-serif;letter-spacing:.04em;color:#fff;background:linear-gradient(180deg,#43A047,#2E7D32);padding:20px 34px 10px;border-radius:20px;border:5px solid #fff;box-shadow:0 20px 40px rgba(0,0,0,.4)">VERDADE ✓</div>
 <div class="glass" style="position:absolute;z-index:27;left:80px;right:80px;top:1190px;padding:30px 40px;text-align:center;font:600 36px/1.32 'Poppins',sans-serif">
  Reboco novo <b style="color:#FFD54F">chupa tinta igual esponja</b>. A seladora fecha os poros e é <b style="color:#FFD54F">mais barata que a tinta</b>. No fim, você gasta menos.</div>
 <div class="p" style="top:1470px;font-size:32px">Manda pra quem tá construindo 👷</div>
`}) });

// 3 — SEG 28/12 06:02
S.push({ id: '03-seg-28-12-0602-dois-brancos', dia: 'Seg 28/12', hora: '06:02', titulo: 'Quem nunca: dois brancos', html: (ig) => base({ cls: 'creme', logo: 'azul', cta: ig ? 'ig' : 'bal', corpo: `${CHIP_CSS}
 ${tag('QUEM NUNCA?')}
 <div class="h" style="top:330px;font-size:112px">QUEM NUNCA FICOU<br>MEIA HORA ESCOLHENDO<br>ENTRE <em>DOIS BRANCOS?</em></div>
 ${chip('Algodão Egípcio', '#F4ECD7', 'time quentinho', 96, 700, 400, 520, -5)}
 ${chip('Pergaminho', '#E7E8DB', 'time fresquinho', 584, 690, 400, 520, 5)}
 <div style="position:absolute;z-index:24;left:480px;top:890px;width:120px;height:120px;border-radius:50%;background:#062B63;color:#FFC107;display:flex;align-items:center;justify-content:center;font:400 62px/1 'Bebas Neue',sans-serif;padding-top:8px;box-shadow:0 14px 30px rgba(0,0,0,.3)">VS</div>
 <img class="masc" src="../assets/masc-natal.png" style="left:740px;top:1236px;height:360px;filter:drop-shadow(0 18px 22px rgba(0,0,0,.3))">
 <div class="p" style="top:1300px;left:90px;right:370px;text-align:left;font-size:36px">E você, é <b>time quentinho</b> ou <b>time fresquinho</b>? Responde aqui.</div>
`, fundo: ondas('baixo') }) });

// 4 — TER 29/12 06:00
S.push({ id: '04-ter-29-12-0600-quanta-tinta', dia: 'Ter 29/12', hora: '06:00', titulo: 'Dica: quanta tinta eu preciso?', html: (ig) => base({ cta: ig ? 'ig' : 'bal', corpo: `
 ${tag('DICA DE 1 MINUTO')}
 <div class="h" style="top:330px">QUANTA TINTA<br><em>EU PRECISO?</em></div>
 <svg style="position:absolute;z-index:22;left:90px;top:610px" width="900" height="420" viewBox="0 0 900 420">
  <defs><linearGradient id="pw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#DAE8CE"/><stop offset="1" stop-color="#C9DABC"/></linearGradient></defs>
  <rect x="150" y="40" width="600" height="300" rx="10" fill="url(#pw)" stroke="#fff" stroke-width="3"/>
  <rect x="520" y="140" width="110" height="200" rx="4" fill="#062B63" opacity=".28"/>
  <g stroke="#FFC107" stroke-width="4" fill="#FFC107"><line x1="150" y1="380" x2="750" y2="380"/><path d="M150 380l18-10v20zM750 380l-18-10v20z"/>
   <line x1="790" y1="40" x2="790" y2="340"/><path d="M790 40l-10 18h20zM790 340l-10-18h20z"/></g>
  <text x="450" y="412" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="30" fill="#fff">3,00 m</text>
  <text x="840" y="200" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="30" fill="#fff" transform="rotate(90 840 200)">2,60 m</text>
  <text x="330" y="205" text-anchor="middle" font-family="Bebas Neue" font-size="78" fill="#062B63">7,8 M²</text>
  <text x="575" y="250" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="20" fill="#fff">porta</text>
 </svg>
 <style>.st{position:absolute;left:80px;right:80px;z-index:25;display:flex;align-items:center;gap:26px;padding:22px 30px;font:600 33px/1.25 'Poppins',sans-serif}
 .st .n{flex:none;width:70px;height:70px;border-radius:50%;background:#FFC107;color:#062B63;display:flex;align-items:center;justify-content:center;font:400 50px/1 'Bebas Neue',sans-serif;padding-top:6px}</style>
 <div class="st glass" style="top:1066px"><div class="n">1</div>Mede a largura e a altura de cada parede.</div>
 <div class="st glass" style="top:1210px"><div class="n">2</div>Multiplica, soma tudo e desconta portas e janelas.</div>
 <div class="st glass" style="top:1354px"><div class="n">3</div>${W(ig, 'Manda a conta no WhatsApp que a gente fecha a quantidade com você.', 'Manda a conta pra gente que a gente fecha a quantidade com você.')}</div>
`}) });

// 5 — TER 29/12 06:01
S.push({ id: '05-ter-29-12-0601-amarelo-dourado', dia: 'Ter 29/12', hora: '06:01', titulo: 'Cor da virada: Amarelo Dourado', html: (ig) => base({ cta: ig ? 'ig' : 'bal', fundo: `
 <div style="position:absolute;left:0;top:0;width:1080px;height:1330px;z-index:2;background:url(../assets/sala-amarelo-dourado.webp) 72% 50%/auto 1330px no-repeat"></div>
 <div style="position:absolute;left:0;top:0;width:1080px;height:460px;z-index:3;background:linear-gradient(180deg,rgba(6,43,99,.78),rgba(6,43,99,0))"></div>
 <div style="position:absolute;left:0;top:990px;width:1080px;height:930px;z-index:3;background:linear-gradient(180deg,rgba(6,43,99,0) 0%,#062B63 30%,#062B63 100%)"></div>`, corpo: `
 ${tag('COR DA VIRADA')}
 <div style="position:absolute;z-index:25;left:80px;top:930px;display:flex;align-items:center;gap:20px;background:#fff;color:#062B63;border-radius:20px;padding:14px 26px 14px 14px;box-shadow:0 18px 36px rgba(0,0,0,.35)">
  <div style="width:74px;height:74px;border-radius:12px;background:#FFCE64;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)"></div>
  <div><div style="font:800 34px/1 'Montserrat',sans-serif">Amarelo Dourado</div><div style="font:600 22px/1 'Poppins',sans-serif;color:#51627E;margin-top:8px">cor da parede desta sala</div></div></div>
 <div class="h" style="top:1080px;font-size:118px">NA VIRADA, AMARELO<br>É SORTE. <em>E NA PAREDE?</em></div>
 <div class="p" style="top:1340px">Deixa a sala clarinha e alegre o ano todo. Você teria coragem? <b>Responde com 💛</b></div>
`}) });

// 6 — TER 29/12 06:02
const paletaTel = [['Pitada de Alecrim', '#DAE8CE'], ['Rosé Suave', '#EFD1CD'], ['Amarelo Dourado', '#FFCE64'], ['Terra Nossa', '#9F7A5C'], ['Pêssego', '#F6CFA9']];
S.push({ id: '06-ter-29-12-0602-post-cor-2027', dia: 'Ter 29/12', hora: '06:02', titulo: 'Tem post novo: que cor você leva pra 2027?', html: (ig) => base({ cta: ig ? 'ig' : 'bal', corpo: `
 ${tag('TEM POST NOVO')}
 <div class="h" style="top:330px">QUE COR VOCÊ<br>LEVA PRA <em>2027?</em></div>
 <div class="glow" style="left:60px;top:640px;width:760px;height:760px"></div>
 <div style="position:absolute;z-index:22;left:110px;top:620px;width:430px;height:820px;border-radius:64px;background:#0B1730;padding:18px;box-shadow:0 40px 80px rgba(0,0,0,.55),inset 0 0 0 3px rgba(255,255,255,.18);transform:rotate(-6deg)">
  <div style="width:100%;height:100%;border-radius:48px;overflow:hidden;background:linear-gradient(180deg,#F7F3EA,#EFE8DA);position:relative">
   <div style="height:84px;display:flex;align-items:center;gap:14px;padding:0 24px;background:#fff;border-bottom:1px solid #e4e0d6">
    <div style="width:46px;height:46px;border-radius:50%;background:#1565C0 url(../assets/logo-branco.png) center/86% auto no-repeat"></div>
    <div style="font:700 22px/1 'Poppins',sans-serif;color:#0B1730">tintaslaet</div></div>
   ${paletaTel.map(([n, h], i) => `<div style="position:absolute;left:${34 + i * 8}px;top:${120 + i * 112}px;width:300px;height:96px;border-radius:16px;background:#fff;display:flex;align-items:center;gap:16px;padding:10px;box-shadow:0 8px 18px rgba(0,0,0,.12);transform:rotate(${(i - 2) * 2}deg)"><div style="width:76px;height:76px;border-radius:10px;background:${h}"></div><div style="font:700 21px/1.15 'Montserrat',sans-serif;color:#0B1730">${n}</div></div>`).join('')}
   <div style="position:absolute;left:24px;right:24px;bottom:24px;display:flex;gap:22px;color:#0B1730">${I('<path d="M12 21s-7-4.5-9.3-9A5.2 5.2 0 0 1 12 6.6 5.2 5.2 0 0 1 21.3 12C19 16.5 12 21 12 21z"/>', 2.2).replace('<svg', '<svg width="44" height="44"')}${I('<path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"/>', 2.2).replace('<svg', '<svg width="44" height="44"')}</div>
  </div></div>
 <img class="masc" src="../assets/masc-natal.png" style="left:570px;top:760px;height:700px">
 <div class="p" style="top:1484px;font-size:34px">Corre no feed e <b>comenta a sua</b>. Vale parede, porta, portão...</div>
`}) });

// 7 — QUA 30/12 06:00
S.push({ id: '07-qua-30-12-0600-ultimo-dia-aberto', dia: 'Qua 30/12', hora: '06:00', titulo: 'Hoje é o último dia aberto de 2026', html: (ig) => base({ cta: ig ? 'ig' : 'bal', corpo: `
 ${tag('ANOTA AÍ')}
 <div class="h" style="top:330px">HOJE É O <em>ÚLTIMO DIA</em><br>ABERTO DE 2026</div>
 <style>.cd{position:absolute;z-index:25;top:620px;height:300px;border-radius:30px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:0 26px 50px rgba(0,0,0,.4)}
 .cd small{font:800 24px/1 'Montserrat',sans-serif;letter-spacing:.2em}.cd b{font:400 104px/.9 'Bebas Neue',sans-serif;padding-top:12px;display:block}.cd span{font:800 24px/1.15 'Montserrat',sans-serif;letter-spacing:.12em;margin-top:10px}</style>
 <div class="cd" style="left:80px;width:260px;background:linear-gradient(180deg,#FFD54F,#FFC107);color:#062B63;transform:scale(1.04)"><small>QUARTA</small><b>30/12</b><span>ABERTO<br>HOJE</span></div>
 <div class="cd" style="left:360px;width:360px;background:linear-gradient(135deg,#E53935,#B71C1C);border:2px solid rgba(255,255,255,.4)"><small>QUI A DOM</small><b>31 A 03</b><span>FECHADO</span></div>
 <div class="cd glass" style="left:740px;width:260px"><small>SEGUNDA</small><b>04/01</b><span>VOLTAMOS</span></div>
 <div class="glow" style="left:180px;top:930px;width:720px;height:720px"></div>
 <img class="masc" src="../assets/masc-natal.png" style="left:330px;top:960px;height:510px">
 <div class="p" style="top:1490px;font-size:34px">Vai precisar de alguma coisa pra obra? <b>Hoje ainda dá tempo.</b></div>
`}) });

// 8 — QUA 30/12 06:01
S.push({ id: '08-qua-30-12-0601-post-umidade', dia: 'Qua 30/12', hora: '06:01', titulo: 'Tem post novo: umidade', html: (ig) => base({ cls: 'agua', cta: ig ? 'ig' : 'bal', corpo: `
 ${tag('TEM POST NOVO')}
 <div class="h" style="top:330px">MANCHA DE UMIDADE<br>NA PAREDE <em>TEM JEITO</em></div>
 <svg style="position:absolute;z-index:22;left:265px;top:610px" width="550" height="642" viewBox="0 0 600 700" preserveAspectRatio="xMidYMid meet" viewBox="0 0 600 700">
  <defs><radialGradient id="g1" cx=".38" cy=".35" r=".8"><stop offset="0" stop-color="#E1F5FE" stop-opacity=".95"/><stop offset=".45" stop-color="#4FC3F7" stop-opacity=".55"/><stop offset="1" stop-color="#0277BD" stop-opacity=".35"/></radialGradient>
  <filter id="sh"><feDropShadow dx="0" dy="26" stdDeviation="26" flood-color="#000" flood-opacity=".45"/></filter></defs>
  <circle cx="300" cy="400" r="270" fill="none" stroke="#81D4FA" stroke-opacity=".25" stroke-width="2"/><circle cx="300" cy="400" r="215" fill="none" stroke="#81D4FA" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 12"/>
  <path filter="url(#sh)" d="M300 40 C 300 40 470 250 470 420 A 170 170 0 0 1 130 420 C 130 250 300 40 300 40Z" fill="url(#g1)" stroke="rgba(255,255,255,.7)" stroke-width="3"/>
  <path d="M215 330 C 235 270 265 225 280 205" stroke="#fff" stroke-opacity=".8" stroke-width="12" stroke-linecap="round" fill="none"/>
  <circle cx="300" cy="440" r="92" fill="#FFC107"/><path d="M258 442l30 30 58-62" stroke="#062B63" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
 </svg>
 <div class="glass" style="position:absolute;z-index:27;left:80px;right:80px;top:1300px;padding:30px 40px;text-align:center;font:600 36px/1.32 'Poppins',sans-serif">
  No post de hoje a gente explica <b style="color:#FFD54F">o que fazer, sem enrolação</b>. Corre no feed!</div>
 <div class="p" style="top:1500px;font-size:32px">Manda pra quem tá sofrendo com isso 💧</div>
`}) });

// 9 — QUA 30/12 06:02
S.push({ id: '09-qua-30-12-0602-tinta-emborrachada', dia: 'Qua 30/12', hora: '06:02', titulo: 'Tinta emborrachada na laje', html: (ig) => base({ cls: 'agua', cta: ig ? 'ig' : 'bal', corpo: `
 <style>.chuva{position:absolute;inset:0;z-index:3;opacity:.55;background-image:repeating-linear-gradient(105deg,rgba(255,255,255,0) 0 26px,rgba(186,230,255,.35) 26px 28px,rgba(255,255,255,0) 28px 70px);-webkit-mask-image:linear-gradient(180deg,#000 0%,rgba(0,0,0,.6) 50%,transparent 85%);mask-image:linear-gradient(180deg,#000 0%,rgba(0,0,0,.6) 50%,transparent 85%)}</style>
 <div class="chuva"></div>
 ${tag('CHUVA DE VERÃO')}
 <div class="h" style="top:330px">LAJE PROTEGIDA,<br><em>SALA SEQUINHA</em></div>
 <div class="glow" style="left:170px;top:600px;width:740px;height:740px;background:radial-gradient(circle,rgba(255,167,38,.45) 0%,rgba(255,145,0,.12) 40%,rgba(255,145,0,0) 70%)"></div>
 <div style="position:absolute;z-index:19;left:270px;top:1196px;width:540px;height:60px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.55),rgba(0,0,0,0) 70%)"></div>
 <img src="../assets/emborrachada.png" style="position:absolute;z-index:20;left:315px;top:610px;width:450px;filter:drop-shadow(0 26px 30px rgba(0,0,0,.45))">
 <div class="glass" style="position:absolute;z-index:27;left:80px;right:80px;top:1262px;padding:28px 40px;text-align:center;font:600 36px/1.32 'Poppins',sans-serif">
  <b style="color:#FFD54F">Tinta emborrachada</b> resolve até 100% da infiltração em laje, telhado e muro.</div>
 <div class="nota" style="top:1470px">${ICO.cal}Hoje é o último dia com loja aberta antes da virada.</div>
`}) });

// 10 — QUI 31/12 06:00
const confete = (n, seed, area) => { let s = seed; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; let o = ''; const cs = ['#FFD54F', '#FFC107', '#FFFFFF', '#64B5F6', '#EF5350'];
  for (let i = 0; i < n; i++) { const x = r() * 1080, y = area[0] + r() * (area[1] - area[0]), w = 8 + r() * 14, h = 4 + r() * 8; o += `<i style="position:absolute;z-index:4;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${cs[i % 5]};border-radius:2px;transform:rotate(${r() * 180}deg);opacity:${.55 + r() * .45}"></i>`; } return o; };
S.push({ id: '10-qui-31-12-0600-folga-feliz-virada', dia: 'Qui 31/12', hora: '06:00', titulo: 'Hoje a gente tá de folga. Feliz virada!', html: (ig) => base({ cls: 'noite', cta: ig ? 'ig' : 'bal', corpo: `
 ${confete(70, 7, [200, 1500])}
 ${tag('31 DE DEZEMBRO')}
 <div class="h" style="top:330px;font-size:116px">HOJE A GENTE<br>TÁ DE FOLGA.<br><em>FELIZ VIRADA!</em></div>
 <div class="glow" style="left:160px;top:640px;width:760px;height:760px"></div>
 <img class="masc" src="../assets/masc-comemorando.png" style="left:330px;top:720px;height:560px">
 <div class="p" style="top:1296px">Responde com <b>um desejo pra sua casa em 2027</b>. A gente vai torcer junto!</div>
 <div class="nota" style="top:1470px">${ICO.cal}Lojas fechadas de 31/12 a 03/01. Voltamos segunda, 04/01.</div>
`}) });

// 11 — QUI 31/12 06:01
S.push({ id: '11-qui-31-12-0601-sete-ondinhas', dia: 'Qui 31/12', hora: '06:01', titulo: 'Simpatia: 7 ondinhas x 2 demãos', html: (ig) => base({ cls: 'noite', cta: ig ? 'ig' : 'bal', corpo: `
 ${tag('SIMPATIA DE ANO NOVO')}
 <div class="h" style="top:330px;font-size:112px">TEM GENTE QUE PULA<br><em>7 ONDINHAS</em>...</div>
 <svg style="position:absolute;z-index:6;left:0;top:600px" width="1080" height="360" viewBox="0 0 1080 360">
  <defs><linearGradient id="w1" x1="0" x2="1"><stop offset="0" stop-color="#4FC3F7"/><stop offset="1" stop-color="#1E88E5"/></linearGradient></defs>
  ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${-40 + i * 160} 300 q 80 -${110 + (i % 2) * 30} 160 0" fill="none" stroke="url(#w1)" stroke-width="${22 - i}" stroke-linecap="round" opacity="${1 - i * .08}"/>`).join('')}
  ${[0, 1, 2, 3, 4, 5, 6].map(i => `<text x="${40 + i * 160}" y="${215 - (i % 2) * 15}" text-anchor="middle" font-family="Bebas Neue" font-size="64" fill="#fff" opacity=".9">${i + 1}</text>`).join('')}
 </svg>
 <div class="h" style="top:960px;font-size:112px">...E PINTOR CAPRICHOSO<br>PASSA <em>2 DEMÃOS</em></div>
 <img class="masc" src="../assets/masc-gargalhada.png" style="left:680px;top:1170px;height:410px">
 <div class="p" style="top:1260px;left:90px;right:420px;text-align:left;font-size:36px">E você, qual é <b>a sua simpatia</b> de Ano Novo? Conta aqui!</div>
`}) });

// 12 — SEX 01/01 08:01
S.push({ id: '12-sex-01-01-0801-feliz-2027', dia: 'Sex 01/01', hora: '08:01', titulo: 'Feliz 2027!', html: (ig) => base({ cls: 'noite', cta: ig ? 'ig' : 'bal', corpo: `
 ${confete(80, 3, [200, 1450])}
 ${tag('FELIZ ANO NOVO')}
 <div class="h" style="top:300px;font-size:300px;line-height:.86;background:linear-gradient(180deg,#FFFBEA 0%,#FFE9A6 32%,#FFD24D 62%,#F2B200 100%);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 6px 0 #062B63) drop-shadow(0 20px 30px rgba(0,0,0,.5))">2027</div>
 <div class="glow" style="left:160px;top:700px;width:760px;height:760px"></div>
 <img class="masc" src="../assets/masc-acenando.png" style="left:340px;top:640px;height:560px">
 <div class="glass" style="position:absolute;z-index:27;left:80px;right:80px;top:1230px;padding:32px 44px;text-align:center;font:600 38px/1.32 'Poppins',sans-serif">
  Que esse ano venha com <b style="color:#FFD54F">casa cheia, mesa farta</b> e parede do jeitinho que você sonhou.
  <div style="margin-top:18px;font:800 24px/1 'Montserrat',sans-serif;letter-spacing:.22em;color:#FFD54F">FAMÍLIA TINTAS LAET</div></div>
`}) });

// 13 — SEX 01/01 08:02
const pal = [['Pitada de Alecrim', '#DAE8CE', 'calma pro quarto'], ['Rosé Suave', '#EFD1CD', 'aconchego na sala'], ['Pêssego', '#F6CFA9', 'alegria na cozinha'], ['Terra Nossa', '#9F7A5C', 'charme na fachada']];
S.push({ id: '13-sex-01-01-0802-paleta-2027', dia: 'Sex 01/01', hora: '08:02', titulo: 'Paleta 2027 do Laetinho', html: (ig) => base({ cta: ig ? 'ig' : 'bal', corpo: `${CHIP_CSS}
 ${tag('PALETA DO LAETINHO')}
 <div class="h" style="top:330px">4 CORES PRA<br><em>COMEÇAR 2027</em></div>
 ${pal.map(([n, h, l], i) => chip(n, h, l, 80 + (i % 2) * 470, 600 + Math.floor(i / 2) * 400, 450, 370, (i % 2 ? 2 : -2))).join('')}
 <div class="p" style="top:1400px;font-size:32px">${W(ig, '<b>Tira print</b> e manda no WhatsApp quando for pintar.', '<b>Tira print</b> e mostra pra gente quando for pintar.')}</div>
 <div class="nota" style="top:1478px">${ICO.cal}Lojas fechadas até domingo. Voltamos segunda, 04/01.</div>
`}) });

// 14 — SÁB 02/01 06:01
S.push({ id: '14-sab-02-01-0601-rosa-irlandesa', dia: 'Sáb 02/01', hora: '06:01', titulo: 'Essa cor se chama Rosa Irlandesa', html: (ig) => base({ cta: ig ? 'ig' : 'bal', fundo: `
 <div style="position:absolute;left:0;top:0;width:1080px;height:1300px;z-index:2;background:url(../assets/sala-rosa-irlandesa.webp) 84% 78%/auto 1820px no-repeat"></div>
 <div style="position:absolute;left:0;top:0;width:1080px;height:460px;z-index:3;background:linear-gradient(180deg,rgba(6,43,99,.78),rgba(6,43,99,0))"></div>
 <div style="position:absolute;left:0;top:960px;width:1080px;height:960px;z-index:3;background:linear-gradient(180deg,rgba(6,43,99,0) 0%,#062B63 32%,#062B63 100%)"></div>`, corpo: `
 ${tag('COR DE SALA')}
 <div style="position:absolute;z-index:25;left:80px;top:540px;display:flex;align-items:center;gap:20px;background:#fff;color:#062B63;border-radius:20px;padding:14px 26px 14px 14px;box-shadow:0 18px 36px rgba(0,0,0,.35)">
  <div style="width:74px;height:74px;border-radius:12px;background:#DBABAB;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)"></div>
  <div><div style="font:800 34px/1 'Montserrat',sans-serif">Rosa Irlandesa</div><div style="font:600 22px/1 'Poppins',sans-serif;color:#51627E;margin-top:8px">cor oficial do catálogo Laet</div></div></div>
 <div class="h" style="top:1060px;font-size:118px">ESSA COR SE CHAMA<br><em>ROSA IRLANDESA</em></div>
 <div class="p" style="top:1320px">Um rosa queimadinho que deixa a sala aconchegante sem ficar infantil. Você usaria? <b>Responde com 🌸 ou 🙅</b></div>
`}) });

// 15 — SÁB 02/01 06:02
S.push({ id: '15-sab-02-01-0602-18l-17l', dia: 'Sáb 02/01', hora: '06:02', titulo: 'Curiosidade: por que cor forte vem com menos litro', html: (ig) => base({ cls: 'creme', logo: 'azul', cta: ig ? 'ig' : 'bal', corpo: `
 ${tag('CURIOSIDADE')}
 <div class="h" style="top:330px;font-size:112px">POR QUE A COR FORTE<br>VEM COM <em>MENOS LITRO?</em></div>
 <style>.tb{position:absolute;z-index:22;top:640px;width:300px;height:520px;border-radius:40px 40px 54px 54px;background:linear-gradient(90deg,rgba(255,255,255,.75),rgba(255,255,255,.35) 50%,rgba(255,255,255,.7));border:3px solid rgba(6,43,99,.18);box-shadow:0 30px 60px rgba(6,43,99,.22);overflow:hidden}
 .tb .lq{position:absolute;left:0;right:0;bottom:0;border-radius:0 0 50px 50px}
 .tb .lq::before{content:'';position:absolute;left:0;right:0;top:-14px;height:28px;border-radius:50%;background:inherit;filter:brightness(1.08)}
 .tb .sh{position:absolute;left:34px;top:30px;bottom:30px;width:26px;border-radius:20px;background:linear-gradient(180deg,rgba(255,255,255,.9),rgba(255,255,255,.1))}
 .lb{position:absolute;z-index:24;top:1176px;width:380px;text-align:center;color:#062B63}
 .lb b{display:block;font:400 110px/.9 'Bebas Neue',sans-serif;padding-top:10px}.lb span{display:block;font:700 28px/1.2 'Poppins',sans-serif;color:#1D3557}</style>
 <div class="tb" style="left:160px"><div class="lq" style="height:86%;background:linear-gradient(180deg,#F4ECCA,#E7DDB4)"></div><div class="sh"></div></div>
 <div class="tb" style="left:620px"><div class="lq" style="height:80%;background:linear-gradient(180deg,#DD5047,#B83A33)"></div><div class="sh"></div></div>
 ${[[700, 664], [758, 698], [816, 672]].map(([x, y]) => `<div style="position:absolute;z-index:23;left:${x}px;top:${y}px;width:30px;height:30px;border-radius:0 50% 50% 50%;transform:rotate(45deg);background:linear-gradient(135deg,#EF5350,#B71C1C);box-shadow:0 4px 8px rgba(0,0,0,.18)"></div>`).join('')}
 <div class="lb" style="left:120px"><b>18L</b><span>cores brancas e claras</span></div>
 <div class="lb" style="left:580px"><b>17L</b><span>cores médias e fortes</span></div>
 <div class="p" style="top:1368px;font-size:32px">Cor forte leva <b>mais pigmento</b>, e o pigmento ocupa espaço no balde.<br>Manda pra quem sempre pergunta!</div>
`}) });

// 16 — DOM 03/01 06:01
S.push({ id: '16-dom-03-01-0601-lista-janeiro', dia: 'Dom 03/01', hora: '06:01', titulo: 'Checklist pra pintar em janeiro', html: (ig) => base({ cta: ig ? 'ig' : 'bal', corpo: `
 ${tag('AMANHÃ A GENTE VOLTA')}
 <div class="h" style="top:330px;font-size:112px">VAI PINTAR EM JANEIRO?<br><em>ADIANTA ESSA LISTA</em></div>
 <div class="glass" style="position:absolute;z-index:24;left:80px;width:640px;top:620px;padding:34px 34px 16px">
  ${['Medida das paredes', 'Foto de como a parede tá hoje', 'Cor escolhida (ou umas 3 opções)', 'Parede de dentro ou de fora?'].map(t => `<div style="display:flex;align-items:center;gap:22px;margin-bottom:24px;font:600 34px/1.2 'Poppins',sans-serif"><div style="flex:none;width:58px;height:58px;border-radius:14px;background:#FFC107;color:#062B63;display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>${t}</div>`).join('')}
 </div>
 <div class="glow" style="left:470px;top:820px;width:700px;height:700px"></div>
 <img class="masc" src="../assets/masc-joinha.png" style="left:700px;top:880px;height:580px">
 <div class="p" style="top:1250px;left:80px;right:410px;text-align:left;font-size:36px">${W(ig, 'Manda tudo no WhatsApp e <b>segunda já sai com a lista pronta.</b>', 'Manda tudo pra gente e <b>segunda já sai com a lista pronta.</b>')}</div>
 <div class="nota" style="top:1480px">${ICO.cal}Lojas abertas a partir de segunda, 04/01.</div>
`}) });

// 17 — DOM 03/01 06:02
S.push({ id: '17-dom-03-01-0602-oxi-vizinho', dia: 'Dom 03/01', hora: '06:02', titulo: 'Quando o vizinho pinta antes de você', html: (ig) => base({ cta: ig ? 'ig' : 'bal', corpo: `
 ${tag('QUEM NUNCA?')}
 <div class="h" style="top:330px;font-size:112px">QUANDO O VIZINHO<br>PINTA A CASA<br><em>ANTES DE VOCÊ</em></div>
 <div class="glow" style="left:160px;top:720px;width:760px;height:760px"></div>
 <img class="masc" src="../assets/masc-oxi.png" style="left:330px;top:660px;height:780px">
 <div style="position:absolute;z-index:26;left:640px;top:700px;transform:rotate(8deg);font:400 104px/.86 'Bebas Neue',sans-serif;color:#062B63;background:#FFC107;padding:26px 30px 12px;border-radius:24px;box-shadow:0 20px 40px rgba(0,0,0,.4)">OXI, OXI,<br>OXI!</div>
 <div class="p" style="top:1470px;font-size:34px">Manda pro vizinho caprichoso <b>(ou pro que tá devendo uma pintura)</b> 😂</div>
`}) });

module.exports = { S };

// ---------- render ----------
if (require.main === module) (async () => {
  const so = process.argv[2];
  fs.mkdirSync(path.join(D, 'html'), { recursive: true });
  for (const v of ['instagram', 'balconista']) fs.mkdirSync(path.join(D, 'saida', v), { recursive: true });
  const b = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const avisos = [];
  for (const st of S) {
    if (so && !st.id.startsWith(so)) continue;
    for (const v of ['instagram', 'balconista']) {
      const f = path.join(D, 'html', `${st.id}-${v}.html`);
      fs.writeFileSync(f, st.html(v === 'instagram'));
      await p.goto('file://' + f, { waitUntil: 'networkidle' });
      await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
      // checagem automática: texto saindo da tela ou da área segura, imagem quebrada
      const prob = await p.evaluate(() => {
        const out = [];
        document.querySelectorAll('img').forEach(i => { if (!i.complete || !i.naturalWidth) out.push('imagem não carregou: ' + i.getAttribute('src')); });
        document.querySelectorAll('.h,.p,.nota,.glass,.cta,.tag span,.chip').forEach(e => {
          const r = e.getBoundingClientRect();
          if (r.left < 30 || r.right > 1050) out.push('fora da largura: ' + e.className + ' ' + Math.round(r.left) + '-' + Math.round(r.right));
          if (!e.classList.contains('cta') && (r.top < 230 || r.bottom > 1585)) out.push('fora da área segura: ' + e.className + ' ' + Math.round(r.top) + '-' + Math.round(r.bottom));
          if (e.scrollWidth > e.clientWidth + 2) out.push('texto estourando: ' + e.className);
        });
        return out;
      });
      if (prob.length) avisos.push(st.id + ' [' + v + ']: ' + prob.join(' | '));
      await p.screenshot({ path: path.join(D, 'saida', v, `${st.id}.png`) });
    }
    console.log('ok', st.id);
  }
  await b.close();
  if (avisos.length) console.log('\nAVISOS:\n' + avisos.join('\n')); else console.log('\nSem avisos de margem.');
})();
