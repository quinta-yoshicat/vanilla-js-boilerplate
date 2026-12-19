#!/usr/bin/env node
// Em espanhol (es), «YoshiCat» leva sempre artigo: «el YoshiCat», «El YoshiCat» (no início da frase), «del YoshiCat», «al YoshiCat»
// (regra do mestre/LIVRO.md, secção 5: «Em ES: «el YoshiCat», «el Fygmo II»»; é também o que escreve o espanhol de js/). Nunca
// «YoshiCat» sozinho, como em «… colina, YoshiCat mira …» ou «YoshiCat y Chizo siguen …».
// Corre sobre todos os textos `es` de dados/*.js (cada ficheiro corre com um dadosAcrescentar falso; não grava nada) e:
// a) cada «YoshiCat» de um texto es vem logo a seguir a «el», «El», «del», «Del», «al» ou «Al»;
// b) prova que o teste apanha o erro: frases com e sem artigo, num texto e numa cópia dos dados.
// c) o mesmo nos textos `es` de js/i18n.js (TRANSLATIONS.es). Exceções: o nome do jogo («YoshiCat y la Quinta do
//    Moscatel», um título) e o vocativo («Lo intentamos, YoshiCat.»: quando se fala COM ele não leva artigo).
//
// Uso: node scripts/verificar-es-yoshicat.js
// DADOS_DIR=pasta  corre sobre outra versão dos dados/ (para provar que o teste apanha o que se estraga).
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const DADOS_DIR = process.env.DADOS_DIR || path.join(RAIZ, 'dados');
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

// Os «YoshiCat» sem artigo num texto (lista de pedaços à volta de cada um; vazia = certo).
function semArtigo(texto) {
  const erros = [];
  const re = /YoshiCat/g;
  let m;
  while ((m = re.exec(texto))) {
    const antes = texto.slice(0, m.index);
    if (!/(^|[^\p{L}])(el|El|del|Del|al|Al) $/u.test(antes)) erros.push('«…' + texto.slice(Math.max(0, m.index - 25), m.index + 8 + 15) + '…»');
  }
  return erros;
}

// Todos os textos es de um ficheiro de dados: [{ onde, texto }].
function textosEs(fonte, ficheiro) {
  const lista = [];
  function andar(o, caminho) {
    if (!o || typeof o !== 'object') return;
    Object.keys(o).forEach(function (k) {
      const v = o[k];
      if (k === 'es' && typeof v === 'string') lista.push({ onde: caminho + '.es', texto: v });
      else andar(v, caminho + '.' + k);
    });
  }
  vm.runInNewContext(fonte, { dadosAcrescentar: function (tipo, e) { andar(e, ficheiro + ' ' + tipo + ' ' + (e && e.id)); } });
  return lista;
}

function errosDaPasta(pasta) {
  const erros = [];
  fs.readdirSync(pasta).filter(function (f) { return /\.js$/.test(f); }).sort().forEach(function (f) {
    textosEs(fs.readFileSync(path.join(pasta, f), 'utf8'), f).forEach(function (t) {
      semArtigo(t.texto).forEach(function (x) { erros.push(t.onde + ': ' + x); });
    });
  });
  return erros;
}

// a) os dados reais
const ficheiros = fs.readdirSync(DADOS_DIR).filter(function (f) { return /\.js$/.test(f); });
const total = ficheiros.reduce(function (n, f) { return n + textosEs(fs.readFileSync(path.join(DADOS_DIR, f), 'utf8'), f).filter(function (t) { return /YoshiCat/.test(t.texto); }).length; }, 0);
ok(ficheiros.length >= 5 && total >= 5, '(a) há textos es com «YoshiCat» em dados/ (' + total + ' em ' + ficheiros.length + ' ficheiros)');
const erros = errosDaPasta(DADOS_DIR);
ok(erros.length === 0, '(a) em es, «YoshiCat» leva sempre artigo («el YoshiCat»); sem artigo:\n  ' + erros.join('\n  '));

// b) o teste apanha o erro
ok(semArtigo('El YoshiCat sube la colina.').length === 0 && semArtigo('Desde la colina, el YoshiCat mira el mar.').length === 0, '(b) «El YoshiCat» e «el YoshiCat» passam');
ok(semArtigo('Ya no cabe en el sombrero del YoshiCat. Al YoshiCat le gusta pensar.').length === 0, '(b) «del YoshiCat» e «Al YoshiCat» passam');
ok(semArtigo('YoshiCat y Chizo siguen su camino.').length === 1, '(b) «YoshiCat» no início da frase, sem artigo, falha');
ok(semArtigo('Desde la colina, YoshiCat mira el mar.').length === 1, '(b) «YoshiCat» a meio da frase, sem artigo, falha');
ok(semArtigo('Miguel YoshiCat y el YoshiCat.').length === 1 && semArtigo('Hotel YoshiCat').length === 1, '(b) «el» só conta como palavra inteira');
if (!process.env.DADOS_DIR) {
  const os = require('os');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'es-yoshicat-'));
  try {
    fs.readdirSync(DADOS_DIR).filter(function (f) { return /\.js$/.test(f); }).forEach(function (f) { fs.copyFileSync(path.join(DADOS_DIR, f), path.join(tmp, f)); });
    const caps = fs.readFileSync(path.join(tmp, 'capitulos.js'), 'utf8');
    const estragado = caps.replace('El YoshiCat y Chizo siguen su camino', 'YoshiCat y Chizo siguen su camino');
    ok(estragado !== caps, '(b) preparação: a conclusão es do cap26 tem «El YoshiCat y Chizo siguen su camino»');
    fs.writeFileSync(path.join(tmp, 'capitulos.js'), estragado);
    const e2 = errosDaPasta(tmp);
    ok(e2.length === 1 && /capitulos\.js capitulos cap26\.conclusao\.es/.test(e2[0]), '(b) uma cópia dos dados com «YoshiCat y Chizo siguen…» falha no cap26 (deu: ' + e2.join('; ') + ')');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

// c) js/i18n.js
function textosEsDoI18n(fonte) {
  const i = fonte.indexOf('const TRANSLATIONS = {');
  const ini = fonte.indexOf('{', i);
  let d = 0, fim = -1;
  for (let k = ini; k < fonte.length; k++) { if (fonte[k] === '{') d++; else if (fonte[k] === '}') { d--; if (d === 0) { fim = k; break; } } }
  const T = vm.runInNewContext('(' + fonte.slice(ini, fim + 1) + ')');
  return Object.keys(T.es).filter(function (k) { return typeof T.es[k] === 'string'; }).map(function (k) { return { onde: 'js/i18n.js es.' + k, texto: T.es[k] }; });
}
function semArtigoI18n(texto) {
  const limpo = texto.replace(/YoshiCat y la Quinta do Moscatel/g, 'NOME_DO_JOGO').replace(/, YoshiCat([.!?,])/g, ', VOCATIVO$1');
  return semArtigo(limpo);
}
function errosDoI18n(fonte) {
  const erros = [];
  textosEsDoI18n(fonte).forEach(function (t) { semArtigoI18n(t.texto).forEach(function (x) { erros.push(t.onde + ': ' + x); }); });
  return erros;
}
{
  const fonte = fs.readFileSync(path.join(RAIZ, 'js', 'i18n.js'), 'utf8');
  const textos = textosEsDoI18n(fonte);
  ok(textos.length > 300 && textos.filter(function (t) { return /YoshiCat/.test(t.texto); }).length >= 5, '(c) há textos es com «YoshiCat» em js/i18n.js');
  const e = errosDoI18n(fonte);
  ok(e.length === 0, '(c) em js/i18n.js (es), «YoshiCat» leva sempre artigo; sem artigo:\n  ' + e.join('\n  '));
  ok(semArtigoI18n('¡Ja! Lo intentamos, YoshiCat. ¡Vamos!').length === 0 && semArtigoI18n('YoshiCat y la Quinta do Moscatel').length === 0, '(c) o vocativo e o nome do jogo passam');
  const estragada = fonte.replace("'rima.intro': 'El YoshiCat y Chizo fueron", "'rima.intro': 'YoshiCat y Chizo fueron");
  ok(estragada !== fonte, '(c) preparação: rima.intro (es) tem «El YoshiCat y Chizo fueron»');
  const e2 = errosDoI18n(estragada);
  ok(e2.length === 1 && /es\.rima\.intro/.test(e2[0]), '(c) sem o artigo em rima.intro o teste falha (deu: ' + e2.join('; ') + ')');
}

if (falhas) { console.log('\n' + falhas + ' verificação(ões) falharam.'); process.exit(1); }
console.log('OK: em es, «YoshiCat» leva sempre artigo em dados/ (' + total + ' textos) e em js/i18n.js.');
