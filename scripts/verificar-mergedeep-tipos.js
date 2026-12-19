#!/usr/bin/env node
// mergeDeep() (js/state.js) junta o save ao estado por omissão VALIDANDO OS TIPOS, sem partir saves antigos, e a data
// da última garrafa grava-se neutra (AAAA-MM-DD) e formata-se só ao mostrar. Só LÊ js/state.js, js/garrafa.js e
// js/festas.js; corre o state.js num ambiente simulado (vm), sem browser nem Telegram.
//
// Prova:
//  (a) um save antigo normal abre igual ao que abria antes (os mesmos valores, chaves de versões antigas/novas mantidas);
//  (b) um valor de tipo errado (texto onde devia estar um objeto ou número, lista onde devia estar um objeto, objeto
//      onde devia estar uma lista) fica com o valor de omissão em vez de rebentar o jogo;
//  (c) null continua a entrar (o jogo já o usava para "nada"), e um campo que por omissão é null aceita qualquer tipo
//      (ex.: a data de garrafa antiga, já formatada, '16/11/2026');
//  (d) '__proto__' no save não muda o protótipo do estado; um save que não é objeto dá o estado por omissão;
//  (e) dataNeutraDeHoje() dá 'AAAA-MM-DD' e a garrafa e a jeropiga gravam com ela (não com toLocaleDateString).
//
// Uso: node scripts/verificar-mergedeep-tipos.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const ler = function (f) { return fs.readFileSync(path.join(RAIZ, 'js', f), 'utf8'); };
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

const ctx = vm.createContext({
  console: { log() {}, warn() {}, error() {} },
  localStorage: { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} },
  location: { search: '', hostname: 'localhost' },
  URLSearchParams: URLSearchParams,
  document: { addEventListener: function () {}, querySelector: function () { return null; } },
  window: {}, setTimeout: function () { return 1; }, clearTimeout: function () {},
  Telegram: { WebApp: {} }
});
vm.runInContext(ler('state.js'), ctx, { filename: 'js/state.js' });
const junta = function (saved) { ctx.__s = JSON.parse(JSON.stringify(saved)); return vm.runInContext('mergeDeep(defaultState(), __s)', ctx); };
const omissao = vm.runInContext('defaultState()', ctx);
const json = function (x) { return JSON.stringify(x); };

// (a)
{
  const antigo = { reputacao: 500, uvas: 30, garrafas: 4, lang: 'en', ultimaGarrafaData: '16/11/2026', chaveDeVersaoNova: { x: 1 },
    adega: Object.assign({}, omissao.adega, { historico: [{ data: '1/1/2026', estacao: 'inverno', diasDescanso: 3 }] }) };
  const r = junta(antigo);
  ok(r.reputacao === 500 && r.uvas === 30 && r.garrafas === 4 && r.lang === 'en', '(a) números e textos do save entram');
  ok(json(r.adega.historico) === json(antigo.adega.historico), '(a) o histórico da adega entra igual');
  ok(json(r.chaveDeVersaoNova) === '{"x":1}', '(a) chaves que o estado por omissão não tem mantêm-se');
  ok(r.ultimaGarrafaData === '16/11/2026', '(a) a data de garrafa antiga (já formatada) mantém-se');
  ok(Object.keys(omissao).every(function (k) { return Object.prototype.hasOwnProperty.call(r, k); }), '(a) todos os campos por omissão estão lá');
}
// (b)
{
  const r = junta({ reputacao: 'muita', adega: 'texto', garrafas: [1, 2], uvas: { a: 1 }, lang: 5 });
  ok(r.reputacao === omissao.reputacao && r.garrafas === omissao.garrafas && r.uvas === omissao.uvas, '(b) número com tipo errado fica o de omissão');
  ok(json(r.adega) === json(omissao.adega) && Array.isArray(r.adega.historico), '(b) texto onde devia estar um objeto: fica o de omissão');
  ok(r.lang === omissao.lang, '(b) número onde devia estar texto: fica o de omissão');
  const r2 = junta({ adega: [1, 2, 3] });
  ok(json(r2.adega) === json(omissao.adega), '(b) lista onde devia estar um objeto: fica o de omissão');
  const r3 = junta({ adega: { historico: { a: 1 } } });
  ok(Array.isArray(r3.adega.historico), '(b) objeto onde devia estar uma lista: fica a lista de omissão');
}
// (c)
{
  const r = junta({ ultimaGarrafaData: null, adega: { historico: null } });
  ok(r.ultimaGarrafaData === null && r.adega.historico === null, '(c) null continua a entrar como antes');
}
// (d)
{
  ctx.__t = '{"__proto__": {"poluido": true}, "reputacao": 7}';
  const r = vm.runInContext('mergeDeep(defaultState(), JSON.parse(__t))', ctx);
  ok(r.reputacao === 7 && r.poluido === undefined && vm.runInContext('({}).poluido', ctx) === undefined, '(d) __proto__ no save é ignorado');
  ['"texto"', '[1,2]', 'null', '5'].forEach(function (t) {
    ctx.__t = t;
    const x = vm.runInContext('mergeDeep(defaultState(), JSON.parse(__t))', ctx);
    ok(json(x) === json(omissao), '(d) save ' + t + ' dá o estado por omissão');
  });
}
// (e)
{
  ok(/^\d{4}-\d{2}-\d{2}$/.test(vm.runInContext('dataNeutraDeHoje()', ctx)), '(e) dataNeutraDeHoje() dá AAAA-MM-DD');
  ['garrafa.js', 'festas.js'].forEach(function (f) {
    const src = ler(f);
    ok(/state\.ultimaGarrafaData = dataNeutraDeHoje\(\);/.test(src) && src.indexOf('ultimaGarrafaData = new Date().toLocaleDateString') === -1, '(e) ' + f + ' grava a data neutra');
  });
}

if (falhas) { console.log(falhas + ' falha(s)'); process.exit(1); }
console.log('OK');
