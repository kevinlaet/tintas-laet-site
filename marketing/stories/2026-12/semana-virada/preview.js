// Monta o preview agrupado por dia (com data e horário) e tira um JPG dele.
const fs = require('fs'), path = require('path');
const { chromium } = require(process.env.PW_MOD || 'playwright');
const { S } = require('./gerar.js');
const D = __dirname;
const pronto = (t) => ({ pronto: t });
const dias = [
  ['Domingo, 27/12', 'Lojas fechadas', [pronto('06:00 · já pronto'), pronto('06:01 · já pronto'), '01']],
  ['Segunda, 28/12', 'Lojas abertas', [pronto('06:00 · Aviso de Ano Novo (já agendado)'), '02', '03']],
  ['Terça, 29/12', 'Lojas abertas · feed: "Que cor você leva pra 2027?"', ['04', '05', '06']],
  ['Quarta, 30/12', 'Lojas abertas (último dia do ano) · feed: umidade', ['07', '08', '09']],
  ['Quinta, 31/12', 'Lojas fechadas', ['10', '11', pronto('06:02 · Retrospectiva 2026 (esperando você confirmar)')]],
  ['Sexta, 01/01', 'Lojas fechadas', [pronto('08:00 · Aviso "voltamos 04/01" (já pronto)'), '12', '13']],
  ['Sábado, 02/01', 'Lojas fechadas', [pronto('Aviso "voltamos 04/01" (já pronto)'), '14', '15']],
  ['Domingo, 03/01', 'Lojas fechadas · segunda voltam', [pronto('Aviso "voltamos 04/01" (já pronto)'), '16', '17']],
];
const card = (x, v) => {
  if (x.pronto) return `<div class="c vazio"><div class="ph">${x.pronto.replace(' · ', '<br>')}</div></div>`;
  const st = S.find(s => s.id.startsWith(x));
  return `<div class="c"><img src="saida/${v}/${st.id}.png"><div class="hr">${st.hora}</div><div class="tt">${st.titulo}</div></div>`;
};
const pagina = (v) => `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Stories da semana da virada</title>
<style>@import url('fonts/fonts.css');body{margin:0;background:#EEF2F8;font-family:Poppins,sans-serif;color:#062B63}
.w{max-width:1180px;margin:0 auto;padding:36px 24px}h1{font:400 64px/1 'Bebas Neue';margin:0}.sub{margin:8px 0 26px;font-weight:600;color:#51627E}
.d{background:#fff;border-radius:22px;padding:22px 22px 26px;margin-bottom:22px;box-shadow:0 8px 24px rgba(6,43,99,.08)}
.d h2{font:400 40px/1 'Bebas Neue';margin:0}.d p{margin:4px 0 16px;font-weight:600;color:#51627E;font-size:17px}
.r{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.c{position:relative}.c img{width:100%;border-radius:14px;display:block;box-shadow:0 6px 18px rgba(0,0,0,.18)}
.hr{position:absolute;top:10px;left:10px;background:#FFC107;color:#062B63;font:800 18px/1 Montserrat;padding:8px 12px;border-radius:30px}
.tt{margin-top:10px;font-weight:600;font-size:16px;line-height:1.3}
.vazio{aspect-ratio:9/16;border:3px dashed #C5D0E2;border-radius:14px;display:flex;align-items:center;justify-content:center;text-align:center;color:#8A98B3;font-weight:700;font-size:17px;padding:16px}</style></head><body><div class="w">
<h1>Stories da semana da virada · versão ${v === 'instagram' ? 'Instagram' : 'balconista'}</h1><div class="sub">27/12/2026 a 03/01/2027 · nada publicado nem agendado · espaço tracejado = já existe ou depende de você</div>
${dias.map(([t, s, xs]) => `<div class="d"><h2>${t}</h2><p>${s}</p><div class="r">${xs.map(x => card(x, v)).join('')}</div></div>`).join('')}
</div></body></html>`;
(async () => {
  const b = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
  for (const v of ['instagram', 'balconista']) {
    const f = path.join(D, `preview-${v}.html`); fs.writeFileSync(f, pagina(v));
    const p = await b.newPage({ viewport: { width: 1180, height: 1000 } });
    await p.goto('file://' + f, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(D, `preview-${v}.jpg`), fullPage: true, type: 'jpeg', quality: 82 });
  }
  await b.close(); console.log('preview ok');
})();
