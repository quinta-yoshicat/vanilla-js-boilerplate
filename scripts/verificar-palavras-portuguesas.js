#!/usr/bin/env node
// Palavras portuguesas que não devem aparecer fora do português nos TEXTOS DOS NÍVEIS 11 em diante: o nome do nível (dados/niveis.js),
// a história (dados/historias.js), o capítulo (dados/capitulos.js) e as entradas da Enciclopédia com nivelMinimo 11 ou mais
// (dados/enciclopedia.js). São os textos que o Agente (propor nível) escreve. O pt e o ptbr não se verificam.
// a) «Lagar»: com maiúscula a meio da frase é o Lagar da Quinta (o termo fixo do jogo); um lagar de verdade, numa história, leva a
//    palavra da língua («pressoir», «Kelter», «torchio», «давильня», «wine press»…). Em uk e ru também nunca «лагар» em cirílico.
//    EXCEÇÕES (a lista é só esta): hi e ind, onde os glossários (mestre/GLOSSARIO-HI.md e GLOSSARIO-ID.md) mandam usar «लागार» e
//    «Lagar» para o lagar do vinho.
// b) «talha» (e «талья», «ताल्या», «تاليا»): só como nome do vinho, colado à palavra vinho de cada língua («talha wine», «vino de
//    talha», «vin de talha», «Talha-Wein», «vino di talha», «вино talha», «вино талья», «ताल्या वाइन», «anggur talha», «نبيذ التاليا»).
//    O pote é «jar», «tinaja», «jarre», «Tongefäß», «giara», «посудина», «сосуд», «मटका», «guci», «جرة». Sem exceções.
// c) prova que o teste apanha o que se estraga (frases soltas e uma cópia dos dados).
//
// Uso: node scripts/verificar-palavras-portuguesas.js
// DADOS_DIR=pasta  corre sobre outra versão dos dados/ (para provar que o teste apanha o que se estraga).
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const DADOS_DIR = process.env.DADOS_DIR || path.join(RAIZ, 'dados');
const PRIMEIRO_NIVEL = 11;
const NAO_VERIFICAR = ['pt', 'ptbr'];
const EXCECOES_LAGAR = ['hi', 'ind']; // os glossários mandam usar «लागार» (hi) e «Lagar» (ind) para o lagar do vinho
// «talha» como nome do vinho, em cada língua (o resto das ocorrências é erro).
const VINHO_DE_TALHA = {
  en: /\btalha[ -]wines?\b/giu,
  es: /\bvinos? de talha\b/giu,
  fr: /\bvins? de talha\b/giu,
  de: /\bTalha-Wein\p{L}*/gu,
  it: /\bvin[oi] di talha\b/giu,
  uk: /(^|[^\p{L}])вин\p{L}* talha(?![\p{L}])/giu,
  ru: /(^|[^\p{L}])вин\p{L}* талья(?![\p{L}])/giu,
  hi: /ताल्या वाइन/gu,
  ind: /\banggur talha\b/giu,
  ar: /نبيذ التاليا/gu,
};
const PALAVRA_TALHA = /talha|талья|ताल्या|تاليا/giu;

let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }
const pedaco = function (t, i, n) { return '«…' + t.slice(Math.max(0, i - 25), i + n + 20) + '…»'; };

// a) «Lagar» a meio da frase (ou «лагар» em uk e ru). Devolve a lista de erros de um texto.
function errosLagar(lingua, texto) {
  if (EXCECOES_LAGAR.indexOf(lingua) !== -1) return [];
  const erros = [];
  const re = /(^|[^\p{L}])(Lagar|Лагар)/gu;
  let m;
  while ((m = re.exec(texto))) {
    const i = m.index + m[1].length;
    const antes = texto.slice(0, i).replace(/[\s«»"“”'‘’(¡¿]+$/u, '');
    if (antes !== '' && !/[.!?…:]$/u.test(antes)) erros.push('«' + m[2] + '» a meio da frase ' + pedaco(texto, i, m[2].length));
  }
  if ((lingua === 'uk' || lingua === 'ru') && /лагар/iu.test(texto.replace(/(^|[.!?…]\s*)Лагар/gu, '$1'))) {
    const j = texto.search(/лагар/iu);
    if (!erros.length) erros.push('«лагар» em ' + lingua + ' ' + pedaco(texto, j, 5));
  }
  return erros;
}

// b) «talha» fora do nome do vinho. Devolve a lista de erros de um texto.
function errosTalha(lingua, texto) {
  const certo = VINHO_DE_TALHA[lingua];
  const limpo = certo ? texto.replace(certo, function (x) { return x.replace(PALAVRA_TALHA, function (w) { return '#'.repeat(w.length); }); }) : texto;
  const erros = [];
  let m;
  PALAVRA_TALHA.lastIndex = 0;
  while ((m = PALAVRA_TALHA.exec(limpo))) erros.push('«' + m[0] + '» fora do nome do vinho ' + pedaco(texto, m.index, m[0].length));
  return erros;
}

// Os textos dos níveis: [{ onde, lingua, texto }].
function textosDosNiveis(pasta) {
  const lista = [];
  function andar(o, onde) {
    if (!o || typeof o !== 'object') return;
    Object.keys(o).forEach(function (k) {
      const v = o[k];
      if (typeof v === 'string' && /^[a-z]{2,4}$/.test(k) && k !== 'id' && NAO_VERIFICAR.indexOf(k) === -1 && /\p{L}/u.test(v)) {
        if (['foto', 'imagem', 'caminho', 'tipo', 'som'].indexOf(k) === -1) lista.push({ onde: onde + '.' + k, lingua: k, texto: v });
      } else if (v && typeof v === 'object') andar(v, onde + '.' + k);
    });
  }
  const nivelDe = {
    niveis: function (e) { return Number((/^nivel_(\d+)$/.exec(e.id) || [])[1]); },
    historias: function (e) { return e.nivel; },
    capitulos: function (e) { return e.nivel; },
    enciclopedia: function (e) { return e.nivelMinimo; },
  };
  const campos = { niveis: ['nome'], historias: ['falas'], capitulos: ['titulo', 'objetivo', 'conclusao'], enciclopedia: ['titulo', 'texto'] };
  Object.keys(nivelDe).forEach(function (tipo) {
    vm.runInNewContext(fs.readFileSync(path.join(pasta, tipo + '.js'), 'utf8'), {
      dadosAcrescentar: function (t, e) {
        if (t !== tipo || !e || !(nivelDe[tipo](e) >= PRIMEIRO_NIVEL)) return;
        campos[tipo].forEach(function (c) { andar(e[c], tipo + ' ' + e.id + '.' + c); });
      },
    });
  });
  return lista;
}

function errosDaPasta(pasta) {
  const erros = [];
  textosDosNiveis(pasta).forEach(function (t) {
    errosLagar(t.lingua, t.texto).concat(errosTalha(t.lingua, t.texto)).forEach(function (x) { erros.push(t.onde + ': ' + x); });
  });
  return erros;
}

// ---------- a) e b): os dados reais ----------
const textos = textosDosNiveis(DADOS_DIR);
const linguas = Array.from(new Set(textos.map(function (t) { return t.lingua; }))).sort();
ok(textos.length > 500 && ['ar', 'de', 'en', 'es', 'fr', 'hi', 'ind', 'it', 'ru', 'uk'].every(function (l) { return linguas.indexOf(l) !== -1; }), '(a) os textos dos níveis 11 em diante estão todos a ser lidos, nas 10 línguas além do pt (' + textos.length + ' textos: ' + linguas.join(', ') + ')');
ok(textos.some(function (t) { return t.onde.indexOf('enciclopedia talha_cucufate.texto.ind') === 0 && /Lagar/.test(t.texto); }), '(a) preparação: a entrada talha_cucufate em ind tem «Lagar» (a exceção é usada)');
const erros = errosDaPasta(DADOS_DIR);
ok(erros.length === 0, '(a/b) palavras portuguesas fora do português nos textos dos níveis:\n  ' + erros.join('\n  '));

// ---------- c) o teste apanha o que se estraga ----------
ok(errosLagar('fr', 'Elle avait une poterie et un Lagar à vin.').length === 1 && errosLagar('de', 'Sie hatte einen Lagar für Wein.').length === 1, '(c) «Lagar» a meio da frase em fr e de falha');
['en', 'es', 'it', 'ru', 'ar'].forEach(function (l) { ok(errosLagar(l, 'xx un Lagar yy').length === 1, '(c) «Lagar» a meio da frase em ' + l + ' falha'); });
ok(errosLagar('uk', 'У ній був Лагар для вина.').length === 1 && errosLagar('ru', 'Там был лагар.').length === 1, '(c) «Лагар» e «лагар» em uk e ru falham');
ok(errosLagar('es', 'Tenía un lagar de vino.').length === 0 && errosLagar('es', 'Lagar de vino. Lagar viejo.').length === 0, '(c) em es, «lagar» com minúscula e «Lagar» no início da frase passam');
ok(errosLagar('ind', 'Tempat itu punya sebuah Lagar untuk anggur.').length === 0 && errosLagar('hi', 'वाइन के लिए एक लागार था।').length === 0, '(c) hi e ind são as exceções');
ok(errosTalha('en', 'Talha wine is Roman. The capital of talha wine.').length === 0 && errosTalha('en', 'inside a large clay talha').length === 1, '(c) en: «talha wine» passa, «clay talha» falha');
ok(errosTalha('fr', 'le vin de talha dans une grande jarre').length === 0 && errosTalha('fr', 'les talhas de terre').length === 1, '(c) fr: «vin de talha» passa, «les talhas» falha');
ok(errosTalha('de', 'Der Talha-Wein und die Hauptstadt des Talha-Weins').length === 0 && errosTalha('de', 'in derselben Talha').length === 1, '(c) de: «Talha-Wein(s)» passa, «Talha» sozinho falha');
ok(errosTalha('uk', 'Вино talha і столиця вина talha').length === 0 && errosTalha('uk', 'у посудинах talha').length === 1, '(c) uk: «вино/вина talha» passa, «посудинах talha» falha');
ok(errosTalha('ru', 'Вино талья и следы вина талья').length === 0 && errosTalha('ru', 'в сосудах талья').length === 1, '(c) ru: «вино/вина талья» passa, «сосудах талья» falha');
ok(errosTalha('hi', 'ताल्या वाइन').length === 0 && errosTalha('hi', 'एक ताल्या में').length === 1, '(c) hi: «ताल्या वाइन» passa, «एक ताल्या» falha (sem exceção)');
ok(errosTalha('ind', 'Anggur talha').length === 0 && errosTalha('ind', 'di talha yang sama').length === 1, '(c) ind: «anggur talha» passa, «di talha» falha (sem exceção)');
ok(errosTalha('ar', 'نبيذ التاليا').length === 0 && errosTalha('ar', 'جرار التاليا').length === 1, '(c) ar: «نبيذ التاليا» passa, «جرار التاليا» falha');
ok(errosTalha('es', 'el vino de tinaja').length === 0 && errosTalha('it', 'il vino di talha, la talha').length === 1, '(c) es e it: o pote com a palavra portuguesa falha');
if (!process.env.DADOS_DIR) {
  const os = require('os');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'palavras-pt-'));
  try {
    fs.readdirSync(DADOS_DIR).filter(function (f) { return /\.js$/.test(f); }).forEach(function (f) { fs.copyFileSync(path.join(DADOS_DIR, f), path.join(tmp, f)); });
    const enc = fs.readFileSync(path.join(tmp, 'enciclopedia.js'), 'utf8');
    const estragada = enc.replace('une poterie et un pressoir à vin', 'une poterie et un Lagar à vin').replace('in einem großen Tongefäß, und der Wein', 'in einem großen Tongefäß, der Talha, und der Wein');
    ok(estragada !== enc, '(c) preparação: talha_cucufate (fr) e talha_romana (de) têm o texto esperado');
    fs.writeFileSync(path.join(tmp, 'enciclopedia.js'), estragada);
    const e2 = errosDaPasta(tmp);
    ok(e2.length === 2 && e2.some(function (x) { return /talha_cucufate\.texto\.fr: «Lagar»/.test(x); }) && e2.some(function (x) { return /talha_romana\.texto\.de: «Talha»/.test(x); }), '(c) uma cópia dos dados com «un Lagar à vin» e «der Talha» falha nesses 2 sítios (deu: ' + e2.join('; ') + ')');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

if (falhas) { console.log('\n' + falhas + ' verificação(ões) falharam.'); process.exit(1); }
console.log('OK: nos textos dos níveis 11 em diante, «Lagar» e «talha» só onde devem estar (' + textos.length + ' textos; exceções do Lagar: ' + EXCECOES_LAGAR.join(' e ') + ').');
