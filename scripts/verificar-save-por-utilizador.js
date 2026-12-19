#!/usr/bin/env node
// O save local é POR UTILIZADOR do Telegram (STORAGE_KEY em js/state.js). No Telegram o localStorage é do
// telemóvel e não da conta: duas contas no mesmo aparelho partilhavam o save, e a conta nova copiava o da outra
// para a nuvem dela. Só LÊ js/ e corre-os num ambiente simulado (vm) com um utilizador do Telegram e uma nuvem
// (CloudStorage) falsos em memória, uma por conta: nunca toca em browser, Telegram nem conta real.
//
// Prova:
//  (a) a chave: com id inteiro > 0 é 'yoshicat_quinta_state_v2_u<ID>'; sem id (fora do Telegram, sem "user", id
//      que não é inteiro > 0) fica 'yoshicat_quinta_state_v2', e tudo corre como antes;
//  (b) jogador antigo, telemóvel novo, nuvem com save (o caso da segunda conta de teste): recupera tudo pela nuvem;
//  (c) conta nova com nuvem vazia num telemóvel com o save de OUTRA conta na chave antiga: começa do zero e nada da
//      outra conta chega à nuvem dela; o save antigo nunca se apaga nem se reescreve;
//  (d) duas contas no mesmo telemóvel, cada uma com a sua chave: cada uma lê e grava só a sua (e só a sua nuvem);
//  (e) «Apagar o meu progresso» (perfilApagarTudo, js/definicoes.js; antes no Perfil) só toca na chave desta conta e na nuvem desta
//      conta: nunca na chave de outra conta nem na antiga; sem id apaga a antiga (como antes);
//  (f) com o jogo completo (scripts/_jogo-vm.js, utilizadorId) o estado guardado é o da chave do utilizador.
//  (g) o save antigo (chave de sempre, sem id) só passa para uma conta quando é seguro: id de conta, nenhuma outra
//      conta no aparelho, ainda sem dono, nuvem vazia (ou sem nuvem), e não anterior a um «Apagar»; fica a marca de
//      dono (uma vez só) e o save antigo nunca se apaga;
//  (h) «Apagar» deixa na nuvem a marca yc_apagado_em: outro aparelho com o save de antes não o ressuscita (nem o junta
//      ao progresso novo), e o progresso gravado depois da marca fica.
//
// Uso: node scripts/verificar-save-por-utilizador.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { abrirJogo, criarNuvemFalsa } = require('./_jogo-vm');

const RAIZ = path.join(__dirname, '..');
const ANTIGA = 'yoshicat_quinta_state_v2';
const chaveDe = function (id) { return ANTIGA + '_u' + id; };

let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

function lerJs(f) { return fs.readFileSync(path.join(RAIZ, 'js', f), 'utf8'); }
// perfilApagarTudo() e perfilApagarBotoes() do definicoes.js real (passaram do Perfil para as Definições; o ficheiro todo precisa de um ecrã inteiro).
function funcoesDeApagar() {
  const src = lerJs('definicoes.js');
  function corta(nome) {
    const i = src.indexOf('function ' + nome + '(');
    const f = src.indexOf('\n}\n', i);
    if (i === -1 || f === -1) throw new Error('não encontrei ' + nome + ' em js/definicoes.js');
    return src.slice(i, f + 3);
  }
  return corta('perfilApagarBotoes') + corta('perfilApagarTudo');
}
const APAGAR = funcoesDeApagar();
const TEMPO_CACHE = "const TEMPO_CACHE_KEY = 'yoshicat_tempo_cache_v1';\n";

// Abre o jogo (state.js + nuvem.js reais) como uma conta. utilizador: o objeto "user" do Telegram, ou undefined
// (sem "user"); sem nuvem: fora do Telegram. localStorageDados é partilhado entre contas do mesmo telemóvel.
function abrir(opcoes) {
  const o = opcoes;
  const relogio = o.relogio || { t: 20000000 };
  const temporizadores = [];
  let proximoId = 1;
  const sandbox = {
    console: { log() {}, warn() {}, error() {} },
    localStorage: {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(o.ls, k) ? o.ls[k] : null; },
      setItem: function (k, v) { o.ls[k] = String(v); },
      removeItem: function (k) { delete o.ls[k]; }
    },
    location: { search: '', reload: function () { sandbox._recarregou = true; } },
    URLSearchParams: URLSearchParams,
    document: {
      addEventListener: function () {}, querySelectorAll: function () { return []; },
      querySelector: function () { return null; }, getElementById: function () { return null; },
      visibilityState: 'visible'
    },
    setTimeout: function (fn, ms) { const id = proximoId++; temporizadores.push({ id: id, em: relogio.t + (ms || 0), fn: fn }); return id; },
    clearTimeout: function (id) { const i = temporizadores.findIndex(function (x) { return x.id === id; }); if (i !== -1) temporizadores.splice(i, 1); },
    applyTranslations: function () {},
    t: function (k) { return k; },
    showMessage: function () {},
    Date: class extends Date { static now() { return relogio.t; } }
  };
  // comChaves: o localStorage também tem key() e length (como o verdadeiro), para se poder procurar as chaves de outras contas.
  if (o.comChaves) {
    sandbox.localStorage.key = function (i) { const ks = Object.keys(o.ls); return i < ks.length ? ks[i] : null; };
    Object.defineProperty(sandbox.localStorage, 'length', { get: function () { return Object.keys(o.ls).length; } });
  }
  sandbox.window = sandbox;
  sandbox.window.addEventListener = function () {};
  const webapp = {};
  if (o.nuvem) {
    webapp.initDataUnsafe = { auth_date: 1 };
    if (o.utilizador) webapp.initDataUnsafe.user = o.utilizador;
    webapp.CloudStorage = o.nuvem;
    webapp.isVersionAtLeast = function () { return true; };
  }
  // semNuvem: Telegram antigo, com o utilizador mas sem CloudStorage.
  if (o.semNuvem && o.utilizador) webapp.initDataUnsafe = { auth_date: 1, user: o.utilizador };
  sandbox.Telegram = { WebApp: webapp };
  const ctx = vm.createContext(sandbox);
  vm.runInContext(lerJs('state.js'), ctx, { filename: 'js/state.js' });
  vm.runInContext(lerJs('nuvem.js'), ctx, { filename: 'js/nuvem.js' });
  vm.runInContext(TEMPO_CACHE + APAGAR, ctx, { filename: 'js/definicoes.js (apagar)' });
  const jogo = {
    ctx: ctx,
    ev: function (c) { return vm.runInContext(c, ctx); },
    recarregou: function () { return sandbox._recarregou === true; },
    avancar: function (ms) {
      const alvo = relogio.t + ms;
      for (;;) {
        temporizadores.sort(function (a, b) { return a.em - b.em; });
        if (!temporizadores.length || temporizadores[0].em > alvo) break;
        const x = temporizadores.shift();
        relogio.t = Math.max(relogio.t, x.em);
        x.fn();
      }
      relogio.t = alvo;
    }
  };
  return jogo;
}

function save(rep, em, extra) { return JSON.stringify(Object.assign({ reputacao: rep, uvas: rep, ultimaGravacaoEm: em }, extra || {})); }
function naNuvem(rep, em, extra) {
  const texto = save(rep, em, extra);
  return { yc_state_meta: JSON.stringify({ partes: 1, atualizadoEm: em }), yc_state_parte_0: texto };
}
function estadoDaNuvem(n) { return n.dados.yc_state_parte_0 ? JSON.parse(n.dados.yc_state_parte_0) : null; }

// =====================================================================
// (a) A chave
// =====================================================================
{
  const casos = [
    ['id 123456789', { id: 123456789 }, chaveDe(123456789)],
    ['id 1', { id: 1 }, chaveDe(1)],
    ['sem "user"', undefined, ANTIGA],
    ['"user" sem id', { first_name: 'x' }, ANTIGA],
    ['id 0', { id: 0 }, ANTIGA],
    ['id negativo', { id: -5 }, ANTIGA],
    ['id decimal', { id: 1.5 }, ANTIGA],
    ['id em texto', { id: '77' }, ANTIGA],
    ['id NaN', { id: NaN }, ANTIGA],
    ['id enorme (não seguro)', { id: 9007199254740993 }, ANTIGA]
  ];
  casos.forEach(function (c) {
    const g = abrir({ ls: {}, utilizador: c[1], nuvem: criarNuvemFalsa({}) });
    ok(g.ev('STORAGE_KEY') === c[2], '(a) ' + c[0] + ': a chave devia ser ' + c[2] + ' e é ' + g.ev('STORAGE_KEY'));
  });
  const fora = abrir({ ls: {}, nuvem: null });
  ok(fora.ev('STORAGE_KEY') === ANTIGA, '(a) fora do Telegram a chave é a de sempre');
  // Sem id nada muda: lê e grava na chave de sempre, como antes.
  const ls = {}; ls[ANTIGA] = save(50, 1000);
  const g = abrir({ ls: ls, nuvem: null });
  ok(g.ev('state.reputacao') === 50, '(a) sem id lê o save da chave de sempre');
  g.ev('state.reputacao = 60; saveState(state);');
  ok(JSON.parse(ls[ANTIGA]).reputacao === 60, '(a) sem id grava na chave de sempre');
  ok(Object.keys(ls).length === 1, '(a) sem id não aparece nenhuma chave nova: ' + Object.keys(ls).join(', '));
}

// =====================================================================
// (b) Jogador antigo, telemóvel novo, nuvem com save (o caso da segunda conta de teste)
// =====================================================================
{
  const ls = {};
  const nuvem = criarNuvemFalsa(naNuvem(800, 5000, { garrafas: 3 }));
  const g = abrir({ ls: ls, utilizador: { id: 222 }, nuvem: nuvem });
  g.avancar(20000);
  ok(g.ev('state.reputacao') === 800 && g.ev('state.garrafas') === 3 && g.ev('state.uvas') === 800, '(b) recupera tudo pela nuvem (Reputação, Uvas, Garrafas)');
  ok(ls[chaveDe(222)] && JSON.parse(ls[chaveDe(222)]).reputacao === 800, '(b) e fica no localStorage da conta, na chave dela');
  ok(!(ANTIGA in ls), '(b) a chave de sempre não aparece');
  ok(estadoDaNuvem(nuvem).reputacao === 800, '(b) a nuvem dela continua com 800');
  ok(g.ev("arranque.ganhou") === 'nuvem', '(b) ganhou a nuvem: ' + g.ev('arranque.ganhou'));
}

// =====================================================================
// (c) Conta nova, nuvem vazia, telemóvel com o save de OUTRA conta na chave antiga
// =====================================================================
{
  const ls = {};
  ls[ANTIGA] = save(1122, 9000, { uvas: 574, garrafas: 4 });
  const antes = ls[ANTIGA];
  const nuvem = criarNuvemFalsa({});
  const g = abrir({ ls: ls, utilizador: { id: 333 }, nuvem: nuvem });
  ok(g.ev('state.reputacao') === 0 && g.ev('state.uvas') === 0 && g.ev('state.garrafas') === 0, '(c) a conta nova começa do zero');
  g.avancar(60000); // a nuvem vazia confirma-se e, se houver o que copiar, copia-se
  ok(g.ev('state.reputacao') === 0 && g.ev('state.uvas') === 0, '(c) continua do zero depois das leituras da nuvem');
  g.ev('state.reputacao = 5; saveState(state);');
  g.avancar(5000);
  ok(ls[ANTIGA] === antes, '(c) o save antigo NUNCA é apagado nem reescrito (continua igual, byte a byte)');
  const todos = JSON.stringify(nuvem.dados);
  ok(todos.indexOf('1122') === -1 && todos.indexOf('574') === -1, '(c) nada da outra conta chega à nuvem da conta nova');
  const naN = estadoDaNuvem(nuvem);
  ok(naN === null || (naN.reputacao <= 5 && naN.uvas === 0), '(c) o que a nuvem da conta nova tem é só dela');
  ok(ls[chaveDe(333)] && JSON.parse(ls[chaveDe(333)]).reputacao === 5, '(c) grava só na chave dela');
  ok(g.ev('state.acesso.jogadorAntigo') !== true, '(c) não fica marcada como jogadora antiga por causa do save de outra conta');
}

// =====================================================================
// (d) Duas contas no mesmo telemóvel
// =====================================================================
{
  const ls = {};
  ls[chaveDe(1)] = save(50, 1000);
  const nuvemA = criarNuvemFalsa(naNuvem(50, 1000));
  const nuvemB = criarNuvemFalsa({});
  const relogio = { t: 30000000 };
  const A = abrir({ ls: ls, utilizador: { id: 1 }, nuvem: nuvemA, relogio: relogio });
  A.avancar(1000);
  ok(A.ev('state.reputacao') === 50, '(d) A abre com o seu save');
  A.ev('state.reputacao = 60; saveState(state);');
  A.avancar(2000);
  const B = abrir({ ls: ls, utilizador: { id: 2 }, nuvem: nuvemB, relogio: relogio });
  B.avancar(30000);
  ok(B.ev('state.reputacao') === 0, '(d) B (no mesmo telemóvel) começa do zero');
  B.ev('state.reputacao = 7; saveState(state);');
  B.avancar(5000);
  ok(JSON.parse(ls[chaveDe(1)]).reputacao === 60, '(d) a chave de A continua com 60 depois de B jogar');
  ok(JSON.parse(ls[chaveDe(2)]).reputacao === 7, '(d) a chave de B tem o jogo de B');
  ok(estadoDaNuvem(nuvemA).reputacao === 60, '(d) a nuvem de A tem o jogo de A');
  ok(estadoDaNuvem(nuvemB) !== null && estadoDaNuvem(nuvemB).reputacao === 7, '(d) a nuvem de B tem só o jogo de B');
  const A2 = abrir({ ls: ls, utilizador: { id: 1 }, nuvem: nuvemA, relogio: relogio });
  A2.avancar(30000);
  ok(A2.ev('state.reputacao') === 60, '(d) A volta a abrir e vê só o seu (60)');
}

// =====================================================================
// (e) «Apagar o meu progresso»
// =====================================================================
{
  const ls = {};
  ls[ANTIGA] = save(1122, 9000);
  ls[chaveDe(1)] = save(50, 1000);
  ls[chaveDe(2)] = save(70, 2000);
  ls.yoshicat_tempo_cache_v1 = '{}';
  const antiga = ls[ANTIGA], deDois = ls[chaveDe(2)];
  const nuvem1 = criarNuvemFalsa(naNuvem(50, 1000));
  const nuvem2 = criarNuvemFalsa(naNuvem(70, 2000));
  const g = abrir({ ls: ls, utilizador: { id: 1 }, nuvem: nuvem1 });
  g.avancar(1000);
  g.ev('perfilApagarTudo()');
  g.avancar(10000);
  ok(!(chaveDe(1) in ls), '(e) apaga a chave desta conta');
  ok(ls[ANTIGA] === antiga, '(e) não toca na chave antiga');
  ok(ls[chaveDe(2)] === deDois, '(e) não toca na chave de outra conta');
  ok(Object.keys(nuvem1.dados).filter(function (k) { return k.indexOf('yc_state_') === 0; }).length === 0, '(e) apaga a nuvem desta conta');
  ok(nuvem2.dados.yc_state_meta !== undefined, '(e) a nuvem de outra conta nem foi aberta');
  ok(g.recarregou() === true, '(e) depois de apagar, recarrega o jogo');

  // Sem id: apaga a chave de sempre e só essa (nunca as de utilizadores).
  const ls2 = {};
  ls2[ANTIGA] = save(40, 1000); ls2[chaveDe(9)] = save(90, 3000);
  const h = abrir({ ls: ls2, nuvem: null });
  h.ev('perfilApagarTudo()');
  h.avancar(10000);
  ok(!(ANTIGA in ls2), '(e) sem id apaga a chave de sempre');
  ok(chaveDe(9) in ls2, '(e) sem id nunca apaga a chave de um utilizador');
}

// =====================================================================
// (f) O jogo completo (scripts/_jogo-vm.js) com utilizador
// =====================================================================
{
  const comum = {};
  comum[ANTIGA] = save(1122, 9000);
  const A = abrirJogo({ utilizadorId: 11, estadoGuardado: save(30, 500), guardadoComum: comum, dadosDir: null });
  ok(A.ev('state.reputacao') === 30 && A.ev('STORAGE_KEY') === chaveDe(11), '(f) o jogo completo lê a chave do utilizador');
  const B = abrirJogo({ utilizadorId: 12, guardadoComum: comum, dadosDir: null });
  ok(B.ev('state.reputacao') === 0, '(f) outro utilizador no mesmo telemóvel começa do zero, mesmo com save antigo');
  const C = abrirJogo({ guardadoComum: comum, dadosDir: null });
  ok(C.ev('state.reputacao') === 1122, '(f) sem utilizador lê a chave de sempre');
}

// =====================================================================
// (g) Save antigo (da chave de sempre, sem id de conta) depois da atualização: não se perde nem se mistura
// =====================================================================
{
  // g1. Uma só conta no aparelho, nuvem vazia: o save antigo é dela e é adotado (uma vez), sem o apagar.
  const ls = {};
  ls[ANTIGA] = save(300, 5000, { uvas: 120, garrafas: 7 });
  const antes = ls[ANTIGA];
  const nuvem = criarNuvemFalsa({});
  const g = abrir({ ls: ls, utilizador: { id: 41 }, nuvem: nuvem, comChaves: true });
  g.avancar(60000);
  ok(g.ev('state.reputacao') === 300 && g.ev('state.garrafas') === 7, '(g1) uma só conta com nuvem vazia recupera o save antigo');
  ok(ls[chaveDe(41)] && JSON.parse(ls[chaveDe(41)]).reputacao === 300, '(g1) o save antigo passa para a chave desta conta');
  const naN = estadoDaNuvem(nuvem);
  ok(naN && naN.reputacao === 300, '(g1) e sobe para a nuvem desta conta');
  ok(ls[ANTIGA] === antes, '(g1) o save antigo continua igual, byte a byte');
  ok(ls[ANTIGA + '_dono'] === '41', '(g1) fica a marca de que conta o adotou');

  // g2. Outra conta abre depois no mesmo aparelho: já há marca de dono e uma chave _u, não adota.
  const n2 = criarNuvemFalsa({});
  const h = abrir({ ls: ls, utilizador: { id: 42 }, nuvem: n2, comChaves: true });
  h.avancar(60000);
  ok(h.ev('state.reputacao') === 0, '(g2) a segunda conta no mesmo aparelho NÃO recebe o save antigo');
  ok(JSON.stringify(n2.dados).indexOf('300') === -1, '(g2) nada do save antigo chega à nuvem da segunda conta');

  // g3. Já há uma chave de outra conta no aparelho (sem marca de dono): não se sabe de quem é o antigo, não adota.
  const ls3 = {};
  ls3[ANTIGA] = save(300, 5000); ls3[chaveDe(7)] = save(10, 1000);
  const i3 = abrir({ ls: ls3, utilizador: { id: 8 }, nuvem: criarNuvemFalsa({}), comChaves: true });
  i3.avancar(60000);
  ok(i3.ev('state.reputacao') === 0, '(g3) com a chave de outra conta no aparelho, não adota o save antigo');

  // g4. A nuvem desta conta tem progresso: ganha a nuvem, o save antigo não se junta.
  const ls4 = {};
  ls4[ANTIGA] = save(300, 5000, { garrafas: 7 });
  const i4 = abrir({ ls: ls4, utilizador: { id: 9 }, nuvem: criarNuvemFalsa(naNuvem(20, 9000)), comChaves: true });
  i4.avancar(60000);
  ok(i4.ev('state.reputacao') === 20 && i4.ev('state.garrafas') !== 7, '(g4) com nuvem desta conta, o save antigo não se mistura');
  ok(!((ANTIGA + '_dono') in ls4), '(g4) e não fica marcado como adotado');

  // g7. A conta que adotou o save antigo apaga o progresso (sem nuvem): o save antigo não volta a ser adotado.
  const ls7 = {}; ls7[ANTIGA] = save(300, 5000);
  const i7 = abrir({ ls: ls7, utilizador: { id: 6 }, nuvem: null, semNuvem: true, comChaves: true });
  i7.avancar(1000);
  ok(i7.ev('state.reputacao') === 300, '(g7) adota o save antigo');
  i7.ev('perfilApagarTudo()'); i7.avancar(10000);
  ok(!(chaveDe(6) in ls7) && (ANTIGA in ls7), '(g7) apagar tira a chave da conta e deixa o save antigo');
  const i7b = abrir({ ls: ls7, utilizador: { id: 6 }, nuvem: null, semNuvem: true, comChaves: true });
  i7b.avancar(1000);
  ok(i7b.ev('state.reputacao') === 0, '(g7) depois de apagar, o save antigo NÃO volta');

  // g5. Fora do Telegram (sem id) continua a usar a chave de sempre, como antes.
  const ls5 = {}; ls5[ANTIGA] = save(300, 5000);
  const i5 = abrir({ ls: ls5, nuvem: null, comChaves: true });
  ok(i5.ev('state.reputacao') === 300, '(g5) sem id continua a ler a chave de sempre');

  // g6. Sem nuvem (Telegram antigo) mas com id e uma só conta: adota também.
  const ls6 = {}; ls6[ANTIGA] = save(300, 5000);
  const i6 = abrir({ ls: ls6, utilizador: { id: 5 }, nuvem: null, semNuvem: true, comChaves: true });
  i6.avancar(1000);
  ok(i6.ev('state.reputacao') === 300, '(g6) sem nuvem, uma só conta recupera o save antigo');
}

// =====================================================================
// (h) «Apagar» num aparelho não é desfeito pelo save mais antigo de outro aparelho
// =====================================================================
{
  // Aparelho A e aparelho B da mesma conta. Os dois têm o progresso (100, gravado em 1000).
  const relA = { t: 20000000 };
  const lsA = {}; lsA[chaveDe(3)] = save(100, 1000);
  const lsB = {}; lsB[chaveDe(3)] = save(100, 1000);
  const nuvem = criarNuvemFalsa(naNuvem(100, 1000));
  const a = abrir({ ls: lsA, utilizador: { id: 3 }, nuvem: nuvem, relogio: relA });
  a.avancar(1000);
  a.ev('perfilApagarTudo()');
  a.avancar(10000);
  const marca = Number(nuvem.dados.yc_apagado_em);
  ok(marca > 1000, '(h1) apagar deixa na nuvem a marca «apagado em»');
  ok(!nuvem.dados.yc_state_meta, '(h1) e o save da nuvem foi apagado');

  // B abre depois com o save antigo: não o ressuscita.
  const relB = { t: relA.t + 60000 };
  const b = abrir({ ls: lsB, utilizador: { id: 3 }, nuvem: nuvem, relogio: relB });
  b.avancar(60000);
  ok(b.ev('state.reputacao') === 0, '(h2) o outro aparelho com o save de antes do apagar começa do zero');
  ok(!nuvem.dados.yc_state_parte_0 || estadoDaNuvem(nuvem).reputacao === 0, '(h2) e não volta a pôr o progresso apagado na nuvem');
  ok(!(chaveDe(3) in lsB) || JSON.parse(lsB[chaveDe(3)]).reputacao === 0, '(h2) o save apagado sai também do aparelho B');

  // Progresso novo depois do apagar (em A) chega à nuvem; C, com o save de antes, adota-o sem juntar o antigo.
  const a2 = abrir({ ls: lsA, utilizador: { id: 3 }, nuvem: nuvem, relogio: { t: relB.t + 70000 } });
  a2.avancar(60000);
  a2.ev('state.reputacao = 7; state.uvas = 7; saveState(state);');
  a2.avancar(10000);
  ok(estadoDaNuvem(nuvem) && estadoDaNuvem(nuvem).reputacao === 7, '(h3) o progresso novo depois do apagar vai para a nuvem');
  const lsC = {}; lsC[chaveDe(3)] = save(100, 1000, { garrafas: 50, caderno: { paginas: { ronda_1: '2026-01-01' } } });
  const c = abrir({ ls: lsC, utilizador: { id: 3 }, nuvem: nuvem, relogio: { t: relB.t + 200000 } });
  c.avancar(60000);
  ok(c.ev('state.reputacao') === 7 && c.ev('state.garrafas') !== 50, '(h3) o aparelho com o save de antes do apagar fica com o progresso novo, sem juntar o antigo');
  ok(!c.ev('state.caderno.paginas.ronda_1'), '(h3) nem as páginas do Caderno do save apagado se juntam');

  // Apagar com a nuvem ainda vazia (o progresso só estava no aparelho) também deixa a marca.
  const lsE = {}; lsE[chaveDe(4)] = save(30, 1000);
  const nE = criarNuvemFalsa({});
  const e = abrir({ ls: lsE, utilizador: { id: 4 }, nuvem: nE });
  e.ev('perfilApagarTudo()'); e.avancar(10000);
  ok(Number(nE.dados.yc_apagado_em) > 0, '(h1) com a nuvem vazia, apagar também deixa a marca');

  // Progresso feito DEPOIS da marca num aparelho sem nuvem a responder ainda: não se apaga.
  const lsD = {}; lsD[chaveDe(3)] = save(9, marca + 5000);
  const nVazia = criarNuvemFalsa({ yc_apagado_em: String(marca) });
  const d = abrir({ ls: lsD, utilizador: { id: 3 }, nuvem: nVazia, relogio: { t: marca + 10000 } });
  d.avancar(60000);
  ok(d.ev('state.reputacao') === 9, '(h4) progresso gravado depois da marca é mantido');
  ok(estadoDaNuvem(nVazia) && estadoDaNuvem(nVazia).reputacao === 9, '(h4) e sobe para a nuvem');
}

if (falhas) { console.log(falhas + ' falha(s)'); process.exit(1); }
console.log('OK');
