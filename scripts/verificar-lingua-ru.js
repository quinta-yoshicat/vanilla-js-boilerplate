#!/usr/bin/env node
// O russo (ru) é uma língua OPCIONAL e está DESLIGADA (constante única LINGUA_RU_ATIVA = false, em js/i18n.js). Parte 1 de 4.
// a) desligada: o botão «🇷🇺 Русский» (btn-lingua-ru, data-i18n="lingua.ru") nasce escondido e o ecrã esconde-o; o jogo recusa 'ru'
//    (linguaDisponivel, setLanguage, selecionarLingua) e um save com 'ru' lê-se como português sem ser reposto; as outras línguas
//    continuam a escolher-se e o ecrã Escolher Língua tem 11 botões, 10 visíveis. Numa cópia de js/ com a constante a true o russo
//    escolhe-se: <html lang="ru" dir="ltr">, localeAtual() ru-RU, datas em russo; sem TRANSLATIONS.ru continuaria recusado.
// b) fonte: a Nunito cirílica de assets/fontes/ cobre as 66 letras russas (lido na tabela cmap do woff2) e o @font-face dela tem
//    unicode-range com U+0400-045F; sem pré-carregamento.
// c) mestre/GLOSSARIO-RU.md existe, com as regras, os nomes, a transcrição, os termos e as regras das provas às cegas.
// d) TRANSLATIONS.ru: as chaves de pt pela mesma ordem, os mesmos {marcadores}, tags, símbolos e algarismos que pt; reserva em pt;
//    grafia: cirílico russo + latim nos nomes (YoshiCat, Fygmo II, Chizo), nunca «Fygmo 2», nunca «grappa»/«граппа», sem palavras
//    com letras latinas e cirílicas misturadas, sem letras ucranianas, aspas só «», «ё» sempre, sem género dirigido ao jogador
//    (passado ou adjetivo curto com «ты»), sem substantivo concordado com {n}; termos fixos do glossário.
// e) Proteger, capítulos, visitas (personagens, visitas e falas da bagaceira) e encomendas em russo, com as chaves de pt.
// f) Nada da parte 1 em falta onde há fr (o resto, partes 2 a 4, só com RU_COMPLETO_VERBOSO=1).
// Só lê; corre o jogo real num ambiente simulado (módulo vm). Uso: node scripts/verificar-lingua-ru.js
// JS_DIR=pasta  INDEX_HTML=ficheiro  GLOSSARIO=ficheiro  FONTE_CIRILICA=ficheiro  corre sobre outra versão (para provar que o teste
// apanha o que se estraga).
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');
const { abrirJogo } = require('./_jogo-vm');

const RAIZ = path.join(__dirname, '..');
const JS_DIR = process.env.JS_DIR || path.join(RAIZ, 'js');
const INDEX_HTML = process.env.INDEX_HTML || path.join(RAIZ, 'index.html');
const GLOSSARIO = process.env.GLOSSARIO || path.join(RAIZ, 'mestre', 'GLOSSARIO-RU.md');
const FONTE = process.env.FONTE_CIRILICA || path.join(RAIZ, 'assets', 'fontes', 'nunito-cyrillic-wght-normal.woff2');
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

const html = fs.readFileSync(INDEX_HTML, 'utf8');
const jogo = abrirJogo({ jsDir: JS_DIR, explorar: true, estadoGuardado: JSON.stringify({ lang: 'ru' }) });
const ev = jogo.ev;

// ---------------------------------------------------------------- a) desligada
const ativa = ev('typeof LINGUA_RU_ATIVA === "undefined" ? undefined : LINGUA_RU_ATIVA');
ok(typeof ativa === 'boolean', 'LINGUA_RU_ATIVA devia ser uma constante true/false');
ok(ativa === false, 'o russo tem de continuar DESLIGADO (LINGUA_RU_ATIVA = false): liga-se só na parte 4');
const botao = html.match(/<button[^>]*id="btn-lingua-ru"[^>]*>([^<]*)<\/button>/);
ok(botao !== null, 'o index.html devia ter o botão do russo (btn-lingua-ru) no ecrã Escolher Língua');
ok(botao && /\shidden[\s>=]/.test(botao[0]) && /selecionarLingua\('ru'\)/.test(botao[0]) && /data-i18n="lingua\.ru"/.test(botao[0]) && botao[1] === '🇷🇺 Русский', 'o botão do russo nasce escondido (hidden), chama selecionarLingua(\'ru\'), tem data-i18n="lingua.ru" e diz «🇷🇺 Русский», como os outros');
ok((html.match(/selecionarLingua\('/g) || []).length === 11, 'o ecrã Escolher Língua devia ter 11 botões de língua (pt, ptbr, en, es, fr, de, it, uk, ind, ar e o ru, escondido)');
ok(ev('["pt", "en", "es", "fr", "de", "it", "uk", "ind", "ar", "ru"].every(function (l) { return TRANSLATIONS[l]["lingua.ru"] === "🇷🇺 Русский"; })'), 'lingua.ru devia existir, igual, em pt, en, es, fr, de, it, uk, ind, ar e ru');
ok(ev('HTML_LANG_DO_IDIOMA.ru') === 'ru', 'HTML_LANG_DO_IDIOMA.ru devia ser «ru»');
ok(ev('LOCALE_DO_IDIOMA.ru') === 'ru-RU', 'o locale das datas em russo devia ser ru-RU');
ok(ev('RTL_LINGUAS.indexOf("ru")') === -1 && ev('direcaoDaLingua("ru")') === 'ltr', 'o russo não é RTL');
if (ativa === false) {
  ok(ev('linguaDisponivel("ru")') === false, 'com LINGUA_RU_ATIVA a false o russo não devia estar disponível');
  ok(ev('currentLang') === 'pt', 'um save com lang "ru" devia ler-se como português enquanto o russo está desligado');
  ok(ev('state.lang') === 'ru', 'o save com "ru" não devia ser reposto (state.lang continua "ru")');
  ev('document.getElementById("btn-lingua-ru").hidden = false; renderLinguaScreen()');
  ok(ev('document.getElementById("btn-lingua-ru").hidden') === true, 'o ecrã Escolher Língua devia esconder o botão do russo');
  ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');
  ev('setLanguage("ru")');
  ok(ev('currentLang') === 'pt' && ev('state.lang') === 'ru', 'setLanguage("ru") devia ser ignorado com o russo desligado');
  ev('selecionarLingua("ru")');
  ok(ev('currentLang') === 'pt' && ev('__irPara') === null, 'selecionarLingua("ru") (também por parâmetro de endereço) devia ser ignorado');
  ['en', 'fr', 'de', 'it', 'uk', 'ind', 'ar', 'pt'].forEach(function (l) {
    ev('setLanguage("' + l + '")');
    ok(ev('currentLang') === l, 'a língua ' + l + ' continua a escolher-se');
  });
  // Com as constantes de agora o ecrã mostra 10 botões (o do russo escondido).
  const g = abrirJogo({ jsDir: JS_DIR, estadoGuardado: JSON.stringify({ lang: 'pt' }) });
  const opcionais = ['ptbr', 'fr', 'de', 'it', 'uk', 'ind', 'ar', 'ru'];
  opcionais.forEach(function (l) { g.ev('document.getElementById("btn-lingua-' + l + '").hidden = true'); });
  g.ev('renderLinguaScreen()');
  const visiveisOpc = opcionais.filter(function (l) { return g.ev('document.getElementById("btn-lingua-' + l + '").hidden') === false; });
  const fixos = (html.match(/<button[^>]*selecionarLingua\('[a-z]+'\)[^>]*>/g) || []).filter(function (b) { return !/\shidden[\s>=]/.test(b); }).length;
  ok(fixos + visiveisOpc.length === 10 && visiveisOpc.indexOf('ru') === -1, 'o ecrã Escolher Língua devia mostrar 10 botões, sem o do russo (visíveis: ' + (fixos + visiveisOpc.length) + ')');
}
// Numa cópia de js/ com a constante a true: o russo escolhe-se (lang ru, ltr, ru-RU); sem TRANSLATIONS.ru continuaria recusado.
(function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ru-js-'));
  try {
    fs.readdirSync(JS_DIR).forEach(function (f) {
      if (!/\.js$/.test(f)) return;
      let s = fs.readFileSync(path.join(JS_DIR, f), 'utf8');
      if (f === 'i18n.js') s = s.replace(/const LINGUA_RU_ATIVA = (false|true);/, 'const LINGUA_RU_ATIVA = true;');
      fs.writeFileSync(path.join(dir, f), s);
    });
    const g = abrirJogo({ jsDir: dir, estadoGuardado: JSON.stringify({ lang: 'ru' }) });
    g.ev('document.documentElement = { lang: "", dir: "" }; applyTranslations()');
    ok(g.ev('currentLang') === 'ru' && g.ev('document.documentElement.lang') === 'ru' && g.ev('document.documentElement.dir') === 'ltr', 'ligado (cópia): um save com «ru» lê-se em russo, com <html lang="ru" dir="ltr">');
    ok(g.ev('localeAtual()') === 'ru-RU', 'ligado (cópia): localeAtual() é ru-RU');
    ok(/суббота/.test(new Intl.DateTimeFormat(g.ev('localeAtual()'), { weekday: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 9, 10)))), 'ligado (cópia): as datas saem em russo («суббота»)');
    ok(g.ev('t("home.title")') === g.ev('TRANSLATIONS.ru["home.title"]'), 'ligado (cópia): t() dá o texto russo, sem mexer em nada (os nomes latinos só se isolam em árabe)');
    g.ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');
    g.ev('document.getElementById("btn-lingua-ru").hidden = true; renderLinguaScreen()');
    ok(g.ev('document.getElementById("btn-lingua-ru").hidden') === false, 'ligado (cópia): o ecrã Escolher Língua mostra o botão do russo');
    g.ev('selecionarLingua("en")');
    ok(g.ev('currentLang') === 'en', 'ligado (cópia): troca-se do russo para outra língua');
    g.ev('delete TRANSLATIONS.ru');
    ok(g.ev('linguaDisponivel("ru")') === false, 'ligado mas sem TRANSLATIONS.ru: o russo continuaria recusado');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
})();

// ---------------------------------------------------------------- b) fonte cirílica
const LETRAS_RU = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюяАБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';
function cmapWoff2(ficheiro) {
  const b = fs.readFileSync(ficheiro);
  if (b.toString('latin1', 0, 4) !== 'wOF2') return null;
  const TAGS = ['cmap', 'head', 'hhea', 'hmtx', 'maxp', 'name', 'OS/2', 'post', 'cvt ', 'fpgm', 'glyf', 'loca', 'prep', 'CFF ', 'VORG', 'EBDT', 'EBLC', 'gasp', 'hdmx', 'kern', 'LTSH', 'PCLT', 'VDMX', 'vhea', 'vmtx', 'BASE', 'GDEF', 'GPOS', 'GSUB', 'EBSC', 'JSTF', 'MATH', 'CBDT', 'CBLC', 'COLR', 'CPAL', 'SVG ', 'sbix', 'acnt', 'avar', 'bdat', 'bloc', 'bsln', 'cvar', 'fdsc', 'feat', 'fmtx', 'fvar', 'gvar', 'hsty', 'just', 'lcar', 'mort', 'morx', 'opbd', 'prop', 'trak', 'Zapf', 'Silf', 'Glat', 'Gloc', 'Feat', 'Sill'];
  let p = 48;
  const base128 = function () { let v = 0; for (let i = 0; i < 5; i++) { const c = b[p++]; v = (v * 128) + (c & 0x7f); if (!(c & 0x80)) return v; } return v; };
  const tabelas = [];
  for (let i = 0, n = b.readUInt16BE(12); i < n; i++) {
    const f = b[p++];
    const tag = (f & 63) === 63 ? b.toString('latin1', p, (p += 4)) : TAGS[f & 63];
    const orig = base128();
    const tv = (f >> 6) & 3;
    const transformada = (tag === 'glyf' || tag === 'loca') ? tv === 0 : tv !== 0;
    tabelas.push({ tag: tag, len: transformada ? base128() : orig });
  }
  const dados = zlib.brotliDecompressSync(b.subarray(p));
  let off = 0, cmap = null;
  tabelas.forEach(function (t) { if (t.tag === 'cmap') cmap = dados.subarray(off, off + t.len); off += t.len; });
  if (!cmap) return null;
  const cps = new Set();
  for (let i = 0, n = cmap.readUInt16BE(2); i < n; i++) {
    const o = cmap.readUInt32BE(8 + i * 8);
    const fmt = cmap.readUInt16BE(o);
    if (fmt === 4) {
      const seg = cmap.readUInt16BE(o + 6) / 2;
      for (let s = 0; s < seg; s++) {
        const fim = cmap.readUInt16BE(o + 14 + s * 2), ini = cmap.readUInt16BE(o + 16 + seg * 2 + s * 2);
        for (let c = ini; c <= fim && c < 0xffff; c++) cps.add(c);
      }
    } else if (fmt === 12) {
      for (let g = 0, ng = cmap.readUInt32BE(o + 12); g < ng; g++) {
        const ini = cmap.readUInt32BE(o + 16 + g * 12), fim = cmap.readUInt32BE(o + 20 + g * 12);
        for (let c = ini; c <= fim; c++) cps.add(c);
      }
    }
  }
  return cps;
}
(function () {
  ok(fs.existsSync(FONTE), 'devia existir a Nunito cirílica (assets/fontes/nunito-cyrillic-wght-normal.woff2)');
  if (!fs.existsSync(FONTE)) return;
  let cps = null;
  try { cps = cmapWoff2(FONTE); } catch (e) { cps = null; }
  ok(cps !== null, 'não foi possível ler a tabela cmap da Nunito cirílica');
  if (cps) {
    const faltam = Array.from(LETRAS_RU).filter(function (ch) { return !cps.has(ch.codePointAt(0)); });
    ok(faltam.length === 0, 'a Nunito cirílica devia ter todas as letras russas; faltam: ' + faltam.join(' '));
  }
  const face = html.match(/@font-face\s*\{[^}]*nunito-cyrillic-wght-normal\.woff2[^}]*\}/);
  ok(face !== null, 'o index.html devia ter o @font-face da Nunito cirílica');
  ok(face && /unicode-range:[^;]*U\+0400-045F/i.test(face[0]), 'o @font-face da Nunito cirílica devia cobrir U+0400-045F (todas as letras russas, ё incluído)');
  ok(!/<link[^>]*preload[^>]*nunito-cyrillic/i.test(html), 'a fonte cirílica não se pré-carrega');
})();

// ---------------------------------------------------------------- c) glossário
(function () {
  ok(fs.existsSync(GLOSSARIO), 'devia existir mestre/GLOSSARIO-RU.md');
  const txt = fs.existsSync(GLOSSARIO) ? fs.readFileSync(GLOSSARIO, 'utf8') : '';
  ['## O código da língua: `ru`', '## Regras', '## Nomes que não se traduzem', '## Nomes portugueses: transcrição cirílica', '## Lugares e recursos da Quinta', '## Vinho e destilação', '## Pessoas', '## Provas às cegas'].forEach(function (s) {
    ok(txt.indexOf(s) !== -1, 'o glossário devia ter a secção «' + s + '»');
  });
  ok(/«ты»/.test(txt) && /ru-RU/.test(txt) && /[Nn]unca «граппа»\/«grappa»/.test(txt) && /nunca «Fygmo 2»/.test(txt) && /«ё» sempre/.test(txt) && /Algarismos ocidentais/.test(txt), 'o glossário devia ter as regras: «ты», ru-RU, nunca «grappa», nunca «Fygmo 2», «ё» sempre, algarismos ocidentais');
  ['Консоада', 'Болу-Рей', 'Фолар', 'Манжерику', 'Сардиньяда', 'Арраял', 'Жанейраш', 'Жеропига', 'рабанадаш', 'фильош', 'агуа-пе', 'марноту', 'редура', 'дежбойя', 'энтрекашку', 'макия', 'Сетубал', 'Аррабида'].forEach(function (w) {
    ok(txt.indexOf(w) !== -1, 'o glossário devia fixar a transcrição «' + w + '»');
  });
  ['Молодое', 'Золотистое', 'Янтарное', 'Медное', 'день', 'час', 'год', 'лет', 'месяц', 'неделя'].forEach(function (w) {
    ok(txt.indexOf(w) !== -1, 'o glossário devia ter, nas provas às cegas, «' + w + '»');
  });
})();

// ---------------------------------------------------------------- d) TRANSLATIONS.ru
const pt = ev('TRANSLATIONS.pt');
const ru = ev('TRANSLATIONS.ru');
const marc = function (x) { return (String(x).match(/\{[^}]*\}/g) || []).sort().join(','); };
const tags = function (x) { return (String(x).match(/<[^>]*>/g) || []).join(''); };
const simb = function (x) { return (String(x).match(/[\u{1F300}-\u{1FAFF}☀-➿⬅×·«»+%…—]/gu) || []).join(''); };
const digitos = function (x) { return (String(x).replace(/\{[^}]*\}/g, '').match(/\d+/g) || []).sort().join(','); };
// Em JS \b não conhece o cirílico: as fronteiras de palavra fazem-se à mão.
const CIR = 'а-яёА-ЯЁ';
const LAT = 'A-Za-zÀ-ÿ';
const palavraRu = function (re, flags) { return new RegExp('(?:^|[^' + CIR + '])(?:' + re + ')(?![' + CIR + '])', flags === undefined ? 'i' : flags); };
// Género dirigido ao jogador: «ты» + verbo no passado ou adjetivo curto; e as palavras com género que chamam o jogador.
const PASSADO_TY = palavraRu('ты\\s+(?:уже\\s+|тоже\\s+|сам[аи]?\\s+|ещё\\s+|не\\s+)?[' + CIR + ']+(?:л|ла|ло|ли|лся|лась)');
const CURTO_TY = palavraRu('(?:ты|тебе)\\s+(?:уже\\s+|не\\s+)?(?:готов[аы]?|рад[аы]?|должен|должна|уверен[аы]?|прав[аы]?|сам[аи]?|один|одна|молодец)');
const CHAMAR = palavraRu('сосед|соседка|дружище|друг мой|дорогой|дорогая|милый|милая');
// «ё» sempre: estas grafias sem «ё» são recusadas.
// (Só as formas que levam «ё»: «желтеть», «тепло», «легко», «пчела», «чернила» escrevem-se com «е».)
const ADJ = '(?:ый|ий|ая|ое|ые|ие|ого|ой|ую|ым|им|ых|их|ыми|ими|ому|ом)';
const SEM_YO = palavraRu('еще|ее|мед|меда|медом|меду|пчелы|пчел|пчелам|пчелами|пчелах|желт' + ADJ + '|тепл' + ADJ + '|черн' + ADJ + '|легк' + ADJ + '|вперед|идет|дает|пес|ждет|зелен' + ADJ, 'i');
// Substantivos concordados com {n} (as formas que mudam com o número): recusados colados a um {marcador}.
const CONCORDADO = /\{[a-z]+\}\s+(?:бутыл|капел|кап[ле]|винограда|ягод|заказ|дн[еяи]|дней|раз[а]?\b|очк|единиц|порци|монет|стих|рифм|недел|час|минут|год|лет)/i;
function grafia(rotulo, x) {
  ok(typeof x === 'string' && x.trim() !== '', rotulo + ' em ru devia ser um texto não vazio');
  x = String(x);
  const semMarc = x.replace(/\{[^}]*\}/g, '');
  ok(!/Fygmo ?2\b|Fygmo ii|Fygmo Ii|Фигмо|Йоши|Чизо|Yoshi Cat|Yoshi_Cat/.test(x), rotulo + ' em ru: YoshiCat, Fygmo II e Chizo ficam em latim (e nunca «Fygmo 2»): ' + x);
  ok(!/grappa|граппа|чача/i.test(x), rotulo + ' em ru: a aguardente nunca é «grappa»/«граппа» nem «чача»: ' + x);
  ok(!/[<>&]/.test(x.replace(/<[^>]*>/g, '')), rotulo + ' em ru tem < > ou & fora de tags');
  ok(!/["“”„‚‘’']/.test(x.replace(/<[^>]*>/g, '')), rotulo + ' em ru: as aspas são «» (sem " “ ” „ nem apóstrofos): ' + x);
  ok(!/[іїєґІЇЄҐ]/.test(x), rotulo + ' em ru tem letras ucranianas (і ї є ґ): ' + x);
  ok(!new RegExp('[' + LAT + '][' + CIR + ']|[' + CIR + '][' + LAT + ']').test(semMarc), rotulo + ' em ru mistura letras latinas e cirílicas na mesma palavra: ' + x);
  ok(x === x.trim() && !/ {2}|\s[.,;:!?]/.test(x), rotulo + ' em ru tem espaços a mais: ' + x);
  ok(!PASSADO_TY.test(x) && !CURTO_TY.test(x), rotulo + ' em ru: «ты» com passado ou adjetivo curto marca o género de quem joga; usa presente, impessoal ou particípio: ' + x);
  ok(!CHAMAR.test(x), rotulo + ' em ru: não se chama o jogador por uma palavra com género: ' + x);
  ok(!SEM_YO.test(x), rotulo + ' em ru: escreve-se sempre «ё» (ещё, её, мёд, жёлтый…): ' + x);
  ok(!CONCORDADO.test(x), rotulo + ' em ru: substantivo concordado com um {n} (o russo tem 3 formas); usa «Бутылок: {n}» ou «+{n} к репутации»: ' + x);
  ok(!/\b(não|você|também|está|para|uma|Quinta|Moscatel|Sr\.|Dr\.|Dona|the|and|und|der|die|das|della|il)\b/.test(semMarc), rotulo + ' em ru tem uma palavra de outra língua (ou Quinta/Moscatel/Sr./Dr. em latim): ' + x);
}
ok(ru !== undefined, 'devia existir TRANSLATIONS.ru');
if (ru) {
  const chavesPt = Object.keys(pt);
  const extra = Object.keys(ru).filter(function (k) { return chavesPt.indexOf(k) === -1; });
  ok(extra.length === 0, 'TRANSLATIONS.ru tem chaves que não existem em pt: ' + extra.slice(0, 5).join(', '));
  const faltam = chavesPt.filter(function (k) { return ru[k] === undefined || String(ru[k]).trim() === ''; });
  ok(faltam.length === 0, 'TRANSLATIONS.ru devia ter todas as chaves de pt; faltam ' + faltam.length + ': ' + faltam.slice(0, 5).join(', '));
  ok(Object.keys(ru).join() === chavesPt.join(), 'TRANSLATIONS.ru devia ter as chaves pela mesma ordem que pt');
  const IGUAIS_A_PT = /^(colecao\.quantidade|caderno\.porGanhar|perfil\.diag\.nada|lingua\.(pt|ptbr|en|es|fr|de|it|uk|ind|ru))$/;
  Object.keys(ru).forEach(function (k) {
    if (pt[k] === undefined) return;
    ok(marc(ru[k]) === marc(pt[k]), 'a chave ' + k + ' em ru devia ter os mesmos {marcadores} que pt');
    ok(tags(ru[k]) === tags(pt[k]), 'a chave ' + k + ' em ru devia ter as mesmas tags que pt');
    ok(simb(ru[k]) === simb(pt[k]), 'a chave ' + k + ' em ru devia ter os mesmos símbolos que pt (— · × … + % « » e emojis só onde pt os tem): ' + ru[k]);
    ok(digitos(ru[k]) === digitos(pt[k]), 'a chave ' + k + ' em ru devia ter os mesmos algarismos que pt: ' + ru[k]);
    ['YoshiCat', 'Fygmo II', 'Chizo'].forEach(function (termo) {
      if (pt[k].indexOf(termo) !== -1) ok(String(ru[k]).indexOf(termo) !== -1, 'a chave ' + k + ' em ru devia manter «' + termo + '» em latim');
    });
    if (/^lingua\.(pt|ptbr|en|es|fr|de|it|uk|ind)$/.test(k)) { ok(ru[k] === pt[k], 'o nome da língua ' + k + ' é igual em todas as línguas'); return; }
    grafia('a chave ' + k, ru[k]);
    if (!IGUAIS_A_PT.test(k)) ok(new RegExp('[' + CIR + ']').test(ru[k]) && ru[k] !== pt[k], 'a chave ' + k + ' em ru devia estar em russo: ' + ru[k]);
  });
  ok(Object.keys(ru).some(function (k) { return /Fygmo II/.test(ru[k]); }), 'o russo devia dizer «Fygmo II»');
  // Termos fixos do glossário (mestre/GLOSSARIO-RU.md)
  const fixos = {
    'nav.quinta': 'Усадьба', 'nav.adega': 'Винодельня', 'nav.vinha': 'Виноградник', 'stat.gotas': 'Капли', 'stat.uvas': 'Виноград',
    'stat.reputacao': 'Репутация', 'adega.reservaTitulo': 'Резервный погреб', 'adega.recursoBagaco': 'Выжимки', 'adega.recursoBagaceira': 'Виноградная водка',
    'adega.recursoAguardente': 'Винный спирт', 'lagar.title': 'Давильня', 'camara.title': 'Дегустационный зал', 'roxo.title': 'Фиолетовая лоза',
    'nivel.nome.10': 'Мускат Рошу', 'caderno.title': 'Тетрадь Fygmo', 'ronda.tituloPedido': 'Обход Chizo', 'quinta.sinal.prova': 'Слепая дегустация',
    'rima.title': 'Рифма дня', 'palavras.title': 'Слова Усадьбы', 'enciclopedia.title': 'Энциклопедия муската', 'estrada.title': 'Дорога',
    'adega.garrafaJovem': 'Молодое', 'adega.garrafaDourado': 'Золотистое', 'adega.garrafaAmbar': 'Янтарное', 'adega.garrafaCobre': 'Медное',
    'visita.nome.valentim': 'сеньор Валентин', 'visita.nome.marisa': 'Мариза', 'visita.nome.henrique': 'доктор Энрике',
    'oferta.a.valentim': 'сеньору Валентину', 'oferta.a.marisa': 'Маризе', 'oferta.a.henrique': 'доктору Энрике',
    'estrada.mesaSadoBtn': 'Накрыть Стол Саду', 'estrada.moinhoBtnFechar': 'Закрыть шлюз', 'objetivos.selosLabel': 'Печати:'
  };
  Object.keys(fixos).forEach(function (k) { ok(ru[k] === fixos[k], 'termo do glossário: ' + k + ' em ru é «' + fixos[k] + '» (está «' + ru[k] + '»)'); });
  ok(Object.keys(ru).filter(function (k) { return /Reputação/.test(pt[k]) && /\+\{/.test(pt[k]); }).every(function (k) { return /к репутации/.test(ru[k]) || /Репутация/.test(ru[k]); }), 'a Reputação com +{n} diz-se sempre «+{n} к репутации»');
  ok(!Object.keys(ru).some(function (k) { return /мускатель|Москатель|Мошкател/i.test(ru[k]); }), 'o Moscatel é «мускат» (sem outras grafias)');
  // A reserva é o português, chave a chave, nunca o inglês: tira-se uma chave a ru e vê-se o que t() dá.
  const chave = 'camara.fala';
  const r = ev('(function () { const k = ' + JSON.stringify(chave) + ', c = Object.assign({}, TRANSLATIONS.ru); delete TRANSLATIONS.ru[k]; currentLang = "ru"; const r = t(k); currentLang = "pt"; Object.keys(TRANSLATIONS.ru).forEach(function (x) { delete TRANSLATIONS.ru[x]; }); Object.assign(TRANSLATIONS.ru, c); return r; })()');
  ok(r === pt[chave], 'uma chave sem russo devia dar o português (pt), chave a chave, nunca o inglês');
  ok(ev('(function () { currentLang = "ru"; const r = t(' + JSON.stringify(chave) + '); currentLang = "pt"; return r; })()') === ru[chave], 'com currentLang "ru" t() devia dar o texto russo');
  ok(ev('Object.keys(TRANSLATIONS.ru).join()') === chavesPt.join(), 'o teste da reserva não devia mudar a ordem das chaves');
}
ok(ev('(function () { currentLang = "ru"; const r = textoNaLingua({ pt: "P", en: "E", es: "S" }); currentLang = "pt"; return r; })()') === 'P', 'textoNaLingua sem ru devia dar o português');
ok(ev('(function () { currentLang = "ru"; const r = textoNaLingua({ pt: "P", en: "E", es: "S", ru: "Р" }); currentLang = "pt"; return r; })()') === 'Р', 'textoNaLingua com ru devia dar o russo (quando a língua estiver ligada)');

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
  ok(PROT.ru !== undefined, 'PROTEGER_STRINGS.ru devia existir');
  const folhasPt = achatar(PROT.pt, '', []);
  const folhas = achatar(PROT.ru || {}, '', []);
  ok(folhas.map(function (x) { return x[0]; }).join(',') === folhasPt.map(function (x) { return x[0]; }).join(','), 'PROTEGER_STRINGS.ru devia ter exatamente as chaves (e listas do mesmo tamanho) de PROTEGER_STRINGS.pt');
  folhas.forEach(function (x, i) {
    if (typeof x[1] === 'number') { ok(folhasPt[i] && x[1] === folhasPt[i][1], 'Proteger ' + x[0] + ' (opção certa) em ru devia ser igual à de pt'); return; }
    grafia('Proteger ' + x[0], x[1]);
    if (folhasPt[i]) {
      ok(marc(x[1]) === marc(folhasPt[i][1]), 'Proteger ' + x[0] + ' em ru devia ter os mesmos {marcadores} que pt');
      ok(digitos(x[1]) === digitos(folhasPt[i][1]), 'Proteger ' + x[0] + ' em ru devia ter os mesmos algarismos que pt');
      ok(new RegExp('[' + CIR + ']').test(x[1]), 'Proteger ' + x[0] + ' em ru devia estar em russo');
    }
  });
  ok(folhas.some(function (x) { return /Fygmo II/.test(x[1]); }), 'Proteger em ru devia dizer «Fygmo II»');
  // Capítulos
  const capPt = ev('JSON.stringify(Object.keys(CAPITULOS_STRINGS.pt).map(function (k) { return k + ":" + Object.keys(CAPITULOS_STRINGS.pt[k]).join("|"); }))');
  ok(ev('CAPITULOS_STRINGS.ru !== undefined') && ev('JSON.stringify(Object.keys(CAPITULOS_STRINGS.ru).map(function (k) { return k + ":" + Object.keys(CAPITULOS_STRINGS.ru[k]).join("|"); }))') === capPt, 'CAPITULOS_STRINGS.ru devia ter as chaves de CAPITULOS_STRINGS.pt, pela mesma ordem');
  const capTextos = JSON.parse(ev('JSON.stringify(CAPITULOS_STRINGS.ru || {})'));
  const capTextosPt = JSON.parse(ev('JSON.stringify(CAPITULOS_STRINGS.pt)'));
  Object.keys(capTextos).forEach(function (k) {
    Object.keys(capTextos[k]).forEach(function (c) {
      grafia('capítulo ' + k + '.' + c, capTextos[k][c]);
      ok(marc(capTextos[k][c]) === marc(capTextosPt[k][c]) && digitos(capTextos[k][c]) === digitos(capTextosPt[k][c]), 'capítulo ' + k + '.' + c + ' em ru devia ter os mesmos {marcadores} e algarismos que pt');
    });
  });
  ok(capTextos.cap5 && /Янтарн/.test(capTextos.cap5.objetivo), 'o objetivo do capítulo 5 em ru diz «Янтарной»');
  // Visitas e encomendas
  const NOCODIGO = 'VISITAS.filter(function (v) { return !DADOS_ACRESCENTADOS.visitas.some(function (d) { return d.id === v.id; }); })';
  ok(ev(NOCODIGO + '.length > 0 && ' + NOCODIGO + '.every(function (v) { return typeof v.texto.ru === "string" && v.texto.ru.trim() !== ""; })'), 'todas as visitas de js/visitas.js precisam de texto.ru');
  ok(ev('VISITAS_PERSONAGENS.every(function (p) { return p.nome.ru && p.papel.ru; })'), 'as personagens precisam de nome.ru e papel.ru');
  ok(ev('VISITAS_TEXTO_POR_ESCREVER.ru === VISITAS_POR_ESCREVER'), 'VISITAS_TEXTO_POR_ESCREVER devia ter ru');
  ok(ev('["valentim","marisa","henrique"].every(function (p) { return VISITAS_BAGACEIRA_FALAS[p].ru; })'), 'as falas da bagaceira precisam de ru');
  ok(['valentim', 'marisa', 'henrique', 'geral'].every(function (p) { return FALAS_PEDIDO[p].ru && FALAS_OBRIGADO[p].ru; }), 'as falas das encomendas precisam de ru');
  const pares = JSON.parse(ev('JSON.stringify([].concat(' + NOCODIGO + '.map(function (v) { return [v.texto.ru, v.texto.pt]; }), VISITAS_PERSONAGENS.map(function (p) { return [p.nome.ru + " " + p.papel.ru, p.nome.pt + " " + p.papel.pt]; }), Object.keys(VISITAS_BAGACEIRA_FALAS).map(function (k) { return [VISITAS_BAGACEIRA_FALAS[k].ru, VISITAS_BAGACEIRA_FALAS[k].pt]; })))'));
  [FALAS_PEDIDO, FALAS_OBRIGADO].forEach(function (d) { Object.keys(d).forEach(function (k) { pares.push([d[k].ru, d[k].pt]); }); });
  pares.forEach(function (x, i) {
    grafia('visitas/encomendas #' + i, x[0]);
    ok(digitos(x[0]) === digitos(x[1]), 'visitas/encomendas #' + i + ' em ru devia ter os mesmos algarismos que pt');
  });
  ok(ev('VISITAS_PERSONAGENS.map(function (p) { return p.nome.ru; }).join("|")') === 'Сеньор Валентин|Мариза|Доктор Энрике', 'os nomes das personagens em ru: Сеньор Валентин, Мариза, Доктор Энрике');
  ok(pares.some(function (x) { return /сеньор Валентин/.test(x[0]); }) && pares.some(function (x) { return /жеропига/.test(x[0]); }), 'nas frases em ru o senhor é «сеньор Валентин» e a jeropiga «жеропига» (transcrição)');
  // O nome do Dr. Henrique na prova (sem artigo; o russo não tem artigos).
  const srcProva = fs.readFileSync(path.join(JS_DIR, 'prova-jogo.js'), 'utf8');
  const fnProva = /function provaNomeHenrique\(\) \{[\s\S]*?\n\}/.exec(srcProva);
  if (fnProva && ru) ok(vm.runInNewContext(fnProva[0] + '; provaNomeHenrique()', { t: function (k) { return ru[k]; } }) === 'доктор Энрике', 'na prova o nome do Dr. Henrique em ru é «доктор Энрике»');

  // ---------------------------------------------------------------- f) nada da parte 1 em falta onde há fr
  const chavesFr = ev('Object.keys(TRANSLATIONS.fr)'), chavesRu = new Set(ev('Object.keys(TRANSLATIONS.ru || {})'));
  const semRu = chavesFr.filter(function (k) { return !chavesRu.has(k); });
  ok(semRu.length === 0, 'chaves de i18n com fr e sem ru: ' + semRu.slice(0, 8).join(', ') + (semRu.length > 8 ? ' … (' + semRu.length + ')' : ''));
  const nomesConst = [];
  fs.readdirSync(JS_DIR).forEach(function (f) { if (/\.js$/.test(f)) (fs.readFileSync(path.join(JS_DIR, f), 'utf8').match(/^(?:const|let|var) [A-Z][A-Z0-9_]+(?= =)/gm) || []).forEach(function (m) { nomesConst.push(m.split(' ')[1]); }); });
  const completo = JSON.parse(ev('(function (nomes) { const faltas = [], vistos = new Set(); let nos = 0; function achatar(o, p, r) { if (o && typeof o === "object") Object.keys(o).forEach(function (k) { achatar(o[k], p + "." + k, r); }); else r.push(p); return r; } function andar(o, p, d) { if (!o || typeof o !== "object" || vistos.has(o) || d > 12) return; vistos.add(o); if (Object.prototype.hasOwnProperty.call(o, "fr") && (typeof o.fr === "string" || typeof o.fr === "object")) { nos++; if (o.ru === undefined) faltas.push(p + " (sem ru)"); else { const a = achatar(o.fr, "", []), b = new Set(achatar(o.ru, "", [])); a.forEach(function (k) { if (!b.has(k)) faltas.push(p + k + " (ru não tem a chave)"); }); } } Object.keys(o).forEach(function (k) { if (k !== "ru") andar(o[k], p + "." + k, d + 1); }); } nomes.forEach(function (n) { let v; try { v = eval(n); } catch (e) { return; } andar(v, n, 0); }); return JSON.stringify({ nos: nos, faltas: faltas }); })(' + JSON.stringify(nomesConst) + ')'));
  ok(completo.nos >= 200, 'a verificação de textos em falta devia percorrer pelo menos 200 textos com fr (percorreu ' + completo.nos + ')');
  const PARTE1 = /^(TRANSLATIONS|PROTEGER_STRINGS|CAPITULOS_STRINGS|VISITAS_PERSONAGENS|VISITAS_TEXTO_POR_ESCREVER|VISITAS_BAGACEIRA_FALAS|ENCOMENDAS_FALAS_PEDIDO|ENCOMENDAS_FALAS_OBRIGADO)\./;
  const visitasDoCodigo = new Set(JSON.parse(ev('JSON.stringify(' + NOCODIGO + '.map(function (v) { return v.id; }))')));
  const faltasParte1 = completo.faltas.filter(function (f) {
    if (PARTE1.test(f)) return true;
    const m = /^VISITAS\.(\d+)\./.exec(f);
    return m !== null && visitasDoCodigo.has(ev('VISITAS[' + m[1] + '].id'));
  });
  // Os encomendas não correm no vm: confere-se à parte (já acima) que cada fala tem ru.
  ok(faltasParte1.length === 0, 'textos da parte 1 com fr e sem ru: ' + faltasParte1.slice(0, 8).join('; '));
  if (process.env.RU_COMPLETO_VERBOSO) {
    console.log('Textos com fr verificados: ' + completo.nos + '; chaves de i18n fr: ' + chavesFr.length + ', ru: ' + chavesRu.size + '; sem ru (partes 2 a 4): ' + completo.faltas.length);
    const grupos = {};
    completo.faltas.forEach(function (f) { const g = f.split('.')[0]; grupos[g] = (grupos[g] || 0) + 1; });
    console.log(JSON.stringify(grupos));
  }
})();

if (falhas > 0) { console.log('\n' + falhas + ' falha(s).'); process.exit(1); }
console.log('OK: o russo (parte 1) está traduzido e ' + (ativa ? 'ligado' : 'escondido') + ' (LINGUA_RU_ATIVA = ' + ativa + ').');
