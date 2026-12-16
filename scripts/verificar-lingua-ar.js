#!/usr/bin/env node
// Árabe (ar). Parte 0: o LAYOUT RTL. Parte 1: a BASE, DESLIGADA (LINGUA_AR_ATIVA = false). Parte 2 de 5: os TEXTOS BASE
// (TRANSLATIONS.ar, Proteger, capítulos, visitas, encomendas), ainda desligados.
// Parte 3 de 5 (h abaixo): festas (FESTAS_STRINGS.*.ar com a forma do pt: chaves, listas, opção certa), Estrada (ar em cada
//    texto de js/estrada-dados.js) e Caderno (as 15 páginas), com as regras de cada texto; Consoada, Bolo-Rei… com a transcrição
//    do glossário; nomes latinos do pt presentes no ar (textos alternativos incluídos); «Voltar» com ➡ e nunca ⬅ nos textos ar;
//    a seta do balão de fala espelhada em RTL; fStr(), estradaTexto() e o Caderno isolam os nomes latinos só em árabe.
// Parte 5 de 5 (j abaixo, e a/d): o árabe LIGADO (LINGUA_AR_ATIVA = true): o botão «العربية» aparece (12 botões de língua, todos visíveis com o russo e o hindi ligados), 'ar'
//    escolhe-se (selecionarLingua/setLanguage), <html lang="ar" dir="rtl"> e de volta a ltr com o lang certo; um save com 'ar'
//    lê-se em árabe; numa cópia com a constante a false volta a desligar-se. ENCYCLOPEDIA_ENTRIES.ar (34 entradas, mesmos ids e
//    campos de pt) e dados/enciclopedia.js com ar, com as regras de cada texto, os números, séculos e transcrições; a Enciclopédia,
//    o verso da rima e a prova no ecrã em árabe (nomes latinos isolados ao mostrar); as 12 rimas em ar (a certa rima com a linha1,
//    as erradas não); o coalho «المنفحة»; e, no fim, nenhum texto do jogo com ind fica sem ar (AR_COMPLETO_VERBOSO=1 lista-os).
// Parte 4 de 5 (i abaixo): dados/ (visitas, níveis, histórias, capítulos, objetivos, palavras, provas; a Enciclopédia e as rimas
//    são da parte 5): ar onde há ind, com as regras de cada texto; os números do pt; séculos em romano (também na Estrada); as
//    palavras portuguesas transcritas como no glossário; níveis «موسكاتيل X»; objetivos com nome de ação e só o número do alvo;
//    capítulos «اكتشاف 3 قصص عن X في الموسوعة.»; palavras sem repetir a palavra; provas sem números, tempo, Fygmo nem cor (só a
//    linha que ensina diz a sua); o jogo guarda o ar (palavras, provas, objetivos), mostra-o isolado e recusa o ar mau.
// Parte 2 (g abaixo): TRANSLATIONS.ar com as chaves todas do pt, pela mesma ordem; os mesmos {marcadores} e os mesmos símbolos e
//    emojis do pt; sem «Fygmo 2», sem algarismos árabes-índicos (\u0660-\u0669, \u06f0-\u06f9), sem «grappa», sem harakat nem tatweel, sem FSI/PDI
//    escritos à mão, e com letras árabes. O mesmo para os dicionários ar do Proteger, dos capítulos, das visitas e das
//    encomendas. Ao MOSTRAR em árabe (t(), textoNaLingua(), juntarComReserva(), falas das visitas e encomendas) os nomes
//    latinos (YoshiCat, Fygmo II, Fygmos, Fygmo, Chizo) saem isolados com FSI/PDI; nas outras línguas os textos saem intactos.
// Parte 1 (d, e, f abaixo; d passou a «ligado» na parte 5):
// d) (parte 1) LINGUA_AR_ATIVA era uma constante false; 'ar' é recusado (linguaDisponivel, setLanguage, selecionarLingua, um save com 'ar'
//    lê-se como português sem ser reposto); o botão «العربية» existe, nasce escondido e o ecrã Escolher Língua esconde-o.
//    Numa cópia de js/ com a constante a true, o árabe escolhe-se: <html lang="ar" dir="rtl">,
//    o botão aparece e as datas saem em 'ar-u-nu-latn' (algarismos ocidentais, calendário gregoriano, «يناير»); sem
//    TRANSLATIONS.ar continua recusado mesmo com a constante a true. Nada no jogo usa ar-SA.
// e) a fonte: @font-face 'Baloo Bhaijaan 2' com unicode-range árabe (cobre as letras árabes, não as latinas), ficheiro em
//    assets/fontes/; :lang(ar) com a Baloo Bhaijaan 2 primeiro e a Noto Sans Arabic do sistema como reserva, e letter-spacing 0;
//    sem pré-carregamento (as outras fontes também não o têm). O woff2 e a licença (LICENSE-BalooBhaijaan2-OFL.txt) andam
//    juntos: ou estão os dois, ou nenhum. Já estão lá (FONTE_AR_OBRIGATORIA = true): se faltarem, o teste falha.
// f) isolarBidi() e isolarNomesLatinos() (js/i18n.js): FSI/PDI à volta de YoshiCat, Fygmo II, Fygmos, Fygmo, só nomes inteiros,
//    sem isolar duas vezes; ainda não aplicadas a nenhum texto.
// a) js/i18n.js: RTL_LINGUAS = ['ar']; applyTranslations() põe <html dir="rtl"> com uma língua de RTL_LINGUAS e dir="ltr" com
//    as outras, e trocar de língua volta a pôr ltr; o árabe continua desligado (linguaDisponivel('ar') === false).
// b) index.html: o CSS usa propriedades lógicas. Não há text-align: left, nem margin/padding-left/right, nem margin/padding em
//    forma curta com os lados esquerdo e direito diferentes; cada left:/right: físico que sobra é uma das EXCEÇÕES abaixo
//    (centrados com translateX(-50%), simétricos left:0 + right:0, ou a garrafa sobre a fotografia). Setas das pastilhas
//    espelhadas em RTL, esbatidos trocados, barris a deslizar para o outro lado, e :lang(ar) com letter-spacing 0 e mais
//    entrelinha. Sem fontes novas nesta parte.
// c) js/main.js (fila de pastilhas) num ambiente simulado com scrollLeft à maneira dos browsers em RTL (0 no princípio,
//    negativo para o fim): as setas do princípio/fim aparecem nos sítios certos, a seta desliza para o lado certo, a posição
//    guardada e reposta é a mesma, e em LTR fica tudo como antes.
// Só lê; não altera nada. Uso: node scripts/verificar-lingua-ar.js
// JS_DIR=pasta  INDEX_HTML=ficheiro  DADOS_DIR=pasta  corre sobre outra versão (para provar que o teste apanha o que se estraga).
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { abrirJogo } = require('./_jogo-vm');

const RAIZ = path.join(__dirname, '..');
const JS_DIR = process.env.JS_DIR || path.join(RAIZ, 'js');
const INDEX_HTML = process.env.INDEX_HTML || path.join(RAIZ, 'index.html');
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

// ---------------------------------------------------------------- a) dir no <html>
const jogo = abrirJogo({ jsDir: JS_DIR });
const ev = jogo.ev;
ok(JSON.stringify(ev('RTL_LINGUAS')) === '["ar"]', 'RTL_LINGUAS devia ser [\'ar\'] (js/i18n.js)');
ok(ev('linguaDisponivel("ar")') === true, 'parte 5: o árabe está LIGADO (linguaDisponivel("ar") === true)');
ev('document.documentElement = { lang: "", dir: "" }');
ev('applyTranslations()');
ok(ev('document.documentElement.dir') === 'ltr', 'em português o <html> devia ficar com dir="ltr"');
ev('setLanguage("ar")');
ok(ev('currentLang') === 'ar' && ev('state.lang') === 'ar', 'setLanguage("ar") escolhe o árabe e guarda-o');
ok(ev('document.documentElement.dir') === 'rtl', 'com o árabe o <html> devia ficar com dir="rtl"');
ok(ev('document.documentElement.lang') === 'ar', 'com o árabe o <html lang> devia ser ar');
['pt', 'ptbr', 'en', 'es', 'fr', 'de', 'it', 'uk', 'ind'].forEach(function (l) {
  ev('setLanguage("ar"); setLanguage("' + l + '")');
  const langHtml = l === 'ptbr' ? 'pt-BR' : (l === 'ind' ? 'id' : l);
  ok(ev('document.documentElement.dir') === 'ltr' && ev('document.documentElement.lang') === langHtml && ev('currentLang') === l, 'ao trocar de ar para ' + l + ' o <html> devia voltar a dir="ltr" e lang="' + langHtml + '"');
});
ok(ev('direcaoDaLingua("ar")') === 'rtl' && ev('["pt", "ptbr", "en", "es", "fr", "de", "it", "uk", "ind"].every(function (l) { return direcaoDaLingua(l) === "ltr"; })'), 'direcaoDaLingua: rtl só para ar, ltr para as outras 9 línguas');
ev('setLanguage("pt")');

// ---------------------------------------------------------------- d) a base do árabe, LIGADA (parte 5)
const os = require('os');
const FONTE_AR_OBRIGATORIA = true; // o woff2 e a licença da Baloo Bhaijaan 2 já estão em assets/fontes/: se faltarem, o teste falha
const htmlBase = fs.readFileSync(INDEX_HTML, 'utf8');
ok(ev('typeof LINGUA_AR_ATIVA') === 'boolean' && ev('LINGUA_AR_ATIVA') === true, 'LINGUA_AR_ATIVA devia ser uma constante true (parte 5: o árabe está LIGADO)');
ok(/\nconst LINGUA_AR_ATIVA = true;\n/.test(fs.readFileSync(path.join(JS_DIR, 'i18n.js'), 'utf8')), 'js/i18n.js devia ter a linha «const LINGUA_AR_ATIVA = true;»');
ok(ev('HTML_LANG_DO_IDIOMA.ar') === 'ar', 'HTML_LANG_DO_IDIOMA.ar devia ser ar');
ok(ev('LOCALE_DO_IDIOMA.ar') === 'ar-u-nu-latn', 'o locale do árabe devia ser ar-u-nu-latn (algarismos ocidentais, calendário gregoriano)');
ok(ev('new Intl.DateTimeFormat(LOCALE_DO_IDIOMA.ar).resolvedOptions().calendar') === 'gregory', 'ar-u-nu-latn dá o calendário gregoriano');
ok(ev('new Intl.DateTimeFormat(LOCALE_DO_IDIOMA.ar).resolvedOptions().numberingSystem') === 'latn', 'ar-u-nu-latn dá os algarismos ocidentais');
ok(ev('new Date(Date.UTC(2026, 0, 15)).toLocaleDateString(LOCALE_DO_IDIOMA.ar, { month: "long", timeZone: "UTC" })') === 'يناير', 'ar-u-nu-latn dá os meses em árabe («يناير»)');
ok(/^[0-9‏\/]+$/.test(ev('new Date(Date.UTC(2026, 0, 15)).toLocaleDateString(LOCALE_DO_IDIOMA.ar, { timeZone: "UTC" })')), 'as datas em ar-u-nu-latn só têm algarismos ocidentais (sem ٠١٢…)');
fs.readdirSync(JS_DIR).filter(function (f) { return /\.js$/.test(f); }).forEach(function (f) {
  ok(!/['"`]ar-SA/.test(fs.readFileSync(path.join(JS_DIR, f), 'utf8')), 'js/' + f + ' não pode usar o locale ar-SA (calendário hijri)');
});
ok(ev('typeof TRANSLATIONS.ar') === 'object', 'há textos em árabe (TRANSLATIONS.ar)');
(function () {
  const botao = htmlBase.match(/<button[^>]*id="btn-lingua-ar"[^>]*>([^<]*)<\/button>/);
  ok(botao !== null, 'o index.html devia ter o botão «العربية» (btn-lingua-ar) no ecrã Escolher Língua');
  ok(botao && /\shidden[\s>=]/.test(botao[0]) && /selecionarLingua\('ar'\)/.test(botao[0]) && /lang="ar"/.test(botao[0]) && botao[1] === 'العربية', 'o botão do árabe nasce escondido no html, como os das outras línguas opcionais (o ecrã mostra-o), chama selecionarLingua(\'ar\'), tem lang="ar" e diz «العربية»');
  ok(botao && !/data-i18n=/.test(botao[0]), 'o botão do árabe não tem data-i18n (o nome da língua é igual em todas; sem chave, applyTranslations() não lhe mexe)');
  ok((htmlBase.match(/selecionarLingua\('/g) || []).length === 12, 'o ecrã Escolher Língua tem 12 botões de língua (pt, ptbr, en, es, fr, de, it, uk, ind, ar, ru e hi)');
})();
// Ligado: o ecrã mostra os 12 botões; escolher «العربية» muda a língua (rtl); um save com 'ar' lê-se em árabe.
(function () {
  const g = abrirJogo({ jsDir: JS_DIR, estadoGuardado: JSON.stringify({ lang: 'pt' }) });
  g.ev('document.documentElement = { lang: "", dir: "" }');
  g.ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');
  const opcionais = ['ptbr', 'fr', 'de', 'it', 'uk', 'ind', 'ar', 'ru', 'hi'];
  opcionais.forEach(function (l) { g.ev('document.getElementById("btn-lingua-' + l + '").hidden = true'); });
  g.ev('renderLinguaScreen()');
  const escondidos = opcionais.filter(function (l) { return g.ev('document.getElementById("btn-lingua-' + l + '").hidden') !== false; });
  const fixos = (htmlBase.match(/<button[^>]*selecionarLingua\('[a-z]+'\)[^>]*>/g) || []).filter(function (b) { return !/\shidden[\s>=]/.test(b); }).length;
  ok(escondidos.length === 0 && fixos + opcionais.length === 12, 'ligado: o ecrã Escolher Língua mostra os 12 botões (os 3 sempre visíveis e as 9 opcionais ligadas, com o hindi); escondidos: ' + escondidos.join(', '));
  g.ev('selecionarLingua("ar")');
  ok(g.ev('currentLang') === 'ar' && g.ev('state.lang') === 'ar' && g.ev('__irPara') === 'home', 'ligado: escolher «العربية» (selecionarLingua("ar")) muda a língua para ar, guarda-a e volta ao início');
  ok(g.ev('document.documentElement.lang') === 'ar' && g.ev('document.documentElement.dir') === 'rtl', 'ligado: <html lang="ar" dir="rtl">');
  ok(g.ev('localeAtual()') === 'ar-u-nu-latn', 'ligado: localeAtual() é ar-u-nu-latn');
  ok(g.ev('t("home.title")') === g.ev('isolarNomesLatinos(TRANSLATIONS.ar["home.title"])') && g.ev('t("home.title")').indexOf('⁨YoshiCat⁩') !== -1, 'ligado: t() em árabe mostra o texto de TRANSLATIONS.ar com YoshiCat isolado');
  g.ev('selecionarLingua("en")');
  ok(g.ev('currentLang') === 'en' && g.ev('document.documentElement.lang') === 'en' && g.ev('document.documentElement.dir') === 'ltr', 'ligado: trocar de ar para en repõe lang="en" dir="ltr"');
  const g2 = abrirJogo({ jsDir: JS_DIR, estadoGuardado: JSON.stringify({ lang: 'ar' }) });
  g2.ev('document.documentElement = { lang: "", dir: "" }; applyTranslations()');
  ok(g2.ev('currentLang') === 'ar' && g2.ev('state.lang') === 'ar' && g2.ev('document.documentElement.dir') === 'rtl' && g2.ev('document.documentElement.lang') === 'ar', 'ligado: um save com lang "ar" lê-se em árabe (já não como português), com <html lang="ar" dir="rtl">');
})();
// Numa cópia de js/ com a constante a false o árabe volta a desligar-se; com a constante a true mas sem TRANSLATIONS.ar continua recusado.
(function () {
  const copia = function (valor) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ar-js-'));
    fs.readdirSync(JS_DIR).forEach(function (f) {
      if (!/\.js$/.test(f)) return;
      let s = fs.readFileSync(path.join(JS_DIR, f), 'utf8');
      if (f === 'i18n.js') s = s.replace(/const LINGUA_AR_ATIVA = (false|true);/, 'const LINGUA_AR_ATIVA = ' + valor + ';');
      fs.writeFileSync(path.join(dir, f), s);
    });
    return dir;
  };
  const desl = copia('false');
  try {
    const g = abrirJogo({ jsDir: desl, estadoGuardado: JSON.stringify({ lang: 'ar' }) });
    g.ev('document.documentElement = { lang: "", dir: "" }');
    g.ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');
    ok(g.ev('currentLang') === 'pt' && g.ev('state.lang') === 'ar', 'desligado (cópia): um save com lang "ar" lê-se como português, sem ser reposto');
    g.ev('document.getElementById("btn-lingua-ar").hidden = false; renderLinguaScreen()');
    ok(g.ev('document.getElementById("btn-lingua-ar").hidden') === true, 'desligado (cópia): o ecrã Escolher Língua esconde o botão «العربية»');
    g.ev('selecionarLingua("ar")');
    ok(g.ev('currentLang') === 'pt' && g.ev('__irPara') === null, 'desligado (cópia): selecionarLingua("ar") é ignorado');
    g.ev('setLanguage("ar")');
    ok(g.ev('currentLang') === 'pt', 'desligado (cópia): setLanguage("ar") é ignorado');
  } finally {
    fs.rmSync(desl, { recursive: true, force: true });
  }
  const lig = copia('true');
  try {
    const g = abrirJogo({ jsDir: lig, estadoGuardado: JSON.stringify({ lang: 'pt' }) });
    g.ev('delete TRANSLATIONS.ar');
    ok(g.ev('linguaDisponivel("ar")') === false, 'ligado mas sem TRANSLATIONS.ar: o árabe continua recusado');
    g.ev('renderLinguaScreen()');
    ok(g.ev('document.getElementById("btn-lingua-ar").hidden') === true, 'ligado mas sem TRANSLATIONS.ar: o botão continua escondido');
  } finally {
    fs.rmSync(lig, { recursive: true, force: true });
  }
})();

// O glossário (esqueleto da parte 1): existe, com as regras de base.
(function () {
  const g = path.join(RAIZ, 'mestre', 'GLOSSARIO-AR.md');
  ok(fs.existsSync(g), 'devia existir mestre/GLOSSARIO-AR.md');
  const txt = fs.existsSync(g) ? fs.readFileSync(g, 'utf8') : '';
  ok(/## Regras/.test(txt) && /ar-u-nu-latn/.test(txt) && /[Nn]unca «grappa»/.test(txt) && /isolarNomesLatinos/.test(txt) && /padrão moderno/.test(txt) && /Algarismos ocidentais/.test(txt), 'o glossário devia ter as regras: árabe padrão moderno, algarismos ocidentais (ar-u-nu-latn), nomes latinos isolados, nunca «grappa»');
})();

// ---------------------------------------------------------------- f) nomes latinos isolados com FSI/PDI
ok(ev('BIDI_FSI') === '\u2068' && ev('BIDI_PDI') === '\u2069', 'BIDI_FSI/BIDI_PDI deviam ser U+2068 e U+2069');
ok(ev('isolarBidi("YoshiCat")') === '\u2068YoshiCat\u2069', 'isolarBidi("YoshiCat") devia dar FSI YoshiCat PDI');
ok(ev('isolarBidi(isolarBidi("YoshiCat"))') === '\u2068YoshiCat\u2069' && ev('isolarBidi("")') === '', 'isolarBidi não isola duas vezes nem isola o vazio');
ok(ev('isolarNomesLatinos("قال YoshiCat: Fygmo II!")') === 'قال \u2068YoshiCat\u2069: \u2068Fygmo II\u2069!', 'isolarNomesLatinos isola YoshiCat e Fygmo II inteiros (com a pontuação de fora)');
ok(ev('isolarNomesLatinos("Fygmos و Fygmo")') === '\u2068Fygmos\u2069 و \u2068Fygmo\u2069', 'isolarNomesLatinos: «Fygmos» e «Fygmo» são nomes inteiros diferentes');
ok(ev('isolarNomesLatinos("YoshiCatty FygmoX")') === 'YoshiCatty FygmoX', 'isolarNomesLatinos não mexe em nomes dentro de outra palavra latina');
ok(ev('(function () { const a = isolarNomesLatinos("YoshiCat و Fygmo II"); return isolarNomesLatinos(a) === a; })()'), 'isolarNomesLatinos não isola duas vezes');
ok(ev('isolarNomesLatinos("Chizo", ["Chizo"])') === '\u2068Chizo\u2069', 'isolarNomesLatinos aceita outra lista de nomes');
ok(ev('JSON.stringify(Object.keys(TRANSLATIONS).map(function (l) { return JSON.stringify(TRANSLATIONS[l]); }).filter(function (x) { return /[\u2068\u2069]/.test(x); }))') === '[]', 'os TRANSLATIONS não têm FSI/PDI escritos à mão (o isolamento faz-se só ao mostrar)');
ok(JSON.stringify(ev('NOMES_LATINOS_ISOLAR')) === '["YoshiCat","Fygmo II","Fygmos","Fygmo","Chizo"]', 'NOMES_LATINOS_ISOLAR devia ser YoshiCat, Fygmo II, Fygmos, Fygmo, Chizo');

// ---------------------------------------------------------------- g) parte 2: os textos base em árabe
// Regras de cada texto árabe comparado com o português: os mesmos {marcadores}, os mesmos símbolos e emojis, letras árabes,
// e nada do que o glossário proíbe.
const MARCADORES = function (x) { return (String(x).match(/\{[A-Za-z0-9_]+\}/g) || []).sort().join(' '); };
const SIMBOLOS = function (x) { return (String(x).replace(/⬅/g, '➡').match(/[—·×…+%«»➡]|\p{Extended_Pictographic}/gu) || []).sort().join(' '); }; // ⬅ do pt = ➡ em árabe (RTL)
function regrasDoTexto(onde, pt, ar) {
  if (typeof ar !== 'string' || ar.trim() === '') { ok(false, onde + ': falta o texto em árabe'); return; }
  ok(MARCADORES(ar) === MARCADORES(pt), onde + ': os {marcadores} deviam ser os do português (' + MARCADORES(pt) + '), deu ' + MARCADORES(ar));
  ok(SIMBOLOS(ar) === SIMBOLOS(pt), onde + ': os símbolos e emojis deviam ser os do português (' + SIMBOLOS(pt) + '), deu ' + SIMBOLOS(ar));
  ok(!/Fygmo 2/.test(ar), onde + ': «Fygmo 2» (é «Fygmo II»)');
  ok(!/[\u0660-\u0669\u06f0-\u06f9]/.test(ar), onde + ': algarismos árabes-índicos (usar 0-9)');
  ok(!/grappa|غراب[اب]|جراب[اب]/i.test(ar), onde + ': «grappa» (a aguardente é «العرق», a bagaceira «عرق التفل»)');
  ok(!/[\u064b-\u0652\u0670\u0640]/.test(ar), onde + ': harakat ou tatweel');
  ok(!/[\u2066-\u2069\u202a-\u202e\u200e\u200f]/.test(ar), onde + ': caracteres de direção escritos à mão (FSI/PDI/LRM/RLM…): o isolamento faz-se ao mostrar');
  ok(!/[\u0590-\u05ff]/.test(ar), onde + ': letras hebraicas');
  // Os nomes latinos do português ficam no árabe (também nos textos alternativos das imagens: «YoshiCat»).
  ['YoshiCat', 'Chizo', 'Fygmo II'].forEach(function (n) { if (pt.indexOf(n) !== -1) ok(ar.indexOf(n) !== -1, onde + ': o português diz «' + n + '», o árabe também devia dizer'); });
  // Com letras no português, o árabe tem letras árabes (só os nomes das línguas, com bandeira, ficam iguais ao português).
  if (/[A-Za-zÀ-ÿ]{2}/.test(String(pt).replace(/\{[A-Za-z0-9_]+\}/g, '')) && !(ar === pt && /^\p{Regional_Indicator}/u.test(pt))) ok(/[ء-ي]/.test(ar), onde + ': sem letras árabes');
}
// Percorre um dicionário pt e o ar ao mesmo tempo: as mesmas chaves (pela mesma ordem), listas do mesmo tamanho, funções.
function compararDicionario(onde, pt, ar) {
  if (typeof pt === 'string') { regrasDoTexto(onde, pt, ar); return; }
  if (typeof pt === 'function') {
    ok(typeof ar === 'function' && ar.length === pt.length, onde + ': devia ser uma função com ' + pt.length + ' argumento(s), como no português');
    if (typeof ar === 'function') { const arg = '\u0640X'.slice(1); regrasDoTexto(onde + '(…)', pt.apply(null, [arg, arg, arg]), ar.apply(null, [arg, arg, arg])); }
    return;
  }
  if (Array.isArray(pt)) {
    ok(Array.isArray(ar) && ar.length === pt.length, onde + ': devia ser uma lista com ' + pt.length + ' textos');
    if (Array.isArray(ar)) pt.forEach(function (v, i) { compararDicionario(onde + '[' + i + ']', v, ar[i]); });
    return;
  }
  if (pt && typeof pt === 'object') {
    ok(ar && typeof ar === 'object' && Object.keys(ar).join() === Object.keys(pt).join(), onde + ': devia ter as chaves do português, pela mesma ordem');
    if (ar && typeof ar === 'object') Object.keys(pt).forEach(function (k) { compararDicionario(onde + '.' + k, pt[k], ar[k]); });
    return;
  }
  ok(ar === pt, onde + ': devia ser igual ao português (' + pt + ')');
}
(function () {
  const g = abrirJogo({ jsDir: JS_DIR });
  // O _jogo-vm não carrega o Proteger nem as encomendas: carregam-se aqui, no mesmo ambiente.
  ['proteger.js', 'encomendas.js'].forEach(function (f) { g.ev(fs.readFileSync(path.join(JS_DIR, f), 'utf8')); });
  const pt = g.ev('TRANSLATIONS.pt'), ar = g.ev('TRANSLATIONS.ar') || {};
  const chavesPt = Object.keys(pt), chavesAr = Object.keys(ar);
  const faltam = chavesPt.filter(function (k) { return !(k in ar); }), sobram = chavesAr.filter(function (k) { return !(k in pt); });
  ok(faltam.length === 0, 'TRANSLATIONS.ar: faltam ' + faltam.length + ' chave(s) do português: ' + faltam.slice(0, 8).join(', '));
  ok(sobram.length === 0, 'TRANSLATIONS.ar: chaves que o português não tem: ' + sobram.slice(0, 8).join(', '));
  ok(chavesAr.join('\n') === chavesPt.join('\n'), 'TRANSLATIONS.ar devia ter as chaves pela mesma ordem do português');
  ok(chavesPt.length >= 600, '(o teste devia ver as centenas de chaves do português; viu ' + chavesPt.length + ')');
  chavesPt.forEach(function (k) { if (k in ar) regrasDoTexto('TRANSLATIONS.ar[\'' + k + '\']', pt[k], ar[k]); });
  const fonte = fs.readFileSync(path.join(JS_DIR, 'i18n.js'), 'utf8');
  ok(!/[\u2066-\u2069]/.test(fonte), 'js/i18n.js não pode ter FSI/PDI escritos à mão (usar BIDI_FSI/BIDI_PDI)');

  // Os outros dicionários desta parte: Proteger, capítulos, visitas, encomendas.
  compararDicionario('PROTEGER_STRINGS.ar', g.ev('PROTEGER_STRINGS.pt'), g.ev('PROTEGER_STRINGS.ar'));
  compararDicionario('CAPITULOS_STRINGS.ar', g.ev('CAPITULOS_STRINGS.pt'), g.ev('CAPITULOS_STRINGS.ar'));
  g.ev('VISITAS_PERSONAGENS').forEach(function (p) {
    compararDicionario('VISITAS_PERSONAGENS ' + p.id + '.nome', p.nome.pt, p.nome.ar);
    compararDicionario('VISITAS_PERSONAGENS ' + p.id + '.papel', p.papel.pt, p.papel.ar);
  });
  ok(g.ev('VISITAS_TEXTO_POR_ESCREVER.ar') === g.ev('VISITAS_POR_ESCREVER'), 'VISITAS_TEXTO_POR_ESCREVER devia ter ar');
  // Só as visitas de js/visitas.js: as de dados/visitas.js (dados) traduzem-se numa parte seguinte.
  const visitasJs = fs.readFileSync(path.join(JS_DIR, 'visitas.js'), 'utf8');
  const visitasVistas = g.ev('VISITAS').filter(function (v) { return visitasJs.indexOf("id: '" + v.id + "'") !== -1; });
  ok(visitasVistas.length >= 12, '(o teste devia ver as 12 visitas de js/visitas.js; viu ' + visitasVistas.length + ')');
  visitasVistas.forEach(function (v) {
    if (v.texto.pt === g.ev('VISITAS_POR_ESCREVER')) return;
    compararDicionario('VISITAS ' + v.id + '.texto', v.texto.pt, v.texto.ar);
  });
  ['VISITAS_BAGACEIRA_FALAS', 'ENCOMENDAS_FALAS_PEDIDO', 'ENCOMENDAS_FALAS_OBRIGADO'].forEach(function (nome) {
    const d = g.ev(nome);
    Object.keys(d).forEach(function (k) { compararDicionario(nome + '.' + k, d[k].pt, d[k].ar); });
  });
  ['proteger', 'capitulos', 'visitas', 'encomendas'].forEach(function (f) {
    ok(!/[\u2066-\u2069]/.test(fs.readFileSync(path.join(JS_DIR, f + '.js'), 'utf8')), 'js/' + f + '.js não pode ter FSI/PDI escritos à mão');
  });

  // Ao mostrar: em árabe os nomes latinos saem isolados; nas outras línguas os textos saem como estão no dicionário.
  const F = '\u2068', P = '\u2069';
  g.ev('currentLang = "ar"');
  const comNome = chavesPt.filter(function (k) { return /YoshiCat|Fygmo|Chizo/.test(ar[k]); });
  ok(comNome.length > 0, '(o teste devia encontrar textos árabes com YoshiCat/Fygmo/Chizo)');
  comNome.forEach(function (k) {
    const mostrado = g.ev('t(' + JSON.stringify(k) + ')');
    ok(mostrado === g.ev('isolarNomesLatinos(TRANSLATIONS.ar[' + JSON.stringify(k) + '])') && mostrado.indexOf(F) !== -1, 't(\'' + k + '\') em árabe devia mostrar os nomes latinos isolados com FSI/PDI');
    ok(mostrado.replace(/[\u2068\u2069]/g, '') === ar[k], 't(\'' + k + '\') em árabe: tirando o FSI/PDI, o texto é o de TRANSLATIONS.ar');
  });
  ok(g.ev('t("chave.que.nao.existe")') === 'chave.que.nao.existe', 't() em árabe com uma chave que não existe devolve a chave');
  ok(g.ev('textoNaLingua({ pt: "Fygmo", ar: "قال Fygmo II!" })') === 'قال ' + F + 'Fygmo II' + P + '!', 'textoNaLingua() em árabe isola os nomes latinos');
  ok(g.ev('visitaFalaDe({ personagem: "valentim", texto: { pt: "x", ar: "قال YoshiCat." } }).texto') === 'قال ' + F + 'YoshiCat' + P + '.', 'as falas das visitas em árabe isolam os nomes latinos');
  ok(g.ev('encomendaFala({ geral: { pt: "x", ar: "Chizo؟" } }, "geral")') === F + 'Chizo' + P + '؟', 'as falas das encomendas em árabe isolam os nomes latinos');
  const prot = JSON.stringify(g.ev('pStr()'));
  ok(prot.indexOf(F + 'Fygmo') !== -1 && prot.indexOf(F + F) === -1, 'o Proteger em árabe (pStr) mostra os nomes latinos isolados, sem isolar duas vezes');
  ok(g.ev('pStr() === pStr()'), 'o Proteger em árabe devolve sempre o mesmo objeto (sem refazer o isolamento a cada chamada)');
  ok(g.ev('typeof pStr().iscoFala') !== 'function' || g.ev('pStr().iscoFala("Fygmo")').indexOf(F + 'Fygmo' + P) !== -1, 'as funções do Proteger em árabe isolam o que devolvem');
  ok(g.ev('JSON.stringify(PROTEGER_STRINGS.ar)').indexOf(F) === -1, 'o isolamento ao mostrar não altera o dicionário do Proteger');
  ['pt', 'ptbr', 'en', 'es', 'fr', 'de', 'it', 'uk', 'ind'].forEach(function (l) {
    g.ev('currentLang = "' + l + '"');
    const d = g.ev('TRANSLATIONS.' + l) || {};
    const mudou = chavesPt.filter(function (k) { const v = g.ev('t(' + JSON.stringify(k) + ')'); return v !== (k in d ? d[k] : pt[k]) || /[\u2068\u2069]/.test(v); });
    ok(mudou.length === 0, l + ': t() devia devolver os textos tal e qual (sem FSI/PDI): ' + mudou.slice(0, 5).join(', '));
    ok(g.ev('JSON.stringify(pStr())').indexOf(F) === -1 && g.ev('JSON.stringify(cStr("ui"))').indexOf(F) === -1, l + ': o Proteger e os capítulos sem FSI/PDI');
    ok(g.ev('textoNaLingua({ pt: "Fygmo II", ' + l + ': "Fygmo II" })') === 'Fygmo II', l + ': textoNaLingua() sem FSI/PDI');
  });
  g.ev('currentLang = "pt"');
})();

// O glossário decidido na parte 2.
(function () {
  const txt = fs.readFileSync(path.join(RAIZ, 'mestre', 'GLOSSARIO-AR.md'), 'utf8');
  ok(/Tratamento do jogador \(decidido\)/.test(txt) && /Plural e número \(decidido\)/.test(txt) && /Aguardente \(decidido\)/.test(txt) && /Nomes portugueses \(decidido\)/.test(txt), 'o glossário devia ter decididos: tratamento do jogador, plural com {n}, aguardente e nomes portugueses');
  ['Vinha', 'Adega', 'Cave', 'Lagar', 'Alambique', 'Reputação', 'Conhecimento', 'Garrafa', 'Encomenda', 'bagaceira', 'Sr. Valentim', 'Marisa', 'Dr. Henrique', 'Quinta do Moscatel', 'Chizo', 'Consoada', 'Jeropiga'].forEach(function (termo) {
    const linha = txt.split('\n').filter(function (l) { return l.indexOf('| ' + termo + ' |') === 0; })[0];
    ok(linha && !/a decidir/.test(linha), 'o glossário devia ter «' + termo + '» decidido');
  });
})();

// ---------------------------------------------------------------- h) parte 3: festas, Estrada e Caderno
// Os mesmos textos de cada ecrã em árabe, com as regras de regrasDoTexto(); as palavras portuguesas mantidas com a transcrição
// do glossário; a seta de «Voltar» para a direita (➡) e o isolamento dos nomes latinos ao mostrar.
const PALAVRAS_PT_AR = [
  [/consoada/i, 'كونسوادا'], [/bolo-rei/i, 'بولو ري'], [/folar/i, 'فولار'], [/manjerico/i, 'مانجيريكو'], [/sardinhada/i, 'ساردينيادا'],
  [/arraial/i, 'أرايال'], [/janeiras/i, 'جانيراس'], [/jeropiga/i, 'جيروبيغا'], [/rabanadas/i, 'رابانادا'], [/filhós/i, 'فيليوش'], [/água-pé/i, 'أغوا بي']
];
function palavrasPortuguesas(onde, pt, ar) {
  PALAVRAS_PT_AR.forEach(function (par) {
    if (par[0].test(pt)) ok(ar.indexOf(par[1]) !== -1, onde + ': a palavra portuguesa ' + par[0].source + ' escreve-se «' + par[1] + '» (glossário)');
  });
}
(function () {
  const g = abrirJogo({ jsDir: JS_DIR });
  ['festas.js', 'estrada-dados.js', 'estrada.js', 'caderno.js'].forEach(function (f) { g.ev(fs.readFileSync(path.join(JS_DIR, f), 'utf8')); });
  g.ev('function atualizarDialogo() {} function mostrarFalas() {}');
  const ptT = g.ev('TRANSLATIONS.pt'), arT = g.ev('TRANSLATIONS.ar') || {};

  // Setas: «Voltar» em RTL vai para a direita.
  const comSeta = Object.keys(ptT).filter(function (k) { return /⬅/.test(ptT[k]); });
  ok(comSeta.length >= 3, '(o teste devia ver as chaves de «Voltar» com ⬅: ' + comSeta.join(', ') + ')');
  comSeta.forEach(function (k) { ok(/^➡ /.test(arT[k] || '') && !/⬅/.test(arT[k]), 'TRANSLATIONS.ar[\'' + k + '\']: «Voltar» em árabe começa por ➡ (não ⬅)'); });
  Object.keys(arT).forEach(function (k) { ok(!/⬅/.test(arT[k]), 'TRANSLATIONS.ar[\'' + k + '\']: ⬅ num texto árabe (em RTL voltar é ➡)'); });
  ok(/\[dir="rtl"\] \.dialogue-next \{ transform: scaleX\(-1\); \}/.test(fs.readFileSync(INDEX_HTML, 'utf8')), 'em RTL a seta do balão de fala («há mais») devia espelhar-se: [dir="rtl"] .dialogue-next { transform: scaleX(-1); }');

  // Festas: as 8, com o bloco ar da mesma forma do pt (chaves, listas, opção certa).
  const F = g.ev('FESTAS_STRINGS');
  ok(Object.keys(F).length >= 8, '(o teste devia ver as 8 festas)');
  Object.keys(F).forEach(function (f) {
    compararDicionario('FESTAS_STRINGS.' + f + '.ar', F[f].pt, F[f].ar);
    ok(F[f].ar && Object.keys(F[f].ar).join() === Object.keys(F[f].fr).join(), 'FESTAS_STRINGS.' + f + '.ar: as mesmas chaves do fr');
    (function percorrer(pt, ar, onde) {
      if (typeof pt === 'string') { if (typeof ar === 'string') { palavrasPortuguesas(onde, pt, ar); ok(!/⬅/.test(ar), onde + ': ⬅ em árabe'); } return; }
      if (pt && typeof pt === 'object' && ar && typeof ar === 'object') Object.keys(pt).forEach(function (k) { percorrer(pt[k], ar[k], onde + '.' + k); });
    })(F[f].pt, F[f].ar, 'FESTAS_STRINGS.' + f + '.ar');
  });
  ['pt', 'fr', 'ind', 'uk'].forEach(function (l) { /* as outras línguas continuam com os blocos delas */ ok(Object.keys(F).every(function (f) { return F[f][l]; }), 'as festas continuam com ' + l); });

  // Estrada: cada texto { pt, ..., fr, ... } tem ar.
  const nomesEstrada = fs.readFileSync(path.join(JS_DIR, 'estrada-dados.js'), 'utf8').match(/^const (ESTRADA_\w+)/gm).map(function (x) { return x.slice(6); });
  const vistos = new Set();
  let textosEstrada = 0;
  (function walk(lista) {
    lista.forEach(function (par) {
      const v = par[0], onde = par[1];
      if (!v || typeof v !== 'object' || vistos.has(v)) return;
      vistos.add(v);
      if (typeof v.pt === 'string' && ('fr' in v || 'ind' in v)) {
        textosEstrada++;
        if (v.pt === g.ev('ESTRADA_POR_ESCREVER')) ok(v.ar === v.pt, onde + '.ar: «por escrever» como no português');
        else { regrasDoTexto(onde + '.ar', v.pt, v.ar); palavrasPortuguesas(onde + '.ar', v.pt, v.ar || ''); }
        return;
      }
      walk(Object.keys(v).map(function (k) { return [v[k], onde + '.' + (v[k] && v[k].id ? v[k].id : k)]; }));
    });
  })(nomesEstrada.map(function (n) { return [g.ev(n), n]; }));
  ok(textosEstrada >= 117, '(o teste devia ver os 117 textos da Estrada; viu ' + textosEstrada + ')');
  ['estrada-dados', 'festas', 'caderno', 'estrada'].forEach(function (f) {
    ok(!/[\u2066-\u2069]/.test(fs.readFileSync(path.join(JS_DIR, f + '.js'), 'utf8')), 'js/' + f + '.js não pode ter FSI/PDI escritos à mão');
  });

  // Caderno: as 15 páginas com ar { titulo, corpo }.
  const paginas = g.ev('CADERNO_PAGINAS');
  ok(paginas.length >= 15, '(o teste devia ver as 15 páginas do Caderno)');
  paginas.forEach(function (p) { compararDicionario('CADERNO_PAGINAS ' + p.id + '.ar', p.pt, p.ar); });

  // Ao mostrar em árabe: nomes latinos isolados nas festas, na Estrada e no Caderno; nas outras línguas, tal e qual.
  const F_ = '\u2068', P_ = '\u2069';
  g.ev('currentLang = "ar"');
  ok(g.ev('fStr("natal").consoadaSubtitulo') === g.ev('isolarNomesLatinos(FESTAS_STRINGS.natal.ar.consoadaSubtitulo)') && g.ev('fStr("natal").consoadaSubtitulo').indexOf(F_ + 'Fygmo II' + P_) !== -1, 'as festas em árabe (fStr) mostram os nomes latinos isolados');
  ok(g.ev('fStr("natal").consoadaCenas[0].correta') === F.natal.pt.consoadaCenas[0].correta, 'as festas em árabe: a opção certa é a do português');
  ok(g.ev('fStr("natal") === fStr("natal")'), 'as festas em árabe devolvem sempre o mesmo objeto (sem refazer o isolamento)');
  ok(g.ev('JSON.stringify(FESTAS_STRINGS.natal.ar)').indexOf(F_) === -1, 'o isolamento ao mostrar não altera FESTAS_STRINGS');
  ok(g.ev('estradaTexto({ pt: "x", ar: "قال Chizo!" })') === 'قال ' + F_ + 'Chizo' + P_ + '!', 'a Estrada em árabe (estradaTexto) isola os nomes latinos');
  g.ev('cadernoPaginasGanhas = function () { return CADERNO_PAGINAS.filter(function (p) { return p.id === "adega_rara"; }); }');
  g.ev('renderCaderno()');
  const cad = g.ev('document.getElementById("caderno-container").innerHTML');
  ok(cad.indexOf(F_ + 'YoshiCat' + P_) !== -1 && cad.indexOf(F_ + 'Fygmo' + P_) !== -1, 'o Caderno em árabe mostra o texto e o autor com os nomes latinos isolados');
  ok(cad.indexOf(paginas.filter(function (p) { return p.id === 'adega_rara'; })[0].ar.titulo) !== -1, 'o Caderno em árabe mostra o título árabe');
  ['pt', 'en', 'fr', 'uk', 'ind', 'ptbr'].forEach(function (l) {
    g.ev('currentLang = "' + l + '"');
    ok(g.ev('JSON.stringify(fStr("natal"))').indexOf(F_) === -1 && g.ev('estradaTexto({ pt: "Chizo", ' + l + ': "Chizo" })') === 'Chizo', l + ': festas e Estrada sem FSI/PDI');
    g.ev('renderCaderno()');
    ok(g.ev('document.getElementById("caderno-container").innerHTML').indexOf(F_) === -1, l + ': o Caderno sem FSI/PDI');
  });
  g.ev('currentLang = "pt"');
})();

// O glossário da parte 3.
(function () {
  const txt = fs.readFileSync(path.join(RAIZ, 'mestre', 'GLOSSARIO-AR.md'), 'utf8');
  ok(/## Regras da parte 3/.test(txt) && /➡/.test(txt), 'o glossário devia ter as regras da parte 3 (com a seta ➡ de «Voltar»)');
  ['Natal / Missa do Galo', 'Dia de Reis', 'fogueira', 'fava (no Bolo-Rei)', 'Tomás', '«Leva lá …, vizinho!»', 'choco', 'Dona X (vizinhas)'].forEach(function (termo) {
    const linha = txt.split('\n').filter(function (l) { return l.indexOf('| ' + termo + ' |') === 0; })[0];
    ok(linha && !/a decidir/.test(linha), 'o glossário devia ter «' + termo + '» decidido');
  });
})();

// ---------------------------------------------------------------- i) parte 4: os dados
// dados/ (menos a Enciclopédia e as rimas, que são da parte 5): onde há ind há ar, com as regras de cada texto; os números do pt;
// os séculos em romano; as palavras portuguesas com a transcrição do glossário; regras de cada tipo; as provas às cegas; o jogo
// aceita, guarda e mostra (isolado) o ar, e recusa uma prova ar com tempo ou cor.
const DADOS_DIR = process.env.DADOS_DIR || path.join(RAIZ, 'dados');
const LIMITE_AR = 'ء-ي';
const TEMPO_AR = new RegExp('(?:^|[^' + LIMITE_AR + '])[وف]?(?:لل|[بلك]?(?:ال)?)(?:(?:يوم|يوما|يومي|يومية|يوميا|[أا]يام|[أا]ياما|يومين|يومان|ساعة|ساعات|ساعتين|ساعتان|سنة|سنوات|سنين|سنتين|سنتان|سنوي|سنوية|سنويا|عام|عاما|[أا]عوام|[أا]عواما|عامين|عامان|شهر|شهرا|[أا]شهر|[أا]شهرا|شهور|شهورا|شهرين|شهران|شهري|شهرية|شهريا|[أا]سبوع|[أا]سبوعا|[أا]سابيع|[أا]سبوعين|[أا]سبوعان|[أا]سبوعي|[أا]سبوعية|[أا]سبوعيا)(?:ه|ها|هم|هما|هن|نا|ك|كم|ي)?|(?:ساعت|سنت)(?:ه|ها|هم|هما|هن|نا|ك|كم|ي))(?![' + LIMITE_AR + '])');
const COR_AR = { 1: new RegExp('(?:^|[^' + LIMITE_AR + '])[وف]?(?:لل|[بلك]?(?:ال)?)فتي(?:ة|ا)?(?![' + LIMITE_AR + '])'), 2: /ذهب/, 3: /كهرمان/, 4: /نحاس/ };
(function () {
  const TIPOS = ['visitas', 'niveis', 'historias', 'capitulos', 'objetivos', 'palavras', 'provas', 'enciclopedia'];
  const DADOS = {};
  TIPOS.forEach(function (t) {
    DADOS[t] = [];
    vm.runInNewContext(fs.readFileSync(path.join(DADOS_DIR, t + '.js'), 'utf8'), { dadosAcrescentar: function (x, e) { if (x === t) DADOS[t].push(e); } });
  });
  ok(DADOS.niveis.length >= 13 && DADOS.capitulos.length >= 13 && DADOS.palavras.length >= 54 && DADOS.visitas.length >= 5 && DADOS.objetivos.length >= 2 && DADOS.historias.length >= 13 && DADOS.provas.length >= 24, '(i) os ficheiros de dados/ deviam estar lidos');
  ok(ev('DADOS_LINGUAS_OPCIONAIS.indexOf("ar") !== -1'), '(i) ar devia ser língua opcional dos dados (DADOS_LINGUAS_OPCIONAIS)');
  TIPOS.forEach(function (t) {
    const src = fs.readFileSync(path.join(DADOS_DIR, t + '.js'), 'utf8');
    const a = (src.match(/\bind: '/g) || []).length, b = (src.match(/\bar: '/g) || []).length;
    ok(a > 0 && a === b, '(i) dados/' + t + '.js devia ter ar onde tem ind (' + b + ' de ' + a + ')');
    ok(!/[⁦-⁩]/.test(src), '(i) dados/' + t + '.js não pode ter FSI/PDI escritos à mão');
  });
  // Os números do pt («24 600» conta como 24600); os séculos em romano, como no pt.
  const numeros = function (x) { return Array.from(new Set((String(x).match(/\d[\d  ]*\d|\d/g) || []).map(function (n) { return n.replace(/[  ]/g, ''); }))).sort().join(','); };
  const MANTER_PT = PALAVRAS_PT_AR.concat([[/marnoto/i, 'مارنوتو'], [/redura/i, 'ريدورا'], [/desb[óo]ia/i, 'ديشبويا'], [/entrecasco/i, 'إنتريكاشكو'], [/maquia/i, 'ماكيا'], [/alvará régio/i, 'ألفارا ريجيو'], [/pousada/i, 'بوزادا'], [/Assobiador/, 'أسوبيادور']]);
  const textos = [];
  const andar = function (rotulo, no) {
    if (no === null || typeof no !== 'object') return;
    if (typeof no.pt === 'string' && no.ind !== undefined) { textos.push([rotulo, no]); return; }
    Object.keys(no).forEach(function (k) { andar(rotulo + '.' + k, no[k]); });
  };
  TIPOS.forEach(function (t) { DADOS[t].forEach(function (e) { andar(t + ' ' + e.id, e); }); });
  ok(textos.length >= 309, '(o teste devia ver os 309 textos de dados/ com ind; viu ' + textos.length + ')');
  textos.forEach(function (x) {
    const r = x[0] + '.ar', o = x[1];
    regrasDoTexto(r, o.pt, o.ar);
    if (typeof o.ar !== 'string') return;
    ok(numeros(o.ar) === numeros(o.pt), r + ': os números têm de ser os do pt (' + numeros(o.ar) + ' ≠ ' + numeros(o.pt) + ')');
    MANTER_PT.forEach(function (par) { if (par[0].test(o.pt)) ok(o.ar.indexOf(par[1]) !== -1, r + ': ' + par[0].source + ' fica em português, transcrito «' + par[1] + '» (glossário)'); });
    (o.ar.match(/\(([A-Z]{2,})\)/g) || []).forEach(function (s) { ok(o.pt.indexOf(s) !== -1, r + ': «' + s + '» entre parênteses só onde o pt o tem'); });
    (o.pt.match(/s[ée]culos? [IVXL]+(?: e [IVXL]+)?/g) || []).forEach(function (s) { s.match(/[IVXL]+/g).forEach(function (rom) { ok(new RegExp('(^|[^A-Z])' + rom + '([^A-Z]|$)').test(o.ar), r + ': o século ' + rom + ' fica em romano, como no pt'); }); });
    ok(!/القرن(?:ين)? \d/.test(o.ar), r + ': séculos em romano («القرن XVII»), nunca em algarismos');
    ok(!/دار النبيذ/.test(o.ar) || /Adega/.test(o.pt), r + ': «دار النبيذ» é a Adega do jogo (uma casa de vinhos é «بيت نبيذ»)');
  });
  // Os séculos da Estrada (parte 3) também em romano.
  ok(!/القرن(?:ين)? \d/.test(fs.readFileSync(path.join(JS_DIR, 'estrada-dados.js'), 'utf8')), '(i) os séculos da Estrada em árabe também em romano («القرن XIX»)');
  // Regras de cada tipo.
  DADOS.niveis.forEach(function (n) { if (n.nome) ok(/^(?:موسكاتيل|فيرديليو) /.test(n.nome.ar || ''), 'nível ' + n.id + ': o nome em ar começa por «موسكاتيل» (glossário: «موسكاتيل X») ou «فيرديليو» (a casta do Pico)'); });
  DADOS.objetivos.forEach(function (o) {
    const nums = (o.texto.ar || '').match(/\d+/g) || [];
    ok(nums.length === 1 && Number(nums[0]) === o.alvo, 'objetivo ' + o.id + ' em ar devia trazer só o número do alvo (' + o.alvo + ')');
    ok(/^(اكتشاف|تحضير|صنع|جمع|إعداد) /.test(o.texto.ar || ''), 'objetivo ' + o.id + ' em ar começa por um nome de ação (مصدر), sem 2.ª pessoa: ' + o.texto.ar);
  });
  DADOS.capitulos.forEach(function (c) { if (c.objetivo) ok(/^اكتشاف 3 قصص عن .+ في الموسوعة\.$/.test(c.objetivo.ar || ''), 'capítulo ' + c.id + ': o objetivo em ar é «اكتشاف 3 قصص عن X في الموسوعة.»: ' + (c.objetivo.ar || '')); });
  // Palavras da Quinta: a explicação não repete a palavra que o ecrã mostra (nem o termo árabe do glossário), só se o pt a usar.
  const TERMO_AR = { aguardente_vinica: 'عرق النبيذ', alambique: 'الإنبيق', alvara: 'ألفارا', apicultor: 'نحال', arrozal: 'حقل الأرز', bagaceira: 'عرق التفل', bagaco: 'التفل', casta: 'الصنف', choco: 'حبار', coalho: 'المنفحة', colmeia: 'خلية', desboia: 'ديشبويا', entrecasco: 'إنتريكاشكو', estuario: 'مصب', jeropiga: 'جيروبيغا', lagar: 'المعصرة', magusto: 'ماغوشتو', maquia: 'ماكيا', marnoto: 'مارنوتو', montado: 'المونتادو', mosto: 'العصير', pinha: 'كوز الصنوبر', redura: 'ريدورا', roaz: 'قاروري', soro: 'مصل', torna_viagem: 'تورنا فياجيم', cardo: 'الشوك' };
  const semAcento = function (x) { return String(x).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  DADOS.palavras.forEach(function (w) {
    const e = w.explicacao || {};
    if (typeof e.ar !== 'string') return;
    if (semAcento(e.pt).indexOf(semAcento(w.palavra)) !== -1) return;
    ok(semAcento(e.ar).indexOf(semAcento(w.palavra)) === -1 && (!TERMO_AR[w.id] || e.ar.indexOf(TERMO_AR[w.id]) === -1), 'palavra ' + w.id + ' em ar: a explicação não repete «' + w.palavra + '» nem «' + (TERMO_AR[w.id] || w.palavra) + '» (o pt não a diz): ' + e.ar);
  });
  ok(DADOS.palavras.every(function (w) { return !/[ء-ي]/.test(w.palavra); }), 'o campo palavra fica em português (é o que o ecrã mostra)');
  // Provas às cegas.
  const PRV = DADOS.provas, ensino = {};
  PRV.forEach(function (p) {
    const x = p.texto.ar;
    if (typeof x !== 'string') return;
    ok(!/\d|fygmo/i.test(x) && !TEMPO_AR.test(x), 'prova ' + p.id + ' em ar: tem números, palavras de tempo (يوم، ساعة، سنة/عام، شهر، أسبوع…) ou «Fygmo»: ' + x);
    const nomes = [1, 2, 3, 4].filter(function (c) { return COR_AR[c].test(x); });
    if (p.ensino === true) { ensino[p.cor] = x; ok(nomes.length === 1 && nomes[0] === p.cor, 'prova ' + p.id + ' em ar: a linha que ensina diz só o nome da sua cor: ' + x); }
    else ok(nomes.length === 0, 'prova ' + p.id + ' em ar: a descrição diz o nome de uma cor (فتي، ذهب، كهرمان، نحاس): ' + x);
    ok(x.indexOf('القبو') !== -1 || !/Cave/.test(p.texto.pt), 'prova ' + p.id + ' em ar: a Cave é «القبو»');
  });
  ok(Object.keys(ensino).length === 4 && /^فتي: /.test(ensino[1]) && /^ذهبي: /.test(ensino[2]) && /^كهرماني: /.test(ensino[3]) && /^نحاسي: /.test(ensino[4]), 'em ar há uma linha que ensina por cor, a começar por «فتي: »، «ذهبي: »، «كهرماني: »، «نحاسي: »');
  ok(new Set(PRV.map(function (p) { return p.texto.ar; })).size === PRV.length, 'as provas em ar são todas diferentes');
  [[3, /البرتقال المسكر|برتقال مسكر/], [4, new RegExp('(?:^|[^' + LIMITE_AR + '])[وب]?(?:ال)?تين(?![' + LIMITE_AR + '])')], [4, new RegExp('(?:^|[^' + LIMITE_AR + '])[وب]?(?:ال)?جوز(?![' + LIMITE_AR + '])')], [3, /مكسرات/]].forEach(function (c) {
    const fora = PRV.filter(function (p) { return p.cor !== c[0] && c[1].test(p.texto.ar || ''); }).map(function (p) { return p.id; });
    ok(fora.length === 0, 'em ar ' + c[1].source + ' só na cor ' + c[0] + ' (está em ' + fora.join(', ') + ')');
    ok(PRV.some(function (p) { return p.cor === c[0] && c[1].test(p.texto.ar || ''); }), 'em ar ' + c[1].source + ' aparece na cor ' + c[0]);
  });
  // O jogo: carrega sem avisos, guarda o ar (palavras, provas, objetivos) e mostra-o com os nomes latinos isolados.
  const avisos = [];
  const g = abrirJogo({ jsDir: JS_DIR, dadosDir: DADOS_DIR, aoAvisar: function (m) { if (!/^\[dados\] enciclopedia .*ENCYCLOPEDIA_ENTRIES/.test(m)) avisos.push(m); } }); // a Enciclopédia precisa de js/explorar.js, que este ambiente não carrega
  ok(avisos.length === 0, '(i) os dados com ar carregam sem avisos: ' + avisos.slice(0, 3).join(' | '));
  ok(g.ev('PALAVRAS_DA_QUINTA.filter(function (p) { return typeof p.explicacao.ar === "string"; }).length') === DADOS.palavras.length, '(i) o jogo guarda a explicação ar de cada palavra (dadosInserirPalavra)');
  ok(g.ev('PROVA_DESCRICOES.every(function (d) { return typeof d.texto.ar === "string"; }) && [1, 2, 3, 4].every(function (c) { return typeof PROVA_ENSINO[c].texto.ar === "string"; })'), '(i) o jogo guarda o ar das provas (dadosInserirProva)');
  DADOS.objetivos.forEach(function (o) { ok(g.ev('(objetivoEntrada(' + JSON.stringify(o.id) + ') || {}).texto.ar') === o.texto.ar, '(i) o objetivo ' + o.id + ' guarda o ar (js/objetivos.js)'); });
  g.ev('currentLang = "ar"');
  const obj = DADOS.objetivos.filter(function (o) { return /YoshiCat/.test(o.texto.ar); })[0];
  ok(obj && g.ev('textoNaLingua(objetivoEntrada(' + JSON.stringify(obj.id) + ').texto)').indexOf('⁨YoshiCat⁩') !== -1, '(i) em árabe um objetivo de dados mostra o YoshiCat isolado (textoNaLingua)');
  g.ev('currentLang = "pt"');
  // O validador recusa uma prova ar com tempo ou cor e aceita uma boa.
  const v = abrirJogo({ jsDir: JS_DIR, dadosDir: null, aoAvisar: function () {} });
  const prova = function (id, cor, x, ensinoSim) { const e = { id: id, cor: cor, texto: { pt: 'Nariz fresco.', en: 'Fresh nose.', es: 'Nariz fresca.', ar: x } }; if (ensinoSim) { e.ensino = true; e.texto.pt = 'Dourado: algum descanso.'; e.texto.en = 'Golden: some rest.'; e.texto.es = 'Dorado: algo de reposo.'; } return v.ev('dadosAcrescentar("provas", ' + JSON.stringify(e) + ')'); };
  ok(prova('t_ar_1', 2, 'رائحة أزهار الربيع والعسل.') === true, '(i) uma descrição ar sem cor nem tempo entra');
  [['بضعة أيام في البرميل.', '«أيام»'], ['ارتاح أياما قليلة.', '«أياما»'], ['وبشهورها.', '«وبشهورها»'], ['عسل اليوم.', '«اليوم»'], ['ارتاح سنتين.', '«سنتين»'], ['في سنته الأولى.', '«سنته»'], ['وبالأسابيع ارتاح.', '«وبالأسابيع»'], ['ارتاح عامين.', '«عامين»'], ['لون كهرماني.', 'a cor 3'], ['النبيذ الفتي.', 'a cor 1'], ['بريق ذهبي.', 'a cor 2'], ['قال Fygmo.', '«Fygmo»'], ['ارتاح 2 ليال.', 'um número']].forEach(function (c, i) {
    ok(prova('t_ar_m' + i, 2, c[0]) === false, '(i) uma descrição ar com ' + c[1] + ' devia ser recusada');
  });
  ok(prova('t_ar_e1', 2, 'بعض الراحة، لون الشمس.', true) === false && prova('t_ar_e2', 2, 'ذهبي: بين الفتي والكهرماني.', true) === false && prova('t_ar_e3', 2, 'ذهبي: بعض الراحة.', true) === true, '(i) a linha ar que ensina diz a sua cor e só essa');
  ok(v.ev('dadosAcrescentar("palavras", ' + JSON.stringify({ id: 't_ar_p', palavra: 'teste', explicacao: { pt: 'Um teste.', en: 'A test.', es: 'Una prueba.', ar: 'اختبار <b>.' } }) + ')') === false, '(i) uma explicação ar com < > & é recusada');
})();

// O glossário da parte 4.
(function () {
  const txt = fs.readFileSync(path.join(RAIZ, 'mestre', 'GLOSSARIO-AR.md'), 'utf8');
  const secDados = txt.slice(txt.indexOf('## Dados ('), txt.indexOf('## Ficam em português'));
  ok(secDados.length > 0 && !/a decidir/.test(secDados), 'o glossário devia ter a tabela «Dados» decidida (sem «a decidir»)');
  ok(/## Provas às cegas: cores e palavras proibidas/.test(txt) && ['فتي', 'ذهبي', 'كهرماني', 'نحاسي'].every(function (c) { return txt.indexOf('**' + c + '**') !== -1; }), 'o glossário devia ter os 4 nomes de cor em árabe e as palavras de tempo proibidas');
  ['يوم', 'ساعة', 'سنة', 'عام', 'شهر', 'أسبوع'].forEach(function (w) { ok(txt.indexOf(w) !== -1 && TEMPO_AR.test(' ' + w + ' '), 'a palavra de tempo «' + w + '» está no glossário e o teste recusa-a'); });
  [['marnoto', 'مارنوتو'], ['redura', 'ريدورا'], ['desbóia', 'ديشبويا'], ['entrecasco', 'إنتريكاشكو'], ['maquia', 'ماكيا'], ['alvará régio', 'ألفارا ريجيو'], ['pousada', 'بوزادا']].forEach(function (p) {
    ok(txt.indexOf('| ' + p[0] + ' | ' + p[1] + ' |') !== -1, 'o glossário devia ter «' + p[0] + '» transcrito «' + p[1] + '»');
  });
  ok(/algarismos romanos/.test(txt) && !/algarismos ocidentais, «القرن 19»/.test(txt), 'o glossário diz que os séculos ficam em romano');
})();

// ---------------------------------------------------------------- j) parte 5: Enciclopédia, rimas, prova no ecrã e o que falta
// ENCYCLOPEDIA_ENTRIES.ar (js/explorar.js) com as 34 entradas de pt (mesmos ids, ordem, campos), dados/enciclopedia.js com ar
// (secção i), a Enciclopédia em árabe completa e com os nomes latinos isolados ao mostrar; js/prova.js copia o ar; as 12 rimas
// escritas de raiz em árabe (a certa rima com o fim da linha1, as erradas não); e, no fim, nenhum texto do jogo com ind fica sem ar.
const LETRA_AR = /[ء-ي]/;
// A rima árabe (a «rawiy»): a última letra da palavra, sem a pontuação, sem o ة final e sem o alif do tanwin («صباحا»/«أفراحا» → ح).
function rimaArDe(w) {
  let s = String(w).replace(/[^ء-ي]/g, '');
  if (/ة$/.test(s)) s = s.slice(0, -1);
  else if (s.length > 2 && /ا$/.test(s) && !/[اء]$/.test(s.slice(0, -1))) s = s.slice(0, -1);
  return s.slice(-1);
}
const MANTER_PT_ENC = [[/consoada/i, 'كونسوادا'], [/bolo-rei/i, 'بولو ري'], [/folar/i, 'فولار'], [/janeiras/i, 'جانيراس'], [/magusto/i, 'ماغوشتو'], [/curtimenta/i, 'كورتيمينتا'], [/torna-viagem/i, 'تورنا فياجيم'], [/enterro do bacalhau/i, 'إنتيرو دو باكالياو'], [/aletria/i, 'أليتريا'], [/caretos?/i, 'كاريتو'], [/marchas/i, 'مارشاش'], [/jeropiga/i, 'جيروبيغا'], [/rabanadas/i, 'رابانادا'], [/filhós/i, 'فيليوش'], [/manjerico/i, 'مانجيريكو'], [/entrudo/i, 'إنترودو'], [/pintor/i, 'بينتور']];
(function () {
  const numeros = function (x) { return Array.from(new Set((String(x).match(/\d[\d  ]*\d|\d/g) || []).map(function (n) { return n.replace(/[  ]/g, ''); }))).sort().join(','); };
  // As 34 entradas de js/explorar.js.
  const src = fs.readFileSync(path.join(JS_DIR, 'explorar.js'), 'utf8');
  const ENC = vm.runInNewContext(/const ENCYCLOPEDIA_ENTRIES = \{[\s\S]*?\n\};/.exec(src)[0].replace('const ENCYCLOPEDIA_ENTRIES =', '(').replace(/;$/, ')'), {});
  ok(Array.isArray(ENC.ar), '(j) js/explorar.js devia ter ENCYCLOPEDIA_ENTRIES.ar');
  const encAr = ENC.ar || [];
  ok(encAr.length === 34 && encAr.length === ENC.pt.length, '(j) ENCYCLOPEDIA_ENTRIES.ar devia ter as 34 entradas de pt (tem ' + encAr.length + ')');
  ok(encAr.map(function (e) { return e.id; }).join() === ENC.pt.map(function (e) { return e.id; }).join(), '(j) ENCYCLOPEDIA_ENTRIES.ar devia ter os ids de pt, pela mesma ordem');
  const todosEnc = [];
  encAr.forEach(function (e, i) {
    const q = ENC.pt[i] || {};
    const r = 'ENCYCLOPEDIA_ENTRIES.ar ' + e.id;
    ok(Object.keys(e).sort().join() === Object.keys(q).sort().join(), r + ': os mesmos campos de pt (imagem, meses, estacao, manual)');
    Object.keys(q).forEach(function (k) { if (k !== 'titulo' && k !== 'texto') ok(JSON.stringify(e[k]) === JSON.stringify(q[k]), r + ': ' + k + ' igual ao de pt'); });
    todosEnc.push([r + '.titulo', q.titulo, e.titulo], [r + '.texto', q.texto, e.texto]);
  });
  const DE = [];
  vm.runInNewContext(fs.readFileSync(path.join(DADOS_DIR, 'enciclopedia.js'), 'utf8'), { dadosAcrescentar: function (t, e) { if (t === 'enciclopedia') DE.push(e); } });
  ok(DE.length >= 60 && DE.every(function (e) { return typeof e.titulo.ar === 'string' && typeof e.texto.ar === 'string'; }), '(j) as 60 entradas de dados/enciclopedia.js deviam ter título e texto em ar');
  DE.forEach(function (e) { todosEnc.push(['enciclopedia ' + e.id + '.titulo.ar', e.titulo.pt, e.titulo.ar], ['enciclopedia ' + e.id + '.texto.ar', e.texto.pt, e.texto.ar]); });
  ok(todosEnc.length >= 188, '(o teste devia ver os 188 textos da Enciclopédia; viu ' + todosEnc.length + ')');
  todosEnc.forEach(function (x) {
    const r = x[0], p = x[1], a = x[2];
    regrasDoTexto(r, p, a);
    if (typeof a !== 'string') return;
    ok(numeros(a) === numeros(p), r + ': os números têm de ser os do pt (' + numeros(a) + ' ≠ ' + numeros(p) + ')');
    ok(!/القرن(?:ين)? \d/.test(a), r + ': séculos em romano («القرن XIX»)');
    (p.match(/s[ée]culos? [IVXL]+(?: e [IVXL]+)?/g) || []).forEach(function (s) { s.match(/[IVXL]+/g).forEach(function (rom) { ok(new RegExp('(^|[^A-Z])' + rom + '([^A-Z]|$)').test(a), r + ': o século ' + rom + ' fica em romano, como no pt'); }); });
    MANTER_PT_ENC.concat([[/marnoto/i, 'مارنوتو'], [/redura/i, 'ريدورا'], [/desb[óo]ia/i, 'ديشبويا'], [/entrecasco/i, 'إنتريكاشكو'], [/maquia/i, 'ماكيا'], [/alvará régio/i, 'ألفارا ريجيو'], [/pousada/i, 'بوزادا'], [/Assobiador/, 'أسوبيادور']]).forEach(function (par) { if (par[0].test(p)) ok(a.indexOf(par[1]) !== -1, r + ': ' + par[0].source + ' fica em português, transcrito «' + par[1] + '» (glossário)'); });
    (a.match(/\(([A-Z]{2,})\)/g) || []).forEach(function (s) { ok(p.indexOf(s) !== -1, r + ': «' + s + '» entre parênteses só onde o pt o tem'); });
    ok(!/دار النبيذ/.test(a) || /\bAdega\b/.test(p), r + ': «دار النبيذ» é a Adega do jogo (uma casa de vinhos é «بيت نبيذ»)');
    ok(a !== p, r + ': devia estar em árabe');
  });
  const tudoEnc = todosEnc.map(function (x) { return x[2]; }).join(' ');
  ok(/قارور/.test(tudoEnc) && /التراث العالمي/.test(tudoEnc) && /المنفحة|منفحة/.test(tudoEnc) && /البياض الزغبي/.test(tudoEnc) && /عرق النبيذ/.test(tudoEnc) && /الكرمة/.test(tudoEnc), '(j) a Enciclopédia em ar usa o glossário (الدلفين قاروري الأنف، التراث العالمي، المنفحة، البياض الزغبي، عرق النبيذ، الكرمة)');
  ok(!/مخثر/.test(tudoEnc + JSON.stringify(fs.readFileSync(path.join(DADOS_DIR, 'palavras.js'), 'utf8'))), '(j) o coalho é «المنفحة», nunca «المخثر»');
  // No jogo: a Enciclopédia em ar junta o código e dados/, cai para pt entrada a entrada, e mostra os nomes latinos isolados.
  const g = abrirJogo({ jsDir: JS_DIR, explorar: true, dadosDir: DADOS_DIR, aoAvisar: function () {} });
  ok(g.ev('ENCYCLOPEDIA_ENTRIES.ar.length') === g.ev('ENCYCLOPEDIA_ENTRIES.pt.length') && g.ev('ENCYCLOPEDIA_ENTRIES.ar.length') >= 94 && g.ev('encyclopediaEntriesDe("ar").length') === g.ev('encyclopediaEntriesDe("pt").length'), '(j) a Enciclopédia em ar tem tantas entradas como a de pt (34 do código + 60 de dados/)');
  ok(g.ev('encyclopediaEntriesDe("ar").every(function (e, i) { const q = encyclopediaEntriesDe("pt")[i]; return e.id === q.id && e.texto !== q.texto && /[ء-ي]/.test(e.texto); })'), '(j) a Enciclopédia em ar está toda em árabe, pela ordem de pt');
  ok(g.ev('(function () { const l = ENCYCLOPEDIA_ENTRIES.ar, c = l.slice(); l.splice(0, 1); const r = encyclopediaEntriesDe("ar")[0].texto === ENCYCLOPEDIA_ENTRIES.pt[0].texto; l.length = 0; c.forEach(function (x) { l.push(x); }); return r; })()'), '(j) uma entrada sem ar aparece em português na Enciclopédia em árabe');
  g.ev('currentLang = "ar"');
  ok(g.ev('encyclopediaMostrar("يحب YoshiCat")') === 'يحب ⁨YoshiCat⁩', '(j) em árabe a Enciclopédia mostra os nomes latinos isolados (encyclopediaMostrar)');
  g.ev('currentLang = "pt"');
  ok(g.ev('encyclopediaMostrar("O YoshiCat")') === 'O YoshiCat', '(j) nas outras línguas a Enciclopédia mostra o texto tal e qual');
  ok(/escaparHtml\(encyclopediaMostrar\(e\.titulo\)\)/.test(src) && /escaparHtml\(encyclopediaMostrar\(e\.texto\)\)/.test(src) && /explorarEscapar\(encyclopediaMostrar\(nova\.titulo\)\)/.test(src), '(j) os cartões da Enciclopédia e a «Nova entrada» passam por encyclopediaMostrar()');
  ok(!/[⁦-⁩]/.test(src + fs.readFileSync(path.join(DADOS_DIR, 'enciclopedia.js'), 'utf8') + fs.readFileSync(path.join(DADOS_DIR, 'rimas.js'), 'utf8')), '(j) js/explorar.js, dados/enciclopedia.js e dados/rimas.js sem FSI/PDI escritos à mão');

  // js/prova.js: as descrições levam o ar; no ecrã, em árabe, a descrição e a linha que ensina saem em ar.
  ok(g.ev('provaTextoDaDescricao({ pt: "P", en: "E", es: "S", ind: "I", ar: "A" }).ar') === 'A' && g.ev('provaTextoDaDescricao({ pt: "P", en: "E", es: "S", ar: "" }).ar') === undefined, '(j) provaTextoDaDescricao copia o ar (e não um ar vazio)');
  ok(g.ev('PROVA_DESCRICOES.length >= 20 && PROVA_DESCRICOES.every(function (d) { return typeof d.texto.ar === "string" && d.texto.ar !== ""; })'), '(j) todas as descrições da prova no jogo têm ar');
  ok(g.ev('provaRondasDoDia ? provaRondasDoDia("2026-12-13").every(function (r) { return r.descricao.texto.ar === PROVA_DESCRICOES.filter(function (d) { return d.id === r.descricao.id; })[0].texto.ar; }) : true'), '(j) as rondas do dia levam o ar da descrição (o ecrã mostra-o em árabe)');
  ok([1, 2, 3, 4].every(function (c) { return g.ev('provaEnsino(' + c + ', "ar")') === g.ev('PROVA_ENSINO[' + c + '].texto.ar') && /^(فتي|ذهبي|كهرماني|نحاسي): /.test(g.ev('provaEnsino(' + c + ', "ar")')); }), '(j) a linha que ensina cada cor sai em ar («فتي: …»)');

  // Rimas: as 12 em ar, escritas de raiz.
  const RIM = [];
  vm.runInNewContext(fs.readFileSync(path.join(DADOS_DIR, 'rimas.js'), 'utf8'), { dadosAcrescentar: function (t, e) { if (t === 'rimas') RIM.push(e); } });
  ok(RIM.length === 12 && RIM.every(function (r) { return r.ar && r.ind; }), '(j) as 12 rimas deviam ter ar');
  ok(g.ev('RIMAS.length === 12 && RIMAS.every(function (r) { return r.ar && r.ar.linha1; })'), '(j) as 12 rimas no jogo têm o verso ar');
  const certas = new Set();
  RIM.forEach(function (e) {
    const r = e.ar, rot = 'rima ' + e.id + ' ar';
    if (!r) return;
    ok(g.ev('dadosMotivoRimaLingua(' + JSON.stringify(r) + ', "ar")') === null, rot + ': o validador do jogo aceita-a (2 linhas, um «___», 3 palavras)');
    regrasDoTexto(rot + '.linha1', e.pt.linha1, r.linha1);
    regrasDoTexto(rot + '.linha2', e.pt.linha2.replace('___', ''), r.linha2.replace('___', ''));
    [r.certa].concat(r.erradas).forEach(function (w) { ok(typeof w === 'string' && /^[ء-ي]+$/.test(w), rot + ': cada palavra é uma só palavra árabe, sem espaços, harakat nem tatweel: ' + w); });
    const fim = r.linha1.replace(/[^ء-ي\s]/g, '').trim().split(/\s+/).pop();
    ok(rimaArDe(r.certa) !== '' && rimaArDe(r.certa) === rimaArDe(fim), rot + ': a certa («' + r.certa + '») rima com o fim da linha1 («' + fim + '»)');
    r.erradas.forEach(function (w) { ok(rimaArDe(w) !== rimaArDe(r.certa), rot + ': a errada «' + w + '» não pode rimar com a certa'); });
    ok(r.certa !== fim, rot + ': a certa não é a mesma palavra do fim da linha1');
    ok(r.linha1 !== e.pt.linha1 && LETRA_AR.test(r.linha1 + r.linha2), rot + ': em árabe');
    ['YoshiCat', 'Fygmo II', 'Chizo', 'Fygmos'].forEach(function (w) { if ((e.pt.linha1 + e.pt.linha2).indexOf(w) !== -1) ok((r.linha1 + r.linha2).indexOf(w) !== -1, rot + ': devia falar de «' + w + '», como o pt'); });
    [['Marisa', 'ماريزا'], ['Valentim', 'فالنتين'], ['Setúbal', 'سيتوبال'], ['Sado', 'سادو']].forEach(function (p) { if ((e.pt.linha1 + e.pt.linha2).indexOf(p[0]) !== -1) ok((r.linha1 + r.linha2).indexOf(p[1]) !== -1, rot + ': devia falar de «' + p[1] + '», como o pt'); });
    certas.add(r.certa);
  });
  ok(certas.size === 12, '(j) as 12 rimas em ar têm palavras certas diferentes');
  ok(g.ev('dadosMotivoRimaLingua({ linha1: "أ،", linha2: "ب ___", certa: "كلمتان هنا", erradas: ["س", "ص"] }, "ar")') !== null && g.ev('dadosMotivoRimaLingua({ linha1: "أ،", linha2: "ب", certa: "ك", erradas: ["س", "ص"] }, "ar")') !== null, '(j) o validador recusa uma rima ar com palavra de 2 palavras ou sem «___»');
  // No ecrã da rima, em árabe, os nomes latinos do verso saem isolados.
  const rimaSrc = fs.readFileSync(path.join(JS_DIR, 'rima-jogo.js'), 'utf8');
  const fns = ['rimaEscapar', 'rimaVersoHtml'].map(function (n) { const m = new RegExp('function ' + n + '\\([^)]*\\) \\{[\\s\\S]*?\\n\\}').exec(rimaSrc); return m ? m[0] : ''; });
  ok(fns.every(Boolean), '(j) js/rima-jogo.js devia ter rimaEscapar() e rimaVersoHtml()');
  g.ev(fns.join('\n'));
  g.ev('currentLang = "ar"');
  const verso = g.ev('rimaVersoHtml(RIMAS.filter(function (r) { return r.id === "rima_fygmos_noite"; })[0].ar, "")');
  ok(verso.indexOf('⁨Fygmos⁩') !== -1 && verso.indexOf('⁨Chizo⁩') !== -1, '(j) em árabe o verso da rima mostra os nomes latinos isolados (Fygmos, Chizo)');
  g.ev('currentLang = "pt"');
  ok(!/[⁨⁩]/.test(g.ev('rimaVersoHtml(RIMAS[0].pt, "")')), '(j) em português o verso da rima sai sem FSI/PDI');

  // O que falta: em TODO o jogo (chaves, Proteger, capítulos, visitas, encomendas, festas, Estrada, Caderno, dados/, Enciclopédia,
  // provas, rimas) nenhum texto com ind fica sem ar, nem com menos chaves. AR_COMPLETO_VERBOSO=1 mostra os números.
  ['proteger.js', 'encomendas.js', 'festas.js', 'estrada-dados.js', 'caderno.js'].forEach(function (f) { try { g.ev(fs.readFileSync(path.join(JS_DIR, f), 'utf8')); } catch (e) { ok(false, '(j) não consegui carregar js/' + f + ': ' + e.message); } });
  const nomesConst = [];
  fs.readdirSync(JS_DIR).forEach(function (f) { if (/\.js$/.test(f)) (fs.readFileSync(path.join(JS_DIR, f), 'utf8').match(/^(?:const|let|var) [A-Z][A-Z0-9_]+(?= =)/gm) || []).forEach(function (m) { nomesConst.push(m.split(' ')[1]); }); });
  const completo = JSON.parse(g.ev('(function (nomes) { const faltas = [], vistos = new Set(); let nos = 0; function achatar(o, p, r) { if (o && typeof o === "object") Object.keys(o).forEach(function (k) { achatar(o[k], p + "." + k, r); }); else r.push(p); return r; } function andar(o, p, d) { if (!o || typeof o !== "object" || vistos.has(o) || d > 12) return; vistos.add(o); if (Object.prototype.hasOwnProperty.call(o, "ind") && (typeof o.ind === "string" || typeof o.ind === "object")) { nos++; if (o.ar === undefined) faltas.push(p + " (sem ar)"); else { const a = achatar(o.ind, "", []), b = new Set(achatar(o.ar, "", [])); a.forEach(function (k) { if (!b.has(k)) faltas.push(p + k + " (o ar não tem a chave)"); }); } } Object.keys(o).forEach(function (k) { if (k !== "ar" && k !== "ind") andar(o[k], p + "." + k, d + 1); }); } nomes.forEach(function (n) { let v; try { v = eval(n); } catch (e) { return; } andar(v, n, 0); }); return JSON.stringify({ nos: nos, faltas: faltas }); })(' + JSON.stringify(nomesConst) + ')'));
  ok(completo.nos >= 350, '(j) a verificação de textos em falta devia percorrer pelo menos 350 textos com ind (percorreu ' + completo.nos + ')');
  const chavesPtJ = g.ev('Object.keys(TRANSLATIONS.pt)'), chavesArJ = new Set(g.ev('Object.keys(TRANSLATIONS.ar)'));
  const semArChave = chavesPtJ.filter(function (k) { return !chavesArJ.has(k); });
  ok(semArChave.length === 0, '(j) chaves de TRANSLATIONS.pt sem ar: ' + semArChave.slice(0, 8).join(', '));
  ok(completo.faltas.length === 0, '(j) textos do jogo com ind e sem ar (nada pode faltar): ' + completo.faltas.slice(0, 12).join('; ') + (completo.faltas.length > 12 ? ' … (' + completo.faltas.length + ')' : ''));
  if (process.env.AR_COMPLETO_VERBOSO) console.log('Textos com ind verificados: ' + completo.nos + '; chaves pt: ' + chavesPtJ.length + ', ar: ' + chavesArJ.size + '; sem ar: ' + completo.faltas.length + (completo.faltas.length ? '\n' + completo.faltas.join('\n') : ''));
})();

// O glossário e os documentos da parte 5.
(function () {
  const txt = fs.readFileSync(path.join(RAIZ, 'mestre', 'GLOSSARIO-AR.md'), 'utf8');
  ok(/\| coalho \/ soro \/ flor de cardo \| المنفحة /.test(txt), 'o glossário: coalho é «المنفحة»');
  [['Curtimenta', 'كورتيمينتا'], ['Pintor', 'بينتور'], ['Magusto', 'ماغوشتو'], ['marchas', 'مارشاش'], ['aletria', 'أليتريا'], ['Enterro do Bacalhau', 'إنتيرو دو باكالياو'], ['careto(s)', 'كاريتو (كاريتوش)'], ['Entrudo', 'إنترودو']].forEach(function (p) {
    ok(txt.indexOf('| ' + p[0] + ' | ' + p[1] + ' |') !== -1, 'o glossário devia ter «' + p[0] + '» transcrito «' + p[1] + '»');
  });
  ok(/Rimas em árabe/.test(txt), 'o glossário devia ter as regras das rimas em árabe');
  const livro = fs.readFileSync(path.join(RAIZ, 'mestre', 'LIVRO.md'), 'utf8');
  ok(/ÁRABE/.test(livro) && /GLOSSARIO-AR\.md/.test(livro) && /O Mestre escreve `ar` em todas as entradas novas/.test(livro) && !/não escrevas `?ar`?/i.test(livro), 'mestre/LIVRO.md devia ter a secção do árabe (glossário; o Mestre escreve ar em todas as entradas novas)');
  const leiame = fs.readFileSync(path.join(DADOS_DIR, 'LEIAME.md'), 'utf8');
  ok(/\*\*ar \(árabe\)[^\n]*LIGADO/.test(leiame) && /ar-u-nu-latn/.test(leiame) && /RTL|direita para a esquerda/.test(leiame), 'dados/LEIAME.md devia ter o parágrafo do ar (opcional e LIGADO, RTL, ar-u-nu-latn)');
})();

// ---------------------------------------------------------------- b) CSS lógico no index.html
const html = fs.readFileSync(INDEX_HTML, 'utf8');
const css = (html.match(/<style>([\s\S]*?)<\/style>/) || [, ''])[1];
const semComentarios = css.replace(/\/\*[\s\S]*?\*\//g, function (c) { return c.replace(/[^\n]/g, ' '); });
const linhas = semComentarios.split('\n');
const linhaDe = function (i) { return i + 1 + html.slice(0, html.indexOf('<style>')).split('\n').length - 1; };

linhas.forEach(function (l, i) {
  ok(!/text-align:\s*left\b/.test(l), 'index.html:' + linhaDe(i) + ' ainda tem text-align: left (usar start)');
  ok(!/text-align:\s*right\b/.test(l), 'index.html:' + linhaDe(i) + ' tem text-align: right (usar end)');
  ok(!/(margin|padding)-(left|right)\s*:/.test(l), 'index.html:' + linhaDe(i) + ' tem margin/padding-left/right físico (usar margin/padding-inline-*)');
  ok(!/float:\s*(left|right)/.test(l), 'index.html:' + linhaDe(i) + ' tem float físico (usar inline-start/end)');
  const curto = /(?:^|[\s;{])(margin|padding):\s*([^;}]+)/.exec(l);
  if (curto) {
    const v = curto[2].trim().split(/\s+/);
    // 4 valores: cima direita baixo esquerda. Com a direita diferente da esquerda, o lado depende da direção.
    ok(!(v.length === 4 && v[1] !== v[3]), 'index.html:' + linhaDe(i) + ' tem ' + curto[1] + ' curto com esquerda e direita diferentes (' + curto[2].trim() + '): usar ' + curto[1] + '-block/-inline');
  }
});

// Cada left:/right: físico que fica tem de ser uma EXCEÇÃO conhecida. Lê-se regra a regra (seletor { declarações }).
const EXCECOES_FISICAS = [
  // Centrados: left: 50% com translateX(-50%) (ou right: auto a anular o lado oposto) ficam iguais em RTL.
  { porque: 'centrado com translateX(-50%)', teste: function (corpo) { return /(^|[\s;])left:\s*50%/.test(corpo) && /translateX\(-50%\)/.test(corpo); } },
  // Simétricos: left: 0 e right: 0 juntos (ocupa a largura toda).
  { porque: 'simétrico (left: 0 e right: 0)', teste: function (corpo) { return /(^|[\s;])left:\s*0;/.test(corpo) && /(^|[\s;])right:\s*0;/.test(corpo); } },
  // A cor seguinte da garrafa, por cima da fotografia (como o rótulo e as bolhas em js/garrafa.js): fica física.
  { porque: 'garrafa sobre a fotografia', seletor: /^\.garrafa-fusao$/ }
];
const regras = [];
(function () {
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m;
  while ((m = re.exec(semComentarios)) !== null) regras.push({ seletor: m[1].trim().split('\n').pop().trim(), corpo: m[2] });
})();
let fisicasAceites = 0;
regras.forEach(function (r) {
  if (!/(^|[\s;])(left|right):/.test(r.corpo)) return;
  const exc = EXCECOES_FISICAS.filter(function (e) { return e.seletor ? e.seletor.test(r.seletor) : e.teste(r.corpo); })[0];
  ok(!!exc, 'a regra «' + r.seletor + '» tem left:/right: físico sem ser uma exceção conhecida (usar inset-inline-start/end): ' + r.corpo.trim().replace(/\s+/g, ' ').slice(0, 120));
  if (exc) fisicasAceites++;
});
ok(fisicasAceites > 0, '(o teste devia encontrar as exceções físicas que ficam: centrados, simétricos e a garrafa)');
ok(/\.garrafa-fusao \{[^}]*\bleft: 0;/.test(css), 'a garrafa sobre a fotografia (.garrafa-fusao) fica física: left: 0');
// js/garrafa.js: o rótulo e as bolhas sobre a fotografia continuam com left: em %, físico.
const garrafaJs = fs.readFileSync(path.join(JS_DIR, 'garrafa.js'), 'utf8');
ok(/const caixa = 'left:' \+/.test(garrafaJs) && /class="bolha" style="left:' \+/.test(garrafaJs), 'o rótulo e as bolhas da garrafa (js/garrafa.js) ficam com left: físico, sobre a fotografia');

// Setas, esbatidos, barris, :lang(ar).
ok(/\[dir="rtl"\] \.pill-arrow-btn svg \{ transform: scaleX\(-1\); \}/.test(css), 'em RTL as setas das pastilhas (SVG) deviam espelhar-se: [dir="rtl"] .pill-arrow-btn svg { transform: scaleX(-1); }');
ok(/\.pill-arrow-right \{ margin-inline-start: -44px; \}/.test(css) && /\.pill-arrow-left \{ margin-inline-end: -44px; \}/.test(css), 'as setas das pastilhas deviam usar margin-inline-start/-end');
ok(/\.pill-fade-right \{\s*inset-inline-end: 0;/.test(css) && /\.pill-fade-left \{\s*inset-inline-start: 0;/.test(css), 'os esbatidos das pastilhas deviam usar inset-inline-start/-end');
ok(/\[dir="rtl"\] \.pill-fade-right \{ background: linear-gradient\(to left,/.test(css) && /\[dir="rtl"\] \.pill-fade-left \{ background: linear-gradient\(to right,/.test(css), 'em RTL o esbatido de cada lado devia escurecer para o lado de fora (gradiente trocado)');
ok(/\.barril-btn \{\s*position: absolute;\s*inset-inline-start: 0;/.test(css), 'os barris começam do princípio da fila (inset-inline-start: 0)');
ok(/translateX\(calc\(var\(--slot, 0\) \* 100% \* var\(--barril-sentido, 1\)\)\)/.test(css) && /\[dir="rtl"\] \.barril-btn \{ --barril-sentido: -1; \}/.test(css), 'em RTL os barris deviam deslizar para a esquerda (--barril-sentido: -1)');
ok(/:lang\(ar\) \* \{ letter-spacing: 0 !important; \}/.test(css), ':lang(ar) devia pôr letter-spacing a 0 (parte as ligações das letras árabes)');
ok(/:lang\(ar\) body \{ line-height: 1\.6; \}/.test(css), ':lang(ar) devia ter uma entrelinha um pouco maior');

// ---------------------------------------------------------------- e) a fonte árabe
(function () {
  const faces = (css.match(/@font-face \{[^}]*\}/g) || []).filter(function (f) { return /font-family: 'Baloo Bhaijaan 2';/.test(f); });
  ok(faces.length === 1, 'devia haver um @font-face da Baloo Bhaijaan 2 (subconjunto árabe)');
  const f = faces[0] || '';
  const src = (/url\('([^']+)'\) format\('woff2'\)/.exec(f) || [])[1];
  ok(src === 'assets/fontes/baloo-bhaijaan-2-arabic-wght-normal.woff2', 'o @font-face árabe aponta para assets/fontes/baloo-bhaijaan-2-arabic-wght-normal.woff2 (woff2, servido do próprio domínio)');
  ok(/font-weight: 400 800;/.test(f) && /font-display: swap;/.test(f), 'o @font-face árabe é variável (400 800) e com font-display: swap');
  const faixa = (/unicode-range: ([^;]+);/.exec(f) || [])[1] || '';
  const cobre = function (ch) {
    const c = ch.codePointAt(0);
    return faixa.split(',').some(function (r) { const q = r.trim().replace('U+', '').split('-'); const a = parseInt(q[0], 16), b = parseInt(q[1] || q[0], 16); return c >= a && c <= b; });
  };
  const falta = Array.from('العربية ابتثجحخدذرزسشصضطظعغفقكلمنهوي ءآأؤإئةى،؛؟').filter(function (ch) { return ch !== ' ' && !cobre(ch); });
  ok(faixa !== '' && falta.length === 0, 'o unicode-range da fonte árabe devia cobrir as letras e a pontuação árabes (falta: ' + falta.join('') + ')');
  ok(!Array.from('AZaz09«»!?.').some(cobre), 'o unicode-range da fonte árabe não pode apanhar letras latinas nem algarismos (essas ficam na Nunito)');
  ok(/:lang\(ar\) \* \{ font-family: 'Baloo Bhaijaan 2', 'Nunito', 'Noto Sans Arabic',[^}]*!important; \}/.test(css), ':lang(ar) devia usar a Baloo Bhaijaan 2, depois a Nunito (letras latinas) e a Noto Sans Arabic do sistema como reserva');
  ok(!/<link[^>]*rel="preload"[^>]*font/i.test(htmlBase) && !/<link[^>]*as="font"/i.test(htmlBase), 'sem pré-carregamento de fontes (as outras línguas também não o têm)');
  const pasta = path.join(path.dirname(INDEX_HTML), 'assets', 'fontes');
  const temWoff = fs.existsSync(path.join(path.dirname(INDEX_HTML), src || 'x'));
  const temLic = fs.existsSync(path.join(pasta, 'LICENSE-BalooBhaijaan2-OFL.txt'));
  ok(temWoff === temLic, 'o woff2 da Baloo Bhaijaan 2 e a licença LICENSE-BalooBhaijaan2-OFL.txt andam juntos (woff2: ' + temWoff + ', licença: ' + temLic + ')');
  if (temLic) {
    const lic = fs.readFileSync(path.join(pasta, 'LICENSE-BalooBhaijaan2-OFL.txt'), 'utf8');
    ok(/SIL OPEN FONT LICENSE Version 1\.1/.test(lic) && /Baloo/.test(lic), 'a licença da Baloo Bhaijaan 2 devia ser a OFL 1.1 com o aviso de copyright da Baloo');
  }
  if (temWoff) {
    const b = fs.readFileSync(path.join(path.dirname(INDEX_HTML), src));
    ok(b.slice(0, 4).toString('latin1') === 'wOF2', 'o ficheiro da fonte árabe devia ser um woff2 a sério (começa por wOF2)');
  }
  if (!temWoff || !temLic) {
    if (FONTE_AR_OBRIGATORIA) ok(false, 'falta a fonte árabe em assets/fontes/ (baloo-bhaijaan-2-arabic-wght-normal.woff2 e LICENSE-BalooBhaijaan2-OFL.txt)');
    else console.log('AVISO: falta a fonte árabe em assets/fontes/ (baloo-bhaijaan-2-arabic-wght-normal.woff2 e LICENSE-BalooBhaijaan2-OFL.txt); até lá o árabe usa a Noto Sans Arabic do sistema.');
  }
})();

// ---------------------------------------------------------------- c) fila de pastilhas em RTL e LTR (ambiente simulado)
// Uma fila de 300 px com 800 px de conteúdo; o scrollLeft imita os browsers: em LTR 0..500, em RTL 0..-500.
function bloco(src, nome) {
  const a = src.indexOf('// >>> ' + nome), b = src.indexOf('// <<< ' + nome);
  if (a === -1 || b === -1 || b < a) throw new Error('sem o bloco ' + nome + ' em js/main.js');
  return src.slice(a, b);
}
const mainJs = fs.readFileSync(path.join(JS_DIR, 'main.js'), 'utf8');
function ambienteFila(dir) {
  const CW = 300, SW = 800, MAX = SW - CW;
  const rtl = dir === 'rtl';
  const classe = function (nomes) {
    const s = new Set(nomes);
    return { contains: function (c) { return s.has(c); }, toggle: function (c, f) { if (f) s.add(c); else s.delete(c); } };
  };
  const setas = { esq: { classList: classe(['oculto']) }, dir: { classList: classe([]) } };
  // Em LTR a seta do princípio (pill-arrow-left) fica à esquerda (x 0..44) e a do fim à direita (256..300); em RTL ao contrário.
  setas.esq.getBoundingClientRect = function () { return rtl ? { left: 256, right: 300 } : { left: 0, right: 44 }; };
  setas.dir.getBoundingClientRect = function () { return rtl ? { left: 0, right: 44 } : { left: 256, right: 300 }; };
  const wrap = {
    querySelector: function (s) {
      return { '.pill-arrow-left': setas.esq, '.pill-arrow-right': setas.dir, '.pill-fade-left': { classList: classe([]) }, '.pill-fade-right': { classList: classe([]) } }[s] || null;
    }
  };
  let scroll = 0;
  const vars = {};
  const fila = {
    id: 'fila-teste', clientWidth: CW, scrollWidth: SW, style: { setProperty: function (k, v) { vars[k] = v; }, getPropertyValue: function (k) { return vars[k] || ''; } },
    get scrollLeft() { return scroll; },
    set scrollLeft(v) { scroll = rtl ? Math.max(-MAX, Math.min(0, v)) : Math.max(0, Math.min(MAX, v)); },
    scrollBy: function (o) { this.scrollLeft = scroll + o.left; },
    closest: function () { return wrap; },
    getBoundingClientRect: function () { return { left: 0, right: CW }; },
    addEventListener: function () {}
  };
  const sb = { console: console, Math: Math, Map: Map, Set: Set, Object: Object };
  sb.document = { documentElement: { dir: dir }, getElementById: function (id) { return id === 'fila-teste' ? fila : null; } };
  sb.window = { addEventListener: function () {}, requestAnimationFrame: function (f) { f(); } };
  const cx = vm.createContext(sb);
  vm.runInContext(bloco(mainJs, 'fila-pastilhas'), cx, { filename: 'main.js(fila)' });
  return { fila: fila, setas: setas, vars: vars, ev: function (c) { return vm.runInContext(c, cx); }, MAX: MAX };
}
['ltr', 'rtl'].forEach(function (dir) {
  const A = ambienteFila(dir);
  const s = dir === 'rtl' ? -1 : 1;
  A.ev('atualizarSetasDaFila("fila-teste")');
  ok(A.setas.esq.classList.contains('oculto') && !A.setas.dir.classList.contains('oculto'), dir + ': no princípio da fila só a seta do fim aparece');
  A.ev('deslizarPastilhas("fila-teste", 160)'); // seta do fim
  ok(A.fila.scrollLeft === s * 160, dir + ': a seta do fim devia deslizar 160 px para o fim (scrollLeft ' + (s * 160) + ', deu ' + A.fila.scrollLeft + ')');
  A.ev('atualizarSetasDaFila("fila-teste")');
  ok(!A.setas.esq.classList.contains('oculto') && !A.setas.dir.classList.contains('oculto'), dir + ': a meio da fila as duas setas aparecem');
  ok(A.vars['--pastilhas-margem-esq'] === '56px' && A.vars['--pastilhas-margem-dir'] === '56px', dir + ': a meio os dois espaçadores ficam a 56 px');
  A.ev('deslizarPastilhas("fila-teste", -160)'); // seta do princípio
  ok(A.fila.scrollLeft === 0, dir + ': a seta do princípio devia voltar ao princípio (scrollLeft 0, deu ' + A.fila.scrollLeft + ')');
  A.fila.scrollLeft = s * A.MAX; // no fim
  A.ev('atualizarSetasDaFila("fila-teste")');
  ok(!A.setas.esq.classList.contains('oculto') && A.setas.dir.classList.contains('oculto'), dir + ': no fim da fila só a seta do princípio aparece');
  // Posição guardada (distância ao princípio) e reposta.
  A.fila.scrollLeft = s * 120;
  ok(A.ev('filaScrollLogico(document.getElementById("fila-teste"))') === 120, dir + ': a posição guardada é a distância ao princípio (120 px)');
  A.fila.scrollLeft = 0;
  A.ev('filaPosicionarSemAnimar(document.getElementById("fila-teste"), 120)');
  ok(A.fila.scrollLeft === s * 120, dir + ': repor a posição 120 devia dar scrollLeft ' + (s * 120) + ' (deu ' + A.fila.scrollLeft + ')');
  // A janela livre tira a seta que está de facto de cada lado do ecrã.
  const lim = A.ev('JSON.stringify(filaLimites(document.getElementById("fila-teste")))');
  ok(lim === '{"esq":44,"dir":256}', dir + ': a meio da fila a janela livre fica entre as duas setas (44..256), deu ' + lim);
  A.fila.scrollLeft = 0;
  A.ev('atualizarSetasDaFila("fila-teste")');
  const lim0 = A.ev('JSON.stringify(filaLimites(document.getElementById("fila-teste")))');
  ok(lim0 === (dir === 'rtl' ? '{"esq":44,"dir":300}' : '{"esq":0,"dir":256}'), dir + ': no princípio só a seta do fim tapa a janela livre (do lado ' + (dir === 'rtl' ? 'esquerdo' : 'direito') + '), deu ' + lim0);
});

if (falhas) { console.log(falhas + ' FALHA(S)'); process.exit(1); }
console.log('OK');
