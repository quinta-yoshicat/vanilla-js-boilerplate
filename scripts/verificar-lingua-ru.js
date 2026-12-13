#!/usr/bin/env node
// O russo (ru) é uma língua OPCIONAL e está DESLIGADA (constante única LINGUA_RU_ATIVA = false, em js/i18n.js). Partes 1 a 3 de 4.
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
// f) Nada das partes 1 a 3 em falta onde há fr: só a Enciclopédia e as rimas (parte 4) podem faltar (RU_COMPLETO_VERBOSO=1 conta-as).
// g) Parte 2: as 8 festas (FESTAS_STRINGS.*.ru com a forma de pt: chaves, listas e opção certa), o Caderno (15 páginas) e a
//    Estrada (todos os textos com fr têm ru): grafia, {marcadores}, algarismos e símbolos iguais a pt, palavras portuguesas das
//    festas em cirílico (Консоада, Болу-Рей, Жеропига…), vizinhos «Сеньор/Сеньора X», bens com os nomes do glossário.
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
const DADOS_DIR = process.env.DADOS_DIR || path.join(RAIZ, 'dados');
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
  ['## O código da língua: `ru`', '## Regras', '## Nomes que não se traduzem', '## Nomes portugueses: transcrição cirílica', '## Lugares e recursos da Quinta', '## Vinho e destilação', '## Pessoas', '## Festas (parte 2)', '## Estrada (parte 2)', '## Caderno dos Fygmos (parte 2)', '## Dados (parte 3)', '## Provas às cegas'].forEach(function (s) {
    ok(txt.indexOf(s) !== -1, 'o glossário devia ter a secção «' + s + '»');
  });
  ok(/«ты»/.test(txt) && /ru-RU/.test(txt) && /[Nn]unca «граппа»\/«grappa»/.test(txt) && /nunca «Fygmo 2»/.test(txt) && /«ё» sempre/.test(txt) && /Algarismos ocidentais/.test(txt), 'o glossário devia ter as regras: «ты», ru-RU, nunca «grappa», nunca «Fygmo 2», «ё» sempre, algarismos ocidentais');
  ['Консоада', 'Болу-Рей', 'Фолар', 'Манжерику', 'Сардиньяда', 'Арраял', 'Жанейраш', 'Жеропига', 'рабанадаш', 'фильош', 'агуа-пе', 'марноту', 'редура', 'дежбойя', 'энтрекашку', 'макия', 'Сетубал', 'Аррабида'].forEach(function (w) {
    const i = txt.indexOf('## Nomes portugueses'), j = txt.indexOf('\n## ', i + 5);
    ok(i !== -1 && txt.slice(i, j === -1 ? undefined : j).indexOf(w) !== -1, 'o glossário devia fixar a transcrição «' + w + '» (na secção da transcrição)');
  });
  ['Рождество', 'Полуночная месса', 'День волхвов', 'Народные праздники святых', 'Ярмарка Сантьягу', 'Праздник сбора винограда в Палмеле', 'Сеньор Жоакин', 'Сеньора Амелия', 'Орешки пинии из Алкасера', 'Ничего не потеряно'].forEach(function (w) {
    ok(txt.indexOf(w) !== -1, 'o glossário devia fixar o termo da parte 2 «' + w + '»');
  });
  ok(/\| lagar de azeite[^|\n]*\| маслодавильня/.test(txt), 'o glossário devia fixar «lagar de azeite» = «маслодавильня»');
  ['Мускат Аррабиды', 'Мускат Рабелу', 'поузада', 'Ассобиадор', 'алвара режиу', 'маслодавильня', 'Фаваюш', 'Открой 3 истории'].forEach(function (w) {
    ok(txt.indexOf(w) !== -1, 'o glossário devia fixar o termo da parte 3 «' + w + '»');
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
// («Дорогой YoshiCat» numa carta dos Fygmos fala com a personagem pelo nome, e o YoshiCat é masculino: aceita-se.)
const CHAMAR = palavraRu('сосед|соседка|дружище|друг мой|дорогой(?! YoshiCat)|дорогая|милый|милая');
// «ё» sempre: estas grafias sem «ё» são recusadas.
// (Só as formas que levam «ё»: «желтеть», «тепло», «легко», «пчела», «чернила» escrevem-se com «е».)
const ADJ = '(?:ый|ий|ая|ое|ые|ие|ого|ой|ую|ым|им|ых|их|ыми|ими|ому|ом)';
const SEM_YO = palavraRu('еще|ее|мед|меда|медом|меду|пчелы|пчел|пчелам|пчелами|пчелах|желт' + ADJ + '|тепл' + ADJ + '|черн' + ADJ + '|легк' + ADJ + '|вперед|идет|дает|пес|ждет|зелен' + ADJ, 'i');
// Substantivos concordados com {n} (as formas que mudam com o número): recusados colados a um {marcador}.
const CONCORDADO = /\{[a-z]+\}\s+(?:бутыл|капел|кап[ле]|винограда|ягод|заказ|дн[еяи]|дней|раз[а]?\b|очк|единиц|порци|монет|стих|рифм|недел|час|минут|год|лет)/i;
const NAO_CHACHA = palavraRu('чач(?:а|и|е|у|ей|ой|ою)');
function grafia(rotulo, x) {
  ok(typeof x === 'string' && x.trim() !== '', rotulo + ' em ru devia ser um texto não vazio');
  x = String(x);
  const semMarc = x.replace(/\{[^}]*\}/g, '');
  ok(!/Fygmo ?2\b|Fygmo ii|Fygmo Ii|Фигмо|Йоши|Чизо|Yoshi Cat|Yoshi_Cat/.test(x), rotulo + ' em ru: YoshiCat, Fygmo II e Chizo ficam em latim (e nunca «Fygmo 2»): ' + x);
  ok(!/grappa|грапп/i.test(x) && !NAO_CHACHA.test(x), rotulo + ' em ru: a aguardente nunca é «grappa»/«граппа» nem «чача» (em nenhum caso: граппой, чачи…): ' + x);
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
  // Na parte 4 chegam a Enciclopédia (ENCYCLOPEDIA_ENTRIES.ru) e as rimas (RIMAS.*.ru): só essas podem ainda faltar.
  const PARTE4 = /^(ENCYCLOPEDIA_ENTRIES|RIMAS)\b/;
  const faltasAte3 = completo.faltas.filter(function (f) { return !PARTE4.test(f); });
  ok(faltasAte3.length === 0, 'textos das partes 1 a 3 com fr e sem ru: ' + faltasAte3.slice(0, 8).join('; ') + (faltasAte3.length > 8 ? ' … (' + faltasAte3.length + ')' : ''));
  if (process.env.RU_COMPLETO_VERBOSO) {
    console.log('Textos com fr verificados: ' + completo.nos + '; chaves de i18n fr: ' + chavesFr.length + ', ru: ' + chavesRu.size + '; sem ru (parte 4): ' + completo.faltas.length);
    const grupos = {};
    completo.faltas.forEach(function (f) { const g = f.split('.')[0]; grupos[g] = (grupos[g] || 0) + 1; });
    console.log(JSON.stringify(grupos));
  }
})();

// h) Parte 3: dados/ (visitas, níveis, histórias, capítulos, objetivos, palavras e provas; sem a Enciclopédia e as rimas): ru em
//    todos os textos com fr, logo a seguir ao uk; grafia, números e símbolos de pt; palavras portuguesas em cirílico; Prova às cegas
//    sem números, palavras de tempo, Fygmo nem nome de cor (a linha que ensina diz só a sua); o jogo aceita e guarda o ru e recusa
//    o mesmo que este teste.
// ---------------------------------------------------------------- g) parte 2: festas, Caderno e Estrada
(function () {
  // As palavras portuguesas das festas ficam, transcritas em cirílico (glossário): onde pt tem a palavra, ru tem a transcrição
  // (em qualquer caso gramatical) e nunca a forma latina.
  const MANTER = { 'consoada': 'консоад', 'bolo-rei': 'болу-рей', 'folar': 'фолар', 'manjerico': 'манжерику', 'sardinhada': 'сардиньяд', 'arraial': 'арраял', 'janeiras': 'жанейраш', 'jeropiga': 'жеропиг', 'rabanadas': 'рабанадаш', 'filhós': 'фильош', 'água-pé': 'агуа-пе' };
  // Símbolos iguais a pt; as aspas direitas de pt ("…") passam a «» em ru.
  const simbPt = function (x) { return simb(String(x).replace(/"([^"]*)"/g, '«$1»')); };
  const texto = function (rotulo, x, xpt) {
    ok(typeof x === 'string' && (xpt.charAt(0) === ' ') === (x.charAt(0) === ' '), rotulo + ' em ru devia começar por espaço só quando pt começa');
    if (typeof x !== 'string') return;
    grafia(rotulo, xpt.charAt(0) === ' ' ? x.slice(1) : x);
    ok(new RegExp('[' + CIR + ']').test(x), rotulo + ' em ru devia estar em russo: ' + x);
    ok(marc(x) === marc(xpt), rotulo + ' em ru devia ter os mesmos {marcadores} que pt');
    ok(digitos(x) === digitos(xpt), rotulo + ' em ru devia ter os mesmos algarismos que pt: ' + x);
    ok(simb(x) === simbPt(xpt), rotulo + ' em ru devia ter os mesmos símbolos que pt (— … « » e emojis só onde pt os tem): ' + x);
    ['YoshiCat', 'Fygmo II', 'Chizo'].forEach(function (termo) { if (xpt.indexOf(termo) !== -1) ok(x.indexOf(termo) !== -1, rotulo + ' em ru devia manter «' + termo + '» em latim: ' + x); });
    Object.keys(MANTER).forEach(function (w) {
      if (xpt.toLowerCase().indexOf(w) !== -1) ok(x.toLowerCase().indexOf(MANTER[w]) !== -1, rotulo + ' em ru devia dizer «' + MANTER[w] + '…» (transcrição de «' + w + '»): ' + x);
      ok(x.toLowerCase().indexOf(w) === -1, rotulo + ' em ru: «' + w + '» escreve-se em cirílico: ' + x);
    });
  };
  // Festas: o bloco ru de cada festa tem exatamente a forma de pt (mesmas chaves, mesmas listas, mesma opção certa).
  const FESTAS = constDe('festas.js', 'FESTAS_STRINGS');
  let nFestas = 0;
  const comparar = function (rotulo, pt, x) {
    if (pt !== null && typeof pt === 'object') {
      ok(x !== null && typeof x === 'object' && Array.isArray(pt) === Array.isArray(x), rotulo + ' em ru devia ter a mesma forma que pt');
      if (x === null || typeof x !== 'object') return;
      ok(Object.keys(x).join(',') === Object.keys(pt).join(','), rotulo + ' em ru devia ter as mesmas chaves (e o mesmo número de itens), pela mesma ordem, que pt');
      Object.keys(pt).forEach(function (k) { if (x[k] !== undefined) comparar(rotulo + '.' + k, pt[k], x[k]); });
      return;
    }
    if (typeof pt === 'number') { ok(x === pt, rotulo + ' (opção certa) em ru devia ser igual à de pt'); return; }
    nFestas++;
    texto(rotulo, x, pt);
  };
  Object.keys(FESTAS).forEach(function (festa) {
    ok(FESTAS[festa].ru !== undefined, 'a festa ' + festa + ' devia ter o bloco ru');
    if (FESTAS[festa].ru !== undefined) comparar('festa ' + festa, FESTAS[festa].pt, FESTAS[festa].ru);
    const linguas = Object.keys(FESTAS[festa]);
    ok(linguas.indexOf('ru') === linguas.indexOf('uk') + 1, 'a festa ' + festa + ': o bloco ru vem a seguir ao uk');
  });
  ok(Object.keys(FESTAS).length >= 8, 'devia haver pelo menos 8 festas');
  ok(nFestas >= 300, 'as festas em ru deviam ter pelo menos 300 textos (têm ' + nFestas + ')');
  const festasRu = JSON.stringify(Object.keys(FESTAS).map(function (f) { return FESTAS[f].ru; }));
  ok(/Fygmo II/.test(festasRu) && /YoshiCat/.test(festasRu), 'as festas em ru deviam dizer «Fygmo II» e «YoshiCat»');
  ok(/Усадьб/.test(festasRu) && /Полуночн/.test(festasRu) && /Дня волхвов/.test(festasRu), 'termos das festas: Усадьба, Полуночная месса, День волхвов');
  // Caderno
  const CADERNO = constDe('caderno.js', 'CADERNO_PAGINAS');
  ok(CADERNO.length >= 15, 'o Caderno devia ter pelo menos 15 páginas');
  CADERNO.forEach(function (p) {
    ok(p.ru !== undefined, 'a página ' + p.id + ' do Caderno devia ter ru');
    if (!p.ru) return;
    ok(Object.keys(p.ru).join() === 'titulo,corpo', 'Caderno ' + p.id + ' em ru só tem titulo e corpo');
    texto('Caderno ' + p.id + ' título', p.ru.titulo, p.pt.titulo);
    texto('Caderno ' + p.id + ' corpo', p.ru.corpo, p.pt.corpo);
    ok(p.ru.corpo.indexOf('Fygmo2') === -1, 'Caderno ' + p.id + ' em ru: «Fygmo II», nunca «Fygmo2»');
    const ks = Object.keys(p);
    ok(ks.indexOf('ru') === ks.indexOf('uk') + 1, 'Caderno ' + p.id + ': ru vem a seguir ao uk');
  });
  ok(CADERNO.some(function (p) { return p.ru && /Fygmo II/.test(p.ru.corpo); }), 'o Caderno em ru devia dizer «Fygmo II»');
  // Estrada: todos os textos com fr têm ru, logo a seguir ao uk.
  const ctxEstrada = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(JS_DIR, 'estrada-dados.js'), 'utf8'), ctxEstrada);
  const estradaConst = function (n) { return vm.runInContext(n, ctxEstrada); };
  const nomes = (fs.readFileSync(path.join(JS_DIR, 'estrada-dados.js'), 'utf8').match(/^const [A-Z][A-Z0-9_]+(?= =)/gm) || []).map(function (m) { return m.slice(6); });
  let nFr = 0, nRu = 0;
  const andar = function (rotulo, no) {
    if (no === null || typeof no !== 'object') return;
    if (typeof no.fr === 'string') {
      nFr++;
      ok(typeof no.ru === 'string', rotulo + ' devia ter ru (tem fr)');
      if (typeof no.ru === 'string') {
        nRu++;
        texto('Estrada ' + rotulo, no.ru, no.pt);
        const ks = Object.keys(no);
        ok(ks.indexOf('ru') === ks.indexOf('uk') + 1, 'Estrada ' + rotulo + ': ru vem a seguir ao uk');
      }
    }
    Object.keys(no).forEach(function (k) { andar(rotulo + '.' + k, no[k]); });
  };
  nomes.forEach(function (n) { andar(n, estradaConst(n)); });
  ok(nFr >= 117 && nFr === nRu, 'a Estrada devia ter ru em todos os textos que têm fr (' + nRu + ' de ' + nFr + ')');
  const viz = estradaConst('ESTRADA_VIZINHOS');
  ok(viz.every(function (v) { return /^(Сеньора|Сеньор) [А-ЯЁ][а-яё]+$|^Томаш$/.test(v.nome.ru); }), 'os nomes dos vizinhos em ru: «Сеньора …», «Сеньор …» ou só o nome (Томаш): ' + viz.map(function (v) { return v.nome.ru; }).join(', '));
  ok(viz.every(function (v) { return /^[а-яё]/.test(v.papel.ru); }), 'os papéis dos vizinhos em ru começam com minúscula (como em pt)');
  const bens = {};
  estradaConst('ESTRADA_BENS').forEach(function (b) { bens[b.id] = b.nome.ru; });
  const BENS = { queijo_azeitao: 'Сыр из Азейтана', sal_sado: 'Соль с Саду', mel_sesimbra: 'Мёд из Сезимбры', choco_sado: 'Каракатица с Саду', torta_azeitao: 'Торт из Азейтана', pinhao_alcacer: 'Орешки пинии из Алкасера', arroz_sado: 'Рис каролину с Саду', cortica_montado: 'Пробка из Монтаду', ervas_arrabida: 'Травы из Аррабиды', ostras_sado: 'Устрицы с Саду', castelao_palmela: 'Каштелан из Палмелы', peixe_espada_sesimbra: 'Чёрная рыба-сабля из Сезимбры', peixe_livramento: 'Рыба из Ливраменту' };
  Object.keys(bens).forEach(function (id) { ok(BENS[id] === undefined || bens[id] === BENS[id], 'termo do glossário: o bem ' + id + ' em ru é «' + BENS[id] + '» (está «' + bens[id] + '»)'); });
  ok(Object.keys(bens).filter(function (id) { return BENS[id] !== undefined; }).length === 13, 'os 13 bens da Estrada deviam ter os nomes do glossário (ids: ' + Object.keys(bens).join(', ') + ')');
  // A Marisa agradece no presente («Ты спасаешь мне обед»): nunca o passado com «ты».
  ok(/^Сыр! Ты спасаешь/.test(estradaConst('ESTRADA_OFERTA_FALAS').marisa.queijo_azeitao.texto.ru), 'a Marisa agradece o queijo no presente («Ты спасаешь мне обед»), sem passado com «ты»');
  // As imagens das Mesas (texto alternativo) dizem «YoshiCat» em ru onde pt o diz.
  if (ru) Object.keys(pt).filter(function (k) { return /Alt[A-Za-z]*$/.test(k) && /YoshiCat/.test(pt[k]); }).forEach(function (k) { ok(/YoshiCat/.test(ru[k]), 'o texto alternativo ' + k + ' em ru devia dizer «YoshiCat»'); });
})();

// ---------------------------------------------------------------- h) parte 3: dados/
(function () {
  const TIPOS = ['visitas', 'niveis', 'historias', 'capitulos', 'objetivos', 'palavras', 'provas'];
  const DADOS = {};
  TIPOS.forEach(function (tipo) {
    const lista = [];
    vm.runInNewContext(fs.readFileSync(path.join(DADOS_DIR, tipo + '.js'), 'utf8'), { dadosAcrescentar: function (t, e) { if (t === tipo) lista.push(e); } });
    DADOS[tipo] = lista;
  });
  ok(DADOS.niveis.length >= 13 && DADOS.capitulos.length >= 13 && DADOS.palavras.length >= 54 && DADOS.visitas.length >= 5 && DADOS.objetivos.length >= 2 && DADOS.historias.length >= 13 && DADOS.provas.length >= 24, 'os ficheiros de dados/ deviam estar lidos');
  ok(ev('DADOS_LINGUAS_OPCIONAIS.indexOf("ru") !== -1'), 'ru devia ser língua opcional dos dados (DADOS_LINGUAS_OPCIONAIS)');
  // O jogo aceita e guarda o ru; recusa-o vazio ou com < >  &; o ru não substitui as 3 obrigatórias.
  const palavra = function (id, expl) { return 'dadosAcrescentar("palavras", ' + JSON.stringify({ id: id, palavra: id.replace(/_/g, ''), explicacao: expl }) + ')'; };
  ok(ev(palavra('teste_ru_a', { pt: 'a', en: 'b', es: 'c', ru: 'д' })) === true && ev('PALAVRAS_DA_QUINTA.filter(function (p) { return p.id === "teste_ru_a"; })[0].explicacao.ru') === 'д', 'uma palavra com ru devia entrar e guardar o ru');
  ok(ev(palavra('teste_ru_b', { pt: 'a', en: 'b', es: 'c', ru: '' })) === false, 'um ru vazio devia ser ignorado');
  ok(ev(palavra('teste_ru_c', { pt: 'a', en: 'b', es: 'c', ru: 'а<б' })) === false && ev(palavra('teste_ru_d', { pt: 'a', en: 'b', es: 'c', ru: 'а&б' })) === false && ev(palavra('teste_ru_e', { pt: 'a', en: 'b', es: 'c', ru: 'а>б' })) === false, 'um ru com < > ou & devia ser ignorado');
  ok(ev(palavra('teste_ru_f', { pt: 'a', en: 'b', ru: 'д' })) === false, 'sem es continua a ser ignorada (ru não substitui as 3 obrigatórias)');
  ok(ev('OBJETIVOS_POOL_A.concat(OBJETIVOS_POOL_B).filter(function (o) { return o.dados; }).every(function (o) { return typeof o.texto.ru === "string"; })'), 'os objetivos de dados/ guardam o ru (js/objetivos.js)');
  ok(ev('PROVA_DESCRICOES.every(function (d) { return typeof d.texto.ru === "string"; }) && [1, 2, 3, 4].every(function (c) { return typeof PROVA_ENSINO[c].texto.ru === "string"; })'), 'as provas de dados/ guardam o ru (js/dados.js)');
  // Todos os textos { pt, … }: onde há fr há ru, logo a seguir ao uk, com a grafia, os números e os símbolos de pt.
  const TRANSCR = { 'marnoto': 'марноту', 'redura': 'редур', 'desb[óo]ia': 'дежбой', 'entrecasco': 'энтрекашку', 'maquia': 'маки[яиюей]', 'alvará régio': 'алвара режиу', 'pousada': 'поузад', 'Assobiador': 'Ассобиадор', 'Consoada': 'консоад', 'Bolo-Rei': 'болу-рей', 'Folar': 'фолар', 'Manjerico': 'манжерику', 'Janeiras': 'жанейраш', 'Jeropiga': 'жеропиг', 'rabanadas': 'рабанадаш', 'filhós': 'фильош', 'água-pé': 'агуа-пе' };
  const simbPt = function (x) { return simb(String(x).replace(/"([^"]*)"/g, '«$1»')); };
  const numeros = function (x) { return (String(x).match(/\d+/g) || []).sort().join(','); };
  const semAcento = function (x) { return String(x).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  const textos = [];
  const andar = function (rotulo, no) {
    if (no === null || typeof no !== 'object') return;
    if (typeof no.pt === 'string') { textos.push([rotulo, no]); return; }
    Object.keys(no).forEach(function (k) { andar(rotulo + '.' + k, no[k]); });
  };
  TIPOS.forEach(function (t) { DADOS[t].forEach(function (e) { andar(t + ' ' + e.id, e); }); });
  let nFr = 0, nRu = 0;
  textos.forEach(function (x) {
    const r = x[0], o = x[1];
    if (o.fr !== undefined) { nFr++; ok(typeof o.ru === 'string', r + ' devia ter ru (tem fr)'); }
    if (typeof o.ru !== 'string') return;
    nRu++;
    const ks = Object.keys(o);
    ok(ks.indexOf('ru') === ks.indexOf('uk') + 1, r + ': o ru vem logo a seguir ao uk');
    grafia(r, o.ru);
    ok(new RegExp('[' + CIR + ']').test(o.ru), r + ' em ru devia estar em russo: ' + o.ru);
    ok(numeros(o.ru) === numeros(o.pt), r + ' em ru: os números têm de ser os de pt (' + numeros(o.ru) + ' ≠ ' + numeros(o.pt) + ')');
    ok(simb(o.ru) === simbPt(o.pt), r + ' em ru devia ter os mesmos símbolos que pt (— … « » % e emojis só onde pt os tem): ' + o.ru);
    Object.keys(TRANSCR).forEach(function (w) { if (new RegExp(w, 'i').test(o.pt)) ok(new RegExp(TRANSCR[w], 'i').test(o.ru), r + ' em ru: «' + w + '» transcreve-se «' + TRANSCR[w] + '»: ' + o.ru); });
    // Em latim só os nomes (YoshiCat, Fygmo, Chizo), a sigla DOP e os séculos em numeração romana, como em pt.
    (o.ru.match(/[A-Za-zÀ-ÿ]+/g) || []).forEach(function (w) {
      ok(['YoshiCat', 'Fygmo', 'Chizo', 'DOP'].indexOf(w) !== -1 || (/^[IVXLC]+$/.test(w) && o.pt.indexOf(w) !== -1), r + ' em ru: «' + w + '» em latim (só YoshiCat, Fygmo, Chizo, DOP e os números romanos de pt): ' + o.ru);
    });
    ['YoshiCat', 'Fygmo II', 'Chizo'].forEach(function (w) { if (o.pt.indexOf(w) !== -1) ok(o.ru.indexOf(w) !== -1, r + ' em ru devia dizer «' + w + '»'); });
  });
  ok(nFr >= 189 && nFr === nRu, 'dados/ devia ter ru em todos os textos que têm fr (' + nRu + ' de ' + nFr + ')');
  TIPOS.forEach(function (n) {
    const src = fs.readFileSync(path.join(DADOS_DIR, n + '.js'), 'utf8');
    const a = (src.match(/\bfr: /g) || []).length, b = (src.match(/\bru: /g) || []).length;
    ok(a > 0 && a === b, 'dados/' + n + '.js devia ter ru onde tem fr (' + b + ' de ' + a + ')');
  });
  // Palavras da Quinta: a explicação não repete a palavra que o ecrã já mostra (nem em latim nem transcrita), salvo onde pt a repete.
  DADOS.palavras.forEach(function (p) {
    const x = p.explicacao.ru || '', w = semAcento(p.palavra);
    ok(semAcento(x).indexOf(w) === -1, 'palavra ' + p.id + ' em ru: a explicação não repete «' + p.palavra + '»');
    Object.keys(TRANSCR).forEach(function (k) {
      if (new RegExp('^' + k + '$', 'i').test(p.palavra) && !new RegExp(k, 'i').test(p.explicacao.pt)) ok(!new RegExp(TRANSCR[k], 'i').test(x), 'palavra ' + p.id + ' em ru: a explicação não repete a palavra transcrita: ' + x);
    });
  });
  // Regras de cada tipo.
  ok(DADOS.niveis.every(function (n) { return /^Мускат [А-ЯЁ]/.test(n.nome.ru); }), 'os nomes dos níveis em ru começam por «Мускат …» (Мускат Аррабиды…)');
  DADOS.objetivos.forEach(function (o) {
    const nums = (o.texto.ru || '').match(/\d+/g) || [];
    ok(nums.length === 1 && Number(nums[0]) === o.alvo, 'objetivo ' + o.id + ' em ru devia trazer só o número do alvo (' + o.alvo + ') em algarismos');
  });
  DADOS.capitulos.forEach(function (c) { ok(/^Открой 3 истори/.test(c.objetivo.ru), 'capítulo ' + c.id + ' em ru: o objetivo diz «Открой 3 истории…»'); });
  const tudo = JSON.stringify(textos.map(function (x) { return x[1].ru; }));
  ok(/маслодавильн/.test(tudo), 'o lagar de azeite em ru é «маслодавильня» (a «Давильня» é a do vinho)');
  ok(/Ассобиадор/.test(tudo) && /поузад/.test(tudo) && /алвара режиу/.test(tudo) && /редур/.test(tudo) && /макия/.test(tudo), 'transcrições: Ассобиадор, поузада, алвара режиу, редура, макия');
  ok(/Энциклопеди/.test(tudo) && /Усадьб/.test(tudo) && /Погреб/.test(tudo), 'termos do glossário nos dados: Энциклопедия, Усадьба, Погреб');
  // Provas às cegas, com as regras escritas aqui (independentes das do jogo).
  const PROIBIDO_RU = new RegExp('\\d|fygmo|' + palavraRu('день|дн(?:я|ю|ём|ем|е|и|ей|ям|ями|ях)|час(?:а|у|ом|е|ы|ов|ам|ами|ах)?|часов[' + CIR + ']+|год(?:а|у|ом|е|ы|ов|ам|ами|ах)?|годов[' + CIR + ']+|лет|месяц(?:а|у|ем|е|ы|ев|ам|ами|ах)?|недел(?:я|и|е|ю|ей|ею|ь|ям|ями|ях)|сут(?:ки|ок|кам|ками|ках)|(?:пол-?|полу|еже|одно|двух|трёх|трех|четырёх|четырех|пяти|шести|семи|восьми|девяти|десяти|много|несколько|сто)(?:дн|час|год|лет|месяц|месяч|недел|сут)[' + CIR + ']*').source, 'i');
  const COR_RU = { 1: /молод/i, 2: /золот/i, 3: /янтар/i, 4: new RegExp('медн|' + palavraRu('мед(?:ь|и|ью)').source, 'i') };
  const PRV = DADOS.provas, ensino = {};
  PRV.forEach(function (p) {
    const x = p.texto.ru;
    if (typeof x !== 'string') return;
    ok(x.trim().length >= 20, 'prova ' + p.id + ' em ru: texto curto de mais');
    ok(!PROIBIDO_RU.test(x), 'prova ' + p.id + ' em ru: tem números, palavras de tempo ou «Fygmo»: ' + x);
    const nomes = [1, 2, 3, 4].filter(function (c) { return COR_RU[c].test(x); });
    if (p.ensino === true) { ensino[p.cor] = x; ok(nomes.length === 1 && nomes[0] === p.cor && x.indexOf(['', 'Молодое', 'Золотистое', 'Янтарное', 'Медное'][p.cor] + ':') === 0, 'prova ' + p.id + ' em ru: a linha que ensina começa pelo nome da sua cor («Молодое:», «Золотистое:»…) e não diz outra: ' + x); }
    else ok(nomes.length === 0, 'prova ' + p.id + ' em ru: a descrição diz o nome de uma cor: ' + x);
  });
  ok(Object.keys(ensino).length === 4, 'em ru há uma linha que ensina por cor');
  ok(new Set(PRV.map(function (p) { return p.texto.ru; })).size === PRV.length, 'as provas em ru são todas diferentes');
  ok(PRV.some(function (p) { return /мёд/.test(p.texto.ru); }), 'as provas em ru falam de «мёд» (com «ё», que o separa de «медь»)');
  [[3, /засахаренн\S* апельсин/i], [4, /инжир/i], [4, /орех/i], [3, /сухофрукт/i]].forEach(function (c) {
    const fora = PRV.filter(function (p) { return p.cor !== c[0] && c[1].test(p.texto.ru); }).map(function (p) { return p.id; });
    ok(fora.length === 0, 'em ru ' + c[1] + ' só na cor ' + c[0] + ' (está em ' + fora.join(', ') + ')');
    ok(PRV.some(function (p) { return p.cor === c[0] && c[1].test(p.texto.ru); }), 'em ru ' + c[1] + ' aparece na cor ' + c[0]);
  });
  // O validador do jogo (js/dados.js) recusa o mesmo em ru, e só em ru.
  let nTeste = 0;
  const provaTeste = function (cor, x, l) { const t = { pt: 'Nariz fresco.', en: 'Fresh nose.', es: 'Nariz fresca.' }; t[l || 'ru'] = x; return ev('dadosAcrescentar("provas", ' + JSON.stringify({ id: 'teste_ru_p' + (nTeste++), cor: cor, texto: t }) + ')'); };
  ok(provaTeste(2, 'Аромат весенних цветов и мёда.') === true, 'uma descrição da prova em ru sem cor nem tempo devia entrar');
  ok(provaTeste(2, 'Летний аромат, сейчас и сегодня, мёд.') === true, 'em ru «летний», «сейчас» e «сегодня» não são palavras de tempo proibidas');
  ok(provaTeste(4, 'Медовый аромат и мёд, медленно.') === true, 'em ru «мёд», «медовый» e «медленно» não são o nome da cor «Медное»');
  [['Несколько недель в бочке.', 'недель'], ['Мёд и апельсин на дне бокала.', 'на дне'], ['Отдыхало полгода.', 'полгода'], ['Многолетний покой и мёд.', 'многолетний'], ['Пробуют ежедневно, мёд.', 'ежедневно'], ['Отдыхало около часа.', 'часа'], ['Терпение многих лет.', 'лет'], ['Отдыхало сутки.', 'сутки'], ['Fygmo нравится мёд.', 'Fygmo'], ['Мёд и 2 апельсина.', 'números']].forEach(function (c) {
    ok(provaTeste(2, c[0]) === false, 'uma descrição da prova em ru com «' + c[1] + '» devia ser recusada');
  });
  ok(provaTeste(1, 'Отблески меди, пахнет инжиром.') === false && provaTeste(1, 'Янтарный блеск и мёд.') === false && provaTeste(3, 'Молодое и свежее вино.') === false && provaTeste(1, 'Блеск, как янтарь, и мёд.') === false && provaTeste(1, 'Блеск, как золото.') === false && provaTeste(2, 'Блестит, как медь.') === false, 'uma descrição da prova em ru com o nome de uma cor (меди, янтарный, янтарь, золото, медь, молодое) devia ser recusada');
  ok(provaTeste(2, 'Отдыхало сутки, мёд.', 'en') === true, 'as palavras de tempo russas só se recusam em ru (o en não é afetado)');
})();

if (falhas > 0) { console.log('\n' + falhas + ' falha(s).'); process.exit(1); }
console.log('OK: o russo (partes 1 a 3) está traduzido e ' + (ativa ? 'ligado' : 'escondido') + ' (LINGUA_RU_ATIVA = ' + ativa + ').');
