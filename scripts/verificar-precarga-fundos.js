#!/usr/bin/env node
// PRÉ-CARGA DOS FUNDOS (bloco <precarga-fundos> de js/main.js).
//
// Prova:
//  (a) a lista PRECARGA_FUNDOS tem 4 ficheiros (a Quinta e 3 ecrãs seguintes), sem repetidos, todos JPG que existem em
//      assets/, e o 1.º é o fundo da Quinta de FUNDO_DOS_ECRAS;
//  (b) a soma dos pesos cabe em PRECARGA_LIMITE_BYTES, que não passa de ~1,5 MB;
//  (c) com o bloco real a correr em vm: o 1.º ficheiro é pedido logo; os outros um de cada vez, só depois de o anterior
//      carregar (onload ou onerror) e no sossego (requestIdleCallback, ou setTimeout se não existir);
//  (d) poupança de dados (saveData) ou ligação slow-2g / 2g: não pede nada; 3g e 4g, e sem a API, pedem tudo;
//  (e) o index.html carrega js/main.js com ?v= e o bloco não nomeia nenhum som.
//
// Uso: node scripts/verificar-precarga-fundos.js     Sai com 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const MAIN = fs.readFileSync(path.join(RAIZ, 'js', 'main.js'), 'utf8');
const falhas = [];
function ok(cond, msg) { if (!cond) falhas.push(msg); }

const m = MAIN.match(/\/\/ <precarga-fundos>[\s\S]*?\/\/ <\/precarga-fundos>/);
ok(!!m, 'js/main.js: falta o bloco <precarga-fundos> … </precarga-fundos>');
const bloco = m ? m[0] : '';

// Corre o bloco real com um navegador de mentira. Devolve o que foi pedido e as funções para o fazer avançar.
function correr(opcoes) {
  const pedidos = [];
  const imagens = [];
  const agendados = [];
  const ouvintes = {};
  const janela = { addEventListener: function (nome, f) { ouvintes[nome] = f; } };
  if (opcoes.idle !== false) janela.requestIdleCallback = function (f) { agendados.push({ via: 'idle', f: f }); };
  const sb = {
    window: janela,
    document: { readyState: opcoes.readyState || 'loading' },
    Image: function () { const o = this; imagens.push(o); Object.defineProperty(o, 'src', { set: function (v) { pedidos.push(v); }, get: function () { return ''; } }); },
    setTimeout: function (f) { agendados.push({ via: 'timeout', f: f }); }
  };
  if (opcoes.ligacao !== undefined) sb.navigator = { connection: opcoes.ligacao };
  else sb.navigator = {};
  vm.createContext(sb);
  vm.runInContext(bloco, sb);
  return {
    pedidos: pedidos, imagens: imagens, agendados: agendados, sb: sb,
    carregar: function () { if (ouvintes.load) ouvintes.load(); },
    // o último pedido carregou (ou falhou): corre o que ficou agendado no sossego
    terminarUltimo: function (comErro) {
      const img = imagens[imagens.length - 1];
      const f = comErro ? img.onerror : img.onload;
      if (typeof f === 'function') f();
      const a = agendados.splice(0);
      a.forEach(function (x) { x.f(); });
      return a.map(function (x) { return x.via; });
    }
  };
}

if (bloco) {
  // (a) a lista
  const lista = vm.runInNewContext(bloco + '\n; PRECARGA_FUNDOS', {});
  const limite = vm.runInNewContext(bloco + '\n; PRECARGA_LIMITE_BYTES', {});
  ok(Array.isArray(lista) && lista.length === 4, '(a) PRECARGA_FUNDOS devia ter 4 ficheiros (a Quinta e 3 ecrãs seguintes), tem ' + (lista && lista.length));
  ok(new Set(lista).size === lista.length, '(a) há ficheiros repetidos em PRECARGA_FUNDOS');
  let soma = 0;
  lista.forEach(function (f) {
    const ficheiro = path.join(RAIZ, f);
    ok(/^assets\/[^\\]+\.jpg$/.test(f), '(a) ' + f + ' devia ser um JPG dentro de assets/');
    if (!fs.existsSync(ficheiro)) { falhas.push('(a) não existe: ' + f); return; }
    soma += fs.statSync(ficheiro).size;
  });
  const quinta = MAIN.match(/quinta:\s*\{\s*src:\s*'([^']+)'/);
  ok(!!quinta && lista[0] === quinta[1], '(a) o 1.º da lista devia ser o fundo da Quinta (FUNDO_DOS_ECRAS.quinta), é ' + lista[0]);

  // (b) o peso
  ok(limite > 0 && limite <= 1.6 * 1024 * 1024, '(b) PRECARGA_LIMITE_BYTES devia ser cerca de 1,5 MB, é ' + limite);
  ok(soma <= limite, '(b) a lista pesa ' + soma + ' bytes e o limite é ' + limite);

  // (c) um de cada vez, depois do onload, no sossego
  let r = correr({ readyState: 'loading' });
  ok(r.pedidos.length === 0, '(c) antes de a página carregar não devia pedir nada (pediu ' + r.pedidos.length + ')');
  r.carregar();
  ok(r.pedidos.length === 1 && r.pedidos[0] === lista[0], '(c) ao carregar a página devia pedir só a Quinta, pediu ' + JSON.stringify(r.pedidos));
  ok(r.agendados.length === 0, '(c) não devia agendar o 2.º antes de o 1.º carregar');
  const vias = [];
  for (let i = 1; i < lista.length; i++) {
    vias.push(r.terminarUltimo(i === 2).join(','));
    ok(r.pedidos.length === i + 1 && r.pedidos[i] === lista[i], '(c) o ' + (i + 1) + '.º pedido devia ser ' + lista[i] + ' (um de cada vez); pedidos: ' + r.pedidos.length);
  }
  ok(vias.every(function (v) { return v === 'idle'; }), '(c) com requestIdleCallback os pedidos seguintes deviam esperar pelo sossego, vias: ' + vias.join('|'));
  r.terminarUltimo(false);
  ok(r.pedidos.length === lista.length, '(c) no fim não devia pedir mais nada (pediu ' + r.pedidos.length + ')');

  r = correr({ readyState: 'complete', idle: false });
  ok(r.pedidos.length === 1, '(c) com a página já carregada devia pedir a Quinta logo');
  ok(r.terminarUltimo(false).join(',') === 'timeout', '(c) sem requestIdleCallback devia usar setTimeout');
  ok(r.pedidos.length === 2, '(c) com setTimeout devia pedir o 2.º');

  // (d) poupança de dados e ligação lenta
  [[{ saveData: true, effectiveType: '4g' }, 'saveData'], [{ effectiveType: 'slow-2g' }, 'slow-2g'], [{ effectiveType: '2g' }, '2g']].forEach(function (c) {
    const x = correr({ readyState: 'complete', ligacao: c[0] });
    ok(x.pedidos.length === 0 && x.agendados.length === 0, '(d) com ' + c[1] + ' não devia pedir nada (pediu ' + x.pedidos.length + ')');
  });
  [[{ effectiveType: '3g' }, '3g'], [{ effectiveType: '4g', saveData: false }, '4g'], [{}, 'ligação sem dados'], [undefined, 'sem a API'], [null, 'connection a null']].forEach(function (c) {
    const x = correr({ readyState: 'complete', ligacao: c[0] });
    ok(x.pedidos.length === 1 && x.pedidos[0] === lista[0], '(d) com ' + c[1] + ' devia pré-carregar (a Quinta logo), pediu ' + x.pedidos.length);
  });
  // a poupança de dados ligada a meio da cadeia pára o resto
  const meio = { saveData: false, effectiveType: '4g' };
  const y = correr({ readyState: 'complete', ligacao: meio });
  meio.saveData = true;
  y.terminarUltimo(false);
  ok(y.pedidos.length === 1, '(d) se a poupança de dados se liga a meio, não devia pedir os seguintes');

  // (e) o resto
  ok(!/sons\/|\.mp3|new Audio|tocarSom/.test(bloco), '(e) o bloco da pré-carga não devia mexer em sons');
  ok(/js\/main\.js\?v=\d+/.test(fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8')), '(e) o index.html devia carregar js/main.js com ?v=');
}

if (falhas.length) {
  console.log('FALHOU:\n - ' + falhas.join('\n - '));
  process.exit(1);
}
console.log('OK');
