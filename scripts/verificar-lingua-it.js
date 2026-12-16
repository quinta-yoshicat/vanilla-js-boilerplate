#!/usr/bin/env node
// O italiano (it) é uma língua OPCIONAL e está LIGADA (constante única LINGUA_IT_ATIVA = true, em js/i18n.js).
// a) ligada: o botão «Italiano» aparece, o jogo aceita 'it' (setLanguage, selecionarLingua, um save com 'it'), o <html lang> acompanha
//    e a escolha fica guardada; o que não tenha italiano cai para o português. (Com a constante a false o botão voltava a esconder-se.);
// b) a reserva é o português, chave a chave, nunca o inglês; TRANSLATIONS.it não tem chaves que não existam em pt;
// c) js/dados.js: it é opcional (aceite se vier, nunca exigido; vazio ou com < > & é recusado); pt, en e es continuam obrigatórias;
// d) o francês, o português do Brasil e o alemão não mudaram.
// Parte 2: TRANSLATIONS.it com todas as chaves de de (mesmos marcadores, tags e símbolos; YoshiCat e Fygmo II sem erros).
// Parte 3: Proteger, capítulos, visitas e encomendas em italiano.
// Parte 7: a Enciclopédia em it no código, a prova, o lang do html, o livro do Mestre, as rimas e a verificação de que nada falta onde há fr.
// Parte 6a: dados/ (niveis, objetivos, capitulos, visitas, palavras) em italiano e as regras da prova às cegas.
// Só lê; corre o jogo real num ambiente simulado (módulo vm). Uso: node scripts/verificar-lingua-it.js
// JS_DIR=pasta  INDEX_HTML=ficheiro  corre sobre outra versão (para provar que o teste apanha o que se estraga).
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { abrirJogo } = require('./_jogo-vm');

const RAIZ = path.join(__dirname, '..');
const JS_DIR = process.env.JS_DIR || path.join(RAIZ, 'js');
const INDEX_HTML = process.env.INDEX_HTML || path.join(RAIZ, 'index.html');
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

const jogo = abrirJogo({ jsDir: JS_DIR, explorar: true, estadoGuardado: JSON.stringify({ lang: 'it' }) });
const ev = jogo.ev;
const ativa = ev('LINGUA_IT_ATIVA');
ok(typeof ativa === 'boolean', 'LINGUA_IT_ATIVA devia ser uma constante true/false');
ok(ativa === true, 'o italiano está LIGADO (LINGUA_IT_ATIVA = true)');
const html = fs.readFileSync(INDEX_HTML, 'utf8');
const botao = html.match(/<button[^>]*data-i18n="lingua\.it"[^>]*>/);
ok(botao !== null, 'o index.html devia ter o botão «Italiano» (lingua.it) no ecrã Escolher Língua');
ok(ev('["pt", "en", "es", "fr", "de", "it"].every(function (l) { return TRANSLATIONS[l]["lingua.it"] !== undefined; })'), 'lingua.it devia existir em pt, en, es, fr, de e it');

if (ativa === true) {
  // a) ligado: o botão «Italiano» aparece, o jogo aceita 'it', o <html lang> acompanha e a escolha fica guardada
  ev('document.documentElement = { lang: "" }');
  ev('document.getElementById("btn-lingua-it").hidden = true');   // como está no index.html à partida
  ok(botao && /\shidden[\s>=]/.test(botao[0]), 'no index.html o botão «Italiano» começa com hidden (o jogo é que o mostra)');
  ev('renderLinguaScreen()');
  ok(ev('document.getElementById("btn-lingua-it").hidden') === false, 'com LINGUA_IT_ATIVA a true o botão «Italiano» devia aparecer no ecrã Escolher Língua (sem hidden)');
  ok(botao && /selecionarLingua\('it'\)/.test(botao[0]), 'o botão «Italiano» devia chamar selecionarLingua(\'it\')');
  ok(ev('linguaDisponivel("it")') === true, 'com LINGUA_IT_ATIVA a true o italiano devia estar disponível');
  ok(ev('currentLang') === 'it' && ev('state.lang') === 'it', 'um save com lang "it" devia ler-se como italiano com o italiano ligado');
  ok(ev('t("home.title")') === ev('TRANSLATIONS.it["home.title"]') && ev('t("home.title")') !== ev('TRANSLATIONS.pt["home.title"]'), 'com o save em italiano t() devia dar os textos em italiano');
  // quem não tem italiano numa chave cai no português (nunca no inglês), como no francês
  ok(ev('(function () { const k = "camara.fala", c = Object.assign({}, TRANSLATIONS.it); delete TRANSLATIONS.it[k]; const r = t(k); Object.keys(TRANSLATIONS.it).forEach(function (x) { delete TRANSLATIONS.it[x]; }); Object.assign(TRANSLATIONS.it, c); return r === TRANSLATIONS.pt[k] && r !== TRANSLATIONS.en[k]; })()'), 'uma chave sem italiano devia dar o português (pt) com o save em italiano, nunca o inglês');
  ok(ev('textoNaLingua({ pt: "P", en: "E", es: "S", fr: "F" })') === 'P', 'um texto de dados sem it devia dar o português com o save em italiano');
  ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');   // o ecrã e o balão não existem aqui
  ev('setLanguage("en")');
  ok(ev('currentLang') === 'en' && ev('document.documentElement.lang') === 'en', 'as outras línguas continuam a escolher-se (e o <html lang> acompanha)');
  ev('setLanguage("fr")');
  ok(ev('currentLang') === 'fr' && ev('document.documentElement.lang') === 'fr', 'o francês continua a escolher-se');
  ev('setLanguage("de")');
  ok(ev('currentLang') === 'de' && ev('document.documentElement.lang') === 'de', 'o alemão continua a escolher-se');
  ev('selecionarLingua("it")');
  ok(ev('currentLang') === 'it' && ev('state.lang') === 'it', 'escolher «Italiano» devia mudar a língua para it e guardá-la em state.lang');
  ok(ev('document.documentElement.lang') === 'it', 'ao escolher italiano o <html lang> devia passar a it');
  ok(ev('__irPara') === 'home', 'escolher a língua devia voltar ao ecrã inicial');
  ok(JSON.parse(jogo.guardado['yoshicat_quinta_state_v2']).lang === 'it', 'a escolha do italiano devia ficar guardada no save (lang = "it")');
  ok(ev('localeAtual()') === 'it-IT', 'em italiano o locale das datas devia ser it-IT');
  ok(ev('t("lingua.it")') === '🇮🇹 Italiano', 't() devia ter o nome da língua');
  ev('setLanguage("pt")');
  ok(JSON.parse(jogo.guardado['yoshicat_quinta_state_v2']).lang === 'pt' && ev('document.documentElement.lang') === 'pt', 'voltar ao português também se guarda e o <html lang> acompanha');
  ok((html.match(/selecionarLingua\('/g) || []).length === 12, 'o ecrã Escolher Língua devia ter 12 botões de língua (pt, ptbr, en, es, fr, de, it, uk, ind, ar, ru e hi), 11 visíveis com as línguas ligadas (LINGUA_RU_ATIVA = true)');
  ev('setLanguage("it")');
}

// b) a reserva é o português, nunca o inglês
ok(ev('linguaDisponivel("pt") && linguaDisponivel("en") && linguaDisponivel("es")'), 'pt, en e es continuam disponíveis');
const chavesPt = Object.keys(ev('TRANSLATIONS.pt'));
const it = ev('TRANSLATIONS.it');
ok(it !== undefined, 'devia existir TRANSLATIONS.it (com pelo menos o nome da língua)');
if (it) {
  const extra = Object.keys(it).filter(function (k) { return chavesPt.indexOf(k) === -1; });
  ok(extra.length === 0, 'TRANSLATIONS.it tem chaves que não existem em pt: ' + extra.slice(0, 5).join(', '));
  // Parte 2: o italiano tem exatamente as chaves do alemão (e as de pt), com os mesmos {marcadores}, tags e símbolos.
  const chavesDe = Object.keys(ev('TRANSLATIONS.de'));
  const faltam = chavesDe.filter(function (k) { return it[k] === undefined || String(it[k]).trim() === ''; });
  ok(faltam.length === 0, 'TRANSLATIONS.it devia ter todas as chaves de de; faltam ' + faltam.length + ': ' + faltam.slice(0, 5).join(', '));
  ok(Object.keys(it).length === chavesDe.length, 'TRANSLATIONS.it devia ter ' + chavesDe.length + ' chaves (tem ' + Object.keys(it).length + ')');
  ok(Object.keys(it).join() === chavesDe.join(), 'TRANSLATIONS.it devia ter as chaves pela mesma ordem que de');
  const pt = ev('TRANSLATIONS.pt');
  const marc = function (x) { return (String(x).match(/\{[^}]*\}/g) || []).sort().join(','); };
  const tags = function (x) { return (String(x).match(/<[^>]*>/g) || []).join(''); };
  const simb = function (x) { return (String(x).match(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B05\u00D7\u00B7\u00AB\u00BB+%\u2026\u2014]/gu) || []).join(''); };
  Object.keys(it).forEach(function (k) {
    if (pt[k] === undefined) return;
    ok(marc(it[k]) === marc(pt[k]), 'a chave ' + k + ' em it devia ter os mesmos {marcadores} que pt');
    ok(tags(it[k]) === tags(pt[k]), 'a chave ' + k + ' em it devia ter as mesmas tags que pt');
    ok(simb(it[k]) === simb(pt[k]), 'a chave ' + k + ' em it devia ter os mesmos símbolos que pt');
    ['YoshiCat', 'Fygmo II', 'Chizo'].forEach(function (termo) {
      if (pt[k].indexOf(termo) !== -1) ok(String(it[k]).indexOf(termo) !== -1, 'a chave ' + k + ' em it devia manter «' + termo + '» sem traduzir');
    });
    ok(!/Fygmo 2|Yoshi_Cat|YoshiCat_|Fygmo Ii|Fygmo ii/.test(it[k]), 'a chave ' + k + ' em it tem uma grafia errada de YoshiCat/Fygmo II');
    ok(!/[<>&]/.test(String(it[k]).replace(/<[^>]*>/g, '')), 'a chave ' + k + ' em it tem < > ou & fora de tags');
    ok(String(it[k]) === String(it[k]).trim() && !/ {2}|\s[.,;:!?]/.test(it[k]), 'a chave ' + k + ' em it tem espaços a mais');
    ok(!/'/.test(it[k]), 'a chave ' + k + ' em it: o apóstrofo é o tipográfico (’), nunca \'');
    ok(!/\b(Sr\.|Sra\.|Dona|não|você|também|está|estão|obrigad[oa]|já|então|Herr|Frau|und|der|die|das|nicht)\b/.test(String(it[k]).replace(/\{[^}]*\}/g, '')), 'a chave ' + k + ' em it tem uma palavra do português ou do alemão: ' + it[k]);
    ok(!/\bl’(?=[bcdfgmnpqrstvz])/i.test(it[k]) && !/\bdell’(?=[bcdfgmnpqrstvz])/i.test(it[k]) && !/\bnell’(?=[bcdfgmnpqrstvz])/i.test(it[k]) && !/\ball’(?=[bcdfgmnpqrstvz])/i.test(it[k]) && !/\bquest’(?=[bcdfgmnpqrstvz])/i.test(it[k]) && !/\bun’(?=[bcdfgmnpqrstvz])/i.test(it[k]) && !/\bsull’(?=[bcdfgmnpqrstvz])/i.test(it[k]), 'a chave ' + k + ' em it: apóstrofo antes de consoante: ' + it[k]);
    ok(!/\blagar\b/.test(String(it[k])), 'a chave ' + k + ' em it: «Lagar» escreve-se com maiúscula');
  });
  ok(Object.keys(it).some(function (k) { return /Fygmo II/.test(it[k]); }), 'o italiano devia dizer «Fygmo II»');
  // A reserva é o português, chave a chave, nunca o inglês: tira-se uma chave a it e vê-se o que t() dá.
  const chave = 'camara.fala';
  ok(pt[chave] !== ev('TRANSLATIONS.en[' + JSON.stringify(chave) + ']'), 'a chave de teste devia ser diferente em pt e en (para provar que a reserva não é en)');
  const r = ev('(function () { const k = ' + JSON.stringify(chave) + ', guardado = TRANSLATIONS.it[k]; delete TRANSLATIONS.it[k]; currentLang = "it"; const r = t(k); currentLang = "pt"; TRANSLATIONS.it[k] = guardado; return r; })()');
  ok(r === pt[chave], 'uma chave sem italiano devia dar o português (pt), chave a chave, nunca o inglês');
  ok(ev('(function () { currentLang = "it"; const r = t(' + JSON.stringify(chave) + '); currentLang = "pt"; return r; })()') === it[chave], 'com currentLang "it" t() devia dar o texto italiano');
}
ok(ev('(function () { currentLang = "it"; const r = textoNaLingua({ pt: "P", en: "E", es: "S" }); currentLang = "pt"; return r; })()') === 'P', 'textoNaLingua sem it devia dar o português');
ok(ev('(function () { currentLang = "it"; const r = textoNaLingua({ pt: "P", en: "E", es: "S", it: "I" }); currentLang = "pt"; return r; })()') === 'I', 'textoNaLingua com it devia dar o italiano (quando a língua estiver ligada)');
ok(ev('LOCALE_DO_IDIOMA.it') === 'it-IT', 'o locale das datas em italiano devia ser it-IT');

// c) o que o dados.js aceita: it opcional (aceite se vier, nunca exigido)
function palavra(id, expl) { return JSON.stringify({ id: id, palavra: id.replace(/_/g, ''), explicacao: expl }); }
ok(ev('JSON.stringify(DADOS_LINGUAS)') === '["pt","en","es"]', 'DADOS_LINGUAS devia continuar a ser só pt, en e es');
ok(ev('DADOS_LINGUAS_OPCIONAIS.indexOf("it") !== -1'), 'it devia ser uma língua opcional dos dados');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_it_a', { pt: 'a', en: 'b', es: 'c' }) + ')') === true, 'uma palavra só com pt, en e es devia entrar (it não é exigido)');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_it_b', { pt: 'a', en: 'b', es: 'c', it: 'd' }) + ')') === true, 'uma palavra com it devia entrar');
ok(ev('PALAVRAS_DA_QUINTA.filter(function (p) { return p.id === "teste_it_b"; })[0].explicacao.it') === 'd', 'o it de uma entrada aceite devia ficar guardado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_it_c', { pt: 'a', en: 'b', es: 'c', it: '' }) + ')') === false, 'um it vazio devia ser ignorado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_it_d', { pt: 'a', en: 'b', es: 'c', it: 'a<b' }) + ')') === false, 'um it com < devia ser ignorado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_it_e', { pt: 'a', en: 'b', es: 'c', it: 'a&b' }) + ')') === false, 'um it com & devia ser ignorado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_it_f', { pt: 'a', en: 'b', it: 'd' }) + ')') === false, 'sem es continua a ser ignorada (it não substitui as 3 obrigatórias)');
// A prova às cegas valida cada língua opcional que venha: it não pode rebentar nem deixar passar números, tempo, nomes de cores ou «Fygmo».
const provaIt = function (id, cor, ensino, it) {
  const e = { id: id, cor: cor, texto: { pt: ensino ? 'Cobre: o que mais descansou.' : 'Nariz fresco.', en: ensino ? 'Copper: rested the most.' : 'Fresh nose.', es: ensino ? 'Cobre: el que más reposó.' : 'Nariz fresca.', it: it } };
  if (ensino) e.ensino = true;
  return ev('dadosAcrescentar("provas", ' + JSON.stringify(e) + ')');
};
ok(provaIt('teste_it_p1', 1, false, 'Un profumo fresco di fiori di campo.') === true, 'uma descrição da prova com it devia entrar');
ok(provaIt('teste_it_p2', 1, false, 'Un colore ambrato nel bicchiere.') === false, 'uma descrição da prova com «ambrato» devia ser recusada');
ok(provaIt('teste_it_p3', 2, false, 'Un vino giovane e leggero.') === false, 'uma descrição da prova com «giovane» devia ser recusada');
ok(provaIt('teste_it_p4', 2, false, 'Un riflesso dorato nel bicchiere.') === false, 'uma descrição da prova com «dorato» devia ser recusada');
ok(provaIt('teste_it_p5', 3, false, 'Un tono rame con riflessi caldi.') === false, 'uma descrição da prova com «rame» devia ser recusada');
ok(provaIt('teste_it_p6', 3, false, 'Dopo tre anni in botte.') === false, 'uma descrição da prova com «anni» devia ser recusada');
ok(provaIt('teste_it_p7', 3, false, 'Dopo 3 giorni.') === false, 'uma descrição da prova com números devia ser recusada');
ok(provaIt('teste_it_p8', 3, false, 'Ha riposato qualche giorno.') === false, 'uma descrição da prova com «giorno» devia ser recusada');
ok(provaIt('teste_it_p9', 3, false, 'Ha riposato per diverse ore.') === false, 'uma descrição da prova com «ore» devia ser recusada');
ok(provaIt('teste_it_p10', 3, false, 'Ha riposato per alcuni mesi.') === false, 'uma descrição da prova com «mesi» devia ser recusada');
ok(provaIt('teste_it_p11', 3, false, 'Ha riposato per qualche settimana.') === false, 'uma descrição da prova com «settimana» devia ser recusada');
ok(provaIt('teste_it_p12', 3, false, 'Fygmo lo annusa.') === false, 'uma descrição da prova com «Fygmo» devia ser recusada');
ev('delete PROVA_ENSINO[4]');   // só uma linha que ensina por cor: tira-se a do jogo para provar a nova
ok(provaIt('teste_it_p13', 4, true, 'Ramato: il vino che ha riposato di più.') === true, 'a linha que ensina a cor em it, com o nome da sua cor, devia entrar');

// Parte 3: Proteger, capítulos, visitas e encomendas têm italiano (mesmas chaves que de, mesmos {marcadores}, grafias certas).
// proteger.js e encomendas.js não correm no ambiente simulado: lê-se só o objeto de dados (const NOME = {...};) do ficheiro.
function constDe(ficheiro, nome) {
  const src = fs.readFileSync(path.join(JS_DIR, ficheiro), 'utf8');
  const i = src.indexOf('const ' + nome + ' = ');
  ok(i !== -1, nome + ' devia existir em js/' + ficheiro);
  if (i === -1) return {};
  const ini = i + ('const ' + nome + ' = ').length;
  const lista = src[ini] === '[';
  const fim = src.indexOf(lista ? '\n];' : '\n};', i);
  return vm.runInNewContext('(' + src.slice(ini, fim + 2) + ')');
}
(function () {
  const PROT = constDe('proteger.js', 'PROTEGER_STRINGS');
  const FALAS_PEDIDO = constDe('encomendas.js', 'ENCOMENDAS_FALAS_PEDIDO');
  const FALAS_OBRIGADO = constDe('encomendas.js', 'ENCOMENDAS_FALAS_OBRIGADO');
  const marc = function (x) { return (String(x).match(/\{[^}]*\}/g) || []).sort().join(','); };
  const grafia = function (rotulo, x) {
    ok(typeof x === 'string' && x.trim() !== '', rotulo + ' em it devia ser um texto não vazio');
    x = String(x);
    ok(!/Fygmo 2|Yoshi_Cat|YoshiCat_|<|>|&/.test(x), rotulo + ' em it tem uma grafia errada (Fygmo 2, YoshiCat com _) ou < > &');
    ok(x.indexOf("'") === -1, rotulo + ' em it devia usar o apóstrofo tipográfico ’ e não \'');
    ok(!/\bSr\.|\bSra\.|\blagar\b|[äöüß]|\b(der|die|das|und|nicht)\b|\b(uma|não|você|para)\b/.test(x), rotulo + ' em it tem uma palavra de outra língua, «Sr.» ou «lagar» sem maiúscula');
    ok(!/\b(il|una) [aeiouàèéìòù]/i.test(x), rotulo + ' em it: «il»/«una» antes de vogal pedem «l’» (l’orecchio, un’amica)');
  };
  // Proteger: o dicionário italiano tem exatamente as chaves do alemão.
  const achatar = function (o, p, r) { Object.keys(o).forEach(function (k) { const n = p + '.' + k; if (typeof o[k] === 'function') r.push([n, o[k]('Fygmo II')]); else if (o[k] !== null && typeof o[k] === 'object') achatar(o[k], n, r); else r.push([n, o[k]]); }); return r; };
  ok(PROT.it !== undefined, 'PROTEGER_STRINGS.it devia existir');
  const folhasDe = achatar(PROT.de, '', []);
  const folhas = achatar(PROT.it || {}, '', []);
  ok(folhas.map(function (x) { return x[0]; }).join(',') === folhasDe.map(function (x) { return x[0]; }).join(','), 'PROTEGER_STRINGS.it devia ter exatamente as chaves (e listas do mesmo tamanho) de PROTEGER_STRINGS.de');
  folhas.forEach(function (x, i) {
    if (typeof x[1] === 'number') return;
    grafia('Proteger ' + x[0], x[1]);
    if (folhasDe[i]) ok(marc(x[1]) === marc(folhasDe[i][1]), 'Proteger ' + x[0] + ' em it devia ter os mesmos {marcadores} que de');
  });
  ok(folhas.some(function (x) { return /Fygmo II/.test(x[1]); }), 'Proteger em it devia dizer «Fygmo II»');
  // Capítulos
  const capDe = ev('Object.keys(CAPITULOS_STRINGS.de).sort().join(",")');
  ok(ev('CAPITULOS_STRINGS.it !== undefined') && ev('Object.keys(CAPITULOS_STRINGS.it).sort().join(",")') === capDe, 'CAPITULOS_STRINGS.it devia ter as chaves de CAPITULOS_STRINGS.de');
  const capTextos = JSON.parse(ev('JSON.stringify(CAPITULOS_STRINGS.it)'));
  Object.keys(capTextos).forEach(function (k) { Object.keys(capTextos[k]).forEach(function (c) { grafia('capítulo ' + k + '.' + c, capTextos[k][c]); }); });
  ok(marc(capTextos.ui.proximo) === '{n}', 'capítulos it.ui.proximo devia ter {n}');
  ok(/Ambrata/.test(capTextos.cap5.objetivo) && !/\b(giorn[oi]|or[ae]|mes[ei]|ann[oi])\b/.test(capTextos.cap5.objetivo), 'o objetivo do capítulo 5 em it diz «Ambrata» e não fala em dias');
  // Visitas e encomendas
  const NOCODIGO = 'VISITAS.filter(function (v) { return !DADOS_ACRESCENTADOS.visitas.some(function (d) { return d.id === v.id; }); })';
  ok(ev(NOCODIGO + '.length > 0 && ' + NOCODIGO + '.every(function (v) { return typeof v.texto.it === "string" && v.texto.it.trim() !== ""; })'), 'todas as visitas de js/visitas.js precisam de texto.it');
  ok(ev('VISITAS_PERSONAGENS.every(function (p) { return p.nome.it && p.papel.it; })'), 'as personagens precisam de nome.it e papel.it');
  ok(ev('["valentim","marisa","henrique"].every(function (p) { return VISITAS_BAGACEIRA_FALAS[p].it; })'), 'as falas da bagaceira precisam de it');
  ok(['valentim', 'marisa', 'henrique', 'geral'].every(function (p) { return FALAS_PEDIDO[p].it && FALAS_OBRIGADO[p].it; }), 'as falas das encomendas precisam de it');
  const todos = JSON.parse(ev('JSON.stringify([].concat(' + NOCODIGO + '.map(function (v) { return v.texto.it; }), VISITAS_PERSONAGENS.map(function (p) { return p.nome.it + "|" + p.papel.it; }), Object.keys(VISITAS_BAGACEIRA_FALAS).map(function (k) { return VISITAS_BAGACEIRA_FALAS[k].it; })))'));
  [FALAS_PEDIDO, FALAS_OBRIGADO].forEach(function (d) { Object.keys(d).forEach(function (k) { todos.push(d[k].it); }); });
  todos.forEach(function (x, i) { grafia('visitas/encomendas #' + i, x); });
  ok(ev('VISITAS_PERSONAGENS.every(function (p) { return /^Signor Valentim$|^Marisa$|^Dr\\. Henrique$/.test(p.nome.it); })'), 'os nomes das personagens em it: Signor Valentim, Marisa, Dr. Henrique');
  ok(todos.some(function (x) { return /il signor Valentim/.test(x); }) && !todos.some(function (x) { return /\bsignor Valentim\b/.test(x.replace(/il signor Valentim|Signor Valentim/g, '')); }), 'nas frases em it o senhor é «il signor Valentim»');
  // Parte 4: as festas. Cada festa tem um bloco it com exatamente a forma do de fr (mesmas chaves, mesmas listas, mesma opção certa).
  const FESTAS = constDe('festas.js', 'FESTAS_STRINGS');
  const comparar = function (rotulo, fr, it) {
    if (typeof fr === 'function') return;
    if (fr !== null && typeof fr === 'object') {
      ok(it !== null && typeof it === 'object' && Array.isArray(fr) === Array.isArray(it), rotulo + ' em it devia ter a mesma forma que fr');
      if (it === null || typeof it !== 'object') return;
      ok(Object.keys(it).sort().join(',') === Object.keys(fr).sort().join(','), rotulo + ' em it devia ter as mesmas chaves (e o mesmo número de itens) que fr');
      Object.keys(fr).forEach(function (k) { if (it[k] !== undefined) comparar(rotulo + '.' + k, fr[k], it[k]); });
      return;
    }
    if (typeof fr === 'number') { ok(it === fr, rotulo + ' (opção certa) em it devia ser igual à de fr'); return; }
    grafia(rotulo, it);
    ok(marc(it) === marc(fr), rotulo + ' em it devia ter os mesmos {marcadores} que fr');
  };
  Object.keys(FESTAS).forEach(function (festa) {
    ok(FESTAS[festa].it !== undefined, 'a festa ' + festa + ' devia ter o bloco it');
    if (FESTAS[festa].it !== undefined) comparar('festa ' + festa, FESTAS[festa].fr, FESTAS[festa].it);
  });
  ok(Object.keys(FESTAS).length >= 8, 'devia haver pelo menos 8 festas');
  // Parte 5: Caderno e Estrada (e as frases neutras: nada que dependa do género de quem joga).
  const CADERNO = constDe('caderno.js', 'CADERNO_PAGINAS');
  ok(CADERNO.length >= 15, 'o Caderno devia ter pelo menos 15 páginas');
  CADERNO.forEach(function (p) {
    ok(p.it !== undefined, 'a página ' + p.id + ' do Caderno devia ter it');
    if (!p.it) return;
    grafia('Caderno ' + p.id + ' título', p.it.titulo);
    grafia('Caderno ' + p.id + ' corpo', p.it.corpo);
    ok(p.it.corpo.indexOf('Fygmo2') === -1, 'Caderno ' + p.id + ' em it: «Fygmo II», nunca «Fygmo2»');
    ok(Object.keys(p.it).sort().join() === 'corpo,titulo', 'Caderno ' + p.id + ' em it só tem titulo e corpo');
  });
  ok(CADERNO.some(function (p) { return p.it && /Fygmo II/.test(p.it.corpo); }), 'o Caderno em it devia dizer «Fygmo II»');
  const ESTRADA_NOMES = ['ESTRADA_VIZINHOS', 'ESTRADA_BENS', 'ESTRADA_TROCA', 'ESTRADA_PEDIDOS', 'ESTRADA_PEDIDO_FALAS', 'ESTRADA_OFERTA', 'ESTRADA_OFERTA_FALAS', 'ESTRADA_MESA_SADO', 'ESTRADA_MESA_AZEITAO', 'ESTRADA_MESA_SESIMBRA', 'ESTRADA_MESA_PALMELA', 'ESTRADA_MESA_ALCACER', 'ESTRADA_MESA_MONTADO', 'ESTRADA_MOINHO_MARE'];
  let nFr = 0, nIt = 0;
  const andar = function (rotulo, no) {
    if (no === null || typeof no !== 'object') return;
    if (typeof no.fr === 'string') {
      nFr++;
      ok(typeof no.it === 'string', rotulo + ' devia ter it (tem fr)');
      if (typeof no.it === 'string') {
        nIt++;
        grafia('Estrada ' + rotulo, no.it);
        ok(!/\b[Ss]ignor [a-zà-ù]/.test(no.it), 'Estrada ' + rotulo + ': «signor» pede o nome com maiúscula (il signor Joaquim)');
        ok(!/\bsei (arrivat|stat|tornat|pront|content)\w*/i.test(no.it), 'Estrada ' + rotulo + ' em it: frase neutra, sem concordância de género de quem joga');
      }
    }
    Object.keys(no).forEach(function (k) { andar(rotulo + '.' + k, no[k]); });
  };
  // estrada-dados.js é só dados: corre-se inteiro num contexto vazio e leem-se as constantes.
  const ctxEstrada = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(JS_DIR, 'estrada-dados.js'), 'utf8'), ctxEstrada);
  const estradaConst = function (n) { return vm.runInContext(n, ctxEstrada); };
  ESTRADA_NOMES.forEach(function (n) { andar(n, estradaConst(n)); });
  ok(nFr >= 117 && nFr === nIt, 'a Estrada devia ter it em todos os textos que têm fr (' + nIt + ' de ' + nFr + ')');
  const viz = estradaConst('ESTRADA_VIZINHOS');
  ok(viz.every(function (v) { return /^(Dona|Signor) \S+$|^Tomás$/.test(v.nome.it); }), 'os nomes dos vizinhos em it: «Dona …», «Signor …» ou só o nome');
  ok(!/Sr\.|\bM\.|Mme|Herr/.test(JSON.stringify(viz.map(function (v) { return v.nome.it; }))), 'os nomes dos vizinhos em it não usam Sr./M./Mme/Herr');
  // Parte 6a: dados/ (niveis, objetivos, capitulos, visitas, palavras) têm it; o código aceita it opcional.
  ['niveis', 'objetivos', 'capitulos', 'visitas', 'palavras', 'enciclopedia', 'historias', 'provas'].forEach(function (n) {
    const src = fs.readFileSync(path.join(RAIZ, 'dados', n + '.js'), 'utf8');
    const nFr = (src.match(/\bfr: /g) || []).length, nIt = (src.match(/\bit: /g) || []).length;
    ok(nFr > 0 && nFr === nIt, 'dados/' + n + '.js devia ter it onde tem fr (' + nIt + ' de ' + nFr + ')');
  });
  ok(ev('DADOS_LINGUAS_OPCIONAIS.indexOf("it") !== -1'), 'it devia ser língua opcional dos dados');
  const textosDados = JSON.parse(ev('JSON.stringify({ niveis: NIVEIS_CONFIG.filter(function (n) { return n.nome; }).map(function (n) { return [n.id, n.nome]; }), caps: CAPITULOS_CONFIG.filter(function (c) { return typeof c.titulo === "object"; }).map(function (c) { return [c.id, c.titulo, c.objetivo, c.conclusao]; }), palavras: PALAVRAS_DA_QUINTA.map(function (p) { return [p.id, p.explicacao]; }), objetivos: [].concat(OBJETIVOS_POOL_A, OBJETIVOS_POOL_B).filter(function (o) { return o.dados === true; }).map(function (o) { return [o.id, o.texto, o.alvo]; }), visitas: VISITAS.filter(function (v) { return DADOS_ACRESCENTADOS.visitas.some(function (d) { return d.id === v.id; }); }).map(function (v) { return [v.id, v.texto]; }) })'));
  const temIt = function (rotulo, t) { ok(t && typeof t.it === 'string', rotulo + ' devia ter it'); if (t && typeof t.it === 'string') grafia(rotulo, t.it); };
  textosDados.niveis.forEach(function (x) { if (x[1].fr !== undefined) temIt('nível ' + x[0], x[1]); });
  textosDados.caps.forEach(function (x) { for (let i = 1; i < x.length; i++) if (x[i] && x[i].fr !== undefined) temIt('capítulo ' + x[0] + ' #' + i, x[i]); });
  textosDados.palavras.forEach(function (x) { if (x[1].fr !== undefined) temIt('palavra ' + x[0], x[1]); });
  textosDados.visitas.forEach(function (x) { temIt('visita ' + x[0], x[1]); });
  textosDados.objetivos.forEach(function (x) {
    if (x[1].fr === undefined) return;
    temIt('objetivo ' + x[0], x[1]);
    if (typeof x[1].it === 'string') { const nums = x[1].it.match(/\d+/g) || []; ok(nums.length === 1 && Number(nums[0]) === x[2], 'objetivo ' + x[0] + ' em it devia trazer só o número do alvo (' + x[2] + ') em algarismos'); }
  });
  ok(textosDados.niveis.length >= 13 && textosDados.palavras.length >= 54 && textosDados.visitas.length >= 5 && textosDados.objetivos.length >= 2 && textosDados.caps.length >= 13, 'os dados de dados/ deviam estar carregados (níveis, capítulos, palavras, visitas, objetivos)');
  ok(textosDados.palavras.filter(function (x) { return !/^teste_/.test(x[0]); }).every(function (x) { return x[1].it && x[1].it.trim().length > 10; }), 'todas as palavras da Quinta precisam de explicação em it');
  ok(textosDados.niveis.every(function (x) { return /^(Moscatel|Verdelho) /.test(x[1].it); }), 'os nomes dos níveis em it começam por «Moscatel» (ou «Verdelho», a casta do Pico)');
  ok(textosDados.caps.every(function (x) { return !/\b(sei|ti sei|sarai) (arrivat|stat|pront|content)[oa]\b/.test(x[2].it + ' ' + x[3].it); }), 'os capítulos em it não dependem do género do jogador');
  ok(textosDados.visitas.every(function (x) { return !/\b(sei|sarai) (arrivat|stat|pront|content|solo|sol)[oa]?\b/.test(x[1].it); }), 'as visitas em it não dependem do género do jogador');
  // A validação das provas às cegas aceita it e continua a recusar números, tempo e nomes de cores nesta língua.
  const provaTeste = function (id, cor, ensino, it) {
    const e = { id: id, cor: cor, texto: { pt: ensino ? 'Dizem jovem.' : 'Nariz fresco.', en: ensino ? 'They say young.' : 'Fresh nose.', es: ensino ? 'Dicen joven.' : 'Nariz fresca.', it: it } };
    if (ensino) e.ensino = true;
    return ev('dadosAcrescentar("provas", ' + JSON.stringify(e) + ')');
  };
  ok(provaTeste('teste_it_q1', 2, false, 'Profumo di fiori di primavera.') === true, 'uma descrição da prova em it sem cor nem tempo devia entrar');
  ok(provaTeste('teste_it_q2', 2, false, 'Dopo tre anni in botte.') === false, 'uma descrição da prova em it com «anni» devia ser recusada');
  ok(provaTeste('teste_it_q3', 2, false, 'Dopo 3 giorni.') === false, 'uma descrição da prova em it com números devia ser recusada');
  ok(provaTeste('teste_it_q4', 2, false, 'Un riflesso dorato.') === false, 'uma descrição da prova em it com «dorato» devia ser recusada');
  ok(provaTeste('teste_it_q5', 3, false, 'Un tocco d’ambra.') === false, 'uma descrição da prova em it com «ambra» devia ser recusada');
  ok(provaTeste('teste_it_q6', 1, false, 'Fygmo lo annusa.') === false, 'uma descrição da prova em it com «Fygmo» devia ser recusada');
  // Parte 6b: enciclopedia, historias e provas têm it; as regras das provas às cegas também valem em italiano.
  const lerDados = function (tipo) {
    const lista = [];
    vm.runInNewContext(fs.readFileSync(path.join(RAIZ, 'dados', tipo + '.js'), 'utf8'), { dadosAcrescentar: function (t, e) { if (t === tipo) lista.push(e); } });
    return lista;
  };
  const ENC = lerDados('enciclopedia'), HIS = lerDados('historias'), PRV = lerDados('provas');
  ok(ENC.length >= 60 && HIS.length >= 13 && PRV.length >= 24, 'os dados da enciclopédia, das histórias e das provas deviam estar lidos (' + ENC.length + ', ' + HIS.length + ', ' + PRV.length + ')');
  const espacos = function (x) { return / {2}|\s[.,;:!?]/.test(x); };
  let nEncIt = 0;
  ENC.forEach(function (e) {
    const temT = e.titulo.it !== undefined, temX = e.texto.it !== undefined;
    ok(temT === temX, 'enciclopédia ' + e.id + ': título e texto em it vêm juntos');
    ok(e.titulo.fr === undefined || temT, 'enciclopédia ' + e.id + ' devia ter it (tem fr)');
    if (temT && temX) {
      nEncIt++;
      grafia('enciclopédia ' + e.id + ' título', e.titulo.it); grafia('enciclopédia ' + e.id + ' texto', e.texto.it);
      ok(!espacos(e.texto.it), 'enciclopédia ' + e.id + ' em it: espaços a mais');
      ok(!/\bSant'|\bSant’Iago\b.*\bSan Giacomo|San Giacomo/.test(e.texto.it + e.titulo.it), 'enciclopédia ' + e.id + ' em it: Sant’Iago, não «San Giacomo»');
      ok(!/\b(baccello|ouriço)\b/i.test(e.texto.it), 'enciclopédia ' + e.id + ' em it: o ouriço da castanha é «il riccio»');
      ok(!/\blagar\b|\bcave\b|\badega\b/i.test(e.texto.it + e.titulo.it), 'enciclopédia ' + e.id + ' em it: usar «frantoio», «Cella» e «Cantina»');
    }
    if (e.texto.pt.indexOf('Fygmo II') !== -1) ok(/Fygmo II/.test(e.texto.it || ''), 'enciclopédia ' + e.id + ' em it devia dizer «Fygmo II»');
    if (e.texto.pt.indexOf('YoshiCat') !== -1) ok(/YoshiCat/.test(e.texto.it || ''), 'enciclopédia ' + e.id + ' em it devia dizer «YoshiCat»');
  });
  ok(nEncIt === ENC.length, 'todas as entradas da enciclopédia têm it (' + nEncIt + ' de ' + ENC.length + ')');
  ok(ENC.some(function (e) { return /\bric(cio|ci)\b/.test(e.texto.it || ''); }), 'a enciclopédia em it diz «riccio/ricci» (ouriço da castanha)');
  ok(ENC.some(function (e) { return /frantoio/.test(e.texto.it || ''); }) && ENC.some(function (e) { return /Cantina/.test((e.titulo.it || '') + (e.texto.it || '')); }), 'a enciclopédia em it usa «frantoio» e «Cantina»');
  // Os números de cada texto (anos, medidas, percentagens) são os mesmos que em pt.
  ENC.forEach(function (e) {
    if (e.texto.it === undefined) return;
    const dig = function (x) { return (x.match(/\d[\d ]*\d|\d/g) || []).map(function (n) { return n.replace(/ /g, ''); }).sort().join(','); };
    ok(dig(e.texto.it) === dig(e.texto.pt), 'enciclopédia ' + e.id + ' em it: os números têm de ser os de pt (' + dig(e.texto.it) + ' ≠ ' + dig(e.texto.pt) + ')');
  });
  let nFalas = 0;
  HIS.forEach(function (h) {
    h.falas.forEach(function (f, i) {
      nFalas++;
      grafia('história ' + h.id + ' fala ' + (i + 1), f.texto.it);
      if (typeof f.texto.it === 'string') {
        ok(!espacos(f.texto.it), 'história ' + h.id + ' fala ' + (i + 1) + ' em it: espaços a mais');
        const dig = function (x) { return (x.match(/\d[\d ]*\d|\d/g) || []).map(function (n) { return n.replace(/ /g, ''); }).sort().join(','); };
        ok(dig(f.texto.it) === dig(f.texto.pt), 'história ' + h.id + ' fala ' + (i + 1) + ' em it: os números têm de ser os de pt');
        ok(!/\b(sono|sei|ero|ti sei) (rimast|andat|arrivat|salit|sceso|sces|stat|pront|content)[oa]\b/.test(f.texto.it), 'história ' + h.id + ' fala ' + (i + 1) + ' em it: sem particípios no masculino/feminino singular');
      }
    });
  });
  ok(nFalas >= 52, 'as histórias deviam ter pelo menos 52 falas (' + nFalas + ')');
  ok(HIS.some(function (h) { return h.falas.some(function (f) { return /YoshiCat/.test(f.texto.it); }); }), 'as histórias em it dizem «YoshiCat»');
  // Provas às cegas em it: sem números, tempo nem Fygmo; descrições sem nome de cor; a linha que ensina diz só a sua cor.
  const PROIBIDO_IT = /\d|\b(giorn[oi]|or[ae]|ann[oi]|mes[ei]|settiman[ae]|minut[oi])\b|fygmo/i;
  const COR_IT = { 1: /giovan/i, 2: /dorat[oaie]/i, 3: /\bambr(a|ato|ata|ati|ate)\b/i, 4: /\bram(e|ato|ata|ati|ate)\b/i };
  const ensinoIt = {};
  PRV.forEach(function (p) {
    const x = p.texto.it;
    grafia('prova ' + p.id, x);
    if (typeof x !== 'string') return;
    ok(x.trim().length >= 20, 'prova ' + p.id + ' em it: texto curto de mais');
    ok(!PROIBIDO_IT.test(x), 'prova ' + p.id + ' em it: tem números, palavras de tempo ou «Fygmo»: ' + x);
    const nomes = [1, 2, 3, 4].filter(function (c) { return COR_IT[c].test(x); });
    if (p.ensino === true) { ensinoIt[p.cor] = x; ok(nomes.length === 1 && nomes[0] === p.cor, 'prova ' + p.id + ' em it: a linha que ensina diz só o nome da sua cor: ' + x); }
    else ok(nomes.length === 0, 'prova ' + p.id + ' em it: a descrição diz o nome de uma cor: ' + x);
  });
  ok(Object.keys(ensinoIt).length === 4, 'em it há uma linha que ensina por cor');
  ok(new Set(PRV.map(function (p) { return p.texto.it; })).size === PRV.length, 'as provas em it são todas diferentes');
  [1, 2, 3, 4].forEach(function (c) { ok(PRV.filter(function (p) { return p.cor === c && p.ensino !== true; }).length >= 4, 'em it há pelo menos 4 descrições da cor ' + c); });
  const SO_IT = [[3, /arancia candita/i], [4, /\bfic(o|hi)\b/i], [4, /\bnoc(e|i)\b/i], [3, /frutta secca/i]];
  SO_IT.forEach(function (c) {
    const fora = PRV.filter(function (p) { return p.cor !== c[0] && c[1].test(p.texto.it); }).map(function (p) { return p.id; });
    ok(fora.length === 0, 'em it ' + c[1] + ' só na cor ' + c[0] + ' (está em ' + fora.join(', ') + ')');
    ok(PRV.some(function (p) { return p.cor === c[0] && c[1].test(p.texto.it); }), 'em it ' + c[1] + ' aparece na cor ' + c[0]);
  });
  ok(PRV.every(function (p) { return !/cave/i.test(p.texto.it); }), 'as provas em it dizem «Cella», não «cave»');
  // O validador recusa as palavras de tempo e as cores também no ensino de outra cor.
  ok(provaTeste('teste_it_q7', 2, false, 'Qualche settimana di riposo, con miele.') === false, 'uma descrição em it com «settimane» devia ser recusada');
  ok(provaTeste('teste_it_q8', 2, false, 'Pochi mesi in botte, profuma di fiori.') === false, 'uma descrição em it com «mesi» devia ser recusada');
  ok(provaTeste('teste_it_q9', 2, false, 'Qualche ora all’aria, profuma di miele.') === false, 'uma descrição em it com «ora» devia ser recusada');
  ok(provaTeste('teste_it_q10', 4, false, 'Riflessi come il rame, profuma di fico.') === false, 'uma descrição em it com «rame» devia ser recusada');
  // Parte 7: a Enciclopédia em italiano no código, a prova com it, o lang do html, o livro do Mestre e nada em falta onde há fr.
  const listas = JSON.parse(ev('JSON.stringify({ pt: ENCYCLOPEDIA_ENTRIES.pt, fr: ENCYCLOPEDIA_ENTRIES.fr, de: ENCYCLOPEDIA_ENTRIES.de, it: ENCYCLOPEDIA_ENTRIES.it })'));
  ok(Array.isArray(listas.it), 'ENCYCLOPEDIA_ENTRIES.it devia existir (js/explorar.js)');
  if (Array.isArray(listas.it)) {
    ok(listas.it.length === listas.pt.length && listas.it.length === listas.fr.length && listas.it.length === listas.de.length, 'a Enciclopédia em it devia ter as mesmas entradas que pt, fr e de (' + listas.it.length + ', ' + listas.pt.length + ', ' + listas.fr.length + ', ' + listas.de.length + ')');
    ok(listas.it.map(function (e) { return e.id; }).join() === listas.pt.map(function (e) { return e.id; }).join(), 'a Enciclopédia em it devia ter os mesmos ids, pela mesma ordem, que pt');
    listas.it.forEach(function (e, i) {
      const p = listas.pt[i];
      grafia('Enciclopédia ' + e.id + ' título', e.titulo); grafia('Enciclopédia ' + e.id + ' texto', e.texto);
      ['nivelMinimo', 'imagem', 'meses', 'estacao', 'manual'].forEach(function (k) { ok(JSON.stringify(e[k]) === JSON.stringify(p[k]), 'Enciclopédia ' + e.id + ' em it: «' + k + '» devia ser igual ao de pt'); });
      ok(!espacos(e.texto), 'Enciclopédia ' + e.id + ' em it: espaços a mais');
      ok(!/Moscat[ée]is|moscat[ée]is|\blagar\b|Lagars|Moscatels/.test(e.titulo + ' ' + e.texto), 'Enciclopédia ' + e.id + ' em it: «Moscatel» é invariável e «il Lagar» tem maiúscula');
      ['Fygmo II', 'YoshiCat', 'Chizo'].forEach(function (nome) { if (p.texto.indexOf(nome) !== -1) ok(e.texto.indexOf(nome) !== -1, 'Enciclopédia ' + e.id + ' em it devia dizer «' + nome + '»'); });
      const dig = function (x) { return (x.match(/\d[\d ]*\d|\d/g) || []).map(function (n) { return n.replace(/ /g, ''); }).sort().join(','); };
      ok(dig(e.texto) === dig(p.texto), 'Enciclopédia ' + e.id + ' em it: os números têm de ser os de pt');
    });
    ok(listas.it.length >= 90, 'a Enciclopédia em it devia ter as entradas do jogo e dos dados (' + listas.it.length + ')');
    ok(ev('(function () { const a = currentLang; currentLang = "it"; const e = encyclopediaEntries().filter(function (x) { return x.id === "origem"; })[0]; currentLang = a; return e.titulo; })()') === 'Le Origini del Moscatel', 'a Enciclopédia em it devia dar os títulos em italiano');
    ok(ev('(function () { const a = currentLang; ENCYCLOPEDIA_ENTRIES.pt.push({ id: "teste_sem_it", titulo: "T", texto: "X" }); currentLang = "it"; const n = encyclopediaEntriesDe("it").filter(function (x) { return x.id === "teste_sem_it"; }).length; currentLang = a; ENCYCLOPEDIA_ENTRIES.pt.pop(); return n; })()') === 1, 'uma entrada sem it devia aparecer em português na Enciclopédia em it');
    ok(ev('encyclopediaEntriesDe("it").filter(function (x) { return x.id === "origem"; })[0].titulo') === 'Le Origini del Moscatel', 'encyclopediaEntriesDe("it") devia dar a Enciclopédia em italiano');
  }
  // A prova às cegas copia o it das descrições para as rondas.
  ok(ev('provaTextoDaDescricao({ pt: "a", en: "b", es: "c", it: "d" }).it') === 'd', 'provaTextoDaDescricao devia copiar o it');
  ok(ev('"it" in provaTextoDaDescricao({ pt: "a", en: "b", es: "c" })') === false && ev('"it" in provaTextoDaDescricao({ pt: "a", en: "b", es: "c", it: "" })') === false, 'provaTextoDaDescricao não devia pôr it quando falta (ou está vazio)');
  ok(ev('provaTextoDaDescricao({ pt: "a", en: "b", es: "c", fr: "f", de: "g", it: "d" }).de') === 'g', 'provaTextoDaDescricao continua a copiar o de');
  const rondas = JSON.parse(ev('JSON.stringify(provaRondasDoDia("2026-03-04"))'));
  ok(rondas.length === 3 && rondas.every(function (r) { return typeof r.descricao.texto.it === 'string' && r.descricao.texto.it.length > 20; }), 'as 3 rondas do dia trazem a descrição em italiano');
  // <html lang>: «it» (o que se escreve é o código do jogo, menos ptbr).
  ok(ev('HTML_LANG_DO_IDIOMA.it') === undefined && ev('(HTML_LANG_DO_IDIOMA.it || "it")') === 'it', 'o lang do html em italiano devia ser «it»');
  const i18nSrc = fs.readFileSync(path.join(JS_DIR, 'i18n.js'), 'utf8');
  ok(/documentElement\.lang = HTML_LANG_DO_IDIOMA\[currentLang\] \|\| currentLang/.test(i18nSrc), 'applyTranslations devia pôr o lang do html');
  ok(!/Francês[^\n]*(DESLIGAD|desligad|escondid)/.test(i18nSrc) && !/Alemão[^\n]*(DESLIGAD|desligad)/.test(i18nSrc) && !/Italiano[^\n]*(DESLIGAD|desligad)/.test(i18nSrc) && /const LINGUA_IT_ATIVA = true;/.test(i18nSrc) && !/Português do Brasil[^\n]*(DESLIGAD|desligad)/.test(i18nSrc), 'os comentários de js/i18n.js não devem dizer que o francês, o alemão ou o português do Brasil estão desligados');
  ok(!/Ainda não há textos em italiano/.test(i18nSrc), 'o comentário de LINGUA_IT_ATIVA não devia dizer que ainda não há textos em italiano');
  const verIt = function (f) { const m = new RegExp(f.replace(/[.\/]/g, '\\$&') + '\\?v=(\\d+)"').exec(html); return m ? Number(m[1]) : 0; };
  ok(verIt('js/explorar.js') >= 73 && verIt('js/prova.js') >= 5 && verIt('js/i18n.js') >= 141 && verIt('dados/rimas.js') >= 2, 'index.html: explorar.js, prova.js, i18n.js e rimas.js deviam ter a versão subida');
  const livro = fs.readFileSync(path.join(RAIZ, 'mestre', 'LIVRO.md'), 'utf8');
  ok(/\n5\.3 ITALIANO \(it\)\n/.test(livro), 'mestre/LIVRO.md devia ter a secção «5.3 ITALIANO (it)»');
  ok(/«tu»/.test(livro) && /Signor Valentim/.test(livro) && /invariável/.test(livro) && /giovane, dorato, ambra, rame/.test(livro) && /giorno\/giorni/.test(livro) && /Cantina/.test(livro) && /seppia/.test(livro) && /cantine di Gaia/.test(livro) && /já está ligado/.test(livro) && !/DESLIGADO/.test(livro.split('5.3 ITALIANO')[1].split('\n6. ')[0]), 'a secção do italiano do livro devia falar de estar ligado, do «tu», do Signor Valentim, de «Moscatel» invariável, das cores, do tempo e dos termos fixos');
  ok(/\nNota: versão 2 cria objetivos, visitas, palavras, Enciclopédia e provas\.\n$/.test(livro), 'mestre/LIVRO.md devia continuar a acabar com a nota da versão 2');
  // As rimas do dia em it: a forma que o validador pede e as mesmas ids que em fr.
  const RIM = lerDados('rimas');
  ok(RIM.length >= 12 && RIM.every(function (r) { return r.fr && r.it && r.it.linha2.split('___').length === 2 && r.it.erradas.length === 2 && new Set([r.it.certa, r.it.erradas[0], r.it.erradas[1]]).size === 3; }), 'todas as rimas com fr têm it (forma certa, 3 palavras diferentes)');
  RIM.forEach(function (r) { if (r.it) { grafia('rima ' + r.id + ' linha1', r.it.linha1); grafia('rima ' + r.id + ' linha2', r.it.linha2); grafia('rima ' + r.id + ' palavras', [r.it.certa].concat(r.it.erradas).join(' ')); ok(!/\s/.test(r.it.certa) && r.it.erradas.every(function (w) { return !/\s/.test(w); }), 'rima ' + r.id + ': as palavras do it são uma só palavra'); } });
  // COMPLETO: em nenhum sítio do jogo (chaves de i18n, festas, dados, Estrada, Caderno, listas de código) há fr sem it.
  const chavesFr = ev('Object.keys(TRANSLATIONS.fr)'), chavesIt = new Set(ev('Object.keys(TRANSLATIONS.it)'));
  const semIt = chavesFr.filter(function (k) { return !chavesIt.has(k); });
  ok(semIt.length === 0, 'chaves de i18n com fr e sem it: ' + semIt.slice(0, 8).join(', ') + (semIt.length > 8 ? ' … (' + semIt.length + ')' : ''));
  ok(chavesIt.size >= chavesFr.length && ev('Object.keys(TRANSLATIONS.it).every(function (k) { return typeof TRANSLATIONS.it[k] === "string" && TRANSLATIONS.it[k].trim() !== ""; })'), 'todas as chaves de it têm texto');
  const nomesConst = [];
  fs.readdirSync(JS_DIR).forEach(function (f) { if (/\.js$/.test(f)) (fs.readFileSync(path.join(JS_DIR, f), 'utf8').match(/^(?:const|let|var) [A-Z][A-Z0-9_]+(?= =)/gm) || []).forEach(function (m) { nomesConst.push(m.split(' ')[1]); }); });
  const completo = JSON.parse(ev('(function (nomes) { const faltas = [], vistos = new Set(); let nos = 0; function achatar(o, p, r) { if (o && typeof o === "object") Object.keys(o).forEach(function (k) { achatar(o[k], p + "." + k, r); }); else r.push(p); return r; } function andar(o, p, d) { if (!o || typeof o !== "object" || vistos.has(o) || d > 12) return; vistos.add(o); if (Object.prototype.hasOwnProperty.call(o, "fr") && (typeof o.fr === "string" || typeof o.fr === "object")) { nos++; if (o.it === undefined) faltas.push(p + " (sem it)"); else { const a = achatar(o.fr, "", []), b = new Set(achatar(o.it, "", [])); a.forEach(function (k) { if (!b.has(k)) faltas.push(p + k + " (it não tem a chave)"); }); } } Object.keys(o).forEach(function (k) { if (k !== "it") andar(o[k], p + "." + k, d + 1); }); } nomes.forEach(function (n) { let v; try { v = eval(n); } catch (e) { return; } andar(v, n, 0); }); return JSON.stringify({ nos: nos, faltas: faltas }); })(' + JSON.stringify(nomesConst) + ')'));
  ok(completo.nos >= 200, 'a verificação de textos em falta devia percorrer pelo menos 200 textos com fr (percorreu ' + completo.nos + ')');
  ok(completo.faltas.length === 0, 'textos com fr e sem it: ' + completo.faltas.slice(0, 8).join('; ') + (completo.faltas.length > 8 ? ' … (' + completo.faltas.length + ')' : ''));
  if (process.env.IT_COMPLETO_VERBOSO) console.log('Textos com fr verificados: ' + completo.nos + '; chaves de i18n fr: ' + chavesFr.length + ', it: ' + chavesIt.size + '; sem it: ' + completo.faltas.length + ' + ' + semIt.length);
  ok(['pt', 'en', 'es', 'fr', 'de', 'ptbr', 'it'].indexOf(ev('currentLang')) !== -1, 'a língua atual é uma das disponíveis');
})();

if (falhas > 0) { console.log('\n' + falhas + ' falha(s).'); process.exit(1); }
console.log('OK: o italiano é opcional e está ' + (ativa ? 'ligado' : 'escondido') + ' (LINGUA_IT_ATIVA = ' + ativa + ').');
