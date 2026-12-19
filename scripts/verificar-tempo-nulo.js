#!/usr/bin/env node
// A temperatura (ou o vento) que chega null da Open-Meteo, ou que ficou null numa cache antiga, NUNCA aparece como
// «0 °C» nem conta como frio forte (Math.round(null) é 0 e null < 3 é true). Só LÊ js/tempo.js e corre-o num
// ambiente simulado (vm), com um fetch falso: nunca vai à internet.
//
// Prova:
//  (a) resposta da API com temperature_2m null: fica sem dados (nada na linha do tempo), não «0 °C»;
//  (b) o mesmo com o vento null, e com os valores em falta;
//  (c) com uma cache boa de antes e a API a responder null: continua a mostrar a cache boa;
//  (d) uma cache "ok" antiga com tempC null não dá «0 °C»;
//  (e) uma resposta normal continua a mostrar «16 °C».
//
// Uso: node scripts/verificar-tempo-nulo.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SRC = fs.readFileSync(path.join(__dirname, '..', 'js', 'tempo.js'), 'utf8');
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

async function correr(atual, cacheInicial, agora) {
  const ls = {};
  // A cache tem de estar lá antes de carregar: o próprio js/tempo.js chama garantirTempoAtualizado() ao carregar.
  if (cacheInicial) ls.yoshicat_tempo_cache_v1 = JSON.stringify(cacheInicial);
  const linha = { textContent: '?' };
  const sandbox = {
    console: { log() {}, warn() {}, error() {} },
    localStorage: {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(ls, k) ? ls[k] : null; },
      setItem: function (k, v) { ls[k] = String(v); },
      removeItem: function (k) { delete ls[k]; }
    },
    location: { search: '', hostname: 'yoshicat.app' },
    URLSearchParams: URLSearchParams,
    document: { getElementById: function (id) { return id === 'tempo-linha' ? linha : null; }, querySelector: function () { return null; } },
    setTimeout: function () { return 1; }, clearTimeout: function () {},
    AbortController: AbortController,
    t: function (k) { return k; },
    fetch: async function () { return { ok: true, json: async function () { return { current: atual }; } }; },
    Date: class extends Date { static now() { return agora || 1750000000000; } }
  };
  sandbox.window = sandbox;
  const ctx = vm.createContext(sandbox);
  vm.runInContext(SRC, ctx, { filename: 'js/tempo.js' });
  await new Promise(function (r) { setImmediate(r); }); // deixa acabar a chamada do carregamento
  vm.runInContext('atualizarLinhaTempoQuinta()', ctx);
  return { linha: linha.textContent, tempo: vm.runInContext('tempoAtual()', ctx) };
}

(async function () {
  const base = { temperature_2m: 16.2, wind_speed_10m: 10, weather_code: 0, is_day: 1 };
  const r1 = await correr(Object.assign({}, base, { temperature_2m: null }));
  ok(r1.linha.indexOf('0 °C') === -1 && r1.linha === '', '(a) temperatura null não devia mostrar «0 °C»: «' + r1.linha + '»');
  ok(r1.tempo.frioForte === false && r1.tempo.disponivel === false, '(a) temperatura null não devia contar como frio forte nem como dado');

  const r2 = await correr(Object.assign({}, base, { wind_speed_10m: null }));
  ok(r2.linha === '' && r2.tempo.disponivel === false, '(b) vento null: fica sem dados');
  const r3 = await correr({ weather_code: 0, is_day: 1 });
  ok(r3.linha === '' && r3.tempo.disponivel === false, '(b) valores em falta: fica sem dados');

  const agora = 1750000000000;
  const cacheBoa = { fetchedAt: agora - 6 * 3600 * 1000, ok: true, tempC: 21, ventoKmh: 5, ceu: 'sol', granizo: false };
  const r4 = await correr(Object.assign({}, base, { temperature_2m: null }), cacheBoa, agora);
  ok(r4.linha.indexOf('21 °C') !== -1, '(c) com a API a mandar null, continua a cache boa: «' + r4.linha + '»');

  const cacheNula = { fetchedAt: agora - 1000, ok: true, tempC: null, ventoKmh: 5, ceu: 'sol', granizo: false };
  const r5 = await correr(base, cacheNula, agora);
  ok(r5.linha.indexOf('0 °C') === -1 && r5.tempo.frioForte !== true, '(d) cache antiga com tempC null não dá «0 °C»: «' + r5.linha + '»');

  const r6 = await correr(base);
  ok(r6.linha.indexOf('16 °C') !== -1 && r6.tempo.disponivel === true, '(e) resposta normal mostra «16 °C»: «' + r6.linha + '»');

  if (falhas) { console.log(falhas + ' falha(s)'); process.exit(1); }
  console.log('OK');
})();
