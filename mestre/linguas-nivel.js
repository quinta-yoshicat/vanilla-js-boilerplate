// As 11 línguas de um nível novo: confere que o nível N, a sua história, o seu capítulo e as 3 entradas da Enciclopédia trazem todas as
// línguas do jogo (pt, en, es, fr, de, it, uk, ru, hi, ind e ar; o ptbr só se mudar alguma coisa em relação ao pt). Usa-o o programa do
// «Agente (propor nível)» (mestre/agente-propor.mjs) antes de abrir a PR da fase B, e o teste scripts/verificar-agente-propor.js.
// Só lê: corre os ficheiros de dados/ com um dadosAcrescentar falso e não grava nada.
//
// Linha de comandos (o programa corre-o num processo à parte, sem segredos no ambiente, porque os dados vêm do ramo do agente):
//   node mestre/linguas-nivel.js <N> <pasta com niveis.js, historias.js, capitulos.js e enciclopedia.js> <id1,id2,id3>
// Escreve um JSON { "problemas": [ ... ] } (vazio = tudo certo) e sai com 0; sai com 2 se os argumentos estiverem errados.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

// As línguas, pela ordem dos ficheiros de dados/ (o ptbr, se vier, vai a seguir ao fr). Iguais às do Mestre (mestre/mestre.js).
const LINGUAS = ['pt', 'en', 'es', 'fr', 'de', 'it', 'uk', 'ru', 'hi', 'ind', 'ar'];
const LINGUAS_OPCIONAIS = ['ptbr'];
const FICHEIROS = { niveis: 'niveis.js', historias: 'historias.js', capitulos: 'capitulos.js', enciclopedia: 'enciclopedia.js' };

// Corre um ficheiro de dados/ e devolve as entradas do tipo pedido.
function entradas(fonte, tipo) {
  const lista = [];
  vm.runInNewContext(String(fonte), { dadosAcrescentar: function (t, e) { if (t === tipo) lista.push(e); } }, { timeout: 5000 });
  return lista;
}

// Os problemas de um texto { pt, en, … } (lista vazia = certo).
function problemasDoTexto(texto, rotulo) {
  if (!texto || typeof texto !== 'object' || Array.isArray(texto)) return [rotulo + ': falta o texto'];
  const p = [];
  const faltam = LINGUAS.filter(function (l) { return typeof texto[l] !== 'string' || texto[l].trim() === ''; });
  if (faltam.length) p.push(rotulo + ': faltam ' + faltam.join(', '));
  const extra = Object.keys(texto).filter(function (k) { return LINGUAS.indexOf(k) === -1 && LINGUAS_OPCIONAIS.indexOf(k) === -1; });
  if (extra.length) p.push(rotulo + ': línguas que o jogo não tem: ' + extra.join(', ') + (extra.indexOf('id') !== -1 ? ' (o indonésio é «ind», nunca «id»)' : ''));
  if (texto.ptbr !== undefined && (typeof texto.ptbr !== 'string' || texto.ptbr.trim() === '' || texto.ptbr === texto.pt)) {
    p.push(rotulo + ': o ptbr só se escreve quando muda alguma coisa em relação ao pt');
  }
  return p;
}

// ler(nome do ficheiro em dados/) devolve o texto do ficheiro. Devolve a lista de problemas (vazia = as 11 línguas estão todas).
function problemasDoNivel(N, ids, ler) {
  const p = [];
  const dados = {};
  Object.keys(FICHEIROS).forEach(function (tipo) {
    try {
      dados[tipo] = entradas(ler(FICHEIROS[tipo]), tipo);
    } catch (e) {
      dados[tipo] = [];
      p.push('dados/' + FICHEIROS[tipo] + ': não consegui ler (' + String(e && e.message || e).slice(0, 120) + ')');
    }
  });
  const achar = function (tipo, id) { return dados[tipo].filter(function (e) { return e && e.id === id; })[0]; };

  const nivel = achar('niveis', 'nivel_' + N);
  if (!nivel) p.push('falta nivel_' + N + ' em dados/niveis.js');
  else p.push.apply(p, problemasDoTexto(nivel.nome, 'nivel_' + N + '.nome'));

  const historia = achar('historias', 'historia_' + N);
  if (!historia) p.push('falta historia_' + N + ' em dados/historias.js');
  else if (!Array.isArray(historia.falas) || historia.falas.length !== 4) p.push('historia_' + N + ': devia ter 4 falas');
  else historia.falas.forEach(function (f, i) { p.push.apply(p, problemasDoTexto(f && f.texto, 'historia_' + N + ' fala ' + (i + 1))); });

  const cap = achar('capitulos', 'cap' + N);
  if (!cap) p.push('falta cap' + N + ' em dados/capitulos.js');
  else ['titulo', 'objetivo', 'conclusao'].forEach(function (c) { p.push.apply(p, problemasDoTexto(cap[c], 'cap' + N + '.' + c)); });

  (ids || []).forEach(function (id) {
    const e = achar('enciclopedia', id);
    if (!e) p.push('falta a entrada ' + id + ' em dados/enciclopedia.js');
    else ['titulo', 'texto'].forEach(function (c) { p.push.apply(p, problemasDoTexto(e[c], id + '.' + c)); });
  });
  return p;
}

module.exports = { LINGUAS: LINGUAS, LINGUAS_OPCIONAIS: LINGUAS_OPCIONAIS, FICHEIROS: FICHEIROS, problemasDoTexto: problemasDoTexto, problemasDoNivel: problemasDoNivel };

if (require.main === module) {
  const N = Number(process.argv[2]);
  const pasta = process.argv[3];
  const ids = String(process.argv[4] || '').split(',').filter(Boolean);
  if (!Number.isInteger(N) || N < 1 || !pasta || ids.length !== 3) {
    console.error('Uso: node mestre/linguas-nivel.js <N> <pasta> <id1,id2,id3>');
    process.exit(2);
  }
  const problemas = problemasDoNivel(N, ids, function (f) { return fs.readFileSync(path.join(pasta, f), 'utf8'); });
  process.stdout.write(JSON.stringify({ problemas: problemas }) + '\n');
}
