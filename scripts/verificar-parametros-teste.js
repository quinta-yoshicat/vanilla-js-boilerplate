#!/usr/bin/env node
// Os parâmetros de TESTE do endereço (?dias=, ?festa=, ?dia=, ?tempo=, ?visita=, ?estacao=, ?pista=, ?pedido=,
// ?capitulo=, ?falante=, ?garrafaescura=, ?nuvem=, ?demora=, ?convites=, ?prova=, ?rima=, ?arcoiris=) só funcionam a
// correr em localhost / 127.0.0.1. No site real (yoshicat.app) são ignorados. Só LÊ js/ e corre js/state.js com
// alguns módulos num ambiente simulado (vm) com um endereço falso: nunca abre browser nem site.
//
// Prova:
//  (a) enderecoDeTeste(): localhost, 127.0.0.1 e ::1 sim; yoshicat.app, www.yoshicat.app, localhost.evil.com,
//      127.0.0.1.nip.io e file:// (hostname '') não;
//  (b) parametrosDeTeste() fica vazio no site real e tem os parâmetros em localhost;
//  (c) no site real ?tempo=chuva, ?estacao=verao, ?visita=x, ?dias=... não mudam nada; em localhost sim;
//  (d) nenhum ficheiro de js/ lê location.search diretamente (todos passam por parametrosDeTeste()).
//
// Uso: node scripts/verificar-parametros-teste.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const ler = function (f) { return fs.readFileSync(path.join(RAIZ, 'js', f), 'utf8'); };
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

function abrir(hostname, search) {
  const ctx = vm.createContext({
    console: { log() {}, warn() {}, error() {} },
    localStorage: { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} },
    location: { hostname: hostname, search: search },
    URLSearchParams: URLSearchParams,
    document: { addEventListener: function () {}, querySelector: function () { return null; }, getElementById: function () { return null; } },
    window: {}, setTimeout: function () { return 1; }, clearTimeout: function () {},
    fetch: function () { return new Promise(function () {}); }, AbortController: AbortController,
    t: function (k) { return k; },
    Telegram: { WebApp: {} }
  });
  vm.runInContext(ler('state.js'), ctx, { filename: 'js/state.js' });
  vm.runInContext(ler('tempo.js'), ctx, { filename: 'js/tempo.js' });
  vm.runInContext(ler('estacoes.js'), ctx, { filename: 'js/estacoes.js' });
  return function (c) { return vm.runInContext(c, ctx); };
}

// (a)
[['localhost', true], ['127.0.0.1', true], ['::1', true], ['[::1]', true],
 ['yoshicat.app', false], ['www.yoshicat.app', false], ['localhost.evil.com', false], ['127.0.0.1.nip.io', false], ['', false]
].forEach(function (c) {
  ok(abrir(c[0], '')('enderecoDeTeste()') === c[1], '(a) ' + JSON.stringify(c[0]) + ' devia dar ' + c[1]);
});

// (b)
const TODOS = '?dias=30&festa=sao_martinho&dia=3&tempo=chuva&visita=x&estacao=verao&pista=cave&pedido=1&capitulo=2&falante=Chizo&garrafaescura=1&nuvem=teste&demora=1&convites=teste&prova=1&rima=1&arcoiris=1';
{
  const real = abrir('yoshicat.app', TODOS);
  ok(real('Array.from(parametrosDeTeste().keys()).length') === 0, '(b) no site real parametrosDeTeste() fica vazio');
  const local = abrir('localhost', TODOS);
  ok(local("parametrosDeTeste().get('dias')") === '30' && local("parametrosDeTeste().get('visita')") === 'x', '(b) em localhost tem os parâmetros');
}

// (c)
{
  const real = abrir('yoshicat.app', '?tempo=chuva&estacao=verao');
  ok(real('tempoForcadoNoEndereco()') === null, '(c) no site real ?tempo=chuva é ignorado');
  ok(real('mesForcadoNoEndereco()') === null, '(c) no site real ?estacao=verao é ignorado');
  const local = abrir('127.0.0.1', '?tempo=chuva&estacao=verao');
  const t = local('tempoForcadoNoEndereco()');
  ok(t && t.ceu === 'chuva', '(c) em 127.0.0.1 ?tempo=chuva força a chuva');
  ok(local('mesForcadoNoEndereco()') === 5, '(c) em 127.0.0.1 ?estacao=verao força o verão');
}

// (d)
fs.readdirSync(path.join(RAIZ, 'js')).filter(function (f) { return /\.js$/.test(f); }).forEach(function (f) {
  const src = ler(f).replace(/\/\/[^\n]*/g, '');
  const usos = (src.match(/location\.search/g) || []).length;
  const permitidos = f === 'state.js' ? 1 : 0; // o próprio parametrosDeTeste()
  ok(usos === permitidos, '(d) js/' + f + ' lê location.search ' + usos + ' vez(es) sem passar por parametrosDeTeste()');
});

if (falhas) { console.log(falhas + ' falha(s)'); process.exit(1); }
console.log('OK');
