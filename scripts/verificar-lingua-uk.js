#!/usr/bin/env node
// O ucraniano (uk) é uma língua OPCIONAL e está LIGADA (constante única LINGUA_UK_ATIVA = true, em js/i18n.js).
// a) ligada: o botão «🇺🇦 Українська» aparece, escolhê-lo muda a língua, o <html lang> (uk) e o locale (uk-UA) e fica no save;
//    uma chave sem uk cai no português; a Nunito tem o cirílico (o botão mostra-se na fonte do jogo). Com a constante a false
//    o botão esconde-se e o jogo recusa 'uk' (setLanguage, selecionarLingua, um save com 'uk');
// b) a reserva é o português, chave a chave, nunca o inglês; TRANSLATIONS.uk não tem chaves que não existam em pt;
// c) js/dados.js: uk é opcional (aceite se vier, nunca exigido; vazio ou com < > & é recusado) e a prova às cegas tem regras em uk.
// Parte 1 (textos base): TRANSLATIONS.uk com todas as chaves de it (mesmos marcadores, tags e símbolos que pt), Proteger,
// capítulos, visitas e encomendas em ucraniano. A grafia aceita cirílico e latim (os nomes YoshiCat, Fygmo II, Chizo, Quinta
// e Moscatel ficam em latim), recusa letras russas, o apóstrofo ' (é ’), palavras misturadas (cirílico+latim) e frases no
// passado com «ти» (dependem do género de quem joga). O glossário fixo está em mestre/GLOSSARIO-UK.md.
// Parte 2: as 8 festas (FESTAS_STRINGS.*.uk com a forma de fr: chaves, listas e opção certa), a Estrada (js/estrada-dados.js:
// vizinhos «Пан …»/«Пані …», falas, bens, trocas e agradecimentos), o Caderno (js/caderno.js) e as frases neutras (nada que
// dependa do género de quem joga: sem passado com «ти», sem «сусіде»/«друже» a chamar o jogador). Os nomes portugueses das
// festas (Consoada, Bolo-Rei, Folar, Manjerico, Sardinhada, Arraial, Janeiras, Jeropiga, rabanadas, filhós, água-pé) ficam.
// Parte 3: dados/ (níveis, objetivos, capítulos, visitas, palavras, Enciclopédia, histórias, provas) com uk onde há fr, a
// grafia, os números iguais aos de pt, as palavras que ficam em português (marnoto, redura, desbóia, entrecasco, maquia,
// alvará régio, pousada, Assobiador…), o vocabulário fixo (Припливний млин, олійня, каракатиця, риба-шабля) e as provas às
// cegas em uk (sem números, tempo nem Fygmo; descrições sem nome de cor; só a linha que ensina diz a sua).
// Parte 4: a Enciclopédia no código (ENCYCLOPEDIA_ENTRIES.uk, mesmos ids, ordem e atributos que pt), a prova com uk (js/prova.js)
// e as 12 rimas do dia em uk (a certa rima com a linha1, as erradas não). No fim conta onde há fr sem uk: tem de ser zero em
// tudo (i18n, festas, dados, Estrada, Caderno, Enciclopédia, rimas); UK_COMPLETO_RELATORIO=1 mostra a contagem.
// Só lê; corre o jogo real num ambiente simulado (módulo vm). Uso: node scripts/verificar-lingua-uk.js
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

const jogo = abrirJogo({ jsDir: JS_DIR, explorar: true, estadoGuardado: JSON.stringify({ lang: 'uk' }) });
const ev = jogo.ev;
const ativa = ev('LINGUA_UK_ATIVA');
ok(typeof ativa === 'boolean', 'LINGUA_UK_ATIVA devia ser uma constante true/false');
ok(ativa === true, 'o ucraniano está LIGADO (LINGUA_UK_ATIVA = true)');
const html = fs.readFileSync(INDEX_HTML, 'utf8');
const botao = html.match(/<button[^>]*data-i18n="lingua\.uk"[^>]*>/);
ok(botao !== null, 'o index.html devia ter o botão «Українська» (lingua.uk) no ecrã Escolher Língua');
ok(botao && /selecionarLingua\('uk'\)/.test(botao[0]) && /id="btn-lingua-uk"/.test(botao[0]), 'o botão «Українська» devia ter id btn-lingua-uk e chamar selecionarLingua(\'uk\')');
ok((html.match(/selecionarLingua\('/g) || []).length === 12, 'o ecrã Escolher Língua devia ter 12 botões de língua (pt, ptbr, en, es, fr, de, it, uk, ind, ar, ru e hi), 11 visíveis com as línguas ligadas (LINGUA_RU_ATIVA = true)');
ok(ev('["pt", "en", "es", "fr", "de", "it", "uk"].every(function (l) { return TRANSLATIONS[l]["lingua.uk"] === "🇺🇦 Українська"; })'), 'lingua.uk devia existir em pt, en, es, fr, de, it e uk');

if (ativa === true) {
  // a) ligado: o botão «🇺🇦 Українська» aparece, o jogo aceita 'uk', o <html lang> acompanha e a escolha fica guardada.
  ev('document.documentElement = { lang: "" }');
  ev('document.getElementById("btn-lingua-uk").hidden = true');   // como está no index.html à partida
  ok(botao && /\shidden[\s>=]/.test(botao[0]), 'no index.html o botão «Українська» começa com hidden (o jogo é que o mostra)');
  ev('renderLinguaScreen()');
  ok(ev('document.getElementById("btn-lingua-uk").hidden') === false, 'com LINGUA_UK_ATIVA a true o botão «Українська» devia aparecer no ecrã Escolher Língua (sem hidden)');
  ok(botao && />🇺🇦 Українська</.test(html.slice(html.indexOf(botao[0]), html.indexOf('</button>', html.indexOf(botao[0])) + 1)), 'o botão diz «🇺🇦 Українська»');
  ok(ev('linguaDisponivel("uk")') === true, 'com LINGUA_UK_ATIVA a true o ucraniano devia estar disponível');
  ok(ev('currentLang') === 'uk' && ev('state.lang') === 'uk', 'um save com lang "uk" devia ler-se como ucraniano com o ucraniano ligado');
  ok(ev('t("home.title")') === ev('TRANSLATIONS.uk["home.title"]') && ev('t("home.title")') !== ev('TRANSLATIONS.pt["home.title"]'), 'com o save em ucraniano t() devia dar os textos em ucraniano');
  ok(ev('localeAtual()') === 'uk-UA', 'o locale (datas, meses) em ucraniano é uk-UA');
  // Quem não tem ucraniano numa chave cai no português (nunca no inglês).
  ok(ev('(function () { const k = "camara.fala", c = Object.assign({}, TRANSLATIONS.uk); delete TRANSLATIONS.uk[k]; const r = t(k); Object.keys(TRANSLATIONS.uk).forEach(function (x) { delete TRANSLATIONS.uk[x]; }); Object.assign(TRANSLATIONS.uk, c); return r === TRANSLATIONS.pt[k] && r !== TRANSLATIONS.en[k]; })()'), 'uma chave sem ucraniano devia dar o português (pt) com o save em ucraniano, nunca o inglês');
  ok(ev('textoNaLingua({ pt: "P", en: "E", es: "S", fr: "F" })') === 'P', 'um texto de dados sem uk devia dar o português com o save em ucraniano');
  ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');   // o ecrã e o balão não existem aqui
  ['en', 'fr', 'de', 'it'].forEach(function (l) {
    ev('setLanguage("' + l + '")');
    ok(ev('currentLang') === l && ev('document.documentElement.lang') === l, 'a língua ' + l + ' continua a escolher-se (e o <html lang> acompanha)');
  });
  ev('selecionarLingua("uk")');
  ok(ev('currentLang') === 'uk' && ev('state.lang') === 'uk', 'escolher «Українська» devia mudar a língua para uk e guardá-la em state.lang');
  ok(ev('document.documentElement.lang') === 'uk', 'ao escolher ucraniano o <html lang> devia passar a uk');
  ok(ev('__irPara') === 'home', 'escolher a língua devia voltar ao ecrã inicial');
  ok(JSON.parse(jogo.guardado['yoshicat_quinta_state_v2']).lang === 'uk', 'a escolha do ucraniano devia ficar guardada no save (lang = "uk")');
  ok(ev('t("home.title")') === ev('TRANSLATIONS.uk["home.title"]'), 'depois de escolher, t() dá ucraniano');
  ev('setLanguage("pt")');
}
// A fonte do botão (#screen-lingua .btn: Nunito) tem cirílico: um @font-face da Nunito com um ficheiro local cujo unicode-range
// cobre todas as letras de «Українська» e do alfabeto ucraniano (Ґ, Є, І, Ї).
(function () {
  const css = /#screen-lingua \.btn \{[^}]*font-family:\s*'Nunito'/.test(html);
  ok(css, 'o botão de língua devia usar a Nunito (#screen-lingua .btn)');
  const faces = (html.match(/@font-face \{[^}]*\}/g) || []).filter(function (f) { return /font-family: 'Nunito'/.test(f); });
  const cobre = function (ch) {
    const c = ch.codePointAt(0);
    return faces.some(function (f) {
      const m = /unicode-range: ([^;]+);/.exec(f), src = /url\('([^']+)'\)/.exec(f);
      if (!m || !src || !fs.existsSync(path.join(path.dirname(INDEX_HTML), src[1]))) return false;
      return m[1].split(',').some(function (r) { const p = r.trim().replace('U+', '').split('-'); const a = parseInt(p[0], 16), b = parseInt(p[1] || p[0], 16); return c >= a && c <= b; });
    });
  };
  const letras = 'Українська' + 'АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯабвгґдеєжзиіїйклмнопрстуфхцчшщьюя’';
  const falta = Array.from(letras).filter(function (ch) { return !cobre(ch); });
  ok(falta.length === 0, 'a Nunito do jogo devia ter o cirílico ucraniano (falta: ' + falta.join('') + ')');
  const fich = path.join(path.dirname(INDEX_HTML), 'assets/fontes/nunito-cyrillic-wght-normal.woff2');
  ok(fs.existsSync(fich) && fs.readFileSync(fich).slice(0, 4).toString() === 'wOF2', 'assets/fontes/nunito-cyrillic-wght-normal.woff2 devia ser um ficheiro woff2');
})();

if (ativa === false) {
  ok(botao && /\shidden[\s>=]/.test(botao[0]), 'com LINGUA_UK_ATIVA a false o botão «Українська» devia estar escondido (hidden)');
  ev('renderLinguaScreen()');
  ok(ev('linguaDisponivel("uk")') === false, 'com LINGUA_UK_ATIVA a false o ucraniano não devia estar disponível');
  ok(ev('currentLang') === 'pt', 'um save com lang "uk" devia ler-se como português enquanto o ucraniano está desligado');
  ok(ev('state.lang') === 'uk', 'o save com "uk" não devia ser reposto (state.lang continua "uk")');
  ok(ev('document.getElementById("btn-lingua-uk").hidden') === true, 'o botão «Українська» devia continuar escondido depois de desenhar o ecrã');
  ev('setLanguage("uk")');
  ok(ev('currentLang') === 'pt' && ev('state.lang') === 'uk', 'setLanguage("uk") devia ser ignorado com o ucraniano desligado');
  ev('selecionarLingua("uk")');
  ok(ev('currentLang') === 'pt', 'selecionarLingua("uk") (também por parâmetro de endereço) devia ser ignorado');
  ok(ev('t("lingua.uk")') === '🇺🇦 Українська', 't() devia ter o nome da língua');
  ['en', 'fr', 'de', 'it'].forEach(function (l) {
    ev('setLanguage("' + l + '")');
    ok(ev('currentLang') === l, 'a língua ' + l + ' continua a escolher-se');
  });
  ev('setLanguage("pt")');
}

// b) a reserva é o português, nunca o inglês; Parte 1: as chaves de it, com os mesmos marcadores, tags e símbolos que pt.
ok(ev('linguaDisponivel("pt") && linguaDisponivel("en") && linguaDisponivel("es")'), 'pt, en e es continuam disponíveis');
ok(ev('LOCALE_DO_IDIOMA.uk') === 'uk-UA', 'o locale das datas em ucraniano devia ser uk-UA');
const pt = ev('TRANSLATIONS.pt');
const uk = ev('TRANSLATIONS.uk');
const marc = function (x) { return (String(x).match(/\{[^}]*\}/g) || []).sort().join(','); };
const tags = function (x) { return (String(x).match(/<[^>]*>/g) || []).join(''); };
const simb = function (x) { return (String(x).match(/[\u{1F300}-\u{1FAFF}☀-➿⬅×·«»+%…—]/gu) || []).join(''); };
// Letras: cirílico ucraniano + latim. Em JS \b não conhece o cirílico, por isso as fronteiras de palavra são feitas à mão.
const CIR = 'а-яіїєґА-ЯІЇЄҐ';
const LAT = 'A-Za-zÀ-ÿ';
const palavraUk = function (re) { return new RegExp('(?:^|[^' + CIR + '’])(?:' + re + ')(?![' + CIR + '’])', 'i'); };
const PASSADO_TU = palavraUk('ти\\s+(?:вже\\s+|теж\\s+|сам[аи]?\\s+)?[' + CIR + '’]+(?:в|ла|ли|вся|лася)');
// Russismos óbvios (recusados): «приливний» (é «припливний»), «слідуючий», «получати», «на протязі».
const RUSSISMOS = new RegExp('приливн|слідуюч|на\\s+протязі|(?:^|[^' + CIR + '’])получ', 'i');
const NOMES_LATIM = ['YoshiCat', 'Fygmo II', 'Fygmo', 'Chizo', 'Quinta', 'Moscatel'];
function grafia(rotulo, x) {
  ok(typeof x === 'string' && x.trim() !== '', rotulo + ' em uk devia ser um texto não vazio');
  x = String(x);
  ok(!/Fygmo 2|Fygmo2|Yoshi_Cat|YoshiCat_|Yoshi Cat|Fygmo Ii|Fygmo ii/.test(x), rotulo + ' em uk tem uma grafia errada de YoshiCat/Fygmo II: ' + x);
  ok(!/[<>&]/.test(x.replace(/<[^>]*>/g, '')), rotulo + ' em uk tem < > ou & fora de tags');
  ok(x.indexOf("'") === -1, rotulo + ' em uk: o apóstrofo é o tipográfico (’), nunca \': ' + x);
  ok(!/[ыэъёЫЭЪЁ]/.test(x), rotulo + ' em uk tem letras russas (ы э ъ ё): ' + x);
  ok(!RUSSISMOS.test(x), rotulo + ' em uk tem um russismo (приливн → приплив-, слідуюч → наступн-, получ- → отрима-, на протязі → протягом): ' + x);
  ok(!new RegExp('[' + LAT + '][' + CIR + ']|[' + CIR + '][' + LAT + ']').test(x), rotulo + ' em uk mistura letras latinas e cirílicas na mesma palavra: ' + x);
  ok(x === x.trim() && !/ {2}|\s[.,;:!?]/.test(x), rotulo + ' em uk tem espaços a mais: ' + x);
  ok(!/\b(Sr\.|Sra\.|Dona|Dr\.|não|você|também|está|estão|obrigad[oa]|então|para|uma|Signor|il|della|Herr|und|der|die|das|nicht)\b/.test(x.replace(/\{[^}]*\}/g, '')), rotulo + ' em uk tem uma palavra de outra língua (pt/it/de) ou «Sr./Dr.» em latim: ' + x);
  ok(!PASSADO_TU.test(x), rotulo + ' em uk: frase no passado com «ти» (depende do género de quem joga); usa presente, futuro ou forma impessoal: ' + x);
  ok(!palavraUk('лагар[' + CIR + ']*').test(x.replace(/Лагар/g, '')), rotulo + ' em uk: «Лагар» escreve-se com maiúscula');
}
ok(uk !== undefined, 'devia existir TRANSLATIONS.uk');
if (uk) {
  const chavesPt = Object.keys(pt);
  const extra = Object.keys(uk).filter(function (k) { return chavesPt.indexOf(k) === -1; });
  ok(extra.length === 0, 'TRANSLATIONS.uk tem chaves que não existem em pt: ' + extra.slice(0, 5).join(', '));
  const chavesIt = Object.keys(ev('TRANSLATIONS.it'));
  const faltam = chavesIt.filter(function (k) { return uk[k] === undefined || String(uk[k]).trim() === ''; });
  ok(faltam.length === 0, 'TRANSLATIONS.uk devia ter todas as chaves de it; faltam ' + faltam.length + ': ' + faltam.slice(0, 5).join(', '));
  ok(Object.keys(uk).join() === chavesIt.join(), 'TRANSLATIONS.uk devia ter as chaves pela mesma ordem que it');
  const IGUAIS_A_PT = /^(nav\.quinta|hub\.title|nivel\.nome\.10|perfil\.diag\.nada|colecao\.quantidade|caderno\.porGanhar|lingua\.(pt|ptbr|en|es|fr|de|it|uk|ind|hi))$/;
  Object.keys(uk).forEach(function (k) {
    if (pt[k] === undefined) return;
    ok(marc(uk[k]) === marc(pt[k]), 'a chave ' + k + ' em uk devia ter os mesmos {marcadores} que pt');
    ok(tags(uk[k]) === tags(pt[k]), 'a chave ' + k + ' em uk devia ter as mesmas tags que pt');
    ok(simb(uk[k]) === simb(pt[k]), 'a chave ' + k + ' em uk devia ter os mesmos símbolos que pt: ' + uk[k]);
    ['YoshiCat', 'Fygmo II', 'Chizo'].forEach(function (termo) {
      if (pt[k].indexOf(termo) !== -1) ok(String(uk[k]).indexOf(termo) !== -1, 'a chave ' + k + ' em uk devia manter «' + termo + '» em latim');
    });
    grafia('a chave ' + k, uk[k]);
    if (!IGUAIS_A_PT.test(k)) ok(new RegExp('[' + CIR + ']').test(uk[k]), 'a chave ' + k + ' em uk devia estar em ucraniano (sem cirílico: ' + uk[k] + ')');
  });
  ok(Object.keys(uk).some(function (k) { return /Fygmo II/.test(uk[k]); }), 'o ucraniano devia dizer «Fygmo II»');
  // Termos fixos do glossário (mestre/GLOSSARIO-UK.md)
  ok(uk['nav.adega'] === 'Винарня', 'a Adega em uk é «Винарня»');
  ok(uk['adega.reservaTitulo'] === 'Резервний льох', 'a Cave de Reserva em uk é «Резервний льох»');
  ok(uk['adega.btnFortificar'] === 'Укріпити' && /^Укріпи /.test(uk['objetivo.adega_fortificar']), 'fortificar em uk é «укріпити» (nunca «закріпити»)');
  ok(/^Припливний млин/.test(uk['estrada.moinhoAltFechar']) && /^Припливний млин/.test(uk['estrada.moinhoAltSoltar']), 'o Moinho de Maré em uk é «Припливний млин»');
  ok(!Object.keys(uk).some(function (k) { return /закріп/i.test(uk[k]); }), 'fortificar em uk é «укріпити»: nenhuma chave diz «закріп-»');
  const glossario = fs.readFileSync(path.join(RAIZ, 'mestre', 'GLOSSARIO-UK.md'), 'utf8');
  ok(/\| Moinho de Maré \| Припливний млин \|/.test(glossario) && /\| fortificar \(o lote\) \| укріпити \(вино\) \|/.test(glossario) && !RUSSISMOS.test(glossario.replace(/«[^»]*»/g, '')), 'mestre/GLOSSARIO-UK.md: «Припливний млин», «укріпити (вино)» e sem russismos fora das notas entre «»');
  ok(uk['adega.recursoBagaceira'] === 'Виноградна горілка' && uk['adega.recursoBagaco'] === 'Вичавки', 'bagaceira = «виноградна горілка», bagaço = «вичавки»');
  ok(uk['stat.gotas'] === 'Краплі', 'as Gotas em uk são «Краплі»');
  ok(/^пан Валентін$/.test(uk['visita.nome.valentim']) && /^доктор Енріке$/.test(uk['visita.nome.henrique']), 'os nomes das visitas em uk: «пан Валентін», «доктор Енріке»');
  // A reserva é o português, chave a chave, nunca o inglês: tira-se uma chave a uk e vê-se o que t() dá.
  const chave = 'camara.fala';
  ok(pt[chave] !== ev('TRANSLATIONS.en[' + JSON.stringify(chave) + ']'), 'a chave de teste devia ser diferente em pt e en');
  const r = ev('(function () { const k = ' + JSON.stringify(chave) + ', c = Object.assign({}, TRANSLATIONS.uk); delete TRANSLATIONS.uk[k]; currentLang = "uk"; const r = t(k); currentLang = "pt"; Object.keys(TRANSLATIONS.uk).forEach(function (x) { delete TRANSLATIONS.uk[x]; }); Object.assign(TRANSLATIONS.uk, c); return r; })()');
  ok(r === pt[chave], 'uma chave sem ucraniano devia dar o português (pt), chave a chave, nunca o inglês');
  ok(ev('(function () { currentLang = "uk"; const r = t(' + JSON.stringify(chave) + '); currentLang = "pt"; return r; })()') === uk[chave], 'com currentLang "uk" t() devia dar o texto ucraniano');
  ok(ev('Object.keys(TRANSLATIONS.uk).join()') === chavesIt.join(), 'o teste da reserva não devia mudar a ordem das chaves');
}
ok(ev('(function () { currentLang = "uk"; const r = textoNaLingua({ pt: "P", en: "E", es: "S" }); currentLang = "pt"; return r; })()') === 'P', 'textoNaLingua sem uk devia dar o português');
ok(ev('(function () { currentLang = "uk"; const r = textoNaLingua({ pt: "P", en: "E", es: "S", uk: "У" }); currentLang = "pt"; return r; })()') === 'У', 'textoNaLingua com uk devia dar o ucraniano (quando a língua estiver ligada)');

// c) o que o dados.js aceita: uk opcional (aceite se vier, nunca exigido)
function palavra(id, expl) { return JSON.stringify({ id: id, palavra: id.replace(/_/g, ''), explicacao: expl }); }
ok(ev('JSON.stringify(DADOS_LINGUAS)') === '["pt","en","es"]', 'DADOS_LINGUAS devia continuar a ser só pt, en e es');
ok(ev('DADOS_LINGUAS_OPCIONAIS.indexOf("uk") !== -1'), 'uk devia ser uma língua opcional dos dados');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_uk_a', { pt: 'a', en: 'b', es: 'c' }) + ')') === true, 'uma palavra só com pt, en e es devia entrar (uk não é exigido)');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_uk_b', { pt: 'a', en: 'b', es: 'c', uk: 'д' }) + ')') === true, 'uma palavra com uk devia entrar');
ok(ev('PALAVRAS_DA_QUINTA.filter(function (p) { return p.id === "teste_uk_b"; })[0].explicacao.uk') === 'д', 'o uk de uma entrada aceite devia ficar guardado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_uk_c', { pt: 'a', en: 'b', es: 'c', uk: '' }) + ')') === false, 'um uk vazio devia ser ignorado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_uk_d', { pt: 'a', en: 'b', es: 'c', uk: 'а<б' }) + ')') === false, 'um uk com < devia ser ignorado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_uk_e', { pt: 'a', en: 'b', es: 'c', uk: 'а&б' }) + ')') === false, 'um uk com & devia ser ignorado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_uk_f', { pt: 'a', en: 'b', uk: 'д' }) + ')') === false, 'sem es continua a ser ignorada (uk não substitui as 3 obrigatórias)');
// A prova às cegas valida cada língua opcional que venha: uk não pode deixar passar números, tempo, nomes de cores ou «Fygmo».
const provaUk = function (id, cor, ensino, texto) {
  const e = { id: id, cor: cor, texto: { pt: ensino ? 'Cobre: o que mais descansou.' : 'Nariz fresco.', en: ensino ? 'Copper: rested the most.' : 'Fresh nose.', es: ensino ? 'Cobre: el que más reposó.' : 'Nariz fresca.', uk: texto } };
  if (ensino) e.ensino = true;
  return ev('dadosAcrescentar("provas", ' + JSON.stringify(e) + ')');
};
ok(provaUk('teste_uk_p1', 1, false, 'Свіжий аромат польових квітів.') === true, 'uma descrição da prova com uk devia entrar');
ok(provaUk('teste_uk_p1b', 1, false, 'Пахне медом і годинником на стіні.') === true, '«годинник» (relógio) não é uma duração e devia entrar');
ok(provaUk('teste_uk_p2', 1, false, 'Бурштиновий відблиск у келиху.') === false, 'uma descrição da prova com «бурштин» devia ser recusada');
ok(provaUk('teste_uk_p3', 2, false, 'Молоде й легке вино.') === false, 'uma descrição da prova com «молод» devia ser recusada');
ok(provaUk('teste_uk_p4', 2, false, 'Золотий відблиск у келиху.') === false, 'uma descrição da prova com «золот» devia ser recusada');
ok(provaUk('teste_uk_p5', 3, false, 'Мідний тон із теплими відблисками.') === false, 'uma descrição da prova com «мідн» devia ser recusada');
ok(provaUk('teste_uk_p6', 3, false, 'Три роки в бочці.') === false, 'uma descrição da prova com «роки» devia ser recusada');
ok(provaUk('teste_uk_p7', 3, false, 'Після 3 спроб.') === false, 'uma descrição da prova com números devia ser recusada');
ok(provaUk('teste_uk_p8', 3, false, 'Відпочивало кілька днів.') === false, 'uma descrição da prova com «днів» devia ser recusada');
ok(provaUk('teste_uk_p9', 3, false, 'Відпочивало кілька годин.') === false, 'uma descrição da prova com «годин» devia ser recusada');
ok(provaUk('teste_uk_p10', 3, false, 'Відпочивало кілька місяців.') === false, 'uma descrição da prova com «місяців» devia ser recusada');
ok(provaUk('teste_uk_p11', 3, false, 'Відпочивало цілий тиждень.') === false, 'uma descrição da prova com «тиждень» devia ser recusada');
ok(provaUk('teste_uk_p12', 3, false, 'Fygmo його нюхає.') === false, 'uma descrição da prova com «Fygmo» devia ser recusada');
ev('delete PROVA_ENSINO[4]');   // só uma linha que ensina por cor: tira-se a do jogo para provar a nova
ok(provaUk('teste_uk_p13', 4, true, 'Мідне: вино, що відпочивало найдовше.') === true, 'a linha que ensina a cor em uk, com o nome da sua cor, devia entrar');

// Parte 1: Proteger, capítulos, visitas e encomendas têm ucraniano (mesmas chaves que it, mesmos {marcadores}, grafias certas).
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
  // Proteger: o dicionário ucraniano tem exatamente as chaves do italiano.
  const achatar = function (o, p, r) { Object.keys(o).forEach(function (k) { const n = p + '.' + k; if (typeof o[k] === 'function') { r.push([n, o[k]('Fygmo II')]); if (/\?/.test(String(o[k]))) r.push([n + '()', o[k]('')]); } else if (o[k] !== null && typeof o[k] === 'object') achatar(o[k], n, r); else r.push([n, o[k]]); }); return r; };
  ok(PROT.uk !== undefined, 'PROTEGER_STRINGS.uk devia existir');
  const folhasIt = achatar(PROT.it, '', []);
  const folhas = achatar(PROT.uk || {}, '', []);
  ok(folhas.map(function (x) { return x[0]; }).join(',') === folhasIt.map(function (x) { return x[0]; }).join(','), 'PROTEGER_STRINGS.uk devia ter exatamente as chaves (e listas do mesmo tamanho) de PROTEGER_STRINGS.it');
  folhas.forEach(function (x, i) {
    if (typeof x[1] === 'number') { ok(folhasIt[i] && x[1] === folhasIt[i][1], 'Proteger ' + x[0] + ' (opção certa) em uk devia ser igual à de it'); return; }
    grafia('Proteger ' + x[0], x[1]);
    if (folhasIt[i]) ok(marc(x[1]) === marc(folhasIt[i][1]), 'Proteger ' + x[0] + ' em uk devia ter os mesmos {marcadores} que it');
  });
  ok(folhas.some(function (x) { return /Fygmo II/.test(x[1]); }), 'Proteger em uk devia dizer «Fygmo II»');
  // Capítulos
  const capIt = ev('Object.keys(CAPITULOS_STRINGS.it).sort().join(",")');
  ok(ev('CAPITULOS_STRINGS.uk !== undefined') && ev('Object.keys(CAPITULOS_STRINGS.uk).sort().join(",")') === capIt, 'CAPITULOS_STRINGS.uk devia ter as chaves de CAPITULOS_STRINGS.it');
  const capTextos = JSON.parse(ev('JSON.stringify(CAPITULOS_STRINGS.uk || {})'));
  Object.keys(capTextos).forEach(function (k) { Object.keys(capTextos[k]).forEach(function (c) { grafia('capítulo ' + k + '.' + c, capTextos[k][c]); }); });
  ok(capTextos.ui && marc(capTextos.ui.proximo) === '{n}', 'capítulos uk.ui.proximo devia ter {n}');
  ok(capTextos.cap5 && /Бурштинов/.test(capTextos.cap5.objetivo) && !palavraUk('день|дні|днів|годин[аиуі]?|рік|роки|років|місяц[ьіяв]+').test(capTextos.cap5.objetivo), 'o objetivo do capítulo 5 em uk diz «Бурштинова» e não fala em dias');
  // Visitas e encomendas
  const NOCODIGO = 'VISITAS.filter(function (v) { return !DADOS_ACRESCENTADOS.visitas.some(function (d) { return d.id === v.id; }); })';
  ok(ev(NOCODIGO + '.length > 0 && ' + NOCODIGO + '.every(function (v) { return typeof v.texto.uk === "string" && v.texto.uk.trim() !== ""; })'), 'todas as visitas de js/visitas.js precisam de texto.uk');
  ok(ev('VISITAS_PERSONAGENS.every(function (p) { return p.nome.uk && p.papel.uk; })'), 'as personagens precisam de nome.uk e papel.uk');
  ok(ev('VISITAS_TEXTO_POR_ESCREVER.uk === VISITAS_POR_ESCREVER'), 'VISITAS_TEXTO_POR_ESCREVER devia ter uk');
  ok(ev('["valentim","marisa","henrique"].every(function (p) { return VISITAS_BAGACEIRA_FALAS[p].uk; })'), 'as falas da bagaceira precisam de uk');
  ok(['valentim', 'marisa', 'henrique', 'geral'].every(function (p) { return FALAS_PEDIDO[p].uk && FALAS_OBRIGADO[p].uk; }), 'as falas das encomendas precisam de uk');
  const todos = JSON.parse(ev('JSON.stringify([].concat(' + NOCODIGO + '.map(function (v) { return v.texto.uk; }), VISITAS_PERSONAGENS.map(function (p) { return p.nome.uk + " " + p.papel.uk; }), Object.keys(VISITAS_BAGACEIRA_FALAS).map(function (k) { return VISITAS_BAGACEIRA_FALAS[k].uk; })))'));
  [FALAS_PEDIDO, FALAS_OBRIGADO].forEach(function (d) { Object.keys(d).forEach(function (k) { todos.push(d[k].uk); }); });
  todos.forEach(function (x, i) { grafia('visitas/encomendas #' + i, x); });
  ok(ev('VISITAS_PERSONAGENS.every(function (p) { return /^Пан Валентін$|^Маріза$|^Доктор Енріке$/.test(p.nome.uk); })'), 'os nomes das personagens em uk: Пан Валентін, Маріза, Доктор Енріке');
  ok(todos.some(function (x) { return /пан Валентін/.test(x); }), 'nas frases em uk o senhor é «пан Валентін»');
  // O nome do Dr. Henrique na prova (sem artigo; o ucraniano não tem artigos).
  const srcProva = fs.readFileSync(path.join(JS_DIR, 'prova-jogo.js'), 'utf8');
  const fnProva = /function provaNomeHenrique\(\) \{[\s\S]*?\n\}/.exec(srcProva);
  ok(fnProva !== null, 'js/prova-jogo.js devia ter provaNomeHenrique()');
  if (fnProva) ok(vm.runInNewContext(fnProva[0] + '; provaNomeHenrique()', { t: function (k) { return uk[k]; } }) === 'доктор Енріке', 'na prova o nome do Dr. Henrique em uk é «доктор Енріке»');

  // Onde há fr e falta uk. As partes 1 a 3 cobrem i18n, Proteger, capítulos, visitas, encomendas, festas, Estrada, Caderno
  // e dados/ (níveis, objetivos, palavras, histórias, provas): aí não pode faltar nada. Só a lista da Enciclopédia no código
  // (ENCYCLOPEDIA_ENTRIES.uk) e as rimas chegam na parte 4.
  const chavesFr = ev('Object.keys(TRANSLATIONS.fr)'), chavesUk = new Set(ev('Object.keys(TRANSLATIONS.uk)'));
  const semUk = chavesFr.filter(function (k) { return !chavesUk.has(k); });
  ok(semUk.length === 0, 'chaves de i18n com fr e sem uk: ' + semUk.slice(0, 8).join(', ') + (semUk.length > 8 ? ' … (' + semUk.length + ')' : ''));
  const nomesConst = [];
  fs.readdirSync(JS_DIR).forEach(function (f) { if (/\.js$/.test(f)) (fs.readFileSync(path.join(JS_DIR, f), 'utf8').match(/^(?:const|let|var) [A-Z][A-Z0-9_]+(?= =)/gm) || []).forEach(function (m) { nomesConst.push(m.split(' ')[1]); }); });
  const completo = JSON.parse(ev('(function (nomes) { const faltas = [], vistos = new Set(); let nos = 0; function achatar(o, p, r) { if (o && typeof o === "object") Object.keys(o).forEach(function (k) { achatar(o[k], p + "." + k, r); }); else r.push(p); return r; } function andar(o, p, d) { if (!o || typeof o !== "object" || vistos.has(o) || d > 12) return; vistos.add(o); if (Object.prototype.hasOwnProperty.call(o, "fr") && (typeof o.fr === "string" || typeof o.fr === "object")) { nos++; if (o.uk === undefined) faltas.push(p + " (sem uk)"); else { const a = achatar(o.fr, "", []), b = new Set(achatar(o.uk, "", [])); a.forEach(function (k) { if (!b.has(k)) faltas.push(p + k + " (uk não tem a chave)"); }); } } Object.keys(o).forEach(function (k) { if (k !== "uk") andar(o[k], p + "." + k, d + 1); }); } nomes.forEach(function (n) { let v; try { v = eval(n); } catch (e) { return; } andar(v, n, 0); }); return JSON.stringify({ nos: nos, faltas: faltas }); })(' + JSON.stringify(nomesConst) + ')'));
  ok(completo.nos >= 200, 'a verificação de textos em falta devia percorrer pelo menos 200 textos com fr (percorreu ' + completo.nos + ')');
  const PARTE1 = /^(TRANSLATIONS|PROTEGER_STRINGS|CAPITULOS_STRINGS|VISITAS_PERSONAGENS|VISITAS_TEXTO_POR_ESCREVER|VISITAS_BAGACEIRA_FALAS|ENCOMENDAS_FALAS_PEDIDO|ENCOMENDAS_FALAS_OBRIGADO|FESTAS_STRINGS|FESTAS_CONFIG|CADERNO_PAGINAS|ESTRADA_[A-Z_]+)\./;
  const visitasDoCodigo = new Set(JSON.parse(ev('JSON.stringify(' + NOCODIGO + '.map(function (v) { return v.id; }))')));
  const faltasParte1 = completo.faltas.filter(function (f) {
    if (PARTE1.test(f)) return true;
    const m = /^VISITAS\.(\d+)\./.exec(f);
    return m !== null && visitasDoCodigo.has(ev('VISITAS[' + m[1] + '].id'));
  });
  ok(faltasParte1.length === 0, 'textos da parte 1 com fr e sem uk: ' + faltasParte1.slice(0, 8).join('; '));
  // Parte 4: já não pode faltar nada em lado nenhum (i18n, festas, dados, Estrada, Caderno, Enciclopédia, rimas…).
  ok(completo.faltas.length === 0, 'textos com fr e sem uk: ' + completo.faltas.slice(0, 8).join('; ') + (completo.faltas.length > 8 ? ' … (' + completo.faltas.length + ')' : ''));
  if (process.env.UK_COMPLETO_RELATORIO) console.log('RELATÓRIO fr sem uk: ' + completo.faltas.length + ' em ' + completo.nos + ' textos com fr percorridos; chaves de i18n: fr ' + chavesFr.length + ', uk ' + chavesUk.size + ', fr sem uk ' + semUk.length);
  if (process.env.UK_COMPLETO_VERBOSO) {
    console.log('Textos com fr verificados: ' + completo.nos + '; chaves de i18n fr: ' + chavesFr.length + ', uk: ' + chavesUk.size + '; sem uk: ' + completo.faltas.length);
    const grupos = {};
    completo.faltas.forEach(function (f) { const g = f.split('.')[0]; grupos[g] = (grupos[g] || 0) + 1; });
    console.log(JSON.stringify(grupos));
  }
  ok(['pt', 'en', 'es', 'fr', 'de', 'ptbr', 'it'].indexOf(ev('currentLang')) !== -1, 'a língua atual é uma das disponíveis');
})();

// Parte 2: festas, Estrada, Caderno e frases neutras.
(function () {
  const MANTER_PT = ['Consoada', 'Bolo-Rei', 'Folar', 'Manjerico', 'Sardinhada', 'Arraial', 'Janeiras', 'Jeropiga', 'rabanadas', 'filhós', 'água-pé'];
  const VOCATIVO = palavraUk('сусіде|сусідко|друже|подруго|любий|люба');
  const neutra = function (rotulo, x) {
    ok(!VOCATIVO.test(String(x)), rotulo + ' em uk chama o jogador com uma palavra de género (сусіде, друже…): ' + x);
  };
  // Festas: o bloco uk de cada festa tem exatamente a forma do fr (mesmas chaves, mesmas listas, mesma opção certa).
  const FESTAS = constDe('festas.js', 'FESTAS_STRINGS');
  let nFestas = 0;
  const comparar = function (rotulo, fr, uk, pt) {
    if (typeof fr === 'function') return;
    if (fr !== null && typeof fr === 'object') {
      ok(uk !== null && typeof uk === 'object' && Array.isArray(fr) === Array.isArray(uk), rotulo + ' em uk devia ter a mesma forma que fr');
      if (uk === null || typeof uk !== 'object') return;
      ok(Object.keys(uk).sort().join(',') === Object.keys(fr).sort().join(','), rotulo + ' em uk devia ter as mesmas chaves (e o mesmo número de itens) que fr');
      Object.keys(fr).forEach(function (k) { if (uk[k] !== undefined) comparar(rotulo + '.' + k, fr[k], uk[k], pt && pt[k]); });
      return;
    }
    if (typeof fr === 'number') { ok(uk === fr, rotulo + ' (opção certa) em uk devia ser igual à de fr'); return; }
    nFestas++;
    // Um texto que em fr começa por espaço (continua outra frase) começa também por espaço em uk.
    ok(typeof uk === 'string' && (fr.charAt(0) === ' ') === (uk.charAt(0) === ' '), rotulo + ' em uk devia começar por espaço só quando fr começa');
    grafia(rotulo, typeof uk === 'string' && fr.charAt(0) === ' ' ? uk.slice(1) : uk);
    neutra(rotulo, uk);
    ok(marc(uk) === marc(fr), rotulo + ' em uk devia ter os mesmos {marcadores} que fr');
    if (typeof pt === 'string') MANTER_PT.forEach(function (w) {
      if (pt.toLowerCase().indexOf(w.toLowerCase()) !== -1) ok(String(uk).toLowerCase().indexOf(w.toLowerCase()) !== -1, rotulo + ' em uk devia manter «' + w + '» em português: ' + uk);
    });
  };
  Object.keys(FESTAS).forEach(function (festa) {
    ok(FESTAS[festa].uk !== undefined, 'a festa ' + festa + ' devia ter o bloco uk');
    if (FESTAS[festa].uk !== undefined) comparar('festa ' + festa, FESTAS[festa].fr, FESTAS[festa].uk, FESTAS[festa].pt);
  });
  ok(Object.keys(FESTAS).length >= 8, 'devia haver pelo menos 8 festas');
  ok(nFestas >= 300, 'as festas em uk deviam ter pelo menos 300 textos (têm ' + nFestas + ')');
  ok(/Fygmo II/.test(JSON.stringify(Object.keys(FESTAS).map(function (f) { return FESTAS[f].uk; }))), 'as festas em uk deviam dizer «Fygmo II»');
  // Caderno
  const CADERNO = constDe('caderno.js', 'CADERNO_PAGINAS');
  ok(CADERNO.length >= 15, 'o Caderno devia ter pelo menos 15 páginas');
  CADERNO.forEach(function (p) {
    ok(p.uk !== undefined, 'a página ' + p.id + ' do Caderno devia ter uk');
    if (!p.uk) return;
    ok(Object.keys(p.uk).sort().join() === 'corpo,titulo', 'Caderno ' + p.id + ' em uk só tem titulo e corpo');
    grafia('Caderno ' + p.id + ' título', p.uk.titulo);
    grafia('Caderno ' + p.id + ' corpo', p.uk.corpo);
    neutra('Caderno ' + p.id, p.uk.corpo);
    ok(p.uk.corpo.indexOf('Fygmo2') === -1, 'Caderno ' + p.id + ' em uk: «Fygmo II», nunca «Fygmo2»');
  });
  ok(CADERNO.some(function (p) { return p.uk && /Fygmo II/.test(p.uk.corpo); }), 'o Caderno em uk devia dizer «Fygmo II»');
  // Estrada: todos os textos com fr têm uk.
  const ESTRADA_NOMES = ['ESTRADA_VIZINHOS', 'ESTRADA_BENS', 'ESTRADA_TROCA', 'ESTRADA_PEDIDOS', 'ESTRADA_PEDIDO_FALAS', 'ESTRADA_OFERTA', 'ESTRADA_OFERTA_FALAS', 'ESTRADA_MESA_SADO', 'ESTRADA_MESA_AZEITAO', 'ESTRADA_MESA_SESIMBRA', 'ESTRADA_MESA_PALMELA', 'ESTRADA_MESA_ALCACER', 'ESTRADA_MESA_MONTADO', 'ESTRADA_MOINHO_MARE'];
  const ctxEstrada = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(JS_DIR, 'estrada-dados.js'), 'utf8'), ctxEstrada);
  const estradaConst = function (n) { return vm.runInContext(n, ctxEstrada); };
  let nFr = 0, nUk = 0;
  const andar = function (rotulo, no) {
    if (no === null || typeof no !== 'object') return;
    if (typeof no.fr === 'string') {
      nFr++;
      ok(typeof no.uk === 'string', rotulo + ' devia ter uk (tem fr)');
      if (typeof no.uk === 'string') { nUk++; grafia('Estrada ' + rotulo, no.uk); neutra('Estrada ' + rotulo, no.uk); }
    }
    Object.keys(no).forEach(function (k) { andar(rotulo + '.' + k, no[k]); });
  };
  ESTRADA_NOMES.forEach(function (n) { andar(n, estradaConst(n)); });
  // Constantes da Estrada que não estejam na lista acima também não podem ter fr sem uk.
  const outras = (fs.readFileSync(path.join(JS_DIR, 'estrada-dados.js'), 'utf8').match(/^const [A-Z][A-Z0-9_]+(?= =)/gm) || []).map(function (m) { return m.slice(6); }).filter(function (n) { return ESTRADA_NOMES.indexOf(n) === -1; });
  outras.forEach(function (n) { andar(n, estradaConst(n)); });
  ok(nFr >= 117 && nFr === nUk, 'a Estrada devia ter uk em todos os textos que têm fr (' + nUk + ' de ' + nFr + ')');
  const viz = estradaConst('ESTRADA_VIZINHOS');
  ok(viz.every(function (v) { return /^(Пані|Пан) [А-ЯІЇЄҐ][а-яіїєґ’]+$|^Томаш$/.test(v.nome.uk); }), 'os nomes dos vizinhos em uk: «Пані …», «Пан …» ou só o nome (Томаш): ' + viz.map(function (v) { return v.nome.uk; }).join(', '));
  ok(viz.every(function (v) { return /^Pan|^Pani|Dona|Sr\./.test(v.nome.uk) === false; }), 'os nomes dos vizinhos em uk não usam Dona/Sr. nem Pan/Pani em latino');
  ok(viz.every(function (v) { return /^[а-яіїєґ]/.test(v.papel.uk); }), 'os papéis dos vizinhos em uk começam com minúscula (como em pt)');
  // A Marisa fala no feminino; nunca «ти врятувала/врятував»: a ação de quem joga diz-se no presente.
  ok(/^Сир! Ти рятуєш/.test(estradaConst('ESTRADA_OFERTA_FALAS').marisa.queijo_azeitao.texto.uk), 'a Marisa agradece o queijo no presente («Ти рятуєш мені обід»), sem passado com «ти»');
})();

// Parte 3: dados/ (níveis, objetivos, capítulos, visitas, palavras, Enciclopédia, histórias e provas) em ucraniano.
(function () {
  const lerDados = function (tipo) {
    const lista = [];
    vm.runInNewContext(fs.readFileSync(path.join(RAIZ, 'dados', tipo + '.js'), 'utf8'), { dadosAcrescentar: function (t, e) { if (t === tipo) lista.push(e); } });
    return lista;
  };
  const TIPOS = ['niveis', 'objetivos', 'capitulos', 'visitas', 'palavras', 'enciclopedia', 'historias', 'provas'];
  const DADOS = {};
  TIPOS.forEach(function (t) { DADOS[t] = lerDados(t); });
  ok(DADOS.niveis.length >= 13 && DADOS.capitulos.length >= 13 && DADOS.palavras.length >= 54 && DADOS.visitas.length >= 5 && DADOS.objetivos.length >= 2 && DADOS.enciclopedia.length >= 60 && DADOS.historias.length >= 13 && DADOS.provas.length >= 24, 'os ficheiros de dados/ deviam estar lidos');
  ok(ev('DADOS_LINGUAS_OPCIONAIS.indexOf("uk") !== -1'), 'uk devia ser língua opcional dos dados');
  // Todos os textos {pt, …} de dados/: onde há fr há uk, e cada uk passa a grafia e as regras do glossário.
  const MANTER_PT = ['marnoto', 'redura', 'desb[óo]ia', 'entrecasco', 'maquia', 'alvará régio', 'pousada', 'Assobiador', 'Consoada', 'Bolo-Rei', 'Folar', 'Manjerico', 'Sardinhada', 'Arraial', 'Janeiras', 'Jeropiga', 'rabanadas', 'filhós', 'água-pé'];
  const VOCATIVO = palavraUk('сусіде|сусідко|друже|подруго|любий|люба');
  const numeros = function (x) { return Array.from(new Set((String(x).match(/\d[\d  ]*\d|\d/g) || []).map(function (n) { return n.replace(/[  ]/g, ''); }))).sort().join(','); };
  const semAcento = function (x) { return String(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/’/g, '\''); };
  const textos = [];
  const andar = function (rotulo, no) {
    if (no === null || typeof no !== 'object') return;
    if (typeof no.pt === 'string') textos.push([rotulo, no]);
    Object.keys(no).forEach(function (k) { andar(rotulo + '.' + k, no[k]); });
  };
  TIPOS.forEach(function (t) { DADOS[t].forEach(function (e) { andar(t + ' ' + e.id, e); }); });
  let nFr = 0, nUk = 0;
  textos.forEach(function (x) {
    const r = x[0], o = x[1];
    if (o.fr !== undefined) { nFr++; ok(typeof o.uk === 'string', r + ' devia ter uk (tem fr)'); }
    if (typeof o.uk !== 'string') return;
    nUk++;
    grafia(r, o.uk);
    ok(!VOCATIVO.test(o.uk), r + ' em uk chama o jogador com uma palavra de género (сусіде, друже…): ' + o.uk);
    ok(numeros(o.uk) === numeros(o.pt), r + ' em uk: os números têm de ser os de pt (' + numeros(o.uk) + ' ≠ ' + numeros(o.pt) + ')');
    MANTER_PT.forEach(function (w) { const re = new RegExp(w, 'i'); if (re.test(o.pt)) ok(re.test(o.uk), r + ' em uk: «' + w + '» fica em português, como em pt'); });
    // E ao contrário: uma palavra em latino no uk (termo português, topónimo) só onde o pt também a tem; fora disso só os
    // nomes fixos (YoshiCat, Fygmo, Chizo, Quinta, Moscatel). O ecrã já mostra a palavra à frente da explicação: não se repete.
    (o.uk.match(/[A-Za-zÀ-ÿ]+(?:’[A-Za-zÀ-ÿ]+)*/g) || []).forEach(function (w) {
      if (NOMES_LATIM.indexOf(w) !== -1 || w === 'II') return;
      ok(semAcento(o.pt).indexOf(semAcento(w)) !== -1, r + ' em uk: «' + w + '» está em latino mas o pt não o tem (só ficam termos portugueses onde o pt os usa)');
    });
    ok(!/Українською/.test(o.uk), r + ' em uk: sem «Українською: …» (a explicação não traduz a palavra à parte)');
    ['YoshiCat', 'Fygmo II'].forEach(function (w) { if (o.pt.indexOf(w) !== -1) ok(o.uk.indexOf(w) !== -1, r + ' em uk devia dizer «' + w + '»'); });
  });
  ok(nFr >= 300 && nFr === nUk, 'dados/ devia ter uk em todos os textos que têm fr (' + nUk + ' de ' + nFr + ')');
  TIPOS.forEach(function (n) {
    const src = fs.readFileSync(path.join(RAIZ, 'dados', n + '.js'), 'utf8');
    const a = (src.match(/\bfr: /g) || []).length, b = (src.match(/\buk: /g) || []).length;
    ok(a > 0 && a === b, 'dados/' + n + '.js devia ter uk onde tem fr (' + b + ' de ' + a + ')');
  });
  // Regras próprias de cada tipo.
  ok(DADOS.niveis.every(function (n) { return !n.nome || /^(Moscatel|Verdelho) /.test(n.nome.uk); }), 'os nomes dos níveis em uk começam por «Moscatel» (ou «Verdelho», a casta do Pico)');
  DADOS.objetivos.forEach(function (o) {
    const nums = (o.texto.uk || '').match(/\d+/g) || [];
    ok(nums.length === 1 && Number(nums[0]) === o.alvo, 'objetivo ' + o.id + ' em uk devia trazer só o número do alvo (' + o.alvo + ') em algarismos');
  });
  const tudo = JSON.stringify(textos.map(function (x) { return x[1].uk; }));
  ok(/Припливн/.test(tudo) && !/Приливн/.test(tudo), 'o moinho de maré é «Припливний млин»');
  ok(/олійн/.test(tudo), 'o lagar de azeite em uk é «олійня» (o «Лагар» é o do vinho)');
  ok(/каракатиц/.test(tudo), 'o choco em uk é «каракатиця»');
  ok(/риба-шабля/.test(tudo), 'o peixe-espada preto em uk é «риба-шабля»');
  // Provas às cegas: sem números, tempo nem Fygmo; descrições sem nome de cor; a linha que ensina diz só a sua cor.
  const PROIBIDO_UK = new RegExp('\\d|fygmo|' + palavraUk('день|дні|днів|дня|годин[аиуі]?|рік|роки|років|року|місяць|місяці|місяців|місяця|тиждень|тижні|тижнів|тижня|хвилин[аиу]?').source, 'i');
  const COR_UK = { 1: /молод/i, 2: /золот/i, 3: /бурштин/i, 4: /мідн|(?:^|[^а-яіїєґ])мід(?:ь|і|дю)(?![а-яіїєґ])/i };
  const PRV = DADOS.provas, ensino = {};
  PRV.forEach(function (p) {
    const x = p.texto.uk;
    if (typeof x !== 'string') return;
    ok(x.trim().length >= 20, 'prova ' + p.id + ' em uk: texto curto de mais');
    ok(!PROIBIDO_UK.test(x), 'prova ' + p.id + ' em uk: tem números, palavras de tempo ou «Fygmo»: ' + x);
    const nomes = [1, 2, 3, 4].filter(function (c) { return COR_UK[c].test(x); });
    if (p.ensino === true) { ensino[p.cor] = x; ok(nomes.length === 1 && nomes[0] === p.cor, 'prova ' + p.id + ' em uk: a linha que ensina diz só o nome da sua cor: ' + x); }
    else ok(nomes.length === 0, 'prova ' + p.id + ' em uk: a descrição diz o nome de uma cor: ' + x);
  });
  ok(Object.keys(ensino).length === 4, 'em uk há uma linha que ensina por cor');
  ok(new Set(PRV.map(function (p) { return p.texto.uk; })).size === PRV.length, 'as provas em uk são todas diferentes');
  [[3, /зацукрован\S* апельсин/i], [4, /інжир/i], [4, /горіх/i], [3, /сухофрукт/i]].forEach(function (c) {
    const fora = PRV.filter(function (p) { return p.cor !== c[0] && c[1].test(p.texto.uk); }).map(function (p) { return p.id; });
    ok(fora.length === 0, 'em uk ' + c[1] + ' só na cor ' + c[0] + ' (está em ' + fora.join(', ') + ')');
    ok(PRV.some(function (p) { return p.cor === c[0] && c[1].test(p.texto.uk); }), 'em uk ' + c[1] + ' aparece na cor ' + c[0]);
  });
  // O validador do jogo recusa as mesmas coisas em uk.
  const provaTeste = function (id, cor, uk) { return ev('dadosAcrescentar("provas", ' + JSON.stringify({ id: id, cor: cor, texto: { pt: 'Nariz fresco.', en: 'Fresh nose.', es: 'Nariz fresca.', uk: uk } }) + ')'); };
  ok(provaTeste('teste_uk_d1', 2, 'Аромат весняних квітів і меду.') === true, 'uma descrição da prova em uk sem cor nem tempo devia entrar');
  ok(provaTeste('teste_uk_d2', 2, 'Кілька тижнів у бочці.') === false, 'uma descrição da prova em uk com «тижнів» devia ser recusada');
  ok(provaTeste('teste_uk_d3', 4, 'Відблиски міді, пахне інжиром.') === false, 'uma descrição da prova em uk com «міді» devia ser recusada');
})();

// Parte 4: a Enciclopédia no código (ENCYCLOPEDIA_ENTRIES.uk), a prova com uk (js/prova.js) e as rimas do dia em uk.
(function () {
  const pt = JSON.parse(ev('JSON.stringify(ENCYCLOPEDIA_ENTRIES.pt.filter(function (e) { return !DADOS_ACRESCENTADOS.enciclopedia.some(function (d) { return d.id === e.id; }); }))'));
  const ukJs = ev('JSON.stringify(ENCYCLOPEDIA_ENTRIES.uk || null)');
  const ukTodas = JSON.parse(ukJs);
  ok(Array.isArray(ukTodas), 'devia existir a lista ENCYCLOPEDIA_ENTRIES.uk (js/explorar.js)');
  if (!Array.isArray(ukTodas)) return;
  const uk = ukTodas.filter(function (e) { return pt.some(function (p) { return p.id === e.id; }); });
  ok(uk.map(function (e) { return e.id; }).join() === pt.map(function (e) { return e.id; }).join(), 'ENCYCLOPEDIA_ENTRIES.uk devia ter os mesmos ids, pela mesma ordem, que pt');
  const semAcento = function (x) { return String(x).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/’/g, '\''); };
  const numeros = function (x) { return Array.from(new Set((String(x).match(/\d[\d  ]*\d|\d/g) || []).map(function (n) { return n.replace(/[  ]/g, ''); }))).sort().join(','); };
  const latim = function (r, x, ptx) {
    (x.match(/[A-Za-zÀ-ÿ]+(?:’[A-Za-zÀ-ÿ]+)*/g) || []).forEach(function (w) {
      if (NOMES_LATIM.indexOf(w) !== -1 || w === 'II') return;
      ok(semAcento(ptx).indexOf(semAcento(w)) !== -1, r + ' em uk: «' + w + '» está em latino mas o pt não o tem');
    });
  };
  const MANTER_PT = ['Consoada', 'Bolo-Rei', 'Folar', 'Manjerico', 'Janeiras', 'Jeropiga', 'rabanadas', 'filhós', 'arraia', 'marnoto', 'redura', 'desb[óo]ia', 'entrecasco', 'maquia'];
  uk.forEach(function (e, i) {
    const p = pt[i], r = 'Enciclopédia ' + e.id;
    if (!p || p.id !== e.id) return;
    const atrib = function (o) { return Object.keys(o).filter(function (k) { return k !== 'titulo' && k !== 'texto'; }).sort().map(function (k) { return k + '=' + JSON.stringify(o[k]); }).join(';'); };
    ok(atrib(e) === atrib(p), r + ' em uk devia ter os mesmos atributos que pt (' + atrib(e) + ' ≠ ' + atrib(p) + ')');
    grafia(r + ' título', e.titulo); grafia(r + ' texto', e.texto);
    ok(numeros(e.texto) === numeros(p.texto), r + ' em uk: os números têm de ser os de pt (' + numeros(e.texto) + ' ≠ ' + numeros(p.texto) + ')');
    latim(r + ' título', e.titulo, p.titulo + ' ' + p.texto); latim(r, e.texto, p.texto + ' ' + p.titulo);
    MANTER_PT.forEach(function (w) { const re = new RegExp(w, 'i'); if (re.test(p.texto)) ok(re.test(e.texto), r + ' em uk: «' + w + '» fica em português, como em pt'); });
    ['YoshiCat', 'Fygmo II', 'Chizo'].forEach(function (w) { if (p.texto.indexOf(w) !== -1) ok(e.texto.indexOf(w) !== -1, r + ' em uk devia dizer «' + w + '»'); });
  });
  ok(uk.length >= 34, 'a Enciclopédia em uk no código devia ter as 34 entradas de pt (tem ' + uk.length + ')');
  const tudo = JSON.stringify(uk);
  ok(/виноградн\S* горілк/.test(tudo) && !/граппа|бренді/i.test(tudo), 'a bagaceira em uk é «виноградна горілка»');
  ok(/укріп/.test(tudo) && !/закріп|фортиф/.test(tudo), 'fortificar em uk é «укріпити»');
  ok(/Аламбік/.test(tudo), 'o alambique em uk é «Аламбік»');
  // Como no italiano, a Enciclopédia em uk junta-se com a de pt (o que faltar aparece em português).
  ok(/lingua === 'uk'(?: \|\| lingua === '[a-z]+')*\) \? juntarListaComReserva/.test(fs.readFileSync(path.join(JS_DIR, 'explorar.js'), 'utf8')), 'js/explorar.js devia juntar ENCYCLOPEDIA_ENTRIES.uk com pt (juntarListaComReserva), como o it');
  ok(ev('JSON.stringify(ENCYCLOPEDIA_ENTRIES.uk.map(function (e) { return e.id; }).sort()) === JSON.stringify(ENCYCLOPEDIA_ENTRIES.pt.map(function (e) { return e.id; }).sort())'), 'com os dados carregados, ENCYCLOPEDIA_ENTRIES.uk tem as mesmas entradas que pt (código + dados/enciclopedia.js)');
  // A prova copia o uk das descrições.
  ok(ev('provaTextoDaDescricao({ pt: "a", en: "b", es: "c", uk: "у" }).uk') === 'у', 'js/prova.js (provaTextoDaDescricao) devia copiar o uk');
  ok(ev('PROVA_DESCRICOES.every(function (d) { return typeof d.texto.uk === "string"; })'), 'as descrições da prova carregadas deviam ter uk');
  // Rimas do dia em uk: 12, uma por rima, com a forma certa e grafia certa.
  const rimas = JSON.parse(ev('JSON.stringify(RIMAS)'));
  ok(rimas.length >= 12, 'deviam existir pelo menos 12 rimas');
  rimas.forEach(function (r) {
    const u = r.uk, rot = 'rima ' + r.id;
    ok(u && typeof u === 'object', rot + ' devia ter uk');
    if (!u) return;
    grafia(rot + ' linha1', u.linha1); grafia(rot + ' linha2', u.linha2.replace('___', 'X'));
    [u.certa].concat(u.erradas).forEach(function (w) { ok(/^[а-яіїєґ’]+$/i.test(w), rot + ' em uk: «' + w + '» devia ser uma palavra em cirílico'); });
    ok(u.linha1.indexOf('___') === -1 && u.linha2.split('___').length === 2 && /___$/.test(u.linha2), rot + ' em uk: o «___» só na linha2, no fim');
    ok(new Set([u.certa, u.erradas[0], u.erradas[1]].map(function (w) { return w.toLowerCase(); })).size === 3, rot + ' em uk: as 3 palavras são diferentes');
    // A certa rima com o fim da linha1 (pelo menos as duas últimas letras iguais); as erradas não.
    const fim = function (w) { return w.toLowerCase().replace(/[^а-яіїєґ]/g, '').slice(-2); };
    const ultima = u.linha1.replace(/[^а-яіїєґА-ЯІЇЄҐ’ ]/g, ' ').trim().split(/\s+/).pop();
    ok(fim(u.certa) === fim(ultima), rot + ' em uk: a certa («' + u.certa + '») devia rimar com «' + ultima + '»');
    u.erradas.forEach(function (w) { ok(fim(w) !== fim(ultima), rot + ' em uk: a errada «' + w + '» não devia rimar com «' + ultima + '»'); });
  });
})();

if (falhas > 0) { console.log('\n' + falhas + ' falha(s).'); process.exit(1); }
console.log('OK: o ucraniano é opcional e está ' + (ativa ? 'ligado' : 'escondido') + ' (LINGUA_UK_ATIVA = ' + ativa + ').');
