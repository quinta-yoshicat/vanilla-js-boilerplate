#!/usr/bin/env node
// O alemão (de) é uma língua OPCIONAL, DESLIGADA (constante única LINGUA_DE_ATIVA, em js/i18n.js). Parte 1: só a preparação.
// a) com LINGUA_DE_ATIVA a false: o botão «Deutsch» fica escondido e o jogo não aceita 'de' (nem por setLanguage, nem por
//    selecionarLingua/parâmetro de endereço, nem por um save com 'de', que também não é reposto: lê-se como português);
// b) a reserva é o português, chave a chave, nunca o inglês; se existir TRANSLATIONS.de, não tem chaves que não existam em pt;
// c) js/dados.js: de é opcional (aceite se vier, nunca exigido; vazio ou com < > & é recusado); pt, en e es continuam obrigatórias;
// d) o francês e o português do Brasil não mudaram.
// Parte 2: TRANSLATIONS.de com todas as chaves de fr (mesmos marcadores, tags e símbolos; YoshiCat e Fygmo II sem erros).
// Só lê; corre o jogo real num ambiente simulado (módulo vm). Uso: node scripts/verificar-lingua-de.js
// JS_DIR=pasta  INDEX_HTML=ficheiro  corre sobre outra versão (para provar que o teste apanha o que se estraga).
const fs = require('fs');
const path = require('path');
const { abrirJogo } = require('./_jogo-vm');

const RAIZ = path.join(__dirname, '..');
const JS_DIR = process.env.JS_DIR || path.join(RAIZ, 'js');
const INDEX_HTML = process.env.INDEX_HTML || path.join(RAIZ, 'index.html');
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

const jogo = abrirJogo({ jsDir: JS_DIR, explorar: true, estadoGuardado: JSON.stringify({ lang: 'de' }) });
const ev = jogo.ev;
const ativa = ev('LINGUA_DE_ATIVA');
ok(typeof ativa === 'boolean', 'LINGUA_DE_ATIVA devia ser uma constante true/false');
ok(ativa === false, 'nesta parte o alemão tem de continuar DESLIGADO (LINGUA_DE_ATIVA = false): ainda não há textos em alemão');
const html = fs.readFileSync(INDEX_HTML, 'utf8');
const botao = html.match(/<button[^>]*data-i18n="lingua\.de"[^>]*>/);
ok(botao !== null, 'o index.html devia ter o botão «Deutsch» (lingua.de) no ecrã Escolher Língua');
ok(ev('["pt", "en", "es", "fr", "de"].every(function (l) { return TRANSLATIONS[l]["lingua.de"] !== undefined; })'), 'lingua.de devia existir em pt, en, es, fr e de');

if (ativa === false) {
  ok(botao && /\shidden[\s>=]/.test(botao[0]), 'com LINGUA_DE_ATIVA a false o botão «Deutsch» devia estar escondido (hidden)');
  ev('renderLinguaScreen()');
  ok(ev('linguaDisponivel("de")') === false, 'com LINGUA_DE_ATIVA a false o alemão não devia estar disponível');
  ok(ev('currentLang') === 'pt', 'um save com lang "de" devia ler-se como português enquanto o alemão está desligado');
  ok(ev('state.lang') === 'de', 'o save com "de" não devia ser reposto (state.lang continua "de")');
  ok(ev('document.getElementById("btn-lingua-de").hidden') === true, 'o botão «Deutsch» devia continuar escondido depois de desenhar o ecrã');
  ev('setLanguage("de")');
  ok(ev('currentLang') === 'pt' && ev('state.lang') === 'de', 'setLanguage("de") devia ser ignorado com o alemão desligado');
  ev('selecionarLingua("de")');
  ok(ev('currentLang') === 'pt', 'selecionarLingua("de") (também por parâmetro de endereço) devia ser ignorado');
  ok(ev('t("lingua.de")') === '🇩🇪 Deutsch', 't() devia ter o nome da língua');
  ev('setLanguage("en")');
  ok(ev('currentLang') === 'en', 'as outras línguas continuam a escolher-se');
  ev('setLanguage("fr")');
  ok(ev('currentLang') === 'fr', 'o francês continua a escolher-se');
}

// b) a reserva é o português, nunca o inglês
ok(ev('linguaDisponivel("pt") && linguaDisponivel("en") && linguaDisponivel("es")'), 'pt, en e es continuam disponíveis');
const chavesPt = Object.keys(ev('TRANSLATIONS.pt'));
const de = ev('TRANSLATIONS.de');
ok(de !== undefined, 'devia existir TRANSLATIONS.de (com pelo menos o nome da língua)');
if (de) {
  const extra = Object.keys(de).filter(function (k) { return chavesPt.indexOf(k) === -1; });
  ok(extra.length === 0, 'TRANSLATIONS.de tem chaves que não existem em pt: ' + extra.slice(0, 5).join(', '));
  // Parte 2: o alemão tem exatamente as chaves do francês (e as de pt), com os mesmos {marcadores}, tags e símbolos.
  const chavesFr = Object.keys(ev('TRANSLATIONS.fr'));
  const faltam = chavesFr.filter(function (k) { return de[k] === undefined || String(de[k]).trim() === ''; });
  ok(faltam.length === 0, 'TRANSLATIONS.de devia ter todas as chaves de fr; faltam ' + faltam.length + ': ' + faltam.slice(0, 5).join(', '));
  ok(Object.keys(de).length === chavesFr.length, 'TRANSLATIONS.de devia ter ' + chavesFr.length + ' chaves (tem ' + Object.keys(de).length + ')');
  const pt = ev('TRANSLATIONS.pt');
  const marc = function (x) { return (String(x).match(/\{[^}]*\}/g) || []).sort().join(','); };
  const tags = function (x) { return (String(x).match(/<[^>]*>/g) || []).join(''); };
  const simb = function (x) { return (String(x).match(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B05\u00D7\u00B7\u00AB\u00BB+%\u2026\u2014]/gu) || []).join(''); };
  Object.keys(de).forEach(function (k) {
    if (pt[k] === undefined) return;
    ok(marc(de[k]) === marc(pt[k]), 'a chave ' + k + ' em de devia ter os mesmos {marcadores} que pt');
    ok(tags(de[k]) === tags(pt[k]), 'a chave ' + k + ' em de devia ter as mesmas tags que pt');
    ok(simb(de[k]) === simb(pt[k]), 'a chave ' + k + ' em de devia ter os mesmos símbolos que pt');
    ['YoshiCat', 'Fygmo II', 'Chizo'].forEach(function (termo) {
      if (pt[k].indexOf(termo) !== -1) ok(String(de[k]).indexOf(termo) !== -1, 'a chave ' + k + ' em de devia manter «' + termo + '» sem traduzir');
    });
    ok(!/Fygmo 2|Yoshi_Cat|YoshiCat_|Fygmo Ii|Fygmo ii/.test(de[k]), 'a chave ' + k + ' em de tem uma grafia errada de YoshiCat/Fygmo II');
    ok(!/[<>&]/.test(String(de[k]).replace(/<[^>]*>/g, '')), 'a chave ' + k + ' em de tem < > ou & fora de tags');
  });
  // A reserva é o português, chave a chave, nunca o inglês: tira-se uma chave a de e vê-se o que t() dá.
  const chave = 'camara.fala';
  ok(pt[chave] !== ev('TRANSLATIONS.en[' + JSON.stringify(chave) + ']'), 'a chave de teste devia ser diferente em pt e en (para provar que a reserva não é en)');
  const r = ev('(function () { const k = ' + JSON.stringify(chave) + ', guardado = TRANSLATIONS.de[k]; delete TRANSLATIONS.de[k]; currentLang = "de"; const r = t(k); currentLang = "pt"; TRANSLATIONS.de[k] = guardado; return r; })()');
  ok(r === pt[chave], 'uma chave sem alemão devia dar o português (pt), chave a chave, nunca o inglês');
  ok(ev('(function () { currentLang = "de"; const r = t(' + JSON.stringify(chave) + '); currentLang = "pt"; return r; })()') === de[chave], 'com currentLang "de" t() devia dar o texto alemão');
}
ok(ev('(function () { currentLang = "de"; const r = textoNaLingua({ pt: "P", en: "E", es: "S" }); currentLang = "pt"; return r; })()') === 'P', 'textoNaLingua sem de devia dar o português');
ok(ev('(function () { currentLang = "de"; const r = textoNaLingua({ pt: "P", en: "E", es: "S", de: "D" }); currentLang = "pt"; return r; })()') === 'D', 'textoNaLingua com de devia dar o alemão (quando a língua estiver ligada)');
ok(ev('LOCALE_DO_IDIOMA.de') === 'de-DE', 'o locale das datas em alemão devia ser de-DE');

// c) o que o dados.js aceita: de opcional (aceite se vier, nunca exigido)
function palavra(id, expl) { return JSON.stringify({ id: id, palavra: id.replace(/_/g, ''), explicacao: expl }); }
ok(ev('JSON.stringify(DADOS_LINGUAS)') === '["pt","en","es"]', 'DADOS_LINGUAS devia continuar a ser só pt, en e es');
ok(ev('DADOS_LINGUAS_OPCIONAIS.indexOf("de") !== -1'), 'de devia ser uma língua opcional dos dados');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_de_a', { pt: 'a', en: 'b', es: 'c' }) + ')') === true, 'uma palavra só com pt, en e es devia entrar (de não é exigido)');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_de_b', { pt: 'a', en: 'b', es: 'c', de: 'd' }) + ')') === true, 'uma palavra com de devia entrar');
ok(ev('PALAVRAS_DA_QUINTA.filter(function (p) { return p.id === "teste_de_b"; })[0].explicacao.de') === 'd', 'o de de uma entrada aceite devia ficar guardado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_de_c', { pt: 'a', en: 'b', es: 'c', de: '' }) + ')') === false, 'um de vazio devia ser ignorado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_de_d', { pt: 'a', en: 'b', es: 'c', de: 'a<b' }) + ')') === false, 'um de com < devia ser ignorado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_de_e', { pt: 'a', en: 'b', es: 'c', de: 'a&b' }) + ')') === false, 'um de com & devia ser ignorado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_de_f', { pt: 'a', en: 'b', de: 'd' }) + ')') === false, 'sem es continua a ser ignorada (de não substitui as 3 obrigatórias)');
// A prova às cegas valida cada língua opcional que venha: de não pode rebentar nem deixar passar o nome de uma cor.
ok(ev('dadosAcrescentar("provas", ' + JSON.stringify({ id: 'teste_de_prova', cor: 1, texto: { pt: 'Nariz fresco.', en: 'Fresh nose.', es: 'Nariz fresca.', de: 'Frische Nase.' } }) + ')') === true, 'uma descrição da prova com de devia entrar');
ok(ev('dadosAcrescentar("provas", ' + JSON.stringify({ id: 'teste_de_prova2', cor: 1, texto: { pt: 'Nariz fresco.', en: 'Fresh nose.', es: 'Nariz fresca.', de: 'Ein Bernstein im Glas.' } }) + ')') === false, 'uma descrição da prova com o nome de uma cor em de devia ser ignorada');

if (falhas > 0) { console.log('\n' + falhas + ' falha(s).'); process.exit(1); }
console.log('OK: o alemão é opcional e está escondido (LINGUA_DE_ATIVA = ' + ativa + ').');
