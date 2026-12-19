#!/usr/bin/env node
// «Gravar sem rebentar»: com o localStorage cheio, em modo privado ou bloqueado, localStorage.setItem lança erro;
// o showAlert do Telegram também pode lançar (ex.: já há outro aviso aberto). Em nenhum destes casos o jogo pode
// rebentar: continua com o estado em memória, sem mensagens novas. E o som de ambiente não acumula memória: só o
// último ambiente descodificado fica na cache (js/som.js). Só LÊ index.html, js/ e dados/ e corre-os em vm, pela
// ordem do index.html (com o js/main.js inteiro), num DOM falso que aceita tudo: nunca toca em browser, Telegram
// nem conta real.
//
// Prova:
//  (a) arranque com um save antigo (avaliarJogadorAntigo() grava logo no state.js) e setItem a lançar: sem exceção;
//  (b) saveState() depois de uma ação, com setItem a lançar: não rebenta e o estado fica em memória;
//  (c) a nuvem ganha ao abrir (js/nuvem.js grava o estado adotado no aparelho) com setItem a lançar: sem exceção, o
//      jogo fica com o progresso da nuvem e o resto da sincronização corre (jogador antigo reconhecido);
//  (d) a releitura ao voltar ao jogo adota a nuvem (nuvemAplicarReleitura) com setItem a lançar: não rebenta;
//  (e) showMessage() no Telegram com tg.showAlert a lançar: não rebenta e mostra pelo alert do browser; se até o
//      alert lançar, também não rebenta;
//  (f) som: ao mudar de som de ambiente, o anterior sai da cache (fica só o atual); os sons curtos ficam; voltar ao
//      mesmo ambiente não o descarrega outra vez.
// No fim, desfaz cada correção numa cópia (6 mutações) e confirma que alguma prova falha.
//
// Uso: node scripts/verificar-gravar-sem-rebentar.js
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

// Abre o jogo. opcoes: telegram (objeto a pôr em window.Telegram; sem ele, fora do Telegram), lsLanca (o setItem
// do localStorage lança erro, como com a memória cheia ou em modo privado), guardado ({ chave: texto } já no
// aparelho), audio (AudioContext e fetch falsos para o som), fontes ({ 'js/x.js': texto } para trocar um ficheiro).
function abrirJogo(opcoes) {
  const telegram = opcoes.telegram;
  const ls = Object.assign({}, opcoes.guardado || {});
  const gravacoes = { tentadas: 0 };
  const erros = [];
  const ouvintes = {};
  const avisos = { alert: 0 };
  let proximoId = 1;
  const sb = {
    console: { log() {}, info() {}, debug() {}, warn() {}, error() {} },
    localStorage: {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(ls, k) ? ls[k] : null; },
      setItem: function (k, v) { gravacoes.tentadas += 1; if (opcoes.lsLanca) throw new Error('QuotaExceededError'); ls[k] = String(v); },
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
  if (opcoes.audio) Object.assign(sb, opcoes.audio);
  const cx = vm.createContext(sb);

  function correr(nome, codigo) {
    try { vm.runInContext(codigo, cx, { filename: nome }); } catch (e) { erros.push(nome + ': ' + (e && e.message)); }
  }
  SCRIPTS.forEach(function (f) {
    const codigo = (opcoes.fontes && opcoes.fontes[f] !== undefined) ? opcoes.fontes[f] : fs.readFileSync(path.join(RAIZ, f), 'utf8');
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
    gravacoes: gravacoes,
    sb: sb,
    avisos: avisos,
    ev: function (codigo) { return vm.runInContext(codigo, cx); }
  };
}

const ID = 424242;
const SAVE_ANTIGO = JSON.stringify({ reputacao: 500, uvas: 10, gotas: 3, ultimaGravacaoEm: 1000 });

// Telegram falso com utilizador e uma nuvem (CloudStorage) que responde logo, com o estado dado (ou vazia).
function telegramFalso(estadoNuvem, extra) {
  const dados = {};
  if (estadoNuvem) { dados.yc_state_meta = JSON.stringify({ partes: 1, atualizadoEm: estadoNuvem.ultimaGravacaoEm }); dados.yc_state_parte_0 = JSON.stringify(estadoNuvem); }
  const webapp = Object.assign({
    initData: 'x', initDataUnsafe: { user: { id: ID } }, platform: 'android', version: '8.0',
    isVersionAtLeast: function () { return true; },
    ready: function () {}, expand: function () {}, disableVerticalSwipes: function () {}, openTelegramLink: function () {},
    showAlert: function () {},
    HapticFeedback: { impactOccurred: function () {}, notificationOccurred: function () {} },
    BackButton: { show: function () {}, hide: function () {}, onClick: function () {} },
    CloudStorage: {
      getItem: function (k, cb) { cb(null, Object.prototype.hasOwnProperty.call(dados, k) ? dados[k] : ''); },
      getItems: function (ks, cb) { const r = {}; ks.forEach(function (k) { r[k] = dados[k] || ''; }); cb(null, r); },
      setItem: function (k, v, cb) { dados[k] = v; if (cb) cb(null, true); },
      removeItems: function (ks, cb) { ks.forEach(function (k) { delete dados[k]; }); if (cb) cb(null, true); },
      getKeys: function (cb) { cb(null, Object.keys(dados)); }
    }
  }, extra || {});
  return { WebApp: webapp };
}

// Web Audio e fetch falsos: cada ficheiro descodificado é um "buffer" com o nome do ficheiro.
function audioFalso(registo) {
  const no = function () { return { connect: function () {}, disconnect: function () {} }; };
  const ganho = function () { const n = no(); n.gain = { value: 1, setValueAtTime: function () {}, linearRampToValueAtTime: function () {}, cancelScheduledValues: function () {} }; return n; };
  function AudioContext() {
    this.state = 'running'; this.currentTime = 0; this.sampleRate = 48000; this.destination = no();
    this.createGain = ganho;
    this.createBufferSource = function () { const n = no(); n.start = function () {}; n.stop = function () {}; return n; };
    this.createBuffer = function () { return { getChannelData: function () { return new Float32Array(1); } }; };
    this.createBiquadFilter = function () { const n = no(); n.frequency = { value: 0 }; n.Q = { value: 0 }; return n; };
    this.createOscillator = function () { const n = no(); n.frequency = { value: 0, setValueAtTime: function () {}, exponentialRampToValueAtTime: function () {}, linearRampToValueAtTime: function () {} }; n.start = function () {}; n.stop = function () {}; return n; };
    this.decodeAudioData = function (dados) { return Promise.resolve({ ficheiro: dados.ficheiro }); };
    this.resume = function () { return Promise.resolve(); };
    this.suspend = function () { return Promise.resolve(); };
  }
  return {
    AudioContext: AudioContext,
    fetch: function (caminho) {
      registo.push(caminho);
      return Promise.resolve({ arrayBuffer: function () { return Promise.resolve({ ficheiro: caminho }); } });
    }
  };
}
const esperar = function () { return new Promise(function (r) { setImmediate(r); }); };

// Corre todas as provas com as fontes dadas ({ 'js/x.js': texto } troca ficheiros). Devolve a lista de falhas.
async function provas(fontes) {
  const mal = [];
  const v = function (cond, msg) { if (!cond) mal.push(msg); };

  // (a) arranque com setItem a lançar e um save antigo (o state.js grava logo, em avaliarJogadorAntigo()).
  const a = abrirJogo({ lsLanca: true, guardado: { [BASE]: SAVE_ANTIGO }, fontes: fontes });
  v(a.erros.length === 0, '(a) o arranque com o localStorage cheio devia correr sem exceção: ' + a.erros.slice(0, 2).join(' | '));
  if (!a.erros.length) {
    v(a.gravacoes.tentadas > 0, '(a) premissa: o arranque devia tentar gravar');
    v(a.ev('state.reputacao') === 500 && a.ev('state.acesso.jogadorAntigo') === true, '(a) o save antigo devia ser lido e o jogador ficar antigo');
    // (b) uma ação depois: saveState não rebenta e o estado fica em memória.
    let rebentou = null;
    try { a.ev('state.uvas += 5; saveState(state);'); } catch (e) { rebentou = String(e && e.message); }
    v(rebentou === null, '(b) saveState com o localStorage cheio rebentou: ' + rebentou);
    v(a.ev('state.uvas') === 15, '(b) o estado devia continuar em memória');
    v(a.ev("localGravarSemRebentar('x', 'y')") === false, '(b) localGravarSemRebentar devia dizer que não gravou');
  }
  // Com o localStorage a funcionar, grava como antes.
  const a2 = abrirJogo({ guardado: { [BASE]: SAVE_ANTIGO }, fontes: fontes });
  if (!a2.erros.length) {
    a2.ev('state.uvas = 21; saveState(state);');
    v(JSON.parse(a2.ls[BASE]).uvas === 21, '(b) com o localStorage normal devia gravar no aparelho');
  } else v(false, '(b) o arranque normal rebentou: ' + a2.erros[0]);

  // (c) a nuvem ganha ao abrir (mais recente): o nuvem.js grava o estado adotado no aparelho.
  const c = abrirJogo({ lsLanca: true, telegram: telegramFalso({ reputacao: 900, uvas: 40, ultimaGravacaoEm: 5000 }), guardado: { [BASE + '_u' + ID]: SAVE_ANTIGO }, fontes: fontes });
  v(c.erros.length === 0, '(c) a nuvem adotada ao abrir com o localStorage cheio devia correr sem exceção: ' + c.erros.slice(0, 2).join(' | '));
  if (!c.erros.length) {
    v(c.ev('arranque.ganhou') === 'nuvem' && c.ev('state.reputacao') === 900, '(c) o jogo devia ficar com o progresso da nuvem: ' + c.ev('arranque.ganhou'));
    // O que vem depois da gravação no aparelho também corre (antes, o erro interrompia a sincronização a meio,
    // calado pelo nuvemLerEstado, e isto ficava por fazer): o jogador é reconhecido como antigo.
    v(c.ev('state.acesso.jogadorAntigo') === true, '(c) depois de adotar a nuvem devia reconhecer o jogador antigo (a sincronização não acabou)');
    // (d) a releitura ao voltar ao jogo também adota a nuvem e grava no aparelho.
    let rebentou = null;
    try { c.ev('nuvemAplicarReleitura({ reputacao: 1200, uvas: 50, ultimaGravacaoEm: 90000 });'); } catch (e) { rebentou = String(e && e.message); }
    v(rebentou === null, '(d) a releitura com o localStorage cheio rebentou: ' + rebentou);
    v(rebentou !== null || c.ev('state.reputacao') === 1200, '(d) a releitura devia adotar a nuvem');
  }

  // (e) showMessage no Telegram com tg.showAlert a lançar.
  const e = abrirJogo({ telegram: telegramFalso(null, { showAlert: function () { throw new Error('WebAppPopupOpened'); } }), fontes: fontes });
  v(e.erros.length === 0, '(e) premissa: o jogo devia abrir: ' + e.erros[0]);
  if (!e.erros.length) {
    let rebentou = null;
    try { e.ev("showMessage('olá');"); } catch (x) { rebentou = String(x && x.message); }
    v(rebentou === null, '(e) showMessage com o showAlert a lançar rebentou: ' + rebentou);
    v(e.avisos.alert === 1, '(e) devia mostrar a mensagem pelo alert do browser (' + e.avisos.alert + ')');
    e.sb.alert = function () { throw new Error('sem alert'); };
    rebentou = null;
    try { e.ev("showMessage('olá');"); } catch (x) { rebentou = String(x && x.message); }
    v(rebentou === null, '(e) com o showAlert e o alert a lançar, showMessage rebentou: ' + rebentou);
  }

  // (f) som: só o último ambiente fica na cache.
  const pedidos = [];
  const f = abrirJogo({ audio: audioFalso(pedidos), fontes: fontes });
  v(f.erros.length === 0, '(f) premissa: o jogo devia abrir: ' + f.erros[0]);
  if (!f.erros.length) {
    const A = 'assets/sons/vento_arvores_passaros.mp3', B = 'assets/sons/prado_grilos_ras.mp3', CURTO = 'assets/sons/chizo_ladrar.mp3';
    const naCache = function () { return JSON.parse(f.ev('JSON.stringify(Object.keys(somFicheirosCache).sort())')); };
    f.ev('state.som = true; somCriarContextoSePreciso();');
    f.ev("tocarSomFicheiro('" + CURTO + "', 0.7);"); await esperar();
    f.ev("iniciarSomAmbiente('" + A + "', 0.4);"); await esperar();
    v(naCache().indexOf(A) !== -1, '(f) premissa: o ambiente A devia estar na cache');
    f.ev("iniciarSomAmbiente('" + B + "', 0.4);"); await esperar();
    v(naCache().indexOf(A) === -1 && naCache().indexOf(B) !== -1, '(f) ao mudar de ambiente o anterior devia sair da cache: ' + naCache().join(', '));
    v(naCache().indexOf(CURTO) !== -1, '(f) os sons curtos deviam ficar na cache');
    const antes = pedidos.length;
    f.ev('pararSomAmbiente(true);'); f.ev("iniciarSomAmbiente('" + B + "', 0.4);"); await esperar();
    v(pedidos.length === antes, '(f) voltar ao mesmo ambiente não o devia descarregar outra vez');
    v(f.ev('somFonteAmbiente') !== null, '(f) o ambiente devia estar a tocar');
  }
  return mal;
}

(async function () {
  // (d2) o index.html: os ficheiros mexidos continuam a ser carregados (premissa do ambiente).
  ok(['js/state.js', 'js/som.js', 'js/nuvem.js', 'js/main.js'].every(function (x) { return SCRIPTS.indexOf(x) !== -1; }), 'premissa: o index.html devia carregar state.js, som.js, nuvem.js e main.js');

  const resultado = await provas();
  resultado.forEach(function (m) { ok(false, m); });

  // Cada correção desfeita numa cópia tem de fazer falhar pelo menos uma prova.
  const ler = function (f) { return fs.readFileSync(path.join(RAIZ, f), 'utf8'); };
  const MUTACOES = [
    ['saveState sem proteção', 'js/state.js', '  localGravarSemRebentar(STORAGE_KEY, JSON.stringify(s));', '  localStorage.setItem(STORAGE_KEY, JSON.stringify(s));'],
    ['avaliarJogadorAntigo sem proteção', 'js/state.js', '    localGravarSemRebentar(STORAGE_KEY, JSON.stringify(state));', '    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));'],
    ['nuvem ao abrir sem proteção', 'js/nuvem.js', '  localGravarSemRebentar(STORAGE_KEY, JSON.stringify(state));\n  // Só agora', '  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));\n  // Só agora'],
    ['releitura sem proteção', 'js/nuvem.js', '  localGravarSemRebentar(STORAGE_KEY, JSON.stringify(state));\n  if (typeof avaliarJogadorAntigo', '  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));\n  if (typeof avaliarJogadorAntigo'],
    ['showAlert sem try', 'js/main.js', "    try {\n      tg.showAlert(msg);\n    } catch (e) {\n      try { alert(msg); } catch (e2) { /* sem forma de mostrar: segue sem rebentar */ }\n    }", '    tg.showAlert(msg);'],
    ['ambiente anterior fica na cache', 'js/som.js', '  if (somAmbienteEmCache && somAmbienteEmCache !== caminho) delete somFicheirosCache[somAmbienteEmCache];\n', '']
  ];
  let apanhadas = 0;
  for (const m of MUTACOES) {
    const original = ler(m[1]);
    if (original.split(m[2]).length !== 2) { ok(false, 'mutação «' + m[0] + '»: não encontrei o texto em ' + m[1]); continue; }
    const r = await provas({ [m[1]]: original.replace(m[2], m[3]) });
    if (r.length > 0) apanhadas++;
    else ok(false, 'mutação «' + m[0] + '» não foi apanhada');
  }
  console.log(falhas === 0 ? 'OK (' + apanhadas + ' mutações apanhadas)' : falhas + ' FALHA(S)');
  process.exit(falhas === 0 ? 0 : 1);
})();
