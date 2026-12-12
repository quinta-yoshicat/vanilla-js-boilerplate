#!/usr/bin/env node
// Árabe (ar). Parte 0 de 4: o LAYOUT RTL. Parte 1 de 4: a BASE, DESLIGADA (LINGUA_AR_ATIVA = false) e ainda sem textos.
// Parte 1 (d, e, f abaixo):
// d) LINGUA_AR_ATIVA é uma constante false; 'ar' é recusado (linguaDisponivel, setLanguage, selecionarLingua, um save com 'ar'
//    lê-se como português sem ser reposto); o botão «العربية» existe, nasce escondido e o ecrã Escolher Língua esconde-o.
//    Numa cópia de js/ com a constante a true e um TRANSLATIONS.ar de ensaio, o árabe escolhe-se: <html lang="ar" dir="rtl">,
//    o botão aparece e as datas saem em 'ar-u-nu-latn' (algarismos ocidentais, calendário gregoriano, «يناير»); sem
//    TRANSLATIONS.ar continua recusado mesmo com a constante a true. Nada no jogo usa ar-SA.
// e) a fonte: @font-face 'Baloo Bhaijaan 2' com unicode-range árabe (cobre as letras árabes, não as latinas), ficheiro em
//    assets/fontes/; :lang(ar) com a Baloo Bhaijaan 2 primeiro e a Noto Sans Arabic do sistema como reserva, e letter-spacing 0;
//    sem pré-carregamento (as outras fontes também não o têm). O woff2 e a licença (LICENSE-BalooBhaijaan2-OFL.txt) andam
//    juntos: ou estão os dois, ou nenhum. Enquanto faltarem, o teste AVISA (não falha); com FONTE_AR_OBRIGATORIA = true falha.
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

// ---------------------------------------------------------------- a) dir no <html>
const jogo = abrirJogo({ jsDir: JS_DIR });
const ev = jogo.ev;
ok(JSON.stringify(ev('RTL_LINGUAS')) === '["ar"]', 'RTL_LINGUAS devia ser [\'ar\'] (js/i18n.js)');
ok(ev('linguaDisponivel("ar")') === false && ev('typeof TRANSLATIONS.ar') === 'undefined', 'na parte 0 o árabe NÃO está ligado (sem TRANSLATIONS.ar, linguaDisponivel("ar") === false)');
ev('document.documentElement = { lang: "", dir: "" }');
ev('applyTranslations()');
ok(ev('document.documentElement.dir') === 'ltr', 'em português o <html> devia ficar com dir="ltr"');
// Força o árabe (ainda desligado) só para ver o dir: currentLang = 'ar' e applyTranslations().
ev('currentLang = "ar"; applyTranslations()');
ok(ev('document.documentElement.dir') === 'rtl', 'com uma língua RTL (ar) o <html> devia ficar com dir="rtl"');
ok(ev('document.documentElement.lang') === 'ar', 'com ar o <html lang> devia ser ar');
ev('setLanguage("pt")');
ok(ev('document.documentElement.dir') === 'ltr', 'ao trocar de ar para pt o <html> devia voltar a dir="ltr"');
['en', 'fr', 'uk', 'ind', 'ptbr'].forEach(function (l) {
  ev('currentLang = "ar"; applyTranslations(); setLanguage("' + l + '")');
  ok(ev('document.documentElement.dir') === 'ltr', 'ao trocar de ar para ' + l + ' o <html> devia voltar a dir="ltr"');
});
ok(ev('direcaoDaLingua("ar")') === 'rtl' && ev('["pt", "ptbr", "en", "es", "fr", "de", "it", "uk", "ind"].every(function (l) { return direcaoDaLingua(l) === "ltr"; })'), 'direcaoDaLingua: rtl só para ar, ltr para as 9 línguas que já existem');
ok(ev('setLanguage("pt"); setLanguage("ar"); currentLang') === 'pt', 'setLanguage("ar") ainda é ignorado (o árabe está desligado)');

// ---------------------------------------------------------------- d) a base do árabe, DESLIGADA
const os = require('os');
const FONTE_AR_OBRIGATORIA = false; // passa a true quando o woff2 e a licença da Baloo Bhaijaan 2 estiverem em assets/fontes/
const htmlBase = fs.readFileSync(INDEX_HTML, 'utf8');
ok(ev('typeof LINGUA_AR_ATIVA') === 'boolean' && ev('LINGUA_AR_ATIVA') === false, 'LINGUA_AR_ATIVA devia ser uma constante false (parte 1: o árabe está DESLIGADO)');
ok(/\nconst LINGUA_AR_ATIVA = false;\n/.test(fs.readFileSync(path.join(JS_DIR, 'i18n.js'), 'utf8')), 'js/i18n.js devia ter a linha «const LINGUA_AR_ATIVA = false;»');
ok(ev('HTML_LANG_DO_IDIOMA.ar') === 'ar', 'HTML_LANG_DO_IDIOMA.ar devia ser ar');
ok(ev('LOCALE_DO_IDIOMA.ar') === 'ar-u-nu-latn', 'o locale do árabe devia ser ar-u-nu-latn (algarismos ocidentais, calendário gregoriano)');
ok(ev('new Intl.DateTimeFormat(LOCALE_DO_IDIOMA.ar).resolvedOptions().calendar') === 'gregory', 'ar-u-nu-latn dá o calendário gregoriano');
ok(ev('new Intl.DateTimeFormat(LOCALE_DO_IDIOMA.ar).resolvedOptions().numberingSystem') === 'latn', 'ar-u-nu-latn dá os algarismos ocidentais');
ok(ev('new Date(Date.UTC(2026, 0, 15)).toLocaleDateString(LOCALE_DO_IDIOMA.ar, { month: "long", timeZone: "UTC" })') === 'يناير', 'ar-u-nu-latn dá os meses em árabe («يناير»)');
ok(/^[0-9\u200f\/]+$/.test(ev('new Date(Date.UTC(2026, 0, 15)).toLocaleDateString(LOCALE_DO_IDIOMA.ar, { timeZone: "UTC" })')), 'as datas em ar-u-nu-latn só têm algarismos ocidentais (sem ٠١٢…)');
fs.readdirSync(JS_DIR).filter(function (f) { return /\.js$/.test(f); }).forEach(function (f) {
  ok(!/['"`]ar-SA/.test(fs.readFileSync(path.join(JS_DIR, f), 'utf8')), 'js/' + f + ' não pode usar o locale ar-SA (calendário hijri)');
});
ok(ev('typeof TRANSLATIONS.ar') === 'undefined', 'parte 1: ainda sem textos em árabe (sem TRANSLATIONS.ar)');
ok(ev('linguaDisponivel("ar")') === false, 'desligado: linguaDisponivel("ar") devia ser false');
ok(ev('(function () { TRANSLATIONS.ar = Object.assign({}, TRANSLATIONS.pt); const r = linguaDisponivel("ar"); delete TRANSLATIONS.ar; return r; })()') === false, 'desligado: mesmo que já houvesse TRANSLATIONS.ar, o árabe é recusado enquanto LINGUA_AR_ATIVA for false');
(function () {
  const botao = htmlBase.match(/<button[^>]*id="btn-lingua-ar"[^>]*>([^<]*)<\/button>/);
  ok(botao !== null, 'o index.html devia ter o botão «العربية» (btn-lingua-ar) no ecrã Escolher Língua');
  ok(botao && /\shidden[\s>=]/.test(botao[0]) && /selecionarLingua\('ar'\)/.test(botao[0]) && /lang="ar"/.test(botao[0]) && botao[1] === 'العربية', 'o botão do árabe nasce escondido (hidden), chama selecionarLingua(\'ar\'), tem lang="ar" e diz «العربية»');
  ok(botao && !/data-i18n=/.test(botao[0]), 'o botão do árabe não tem data-i18n (o nome da língua é igual em todas; sem chave, applyTranslations() não lhe mexe)');
})();
// Um save com 'ar' lê-se como português, sem ser reposto; escolher o árabe é ignorado; o botão fica escondido.
(function () {
  const g = abrirJogo({ jsDir: JS_DIR, estadoGuardado: JSON.stringify({ lang: 'ar' }) });
  g.ev('document.documentElement = { lang: "", dir: "" }');
  g.ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');
  ok(g.ev('currentLang') === 'pt' && g.ev('state.lang') === 'ar', 'desligado: um save com lang "ar" devia ler-se como português, sem ser reposto');
  g.ev('document.getElementById("btn-lingua-ar").hidden = false; renderLinguaScreen()');
  ok(g.ev('document.getElementById("btn-lingua-ar").hidden') === true, 'desligado: o ecrã Escolher Língua devia esconder o botão «العربية»');
  ok(g.ev('document.documentElement.dir') === 'ltr' && g.ev('document.documentElement.lang') === 'pt', 'desligado: com um save em ar o <html> fica lang="pt" dir="ltr"');
  g.ev('selecionarLingua("ar")');
  ok(g.ev('currentLang') === 'pt' && g.ev('__irPara') === null, 'desligado: selecionarLingua("ar") devia ser ignorado');
  g.ev('setLanguage("ar")');
  ok(g.ev('currentLang') === 'pt', 'desligado: setLanguage("ar") devia ser ignorado');
})();
// Numa cópia de js/ com a constante a true: sem TRANSLATIONS.ar continua recusado; com um TRANSLATIONS.ar de ensaio escolhe-se.
(function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ar-js-'));
  try {
    fs.readdirSync(JS_DIR).forEach(function (f) {
      if (!/\.js$/.test(f)) return;
      let s = fs.readFileSync(path.join(JS_DIR, f), 'utf8');
      if (f === 'i18n.js') s = s.replace(/const LINGUA_AR_ATIVA = (false|true);/, 'const LINGUA_AR_ATIVA = true;');
      fs.writeFileSync(path.join(dir, f), s);
    });
    const g = abrirJogo({ jsDir: dir, estadoGuardado: JSON.stringify({ lang: 'ar' }) });
    g.ev('document.documentElement = { lang: "", dir: "" }');
    g.ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');
    ok(g.ev('linguaDisponivel("ar")') === false && g.ev('currentLang') === 'pt', 'ligado mas sem TRANSLATIONS.ar: o árabe continua recusado (lê-se como português)');
    g.ev('renderLinguaScreen()');
    ok(g.ev('document.getElementById("btn-lingua-ar").hidden') === true, 'ligado mas sem TRANSLATIONS.ar: o botão continua escondido');
    g.ev('TRANSLATIONS.ar = Object.assign({}, TRANSLATIONS.pt)');
    g.ev('renderLinguaScreen()');
    ok(g.ev('document.getElementById("btn-lingua-ar").hidden') === false, 'ligado e com textos: o botão «العربية» aparece');
    g.ev('selecionarLingua("ar")');
    ok(g.ev('currentLang') === 'ar' && g.ev('state.lang') === 'ar' && g.ev('__irPara') === 'home', 'ligado: escolher «العربية» muda a língua para ar, guarda-a e volta ao início');
    ok(g.ev('document.documentElement.lang') === 'ar' && g.ev('document.documentElement.dir') === 'rtl', 'ligado: <html lang="ar" dir="rtl">');
    ok(g.ev('localeAtual()') === 'ar-u-nu-latn', 'ligado: localeAtual() é ar-u-nu-latn');
    g.ev('setLanguage("pt")');
    ok(g.ev('document.documentElement.dir') === 'ltr', 'ligado: voltar ao português repõe dir="ltr"');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
})();

// O glossário (esqueleto da parte 1): existe, com as regras de base.
(function () {
  const g = path.join(RAIZ, 'mestre', 'GLOSSARIO-AR.md');
  ok(fs.existsSync(g), 'devia existir mestre/GLOSSARIO-AR.md');
  const txt = fs.existsSync(g) ? fs.readFileSync(g, 'utf8') : '';
  ok(/## Regras/.test(txt) && /ar-u-nu-latn/.test(txt) && /nunca «grappa»/.test(txt) && /isolarNomesLatinos/.test(txt) && /padrão moderno/.test(txt) && /Algarismos ocidentais/.test(txt), 'o glossário devia ter as regras: árabe padrão moderno, algarismos ocidentais (ar-u-nu-latn), nomes latinos isolados, nunca «grappa»');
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
ok(ev('JSON.stringify(Object.keys(TRANSLATIONS).map(function (l) { return JSON.stringify(TRANSLATIONS[l]); }).filter(function (x) { return /[\u2068\u2069]/.test(x); }))') === '[]', 'parte 1: o isolamento ainda não se aplica a nenhum texto (nenhum FSI/PDI nos TRANSLATIONS)');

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
