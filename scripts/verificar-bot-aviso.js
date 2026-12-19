#!/usr/bin/env node
// Teste local do aviso diário do bot (bot/src/index.js, função scheduled), sem rede e sem Cloudflare:
// o fetch do Telegram, a base de dados D1 e o relógio são simulados aqui.
//
// Prova:
//  (a) fora das 10h de Lisboa não faz nada (nem consulta a base de dados);
//  (b) num dia de frase (dia par) envia a frase fixa do dia da semana com sendMessage, sem botão, como antes;
//  (c) num dia de curiosidade (dia ímpar) com imagem: sendPhoto com https://yoshicat.app/assets/..., o texto
//      «🍇 Sabias que…» + frase + «Para parar: /parar» como legenda e o botão «▶️ Jogar» (web_app: abre o jogo como Mini App em https://yoshicat.app/);
//  (d) num dia de curiosidade sem imagem: sendMessage com o mesmo texto e o botão;
//  (e) se o sendPhoto falhar, envia só o texto (com o botão) e a pessoa fica marcada como avisada; o resto do lote já vai
//      só com texto (no máximo 1 + 25 + 1 pedidos ao Telegram); um 403 no sendPhoto apaga o registo sem repetir;
//  (f) a escolha depende só da data de Lisboa: os dias alternam frase/curiosidade e, em 2 × N dias seguidos,
//      saem as N curiosidades uma vez cada, pela ordem, uma por dia de curiosidade; nada novo é gravado na D1;
//  (g) o botão do aviso é web_app (nunca uma ligação t.me ao bot) e os botões do canal (BOTOES_CANAL) continuam a ser ligações (url).
//  (h) D9: envia das 10:00 às 11:59 de Lisboa (às 9h e às 12h não); procura quem nunca recebeu primeiro e depois ao acaso
//      (ORDER BY ultimo_aviso_dia NULLS FIRST, random()); marca cada pessoa ANTES de enviar (se a marcação falhar não envia
//      nada) e, se o envio falhar, desfaz a marca (volta ao valor de antes) para ser tentada outra vez.
//
// Uso: node scripts/verificar-bot-aviso.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const path = require('path');
const { pathToFileURL } = require('url');

const RAIZ = path.join(__dirname, '..');
let falhas = 0;
function verificar(condicao, descricao) {
  if (!condicao) {
    falhas++;
    console.log('FALHOU: ' + descricao);
  }
}

const DateReal = Date;
// Fixa o "agora" do Worker (new Date() sem argumentos) numa hora dada.
function fixarRelogio(iso) {
  const agora = DateReal.parse(iso);
  globalThis.Date = class extends DateReal {
    constructor(...args) {
      super(...(args.length ? args : [agora]));
    }
    static now() {
      return agora;
    }
  };
}

// D1 simulada: devolve os destinatários pedidos e guarda o SQL de tudo o que foi pedido.
function criarDB(chatIds) {
  const registo = { selects: 0, batches: [], sql: [] };
  return {
    registo,
    prepare(sql) {
      registo.sql.push(sql);
      const instrucao = {
        sql,
        valores: [],
        bind(...valores) {
          instrucao.valores = valores;
          return instrucao;
        },
        async all() {
          registo.selects++;
          return { results: chatIds.map((chat_id) => ({ chat_id })) };
        },
      };
      return instrucao;
    },
    async batch(lista) {
      const b = lista.map((i) => ({ sql: i.sql, valores: i.valores }));
      b.pedidosAntes = (globalThis.__pedidosAtuais || []).length; // quantos pedidos ao Telegram já tinham sido feitos
      registo.batches.push(b);
      return [];
    },
  };
}

// fetch simulado: responde por método (ex.: { sendPhoto: 400 }), 200 por omissão.
function simularTelegram(estados = {}) {
  const pedidos = [];
  globalThis.__pedidosAtuais = pedidos;
  globalThis.fetch = async (url, opcoes) => {
    const metodo = String(url).split('/').pop();
    const corpo = JSON.parse(opcoes.body);
    pedidos.push({ metodo, corpo });
    const estado = typeof estados[metodo] === 'function' ? estados[metodo](corpo) : estados[metodo] || 200;
    return new Response(JSON.stringify({ ok: estado === 200 }), { status: estado });
  };
  return pedidos;
}

// Data de Lisboa "AAAA-MM-DD" → número do dia (o mesmo cálculo que o Worker, aqui escrito à parte).
function numeroDoDia(data) {
  return Math.round(DateReal.parse(data + 'T12:00:00Z') / 86400000 - 0.5);
}
function dataDoNumero(numero) {
  return new DateReal(numero * 86400000).toISOString().slice(0, 10);
}
// 10:05 de Lisboa nessa data (inverno UTC+0, verão UTC+1: escolhe a hora UTC que dá 10h em Lisboa).
function dezHorasLisboa(data) {
  return [`${data}T10:05:00Z`, `${data}T09:05:00Z`].find((iso) =>
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', hour: '2-digit', hourCycle: 'h23' }).format(new DateReal(iso)) === '10');
}

async function correr(worker, data, { chatIds = [111], estados = {}, iso } = {}) {
  fixarRelogio(iso || dezHorasLisboa(data));
  const pedidos = simularTelegram(estados);
  const DB = criarDB(chatIds);
  const consola = console.error;
  console.error = () => {};
  try {
    await worker.scheduled({}, { BOT_TOKEN: 'token-de-teste', WEBHOOK_SECRET: 'x', DB }, {});
  } finally {
    console.error = consola;
    globalThis.Date = DateReal;
  }
  return { pedidos, db: DB.registo };
}

const FRASES = [
  'Bom dia! 🍇 A Quinta do Moscatel já acordou. O YoshiCat está à tua espera!\nPara parar: /parar',
  'O Chizo já andou a ladrar pela vinha. Vens ver se está tudo em ordem? 🐶\nPara parar: /parar',
  'Pausa das 10h? Uma voltinha pela Quinta faz bem. 🌿\nPara parar: /parar',
  'As videiras têm sede! Vem ver como vai a Quinta. 💧\nPara parar: /parar',
  'O YoshiCat deixou-te um recado na Quinta. Passa por lá! 🐱\nPara parar: /parar',
  'O sol está bom para as uvas hoje. ☀️ Vem espreitar!\nPara parar: /parar',
  'Um cafezinho e cinco minutos na Quinta? 🍇\nPara parar: /parar',
];
const BOTAO = [[{ text: '▶️ Jogar', web_app: { url: 'https://yoshicat.app/' } }]];

function textoCuriosidade(c) {
  return `🍇 Sabias que…\n${c.texto}\nPara parar: /parar`;
}
function diaSemana(data) {
  return ((new DateReal(data + 'T12:00:00Z').getUTCDay() + 6) % 7) + 1;
}

(async () => {
  const worker = (await import(pathToFileURL(path.join(RAIZ, 'bot', 'src', 'index.js')).href)).default;
  const { CURIOSIDADES } = await import(pathToFileURL(path.join(RAIZ, 'bot', 'src', 'curiosidades.js')).href);
  const N = CURIOSIDADES.length;
  verificar(N > 0, 'há curiosidades em bot/src/curiosidades.js');

  // Dias de teste: o primeiro dia par e o primeiro ímpar a partir de 2027-01-04 (segunda-feira), e os dias de
  // curiosidade cuja curiosidade tem / não tem imagem.
  const base = numeroDoDia('2027-01-04');
  const diaPar = dataDoNumero(base % 2 === 0 ? base : base + 1);
  const curiosidadeDoNumero = (n) => CURIOSIDADES[((n - 1) / 2) % N];
  let diaComImagem = null;
  let diaSemImagem = null;
  for (let n = base + (base % 2 === 0 ? 1 : 0); n < base + 2 * N + 2; n += 2) {
    const c = curiosidadeDoNumero(n);
    if (c.imagem && !diaComImagem) diaComImagem = dataDoNumero(n);
    if (!c.imagem && !diaSemImagem) diaSemImagem = dataDoNumero(n);
  }
  verificar(diaComImagem && diaSemImagem, 'há curiosidades com e sem imagem');

  // (a) Fora das 10h.
  {
    const { pedidos, db } = await correr(worker, diaPar, { iso: `${diaPar}T14:00:00Z` });
    verificar(pedidos.length === 0 && db.selects === 0 && db.batches.length === 0, '(a) fora das 10h não faz nada');
  }

  // (b) Dia de frase.
  {
    const { pedidos, db } = await correr(worker, diaPar);
    verificar(pedidos.length === 1 && pedidos[0].metodo === 'sendMessage', '(b) dia de frase: 1 sendMessage');
    const p = pedidos[0] && pedidos[0].corpo;
    verificar(p && p.text === FRASES[diaSemana(diaPar) - 1], `(b) dia de frase: a frase de ${diaPar} (dia ${diaSemana(diaPar)} da semana)`);
    verificar(p && p.chat_id === 111 && !('reply_markup' in p) && Object.keys(p).length === 2, '(b) dia de frase: só chat_id e text, sem botão (como antes)');
    verificar(db.batches.length === 1 && db.batches[0].length === 1 && /ultimo_aviso_dia = \?/.test(db.batches[0][0].sql), '(b) marca o dia do aviso');
    console.log(`Dia de frase (${diaPar}):\n  sendMessage ${JSON.stringify(p)}`);
  }

  // (c) Dia de curiosidade com imagem.
  {
    const c = curiosidadeDoNumero(numeroDoDia(diaComImagem));
    const { pedidos, db } = await correr(worker, diaComImagem);
    verificar(pedidos.length === 1 && pedidos[0].metodo === 'sendPhoto', '(c) com imagem: 1 sendPhoto');
    const p = pedidos[0] && pedidos[0].corpo;
    verificar(p && p.photo === c.imagem && /^https:\/\/yoshicat\.app\/assets\//.test(p.photo), '(c) a imagem em https://yoshicat.app/assets/...');
    verificar(p && p.caption === textoCuriosidade(c), '(c) legenda: Sabias que… + frase + Para parar');
    verificar(p && JSON.stringify(p.reply_markup) === JSON.stringify({ inline_keyboard: BOTAO }), '(c) botão «▶️ Jogar»');
    verificar(db.batches.length === 1 && db.batches[0].length === 1, '(c) marca o dia do aviso');
    console.log(`Dia de curiosidade com imagem (${diaComImagem}):\n  sendPhoto ${JSON.stringify(p)}`);
  }

  // (d) Dia de curiosidade sem imagem.
  {
    const c = curiosidadeDoNumero(numeroDoDia(diaSemImagem));
    const { pedidos } = await correr(worker, diaSemImagem);
    verificar(pedidos.length === 1 && pedidos[0].metodo === 'sendMessage', '(d) sem imagem: 1 sendMessage');
    const p = pedidos[0] && pedidos[0].corpo;
    verificar(p && p.text === textoCuriosidade(c) && !('photo' in p), '(d) texto da curiosidade');
    verificar(p && JSON.stringify(p.reply_markup) === JSON.stringify({ inline_keyboard: BOTAO }), '(d) botão «▶️ Jogar»');
    console.log(`Dia de curiosidade sem imagem (${diaSemImagem}):\n  sendMessage ${JSON.stringify(p)}`);
  }

  // (e) A imagem falha: só texto, para 25 pessoas.
  {
    const c = curiosidadeDoNumero(numeroDoDia(diaComImagem));
    const chatIds = Array.from({ length: 25 }, (_, i) => 1000 + i);
    const { pedidos, db } = await correr(worker, diaComImagem, { chatIds, estados: { sendPhoto: 400 } });
    const fotos = pedidos.filter((p) => p.metodo === 'sendPhoto');
    const textos = pedidos.filter((p) => p.metodo === 'sendMessage');
    verificar(fotos.length === 1, '(e) depois da 1.ª falha da imagem, não volta a tentar sendPhoto nesta execução');
    verificar(textos.length === 25 && textos.every((p) => p.corpo.text === textoCuriosidade(c) && p.corpo.reply_markup), '(e) todos recebem o texto com o botão');
    verificar(pedidos.length <= 26, '(e) no máximo 26 pedidos ao Telegram (+ 1 SELECT + 2 batch = 29 < 50)');
    verificar(db.batches.length === 1 && db.batches[0].length === 25 && db.batches[0].every((i) => /^UPDATE/.test(i.sql)), '(e) os 25 ficam marcados como avisados');
    console.log(`Imagem falhou (${diaComImagem}, 25 pessoas): ${fotos.length} sendPhoto + ${textos.length} sendMessage`);
  }
  {
    // sendPhoto 403: bloqueou o bot → apaga o registo e não tenta o texto.
    const { pedidos, db } = await correr(worker, diaComImagem, { estados: { sendPhoto: 403 } });
    verificar(pedidos.length === 1 && pedidos[0].metodo === 'sendPhoto', '(e) 403 no sendPhoto: não envia o texto');
    verificar(db.batches.length === 2 && /^DELETE/.test(db.batches[1][0].sql), '(e) 403 no sendPhoto: apaga o registo');
  }
  {
    // Imagem e texto falham: não marca (volta a ser tentada na execução seguinte).
    const { pedidos, db } = await correr(worker, diaComImagem, { estados: { sendPhoto: 500, sendMessage: 500 } });
    verificar(pedidos.length === 2, '(e) imagem e texto falham: 2 pedidos');
    const desfaz = db.batches[1] && db.batches[1][0];
    verificar(db.batches.length === 2 && desfaz && /^UPDATE utilizadores SET ultimo_aviso_dia = \? WHERE chat_id = \? AND ultimo_aviso_dia = \?$/.test(desfaz.sql) &&
      desfaz.valores[0] === null && desfaz.valores[1] === 111 && desfaz.valores[2] === diaComImagem, '(e) imagem e texto falham: desfaz a marca (volta ao valor de antes), para ser tentada outra vez');
  }

  // (f) Alternância e rotação ao longo de 2 × N + 2 dias.
  {
    const vistas = [];
    let anterior = null;
    let alterna = true;
    let gravacoesNovas = false;
    for (let n = base; n < base + 2 * N + 2; n++) {
      const data = dataDoNumero(n);
      const { pedidos, db } = await correr(worker, data);
      const p = pedidos[0];
      const texto = p.corpo.text || p.corpo.caption;
      const curiosidade = texto.startsWith('🍇 Sabias que…\n');
      if (anterior !== null && anterior === curiosidade) alterna = false;
      anterior = curiosidade;
      if (curiosidade) vistas.push(CURIOSIDADES.findIndex((c) => textoCuriosidade(c) === texto));
      else verificar(texto === FRASES[diaSemana(data) - 1], `(f) ${data}: a frase fixa do dia da semana`);
      if (db.sql.some((s) => /^(INSERT|UPDATE|DELETE)/i.test(s) && !/^UPDATE utilizadores SET ultimo_aviso_dia = \? WHERE chat_id = \?$/.test(s))) gravacoesNovas = true;
    }
    verificar(alterna, '(f) os dias alternam entre frase e curiosidade');
    const primeiras = vistas.slice(0, N);
    verificar(new Set(primeiras).size === N && !primeiras.includes(-1), `(f) em ${2 * N} dias saem as ${N} curiosidades, cada uma uma vez`);
    verificar(primeiras.every((v, i) => i === 0 || v === (primeiras[i - 1] + 1) % N), '(f) avança uma curiosidade por dia de curiosidade');
    verificar(vistas[N] === vistas[0], '(f) depois de todas, recomeça pela mesma ordem');
    verificar(!gravacoesNovas, '(f) só grava ultimo_aviso_dia (nada novo na D1)');
  }

  // (h) D9: janela das 10:00 às 11:59, quem nunca recebeu primeiro e depois ao acaso, e marcar ANTES de enviar
  {
    const [h11] = [`${diaPar}T11:30:00Z`, `${diaPar}T10:30:00Z`].filter((iso) =>
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', hour: '2-digit', hourCycle: 'h23' }).format(new DateReal(iso)) === '11');
    const r11 = await correr(worker, diaPar, { iso: h11 });
    verificar(r11.pedidos.length === 1, '(h) às 11h de Lisboa ainda envia (janela das 10:00 às 11:59)');
    const [h12] = [`${diaPar}T12:05:00Z`, `${diaPar}T11:05:00Z`].filter((iso) =>
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', hour: '2-digit', hourCycle: 'h23' }).format(new DateReal(iso)) === '12');
    const r12 = await correr(worker, diaPar, { iso: h12 });
    verificar(r12.pedidos.length === 0 && r12.db.selects === 0, '(h) às 12h já não faz nada');
    const [h9] = [`${diaPar}T09:55:00Z`, `${diaPar}T08:55:00Z`].filter((iso) =>
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', hour: '2-digit', hourCycle: 'h23' }).format(new DateReal(iso)) === '09');
    const r9 = await correr(worker, diaPar, { iso: h9 });
    verificar(r9.pedidos.length === 0 && r9.db.selects === 0, '(h) às 9h ainda não faz nada');

    const chatIds = [201, 202, 203];
    const { pedidos, db } = await correr(worker, diaPar, { chatIds });
    const select = db.sql.find((x) => /^SELECT/.test(x));
    verificar(/ORDER BY ultimo_aviso_dia NULLS FIRST, random\(\) LIMIT \?$/.test(select || ''), '(h) procura quem nunca recebeu primeiro e depois ao acaso: ' + select);
    const marca = db.batches[0];
    verificar(marca && marca.pedidosAntes === 0 && marca.length === 3 && marca.every((i, k) => /^UPDATE utilizadores SET ultimo_aviso_dia = \? WHERE chat_id = \?$/.test(i.sql) && i.valores[0] === diaPar && i.valores[1] === chatIds[k]),
      '(h) marca as 3 pessoas ANTES do primeiro envio ao Telegram');
    verificar(pedidos.length === 3 && db.batches.length === 1, '(h) tudo enviado: não há mais nada a gravar depois');
  }
  {
    // A marcação falha: não envia a ninguém (para nunca enviar sem ter marcado).
    fixarRelogio(dezHorasLisboa(diaPar));
    const pedidos = simularTelegram();
    const DB = criarDB([301, 302]);
    DB.batch = async () => { throw new Error('D1 em baixo'); };
    const consola = console.error;
    console.error = () => {};
    try { await worker.scheduled({}, { BOT_TOKEN: 't', WEBHOOK_SECRET: 'x', DB }, {}); } finally { console.error = consola; globalThis.Date = DateReal; }
    verificar(pedidos.length === 0, '(h) se a marcação falhar, não envia nada');
  }

  // (g) o botão do aviso abre a Mini App; os do canal continuam a ser ligações
  {
    const fs = require('fs');
    const fonte = fs.readFileSync(path.join(RAIZ, 'bot', 'src', 'index.js'), 'utf8');
    const cname = fs.readFileSync(path.join(RAIZ, 'CNAME'), 'utf8').trim();
    verificar(BOTAO[0][0].web_app.url === 'https://' + cname + '/', '(g) o web_app aponta para o endereço do jogo (o CNAME, ' + cname + ')');
    const curiosidade = (/const BOTOES_CURIOSIDADE = ([^\n]*);/.exec(fonte) || [])[1] || '';
    verificar(/web_app: \{ url: URL_MINI_APP \}/.test(curiosidade) && !/\burl: URL_JOGAR|t\.me/.test(curiosidade), '(g) BOTOES_CURIOSIDADE usa web_app, nunca a ligação t.me');
    const canal = (/const BOTOES_CANAL = \[([\s\S]*?)\n\];/.exec(fonte) || [])[1] || '';
    verificar(/\{ text: "Jogar", url: URL_JOGAR \}/.test(canal) && /\{ text: "GitHub", url: "https:\/\/github\.com\/quinta-yoshicat" \}/.test(canal) && !/web_app/.test(canal), '(g) BOTOES_CANAL continua com as duas ligações (url), sem web_app');
    verificar(/const URL_JOGAR = "https:\/\/t\.me\/YoshiCatQuintaBot";/.test(fonte), '(g) o «Jogar» do canal continua a ser a ligação ao bot');
  }

  // Formato das curiosidades: 3 linhas, a frase com até 200 letras.
  for (const c of CURIOSIDADES) {
    const linhas = textoCuriosidade(c).split('\n');
    verificar(linhas.length === 3 && c.texto.length <= 200 && c.texto.length > 0, `formato da curiosidade ${c.id}`);
  }

  if (falhas) {
    console.log(`${falhas} verificação(ões) falharam.`);
    process.exit(1);
  }
  console.log('OK');
})().catch((erro) => {
  console.log('ERRO: ' + (erro && erro.stack || erro));
  process.exit(1);
});
