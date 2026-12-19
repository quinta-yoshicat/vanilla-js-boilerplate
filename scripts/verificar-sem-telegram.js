#!/usr/bin/env node
// Sem o script do Telegram (sem rede, bloqueado, ou o jogo aberto num browser normal) o jogo não pode
// ficar em branco: js/state.js usa o Telegram.WebApp real se existir e, senão, um objeto de reserva
// (tgDeReserva()) que não faz nada e nunca rebenta. Só LÊ index.html, js/ e dados/ e corre-os em vm,
// pela ordem do index.html (com o js/main.js inteiro), num DOM falso que aceita tudo: nunca toca em
// browser, Telegram nem conta real.
//
// Prova:
//  (a) SEM window.Telegram: todos os scripts (state.js, nuvem.js, ..., main.js) carregam sem exceção, e o
//      arranque (DOMContentLoaded, load) também; a chave do save é a de sempre ('yoshicat_quinta_state_v2');
//      a nuvem fica «sem nuvem» (nunca erro de leitura); o tg de reserva responde a tudo sem rebentar;
//  (b) com window.Telegram mas SEM WebApp: o mesmo (usa a reserva);
//  (c) COM um Telegram falso com user.id: usa esse WebApp (não a reserva) e a chave é 'yoshicat_quinta_state_v2_u<ID>';
//  (d) o index.html mantém o script do Telegram antes do js/state.js, sem defer nem async.
// No fim, desfaz a correção numa cópia de js/state.js e confirma que (a) falha sem ela.
//
// Uso: node scripts/verificar-sem-telegram.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const BASE = 'yoshicat_quinta_state_v2';
const INDEX = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');

let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

// Os scripts locais do index.html, pela ordem em que o browser os corre.
const SCRIPTS = [];
INDEX.replace(/<script src="((?:js|dados)\/[^"?]+\.js)(?:\?v=\d+)?"><\/script>/g, function (_, f) { SCRIPTS.push(f); return _; });

// Um "coringa": serve de elemento do DOM, de estilo, de lista de classes, etc. Qualquer propriedade
// lida devolve o que lá se guardou ou outro coringa; chamado, devolve outro coringa; como texto é ''.
function coringa() {
  const guardado = {};
  const alvo = function () {};
  return new Proxy(alvo, {
    get: function (t, k) {
      if (k === Symbol.toPrimitive) return function (dica) { return dica === 'number' ? 0 : ''; };
      if (k === Symbol.iterator) return function () { return [][Symbol.iterator](); };
      if (k === 'then') return undefined; // não é uma Promise
      if (k === 'length') return 0;
      if (k === 'toString' || k === 'valueOf') return function () { return ''; };
      if (k === 'querySelectorAll' || k === 'getElementsByClassName' || k === 'getElementsByTagName') return function () { return []; };
      if (k === 'contains') return function () { return false; };
      if (k === 'getBoundingClientRect') return function () { return { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0, x: 0, y: 0 }; };
      if (Object.prototype.hasOwnProperty.call(guardado, k)) return guardado[k];
      if (typeof k === 'symbol') return undefined;
      guardado[k] = coringa();
      return guardado[k];
    },
    set: function (t, k, v) { guardado[k] = v; return true; },
    has: function () { return true; },
    apply: function () { return coringa(); },
    construct: function () { return coringa(); }
  });
}

// Abre o jogo. telegram: undefined (sem window.Telegram), ou o objeto a pôr em window.Telegram.
// fonteState: texto alternativo de js/state.js (para a prova de que o teste falha sem a correção).
function abrirJogo(telegram, fonteState) {
  const ls = {};
  const erros = [];
  const ouvintes = {};
  const avisos = { alert: 0 };
  let proximoId = 1;
  const sb = {
    console: { log() {}, info() {}, debug() {}, warn() {}, error() {} },
    localStorage: {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(ls, k) ? ls[k] : null; },
      setItem: function (k, v) { ls[k] = String(v); },
      removeItem: function (k) { delete ls[k]; },
      key: function () { return null; },
      get length() { return 0; }
    },
    sessionStorage: { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} },
    location: { search: '', hash: '', href: 'https://yoshicat.app/', pathname: '/', origin: 'https://yoshicat.app', reload: function () {} },
    history: { pushState: function () {}, replaceState: function () {}, back: function () {} },
    navigator: { language: 'pt-PT', languages: ['pt-PT'], userAgent: 'teste', vibrate: function () { return false; }, onLine: true },
    URLSearchParams: URLSearchParams, URL: URL, TextEncoder: TextEncoder, TextDecoder: TextDecoder,
    setTimeout: function () { return proximoId++; }, clearTimeout: function () {},
    setInterval: function () { return proximoId++; }, clearInterval: function () {},
    requestAnimationFrame: function () { return proximoId++; }, cancelAnimationFrame: function () {},
    performance: { now: function () { return 0; } },
    matchMedia: function () { return { matches: false, addEventListener: function () {}, removeEventListener: function () {}, addListener: function () {} }; },
    getComputedStyle: function () { return coringa(); },
    fetch: function () { return new Promise(function () {}); },
    Image: function () { return coringa(); },
    Audio: function () { return coringa(); },
    ResizeObserver: function () { return coringa(); },
    IntersectionObserver: function () { return coringa(); },
    MutationObserver: function () { return coringa(); },
    CustomEvent: function (tipo) { this.type = tipo; },
    Event: function (tipo) { this.type = tipo; },
    alert: function () { avisos.alert += 1; },
    confirm: function () { return false; },
    innerWidth: 390, innerHeight: 844, devicePixelRatio: 2, scrollY: 0,
    scrollTo: function () {}, open: function () { return null; },
    document: null
  };
  sb.document = new Proxy({
    readyState: 'loading',
    visibilityState: 'visible',
    hidden: false,
    documentElement: coringa(),
    body: coringa(),
    head: coringa(),
    activeElement: null,
    fonts: { ready: new Promise(function () {}), load: function () { return new Promise(function () {}); }, check: function () { return true; }, addEventListener: function () {} },
    addEventListener: function (tipo, fn) { (ouvintes['d:' + tipo] = ouvintes['d:' + tipo] || []).push(fn); },
    removeEventListener: function () {},
    getElementById: function () { return coringa(); },
    querySelector: function () { return coringa(); },
    querySelectorAll: function () { return []; },
    getElementsByClassName: function () { return []; },
    getElementsByTagName: function () { return []; },
    createElement: function () { return coringa(); },
    createElementNS: function () { return coringa(); },
    createTextNode: function () { return coringa(); },
    createDocumentFragment: function () { return coringa(); }
  }, {
    get: function (t, k) { if (k in t) return t[k]; if (typeof k === 'symbol') return undefined; t[k] = coringa(); return t[k]; },
    set: function (t, k, v) { t[k] = v; return true; }
  });
  sb.window = sb;
  sb.self = sb;
  sb.globalThis = sb;
  sb.addEventListener = function (tipo, fn) { (ouvintes['w:' + tipo] = ouvintes['w:' + tipo] || []).push(fn); };
  sb.removeEventListener = function () {};
  if (telegram !== undefined) sb.Telegram = telegram;
  const cx = vm.createContext(sb);

  function correr(nome, codigo) {
    try { vm.runInContext(codigo, cx, { filename: nome }); } catch (e) { erros.push(nome + ': ' + (e && e.message)); }
  }
  SCRIPTS.forEach(function (f) {
    const codigo = (f === 'js/state.js' && fonteState !== undefined) ? fonteState : fs.readFileSync(path.join(RAIZ, f), 'utf8');
    correr(f, codigo);
  });
  // O arranque: o que o jogo deixou para quando a página acaba de carregar.
  ['d:DOMContentLoaded', 'w:DOMContentLoaded', 'w:load'].forEach(function (k) {
    (ouvintes[k] || []).forEach(function (fn) {
      try { fn.call(sb, { type: k.slice(2) }); } catch (e) { erros.push(k + ': ' + (e && e.message)); }
    });
  });
  return {
    erros: erros,
    ls: ls,
    avisos: avisos,
    ev: function (codigo) { return vm.runInContext(codigo, cx); }
  };
}

// (d) o index.html: o script do Telegram vem antes do js/state.js, sem defer nem async.
{
  const tag = INDEX.match(/<script[^>]*telegram-web-app\.js[^>]*><\/script>/);
  ok(!!tag && !/\b(defer|async)\b/.test(tag[0]), '(d) o script do Telegram devia ficar sem defer nem async: ' + (tag && tag[0]));
  ok(tag && INDEX.indexOf(tag[0]) < INDEX.indexOf('js/state.js'), '(d) o script do Telegram devia vir antes do js/state.js');
  ok(SCRIPTS[0] === 'js/state.js' && SCRIPTS[SCRIPTS.length - 1] === 'js/main.js' && SCRIPTS.length > 40, '(d) premissa: os scripts do index.html vão do state.js ao main.js (' + SCRIPTS.length + ')');
}

// Verificações de um jogo aberto sem Telegram utilizável (sem window.Telegram ou sem WebApp).
function semTelegram(rotulo, j) {
  ok(j.erros.length === 0, rotulo + ': o jogo devia arrancar sem exceções, deu: ' + j.erros.slice(0, 3).join(' | '));
  if (j.erros.length) return;
  ok(j.ev('STORAGE_KEY') === BASE && j.ev('chaveDoSaveLocal()') === BASE, rotulo + ': a chave do save devia ser a de sempre: ' + j.ev('STORAGE_KEY'));
  ok(j.ev('typeof tg === "object" && tg !== null && tg.CloudStorage === undefined'), rotulo + ': o tg de reserva não devia ter CloudStorage');
  ok(j.ev('nuvemStorage()') === null, rotulo + ': sem Telegram não devia haver nuvem');
  ok(j.ev('arranque.respondeu') === true && j.ev('arranque.ganhou') === 'sem nuvem' && j.ev('arranque.nuvemErro') === false, rotulo + ': a nuvem devia ficar «sem nuvem» (não erro): ' + j.ev('arranque.ganhou'));
  ok(j.ev('nuvemDiag.origem') === 'sem nuvem' && j.ev('arranque.nuvemEstatus') !== 'erro', rotulo + ': o diagnóstico devia dizer «sem nuvem»: ' + j.ev('nuvemDiag.origem'));
  ok(j.ev('nuvemPodeEnviar()') === true && j.ev('nuvemStorageParaApagar()') === null, rotulo + ': sem nuvem: pode gravar no aparelho e não há nuvem para apagar');
  // O tg de reserva responde a tudo o que o jogo usa, sem rebentar.
  let rebentou = null;
  try {
    j.ev(`
      tg.ready(); tg.expand(); tg.close(); tg.disableVerticalSwipes(); tg.openTelegramLink('https://t.me/x');
      tg.onEvent('x', function () {}); tg.offEvent('x', function () {});
      tg.HapticFeedback.impactOccurred('light'); tg.HapticFeedback.notificationOccurred('success'); tg.HapticFeedback.selectionChanged();
      tg.BackButton.show(); tg.BackButton.hide(); tg.BackButton.onClick(function () {}); tg.BackButton.offClick(function () {});
      var _alertCb = false, _confirmCb = null;
      tg.showAlert('olá', function () { _alertCb = true; });
      tg.showConfirm('sim?', function (r) { _confirmCb = r; });
      vibrar('sucesso'); vibrar('erro'); vibrar('leve');
      showMessage('teste');
    `);
  } catch (e) { rebentou = String(e && e.message); }
  ok(rebentou === null, rotulo + ': o tg de reserva rebentou: ' + rebentou);
  ok(j.ev('_alertCb') === true && j.ev('_confirmCb') === false, rotulo + ': showAlert/showConfirm de reserva deviam chamar o callback (confirm = false)');
  ok(j.ev("tg.isVersionAtLeast('6.1')") === false && j.ev('tg.initData') === '' && j.ev('JSON.stringify(tg.initDataUnsafe)') === '{}' &&
     j.ev('tg.platform') === 'unknown' && j.ev('tg.version') === '0' && j.ev('typeof tg.colorScheme') === 'string' && j.ev('JSON.stringify(tg.themeParams)') === '{}',
     rotulo + ': os campos do tg de reserva');
  // Sem window.alert, o showAlert de reserva também não rebenta.
  let semAlert = null;
  try { j.ev('(function () { var a = window.alert; window.alert = undefined; try { tg.showAlert("x"); tg.showConfirm("y", function () {}); } finally { window.alert = a; } })();'); } catch (e) { semAlert = String(e && e.message); }
  ok(semAlert === null, rotulo + ': sem window.alert o tg de reserva rebentou: ' + semAlert);
}

// (a) sem window.Telegram
const semTg = abrirJogo(undefined);
semTelegram('(a) sem window.Telegram', semTg);

// (b) window.Telegram sem WebApp
semTelegram('(b) window.Telegram sem WebApp', abrirJogo({}));

// (c) com um Telegram falso com user.id: usa esse WebApp e a chave _u<ID>.
{
  const ID = 123456789;
  const webapp = {
    initData: 'x', initDataUnsafe: { user: { id: ID } }, platform: 'android', version: '8.0',
    isVersionAtLeast: function () { return true; },
    ready: function () { webapp._pronto = true; }, expand: function () {}, disableVerticalSwipes: function () {},
    showAlert: function () {}, openTelegramLink: function () {},
    HapticFeedback: { impactOccurred: function () {}, notificationOccurred: function () {} },
    BackButton: { show: function () {}, hide: function () {}, onClick: function () {} },
    CloudStorage: {
      getItem: function (k, cb) { cb(null, ''); }, getItems: function (ks, cb) { cb(null, {}); },
      setItem: function (k, v, cb) { if (cb) cb(null, true); }, removeItems: function (ks, cb) { if (cb) cb(null, true); },
      getKeys: function (cb) { cb(null, []); }
    }
  };
  const j = abrirJogo({ WebApp: webapp });
  ok(j.erros.length === 0, '(c) com Telegram o jogo devia arrancar sem exceções, deu: ' + j.erros.slice(0, 3).join(' | '));
  if (!j.erros.length) {
    ok(j.ev('tg === window.Telegram.WebApp'), '(c) devia usar o WebApp real, não a reserva');
    ok(webapp._pronto === true, '(c) o main.js devia chamar tg.ready() do WebApp real');
    ok(j.ev('STORAGE_KEY') === BASE + '_u' + ID && j.ev('chaveDoSaveLocal()') === BASE + '_u' + ID, '(c) a chave devia ser _u<ID>: ' + j.ev('STORAGE_KEY'));
    ok(j.ev('nuvemStorage() === tg.CloudStorage'), '(c) com Telegram e utilizador devia usar o CloudStorage');
  }
  // Telegram sem "user": a chave de sempre (como antes).
  const j2 = abrirJogo({ WebApp: { initDataUnsafe: {}, ready: function () {}, expand: function () {} } });
  ok(j2.erros.length === 0 && j2.ev('STORAGE_KEY') === BASE, '(c) Telegram sem "user": a chave devia ser a de sempre: ' + (j2.erros[0] || j2.ev('STORAGE_KEY')));
}

// Prova de que o teste apanha a falta da correção: com a linha antiga, sem Telegram o jogo rebenta logo no state.js.
{
  const fonte = fs.readFileSync(path.join(RAIZ, 'js', 'state.js'), 'utf8');
  const linha = 'const tg = (window.Telegram && window.Telegram.WebApp) || tgDeReserva();';
  ok(fonte.indexOf(linha) !== -1, 'premissa: js/state.js devia ter a linha do tg com a reserva');
  const sem = fonte.replace(linha, 'const tg = window.Telegram.WebApp;');
  const j = abrirJogo(undefined, sem);
  ok(j.erros.length > 0 && /^js\/state\.js: /.test(j.erros[0]), '(prova) sem a correção, o jogo sem Telegram devia rebentar no state.js: ' + (j.erros[0] || 'não rebentou'));
  const j2 = abrirJogo({}, sem);
  ok(j2.erros.length > 0, '(prova) sem a correção, window.Telegram sem WebApp devia rebentar');
}

console.log(falhas === 0 ? 'OK' : falhas + ' FALHA(S)');
process.exit(falhas === 0 ? 0 : 1);
