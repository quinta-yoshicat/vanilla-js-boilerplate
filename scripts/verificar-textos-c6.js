#!/usr/bin/env node
// Erros certos de texto (C6) que não voltam. Só LÊ js/ e dados/; não corre o jogo.
//
// Prova:
//  (a) en: a Cave chama-se «Cellar» (como no resto do inglês): ronda.pista.cave.1/.2 não dizem «Cave»;
//  (b) a carta do barril no Caderno (js/caderno.js) assina «F. e F. II» (e nas outras línguas), nunca «F2»;
//  (c) azeitao_palacio (es): sem aspas retas à volta de «chão» (em es: «estilo llano portugués («estilo chão»)»);
//  (d) azeitao_coalho: já não diz que o cardo da Serra da Estrela «vem do sul do país» por causa da seca (nas 12 línguas);
//  (e) moinho_mare_mourisca: o ICNF só existe desde 2012; em 1995 foi o Instituto da Conservação da Natureza;
//  (f) README.md: 12 línguas e as festas todas.
// E prova que apanha os erros antigos (cada regra corre também sobre o texto estragado de propósito).
//
// Uso: node scripts/verificar-textos-c6.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const ler = function (f) { return fs.readFileSync(path.join(RAIZ, f), 'utf8'); };
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

function traducoes(fonte) {
  const i = fonte.indexOf('const TRANSLATIONS = {');
  const ini = fonte.indexOf('{', i);
  let d = 0, fim = -1;
  for (let k = ini; k < fonte.length; k++) { if (fonte[k] === '{') d++; else if (fonte[k] === '}') { d--; if (d === 0) { fim = k; break; } } }
  return vm.runInNewContext('(' + fonte.slice(ini, fim + 1) + ')');
}
function entrada(fonte, id) {
  let e = null;
  vm.runInNewContext(fonte, { dadosAcrescentar: function (t, x) { if (x && x.id === id) e = x; } });
  return e;
}

const regras = {
  cellar: function (T) { return ['ronda.pista.cave.1', 'ronda.pista.cave.2'].every(function (k) { return /\bCellar\b/.test(T.en[k]) && !/\bCave\b/.test(T.en[k]); }); },
  f2: function (src) { return !/\bF2\b/.test(src) && (src.match(/F\. II/g) || []).length >= 11; },
  chao: function (e) { return !/"/.test(e.texto.es) && /estilo llano portugués/.test(e.texto.es); },
  cardo: function (e) { return Object.keys(e.texto).length === 12 && !/vem do sul do país|comes from the south|viene del sur|aumentar|increasing|immer seltener/.test(Object.keys(e.texto).map(function (l) { return e.texto[l]; }).join(' ')); },
  icnf: function (e) { return /Instituto da Conservação da Natureza \(hoje ICNF\)/.test(e.texto.pt) && !/pelo ICNF em 1995/.test(e.texto.pt) && /Nature Conservation Institute/.test(e.texto.en) && /Instituto de Conservación de la Naturaleza/.test(e.texto.es); },
  readme: function (r) { return /12 línguas/.test(r) && !/Está em português, inglês e espanhol/.test(r) && ['Natal', 'Carnaval', 'Páscoa', 'Santos Populares', "Sant'Iago", 'Vindimas'].every(function (f) { return r.indexOf(f) !== -1; }); }
};

const i18n = ler('js/i18n.js');
const caderno = ler('js/caderno.js');
const enc = ler('dados/enciclopedia.js');
const readme = ler('README.md');

ok(regras.cellar(traducoes(i18n)), '(a) en: ronda.pista.cave.1/.2 com «Cellar»');
ok(regras.f2(caderno), '(b) js/caderno.js assina «F. II», nunca «F2»');
ok(regras.chao(entrada(enc, 'azeitao_palacio')), '(c) azeitao_palacio (es) sem aspas retas em «chão»');
ok(regras.cardo(entrada(enc, 'azeitao_coalho')), '(d) azeitao_coalho sem a frase antiga do cardo');
ok(regras.icnf(entrada(enc, 'moinho_mare_mourisca')), '(e) moinho_mare_mourisca: Instituto da Conservação da Natureza em 1995');
ok(regras.readme(readme), '(f) README.md com 12 línguas e as festas');

// Provas: o texto antigo falha cada regra.
ok(!regras.cellar(traducoes(i18n.replace('Tracks at the Cellar door', 'Tracks at the Cave door'))), '(prova a) «Cave» em en falha');
ok(!regras.f2(caderno.replace('F. e F. II.', 'F. e F2.')), '(prova b) «F2» falha');
ok(!regras.chao(entrada(enc.replace('estilo llano portugués («estilo chão»).', 'estilo "chão" portugués.'), 'azeitao_palacio')), '(prova c) aspas retas falham');
ok(!regras.cardo(entrada(enc.replace('O queijo da Serra da Estrela também coalha com a flor deste cardo, que cresce sobretudo nas terras secas e quentes do sul do país.', 'O cardo que coalha o queijo da Serra da Estrela vem do sul do país, onde cientistas dizem que a seca e o calor excessivo estão a aumentar.'), 'azeitao_coalho')), '(prova d) a frase antiga do cardo falha');
ok(!regras.icnf(entrada(enc.replace('foi recuperado em 1995 pelo Instituto da Conservação da Natureza (hoje ICNF)', 'foi recuperado pelo ICNF em 1995'), 'moinho_mare_mourisca')), '(prova e) «pelo ICNF em 1995» falha');
ok(!regras.readme(readme.replace(/Está em 12 línguas[^.]*\./, 'Está em português, inglês e espanhol.')), '(prova f) o README antigo falha');

if (falhas) { console.log(falhas + ' falha(s)'); process.exit(1); }
console.log('OK');
