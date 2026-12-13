#!/usr/bin/env node
// O francês (fr) é uma língua OPCIONAL até estar completa (constante única LINGUA_FR_ATIVA, em js/i18n.js).
// a) com LINGUA_FR_ATIVA a false: o botão «Français» fica escondido e o jogo não aceita 'fr' (nem por
//    setLanguage, nem por um save com 'fr', que também não é reposto);
// b) se existir TRANSLATIONS.fr, não tem chaves que não existam em pt;
// c) com LINGUA_FR_ATIVA a true: TRANSLATIONS.fr tem exatamente as chaves de pt e as listas e dicionários
//    de código (Enciclopédia, palavras, visitas, objetivos, prova, locale) têm fr completo;
// d) «YoshiCat», «Fygmo II» e «Chizo» não são traduzidos (onde pt os diz, fr di-los igual).
// Só lê; corre o jogo real num ambiente simulado (módulo vm). Uso: node scripts/verificar-lingua-fr.js
// JS_DIR=pasta  INDEX_HTML=ficheiro  corre sobre outra versão (para provar que o teste apanha o que se estraga).
const fs = require('fs');
const path = require('path');
const { abrirJogo } = require('./_jogo-vm');

const RAIZ = path.join(__dirname, '..');
const JS_DIR = process.env.JS_DIR || path.join(RAIZ, 'js');
const INDEX_HTML = process.env.INDEX_HTML || path.join(RAIZ, 'index.html');
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

const jogo = abrirJogo({ jsDir: JS_DIR, explorar: true, estadoGuardado: JSON.stringify({ lang: 'fr' }) });
const ev = jogo.ev;
const ativa = ev('LINGUA_FR_ATIVA');
ok(typeof ativa === 'boolean', 'LINGUA_FR_ATIVA devia ser uma constante true/false');
const html = fs.readFileSync(INDEX_HTML, 'utf8');
const botao = html.match(/<button[^>]*data-i18n="lingua\.fr"[^>]*>/);
ok(botao !== null, 'o index.html devia ter o botão «Français» (lingua.fr) no ecrã Escolher Língua');
ok(ev('Object.keys(TRANSLATIONS).filter(function (l) { return l !== "fr" && l !== "ptbr" && l !== "de" && l !== "it" && l !== "uk" && l !== "ind"; }).every(function (l) { return TRANSLATIONS[l]["lingua.fr"] !== undefined; })'), 'lingua.fr devia existir em pt, en e es');

const chavesPt = Object.keys(ev('TRANSLATIONS.pt'));
const fr = ev('TRANSLATIONS.fr');

if (ativa === false) {
  // a) escondido e inacessível
  ok(botao && /\shidden[\s>=]/.test(botao[0]), 'com LINGUA_FR_ATIVA a false o botão «Français» devia estar escondido (hidden)');
  jogo.ev('renderLinguaScreen()');
  ok(ev('linguaDisponivel("fr")') === false, 'com LINGUA_FR_ATIVA a false o francês não devia estar disponível');
  ok(ev('currentLang') === 'pt', 'um save com lang "fr" devia ler-se como português enquanto o francês está desligado');
  ok(ev('state.lang') === 'fr', 'o save com "fr" não devia ser reposto (state.lang continua "fr")');
  ev('setLanguage("fr")');
  ok(ev('currentLang') === 'pt' && ev('state.lang') === 'fr', 'setLanguage("fr") devia ser ignorado com o francês desligado');
  ev('selecionarLingua("fr")');
  ok(ev('currentLang') === 'pt', 'selecionarLingua("fr") (também por parâmetro de endereço) devia ser ignorado');
  ev('setLanguage("en")');
  ok(ev('currentLang') === 'en', 'as outras línguas continuam a escolher-se');
  ok(ev('t("lingua.fr")') !== 'lingua.fr', 't() devia ter o nome da língua');
}

if (ativa === true) {
  // a') ligado: o botão «Français» aparece, o jogo aceita 'fr', o <html lang> acompanha e a escolha fica guardada
  ev('document.documentElement = { lang: "" }');
    ev('document.getElementById("btn-lingua-fr").hidden = true');   // como está no index.html à partida
  jogo.ev('renderLinguaScreen()');
  ok(ev('document.getElementById("btn-lingua-fr").hidden') === false, 'com LINGUA_FR_ATIVA a true o botão «Français» devia aparecer no ecrã Escolher Língua (sem hidden)');
  ok(botao && /selecionarLingua\('fr'\)/.test(botao[0]), 'o botão «Français» devia chamar selecionarLingua(\'fr\')');
  ok(ev('linguaDisponivel("fr")') === true, 'com LINGUA_FR_ATIVA a true o francês devia estar disponível');
  ok(ev('currentLang') === 'fr' && ev('state.lang') === 'fr', 'um save com lang "fr" devia ler-se como francês com o francês ligado');
  ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');   // o ecrã e o balão não existem aqui
  ev('setLanguage("en")');
  ok(ev('currentLang') === 'en' && ev('document.documentElement.lang') === 'en', 'as outras línguas continuam a escolher-se (e o <html lang> acompanha)');
  ev('selecionarLingua("fr")');
  ok(ev('currentLang') === 'fr' && ev('state.lang') === 'fr', 'escolher «Français» devia mudar a língua para fr e guardá-la em state.lang');
  ok(ev('document.documentElement.lang') === 'fr', 'ao escolher francês o <html lang> devia passar a fr');
  ok(ev('__irPara') === 'home', 'escolher a língua devia voltar ao ecrã inicial');
  ok(JSON.parse(jogo.guardado['yoshicat_quinta_state_v2']).lang === 'fr', 'a escolha do francês devia ficar guardada no save (lang = "fr")');
  ev('setLanguage("pt")');
  ok(JSON.parse(jogo.guardado['yoshicat_quinta_state_v2']).lang === 'pt' && ev('document.documentElement.lang') === 'pt', 'voltar ao português também se guarda e o <html lang> acompanha');
  ev('selecionarLingua("fr")');
  ok(ev('localeAtual()') === 'fr-FR', 'em francês o locale das datas devia ser fr-FR');
  ok(ev('t("lingua.fr")') !== 'lingua.fr', 't() devia ter o nome da língua');
  ok(ev('JSON.stringify(Object.keys(TRANSLATIONS).sort())') === '["ar","de","en","es","fr","hi","ind","it","pt","ptbr","ru","uk"]', 'as línguas pt, en, es e fr (e o ptbr, o de, o it, o uk, o ind, o ar, o ru e o hi, este ainda desligado) devem existir');
  ok((html.match(/selecionarLingua\('/g) || []).length === 12 && /id="btn-lingua-ptbr"[^>]*\shidden[\s>=]/.test(html), 'o ecrã Escolher Língua devia ter 12 botões de língua (pt, ptbr, en, es, fr, de, it, uk, ind, ar, ru, hi; o do ptbr, o do de, o do it, o do uk, o do ind, o do ar, o do ru e o do hi nascem com hidden e o ecrã mostra-os conforme as constantes)');
}

// b) fr nunca tem chaves a mais
if (fr) {
  const extra = Object.keys(fr).filter(function (k) { return chavesPt.indexOf(k) === -1; });
  ok(extra.length === 0, 'TRANSLATIONS.fr tem chaves que não existem em pt: ' + extra.slice(0, 5).join(', '));
}

// d) termos fixos: onde pt os diz, fr (se existir) di-los igual
const FIXOS = ['YoshiCat', 'Fygmo II', 'Chizo'];
if (fr) {
  Object.keys(fr).forEach(function (k) {
    const pt = ev('TRANSLATIONS.pt')[k] || '';
    FIXOS.forEach(function (termo) {
      if (pt.indexOf(termo) !== -1) ok(String(fr[k]).indexOf(termo) !== -1, 'a chave ' + k + ' em fr devia manter «' + termo + '» sem traduzir');
    });
  });
}

// c) com o francês ativo, tudo completo
if (ativa === true) {
  ok(fr !== undefined, 'com LINGUA_FR_ATIVA a true devia existir TRANSLATIONS.fr');
  if (fr) {
    const faltam = chavesPt.filter(function (k) { return fr[k] === undefined; });
    ok(faltam.length === 0, 'TRANSLATIONS.fr devia ter as mesmas chaves que pt; faltam ' + faltam.length + ': ' + faltam.slice(0, 5).join(', '));
  }
  ok(ev('LOCALE_DO_IDIOMA.fr') === 'fr-FR', 'o locale das datas em fr devia ser fr-FR');
  const textoCompleto = 'function (t) { return t && typeof t.fr === "string" && t.fr.trim() !== ""; }';
  ok(ev('Array.isArray(ENCYCLOPEDIA_ENTRIES.fr) && ENCYCLOPEDIA_ENTRIES.fr.length === ENCYCLOPEDIA_ENTRIES.pt.length'), 'ENCYCLOPEDIA_ENTRIES.fr devia ter tantas entradas como pt');
  ok(ev('PALAVRAS_DA_QUINTA.every(function (p) { return (' + textoCompleto + ')(p.explicacao); })'), 'todas as palavras da Quinta precisam de explicacao.fr');
  ok(ev('VISITAS.every(function (v) { return (' + textoCompleto + ')(v.texto); })'), 'todas as visitas precisam de texto.fr');
  ok(ev('PROVA_DESCRICOES.every(function (p) { return (' + textoCompleto + ')(p.texto); })'), 'todas as descrições da prova precisam de texto.fr');
  ok(ev('[].concat(OBJETIVOS_POOL_A, OBJETIVOS_POOL_B).every(function (o) { return !o.texto || (' + textoCompleto + ')(o.texto); })'), 'todos os objetivos precisam de texto.fr');
}

// O que o dados.js aceita: fr opcional (aceite se vier, nunca exigido).
const base = { id: 'teste_fr_palavra', palavra: 'Testefr', explicacao: { pt: 'a', en: 'b', es: 'c' } };
ok(ev('dadosAcrescentar("palavras", ' + JSON.stringify(base) + ')') === true, 'uma palavra só com pt, en e es devia entrar (fr não é exigido)');
const comFr = { id: 'teste_fr_palavra2', palavra: 'Testefr2', explicacao: { pt: 'a', en: 'b', es: 'c', fr: 'd' } };
ok(ev('dadosAcrescentar("palavras", ' + JSON.stringify(comFr) + ')') === true, 'uma palavra com fr devia entrar');
ok(ev('PALAVRAS_DA_QUINTA.filter(function (p) { return p.id === "teste_fr_palavra2"; })[0].explicacao.fr') === 'd', 'o fr de uma entrada aceite devia ficar guardado');
const fraco = { id: 'teste_fr_palavra3', palavra: 'Testefr3', explicacao: { pt: 'a', en: 'b', es: 'c', fr: '' } };
ok(ev('dadosAcrescentar("palavras", ' + JSON.stringify(fraco) + ')') === false, 'um fr vazio devia ser ignorado');
ok(ev('dadosAcrescentar("palavras", ' + JSON.stringify({ id: 'teste_fr_palavra4', palavra: 'Testefr4', explicacao: { pt: 'a', en: 'b', fr: 'd' } }) + ')') === false, 'sem es continua a ser ignorada (fr não substitui as 3 obrigatórias)');
ok(ev('JSON.stringify(DADOS_LINGUAS)') === '["pt","en","es"]', 'DADOS_LINGUAS devia continuar a ser só pt, en e es');
ok(ev('localeAtual()') === 'pt-PT' || ev('localeAtual()') === 'en-GB' || ev('localeAtual()') === 'fr-FR', 'localeAtual devia dar o locale da língua atual');

if (falhas > 0) { console.log('\n' + falhas + ' falha(s).'); process.exit(1); }
console.log('OK: o francês é opcional e está ' + (ativa ? 'ligado' : 'escondido') + ' (LINGUA_FR_ATIVA = ' + ativa + ').');
