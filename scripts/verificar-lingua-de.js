#!/usr/bin/env node
// O alemão (de) é uma língua OPCIONAL e está LIGADA (constante única LINGUA_DE_ATIVA = true, em js/i18n.js).
// a) ligada: o botão «Deutsch» aparece, o jogo aceita 'de' (setLanguage, selecionarLingua, um save com 'de'), o <html lang> acompanha
//    e a escolha fica guardada; o que não tenha alemão cai para o português. (Com a constante a false o botão voltava a esconder-se.);
// b) a reserva é o português, chave a chave, nunca o inglês; se existir TRANSLATIONS.de, não tem chaves que não existam em pt;
// c) js/dados.js: de é opcional (aceite se vier, nunca exigido; vazio ou com < > & é recusado); pt, en e es continuam obrigatórias;
// d) o francês e o português do Brasil não mudaram.
// Parte 2: TRANSLATIONS.de com todas as chaves de fr (mesmos marcadores, tags e símbolos; YoshiCat e Fygmo II sem erros).
// Rimas: as 12 rimas de dados/rimas.js têm de, escritas de raiz (forma que o validador do jogo pede, uma só palavra em cada opção, a
// certa rima com o fim da linha1 e as erradas não, palavras certas diferentes, os nomes do pt sem declinar) e o jogo mostra-as em alemão.
// Só lê; corre o jogo real num ambiente simulado (módulo vm). Uso: node scripts/verificar-lingua-de.js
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

const jogo = abrirJogo({ jsDir: JS_DIR, explorar: true, estadoGuardado: JSON.stringify({ lang: 'de' }) });
const ev = jogo.ev;
const ativa = ev('LINGUA_DE_ATIVA');
ok(typeof ativa === 'boolean', 'LINGUA_DE_ATIVA devia ser uma constante true/false');
ok(ativa === true, 'o alemão está LIGADO (LINGUA_DE_ATIVA = true)');
const html = fs.readFileSync(INDEX_HTML, 'utf8');
const botao = html.match(/<button[^>]*data-i18n="lingua\.de"[^>]*>/);
ok(botao !== null, 'o index.html devia ter o botão «Deutsch» (lingua.de) no ecrã Escolher Língua');
ok(ev('["pt", "en", "es", "fr", "de"].every(function (l) { return TRANSLATIONS[l]["lingua.de"] !== undefined; })'), 'lingua.de devia existir em pt, en, es, fr e de');

if (ativa === true) {
  // a) ligado: o botão «Deutsch» aparece, o jogo aceita 'de', o <html lang> acompanha e a escolha fica guardada
  ev('document.documentElement = { lang: "" }');
  ev('document.getElementById("btn-lingua-de").hidden = true');   // como está no index.html à partida
  ok(botao && /\shidden[\s>=]/.test(botao[0]), 'no index.html o botão «Deutsch» começa com hidden (o jogo é que o mostra)');
  ev('renderLinguaScreen()');
  ok(ev('document.getElementById("btn-lingua-de").hidden') === false, 'com LINGUA_DE_ATIVA a true o botão «Deutsch» devia aparecer no ecrã Escolher Língua (sem hidden)');
  ok(botao && /selecionarLingua\('de'\)/.test(botao[0]), 'o botão «Deutsch» devia chamar selecionarLingua(\'de\')');
  ok(ev('linguaDisponivel("de")') === true, 'com LINGUA_DE_ATIVA a true o alemão devia estar disponível');
  ok(ev('currentLang') === 'de' && ev('state.lang') === 'de', 'um save com lang "de" devia ler-se como alemão com o alemão ligado');
  ok(ev('t("home.title")') === ev('TRANSLATIONS.de["home.title"]') && ev('t("home.title")') !== ev('TRANSLATIONS.pt["home.title"]'), 'com o save em alemão t() devia dar os textos em alemão');
  // quem não tem alemão numa chave cai no português (nunca no inglês), como no francês
  ok(ev('(function () { const k = "camara.fala", g = TRANSLATIONS.de[k]; delete TRANSLATIONS.de[k]; const r = t(k); TRANSLATIONS.de[k] = g; return r === TRANSLATIONS.pt[k] && r !== TRANSLATIONS.en[k]; })()'), 'uma chave sem alemão devia dar o português (pt) com o save em alemão, nunca o inglês');
  ok(ev('textoNaLingua({ pt: "P", en: "E", es: "S", fr: "F" })') === 'P', 'um texto de dados sem de devia dar o português com o save em alemão');
  ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');   // o ecrã e o balão não existem aqui
  ev('setLanguage("en")');
  ok(ev('currentLang') === 'en' && ev('document.documentElement.lang') === 'en', 'as outras línguas continuam a escolher-se (e o <html lang> acompanha)');
  ev('setLanguage("fr")');
  ok(ev('currentLang') === 'fr' && ev('document.documentElement.lang') === 'fr', 'o francês continua a escolher-se');
  ev('selecionarLingua("de")');
  ok(ev('currentLang') === 'de' && ev('state.lang') === 'de', 'escolher «Deutsch» devia mudar a língua para de e guardá-la em state.lang');
  ok(ev('document.documentElement.lang') === 'de', 'ao escolher alemão o <html lang> devia passar a de');
  ok(ev('__irPara') === 'home', 'escolher a língua devia voltar ao ecrã inicial');
  ok(JSON.parse(jogo.guardado['yoshicat_quinta_state_v2']).lang === 'de', 'a escolha do alemão devia ficar guardada no save (lang = "de")');
  ok(ev('localeAtual()') === 'de-DE', 'em alemão o locale das datas devia ser de-DE');
  ok(ev('t("lingua.de")') === '🇩🇪 Deutsch', 't() devia ter o nome da língua');
  ev('setLanguage("pt")');
  ok(JSON.parse(jogo.guardado['yoshicat_quinta_state_v2']).lang === 'pt' && ev('document.documentElement.lang') === 'pt', 'voltar ao português também se guarda e o <html lang> acompanha');
  ok((html.match(/selecionarLingua\('/g) || []).length === 12, 'o ecrã Escolher Língua devia ter 12 botões de língua (pt, ptbr, en, es, fr, de, it, uk, ind, ar, ru e hi), 11 visíveis com as línguas ligadas (LINGUA_RU_ATIVA = true)');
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
    ok(!/\blagar\b/.test(String(de[k])), 'a chave ' + k + ' em de: «Lagar» escreve-se com maiúscula');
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

// Parte 3: Proteger, capítulos, visitas e encomendas têm alemão (mesmas chaves que fr, mesmos {marcadores}, grafias certas).
// proteger.js e encomendas.js não correm no ambiente simulado: lê-se só o objeto de dados (const NOME = {...};) do ficheiro.
function constDe(ficheiro, nome) {
  const src = fs.readFileSync(path.join(JS_DIR, ficheiro), 'utf8');
  const i = src.indexOf('const ' + nome + ' = ');
  ok(i !== -1, nome + ' devia existir em js/' + ficheiro);
  if (i === -1) return {};
  const ini = i + ('const ' + nome + ' = ').length;
  const lista = src[ini] === '[';
  const fim = src.indexOf(lista ? '\n];' : '\n};', i);
  return vm.runInNewContext('(' + src.slice(ini, fim + (lista ? 2 : 2)) + ')');
}
(function () {
  const PROT = constDe('proteger.js', 'PROTEGER_STRINGS');
  const FALAS_PEDIDO = constDe('encomendas.js', 'ENCOMENDAS_FALAS_PEDIDO');
  const FALAS_OBRIGADO = constDe('encomendas.js', 'ENCOMENDAS_FALAS_OBRIGADO');
  const marc = function (x) { return (String(x).match(/\{[^}]*\}/g) || []).sort().join(','); };
  const grafia = function (rotulo, x) {
    ok(typeof x === 'string' && x.trim() !== '', rotulo + ' em de devia ser um texto não vazio');
    ok(!/Fygmo 2|Yoshi_Cat|YoshiCat_|<|>|&/.test(String(x)), rotulo + ' em de tem uma grafia errada (Fygmo 2, YoshiCat com _) ou < > &');
  };
  // Proteger: o dicionário alemão tem exatamente as chaves do francês (um dicionário incompleto deixava buracos).
  const achatar = function (o, p, r) { Object.keys(o).forEach(function (k) { const n = p + '.' + k; if (typeof o[k] === 'function') r.push([n, o[k]('Fygmo II')]); else if (o[k] !== null && typeof o[k] === 'object') achatar(o[k], n, r); else r.push([n, o[k]]); }); return r; };
  ok(PROT.de !== undefined, 'PROTEGER_STRINGS.de devia existir');
  const folhasFr = achatar(PROT.fr, '', []);
  const folhas = achatar(PROT.de || {}, '', []);
  ok(folhas.map(function (x) { return x[0]; }).join(',') === folhasFr.map(function (x) { return x[0]; }).join(','), 'PROTEGER_STRINGS.de devia ter exatamente as chaves (e listas do mesmo tamanho) de PROTEGER_STRINGS.fr');
  folhas.forEach(function (x, i) {
    if (typeof x[1] === 'number') return;
    grafia('Proteger ' + x[0], x[1]);
    if (folhasFr[i]) ok(marc(x[1]) === marc(folhasFr[i][1]), 'Proteger ' + x[0] + ' em de devia ter os mesmos {marcadores} que fr');
  });
  ok(folhas.some(function (x) { return /Fygmo II/.test(x[1]); }), 'Proteger em de devia dizer «Fygmo II»');
  // Capítulos
  const capFr = ev('Object.keys(CAPITULOS_STRINGS.fr).sort().join(",")');
  ok(ev('CAPITULOS_STRINGS.de !== undefined') && ev('Object.keys(CAPITULOS_STRINGS.de).sort().join(",")') === capFr, 'CAPITULOS_STRINGS.de devia ter as chaves de CAPITULOS_STRINGS.fr');
  const capTextos = JSON.parse(ev('JSON.stringify(CAPITULOS_STRINGS.de)'));
  Object.keys(capTextos).forEach(function (k) { Object.keys(capTextos[k]).forEach(function (c) { grafia('capítulo ' + k + '.' + c, capTextos[k][c]); }); });
  ok(marc(capTextos.ui.proximo) === '{n}', 'capítulos de.ui.proximo devia ter {n}');
  ok(/Bernstein/.test(capTextos.cap5.objetivo) && !/\b(Tage?|Stunden?)\b/.test(capTextos.cap5.objetivo), 'o objetivo do capítulo 5 em de diz «Bernstein» e não fala em dias');
  // Visitas e encomendas
  // (as visitas que vêm de dados/ ficam para a parte dos dados)
const NOCODIGO = 'VISITAS.filter(function (v) { return !DADOS_ACRESCENTADOS.visitas.some(function (d) { return d.id === v.id; }); })';
  ok(ev(NOCODIGO + '.length > 0 && ' + NOCODIGO + '.every(function (v) { return typeof v.texto.de === "string" && v.texto.de.trim() !== ""; })'), 'todas as visitas de js/visitas.js precisam de texto.de');
  ok(ev('VISITAS_PERSONAGENS.every(function (p) { return p.nome.de && p.papel.de; })'), 'as personagens precisam de nome.de e papel.de');
  ok(ev('["valentim","marisa","henrique"].every(function (p) { return VISITAS_BAGACEIRA_FALAS[p].de; })'), 'as falas da bagaceira precisam de de');
  ok(['valentim', 'marisa', 'henrique', 'geral'].every(function (p) { return FALAS_PEDIDO[p].de && FALAS_OBRIGADO[p].de; }), 'as falas das encomendas precisam de de');
  const todos = JSON.parse(ev('JSON.stringify([].concat(' + NOCODIGO + '.map(function (v) { return v.texto.de; }), VISITAS_PERSONAGENS.map(function (p) { return p.nome.de + "|" + p.papel.de; }), Object.keys(VISITAS_BAGACEIRA_FALAS).map(function (k) { return VISITAS_BAGACEIRA_FALAS[k].de; })))'));
  [FALAS_PEDIDO, FALAS_OBRIGADO].forEach(function (d) { Object.keys(d).forEach(function (k) { todos.push(d[k].de); }); });
  todos.forEach(function (x, i) { grafia('visitas/encomendas #' + i, x); });
  ok(ev('VISITAS_PERSONAGENS.every(function (p) { return /^Herr Valentim$|^Marisa$|^Dr\\. Henrique$/.test(p.nome.de); })'), 'os nomes das personagens em de: Herr Valentim, Marisa, Dr. Henrique');
  // Parte 4: as festas. Cada festa tem um bloco de com exatamente a forma do de fr (mesmas chaves, mesmas listas, mesma opção certa).
  const FESTAS = constDe('festas.js', 'FESTAS_STRINGS');
  const comparar = function (rotulo, fr, de) {
    if (typeof fr === 'function') return;
    if (fr !== null && typeof fr === 'object') {
      ok(de !== null && typeof de === 'object' && Array.isArray(fr) === Array.isArray(de), rotulo + ' em de devia ter a mesma forma que fr');
      if (de === null || typeof de !== 'object') return;
      ok(Object.keys(de).sort().join(',') === Object.keys(fr).sort().join(','), rotulo + ' em de devia ter as mesmas chaves (e o mesmo número de itens) que fr');
      Object.keys(fr).forEach(function (k) { if (de[k] !== undefined) comparar(rotulo + '.' + k, fr[k], de[k]); });
      return;
    }
    if (typeof fr === 'number') { ok(de === fr, rotulo + ' (opção certa) em de devia ser igual à de fr'); return; }
    grafia(rotulo, de);
    ok(marc(de) === marc(fr), rotulo + ' em de devia ter os mesmos {marcadores} que fr');
    ok(!/\blagar\b/.test(de), rotulo + ' em de: «Lagar» escreve-se com maiúscula (substantivo e nome do sítio)');
  };
  Object.keys(FESTAS).forEach(function (festa) {
    ok(FESTAS[festa].de !== undefined, 'a festa ' + festa + ' devia ter o bloco de');
    if (FESTAS[festa].de !== undefined) comparar('festa ' + festa, FESTAS[festa].fr, FESTAS[festa].de);
  });
  ok(Object.keys(FESTAS).length >= 8, 'devia haver pelo menos 8 festas');
  // Parte 5: Caderno e Estrada (e as falas neutras de quem os usa).
  const CADERNO = constDe('caderno.js', 'CADERNO_PAGINAS');
  ok(CADERNO.length >= 15, 'o Caderno devia ter pelo menos 15 páginas');
  CADERNO.forEach(function (p) {
    ok(p.de !== undefined, 'a página ' + p.id + ' do Caderno devia ter de');
    if (!p.de) return;
    grafia('Caderno ' + p.id + ' título', p.de.titulo);
    grafia('Caderno ' + p.id + ' corpo', p.de.corpo);
    ok(p.de.corpo.indexOf('Fygmo2') === -1, 'Caderno ' + p.id + ' em de: «Fygmo II», nunca «Fygmo2»');
    ok(Object.keys(p.de).sort().join() === 'corpo,titulo', 'Caderno ' + p.id + ' em de só tem titulo e corpo');
  });
  ok(CADERNO.some(function (p) { return p.de && /Fygmo II/.test(p.de.corpo); }), 'o Caderno em de devia dizer «Fygmo II»');
  const ESTRADA_NOMES = ['ESTRADA_VIZINHOS', 'ESTRADA_BENS', 'ESTRADA_TROCA', 'ESTRADA_PEDIDOS', 'ESTRADA_PEDIDO_FALAS', 'ESTRADA_OFERTA', 'ESTRADA_OFERTA_FALAS', 'ESTRADA_MESA_SADO', 'ESTRADA_MESA_AZEITAO', 'ESTRADA_MESA_SESIMBRA', 'ESTRADA_MESA_PALMELA', 'ESTRADA_MESA_ALCACER', 'ESTRADA_MESA_MONTADO', 'ESTRADA_MOINHO_MARE'];
  let nFr = 0, nDe = 0;
  const andar = function (rotulo, no) {
    if (no === null || typeof no !== 'object') return;
    if (typeof no.fr === 'string') {
      nFr++;
      ok(typeof no.de === 'string', rotulo + ' devia ter de (tem fr)');
      if (typeof no.de === 'string') { nDe++; grafia('Estrada ' + rotulo, no.de); ok(!/\blagar\b/.test(no.de), 'Estrada ' + rotulo + ': «Lagar» com maiúscula'); }
    }
    Object.keys(no).forEach(function (k) { andar(rotulo + '.' + k, no[k]); });
  };
  // estrada-dados.js é só dados: corre-se inteiro num contexto vazio e leem-se as constantes.
  const ctxEstrada = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(JS_DIR, 'estrada-dados.js'), 'utf8'), ctxEstrada);
  const estradaConst = function (n) { return vm.runInContext(n, ctxEstrada); };
  ESTRADA_NOMES.forEach(function (n) { andar(n, estradaConst(n)); });
  ok(nFr >= 117 && nFr === nDe, 'a Estrada devia ter de em todos os textos que têm fr (' + nDe + ' de ' + nFr + ')');
  const viz = estradaConst('ESTRADA_VIZINHOS');
  ok(viz.every(function (v) { return /^(Dona|Herr) \S+$|^Tomás$/.test(v.nome.de); }), 'os nomes dos vizinhos em de: «Dona …», «Herr …» ou só o nome');
  ok(!/Sr\.|\bM\.|Mme/.test(JSON.stringify(viz.map(function (v) { return v.nome.de; }))), 'os nomes dos vizinhos em de não usam Sr./M./Mme');
  // Parte 6a: dados/ (niveis, objetivos, capitulos, visitas, palavras) têm de; o código aceita de opcional.
  const DADOS_FICHEIROS = ['niveis', 'objetivos', 'capitulos', 'visitas', 'palavras', 'enciclopedia', 'historias', 'provas'];
  DADOS_FICHEIROS.forEach(function (n) {
    const src = fs.readFileSync(path.join(RAIZ, 'dados', n + '.js'), 'utf8');
    const nFr = (src.match(/\bfr: /g) || []).length, nDe = (src.match(/\bde: /g) || []).length;
    ok(nFr > 0 && nFr === nDe, 'dados/' + n + '.js devia ter de onde tem fr (' + nDe + ' de ' + nFr + ')');
  });
  ok(ev('DADOS_LINGUAS_OPCIONAIS.indexOf("de") !== -1'), 'de devia ser língua opcional dos dados');
  const textosDados = JSON.parse(ev('JSON.stringify({ niveis: NIVEIS_CONFIG.filter(function (n) { return n.nome; }).map(function (n) { return [n.id, n.nome]; }), caps: CAPITULOS_CONFIG.filter(function (c) { return typeof c.titulo === "object"; }).map(function (c) { return [c.id, c.titulo, c.objetivo, c.conclusao]; }), palavras: PALAVRAS_DA_QUINTA.map(function (p) { return [p.id, p.explicacao]; }), objetivos: [].concat(OBJETIVOS_POOL_A, OBJETIVOS_POOL_B).filter(function (o) { return o.dados === true; }).map(function (o) { return [o.id, o.texto, o.alvo]; }), visitas: VISITAS.filter(function (v) { return DADOS_ACRESCENTADOS.visitas.some(function (d) { return d.id === v.id; }); }).map(function (v) { return [v.id, v.texto]; }) })'));
  const temDe = function (rotulo, t) { ok(t && typeof t.de === 'string', rotulo + ' devia ter de'); if (t && typeof t.de === 'string') grafia(rotulo, t.de); };
  textosDados.niveis.forEach(function (x) { if (x[1].fr !== undefined) temDe('nível ' + x[0], x[1]); });
  textosDados.caps.forEach(function (x) { for (let i = 1; i < x.length; i++) if (x[i] && x[i].fr !== undefined) temDe('capítulo ' + x[0] + ' #' + i, x[i]); });
  textosDados.palavras.forEach(function (x) { if (x[1].fr !== undefined) temDe('palavra ' + x[0], x[1]); });
  textosDados.visitas.forEach(function (x) { temDe('visita ' + x[0], x[1]); });
  textosDados.objetivos.forEach(function (x) {
    if (x[1].fr === undefined) return;
    temDe('objetivo ' + x[0], x[1]);
    if (typeof x[1].de === 'string') { const nums = x[1].de.match(/\d+/g) || []; ok(nums.length === 1 && Number(nums[0]) === x[2], 'objetivo ' + x[0] + ' em de devia trazer só o número do alvo (' + x[2] + ') em algarismos'); }
  });
  ok(textosDados.niveis.length >= 10 && textosDados.palavras.length >= 54 && textosDados.visitas.length >= 5 && textosDados.objetivos.length >= 2 && textosDados.caps.length >= 10, 'os dados de dados/ deviam estar carregados (níveis, capítulos, palavras, visitas, objetivos)');
  ok(textosDados.palavras.filter(function (x) { return !/^teste_/.test(x[0]); }).every(function (x) { return x[1].de && x[1].de.trim().length > 10; }), 'todas as palavras da Quinta precisam de explicação em de');
  // A validação das provas às cegas aceita de e continua a recusar números, tempo e nomes de cores nesta língua.
  const provaTeste = function (id, cor, ensino, de) {
    const e = { id: id, cor: cor, texto: { pt: ensino ? 'Dizem jovem.' : 'Nariz fresco.', en: ensino ? 'They say young.' : 'Fresh nose.', es: ensino ? 'Dicen joven.' : 'Nariz fresca.', de: de } };
    if (ensino) e.ensino = true;
    return ev('dadosAcrescentar("provas", ' + JSON.stringify(e) + ')');
  };
  ok(provaTeste('teste_de_p1', 2, false, 'Duft nach Frühlingsblumen.') === true, 'uma descrição da prova em de sem cor nem tempo devia entrar');
  ok(provaTeste('teste_de_p2', 2, false, 'Nach drei Jahren im Fass.') === false, 'uma descrição da prova em de com «Jahren» devia ser recusada');
  ok(provaTeste('teste_de_p3', 2, false, 'Nach 3 Tagen.') === false, 'uma descrição da prova em de com números devia ser recusada');
  ok(provaTeste('teste_de_p4', 2, false, 'Ein goldener Schimmer.') === false, 'uma descrição da prova em de com «gold» devia ser recusada');
  ok(provaTeste('teste_de_p5', 3, false, 'Ein Hauch von Bernstein.') === false, 'uma descrição da prova em de com «Bernstein» devia ser recusada');
  ok(provaTeste('teste_de_p6', 1, false, 'Fygmo riecht daran.') === false, 'uma descrição da prova em de com «Fygmo» devia ser recusada');
  // Parte 6b: enciclopedia, historias e provas têm de; as regras das provas às cegas também valem em alemão.
  const lerDados = function (tipo) {
    const lista = [];
    vm.runInNewContext(fs.readFileSync(path.join(RAIZ, 'dados', tipo + '.js'), 'utf8'), { dadosAcrescentar: function (t, e) { if (t === tipo) lista.push(e); } });
    return lista;
  };
  const ENC = lerDados('enciclopedia'), HIS = lerDados('historias'), PRV = lerDados('provas');
  ok(ENC.length >= 50 && HIS.length >= 10 && PRV.length >= 20, 'os dados da enciclopédia, das histórias e das provas deviam estar lidos (' + ENC.length + ', ' + HIS.length + ', ' + PRV.length + ')');
  const nl = function (x) { return String(x).replace(/\s+/g, ' '); };
  let nEncDe = 0;
  ENC.forEach(function (e) {
    const temT = e.titulo.de !== undefined, temX = e.texto.de !== undefined;
    ok(temT === temX, 'enciclopédia ' + e.id + ': título e texto em de vêm juntos');
    ok(e.titulo.fr === undefined || temT, 'enciclopédia ' + e.id + ' devia ter de (tem fr)');
    if (temT && temX) { nEncDe++; grafia('enciclopédia ' + e.id + ' título', e.titulo.de); grafia('enciclopédia ' + e.id + ' texto', e.texto.de); ok(!/ {2}|\s[.,;:!?]/.test(e.texto.de), 'enciclopédia ' + e.id + ' em de: espaços a mais'); ok(!/\blagar\b/.test(e.texto.de + e.titulo.de), 'enciclopédia ' + e.id + ': «Lagar» com maiúscula'); }
    if (e.texto.pt.indexOf('Fygmo II') !== -1) ok(/Fygmo II/.test(e.texto.de || ''), 'enciclopédia ' + e.id + ' em de devia dizer «Fygmo II»');
    if (e.texto.pt.indexOf('YoshiCat') !== -1) ok(/YoshiCat/.test(e.texto.de || ''), 'enciclopédia ' + e.id + ' em de devia dizer «YoshiCat»');
  });
  ok(nEncDe === ENC.length, 'todas as entradas da enciclopédia têm de (' + nEncDe + ' de ' + ENC.length + ')');
  let nFalas = 0;
  HIS.forEach(function (h) {
    h.falas.forEach(function (f, i) {
      nFalas++;
      grafia('história ' + h.id + ' fala ' + (i + 1), f.texto.de);
      if (typeof f.texto.de === 'string') ok(!/ {2}|\s[.,;:!?]/.test(f.texto.de), 'história ' + h.id + ' fala ' + (i + 1) + ' em de: espaços a mais');
    });
  });
  ok(nFalas >= 40, 'as histórias deviam ter pelo menos 40 falas (' + nFalas + ')');
  ok(HIS.some(function (h) { return h.falas.some(function (f) { return /YoshiCat/.test(f.texto.de); }); }), 'as histórias em de dizem «YoshiCat»');
  // Provas às cegas em de: sem números, tempo nem Fygmo; descrições sem nome de cor; a linha que ensina diz só a sua cor.
  const PROIBIDO_DE = /\d|\b(tage?n?|stunden?|jahre?n?|monate?n?|wochen?|uhr)\b|fygmo/i;
  const COR_DE = { 1: /jung/i, 2: /gold/i, 3: /bernstein/i, 4: /kupfer/i };
  const ensinoDe = {};
  PRV.forEach(function (p) {
    const x = p.texto.de;
    grafia('prova ' + p.id, x);
    if (typeof x !== 'string') return;
    ok(x.trim().length >= 20, 'prova ' + p.id + ' em de: texto curto de mais');
    ok(!PROIBIDO_DE.test(x), 'prova ' + p.id + ' em de: tem números, palavras de tempo ou «Fygmo»: ' + x);
    const nomes = [1, 2, 3, 4].filter(function (c) { return COR_DE[c].test(x); });
    if (p.ensino === true) { ensinoDe[p.cor] = x; ok(nomes.length === 1 && nomes[0] === p.cor, 'prova ' + p.id + ' em de: a linha que ensina diz só o nome da sua cor: ' + x); }
    else ok(nomes.length === 0, 'prova ' + p.id + ' em de: a descrição diz o nome de uma cor: ' + x);
  });
  ok(Object.keys(ensinoDe).length === 4, 'em de há uma linha que ensina por cor');
  ok(new Set(PRV.map(function (p) { return p.texto.de; })).size === PRV.length, 'as provas em de são todas diferentes');
  [1, 2, 3, 4].forEach(function (c) { ok(PRV.filter(function (p) { return p.cor === c && p.ensino !== true; }).length >= 4, 'em de há pelo menos 4 descrições da cor ' + c); });
  const SO_DE = [[3, /kandierte[rn]? orange/i], [4, /feige/i], [4, /walnuss|walnüss/i], [3, /trockenfr[üu]cht/i]];
  SO_DE.forEach(function (c) {
    const fora = PRV.filter(function (p) { return p.cor !== c[0] && c[1].test(p.texto.de); }).map(function (p) { return p.id; });
    ok(fora.length === 0, 'em de ' + c[1] + ' só na cor ' + c[0] + ' (está em ' + fora.join(', ') + ')');
    ok(PRV.some(function (p) { return p.cor === c[0] && c[1].test(p.texto.de); }), 'em de ' + c[1] + ' aparece na cor ' + c[0]);
  });
  // O validador recusa as palavras de tempo e as cores também no ensino de outra cor.
  ok(provaTeste('teste_de_p7', 2, false, 'Einige Wochen Ruhe, mit Honig.') === false, 'uma descrição em de com «Wochen» devia ser recusada');
  ok(provaTeste('teste_de_p8', 2, false, 'Wenige Monate im Fass, riecht nach Blüten.') === false, 'uma descrição em de com «Monate» devia ser recusada');
  ok(provaTeste('teste_de_p9', 2, false, 'Einige Stunden an der Luft, riecht nach Honig.') === false, 'uma descrição em de com «Stunden» devia ser recusada');
  ok(provaTeste('teste_de_p10', 4, false, 'Rötliche Reflexe wie bei Kupfer, riecht nach Feige.') === false, 'uma descrição em de com «Kupfer» devia ser recusada');
  // Parte 7: a Enciclopédia em alemão no código, a prova com de, os Moscatels, o lang do html e o livro do Mestre.
  const listas = JSON.parse(ev('JSON.stringify({ pt: ENCYCLOPEDIA_ENTRIES.pt, fr: ENCYCLOPEDIA_ENTRIES.fr, de: ENCYCLOPEDIA_ENTRIES.de })'));
  ok(Array.isArray(listas.de), 'ENCYCLOPEDIA_ENTRIES.de devia existir (js/explorar.js)');
  if (Array.isArray(listas.de)) {
    ok(listas.de.length === listas.pt.length && listas.de.length === listas.fr.length, 'a Enciclopédia em de devia ter as mesmas entradas que pt e fr (' + listas.de.length + ', ' + listas.pt.length + ', ' + listas.fr.length + ')');
    ok(listas.de.map(function (e) { return e.id; }).join() === listas.pt.map(function (e) { return e.id; }).join(), 'a Enciclopédia em de devia ter os mesmos ids, pela mesma ordem, que pt');
    listas.de.forEach(function (e, i) {
      const p = listas.pt[i];
      grafia('Enciclopédia ' + e.id + ' título', e.titulo); grafia('Enciclopédia ' + e.id + ' texto', e.texto);
      ['nivelMinimo', 'imagem', 'meses', 'estacao', 'manual'].forEach(function (k) { ok(JSON.stringify(e[k]) === JSON.stringify(p[k]), 'Enciclopédia ' + e.id + ' em de: «' + k + '» devia ser igual ao de pt'); });
      ok(!/ {2}|\s[.,;:!?]/.test(e.texto), 'Enciclopédia ' + e.id + ' em de: espaços a mais');
      ok(!/Moscat[ée]is|moscat[ée]is|\blagar\b|Lagars/.test(e.titulo + ' ' + e.texto), 'Enciclopédia ' + e.id + ' em de: «Moscatels» e «Lagar», nunca à portuguesa');
      ['Fygmo II', 'YoshiCat', 'Chizo'].forEach(function (nome) { if (p.texto.indexOf(nome) !== -1) ok(e.texto.indexOf(nome) !== -1, 'Enciclopédia ' + e.id + ' em de devia dizer «' + nome + '»'); });
    });
    ok(listas.de.length >= 80, 'a Enciclopédia em de devia ter as entradas do jogo e dos dados (' + listas.de.length + ')');
    // Com o alemão ligado (aqui só na variável, o interruptor fica false) a Enciclopédia lê-se em alemão, e uma entrada sem de aparece em português.
    ok(ev('(function () { const a = currentLang; currentLang = "de"; const e = encyclopediaEntries().filter(function (x) { return x.id === "origem"; })[0]; currentLang = a; return e.titulo; })()') === 'Die Ursprünge des Moscatel', 'a Enciclopédia em de devia dar os títulos em alemão');
    ok(ev('(function () { const a = currentLang; ENCYCLOPEDIA_ENTRIES.pt.push({ id: "teste_sem_de", titulo: "T", texto: "X" }); currentLang = "de"; const n = encyclopediaEntriesDe("de").filter(function (x) { return x.id === "teste_sem_de"; }).length; currentLang = a; ENCYCLOPEDIA_ENTRIES.pt.pop(); return n; })()') === 1, 'uma entrada sem de devia aparecer em português na Enciclopédia em de');
  }
  // A prova às cegas copia o de das descrições para as rondas.
  ok(ev('provaTextoDaDescricao({ pt: "a", en: "b", es: "c", de: "d" }).de') === 'd', 'provaTextoDaDescricao devia copiar o de');
  ok(ev('"de" in provaTextoDaDescricao({ pt: "a", en: "b", es: "c" })') === false && ev('"de" in provaTextoDaDescricao({ pt: "a", en: "b", es: "c", de: "" })') === false, 'provaTextoDaDescricao não devia pôr de quando falta (ou está vazio)');
  ok(ev('provaTextoDaDescricao({ pt: "a", en: "b", es: "c", fr: "f", de: "d" }).fr') === 'f', 'provaTextoDaDescricao continua a copiar o fr');
  const rondas = JSON.parse(ev('JSON.stringify(provaRondasDoDia("2026-03-04"))'));
  ok(rondas.length === 3 && rondas.every(function (r) { return typeof r.descricao.texto.de === 'string' && r.descricao.texto.de.length > 20; }), 'as 3 rondas do dia trazem a descrição em alemão');
  ok(rondas.every(function (r) { return ev('PROVA_DESCRICOES.filter(function (d) { return d.id === ' + JSON.stringify(r.descricao.id) + '; })[0].texto.de') === r.descricao.texto.de; }), 'a descrição das rondas em de é a de dados/provas.js');
  // <html lang>: «de» (o que se escreve é o código do jogo, menos ptbr).
  ok(ev('HTML_LANG_DO_IDIOMA.de') === undefined && ev('(HTML_LANG_DO_IDIOMA.de || "de")') === 'de', 'o lang do html em alemão devia ser «de»');
  ok(/documentElement\.lang = HTML_LANG_DO_IDIOMA\[currentLang\] \|\| currentLang/.test(fs.readFileSync(path.join(JS_DIR, 'i18n.js'), 'utf8')), 'applyTranslations devia pôr o lang do html');
  // Comentários de js/i18n.js em dia: o francês e o português do Brasil estão ligados; o alemão ainda não.
  const i18nSrc = fs.readFileSync(path.join(JS_DIR, 'i18n.js'), 'utf8');
  ok(!/Francês[^\n]*(DESLIGAD|desligad|escondid)/.test(i18nSrc) && /const LINGUA_FR_ATIVA = true;/.test(i18nSrc), 'os comentários de js/i18n.js não devem dizer que o francês está desligado');
  ok(!/Português do Brasil[^\n]*(DESLIGAD|desligad)/.test(i18nSrc) && !/ptbr[^\n]*desligada por LINGUA_PTBR_ATIVA/.test(i18nSrc), 'os comentários de js/i18n.js não devem dizer que o português do Brasil está desligado');
  ok(!/Ainda não há textos em alemão/.test(i18nSrc) && /const LINGUA_DE_ATIVA = true;/.test(i18nSrc) && !/Alemão[^\n]*(DESLIGAD|desligad)/.test(i18nSrc), 'os comentários de js/i18n.js não devem dizer que o alemão está desligado');
  // index.html: as versões dos ficheiros mexidos subiram.
  const verDe = function (f) { const m = new RegExp(f.replace(/[.\/]/g, '\\$&') + '\\?v=(\\d+)"').exec(html); return m ? Number(m[1]) : 0; };
  ok(verDe('js/explorar.js') >= 70 && verDe('js/prova.js') >= 3 && verDe('js/i18n.js') >= 134, 'index.html: explorar.js (70+), prova.js (3+) e i18n.js (134+) deviam ter a versão subida (' + verDe('js/explorar.js') + ', ' + verDe('js/prova.js') + ', ' + verDe('js/i18n.js') + ')');
  // mestre/LIVRO.md com a secção do alemão.
  const livro = fs.readFileSync(path.join(RAIZ, 'mestre', 'LIVRO.md'), 'utf8');
  ok(/\n5\.2 ALEMÃO \(de\)\n/.test(livro), 'mestre/LIVRO.md devia ter a secção «5.2 ALEMÃO (de)»');
  ok(/«Du»/.test(livro) && /Herr Valentim/.test(livro) && /Moscatels/.test(livro) && /Jung, Gold, Bernstein, Kupfer/.test(livro) && /Tag\(e\)/.test(livro) && /já está ligado/.test(livro) && !/DESLIGADO/.test(livro), 'a secção do alemão do livro devia falar do «Du», do Herr Valentim, dos Moscatels, das cores, do tempo e de estar ligado');
  ok(/\nNota: versão 2 cria objetivos, visitas, palavras, Enciclopédia e provas\.\n$/.test(livro), 'mestre/LIVRO.md devia continuar a acabar com a nota da versão 2');
  ok(['pt', 'en', 'es', 'fr', 'de', 'ptbr'].indexOf(ev('currentLang')) !== -1, 'a língua atual é uma das disponíveis');
})();

// As 12 rimas do dia em alemão (dados/rimas.js), escritas de raiz como nas outras línguas.
(function () {
  const RIM = [];
  vm.runInNewContext(fs.readFileSync(path.join(RAIZ, 'dados', 'rimas.js'), 'utf8'), { dadosAcrescentar: function (t, e) { if (t === 'rimas') RIM.push(e); } });
  ok(RIM.length === 12 && RIM.every(function (r) { return r.de && r.fr; }), 'as 12 rimas de dados/rimas.js deviam ter de (e fr)');
  ok(ev('RIMAS.length === 12 && RIMAS.every(function (r) { return r.de && r.de.linha1; })'), 'as 12 rimas no jogo deviam ter o verso de');
  ok(ev('rimaTextoDaRima(RIMAS[0], "de").linha1') === RIM[0].de.linha1, 'com o alemão, a Rima do dia dá o verso de');
  // A rima alemã: da última vogal tónica até ao fim. Numa palavra que acaba em sílaba átona (-e, -en, -er, -el, -es, -et) conta
  // desde a vogal anterior («Runde/Stunde» → «unde», «munter/hinunter» → «unter»). O «h» depois de vogal não se ouve («Ohr» = «or»),
  // «ä» soa «e», «ck» é «k» e as consoantes dobradas contam uma vez («fest/lässt» → «est»).
  const rimaDe = function (w) {
    let s = String(w).toLowerCase().replace(/[^a-zäöüß]/g, '').replace(/ß/g, 's').replace(/ä/g, 'e').replace(/ck/g, 'k').replace(/([aeiouöüy])h/g, '$1').replace(/([^aeiouöüy])\1/g, '$1');
    const grupos = [];
    const re = /[aeiouöüy]+/g;
    let m;
    while ((m = re.exec(s)) !== null) grupos.push(m.index);
    if (!grupos.length) return '';
    const atona = grupos.length > 1 && /e[nlrst]?$/.test(s) && s.slice(grupos[grupos.length - 1]).replace(/[^aeiouöüy]/g, '') === 'e';
    return s.slice(grupos[atona ? grupos.length - 2 : grupos.length - 1]);
  };
  ok(rimaDe('Runde') === rimaDe('Stunde') && rimaDe('Tor') === rimaDe('Ohr') && rimaDe('fest') === rimaDe('lässt') && rimaDe('munter') === rimaDe('hinunter') && rimaDe('Gurke') !== rimaDe('Runde') && rimaDe('Haus') !== rimaDe('Hand'), 'o comparador de rimas alemãs devia juntar Runde/Stunde, Tor/Ohr, fest/lässt, munter/hinunter e separar Gurke/Runde e Haus/Hand');
  const certas = new Set();
  RIM.forEach(function (e) {
    const r = e.de, rot = 'rima ' + e.id + ' de';
    if (!r) return;
    ok(ev('dadosMotivoRimaLingua(' + JSON.stringify(r) + ', "de")') === null, rot + ': o validador do jogo devia aceitá-la (2 linhas, um «___», 3 palavras)');
    [r.certa].concat(r.erradas).forEach(function (w) { ok(typeof w === 'string' && /^[A-Za-zÄÖÜäöüß]+$/.test(w), rot + ': cada opção é uma só palavra alemã, sem espaços: ' + w); });
    const fim = r.linha1.replace(/[^A-Za-zÄÖÜäöüßÀ-ÿ\s]/g, ' ').trim().split(/\s+/).pop();
    ok(rimaDe(r.certa) !== '' && rimaDe(r.certa) === rimaDe(fim), rot + ': a certa («' + r.certa + '») devia rimar com o fim da linha1 («' + fim + '»)');
    r.erradas.forEach(function (w) { ok(rimaDe(w) !== rimaDe(fim) && rimaDe(w) !== rimaDe(r.certa), rot + ': a errada «' + w + '» não pode rimar com «' + fim + '»'); });
    ok(r.certa.toLowerCase() !== fim.toLowerCase(), rot + ': a certa não pode ser a mesma palavra do fim da linha1');
    ok(r.linha1 !== e.pt.linha1 && r.linha1 !== e.en.linha1 && r.linha2 !== e.en.linha2, rot + ': escrita em alemão (não é a de pt nem a de en)');
    const ptTudo = e.pt.linha1 + ' ' + e.pt.linha2, deTudo = r.linha1 + ' ' + r.linha2;
    ['YoshiCat', 'Fygmo II', 'Fygmos', 'Chizo', 'Marisa', 'Valentim', 'Setúbal', 'Sado'].forEach(function (w) { if (ptTudo.indexOf(w) !== -1) ok(deTudo.indexOf(w) !== -1, rot + ': devia falar de «' + w + '», como o pt (sem declinar)'); });
    ok(!/\b(Sie|Ihr|Ihnen)\b/.test(deTudo) && !/Fygmo 2|Fygmos'|Chizos|YoshiCats|der Chizo|der YoshiCat/.test(deTudo), rot + ': sem «Sie» e com os nomes sem artigo nem declinação');
    ok(!/['"]/.test(deTudo + r.certa + r.erradas.join('')), rot + ': sem apóstrofos nem aspas retas');
    certas.add(r.certa.toLowerCase());
  });
  ok(certas.size === 12, 'as 12 rimas em de têm palavras certas diferentes');
  ok(ev('dadosMotivoRimaLingua({ linha1: "A,", linha2: "B ___", certa: "zwei Wörter", erradas: ["x", "y"] }, "de")') !== null && ev('dadosMotivoRimaLingua({ linha1: "A,", linha2: "B", certa: "a", erradas: ["x", "y"] }, "de")') !== null, 'o validador do jogo recusa uma rima de com palavra de duas palavras ou sem «___»');
})();

if (falhas > 0) { console.log('\n' + falhas + ' falha(s).'); process.exit(1); }
console.log('OK: o alemão é opcional e está ' + (ativa ? 'ligado' : 'escondido') + ' (LINGUA_DE_ATIVA = ' + ativa + ').');
