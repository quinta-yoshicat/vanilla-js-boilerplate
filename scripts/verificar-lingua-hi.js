#!/usr/bin/env node
// O hindi (hi) é uma língua OPCIONAL e está DESLIGADA (constante única LINGUA_HI_ATIVA = false, em js/i18n.js). Partes 1 e 2 de 4.
// a) desligada: o botão «🇮🇳 हिन्दी» (btn-lingua-hi, data-i18n="lingua.hi") nasce escondido e o ecrã esconde-o; o jogo recusa 'hi'
//    (linguaDisponivel, setLanguage, selecionarLingua) e um save com 'hi' lê-se como português sem ser reposto; as outras línguas
//    continuam a escolher-se e o ecrã Escolher Língua tem 12 botões, 11 visíveis. Numa cópia de js/ com a constante a true o hindi
//    escolhe-se: <html lang="hi" dir="ltr">, localeAtual() hi-IN-u-nu-latn, datas com os dias e os meses em hindi, algarismos
//    ocidentais e calendário gregoriano; t() devolve o texto tal como está (os nomes latinos não se isolam: o hindi é LTR).
// b) fonte: sem fonte Devanagari inventada (nenhum @font-face aponta para um ficheiro que não existe); :lang(hi) com a Nunito
//    primeiro (letras latinas) e as fontes Devanagari do sistema ('Noto Sans Devanagari', 'Nirmala UI', 'Mangal', sans-serif),
//    letter-spacing 0 e entrelinha 1.6; as caixas de uma linha com overflow: hidden que mostram texto (o sinal do cartão da Quinta
//    e o título do desbloqueio) ganham altura em hindi. Enquanto faltar uma fonte Devanagari própria em assets/fontes/, AVISA.
// c) mestre/GLOSSARIO-HI.md existe, com as regras, os nomes, a transcrição, os termos e as regras das provas às cegas.
// d) TRANSLATIONS.hi: as chaves de pt pela mesma ordem, os mesmos {marcadores}, tags, símbolos e algarismos que pt; reserva em pt;
//    grafia: Devanagari + latim só nos nomes (YoshiCat, Fygmo II, Chizo…), nunca «Fygmo 2», nunca «grappa», nunca algarismos
//    devanagari, nenhuma palavra com letras latinas e Devanagari misturadas, danda «।» no fim das frases (nunca «.» depois de uma
//    letra Devanagari), aspas só «», ortografia fixa (nukta, anusvara, chandrabindu), «आप» sem verbo com género, sem substantivo
//    ou verbo concordado com {n}; termos fixos do glossário.
// e) Proteger, capítulos, visitas (personagens, visitas e falas da bagaceira) e encomendas em hindi, com as chaves de pt.
// f) Nada das partes 1 e 2 em falta onde há fr (o resto, partes 3 e 4, só com HI_COMPLETO_VERBOSO=1).
// g) Parte 2: as 8 festas (FESTAS_STRINGS.*.hi com a forma de pt: chaves, listas e opção certa, logo a seguir ao ru), o Caderno
//    (15 páginas) e a Estrada (todos os textos com fr têm hi, logo a seguir ao ru): grafia, {marcadores}, algarismos e símbolos
//    iguais a pt, danda onde pt acaba em ponto, palavras portuguesas das festas em Devanagari (कोंसुआदा, बोलु-रेइ, ज़ेरुपिगा…),
//    vizinhos «दोना/सेन्योर X», bens com os nomes do glossário, séculos em romano como em pt («XIX सदी»); o «dia grande» é
//    «मुख्य दिन» e «बड़ा दिन»/«बड़े दिन» (= Natal) são recusados em todos os textos.
// Só lê; corre o jogo real num ambiente simulado (módulo vm). Uso: node scripts/verificar-lingua-hi.js
// JS_DIR=pasta  INDEX_HTML=ficheiro  GLOSSARIO=ficheiro  corre sobre outra versão (para provar que o teste apanha o que se estraga).
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { abrirJogo } = require('./_jogo-vm');

const RAIZ = path.join(__dirname, '..');
const JS_DIR = process.env.JS_DIR || path.join(RAIZ, 'js');
const INDEX_HTML = process.env.INDEX_HTML || path.join(RAIZ, 'index.html');
const GLOSSARIO = process.env.GLOSSARIO || path.join(RAIZ, 'mestre', 'GLOSSARIO-HI.md');
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

const html = fs.readFileSync(INDEX_HTML, 'utf8');
const jogo = abrirJogo({ jsDir: JS_DIR, explorar: true, estadoGuardado: JSON.stringify({ lang: 'hi' }) });
const ev = jogo.ev;
const TODAS = ['pt', 'en', 'es', 'fr', 'de', 'it', 'uk', 'ind', 'ar', 'ru', 'hi'];

// ---------------------------------------------------------------- a) desligada
const ativa = ev('typeof LINGUA_HI_ATIVA === "undefined" ? undefined : LINGUA_HI_ATIVA');
ok(typeof ativa === 'boolean', 'LINGUA_HI_ATIVA devia ser uma constante true/false');
ok(ativa === false, 'o hindi tem de continuar DESLIGADO (LINGUA_HI_ATIVA = false): liga-se só na parte 4');
const botao = html.match(/<button[^>]*id="btn-lingua-hi"[^>]*>([^<]*)<\/button>/);
ok(botao !== null, 'o index.html devia ter o botão do hindi (btn-lingua-hi) no ecrã Escolher Língua');
ok(botao && /\shidden[\s>=]/.test(botao[0]) && /selecionarLingua\('hi'\)/.test(botao[0]) && /data-i18n="lingua\.hi"/.test(botao[0]) && botao[1] === '🇮🇳 हिन्दी', 'o botão do hindi nasce escondido (hidden), chama selecionarLingua(\'hi\'), tem data-i18n="lingua.hi" e diz «🇮🇳 हिन्दी», como os outros');
ok(botao && !/\sdir=/.test(botao[0]), 'o botão do hindi não leva dir (o hindi é LTR)');
ok((html.match(/selecionarLingua\('/g) || []).length === 12, 'o ecrã Escolher Língua devia ter 12 botões de língua (pt, ptbr, en, es, fr, de, it, uk, ind, ar, ru e o hi, escondido)');
ok(ev(JSON.stringify(TODAS) + '.every(function (l) { return TRANSLATIONS[l]["lingua.hi"] === "🇮🇳 हिन्दी"; })'), 'lingua.hi devia existir, igual, em todos os blocos completos (' + TODAS.join(', ') + ')');
ok(ev('HTML_LANG_DO_IDIOMA.hi') === 'hi', 'HTML_LANG_DO_IDIOMA.hi devia ser «hi»');
ok(ev('LOCALE_DO_IDIOMA.hi') === 'hi-IN-u-nu-latn', 'o locale das datas em hindi devia ser hi-IN-u-nu-latn (algarismos ocidentais, calendário gregoriano)');
ok(ev('RTL_LINGUAS.indexOf("hi")') === -1 && ev('direcaoDaLingua("hi")') === 'ltr', 'o hindi não é RTL');
(function () {
  const loc = ev('LOCALE_DO_IDIOMA.hi');
  let r = {};
  try {
    const f = new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    r = { txt: f.format(new Date(Date.UTC(2026, 9, 10))), opc: f.resolvedOptions() };
    r.meses = [];
    for (let m = 0; m < 12; m++) r.meses.push(new Intl.DateTimeFormat(loc, { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, m, 1))));
    r.curta = new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 9, 10)));
  } catch (e) { r = { erro: String(e) }; }
  ok(r.opc && r.opc.calendar === 'gregory' && r.opc.numberingSystem === 'latn', 'hi-IN-u-nu-latn devia dar o calendário gregoriano e algarismos ocidentais: ' + JSON.stringify(r.opc || r.erro));
  ok(r.txt === 'शनिवार, 10 अक्टूबर 2026', '10/10/2026 (um sábado) devia sair «शनिवार, 10 अक्टूबर 2026» (saiu ' + r.txt + ')');
  ok(r.meses && r.meses.join(' ') === 'जनवरी फ़रवरी मार्च अप्रैल मई जून जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर', 'os 12 meses deviam sair em hindi, pela ordem: ' + (r.meses || []).join(' '));
  ok(r.curta === 'शनिवार, 10/10', 'o prazo das encomendas (dia da semana e dia/mês) devia sair «शनिवार, 10/10» (saiu ' + r.curta + ')');
})();
if (ativa === false) {
  ok(ev('linguaDisponivel("hi")') === false, 'com LINGUA_HI_ATIVA a false o hindi não devia estar disponível');
  ok(ev('currentLang') === 'pt', 'um save com lang "hi" devia ler-se como português enquanto o hindi está desligado');
  ok(ev('state.lang') === 'hi', 'o save com "hi" não devia ser reposto (state.lang continua "hi")');
  ev('document.getElementById("btn-lingua-hi").hidden = false; renderLinguaScreen()');
  ok(ev('document.getElementById("btn-lingua-hi").hidden') === true, 'o ecrã Escolher Língua devia esconder o botão do hindi');
  ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');
  ev('setLanguage("hi")');
  ok(ev('currentLang') === 'pt' && ev('state.lang') === 'hi', 'setLanguage("hi") devia ser ignorado com o hindi desligado');
  ev('selecionarLingua("hi")');
  ok(ev('currentLang') === 'pt' && ev('__irPara') === null, 'selecionarLingua("hi") (também por parâmetro de endereço) devia ser ignorado');
  ['en', 'fr', 'de', 'it', 'uk', 'ind', 'ar', 'ru', 'pt'].forEach(function (l) {
    ev('setLanguage("' + l + '")');
    ok(ev('currentLang') === l, 'a língua ' + l + ' continua a escolher-se');
  });
  // Com as constantes de agora o ecrã mostra 11 botões (o do hindi escondido).
  const g = abrirJogo({ jsDir: JS_DIR, estadoGuardado: JSON.stringify({ lang: 'pt' }) });
  const opcionais = ['ptbr', 'fr', 'de', 'it', 'uk', 'ind', 'ar', 'ru', 'hi'];
  opcionais.forEach(function (l) { g.ev('document.getElementById("btn-lingua-' + l + '").hidden = true'); });
  g.ev('renderLinguaScreen()');
  const visiveisOpc = opcionais.filter(function (l) { return g.ev('document.getElementById("btn-lingua-' + l + '").hidden') === false; });
  const fixos = (html.match(/<button[^>]*selecionarLingua\('[a-z]+'\)[^>]*>/g) || []).filter(function (b) { return !/\shidden[\s>=]/.test(b); }).length;
  ok(fixos + visiveisOpc.length === 11 && visiveisOpc.indexOf('hi') === -1, 'o ecrã Escolher Língua devia mostrar 11 botões, sem o do hindi (visíveis: ' + (fixos + visiveisOpc.length) + ')');
}
// Numa cópia de js/ com a constante a true: o hindi escolhe-se (lang hi, ltr, hi-IN-u-nu-latn); sem TRANSLATIONS.hi continuaria recusado.
(function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hi-js-'));
  try {
    fs.readdirSync(JS_DIR).forEach(function (f) {
      if (!/\.js$/.test(f)) return;
      let s = fs.readFileSync(path.join(JS_DIR, f), 'utf8');
      if (f === 'i18n.js') s = s.replace(/const LINGUA_HI_ATIVA = (false|true);/, 'const LINGUA_HI_ATIVA = true;');
      fs.writeFileSync(path.join(dir, f), s);
    });
    const g = abrirJogo({ jsDir: dir, estadoGuardado: JSON.stringify({ lang: 'hi' }) });
    g.ev('document.documentElement = { lang: "", dir: "" }; applyTranslations()');
    ok(g.ev('currentLang') === 'hi' && g.ev('document.documentElement.lang') === 'hi' && g.ev('document.documentElement.dir') === 'ltr', 'ligado (cópia): um save com «hi» lê-se em hindi, com <html lang="hi" dir="ltr">');
    ok(g.ev('localeAtual()') === 'hi-IN-u-nu-latn', 'ligado (cópia): localeAtual() é hi-IN-u-nu-latn');
    ok(/शनिवार/.test(new Intl.DateTimeFormat(g.ev('localeAtual()'), { weekday: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 9, 10)))), 'ligado (cópia): as datas saem em hindi («शनिवार»)');
    // encomendas.js não corre no vm: corre-se a função do prazo, tal como está no ficheiro, com o jogo ligado.
    const fnDia = /function encomendaDiaTexto\(dia\) \{[\s\S]*?\n\}/.exec(fs.readFileSync(path.join(dir, 'encomendas.js'), 'utf8'));
    const prazo = fnDia ? g.ev('(function () { ' + fnDia[0] + ' return encomendaDiaTexto("2026-10-10"); })()') : null;
    ok(prazo === 'शनिवार, 10/10', 'ligado (cópia): o prazo de uma encomenda sai «शनिवार, 10/10» (saiu ' + prazo + ')');
    ['home.title', 'proteger.fala.fygmo2Ganha', 'lagar.assaltoDesc'].forEach(function (k) {
      ok(g.ev('t(' + JSON.stringify(k) + ')') === g.ev('TRANSLATIONS.hi[' + JSON.stringify(k) + ']'), 'ligado (cópia): t("' + k + '") dá o texto hindi sem mexer em nada (os nomes latinos só se isolam em árabe)');
    });
    ok(!/[⁦-⁩]/.test(g.ev('t("proteger.fala.fygmo2Ganha")')), 'ligado (cópia): em hindi não se metem FSI/PDI à volta de YoshiCat/Fygmo II');
    g.ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');
    g.ev('document.getElementById("btn-lingua-hi").hidden = true; renderLinguaScreen()');
    ok(g.ev('document.getElementById("btn-lingua-hi").hidden') === false, 'ligado (cópia): o ecrã Escolher Língua mostra o botão do hindi');
    g.ev('selecionarLingua("en")');
    ok(g.ev('currentLang') === 'en', 'ligado (cópia): troca-se do hindi para outra língua');
    g.ev('selecionarLingua("hi")');
    ok(g.ev('currentLang') === 'hi' && g.ev('__irPara') === 'home', 'ligado (cópia): escolher «हिन्दी» muda a língua e volta ao início');
    g.ev('delete TRANSLATIONS.hi');
    ok(g.ev('linguaDisponivel("hi")') === false, 'ligado mas sem TRANSLATIONS.hi: o hindi continuaria recusado');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
})();

// ---------------------------------------------------------------- b) fonte e entrelinha
(function () {
  const css = (html.match(/<style>[\s\S]*?<\/style>/) || [''])[0];
  const pasta = path.join(path.dirname(INDEX_HTML), 'assets', 'fontes');
  // Nenhuma fonte inventada: cada @font-face aponta para um ficheiro que existe, ou é uma das já conhecidas (a Baloo do árabe avisa à parte).
  (css.match(/@font-face \{[^}]*\}/g) || []).forEach(function (f) {
    const src = (/url\('([^']+)'\)/.exec(f) || [])[1] || '';
    if (/baloo-bhaijaan/.test(src)) return;
    ok(fs.existsSync(path.join(path.dirname(INDEX_HTML), src)), 'o @font-face aponta para um ficheiro que não existe (não se inventam fontes): ' + src);
  });
  ok(!(css.match(/@font-face \{[^}]*\}/g) || []).some(function (f) { return /U\+09[0-7]|devanagari/i.test(f) && !fs.existsSync(path.join(path.dirname(INDEX_HTML), (/url\('([^']+)'\)/.exec(f) || [])[1] || '')); }), 'não há @font-face Devanagari sem o ficheiro em assets/fontes/');
  ok(/:lang\(hi\) \* \{ font-family: 'Nunito', 'Noto Sans Devanagari', 'Nirmala UI', 'Mangal', sans-serif !important; \}/.test(css), ':lang(hi) devia usar a Nunito (letras latinas) e as fontes Devanagari do sistema: \'Noto Sans Devanagari\', \'Nirmala UI\', \'Mangal\', sans-serif');
  ok(/:lang\(hi\) \* \{ letter-spacing: 0 !important; \}/.test(css), ':lang(hi) devia pôr letter-spacing a 0 (as letras ligam-se pela linha de cima)');
  ok(/:lang\(hi\) body \{ line-height: 1\.6; \}/.test(css), 'em hindi o corpo do texto devia ter entrelinha 1.6 (as matras sobem e descem)');
  const regra16 = (/((?::lang\(hi\) [^{,]+,\s*)+:lang\(hi\) [^{,]+)\{ line-height: 1\.6 !important; \}/.exec(css) || [])[1] || '';
  ['.info-text', '.story-box', '.phase-desc', '.game-result', '.dialogue-msg', '.estrada-texto', '.explorar-texto', '.lagar-info', '.camara-info', '.roxo-info', '.loja-info', '.prova-bloco', '.rima-bloco', '.cartao-corpo', '.btn-choice', '.unlock-titulo', 'h1', 'h2'].forEach(function (c) {
    ok(regra16.split(',').some(function (s) { return s.trim() === ':lang(hi) ' + c; }), 'em hindi ' + c + ' devia ter entrelinha 1.6 (tem menos no css base e as matras tocavam-se ou cortavam-se)');
  });
  const sinal = /:lang\(hi\) \.quinta-sinal \{ height: (\d+)px; line-height: (\d+)px; \}/.exec(css);
  ok(sinal && +sinal[1] >= 18 && +sinal[2] >= 18, 'o sinal do cartão da Quinta (height 14px, overflow hidden) devia ter pelo menos 18 px de altura e de entrelinha em hindi');
  ok(!/:lang\(hi\)[^{]*\{[^}]*line-height: (?:1(?:\.[0-3]\d*)?|0\.\d+|\d+px)\s*(?:!important)?;/.test(css.replace(/:lang\(hi\) \.quinta-sinal \{[^}]*\}/, '')), 'nenhuma regra :lang(hi) baixa a entrelinha abaixo de 1.4');
  const devanagari = fs.existsSync(pasta) && fs.readdirSync(pasta).some(function (f) { return /devanagari/i.test(f) && /\.woff2$/.test(f); });
  if (!devanagari) console.log('AVISO: falta uma fonte Devanagari própria em assets/fontes/ (woff2 com o subconjunto devanagari e a licença); até lá o hindi usa as fontes Devanagari do sistema (Noto Sans Devanagari, Nirmala UI, Mangal).');
})();

// ---------------------------------------------------------------- c) glossário
(function () {
  ok(fs.existsSync(GLOSSARIO), 'devia existir mestre/GLOSSARIO-HI.md');
  const txt = fs.existsSync(GLOSSARIO) ? fs.readFileSync(GLOSSARIO, 'utf8') : '';
  ['## O código da língua: `hi`', '## Regras', '## Nomes que não se traduzem', '## Nomes portugueses: transcrição Devanagari', '## Lugares e recursos da Quinta', '## Vinho e destilação', '## Pessoas', '## Provas às cegas', '## Termos decididos na parte 1', '## Festas, Estrada e Caderno (parte 2)'].forEach(function (s) {
    ok(txt.indexOf(s) !== -1, 'o glossário devia ter a secção «' + s + '»');
  });
  ok(/«आप»/.test(txt) && /hi-IN-u-nu-latn/.test(txt) && /nunca «grappa»/.test(txt) && /nunca «Fygmo 2»/.test(txt) && /danda «।»/.test(txt) && /Algarismos ocidentais/.test(txt) && /Aspas \(decidido\): «»/.test(txt) && /dia grande = मुख्य दिन \(nunca बड़ा दिन: significa Natal\)/.test(txt), 'o glossário devia ter as regras: «आप», hi-IN-u-nu-latn, nunca «grappa», nunca «Fygmo 2», danda «।», algarismos ocidentais, aspas «», «dia grande = मुख्य दिन (nunca बड़ा दिन: significa Natal)»');
  ok(/nukta sempre/.test(txt) && /anusvara/.test(txt) && /chandrabindu/.test(txt), 'o glossário devia fixar a ortografia (nukta, anusvara, chandrabindu)');
  const TRANSCRICAO = { 'Consoada': 'कोंसुआदा', 'Bolo-Rei': 'बोलु-रेइ', 'Folar': 'फ़ुलार', 'Manjerico': 'मंज़ेरिकु', 'Sardinhada': 'सार्दिन्यादा', 'Arraial': 'अराइयाल', 'Janeiras': 'ज़ानेइराश', 'Jeropiga': 'ज़ेरुपिगा', 'rabanadas': 'राबानादाश', 'filhós': 'फ़िल्योश', 'água-pé': 'आगुआ-पे', 'marnoto': 'मार्नोतु', 'redura': 'रेदुरा', 'desbóia': 'देज़बोया', 'entrecasco': 'एंत्रेकाश्कु', 'maquia': 'माकिया', 'Setúbal': 'सेतुबाल', 'Sado': 'सादु', 'Arrábida': 'अराबिदा', 'Moscatel': 'मुश्कातेल' };
  Object.keys(TRANSCRICAO).forEach(function (w) {
    ok(txt.indexOf('| ' + w + ' | ' + TRANSCRICAO[w] + ' |') !== -1, 'o glossário devia fixar, na tabela da transcrição, «' + w + '» → «' + TRANSCRICAO[w] + '»');
  });
  const parte2 = txt.indexOf('## Festas, Estrada e Caderno (parte 2)') === -1 ? '' : txt.slice(txt.indexOf('## Festas, Estrada e Caderno (parte 2)'));
  ['| Dona | दोना |', '| Sr. | सेन्योर |', 'फ़ावा', 'अंगूर-रस', 'बकाल्याउ', 'XIX सदी', 'शाहबलूत', 'तीन राजाओं का दिन', 'आधी रात की मिस्सा', 'लूर्दिश', 'क्रिसमस', 'ईस्टर', 'कार्निवल', 'अज़ेइताउँ का पनीर', 'मोंतादु का कॉर्क'].forEach(function (w) {
    ok(parte2.indexOf(w) !== -1, 'o glossário devia fixar, na secção da parte 2, «' + w + '»');
  });
  ['युवा', 'सुनहरा', 'एंबर', 'ताँबई', 'दिन', 'घंटा/घण्टा', 'साल/वर्ष', 'महीना/माह', 'सप्ताह/हफ़्ता'].forEach(function (w) {
    ok(txt.indexOf(w) !== -1, 'o glossário devia ter, nas provas às cegas, «' + w + '»');
  });
})();

// ---------------------------------------------------------------- d) TRANSLATIONS.hi
const pt = ev('TRANSLATIONS.pt');
const hi = ev('TRANSLATIONS.hi');
const marc = function (x) { return (String(x).match(/\{[^}]*\}/g) || []).sort().join(','); };
const tags = function (x) { return (String(x).match(/<[^>]*>/g) || []).join(''); };
const simb = function (x) { return (String(x).match(/[\u{1F300}-\u{1FAFF}☀-➿⬅×·«»+%…—]/gu) || []).join(''); };
const digitos = function (x) { return (String(x).replace(/\{[^}]*\}/g, '').match(/\d+/g) || []).sort().join(','); };
// Em JS \b não conhece o Devanagari: as fronteiras de palavra fazem-se à mão (U+0900-097F, mais o nukta e os sinais).
const DEV = '\\u0900-\\u0963\\u0966-\\u097F'; // as letras e os sinais, sem o danda «।» e o duplo danda «॥» (pontuação)
const palavraHi = function (re) { return new RegExp('(?:^|[^' + DEV + '])(?:' + re + ')(?![' + DEV + '])'); };
// Latim permitido: os nomes que ficam em letras latinas e os poucos termos técnicos (Telegram, state.js, yc_state_*, /apagar).
// (Parte 2: os séculos em romano, como em pt, e a assinatura «F. और F2» da carta do Caderno.)
const LATIM_OK = ['YoshiCat', 'Fygmo', 'II', 'Chizo', 'Telegram', 'state.js', 'yc_state_', 'apagar', 'XVI', 'XIX', 'XX', 'F'];
// Género dirigido ao jogador: «आप» (sozinho, sem pospositiva colada) seguido, na mesma oração, de um verbo que concorda com o sujeito.
const VERBO_COM_GENERO = new RegExp('(?:[' + DEV + ']*(?:ते|ती|ता)\\s+(?:हैं|थे|थीं|हो)|[' + DEV + ']*(?:ेंगे|ेंगी|ँगे|ँगी|ोगे|ोगी|ेगा|ेगी)|(?:रहे|रही|चुके|चुकी|सकते|सकती|गए|गई|गये|गयी|आए|आई|हुए|हुई|पाए|पाई|लिए|ली|दिए|दी))(?![' + DEV + '])');
function generoComAap(x) {
  // «आप» sozinho; «अपने-आप»/«अपने आप» (por si) não é o jogador.
  const re = new RegExp('(?<![' + DEV + ']|अपने[- ])आप(?![' + DEV + '])');
  const partes = String(x).split(/[।?!,:;—]/);
  return partes.some(function (p) { const m = re.exec(p); return m !== null && VERBO_COM_GENERO.test(p.slice(m.index + m[0].length)); });
}
const TU = palavraHi('तुम|तुम्हारा|तुम्हारी|तुम्हारे|तुम्हें|तुमसे|तू|तेरा|तेरी|तेरे|तुझे');
const TU_PERMITIDO = /^(ronda\.pedido|ronda\.saiu)$/; // o YoshiCat fala com o Chizo
// Substantivos e verbos concordados com {n}: recusados colados a um {marcador} de número (os de nome, cor, dia, tempo… não contam).
const CONCORDADO = new RegExp('\\{(?!nome\\}|bem\\}|bens\\}|cor\\}|dia\\}|tempo\\}|lista\\}|ficha\\}|hora\\}|palavra\\}|pedido\\})[a-z]+\\}\\s+(?:(?:बोतल|बूँद|मुहर|प्रविष्टि|कहानी|पंक्ति|पन्ना|पन्ने|दिन|घंट|बार|ऑर्डर)[' + DEV + ']*|[' + DEV + ']*(?:ों|ें|ियाँ|ाएँ|एँ|ियों))(?![' + DEV + '])');
// Ortografia fixa: as grafias que o glossário recusa.
const GRAFIA_ERRADA = palavraHi('फार्म|ज्यादा|खास|खाली|खर्च|इंतजार|दरवाजा|दरवाजे|दरवाजों|फसल|कदम|कदमों|किला|गलत|बाग|जरूरत|ताकत|कीमती|पहुंच[' + DEV + ']*|बूंद[' + DEV + ']*|तांबई|ताम्बई|सूंघ[' + DEV + ']*|यहां|वहां|कहां|हां|आंगन|अंगूर-बाग|गये|गयी|लिये|दिये|चाहिये|कम्पोस्ट|डॉ\\.|मोस्कातेल|मस्कट|मस्कटेल|मुस्कातेल');
const MEIA_NASAL = /[ङञ]्|ण्[टठडढ]|न्[तथदध]|म्[पफबभ]/;
function grafia(rotulo, x, chave) {
  ok(typeof x === 'string' && x.trim() !== '', rotulo + ' em hi devia ser um texto não vazio');
  x = String(x);
  const semMarc = x.replace(/\{[^}]*\}/g, '');
  ok(!/Fygmo ?2\b|Fygmo ii|Fygmo Ii|फ़?िग्मो|योशी|चिज़ो|चीज़ो|Yoshi Cat|Yoshi_Cat/.test(x), rotulo + ' em hi: YoshiCat, Fygmo II e Chizo ficam em latim (e nunca «Fygmo 2»): ' + x);
  ok(!/grappa|ग्रैपा|ग्रप्पा|ग्रापा/i.test(x), rotulo + ' em hi: a aguardente nunca é «grappa»: ' + x);
  ok(!/बड़[ाेी]?[\s-]*दिन|बड[ाेी]?[\s-]*दिन/.test(x), rotulo + ' em hi: «बड़ा दिन»/«बड़े दिन» quer dizer Natal; o «dia grande» das festas é «मुख्य दिन»: ' + x);
  ok(!/[\u0966-\u096F]/.test(x), rotulo + ' em hi tem algarismos devanagari (usa 0 a 9): ' + x);
  ok(!/[<>&]/.test(x.replace(/<[^>]*>/g, '')), rotulo + ' em hi tem < > ou & fora de tags');
  ok(!/["“”„‚‘’']/.test(x.replace(/<[^>]*>/g, '')), rotulo + ' em hi: as aspas são «» (sem " “ ” „ nem apóstrofos): ' + x);
  ok(!/[A-Za-z][\u0900-\u0963\u0966-\u097F]|[\u0900-\u0963\u0966-\u097F][A-Za-z]/.test(semMarc), rotulo + ' em hi mistura letras latinas e Devanagari na mesma palavra (um nome latino separa-se com espaço): ' + x);
  const latim = (semMarc.replace(/<[^>]*>/g, '').match(/[A-Za-z_][A-Za-z_.]*/g) || []).map(function (w) { return w.replace(/\.$/, ''); });
  ok(latim.every(function (w) { return LATIM_OK.indexOf(w) !== -1; }), rotulo + ' em hi tem palavras em letras latinas que não são nomes do jogo (' + latim.filter(function (w) { return LATIM_OK.indexOf(w) === -1; }).join(', ') + '): ' + x);
  ok(x === x.trim() && !/ {2}|\s[.,;:!?।]/.test(x), rotulo + ' em hi tem espaços a mais: ' + x);
  ok(!/[\u0900-\u097F»]\.(?!\.)/.test(x), rotulo + ' em hi: o fim de frase é o danda «।», nunca «.» (e sem abreviaturas com ponto): ' + x);
  ok(!/।।|\.।|।\./.test(x), rotulo + ' em hi tem pontuação dobrada: ' + x);
  ok(!generoComAap(x), rotulo + ' em hi: «आप» com um verbo que marca o género de quem joga; usa o passado com «ने», a passiva, o imperativo «-इए» ou o impessoal: ' + x);
  if (!TU_PERMITIDO.test(chave || '')) ok(!TU.test(x), rotulo + ' em hi: o jogador é sempre «आप» (sem «तुम»/«तू»): ' + x);
  ok(!CONCORDADO.test(x), rotulo + ' em hi: substantivo ou verbo concordado com um {n}; usa «बोतलें: {n}» ou «प्रतिष्ठा +{n}»: ' + x);
  ok(!GRAFIA_ERRADA.test(semMarc), rotulo + ' em hi: grafia fora do glossário (nukta, chandrabindu, «-ए», «पनीर», «मुश्कातेल», «डॉक्टर»): ' + x);
  ok(!MEIA_NASAL.test(chave === 'lingua.hi' ? '' : x), rotulo + ' em hi: o nasal antes de consoante escreve-se com anusvara «ं» (अंगूर, घंटा, कंपोस्ट): ' + x);
}
ok(hi !== undefined, 'devia existir TRANSLATIONS.hi');
if (hi) {
  const chavesPt = Object.keys(pt);
  const extra = Object.keys(hi).filter(function (k) { return chavesPt.indexOf(k) === -1; });
  ok(extra.length === 0, 'TRANSLATIONS.hi tem chaves que não existem em pt: ' + extra.slice(0, 5).join(', '));
  const faltam = chavesPt.filter(function (k) { return hi[k] === undefined || String(hi[k]).trim() === ''; });
  ok(faltam.length === 0, 'TRANSLATIONS.hi devia ter todas as chaves de pt; faltam ' + faltam.length + ': ' + faltam.slice(0, 5).join(', '));
  ok(Object.keys(hi).join() === chavesPt.join(), 'TRANSLATIONS.hi devia ter as chaves pela mesma ordem que pt');
  ok(chavesPt.length === 668, 'pt devia ter 668 chaves (as 667 de antes e lingua.hi; tem ' + chavesPt.length + ')');
  const IGUAIS_A_PT = /^(colecao\.quantidade|caderno\.porGanhar|perfil\.diag\.nada|lingua\.(pt|ptbr|en|es|fr|de|it|uk|ind|ru|hi))$/;
  Object.keys(hi).forEach(function (k) {
    if (pt[k] === undefined) return;
    ok(marc(hi[k]) === marc(pt[k]), 'a chave ' + k + ' em hi devia ter os mesmos {marcadores} que pt');
    ok(tags(hi[k]) === tags(pt[k]), 'a chave ' + k + ' em hi devia ter as mesmas tags que pt');
    ok(simb(hi[k]) === simb(pt[k]), 'a chave ' + k + ' em hi devia ter os mesmos símbolos que pt, pela mesma ordem (— · × … + % « » e emojis só onde pt os tem): ' + hi[k]);
    ok(digitos(hi[k]) === digitos(pt[k]), 'a chave ' + k + ' em hi devia ter os mesmos algarismos que pt: ' + hi[k]);
    ['YoshiCat', 'Fygmo II', 'Chizo'].forEach(function (termo) {
      if (pt[k].indexOf(termo) !== -1) ok(String(hi[k]).indexOf(termo) !== -1, 'a chave ' + k + ' em hi devia manter «' + termo + '» em latim');
    });
    if (/^lingua\.(pt|ptbr|en|es|fr|de|it|uk|ind|ru|hi)$/.test(k)) { ok(hi[k] === pt[k], 'o nome da língua ' + k + ' é igual em todas as línguas'); return; }
    grafia('a chave ' + k, hi[k], k);
    if (!IGUAIS_A_PT.test(k)) ok(/[\u0900-\u097F]/.test(hi[k]) && hi[k] !== pt[k], 'a chave ' + k + ' em hi devia estar em hindi: ' + hi[k]);
    // Danda: onde a frase portuguesa acaba em ponto final, a hindi acaba em «।».
    if (/[^.]\.$/.test(pt[k].trim())) ok(/।$/.test(String(hi[k]).trim()), 'a chave ' + k + ' em hi devia acabar com o danda «।» (pt acaba em ponto final): ' + hi[k]);
  });
  ok(Object.keys(hi).some(function (k) { return /Fygmo II/.test(hi[k]); }), 'o hindi devia dizer «Fygmo II»');
  // Termos fixos do glossário (mestre/GLOSSARIO-HI.md)
  const fixos = {
    'nav.quinta': 'फ़ार्म', 'nav.adega': 'वाइनरी', 'nav.vinha': 'अंगूर-बाग़', 'stat.gotas': 'बूँदें', 'stat.uvas': 'अंगूर',
    'stat.reputacao': 'प्रतिष्ठा', 'adega.reservaTitulo': 'रिज़र्व तहख़ाना', 'adega.recursoBagaco': 'खोई', 'adega.recursoBagaceira': 'बागासेइरा',
    'adega.recursoAguardente': 'ब्रांडी', 'lagar.title': 'लागार', 'camara.title': 'चखने का कमरा', 'roxo.title': 'बैंगनी बेल',
    'nivel.nome.10': 'मुश्कातेल रोशु', 'caderno.title': 'Fygmo की कॉपी', 'ronda.tituloPedido': 'Chizo की गश्त', 'quinta.sinal.prova': 'बिन देखे चखना',
    'rima.title': 'आज की तुकबंदी', 'palavras.title': 'फ़ार्म के शब्द', 'enciclopedia.title': 'मुश्कातेल विश्वकोश', 'estrada.title': 'सड़क',
    'adega.garrafaJovem': 'युवा', 'adega.garrafaDourado': 'सुनहरा', 'adega.garrafaAmbar': 'एंबर', 'adega.garrafaCobre': 'ताँबई',
    'visita.nome.valentim': 'सेन्योर वालेंतीं', 'visita.nome.marisa': 'मारीज़ा', 'visita.nome.henrique': 'डॉक्टर एनरीक',
    'oferta.a.valentim': 'सेन्योर वालेंतीं को', 'oferta.a.marisa': 'मारीज़ा को', 'oferta.a.henrique': 'डॉक्टर एनरीक को',
    'estrada.mesaSadoBtn': 'सादु की मेज़ सजाइए', 'estrada.moinhoBtnFechar': 'जल-फाटक बंद कीजिए', 'objetivos.selosLabel': 'मुहरें:'
  };
  Object.keys(fixos).forEach(function (k) { ok(hi[k] === fixos[k], 'termo do glossário: ' + k + ' em hi é «' + fixos[k] + '» (está «' + hi[k] + '»)'); });
  ok(Object.keys(hi).filter(function (k) { return /Reputação/.test(pt[k]) && /\+\{/.test(pt[k]); }).every(function (k) { return /प्रतिष्ठा:? \+\{/.test(hi[k]); }), 'a Reputação com +{n} diz-se sempre «प्रतिष्ठा +{n}»');
  ok(Object.keys(hi).filter(function (k) { return /queijo/i.test(pt[k]); }).every(function (k) { return /पनीर/.test(hi[k]) && !/चीज़/.test(hi[k]); }), 'o queijo é sempre «पनीर» (nunca «चीज़», que também quer dizer «coisa»)');
  ok(Object.keys(hi).filter(function (k) { return /Moscatel/.test(pt[k]); }).every(function (k) { return /मुश्कातेल/.test(hi[k]); }), 'o Moscatel é sempre «मुश्कातेल» (transcrição pela pronúncia de Portugal)');
  // A reserva é o português, chave a chave, nunca o inglês: tira-se uma chave a hi e vê-se o que t() dá.
  const chave = 'camara.fala';
  const r = ev('(function () { const k = ' + JSON.stringify(chave) + ', c = Object.assign({}, TRANSLATIONS.hi); delete TRANSLATIONS.hi[k]; currentLang = "hi"; const r = t(k); currentLang = "pt"; Object.keys(TRANSLATIONS.hi).forEach(function (x) { delete TRANSLATIONS.hi[x]; }); Object.assign(TRANSLATIONS.hi, c); return r; })()');
  ok(r === pt[chave], 'uma chave sem hindi devia dar o português (pt), chave a chave, nunca o inglês');
  ok(ev('(function () { currentLang = "hi"; const r = t(' + JSON.stringify(chave) + '); currentLang = "pt"; return r; })()') === hi[chave], 'com currentLang "hi" t() devia dar o texto hindi');
  ok(ev('Object.keys(TRANSLATIONS.hi).join()') === chavesPt.join(), 'o teste da reserva não devia mudar a ordem das chaves');
}
ok(ev('(function () { currentLang = "hi"; const r = textoNaLingua({ pt: "P", en: "E", es: "S" }); currentLang = "pt"; return r; })()') === 'P', 'textoNaLingua sem hi devia dar o português');
ok(ev('(function () { currentLang = "hi"; const r = textoNaLingua({ pt: "P", en: "E", es: "S", hi: "ह" }); currentLang = "pt"; return r; })()') === 'ह', 'textoNaLingua com hi devia dar o hindi (quando a língua estiver ligada)');

// ---------------------------------------------------------------- e) Proteger, capítulos, visitas e encomendas
// proteger.js e encomendas.js não correm no ambiente simulado: lê-se só o objeto de dados (const NOME = {...};) do ficheiro.
function constDe(ficheiro, nome) {
  const src = fs.readFileSync(path.join(JS_DIR, ficheiro), 'utf8');
  const i = src.indexOf('const ' + nome + ' = ');
  ok(i !== -1, nome + ' devia existir em js/' + ficheiro);
  if (i === -1) return {};
  const ini = i + ('const ' + nome + ' = ').length;
  const fim = src.indexOf(src[ini] === '[' ? '\n];' : '\n};', i);
  return vm.runInNewContext('(' + src.slice(ini, fim + 2) + ')');
}
(function () {
  const PROT = constDe('proteger.js', 'PROTEGER_STRINGS');
  const FALAS_PEDIDO = constDe('encomendas.js', 'ENCOMENDAS_FALAS_PEDIDO');
  const FALAS_OBRIGADO = constDe('encomendas.js', 'ENCOMENDAS_FALAS_OBRIGADO');
  const achatar = function (o, p, r) { Object.keys(o).forEach(function (k) { const n = p + '.' + k; if (typeof o[k] === 'function') { r.push([n, o[k]('Fygmo II')]); if (/\?/.test(String(o[k]))) r.push([n + '()', o[k]('')]); } else if (o[k] !== null && typeof o[k] === 'object') achatar(o[k], n, r); else r.push([n, o[k]]); }); return r; };
  ok(PROT.hi !== undefined, 'PROTEGER_STRINGS.hi devia existir');
  const folhasPt = achatar(PROT.pt, '', []);
  const folhas = achatar(PROT.hi || {}, '', []);
  ok(folhas.map(function (x) { return x[0]; }).join(',') === folhasPt.map(function (x) { return x[0]; }).join(','), 'PROTEGER_STRINGS.hi devia ter exatamente as chaves (e listas do mesmo tamanho) de PROTEGER_STRINGS.pt');
  folhas.forEach(function (x, i) {
    if (typeof x[1] === 'number') { ok(folhasPt[i] && x[1] === folhasPt[i][1], 'Proteger ' + x[0] + ' (opção certa) em hi devia ser igual à de pt'); return; }
    grafia('Proteger ' + x[0], x[1]);
    if (folhasPt[i]) {
      ok(marc(x[1]) === marc(folhasPt[i][1]), 'Proteger ' + x[0] + ' em hi devia ter os mesmos {marcadores} que pt');
      ok(digitos(x[1]) === digitos(folhasPt[i][1]), 'Proteger ' + x[0] + ' em hi devia ter os mesmos algarismos que pt');
      ok(/[\u0900-\u097F]/.test(x[1]), 'Proteger ' + x[0] + ' em hi devia estar em hindi');
    }
  });
  ok(folhas.some(function (x) { return /Fygmo II/.test(x[1]); }), 'Proteger em hi devia dizer «Fygmo II»');
  // Capítulos
  const capPt = ev('JSON.stringify(Object.keys(CAPITULOS_STRINGS.pt).map(function (k) { return k + ":" + Object.keys(CAPITULOS_STRINGS.pt[k]).join("|"); }))');
  ok(ev('CAPITULOS_STRINGS.hi !== undefined') && ev('JSON.stringify(Object.keys(CAPITULOS_STRINGS.hi).map(function (k) { return k + ":" + Object.keys(CAPITULOS_STRINGS.hi[k]).join("|"); }))') === capPt, 'CAPITULOS_STRINGS.hi devia ter as chaves de CAPITULOS_STRINGS.pt, pela mesma ordem');
  const capTextos = JSON.parse(ev('JSON.stringify(CAPITULOS_STRINGS.hi || {})'));
  const capTextosPt = JSON.parse(ev('JSON.stringify(CAPITULOS_STRINGS.pt)'));
  Object.keys(capTextos).forEach(function (k) {
    Object.keys(capTextos[k]).forEach(function (c) {
      grafia('capítulo ' + k + '.' + c, capTextos[k][c]);
      ok(marc(capTextos[k][c]) === marc(capTextosPt[k][c]) && digitos(capTextos[k][c]) === digitos(capTextosPt[k][c]), 'capítulo ' + k + '.' + c + ' em hi devia ter os mesmos {marcadores} e algarismos que pt');
    });
  });
  ok(capTextos.cap5 && /एंबर/.test(capTextos.cap5.objetivo), 'o objetivo do capítulo 5 em hi diz «एंबर»');
  ok(capTextos.cap6 && ['युवा', 'सुनहरा', 'एंबर', 'ताँबई'].every(function (c) { return capTextos.cap6.objetivo.indexOf(c) !== -1; }), 'o objetivo do capítulo 6 em hi nomeia as 4 cores do glossário');
  // Visitas e encomendas
  const NOCODIGO = 'VISITAS.filter(function (v) { return !DADOS_ACRESCENTADOS.visitas.some(function (d) { return d.id === v.id; }); })';
  ok(ev(NOCODIGO + '.length > 0 && ' + NOCODIGO + '.every(function (v) { return typeof v.texto.hi === "string" && v.texto.hi.trim() !== ""; })'), 'todas as visitas de js/visitas.js precisam de texto.hi');
  ok(ev('VISITAS_PERSONAGENS.every(function (p) { return p.nome.hi && p.papel.hi; })'), 'as personagens precisam de nome.hi e papel.hi');
  ok(ev('VISITAS_TEXTO_POR_ESCREVER.hi === VISITAS_POR_ESCREVER'), 'VISITAS_TEXTO_POR_ESCREVER devia ter hi');
  ok(ev('["valentim","marisa","henrique"].every(function (p) { return VISITAS_BAGACEIRA_FALAS[p].hi; })'), 'as falas da bagaceira precisam de hi');
  ok(['valentim', 'marisa', 'henrique', 'geral'].every(function (p) { return FALAS_PEDIDO[p].hi && FALAS_OBRIGADO[p].hi; }), 'as falas das encomendas precisam de hi');
  const pares = JSON.parse(ev('JSON.stringify([].concat(' + NOCODIGO + '.map(function (v) { return [v.texto.hi, v.texto.pt]; }), VISITAS_PERSONAGENS.map(function (p) { return [p.nome.hi + " " + p.papel.hi, p.nome.pt + " " + p.papel.pt]; }), Object.keys(VISITAS_BAGACEIRA_FALAS).map(function (k) { return [VISITAS_BAGACEIRA_FALAS[k].hi, VISITAS_BAGACEIRA_FALAS[k].pt]; })))'));
  [FALAS_PEDIDO, FALAS_OBRIGADO].forEach(function (d) { Object.keys(d).forEach(function (k) { pares.push([d[k].hi, d[k].pt]); }); });
  pares.forEach(function (x, i) {
    grafia('visitas/encomendas #' + i, x[0]);
    ok(digitos(x[0]) === digitos(x[1]), 'visitas/encomendas #' + i + ' em hi devia ter os mesmos algarismos que pt');
    if (/[^.]\.$/.test(x[1].trim())) ok(/।$/.test(x[0].trim()), 'visitas/encomendas #' + i + ' em hi devia acabar com o danda «।»: ' + x[0]);
  });
  ok(ev('VISITAS_PERSONAGENS.map(function (p) { return p.nome.hi; }).join("|")') === 'सेन्योर वालेंतीं|मारीज़ा|डॉक्टर एनरीक', 'os nomes das personagens em hi: सेन्योर वालेंतीं, मारीज़ा, डॉक्टर एनरीक');
  ok(pares.some(function (x) { return /सेन्योर वालेंतीं/.test(x[0]); }) && pares.some(function (x) { return /ज़ेरुपिगा/.test(x[0]); }), 'nas frases em hi o senhor é «सेन्योर वालेंतीं» e a jeropiga «ज़ेरुपिगा» (transcrição)');
  ok(FALAS_PEDIDO.geral && !/(?:ूँगा|ूँगी|ूंगा|ूंगी|ता हूँ|ती हूँ)(?![\u0900-\u0963\u0966-\u097F])/.test(FALAS_PEDIDO.geral.hi + ' ' + FALAS_OBRIGADO.geral.hi), 'as falas «geral» das encomendas não têm quem fala definido: sem verbo com género (मुझे इंतज़ार रहेगा)');
  // O nome do Dr. Henrique na prova (sem artigo; o hindi não tem artigos).
  const srcProva = fs.readFileSync(path.join(JS_DIR, 'prova-jogo.js'), 'utf8');
  const fnProva = /function provaNomeHenrique\(\) \{[\s\S]*?\n\}/.exec(srcProva);
  if (fnProva && hi) ok(vm.runInNewContext(fnProva[0] + '; provaNomeHenrique()', { t: function (k) { return hi[k]; } }) === 'डॉक्टर एनरीक', 'na prova o nome do Dr. Henrique em hi é «डॉक्टर एनरीक»');

  // ---------------------------------------------------------------- f) nada da parte 1 em falta onde há fr
  const chavesFr = ev('Object.keys(TRANSLATIONS.fr)'), chavesHi = new Set(ev('Object.keys(TRANSLATIONS.hi || {})'));
  const semHi = chavesFr.filter(function (k) { return !chavesHi.has(k); });
  ok(semHi.length === 0, 'chaves de i18n com fr e sem hi: ' + semHi.slice(0, 8).join(', ') + (semHi.length > 8 ? ' … (' + semHi.length + ')' : ''));
  const nomesConst = [];
  fs.readdirSync(JS_DIR).forEach(function (f) { if (/\.js$/.test(f)) (fs.readFileSync(path.join(JS_DIR, f), 'utf8').match(/^(?:const|let|var) [A-Z][A-Z0-9_]+(?= =)/gm) || []).forEach(function (m) { nomesConst.push(m.split(' ')[1]); }); });
  const completo = JSON.parse(ev('(function (nomes) { const faltas = [], vistos = new Set(); let nos = 0; function achatar(o, p, r) { if (o && typeof o === "object") Object.keys(o).forEach(function (k) { achatar(o[k], p + "." + k, r); }); else r.push(p); return r; } function andar(o, p, d) { if (!o || typeof o !== "object" || vistos.has(o) || d > 12) return; vistos.add(o); if (Object.prototype.hasOwnProperty.call(o, "fr") && (typeof o.fr === "string" || typeof o.fr === "object")) { nos++; if (o.hi === undefined) faltas.push(p + " (sem hi)"); else { const a = achatar(o.fr, "", []), b = new Set(achatar(o.hi, "", [])); a.forEach(function (k) { if (!b.has(k)) faltas.push(p + k + " (hi não tem a chave)"); }); } } Object.keys(o).forEach(function (k) { if (k !== "hi") andar(o[k], p + "." + k, d + 1); }); } nomes.forEach(function (n) { let v; try { v = eval(n); } catch (e) { return; } andar(v, n, 0); }); return JSON.stringify({ nos: nos, faltas: faltas }); })(' + JSON.stringify(nomesConst) + ')'));
  ok(completo.nos >= 200, 'a verificação de textos em falta devia percorrer pelo menos 200 textos com fr (percorreu ' + completo.nos + ')');
  const PARTE1 = /^(TRANSLATIONS|PROTEGER_STRINGS|CAPITULOS_STRINGS|VISITAS_PERSONAGENS|VISITAS_TEXTO_POR_ESCREVER|VISITAS_BAGACEIRA_FALAS|ENCOMENDAS_FALAS_PEDIDO|ENCOMENDAS_FALAS_OBRIGADO|FESTAS_STRINGS|CADERNO_PAGINAS|ESTRADA_[A-Z_]+)\./;
  const visitasDoCodigo = new Set(JSON.parse(ev('JSON.stringify(' + NOCODIGO + '.map(function (v) { return v.id; }))')));
  const faltasParte1 = completo.faltas.filter(function (f) {
    if (PARTE1.test(f)) return true;
    const m = /^VISITAS\.(\d+)\./.exec(f);
    return m !== null && visitasDoCodigo.has(ev('VISITAS[' + m[1] + '].id'));
  });
  // As encomendas não correm no vm: confere-se à parte (já acima) que cada fala tem hi.
  ok(faltasParte1.length === 0, 'textos das partes 1 e 2 com fr e sem hi: ' + faltasParte1.slice(0, 8).join('; '));
  if (process.env.HI_COMPLETO_VERBOSO) {
    console.log('Textos com fr verificados: ' + completo.nos + '; chaves de i18n fr: ' + chavesFr.length + ', hi: ' + chavesHi.size + '; sem hi (partes 3 e 4): ' + completo.faltas.length);
    const grupos = {};
    completo.faltas.forEach(function (f) { const g = f.split('.')[0]; grupos[g] = (grupos[g] || 0) + 1; });
    console.log(JSON.stringify(grupos));
  }
})();

// ---------------------------------------------------------------- g) parte 2: festas, Caderno e Estrada
(function () {
  // As palavras portuguesas das festas ficam, transcritas em Devanagari (glossário): onde pt tem a palavra, hi tem a transcrição
  // e nunca a forma latina.
  const MANTER = { 'consoada': 'कोंसुआदा', 'bolo-rei': 'बोलु-रेइ', 'folar': 'फ़ुलार', 'manjerico': 'मंज़ेरिकु', 'sardinhada': 'सार्दिन्यादा', 'arraial': 'अराइयाल', 'janeiras': 'ज़ानेइराश', 'jeropiga': 'ज़ेरुपिगा', 'rabanadas': 'राबानादाश', 'filhós': 'फ़िल्योश', 'água-pé': 'आगुआ-पे' };
  // Símbolos iguais a pt; as aspas direitas de pt ("…") passam a «» em hi.
  const simbPt = function (x) { return simb(String(x).replace(/"([^"]*)"/g, '«$1»')); };
  let nTextos = 0;
  const texto = function (rotulo, x, xpt) {
    nTextos++;
    ok(typeof x === 'string' && (xpt.charAt(0) === ' ') === (x.charAt(0) === ' '), rotulo + ' em hi devia começar por espaço só quando pt começa');
    if (typeof x !== 'string') return;
    grafia(rotulo, xpt.charAt(0) === ' ' ? x.slice(1) : x);
    ok(new RegExp('[' + DEV + ']').test(x), rotulo + ' em hi devia estar em hindi: ' + x);
    ok(marc(x) === marc(xpt), rotulo + ' em hi devia ter os mesmos {marcadores} que pt');
    ok(digitos(x) === digitos(xpt), rotulo + ' em hi devia ter os mesmos algarismos que pt: ' + x);
    ok(simb(x) === simbPt(xpt), rotulo + ' em hi devia ter os mesmos símbolos que pt (— … « » e emojis só onde pt os tem): ' + x);
    if (/[^.]\.$/.test(xpt.trim())) ok(/।$/.test(x.trim()), rotulo + ' em hi devia acabar com o danda «।» (pt acaba em ponto final): ' + x);
    ['YoshiCat', 'Fygmo II', 'Chizo'].forEach(function (termo) { if (xpt.indexOf(termo) !== -1) ok(x.indexOf(termo) !== -1, rotulo + ' em hi devia manter «' + termo + '» em latim: ' + x); });
    Object.keys(MANTER).forEach(function (w) {
      if (xpt.toLowerCase().indexOf(w) !== -1) ok(x.indexOf(MANTER[w]) !== -1, rotulo + ' em hi devia dizer «' + MANTER[w] + '» (transcrição de «' + w + '»): ' + x);
    });
    // O «dia grande» das festas é «मुख्य दिन» (nunca «बड़ा दिन», que é o Natal).
    if (/dias? grandes?/i.test(xpt)) ok(x.indexOf('मुख्य दिन') !== -1, rotulo + ' em hi: o «dia grande» diz-se «मुख्य दिन»: ' + x);
    // Os séculos em romano, como em pt: onde pt diz «século XIX», hi diz «XIX सदी».
    (xpt.match(/século (X[XVI]*)/g) || []).forEach(function (m) { ok(x.indexOf(m.split(' ')[1] + ' सदी') !== -1, rotulo + ' em hi devia dizer «' + m.split(' ')[1] + ' सदी»: ' + x); });
  };
  // Festas: o bloco hi de cada festa tem exatamente a forma de pt (mesmas chaves, mesmas listas, mesma opção certa).
  const FESTAS = constDe('festas.js', 'FESTAS_STRINGS');
  const comparar = function (rotulo, xpt, x) {
    if (xpt !== null && typeof xpt === 'object') {
      ok(x !== null && typeof x === 'object' && Array.isArray(xpt) === Array.isArray(x), rotulo + ' em hi devia ter a mesma forma que pt');
      if (x === null || typeof x !== 'object') return;
      ok(Object.keys(x).join(',') === Object.keys(xpt).join(','), rotulo + ' em hi devia ter as mesmas chaves (e o mesmo número de itens), pela mesma ordem, que pt');
      Object.keys(xpt).forEach(function (k) { if (x[k] !== undefined) comparar(rotulo + '.' + k, xpt[k], x[k]); });
      return;
    }
    if (typeof xpt === 'number') { ok(x === xpt, rotulo + ' (opção certa) em hi devia ser igual à de pt'); return; }
    texto(rotulo, x, xpt);
  };
  Object.keys(FESTAS).forEach(function (festa) {
    ok(FESTAS[festa].hi !== undefined, 'a festa ' + festa + ' devia ter o bloco hi');
    if (FESTAS[festa].hi !== undefined) comparar('festa ' + festa, FESTAS[festa].pt, FESTAS[festa].hi);
    const linguas = Object.keys(FESTAS[festa]);
    ok(linguas.indexOf('hi') === linguas.indexOf('ru') + 1, 'a festa ' + festa + ': o bloco hi vem a seguir ao ru');
  });
  ok(Object.keys(FESTAS).length >= 8, 'devia haver pelo menos 8 festas');
  const nFestas = nTextos;
  ok(nFestas >= 300, 'as festas em hi deviam ter pelo menos 300 textos (têm ' + nFestas + ')');
  const festasHi = JSON.stringify(Object.keys(FESTAS).map(function (f) { return FESTAS[f].hi; }));
  ok(/Fygmo II/.test(festasHi) && /YoshiCat/.test(festasHi), 'as festas em hi deviam dizer «Fygmo II» e «YoshiCat»');
  ok(/फ़ार्म/.test(festasHi) && /आधी रात की मिस्सा/.test(festasHi) && /तीन राजाओं के दिन/.test(festasHi) && /फ़ावा/.test(festasHi) && /दोना लूर्दिश/.test(festasHi), 'termos das festas: फ़ार्म, आधी रात की मिस्सा, तीन राजाओं का दिन, फ़ावा, दोना लूर्दिश');
  ok(!palavraHi('गाय|गायें|गायों').test(festasHi), 'as festas em hi não falam de vacas (गाय): no presépio há um बैल e um गधा');
  // Caderno
  const CADERNO = constDe('caderno.js', 'CADERNO_PAGINAS');
  ok(CADERNO.length >= 15, 'o Caderno devia ter pelo menos 15 páginas');
  CADERNO.forEach(function (p) {
    ok(p.hi !== undefined, 'a página ' + p.id + ' do Caderno devia ter hi');
    if (!p.hi) return;
    ok(Object.keys(p.hi).join() === 'titulo,corpo', 'Caderno ' + p.id + ' em hi só tem titulo e corpo');
    texto('Caderno ' + p.id + ' título', p.hi.titulo, p.pt.titulo);
    texto('Caderno ' + p.id + ' corpo', p.hi.corpo, p.pt.corpo);
    ok(!/Fygmo2/.test(p.hi.corpo), 'Caderno ' + p.id + ' em hi: «Fygmo II», nunca «Fygmo2»');
    const ks = Object.keys(p);
    ok(ks.indexOf('hi') === ks.indexOf('ru') + 1, 'Caderno ' + p.id + ': hi vem a seguir ao ru');
  });
  ok(CADERNO.some(function (p) { return p.hi && /Fygmo II/.test(p.hi.corpo); }), 'o Caderno em hi devia dizer «Fygmo II»');
  // Estrada: todos os textos com fr têm hi, logo a seguir ao ru.
  const ctxEstrada = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(JS_DIR, 'estrada-dados.js'), 'utf8'), ctxEstrada);
  const estradaConst = function (n) { return vm.runInContext(n, ctxEstrada); };
  const nomes = (fs.readFileSync(path.join(JS_DIR, 'estrada-dados.js'), 'utf8').match(/^const [A-Z][A-Z0-9_]+(?= =)/gm) || []).map(function (m) { return m.slice(6); });
  let nFr = 0, nHi = 0;
  const andar = function (rotulo, no) {
    if (no === null || typeof no !== 'object') return;
    if (typeof no.fr === 'string') {
      nFr++;
      ok(typeof no.hi === 'string', rotulo + ' devia ter hi (tem fr)');
      if (typeof no.hi === 'string') {
        nHi++;
        texto('Estrada ' + rotulo, no.hi, no.pt);
        const ks = Object.keys(no);
        ok(ks.indexOf('hi') === ks.indexOf('ru') + 1, 'Estrada ' + rotulo + ': hi vem a seguir ao ru');
      }
    }
    Object.keys(no).forEach(function (k) { andar(rotulo + '.' + k, no[k]); });
  };
  nomes.forEach(function (n) { andar(n, estradaConst(n)); });
  ok(nFr >= 117 && nFr === nHi, 'a Estrada devia ter hi em todos os textos que têm fr (' + nHi + ' de ' + nFr + ')');
  const viz = estradaConst('ESTRADA_VIZINHOS');
  ok(viz.every(function (v) { return new RegExp('^(?:दोना|सेन्योर) [' + DEV + ']+$|^तुमाश$').test(v.nome.hi); }), 'os nomes dos vizinhos em hi: «दोना …», «सेन्योर …» ou só o nome (तुमाश): ' + viz.map(function (v) { return v.nome.hi; }).join(', '));
  ok(viz.every(function (v) { return (v.nome.pt.indexOf('Dona ') === 0) === (v.nome.hi.indexOf('दोना ') === 0) && (v.nome.pt.indexOf('Sr. ') === 0) === (v.nome.hi.indexOf('सेन्योर ') === 0); }), 'os vizinhos em hi: Dona = «दोना», Sr. = «सेन्योर», como em pt');
  ok(viz.some(function (v) { return v.nome.hi === 'सेन्योर ज़ुआकीं'; }) && viz.some(function (v) { return v.nome.hi === 'दोना लूर्दिश'; }), 'os vizinhos em hi: «सेन्योर ज़ुआकीं» e «दोना लूर्दिश» (os mesmos nomes das chaves e das festas)');
  const bens = {};
  estradaConst('ESTRADA_BENS').forEach(function (b) { bens[b.id] = b.nome.hi; });
  const BENS = { queijo_azeitao: 'अज़ेइताउँ का पनीर', sal_sado: 'सादु का नमक', mel_sesimbra: 'सेज़िंब्रा का शहद', choco_sado: 'सादु की कटलफ़िश', torta_azeitao: 'अज़ेइताउँ का रोल केक', pinhao_alcacer: 'आलकासेर के चिलगोज़े', arroz_sado: 'सादु का कारोलिनु चावल', cortica_montado: 'मोंतादु का कॉर्क', ervas_arrabida: 'अराबिदा की जड़ी-बूटियाँ', ostras_sado: 'सादु की सीपें', castelao_palmela: 'पालमेला की काश्तेलाउँ वाइन', peixe_espada_sesimbra: 'सेज़िंब्रा की काली तलवार-मछली', peixe_livramento: 'लिव्रामेंतु की मछली' };
  Object.keys(bens).forEach(function (id) { ok(BENS[id] === undefined || bens[id] === BENS[id], 'termo do glossário: o bem ' + id + ' em hi é «' + BENS[id] + '» (está «' + bens[id] + '»)'); });
  ok(Object.keys(bens).filter(function (id) { return BENS[id] !== undefined; }).length === 13, 'os 13 bens da Estrada deviam ter os nomes do glossário (ids: ' + Object.keys(bens).join(', ') + ')');
  // As falas «geral» do pedido (sem personagem): «आपके पास … है?», sem verbo com género.
  const pedido = estradaConst('ESTRADA_PEDIDO_FALAS').bagaceira.texto.hi;
  ok(/बागासेइरा/.test(pedido) && !/(?:ूँगा|ूँगी|ता हूँ|ती हूँ)(?![ऀ-ॣ०-ॿ])/.test(pedido), 'o pedido da bagaceira em hi diz «बागासेइरा», sem verbo com género');
})();

if (falhas > 0) { console.log('\n' + falhas + ' falha(s).'); process.exit(1); }
console.log('OK: o hindi (partes 1 e 2) está traduzido e ' + (ativa ? 'ligado' : 'escondido') + ' (LINGUA_HI_ATIVA = ' + ativa + ').');
