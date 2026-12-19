#!/usr/bin/env node
// Os comandos do bot (bot/src/index.js, fetch) e a página GET, sem rede e sem Cloudflare: o fetch do Telegram e a base
// de dados D1 são simulados aqui (uma tabela utilizadores em memória, com o SQL que o Worker usa).
//
// Prova:
//  (a) /ligar regista a pessoa com os avisos ligados (e volta a ligá-los se já existia); a resposta diz «Feito!»;
//  (b) /estado diz «ligados» ou «desligados» e não grava nada; /ligar@nome_do_bot e /ESTADO também contam;
//  (c) /parar e /apagar apagam só o registo de quem escreveu (nunca o de outra pessoa);
//  (d) sem o segredo do webhook (ou com outro) o POST é recusado (403) e nada muda; só conversas privadas contam;
//  (e) um erro da base de dados dá a mensagem genérica de erro, sem dados;
//  (f) o GET (página de estado e reparação do webhook) só responde com ?chave= igual a CHAVE_PAGINA: sem chave, com outra
//      chave ou sem CHAVE_PAGINA configurada dá 404 e não chama o Telegram;
//  (g) quando o Telegram recusa uma resposta (sendMessage), o erro fica registado (código HTTP e descrição, sem chat_id nem texto).
//
// Uso: node scripts/verificar-bot-comandos.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const path = require('path');
const { pathToFileURL } = require('url');

const RAIZ = path.join(__dirname, '..');
const BOT = process.env.BOT_JS || path.join(RAIZ, 'bot', 'src', 'index.js');
let falhas = 0;
function ok(c, m) { if (!c) { falhas++; console.log('FALHA: ' + m); } }

// crypto.subtle.timingSafeEqual é da Cloudflare (Workers); no Node usa-se o equivalente do módulo crypto.
if (typeof globalThis.crypto.subtle.timingSafeEqual !== 'function') {
  const nodeCrypto = require('crypto');
  globalThis.crypto.subtle.timingSafeEqual = function (a, b) { return nodeCrypto.timingSafeEqual(Buffer.from(a), Buffer.from(b)); };
}

const SEGREDO = 'segredo-do-webhook';
const CHAVE = 'chave-da-pagina';

// D1 em memória: só o SQL que o Worker usa nos comandos.
function criarDB() {
  const linhas = new Map();
  const db = {
    linhas, escritas: 0, avariada: false,
    prepare(sql) {
      const i = { sql, v: [], bind(...v) { i.v = v; return i; },
        async run() {
          if (db.avariada) throw new Error('D1 em baixo');
          db.escritas++;
          if (/^INSERT INTO utilizadores/.test(sql)) {
            const l = linhas.get(i.v[0]) || { chat_id: i.v[0], ultimo_aviso_dia: null };
            l.avisos_ligados = 1; linhas.set(i.v[0], l);
          } else if (/^DELETE FROM utilizadores WHERE chat_id = \?$/.test(sql)) {
            linhas.delete(i.v[0]);
          } else throw new Error('SQL inesperado: ' + sql);
          return {};
        },
        async first() {
          if (db.avariada) throw new Error('D1 em baixo');
          if (!/^SELECT avisos_ligados FROM utilizadores WHERE chat_id = \?$/.test(sql)) throw new Error('SQL inesperado: ' + sql);
          return linhas.get(i.v[0]) || null;
        } };
      return i;
    }
  };
  return db;
}

function simularTelegram(estado) {
  const pedidos = [];
  globalThis.fetch = async (url, op) => {
    const metodo = String(url).split('/').pop();
    pedidos.push({ metodo, corpo: JSON.parse(op.body) });
    if (metodo === 'getWebhookInfo') return new Response(JSON.stringify({ ok: true, result: { url: 'https://bot.exemplo/' } }), { status: 200 });
    const s = estado || 200;
    return new Response(JSON.stringify(s === 200 ? { ok: true } : { ok: false, description: 'Bad Request: chat not found' }), { status: s });
  };
  return pedidos;
}

function mensagem(chatId, texto, tipo) {
  return { message: { message_id: 1, chat: { id: chatId, type: tipo || 'private' }, from: { id: chatId }, text: texto } };
}

(async () => {
  const worker = (await import(pathToFileURL(BOT).href)).default;
  const env = function (db, extra) { return Object.assign({ BOT_TOKEN: 't', WEBHOOK_SECRET: SEGREDO, CHAVE_PAGINA: CHAVE, DB: db }, extra || {}); };
  async function post(db, corpo, segredo, estadoTelegram, extra) {
    const pedidos = simularTelegram(estadoTelegram);
    const erros = [];
    const consola = console.error;
    console.error = (m) => erros.push(String(m));
    let r;
    try {
      r = await worker.fetch(new Request('https://bot.exemplo/', {
        method: 'POST', body: JSON.stringify(corpo),
        headers: Object.assign({ 'Content-Type': 'application/json' }, segredo === null ? {} : { 'X-Telegram-Bot-Api-Secret-Token': segredo === undefined ? SEGREDO : segredo })
      }), env(db, extra));
    } finally { console.error = consola; }
    const resposta = pedidos.filter((p) => p.metodo === 'sendMessage').map((p) => p.corpo.text)[0];
    return { status: r.status, resposta, pedidos, erros };
  }

  const db = criarDB();
  // (a) /ligar
  let r = await post(db, mensagem(111, '/ligar'));
  ok(r.status === 200 && /^Feito! Os avisos ficaram ligados/.test(r.resposta || ''), '(a) /ligar responde «Feito! Os avisos ficaram ligados…»');
  ok(db.linhas.get(111) && db.linhas.get(111).avisos_ligados === 1, '(a) /ligar regista a pessoa com os avisos ligados');
  await post(db, mensagem(222, '/ligar@YoshiCatQuintaBot'));
  ok(db.linhas.has(222), '(b) /ligar@nome_do_bot também conta');

  // (b) /estado
  const antes = db.escritas;
  r = await post(db, mensagem(111, '/estado'));
  ok(r.resposta === 'Os avisos estão ligados. Usa /parar para os desligar.', '(b) /estado com registo: ligados');
  r = await post(db, mensagem(333, '/ESTADO'));
  ok(r.resposta === 'Os avisos estão desligados. Usa /ligar para os ligar.', '(b) /estado sem registo: desligados');
  ok(db.escritas === antes, '(b) /estado não grava nada');

  // (c) /parar e /apagar
  r = await post(db, mensagem(111, '/parar'));
  ok(/^Feito! Os avisos ficaram desligados/.test(r.resposta || '') && !db.linhas.has(111) && db.linhas.has(222), '(c) /parar apaga só o registo de quem escreveu');
  r = await post(db, mensagem(222, '/apagar'));
  ok(/^Feito! Apaguei o teu registo/.test(r.resposta || '') && !db.linhas.has(222), '(c) /apagar apaga o registo');
  r = await post(db, mensagem(222, '/estado'));
  ok(r.resposta === 'Os avisos estão desligados. Usa /ligar para os ligar.', '(c) depois de /apagar, /estado diz desligados');
  await post(db, mensagem(444, '/ligar'));
  await post(db, mensagem(444, '/ligar'));
  ok(db.linhas.size === 1 && db.linhas.get(444).avisos_ligados === 1, '(a) /ligar duas vezes não duplica');

  // (d) segredo e tipo de conversa
  for (const s of [null, 'outro']) {
    const n = db.escritas;
    r = await post(db, mensagem(555, '/ligar'), s);
    ok(r.status === 403 && r.pedidos.length === 0 && db.escritas === n && !db.linhas.has(555), '(d) POST sem o segredo certo (' + s + '): 403 e nada muda');
  }
  r = await post(db, mensagem(-100, '/ligar', 'group'));
  ok(r.status === 200 && !db.linhas.has(-100) && r.pedidos.length === 0, '(d) mensagens de grupos não contam');

  // (e) base de dados em baixo
  db.avariada = true;
  r = await post(db, mensagem(444, '/parar'));
  ok(/erro|Erro|tenta/i.test(r.resposta || '') && r.resposta.indexOf('444') === -1 && db.linhas.has(444), '(e) erro na D1: mensagem genérica e nada apagado');
  db.avariada = false;

  // (f) GET com ?chave=
  async function get(q, extra) {
    const pedidos = simularTelegram();
    const resp = await worker.fetch(new Request('https://bot.exemplo/' + q, { method: 'GET' }), env(criarDB(), extra));
    return { status: resp.status, texto: await resp.text(), pedidos };
  }
  let g = await get('');
  ok(g.status === 404 && g.pedidos.length === 0, '(f) GET sem chave: 404 e não chama o Telegram');
  g = await get('?chave=errada');
  ok(g.status === 404 && g.pedidos.length === 0, '(f) GET com outra chave: 404');
  g = await get('?chave=' + CHAVE, { CHAVE_PAGINA: undefined });
  ok(g.status === 404 && g.pedidos.length === 0, '(f) GET sem CHAVE_PAGINA configurada: 404');
  g = await get('?chave=' + CHAVE);
  ok(g.status === 200 && /^YoshiCat bot ativo\. Webhook: /.test(g.texto) && g.pedidos.some((p) => p.metodo === 'getWebhookInfo'), '(f) GET com a chave certa mostra o estado do webhook');
  ok(g.pedidos.every((p) => JSON.stringify(p.corpo).indexOf(CHAVE) === -1), '(f) a chave nunca vai para o Telegram (nem no endereço do webhook)');

  // (g) erros do enviarMensagem
  r = await post(db, mensagem(666, '/estado'), undefined, 400);
  ok(r.erros.some((e) => /sendMessage, HTTP 400/.test(e) && /chat not found/.test(e)), '(g) o Telegram recusa a resposta: o erro fica registado (' + r.erros.join(' | ') + ')');
  ok(r.erros.every((e) => e.indexOf('666') === -1 && e.indexOf('desligados') === -1), '(g) o registo não leva o chat_id nem o texto');

  if (falhas) { console.log(falhas + ' falha(s)'); process.exit(1); }
  console.log('OK');
})();
