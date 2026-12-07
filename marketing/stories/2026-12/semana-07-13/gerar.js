// Semana 07–13/12/2026 · 21 stories (1080x1920) + 2 carrosséis de 4 (1080x1350), cada um em 2 versões:
// "instagram" (com o WhatsApp 97714-0964) e "balconista" (sem número). Fundo escuro sólido, fitas brilhantes
// (fitas.py), latas REAIS (catálogo v7, recorte limpo), frase em pílula, subtítulo curto.
// Rodar: NODE_PATH=$(npm root -g) node marketing/stories/2026-12/semana-07-13/gerar.js
const { chromium } = require("playwright"); const fs = require("fs"), path = require("path"); const { execFileSync } = require("child_process");
const D = __dirname, R = path.resolve(D, "../../../.."), B = path.join(D, "build");
const EMB = path.join(R, "marketing/catalogos/catalogo-v7-final/emb"), FONTES = path.join(R, "marketing/catalogos/catalogo-v7-final/fontes");
const LOGO = path.join(R, "saidas/banners-loja6-2026-11/assets/logo-branco.png");
const FEED = path.join(R, "marketing/conteudo/feed-semana-2026-12-07");
const PAL = JSON.parse(fs.readFileSync(path.join(R, "identidade/cores/paleta-oficial.json"), "utf8")).linhas["paleta-grande"].cores;
const cor = (n) => PAL.find((c) => c.nome === n).hex;
const ZAPN = "(11) 97714-0964";
const ZAP = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-1.4-.7-2.4-1.4-3.3-3-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.6 4.1 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.1-.7z"/></svg>';
const RF = (p) => path.join(R, p), FR = (p) => "/home/user/tintas-laet-painel/render-worker/assets/fotos-reais/" + p;
const FOTOS = {
  "seg-07": [[RF("marketing/conteudo/emborrachada-chuva-2026-11-17/ia-laje-chuva.png"), "center 60%"], [RF("marketing/conteudo/emborrachada-chuva-2026-11-17/ia-aplicando.png"), "center"], [RF("marketing/conteudo/emborrachada-chuva-2026-11-17/ia-depois-laje.png"), "center 70%"]],
  "ter-08": [[RF("site/images/hero-novo/sala-amarelo-dourado.webp"), "70% center"], [RF("site/images/hero-novo/sala-azul-jazz.webp"), "70% center"], [RF("site/images/hero-novo/sala-espaco-verde.webp"), "70% center"]],
  "qua-09": [[FR("ia-retirada-app.jpg"), "40% center"], [FR("loja-interior-rampa.jpg"), "center"], [FR("prateleira-tintas-1.jpg"), "center"]],
  "qui-10": [[RF("site/images/hero-novo/sala-roma.webp"), "70% center"], [RF("site/images/hero-novo/sala-roma.webp"), "30% center"], [RF("site/images/hero-novo/sala-espaco-verde.webp"), "70% center"]],
  "sex-11": [[RF("marketing/stories/2026-11/semana-23/ia-sab-pintando.png"), "center"], [FR("ia-retirada-app.jpg"), "60% center"], [FR("ia-pintando-laranja.jpg"), "30% center"]],
  "sab-12": [[FR("loja-interior-rampa.jpg"), "center"], [FR("prateleira-tintas-1.jpg"), "center"], [FR("prateleira-tintas-2.jpg"), "center"]],
  "dom-13": [[RF("site/images/hero-novo/sala-amarelo-dourado.webp"), "70% center"], [RF("marketing/stories/2026-11/semana-16-22-v2/ia-dom-parede-nova.png"), "center"], [RF("site/images/hero-novo/sala-azul-laet.webp"), "70% center"]],
  "qua-09-tinta-urgente": [[FR("ia-retirada-app.jpg"), "45% center"], [FR("loja-interior-rampa.jpg"), "center 40%"], [FR("prateleira-tintas-1.jpg"), "center"], [FR("ia-retirada-app.jpg"), "70% center"]],
  "dom-13-parede-nova": [[RF("site/images/hero-novo/sala-amarelo-dourado.webp"), "70% center"], [RF("marketing/stories/2026-11/semana-16-22-v2/ia-dom-parede-nova.png"), "center"], [RF("site/images/hero-novo/sala-espaco-verde.webp"), "70% center"], [RF("site/images/hero-novo/sala-azul-laet.webp"), "70% center"]],
};
let FOTO_DIA = null, FOTO_I = 0;
const bg = () => { const [f, pos] = FOTO_DIA[FOTO_I++ % FOTO_DIA.length]; return `<div class="foto" style="background-image:url('file://${f}');background-position:${pos}"></div><div class="veu"></div><div class="grao"></div>`; };
let TEMA = null;
const TEMA_DO = { "seg-07": "chuva", "ter-08": "festas", "qua-09": "urgente", "qui-10": "natal", "sex-11": "sextou", "sab-12": "lojas", "dom-13": "energia", "qua-09-tinta-urgente": "urgente", "dom-13-parede-nova": "energia" };
const PARC = "Parcele em até 12x sem juros (consulte as condições)";

// ---------- blocos ----------
const latas = (lista, base) => `<div class="latas" style="top:${base}px">${lista.map(([k, h], i) =>
  `<div class="lt" style="height:${h}px;z-index:${h};margin-left:${i ? -h * .16 : 0}px"><img src="EMB/${k}.png" style="height:${h}px"><div class="sh" style="width:${h * .85}px"></div></div>`).join("")}</div>`;
const pilula = (t, fs = 74) => `<div class="pill" style="font-size:${fs}px">${t}</div>`;
const sub = (t) => `<div class="sub">${t}</div>`;
const cta = (v, frase = "Chama no WhatsApp") => v === "ig"
  ? `<div class="cta">${ZAP}<span><small>${frase}</small>${ZAPN}</span></div>`
  : `<div class="cta">${ZAP}<span><b>${frase}</b></span></div>`;
const rodape = (t = "@tintaslaet · tintaslaet.com") => `<div class="mini">${t}</div>`;

// story: topo (logo + pílula + sub) a partir de 230px; meio livre; base (CTA) acaba em 1590px
const story = (topo, meio, base, fitas = 1) => ({ W: 1080, H: 1920, html: `${bg()}
  <img class="logo" src="LOGO" style="top:215px;height:118px"><div class="topo" style="top:380px">${topo}</div>${meio}
  <div class="base" style="bottom:330px">${base}</div>` });
const feed = (topo, meio, base, fitas = 1) => ({ W: 1080, H: 1350, html: `${bg()}
  <img class="logo" src="LOGO" style="top:70px;height:100px"><div class="topo" style="top:205px">${topo}</div>${meio}
  <div class="base" style="bottom:70px">${base}</div>` });
const cards = (itens, top, cls = "") => `<div class="cards ${cls}" style="top:${top}px">${itens.map(([a, b, n]) =>
  `<div class="cd">${n ? `<i>${n}</i>` : ""}<div><b>${a}</b>${b ? `<span>${b}</span>` : ""}</div></div>`).join("")}</div>`;
const LOJAS = [["Loja 1", "Vila Bela", "São Paulo"], ["Loja 2", "Jardim São João", "Mauá"], ["Loja 3", "Jardim Santa Cecília", "Mauá"],
  ["Loja 4", "Vila Luzita", "Santo André"], ["Loja 5", "Jardim Itapark", "Mauá"], ["Loja 6", "Santa Terezinha", "São Bernardo do Campo"]];

// ---------- conteúdo ----------
const DIAS = {
  "seg-07": (v) => [
    story(pilula("A chuva tem dado<br>problema na sua casa?", 64) + sub("Goteira, infiltração na laje, mancha no teto."), latas([["emborrachada", 560]], 860), cta(v, "Fala com a gente no WhatsApp")),
    story(pilula("Tinta Emborrachada", 80) + sub("Seca e vira uma película que impermeabiliza laje, telhado e muro."),
      cards([["Impermeabiliza", "protege da chuva e do sol"], ["Resolve até 100% da infiltração", "na laje, no telhado e no muro"], ["3 a 4 demãos", "trincas e buracos tratados antes"]], 800), cta(v), 2),
    story(pilula("Resolva antes<br>da próxima chuva") + sub("Manda a foto da laje ou do muro que a gente te orienta."),
      latas([["emborrachada", 430], ["cobertura", 330]], 840), cta(v) + rodape(PARC), 3),
  ],
  "ter-08": (v) => [
    story(pilula("Atenção:<br>festas a caminho!") + sub("Sua casa está no clima pra receber os convidados?"), latas([["lavavel", 380], ["cobertura", 470], ["standard", 380]], 860), cta(v), 4),
    story(pilula("Uma parede nova<br>muda a casa inteira") + sub("Sala, quarto, área ou fachada: mais de 100 opções de cores."),
      latas([["lavavel", 300], ["standard", 260]], 730) + cards([["Cor tingida na hora", "pronta em 30 a 60 minutos"], ["Parcele em até 12x sem juros", "consulte as condições"]], 1090), cta(v), 5),
    story(pilula("Qual cômodo você<br>quer deixar pronto?") + sub("Manda na caixinha. A gente responde com a tinta certa."),
      `<div class="sticker" style="top:830px;height:420px"><span>espaço da caixinha de pergunta</span></div>`, cta(v), 6),
  ],
  "qua-09": (v) => [
    story(pilula("Precisa de tinta<br>urgente?") + sub("Sem esperar entrega. Hoje mesmo."), latas([["standard", 400], ["emborrachada", 480], ["lavavel", 400]], 860), cta(v), 1),
    story(pilula("Compra, chama o app<br>e pronto") + sub("A gente deixa tudo separado e carrega o carro."),
      cards([["Faz o pedido", "no WhatsApp ou na loja", "1"], ["Chama Uber, 99 ou Lalamove", "você paga a corrida direto ao motorista", "2"], ["A gente carrega o carro", "tudo pronto quando o motorista chegar", "3"]], 760, "num"), cta(v), 2),
    story(pilula("Tinta colorida?") + sub("A gente tinge na loja em 30 a 60 minutos. Pede antes e já sai pronta."),
      latas([["cobertura", 420], ["standard", 360]], 860), cta(v, "Faz seu pedido no WhatsApp") + rodape(PARC), 3),
  ],
  "qui-10": (v) => [
    story(pilula("Clima de Natal?") + sub("Qual cor combina mais com essa época?"), latas([["lavavel", 420], ["cobertura", 500], ["emborrachada", 420]], 860), cta(v), 4),
    story(pilula("Vota aqui!", 84) + sub("Qual cor é a cara do Natal na sua casa?"),
      `<div class="duas" style="top:780px">${[["Romã", cor("Romã")], ["Ilha de Esmeralda", cor("Ilha de Esmeralda")]].map(([n, h]) => `<div><i style="background:${h}"></i><b>${n}</b></div>`).join("")}</div>
       <div class="sticker" style="top:1290px;height:200px"><span>espaço da enquete</span></div>`, "", 5),
    story(pilula("Escolheu a cor?") + sub("A gente tinge na loja em 30 a 60 minutos. Mais de 100 opções de cores."),
      latas([["lavavel", 420], ["standard", 360]], 860), cta(v) + rodape(PARC), 6),
  ],
  "sex-11": (v) => [
    story(pilula("Sextou!", 96) + sub("Aproveita o fim de semana pra pintar aquela parede."), latas([["lavavel", 400], ["cobertura", 480], ["standard", 400]], 840), cta(v), 1),
    story(pilula("Receba sua tinta<br>por aplicativo") + sub("Uber, 99, Lalamove e outros. Você chama e paga a corrida; a gente separa e carrega."),
      cards([["Uber", ""], ["99", ""], ["Lalamove", ""], ["e outros apps", ""]], 820, "apps"), cta(v), 2),
    story(pilula("Diz qual produto<br>você precisa") + sub("Chama no WhatsApp que a gente separa tudo pra você."),
      latas([["standard", 380], ["emborrachada", 460], ["lavavel", 380]], 860), cta(v) + rodape(PARC), 3),
  ],
  "sab-12": (v) => [
    story(pilula("Hoje aberto<br>até as 14h") + sub("Vem conhecer uma Tintas Laet."), latas([["lavavel", 400], ["emborrachada", 480], ["standard", 400]], 860), cta(v), 4),
    story(pilula("6 lojas perto<br>de você") + sub("ABC e Zona Leste de São Paulo."),
      cards(LOJAS.map(([a, b, c]) => [`${a} · ${b}`, c]), 700, "lojas"), rodape("Sábado das 8h às 14h"), 5),
    story(pilula("Passa na loja<br>ou chama a gente") + sub("A gente separa sua tinta e você só retira."),
      latas([["cobertura", 420], ["standard", 360]], 860), cta(v) + rodape(PARC), 6),
  ],
  "dom-13": (v) => [
    story(pilula("Parede velha?<br>Sensação ruim?") + sub("Pintar a casa traz uma nova energia pro seu lar."), latas([["lavavel", 400], ["cobertura", 480], ["standard", 400]], 860), cta(v), 1),
    story(pilula("Cada problema tem<br>a solução certa", 70),
      cards([["Parede no reboco", "Massa Corrida (área interna e seca)"], ["Parede descascando", "Fundo Preparador"], ["Mofo", "Tinta antimofo"], ["Parede úmida", "Tinta Emborrachada"]], 640, "prob"), cta(v), 2),
    story(pilula("Mais de 100 cores<br>a pronta entrega") + sub("Cores tingidas ficam prontas em 30 a 60 minutos."),
      latas([["lavavel", 400], ["cobertura", 480], ["standard", 400]], 860), cta(v) + rodape(PARC), 3),
  ],
};
const CARROSSEIS = {
  "qua-09-tinta-urgente": (v) => [
    feed(pilula("Precisa de tinta<br>urgente?", 78) + sub("Sem esperar entrega. Hoje mesmo."), latas([["standard", 330], ["emborrachada", 400], ["lavavel", 330]], 560), `<div class="arraste">Arrasta e veja como →</div>`, 1),
    feed(pilula("É assim que funciona", 62),
      cards([["Faz o pedido", "no WhatsApp ou na loja", "1"], ["Chama Uber, 99 ou Lalamove", "você paga a corrida direto ao motorista", "2"], ["A gente carrega o carro", "tudo pronto quando o motorista chegar", "3"]], 400, "num"), "", 2),
    feed(pilula("Tinta colorida?", 72) + sub("A gente tinge na loja em 30 a 60 minutos. Pede antes e já sai pronta."), latas([["cobertura", 380], ["standard", 320]], 610), "", 3),
    feed(pilula("Pede agora", 78) + sub("6 lojas no ABC e na Zona Leste."), latas([["lavavel", 300], ["emborrachada", 360], ["standard", 300]], 560), cta(v, "Faz seu pedido no WhatsApp") + rodape(PARC), 4),
  ],
  "dom-13-parede-nova": (v) => [
    feed(pilula("Parede velha?<br>Sensação ruim?", 76) + sub("Pinte a casa e dê uma nova energia pro seu lar."), latas([["lavavel", 330], ["cobertura", 400], ["standard", 330]], 560), `<div class="arraste">Arrasta e veja a solução →</div>`, 1),
    feed(pilula("Problema e solução", 62),
      cards([["Parede no reboco", "Massa Corrida · nivela e corrige (área interna e seca)"], ["Parede descascando", "Fundo Preparador · firma a parede antes da tinta"]], 400, "prob") + latas([["massas", 260], ["fundo", 230]], 1050), "", 2),
    feed(pilula("Problema e solução", 62),
      cards([["Mofo", "Tinta antimofo · Premium Lavável"], ["Parede úmida", "Tinta Emborrachada · trate trincas e entradas de água antes"]], 400, "prob") + latas([["lavavel", 260], ["emborrachada", 290]], 1050), "", 3),
    feed(pilula("Mais de 100 cores<br>a pronta entrega", 70) + sub("Cores tingidas ficam prontas em 30 a 60 minutos."), latas([["lavavel", 290], ["cobertura", 350], ["standard", 290]], 640), cta(v) + rodape(PARC), 4),
  ],
};

// ---------- estilo ----------
const CSS = (W, H) => `@font-face{font-family:"Montserrat";font-weight:800;src:url("file://${FONTES}/Montserrat-ExtraBold.ttf")}
@font-face{font-family:"Montserrat";font-weight:700;src:url("file://${FONTES}/Montserrat-Bold.ttf")}
*{margin:0;padding:0;box-sizing:border-box}html,body{width:${W}px;height:${H}px;overflow:hidden}
body{background:#071634;font-family:'Poppins',sans-serif;color:#fff;position:relative}

.foto{position:absolute;inset:0;background-size:cover}
.veu{position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,16,40,.92) 0%,rgba(4,16,40,.72) 26%,rgba(4,16,40,.18) 46%,rgba(4,16,40,.10) 58%,rgba(4,16,40,.78) 80%,rgba(4,16,40,.95) 100%)}
.grao{position:absolute;inset:0;opacity:.07;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.logo{position:absolute;left:50%;transform:translateX(-50%);z-index:5}
.topo{position:absolute;left:70px;right:70px;display:flex;flex-direction:column;align-items:center;text-align:center;z-index:6}
.pill{box-shadow:0 14px 34px rgba(0,0,0,.35);background:#FFC107;color:#062B63;font-family:'Montserrat';font-weight:800;line-height:1.02;letter-spacing:-.02em;padding:26px 46px 24px;border-radius:999px}
.pill br+*{}
.sub{margin-top:28px;font-size:40px;font-weight:500;line-height:1.3;color:#F2F5FB;max-width:900px;text-shadow:0 2px 6px rgba(2,8,20,.95),0 0 22px rgba(2,8,20,.9)}
.latas{position:absolute;left:0;right:0;display:flex;justify-content:center;align-items:flex-end;z-index:4}
.lt{position:relative;display:flex;align-items:flex-end}.lt img{position:relative;z-index:2}
.sh{position:absolute;left:50%;bottom:-18px;transform:translateX(-50%);height:40px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.8) 0%,rgba(0,0,0,.35) 45%,transparent 72%);z-index:1}
.lt img{filter:drop-shadow(0 24px 30px rgba(0,0,0,.45))}
.base{position:absolute;left:70px;right:70px;display:flex;flex-direction:column;align-items:center;gap:18px;z-index:6}
.cta{box-shadow:0 16px 36px rgba(0,0,0,.35);display:flex;align-items:center;gap:22px;background:#25D366;color:#fff;border-radius:999px;padding:22px 52px 22px 34px;font-family:'Montserrat';font-weight:800;font-size:54px;letter-spacing:-.01em}
.cta svg{width:66px;height:66px;flex:none}.cta small{display:block;font-family:'Poppins';font-weight:600;font-size:26px;letter-spacing:0;line-height:1.1}.cta span{line-height:1.05}.cta b{font-size:44px}
.mini{font-size:26px;font-weight:600;color:#E6ECF7;text-align:center;text-shadow:0 2px 8px rgba(0,0,0,.8)}
.cards{position:absolute;left:90px;right:90px;display:flex;flex-direction:column;gap:22px;z-index:6}
.cd{display:flex;align-items:center;gap:26px;background:rgba(6,24,58,.62);backdrop-filter:blur(18px) saturate(1.3);-webkit-backdrop-filter:blur(18px) saturate(1.3);border:1px solid rgba(255,255,255,.22);border-radius:28px;padding:28px 34px;box-shadow:0 18px 40px rgba(0,0,0,.35)}
.cd b{display:block;font-family:'Montserrat';font-weight:800;font-size:42px;line-height:1.1}.cd span{display:block;font-size:31px;color:#C9D5EA;margin-top:6px;line-height:1.25}
.cd i{flex:none;font-style:normal;width:84px;height:84px;border-radius:50%;background:#FFC107;color:#062B63;font-family:'Montserrat';font-weight:800;font-size:46px;display:flex;align-items:center;justify-content:center}
.cards.prob .cd b{color:#FFC107}
.cards.apps{flex-direction:row;flex-wrap:wrap}.cards.apps .cd{width:calc(50% - 11px);justify-content:center;padding:44px 20px}.cards.apps .cd b{font-size:50px}
.cards.lojas{gap:16px}.cards.lojas .cd{padding:22px 32px}.cards.lojas .cd b{font-size:36px}.cards.lojas .cd span{font-size:28px;color:#FFC107}
.duas{position:absolute;left:90px;right:90px;display:flex;gap:40px;z-index:6}.duas div{flex:1;text-align:center}
.duas i{display:block;height:400px;border-radius:36px;border:6px solid #fff;box-shadow:0 20px 40px rgba(0,0,0,.4)}.duas b{text-shadow:0 2px 10px rgba(0,0,0,.8);display:block;margin-top:22px;font-family:'Montserrat';font-weight:800;font-size:44px}
.sticker{position:absolute;left:150px;right:150px;border:4px dashed rgba(255,255,255,.18);border-radius:40px;display:flex;align-items:center;justify-content:center;z-index:6}
.sticker span{display:none}
.arraste{font-family:'Montserrat';font-weight:800;font-size:38px;color:#FFC107}`;
const html = (p) => `<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&display=swap" rel="stylesheet"><style>${CSS(p.W, p.H)}</style></head><body>${p.html}</body></html>`
  .replace(/EMB\//g, "file://" + EMB + "/").replace(/FITAS\//g, "file://" + B + "/").replace(/LOGO/g, "file://" + LOGO);

(async () => {
  fs.mkdirSync(B, { recursive: true });
  for (let i = 1; i <= 6; i++) {
    const sb = [[.50, .74], [.48, .72], [.50, .76], [.49, .73], [.51, .75], [.48, .72]][i - 1];
    if (!fs.existsSync(path.join(B, `f-s${i}.png`))) execFileSync("python3", ["-I", path.join(D, "fitas.py"), "1080", "1920", path.join(B, `f-s${i}.png`), String(i * 7), String(sb[0]), String(sb[1])]);
    if (i <= 4 && !fs.existsSync(path.join(B, `f-f${i}.png`))) execFileSync("python3", ["-I", path.join(D, "fitas.py"), "1080", "1350", path.join(B, `f-f${i}.png`), String(i * 11), ".46", ".84"]);
  }
  for (const tm of ["chuva", "festas", "urgente", "natal", "sextou", "lojas", "energia"]) for (const [suf, w, h] of [["s", 1080, 1920], ["f", 1080, 1350]])
    if (!fs.existsSync(path.join(B, `t-${tm}-${suf}.png`))) execFileSync("python3", ["-I", path.join(D, "temas.py"), tm, String(w), String(h), path.join(B, `t-${tm}-${suf}.png`)]);
  const b = await chromium.launch(); const pg = await b.newPage(); let n = 0;
  const render = async (p, out) => { await pg.setViewportSize({ width: p.W, height: p.H }); const tmp = path.join(B, "peca.html"); fs.writeFileSync(tmp, html(p)); await pg.goto("file://" + tmp, { waitUntil: "networkidle" });
    await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(150); fs.mkdirSync(path.dirname(out), { recursive: true }); await pg.screenshot({ path: out }); n++; };
  for (const v of ["ig", "balcao"]) {
    const pasta = v === "ig" ? "instagram" : "balconista";
    for (const [dia, f] of Object.entries(DIAS)) { FOTO_DIA = FOTOS[dia]; FOTO_I = 0; const arts = f(v); for (let i = 0; i < arts.length; i++) await render(arts[i], path.join(D, pasta, `${dia}-${i + 1}.png`)); }
    for (const [nome, f] of Object.entries(CARROSSEIS)) { FOTO_DIA = FOTOS[nome]; FOTO_I = 0; const arts = f(v); for (let i = 0; i < arts.length; i++) await render(arts[i], path.join(FEED, pasta, `${nome}-${i + 1}.png`)); }
  }
  await b.close(); console.log("ok", n, "artes");
})();
