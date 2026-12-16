#!/usr/bin/env node
// O indonésio (bahasa Indonesia) é uma língua OPCIONAL e está LIGADA (constante única LINGUA_ID_ATIVA = true, em js/i18n.js),
// à espera de revisão por quem fale indonésio.
// No jogo o código da língua é 'ind' (ISO 639-3), nunca 'id': «id» é o campo de identificação de muitas entradas (rimas, páginas
// do Caderno, visitas, vizinhos), e entrada[currentLang] com currentLang = 'id' devolvia esse campo em vez do texto. Fora do jogo
// escreve-se 'id': <html lang="id"> e datas em id-ID.
// a) ligada: o botão «🇮🇩 Bahasa Indonesia» aparece no ecrã Escolher Língua, um save com 'ind' lê-se em indonésio, escolher a
//    língua guarda-a, põe <html lang="id"> e datas em id-ID, e as outras línguas continuam a escolher-se; 'id' nunca é uma língua;
//    a Nunito do subconjunto latin (a que já existe) cobre todas as letras do indonésio; numa cópia de js/ com a constante a false
//    o botão volta a esconder-se e o jogo recusa 'ind';
// Parte 1 (textos base): TRANSLATIONS.ind com todas as chaves de it (mesmos marcadores, tags e símbolos que pt), Proteger,
// capítulos, visitas e encomendas em indonésio. A grafia é só latina; recusa «Anda» (o jogador é «kamu»), formas de tratamento com
// género ou idade (Mas, Mbak, Kak…; «Pak»/«Bu» só antes de um nome), plurais dobrados depois de um número («{n} botol-botol»),
// palavras de outras línguas e «lagar» sem maiúscula. O glossário fixo está em mestre/GLOSSARIO-ID.md.
// Parte 2: as 8 festas (FESTAS_STRINGS.*.ind com a forma de fr: chaves, listas e opção certa; os nomes portugueses das festas
// ficam: Consoada, Bolo-Rei, Folar, Manjerico, Sardinhada, Arraial, Janeiras, Jeropiga, rabanadas, filhós, água-pé), a Estrada
// (js/estrada-dados.js: vizinhos «Pak …»/«Bu …» ou só o nome, falas, bens, trocas e agradecimentos), o Caderno (js/caderno.js)
// e as frases neutras (nada que dependa do género de quem joga: o vizinho é «tetangga», sem «saudara/saudari», «nyonya»…).
// Parte 3: dados/ (níveis, objetivos, capítulos, visitas, palavras, Enciclopédia, histórias, provas) com ind onde há fr, a
// grafia, os números iguais aos de pt, as palavras que ficam em português (marnoto, redura, desbóia, entrecasco, maquia,
// alvará régio, pousada, Assobiador…), o vocabulário fixo (tambak garam, sotong, pohon ek gabus, penggilingan zaitun, brendi),
// as Palavras da Quinta sem repetir a palavra nem «Dalam bahasa Indonesia:», e as provas às cegas em ind (sem números, tempo
// nem Fygmo; descrições sem nome de cor; só a linha que ensina diz a sua).
// Parte 4: ENCYCLOPEDIA_ENTRIES.ind (js/explorar.js) com as 34 entradas do código, mesmos ids, ordem, imagens, meses e números
// que pt; js/prova.js copia o ind das descrições; as 12 rimas de dados/rimas.js em ind, escritas de raiz (a certa rima com o fim
// da linha1, as erradas não; uma palavra cada, todas diferentes).
// No fim conta onde há fr sem ind: tem de ser zero em tudo (ID_COMPLETO_VERBOSO=1 mostra os números).
// Só lê; corre o jogo real num ambiente simulado (módulo vm). Uso: node scripts/verificar-lingua-id.js
// JS_DIR=pasta  INDEX_HTML=ficheiro  corre sobre outra versão (para provar que o teste apanha o que se estraga).
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { abrirJogo } = require('./_jogo-vm');

const RAIZ = path.join(__dirname, '..');
const JS_DIR = process.env.JS_DIR || path.join(RAIZ, 'js');
const INDEX_HTML = process.env.INDEX_HTML || path.join(RAIZ, 'index.html');
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

const jogo = abrirJogo({ jsDir: JS_DIR, explorar: true, estadoGuardado: JSON.stringify({ lang: 'ind' }) });
const ev = jogo.ev;
const ativa = ev('LINGUA_ID_ATIVA');
ok(typeof ativa === 'boolean', 'LINGUA_ID_ATIVA devia ser uma constante true/false');
ok(ativa === true, 'o indonésio está LIGADO (LINGUA_ID_ATIVA = true)');
const html = fs.readFileSync(INDEX_HTML, 'utf8');
const botao = html.match(/<button[^>]*data-i18n="lingua\.ind"[^>]*>/);
ok(botao !== null, 'o index.html devia ter o botão «Bahasa Indonesia» (lingua.ind) no ecrã Escolher Língua');
ok(botao && /selecionarLingua\('ind'\)/.test(botao[0]) && /id="btn-lingua-ind"/.test(botao[0]), 'o botão «Bahasa Indonesia» devia ter id btn-lingua-ind e chamar selecionarLingua(\'ind\')');
ok(!/selecionarLingua\('id'\)|data-i18n="lingua\.id"|btn-lingua-id"/.test(html), 'o código da língua no index.html é ind, nunca id');
ok((html.match(/selecionarLingua\('/g) || []).length === 12, 'o ecrã Escolher Língua devia ter 12 botões de língua (pt, ptbr, en, es, fr, de, it, uk, ind, ar, ru e hi), 11 visíveis com as línguas ligadas (LINGUA_RU_ATIVA = true)');
ok(ev('["pt", "en", "es", "fr", "de", "it", "uk", "ind"].every(function (l) { return TRANSLATIONS[l]["lingua.ind"] === "🇮🇩 Bahasa Indonesia"; })'), 'lingua.ind devia existir em pt, en, es, fr, de, it, uk e ind');

// a) desligada; e «id» nunca é uma língua (colidia com o campo id das entradas)
ok(ev('TRANSLATIONS.id === undefined && linguaDisponivel("id") === false'), 'não pode haver uma língua «id» (TRANSLATIONS.id): o código é ind');
ok(ev('DADOS_LINGUAS_OPCIONAIS.indexOf("id") === -1 && LOCALE_DO_IDIOMA.id === undefined'), '«id» não pode ser língua dos dados nem ter locale: o código é ind');
ok(ev('HTML_LANG_DO_IDIOMA.ind') === 'id', 'em <html lang> o indonésio escreve-se id (HTML_LANG_DO_IDIOMA.ind)');
ok(ev('LOCALE_DO_IDIOMA.ind') === 'id-ID', 'o locale das datas em indonésio devia ser id-ID');
if (ativa === true) {
  // a) ligado: o botão aparece, o jogo aceita 'ind', o <html lang> acompanha e a escolha fica guardada.
  ev('document.documentElement = { lang: "" }');
  ev('document.getElementById("btn-lingua-ind").hidden = true');   // como está no index.html à partida
  ok(botao && /\shidden[\s>=]/.test(botao[0]), 'no index.html o botão «Bahasa Indonesia» começa com hidden (o jogo é que o mostra)');
  ev('renderLinguaScreen()');
  ok(ev('document.getElementById("btn-lingua-ind").hidden') === false, 'com LINGUA_ID_ATIVA a true o botão «Bahasa Indonesia» devia aparecer no ecrã Escolher Língua (sem hidden)');
  ok(botao && />🇮🇩 Bahasa Indonesia</.test(html.slice(html.indexOf(botao[0]), html.indexOf('</button>', html.indexOf(botao[0])) + 1)), 'o botão diz «🇮🇩 Bahasa Indonesia»');
  ok(ev('linguaDisponivel("ind")') === true, 'com LINGUA_ID_ATIVA a true o indonésio devia estar disponível');
  ok(ev('currentLang') === 'ind' && ev('state.lang') === 'ind', 'um save com lang "ind" devia ler-se como indonésio com o indonésio ligado');
  ok(ev('t("nav.adega")') === 'Kilang Anggur' && ev('t("home.title")') === ev('TRANSLATIONS.ind["home.title"]'), 'com o save em indonésio t() devia dar os textos em indonésio');
  ok(ev('localeAtual()') === 'id-ID', 'o locale (datas, meses) em indonésio é id-ID');
  ok(ev('new Date(Date.UTC(2026, 0, 15)).toLocaleDateString(localeAtual(), { month: "long", timeZone: "UTC" })') === 'Januari', 'o locale id-ID dá os meses em indonésio («Januari»)');
  // Quem não tem indonésio numa chave cai no português (nunca no inglês).
  ok(ev('(function () { const k = "camara.fala", c = Object.assign({}, TRANSLATIONS.ind); delete TRANSLATIONS.ind[k]; const r = t(k); Object.keys(TRANSLATIONS.ind).forEach(function (x) { delete TRANSLATIONS.ind[x]; }); Object.assign(TRANSLATIONS.ind, c); return r === TRANSLATIONS.pt[k] && r !== TRANSLATIONS.en[k]; })()'), 'uma chave sem indonésio devia dar o português (pt) com o save em indonésio, nunca o inglês');
  ok(ev('textoNaLingua({ pt: "P", en: "E", es: "S", fr: "F" })') === 'P', 'um texto de dados sem ind devia dar o português com o save em indonésio');
  // As rimas têm { id, pt, en, ... }: uma rima sem verso indonésio cai para o verso pt, nunca para a string do id.
  ok(ev('rimaTextoDaRima({ id: "rima_x", pt: RIMAS[0].pt, en: RIMAS[0].en, es: RIMAS[0].es }, "ind").linha1') === ev('RIMAS[0].pt.linha1'), 'uma rima sem ind devia dar o verso pt (e não o id da rima)');
  ok(ev('rimaTextoDaRima(RIMAS[0], "ind").linha1') === ev('RIMAS[0].ind.linha1'), 'com o indonésio, a rima dá o verso ind');
  ok(ev('typeof rimaTextoDaRima(RIMAS[0], "id")') === 'string', '(prova de que «id» colidia: rimaTextoDaRima(rima, "id") devolve o id, uma string)');
  ev('setLanguage("id")');
  ok(ev('currentLang') === 'ind', 'setLanguage("id") devia ser ignorado (não há língua «id»)');
  ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');   // o ecrã e o balão não existem aqui
  ['en', 'fr', 'de', 'it', 'uk'].forEach(function (l) {
    ev('setLanguage("' + l + '")');
    ok(ev('currentLang') === l && ev('document.documentElement.lang') === l, 'a língua ' + l + ' continua a escolher-se (e o <html lang> acompanha)');
  });
  ev('selecionarLingua("ind")');
  ok(ev('currentLang') === 'ind' && ev('state.lang') === 'ind', 'escolher «Bahasa Indonesia» devia mudar a língua para ind e guardá-la em state.lang');
  ok(ev('document.documentElement.lang') === 'id', 'ao escolher indonésio o <html lang> devia passar a id (BCP 47), nunca ind');
  ok(ev('__irPara') === 'home', 'escolher a língua devia voltar ao ecrã inicial');
  ok(JSON.parse(jogo.guardado['yoshicat_quinta_state_v2']).lang === 'ind', 'a escolha do indonésio devia ficar guardada no save (lang = "ind")');
  ok(ev('t("home.title")') === ev('TRANSLATIONS.ind["home.title"]'), 'depois de escolher, t() dá indonésio');
  ev('setLanguage("pt")');
}
// A fonte do botão (#screen-lingua .btn: Nunito): o indonésio usa só letras latinas simples, que o @font-face latin da Nunito
// (ficheiro local) já cobre: não precisa de subconjunto novo.
(function () {
  ok(/#screen-lingua \.btn \{[^}]*font-family:\s*'Nunito'/.test(html), 'o botão de língua devia usar a Nunito (#screen-lingua .btn)');
  const faces = (html.match(/@font-face \{[^}]*\}/g) || []).filter(function (f) { return /font-family: 'Nunito'/.test(f); });
  const cobre = function (ch) {
    const c = ch.codePointAt(0);
    return faces.some(function (f) {
      const m = /unicode-range: ([^;]+);/.exec(f), src = /url\('([^']+)'\)/.exec(f);
      if (!m || !src || !fs.existsSync(path.join(path.dirname(INDEX_HTML), src[1]))) return false;
      return m[1].split(',').some(function (r) { const q = r.trim().replace('U+', '').split('-'); const a = parseInt(q[0], 16), b = parseInt(q[1] || q[0], 16); return c >= a && c <= b; });
    });
  };
  // Todas as letras que os textos ind usam de facto (sem os emojis, que vêm da fonte do sistema).
  // (sem a chave lingua.hi: o nome do hindi escreve-se em Devanagari, com as fontes do sistema)
  const textosInd = JSON.stringify(ev('(function () { const o = Object.assign({}, TRANSLATIONS.ind); delete o["lingua.hi"]; return o; })()')) + JSON.stringify(ev('ENCYCLOPEDIA_ENTRIES.ind')) + JSON.stringify(ev('RIMAS.map(function (r) { return r.ind; })'));
  const letras = new Set(Array.from('Bahasa Indonesia' + 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz’«»…—' + textosInd.replace(/[^\p{L}’«»…—]/gu, '')));
  const falta = Array.from(letras).filter(function (ch) { return !cobre(ch); });
  ok(falta.length === 0, 'a Nunito do jogo devia cobrir as letras dos textos em indonésio (falta: ' + falta.join('') + ')');
})();

// a2) numa cópia de js/ com o indonésio DESLIGADO: o botão esconde-se e o jogo recusa 'ind' (um save com 'ind' lê-se como
//     português, sem ser reposto).
(function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ind-js-'));
  try {
    fs.readdirSync(JS_DIR).forEach(function (f) {
      if (!/\.js$/.test(f)) return;
      let s = fs.readFileSync(path.join(JS_DIR, f), 'utf8');
      if (f === 'i18n.js') s = s.replace(/const LINGUA_ID_ATIVA = (false|true);/, 'const LINGUA_ID_ATIVA = false;');
      fs.writeFileSync(path.join(dir, f), s);
    });
    const g = abrirJogo({ jsDir: dir, explorar: true, estadoGuardado: JSON.stringify({ lang: 'ind' }) });
    g.ev('document.documentElement = { lang: "" }');
    g.ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');
    g.ev('renderLinguaScreen()');
    ok(g.ev('document.getElementById("btn-lingua-ind").hidden') === true, 'desligado: o botão «Bahasa Indonesia» devia esconder-se');
    ok(g.ev('linguaDisponivel("ind")') === false, 'desligado: o indonésio não devia estar disponível');
    ok(g.ev('currentLang') === 'pt' && g.ev('state.lang') === 'ind', 'desligado: um save com lang "ind" devia ler-se como português, sem ser reposto');
    g.ev('selecionarLingua("ind")');
    ok(g.ev('currentLang') === 'pt', 'desligado: selecionarLingua("ind") devia ser ignorado');
    g.ev('setLanguage("uk")');
    ok(g.ev('currentLang') === 'uk', 'desligado: as outras línguas continuam a escolher-se');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
})();

// b) a reserva é o português, nunca o inglês; Parte 1: as chaves de it, com os mesmos marcadores, tags e símbolos que pt.
ok(ev('linguaDisponivel("pt") && linguaDisponivel("en") && linguaDisponivel("es")'), 'pt, en e es continuam disponíveis');
const pt = ev('TRANSLATIONS.pt');
const ind = ev('TRANSLATIONS.ind');
const marc = function (x) { return (String(x).match(/\{[^}]*\}/g) || []).sort().join(','); };
const tags = function (x) { return (String(x).match(/<[^>]*>/g) || []).join(''); };
const simb = function (x) { return (String(x).match(/[\u{1F300}-\u{1FAFF}☀-➿⬅×·«»+%…—]/gu) || []).join(''); };
function grafia(rotulo, x) {
  ok(typeof x === 'string' && x.trim() !== '', rotulo + ' em ind devia ser um texto não vazio');
  x = String(x);
  const semMarc = x.replace(/\{[^}]*\}/g, '');
  ok(!/Fygmo 2|Fygmo2|Yoshi_Cat|YoshiCat_|Yoshi Cat|Fygmo Ii|Fygmo ii/.test(x), rotulo + ' em ind tem uma grafia errada de YoshiCat/Fygmo II: ' + x);
  ok(!/[<>&]/.test(x.replace(/<[^>]*>/g, '')), rotulo + ' em ind tem < > ou & fora de tags');
  ok(x.indexOf("'") === -1, rotulo + ' em ind: sem apóstrofo \' (se for mesmo preciso, ’): ' + x);
  ok(!/[а-яА-ЯіїєґІЇЄҐ]/.test(x), rotulo + ' em ind tem letras cirílicas: ' + x);
  ok(x === x.trim() && !/ {2}|\s[.,;:!?]/.test(x), rotulo + ' em ind tem espaços a mais: ' + x);
  ok(!/\bAnda\b/.test(x), rotulo + ' em ind: o jogador é «kamu», nunca «Anda»: ' + x);
  ok(!/\b(Mas|Mbak|Bang|Kak|Kakak|Abang|Sobat|sobat|bro|sis|Nona|Tuan)\b/.test(x) && !/\b(Pak|Bu|Bapak|Ibu)\b(?!\s+[A-ZÀ-Ý])/.test(x), rotulo + ' em ind: forma de tratamento com género ou idade (Pak/Bu só antes de um nome): ' + x);
  ok(!/(?:\}|\d)\s+([a-z]+)-\1\b/i.test(x), rotulo + ' em ind: depois de um número o substantivo não se dobra («{n} botol», nunca «{n} botol-botol»): ' + x);
  ok(!/\b(Sr\.|Sra\.|Dona|Mr\.|Signor|Herr|não|você|também|está|estão|obrigad[oa]|então|uma|the|and|you|il|della|und|der|nicht)\b/.test(semMarc), rotulo + ' em ind tem uma palavra de outra língua (pt/en/it/de) ou «Sr.»: ' + x);
  ok(!/\blagar\b/.test(x), rotulo + ' em ind: «Lagar» escreve-se com maiúscula');
  // Malaísmos: a planta é «pohon anggur» («pokok» em indonésio só é «principal»); «kerana», «sahaja» e «boleh» são malaio
  // (em indonésio «karena», «saja», «bisa/boleh-jadi»).
  ok(!/\bpokok\b/i.test(x.replace(/\b(makanan|bahan|hal|pertanyaan|masalah|harga|kebutuhan) pokok\b/gi, '')), rotulo + ' em ind: «pokok» só no sentido de «principal» («makanan pokok», «hal pokok»); a planta é «pohon» (malaio «pokok»): ' + x);
  ok(!/\bpokok(?:-pokok)?\s+anggur|\bpokok-pokok\b/i.test(x), rotulo + ' em ind: a planta é «pohon anggur» («pohon-pohon anggur»), nunca «pokok anggur» (malaio): ' + x);
  ok(!/\b(kerana|sahaja|boleh)\b/i.test(x), rotulo + ' em ind: palavra malaia («kerana» → «karena», «sahaja» → «saja», «boleh» → «bisa»): ' + x);
  ok(!/\balmon(?:nya)?\b/i.test(x), rotulo + ' em ind: as amêndoas são «almond» («almond bergula»), nunca «almon»: ' + x);
  ok(!/\bbiji kacang/i.test(x), rotulo + ' em ind: a fava do Bolo-Rei é «kacang fava» («Kacang Fava» no botão e no título), nunca «biji kacang»: ' + x);
  ok(!/\bkereta hias\b|\bpasar raya\b/i.test(x), rotulo + ' em ind: o carro do cortejo é «mobil hias» e a feira é «pekan raya» («kereta hias» e «pasar raya» soam a malaio; «pasar raya» é supermercado): ' + x);
  ok(!/\b(awak|faham|tak|sangat)\b/i.test(x), rotulo + ' em ind: palavra a evitar por soar a malaio («awak» → «kamu», «faham» → «paham», «tak» → «tidak», «sangat» → «sekali»/«penuh»): ' + x);
}
ok(ind !== undefined, 'devia existir TRANSLATIONS.ind');
if (ind) {
  const chavesPt = Object.keys(pt);
  const extra = Object.keys(ind).filter(function (k) { return chavesPt.indexOf(k) === -1; });
  ok(extra.length === 0, 'TRANSLATIONS.ind tem chaves que não existem em pt: ' + extra.slice(0, 5).join(', '));
  const chavesIt = Object.keys(ev('TRANSLATIONS.it'));
  const faltam = chavesIt.filter(function (k) { return ind[k] === undefined || String(ind[k]).trim() === ''; });
  ok(faltam.length === 0, 'TRANSLATIONS.ind devia ter todas as chaves de it; faltam ' + faltam.length + ': ' + faltam.slice(0, 5).join(', '));
  ok(Object.keys(ind).join() === chavesIt.join(), 'TRANSLATIONS.ind devia ter as chaves pela mesma ordem que it');
  // Chaves que podem ficar iguais a pt (nomes próprios, símbolos, nomes das línguas).
  const IGUAIS_A_PT = /^(nav\.quinta|hub\.title|nivel\.nome\.10|nivel\.label|visita\.nome\.(marisa|henrique)|perfil\.diag\.(nada|o\.nuvem)|colecao\.quantidade|caderno\.porGanhar|lingua\.(pt|ptbr|en|es|fr|de|it|uk|ind|ru|hi))$/;
  Object.keys(ind).forEach(function (k) {
    if (pt[k] === undefined) return;
    ok(marc(ind[k]) === marc(pt[k]), 'a chave ' + k + ' em ind devia ter os mesmos {marcadores} que pt');
    ok(tags(ind[k]) === tags(pt[k]), 'a chave ' + k + ' em ind devia ter as mesmas tags que pt');
    ok(simb(ind[k]) === simb(pt[k]), 'a chave ' + k + ' em ind devia ter os mesmos símbolos que pt: ' + ind[k]);
    ['YoshiCat', 'Fygmo II', 'Chizo'].forEach(function (termo) {
      if (pt[k].indexOf(termo) !== -1) ok(String(ind[k]).indexOf(termo) !== -1, 'a chave ' + k + ' em ind devia manter «' + termo + '»');
    });
    if (!/^lingua\.(uk|ru)$/.test(k)) grafia('a chave ' + k, ind[k]);
    if (!IGUAIS_A_PT.test(k) && /[a-zà-ÿ]{3}/i.test(pt[k])) ok(ind[k] !== pt[k] && ind[k] !== ev('TRANSLATIONS.en[' + JSON.stringify(k) + ']'), 'a chave ' + k + ' em ind ficou igual a pt ou en: ' + ind[k]);
  });
  ok(Object.keys(ind).some(function (k) { return /Fygmo II/.test(ind[k]); }), 'o indonésio devia dizer «Fygmo II»');
  ok(Object.keys(ind).filter(function (k) { return /\b[Kk]amu\b|mu\b/.test(ind[k]); }).length >= 80, 'o jogador é tratado por «kamu» (e «-mu») ao longo do jogo');
  // Termos fixos do glossário (mestre/GLOSSARIO-ID.md)
  ok(ind['nav.adega'] === 'Kilang Anggur' && ind['nav.vinha'] === 'Kebun Anggur', 'a Adega em ind é «Kilang Anggur» e a Vinha «Kebun Anggur»');
  ok(ind['adega.caveTitulo'] === 'Beristirahat di Ruang Bawah Tanah' && ind['adega.reservaTitulo'] === 'Ruang Simpanan' && ind['conquista.reserva_especial.nome'] === 'Simpanan Istimewa', 'a Cave é «Ruang Bawah Tanah», a Cave de Reserva «Ruang Simpanan» e a Reserva Especial «Simpanan Istimewa»');
  ok(ind['adega.recursoBagaceira'] === 'Brendi Ampas' && ind['adega.recursoBagaco'] === 'Ampas Anggur' && ind['adega.recursoAguardente'] === 'Brendi Anggur', 'bagaceira = «brendi ampas», bagaço = «ampas anggur», aguardente vínica = «brendi anggur»');
  ok(ind['roxo.title'] === 'Pohon Anggur Ungu', 'a Cepa Roxa em ind é «Pohon Anggur Ungu» (pohon, não pokok)');
  ok(ind['stat.gotas'] === 'Tetes' && ind['stat.uvas'] === 'Buah Anggur', 'as Gotas em ind são «Tetes» e as Uvas «Buah Anggur»');
  ok(['adega.garrafaJovem', 'adega.garrafaDourado', 'adega.garrafaAmbar', 'adega.garrafaCobre'].map(function (k) { return ind[k]; }).join() === 'Muda,Keemasan,Ambar,Tembaga', 'as cores das garrafas em ind: Muda, Keemasan, Ambar, Tembaga');
  ok(ind['visita.nome.valentim'] === 'Pak Valentim' && ind['visita.nome.henrique'] === 'Dr. Henrique' && ind['visita.nome.marisa'] === 'Marisa', 'os nomes das visitas em ind: «Pak Valentim», «Marisa», «Dr. Henrique»');
  ok(/^kepada /.test(ind['oferta.a.valentim']) && /^kepada /.test(ind['oferta.a.marisa']) && /^kepada /.test(ind['oferta.a.henrique']), 'oferta.a.* em ind começam por «kepada» («Kamu memberikan {bem} kepada …»)');
  // A reserva é o português, chave a chave, nunca o inglês: tira-se uma chave a ind e vê-se o que t() dá.
  const chave = 'camara.fala';
  ok(pt[chave] !== ev('TRANSLATIONS.en[' + JSON.stringify(chave) + ']'), 'a chave de teste devia ser diferente em pt e en');
  const r = ev('(function () { const k = ' + JSON.stringify(chave) + ', c = Object.assign({}, TRANSLATIONS.ind); delete TRANSLATIONS.ind[k]; currentLang = "ind"; const r = t(k); currentLang = "pt"; Object.keys(TRANSLATIONS.ind).forEach(function (x) { delete TRANSLATIONS.ind[x]; }); Object.assign(TRANSLATIONS.ind, c); return r; })()');
  ok(r === pt[chave], 'uma chave sem indonésio devia dar o português (pt), chave a chave, nunca o inglês');
  ok(ev('(function () { currentLang = "ind"; const r = t(' + JSON.stringify(chave) + '); currentLang = "pt"; return r; })()') === ind[chave], 'com currentLang "ind" t() devia dar o texto indonésio');
  ok(ev('Object.keys(TRANSLATIONS.ind).join()') === chavesIt.join(), 'o teste da reserva não devia mudar a ordem das chaves');
}
ok(ev('(function () { currentLang = "ind"; const r = textoNaLingua({ pt: "P", en: "E", es: "S" }); currentLang = "pt"; return r; })()') === 'P', 'textoNaLingua sem ind devia dar o português');
ok(ev('(function () { currentLang = "ind"; const r = textoNaLingua({ pt: "P", en: "E", es: "S", ind: "I" }); currentLang = "pt"; return r; })()') === 'I', 'textoNaLingua com ind devia dar o indonésio (quando a língua estiver ligada)');

// c) o que o dados.js aceita: ind opcional (aceite se vier, nunca exigido)
function palavra(id, expl) { return JSON.stringify({ id: id, palavra: id.replace(/_/g, ''), explicacao: expl }); }
ok(ev('JSON.stringify(DADOS_LINGUAS)') === '["pt","en","es"]', 'DADOS_LINGUAS devia continuar a ser só pt, en e es');
ok(ev('DADOS_LINGUAS_OPCIONAIS.indexOf("ind") !== -1'), 'ind devia ser uma língua opcional dos dados');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_ind_a', { pt: 'a', en: 'b', es: 'c' }) + ')') === true, 'uma palavra só com pt, en e es devia entrar (ind não é exigido)');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_ind_b', { pt: 'a', en: 'b', es: 'c', ind: 'd' }) + ')') === true, 'uma palavra com ind devia entrar');
ok(ev('PALAVRAS_DA_QUINTA.filter(function (p) { return p.id === "teste_ind_b"; })[0].explicacao.ind') === 'd', 'o ind de uma entrada aceite devia ficar guardado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_ind_c', { pt: 'a', en: 'b', es: 'c', ind: '' }) + ')') === false, 'um ind vazio devia ser ignorado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_ind_d', { pt: 'a', en: 'b', es: 'c', ind: 'a<b' }) + ')') === false, 'um ind com < devia ser ignorado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_ind_e', { pt: 'a', en: 'b', es: 'c', ind: 'a&b' }) + ')') === false, 'um ind com & devia ser ignorado');
ok(ev('dadosAcrescentar("palavras", ' + palavra('teste_ind_f', { pt: 'a', en: 'b', ind: 'd' }) + ')') === false, 'sem es continua a ser ignorada (ind não substitui as 3 obrigatórias)');
// A prova às cegas valida cada língua opcional que venha: ind não pode deixar passar números, tempo, nomes de cores ou «Fygmo».
const provaInd = function (id, cor, ensino, texto, extra) {
  const e = { id: id, cor: cor, texto: Object.assign({ pt: ensino ? 'Cobre: o que mais descansou.' : 'Nariz fresco.', en: ensino ? 'Copper: rested the most.' : 'Fresh nose.', es: ensino ? 'Cobre: el que más reposó.' : 'Nariz fresca.', ind: texto }, extra || {}) };
  if (ensino) e.ensino = true;
  return ev('dadosAcrescentar("provas", ' + JSON.stringify(e) + ')');
};
ok(provaInd('teste_ind_p1', 1, false, 'Aroma segar bunga-bunga padang.') === true, 'uma descrição da prova com ind devia entrar');
ok(provaInd('teste_ind_p1b', 1, false, 'Aroma madu dan matahari sore.') === true, '«matahari» não é uma duração e devia entrar');
ok(provaInd('teste_ind_p2', 1, false, 'Kilau ambar di dalam gelas.') === false, 'uma descrição da prova com «ambar» devia ser recusada');
ok(provaInd('teste_ind_p3', 2, false, 'Anggur muda yang ringan.') === false, 'uma descrição da prova com «muda» devia ser recusada');
ok(provaInd('teste_ind_p4', 2, false, 'Kilau keemasan di dalam gelas.') === false, 'uma descrição da prova com «keemasan» devia ser recusada');
ok(provaInd('teste_ind_p4b', 3, false, 'Warna emas yang hangat.') === false, 'uma descrição da prova com «emas» devia ser recusada');
ok(provaInd('teste_ind_p5', 3, false, 'Warna tembaga yang hangat.') === false, 'uma descrição da prova com «tembaga» devia ser recusada');
ok(provaInd('teste_ind_p6', 3, false, 'Tiga tahun di dalam tong.') === false, 'uma descrição da prova com «tahun» devia ser recusada');
ok(provaInd('teste_ind_p6b', 3, false, 'Menunggu bertahun-tahun di dalam tong.') === false, 'uma descrição da prova com «bertahun-tahun» devia ser recusada');
ok(provaInd('teste_ind_p7', 3, false, 'Setelah 3 kali mencoba.') === false, 'uma descrição da prova com números devia ser recusada');
ok(provaInd('teste_ind_p8', 3, false, 'Beristirahat beberapa hari.') === false, 'uma descrição da prova com «hari» devia ser recusada');
ok(provaInd('teste_ind_p8b', 3, false, 'Cukup sehari saja.') === false, 'uma descrição da prova com «sehari» devia ser recusada');
ok(provaInd('teste_ind_p9', 3, false, 'Beristirahat beberapa jam.') === false, 'uma descrição da prova com «jam» devia ser recusada');
ok(provaInd('teste_ind_p10', 3, false, 'Beristirahat beberapa bulan.') === false, 'uma descrição da prova com «bulan» devia ser recusada');
ok(provaInd('teste_ind_p11', 3, false, 'Beristirahat satu minggu penuh.') === false, 'uma descrição da prova com «minggu» devia ser recusada');
ok(provaInd('teste_ind_p12', 3, false, 'Fygmo mengendusnya.') === false, 'uma descrição da prova com «Fygmo» devia ser recusada');
// «jam» só é proibido em indonésio: em inglês é «compota» e continua a poder aparecer.
ok(provaInd('teste_ind_p14', 3, false, 'Aroma buah ara dan kenari.', { en: 'Fig jam and walnut.' }) === true, '«jam» em inglês (compota) continua permitido: a regra de tempo indonésia só vale para ind');
ev('delete PROVA_ENSINO[4]');   // só uma linha que ensina por cor: tira-se a do jogo para provar a nova
ok(provaInd('teste_ind_p13', 4, true, 'Tembaga: anggur yang paling lama beristirahat.') === true, 'a linha que ensina a cor em ind, com o nome da sua cor, devia entrar');

// Parte 1: Proteger, capítulos, visitas e encomendas têm indonésio (mesmas chaves que it, mesmos {marcadores}, grafias certas).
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
  // Proteger: o dicionário indonésio tem exatamente as chaves do italiano.
  const achatar = function (o, p, r) { Object.keys(o).forEach(function (k) { const n = p + '.' + k; if (typeof o[k] === 'function') { r.push([n, o[k]('Fygmo II')]); if (/\?/.test(String(o[k]))) r.push([n + '()', o[k]('')]); } else if (o[k] !== null && typeof o[k] === 'object') achatar(o[k], n, r); else r.push([n, o[k]]); }); return r; };
  ok(PROT.ind !== undefined, 'PROTEGER_STRINGS.ind devia existir');
  ok(PROT.id === undefined, 'PROTEGER_STRINGS não pode ter um bloco «id»: o código é ind');
  const folhasIt = achatar(PROT.it, '', []);
  const folhas = achatar(PROT.ind || {}, '', []);
  ok(folhas.map(function (x) { return x[0]; }).join(',') === folhasIt.map(function (x) { return x[0]; }).join(','), 'PROTEGER_STRINGS.ind devia ter exatamente as chaves (e listas do mesmo tamanho) de PROTEGER_STRINGS.it');
  folhas.forEach(function (x, i) {
    if (typeof x[1] === 'number') { ok(folhasIt[i] && x[1] === folhasIt[i][1], 'Proteger ' + x[0] + ' (opção certa) em ind devia ser igual à de it'); return; }
    grafia('Proteger ' + x[0], x[1]);
    if (folhasIt[i]) ok(marc(x[1]) === marc(folhasIt[i][1]), 'Proteger ' + x[0] + ' em ind devia ter os mesmos {marcadores} que it');
  });
  ok(folhas.some(function (x) { return /Fygmo II/.test(x[1]); }), 'Proteger em ind devia dizer «Fygmo II»');
  ok(folhas.some(function (x) { return /Simpanan Istimewa/.test(x[1]); }), 'Proteger em ind: a Reserva Especial é «Simpanan Istimewa»');
  // Capítulos
  const capIt = ev('Object.keys(CAPITULOS_STRINGS.it).sort().join(",")');
  ok(ev('CAPITULOS_STRINGS.ind !== undefined') && ev('Object.keys(CAPITULOS_STRINGS.ind).sort().join(",")') === capIt, 'CAPITULOS_STRINGS.ind devia ter as chaves de CAPITULOS_STRINGS.it');
  const capTextos = JSON.parse(ev('JSON.stringify(CAPITULOS_STRINGS.ind || {})'));
  Object.keys(capTextos).forEach(function (k) { Object.keys(capTextos[k]).forEach(function (c) { grafia('capítulo ' + k + '.' + c, capTextos[k][c]); }); });
  ok(capTextos.ui && marc(capTextos.ui.proximo) === '{n}', 'capítulos ind.ui.proximo devia ter {n}');
  ok(capTextos.cap5 && /Ambar/.test(capTextos.cap5.objetivo) && !/\b(?:se|ber)?(?:hari|jam|tahun|bulan|minggu)\b/i.test(capTextos.cap5.objetivo), 'o objetivo do capítulo 5 em ind diz «Ambar» e não fala em dias');
  // Visitas e encomendas
  const NOCODIGO = 'VISITAS.filter(function (v) { return !DADOS_ACRESCENTADOS.visitas.some(function (d) { return d.id === v.id; }); })';
  ok(ev(NOCODIGO + '.length > 0 && ' + NOCODIGO + '.every(function (v) { return typeof v.texto.ind === "string" && v.texto.ind.trim() !== ""; })'), 'todas as visitas de js/visitas.js precisam de texto.ind');
  ok(ev('VISITAS_PERSONAGENS.every(function (p) { return p.nome.ind && p.papel.ind; })'), 'as personagens precisam de nome.ind e papel.ind');
  ok(ev('VISITAS_TEXTO_POR_ESCREVER.ind === VISITAS_POR_ESCREVER'), 'VISITAS_TEXTO_POR_ESCREVER devia ter ind');
  ok(ev('["valentim","marisa","henrique"].every(function (p) { return VISITAS_BAGACEIRA_FALAS[p].ind; })'), 'as falas da bagaceira precisam de ind');
  ok(['valentim', 'marisa', 'henrique', 'geral'].every(function (p) { return FALAS_PEDIDO[p].ind && FALAS_OBRIGADO[p].ind; }), 'as falas das encomendas precisam de ind');
  const todos = JSON.parse(ev('JSON.stringify([].concat(' + NOCODIGO + '.map(function (v) { return v.texto.ind; }), VISITAS_PERSONAGENS.map(function (p) { return p.nome.ind + " " + p.papel.ind; }), Object.keys(VISITAS_BAGACEIRA_FALAS).map(function (k) { return VISITAS_BAGACEIRA_FALAS[k].ind; })))'));
  [FALAS_PEDIDO, FALAS_OBRIGADO].forEach(function (d) { Object.keys(d).forEach(function (k) { todos.push(d[k].ind); }); });
  todos.forEach(function (x, i) { grafia('visitas/encomendas #' + i, x); });
  ok(ev('VISITAS_PERSONAGENS.map(function (p) { return p.nome.ind; }).join()') === 'Pak Valentim,Marisa,Dr. Henrique', 'os nomes das personagens em ind: Pak Valentim, Marisa, Dr. Henrique');
  ok(todos.some(function (x) { return /Pak Valentim/.test(x); }) && !todos.some(function (x) { return /\bValentim\b/.test(String(x).replace(/Pak Valentim/g, '')); }), 'nas frases em ind o senhor é sempre «Pak Valentim»');
  // O nome do Dr. Henrique na prova (sem artigo; o indonésio não tem artigos).
  const srcProva = fs.readFileSync(path.join(JS_DIR, 'prova-jogo.js'), 'utf8');
  const fnProva = /function provaNomeHenrique\(\) \{[\s\S]*?\n\}/.exec(srcProva);
  ok(fnProva !== null, 'js/prova-jogo.js devia ter provaNomeHenrique()');
  if (fnProva) ok(vm.runInNewContext(fnProva[0] + '; provaNomeHenrique()', { t: function (k) { return ind[k]; } }) === 'Dr. Henrique', 'na prova o nome do Dr. Henrique em ind é «Dr. Henrique»');
  // As listas de entradas com campo id não têm uma língua «id» (CADERNO_PAGINAS e as rimas de dados/).
  const CADERNO = constDe('caderno.js', 'CADERNO_PAGINAS');
  ok(CADERNO.length > 0 && CADERNO.every(function (p) { return typeof p.id === 'string' && (p.ind === undefined || typeof p.ind === 'object'); }), 'as páginas do Caderno têm id (texto) e, se tiverem indonésio, é em ind');

  // Onde há fr e falta ind: com as 4 partes feitas não pode faltar nada (i18n, Proteger, capítulos, visitas, encomendas,
  // festas, Estrada, Caderno, dados/, Enciclopédia e rimas).
  const chavesFr = ev('Object.keys(TRANSLATIONS.fr)'), chavesInd = new Set(ev('Object.keys(TRANSLATIONS.ind)'));
  const semInd = chavesFr.filter(function (k) { return !chavesInd.has(k); });
  ok(semInd.length === 0, 'chaves de i18n com fr e sem ind: ' + semInd.slice(0, 8).join(', ') + (semInd.length > 8 ? ' … (' + semInd.length + ')' : ''));
  const nomesConst = [];
  fs.readdirSync(JS_DIR).forEach(function (f) { if (/\.js$/.test(f)) (fs.readFileSync(path.join(JS_DIR, f), 'utf8').match(/^(?:const|let|var) [A-Z][A-Z0-9_]+(?= =)/gm) || []).forEach(function (m) { nomesConst.push(m.split(' ')[1]); }); });
  const completo = JSON.parse(ev('(function (nomes) { const faltas = [], vistos = new Set(); let nos = 0; function achatar(o, p, r) { if (o && typeof o === "object") Object.keys(o).forEach(function (k) { achatar(o[k], p + "." + k, r); }); else r.push(p); return r; } function andar(o, p, d) { if (!o || typeof o !== "object" || vistos.has(o) || d > 12) return; vistos.add(o); if (Object.prototype.hasOwnProperty.call(o, "fr") && (typeof o.fr === "string" || typeof o.fr === "object")) { nos++; if (o.ind === undefined) faltas.push(p + " (sem ind)"); else { const a = achatar(o.fr, "", []), b = new Set(achatar(o.ind, "", [])); a.forEach(function (k) { if (!b.has(k)) faltas.push(p + k + " (ind não tem a chave)"); }); } } Object.keys(o).forEach(function (k) { if (k !== "ind") andar(o[k], p + "." + k, d + 1); }); } nomes.forEach(function (n) { let v; try { v = eval(n); } catch (e) { return; } andar(v, n, 0); }); return JSON.stringify({ nos: nos, faltas: faltas }); })(' + JSON.stringify(nomesConst) + ')'));
  ok(completo.nos >= 200, 'a verificação de textos em falta devia percorrer pelo menos 200 textos com fr (percorreu ' + completo.nos + ')');
  // proteger.js e encomendas.js não correm no ambiente simulado: comparam-se à parte.
  const faltasLidas = [];
  const compararFrInd = function (rotulo, o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.fr === 'string' || (o.fr && typeof o.fr === 'object')) { if (o.ind === undefined) faltasLidas.push(rotulo + ' (sem ind)'); }
    Object.keys(o).forEach(function (k) { if (k !== 'ind' && k !== 'fr') compararFrInd(rotulo + '.' + k, o[k]); });
  };
  compararFrInd('PROTEGER_STRINGS', PROT); compararFrInd('ENCOMENDAS_FALAS_PEDIDO', FALAS_PEDIDO); compararFrInd('ENCOMENDAS_FALAS_OBRIGADO', FALAS_OBRIGADO);
  const PARTE1 = /^(TRANSLATIONS|PROTEGER_STRINGS|CAPITULOS_STRINGS|VISITAS_PERSONAGENS|VISITAS_TEXTO_POR_ESCREVER|VISITAS_BAGACEIRA_FALAS|ENCOMENDAS_FALAS_PEDIDO|ENCOMENDAS_FALAS_OBRIGADO|FESTAS_STRINGS|FESTAS_CONFIG|CADERNO_PAGINAS|ESTRADA_[A-Z_]+|NIVEIS_CONFIG|CAPITULOS_CONFIG|PALAVRAS_DA_QUINTA|OBJETIVOS_POOL_[AB]|VISITAS|HISTORIA_NIVEIS|PROVA_DESCRICOES|PROVA_ENSINO)\./;
  const visitasDoCodigo = new Set(JSON.parse(ev('JSON.stringify(' + NOCODIGO + '.map(function (v) { return v.id; }))')));
  const faltasParte1 = completo.faltas.concat(faltasLidas).filter(function (f) {
    if (PARTE1.test(f)) return true;
    const m = /^VISITAS\.(\d+)\./.exec(f);
    return m !== null && visitasDoCodigo.has(ev('VISITAS[' + m[1] + '].id'));
  });
  ok(faltasParte1.length === 0, 'textos das partes 1 a 3 com fr e sem ind: ' + faltasParte1.slice(0, 8).join('; '));
  ok(completo.faltas.length === 0 && faltasLidas.length === 0, 'textos com fr e sem ind (nada pode faltar): ' + completo.faltas.concat(faltasLidas).slice(0, 8).join('; '));
  ok(chavesInd.size === 668 && chavesFr.length === 668, 'TRANSLATIONS.ind devia ter as 668 chaves de fr (tem ' + chavesInd.size + ' de ' + chavesFr.length + ')');
  if (process.env.ID_COMPLETO_VERBOSO) {
    console.log('Textos com fr verificados: ' + completo.nos + '; chaves de i18n fr: ' + chavesFr.length + ', ind: ' + chavesInd.size + '; sem ind: ' + completo.faltas.length);
    const grupos = {};
    completo.faltas.forEach(function (f) { const g = f.split('.')[0]; grupos[g] = (grupos[g] || 0) + 1; });
    console.log(JSON.stringify(grupos));
  }
  ok(['pt', 'en', 'es', 'fr', 'de', 'ptbr', 'it', 'uk', 'ind'].indexOf(ev('currentLang')) !== -1, 'a língua atual é uma das disponíveis');
})();

// Parte 2: festas, Estrada, Caderno e frases neutras.
(function () {
  const MANTER_PT = ['Consoada', 'Bolo-Rei', 'Folar', 'Manjerico', 'Sardinhada', 'Arraial', 'Janeiras', 'Jeropiga', 'rabanadas', 'filhós', 'água-pé'];
  // Palavras que tratam o jogador com género (saudara/saudari, nyonya, tuan já estão na grafia) ou o chamam «anak».
  const VOCATIVO = /\b(saudara|saudari|nyonya|nak|anakku|sayang|bung)\b/i;
  const neutra = function (rotulo, x) {
    ok(!VOCATIVO.test(String(x)), rotulo + ' em ind chama o jogador com uma palavra de género ou idade (saudara, nyonya, nak…): ' + x);
  };
  // Festas: o bloco ind de cada festa tem exatamente a forma do fr (mesmas chaves, mesmas listas, mesma opção certa).
  const FESTAS = constDe('festas.js', 'FESTAS_STRINGS');
  let nFestas = 0;
  const comparar = function (rotulo, fr, x, p) {
    if (typeof fr === 'function') return;
    if (fr !== null && typeof fr === 'object') {
      ok(x !== null && typeof x === 'object' && Array.isArray(fr) === Array.isArray(x), rotulo + ' em ind devia ter a mesma forma que fr');
      if (x === null || typeof x !== 'object') return;
      ok(Object.keys(x).sort().join(',') === Object.keys(fr).sort().join(','), rotulo + ' em ind devia ter as mesmas chaves (e o mesmo número de itens) que fr');
      Object.keys(fr).forEach(function (k) { if (x[k] !== undefined) comparar(rotulo + '.' + k, fr[k], x[k], p && p[k]); });
      return;
    }
    if (typeof fr === 'number') { ok(x === fr, rotulo + ' (opção certa) em ind devia ser igual à de fr'); return; }
    nFestas++;
    // Um texto que em fr começa por espaço (continua outra frase) começa também por espaço em ind.
    ok(typeof x === 'string' && (fr.charAt(0) === ' ') === (x.charAt(0) === ' '), rotulo + ' em ind devia começar por espaço só quando fr começa');
    grafia(rotulo, typeof x === 'string' && fr.charAt(0) === ' ' ? x.slice(1) : x);
    neutra(rotulo, x);
    ok(marc(x) === marc(fr), rotulo + ' em ind devia ter os mesmos {marcadores} que fr');
    if (typeof p === 'string') {
      ok(simb(x) === simb(p), rotulo + ' em ind devia ter os mesmos símbolos que pt (« » … —): ' + x);
      ['YoshiCat', 'Fygmo II', 'Chizo'].forEach(function (termo) { if (p.indexOf(termo) !== -1) ok(String(x).indexOf(termo) !== -1, rotulo + ' em ind devia manter «' + termo + '»'); });
      MANTER_PT.forEach(function (w) {
        if (p.toLowerCase().indexOf(w.toLowerCase()) !== -1) ok(String(x).toLowerCase().indexOf(w.toLowerCase()) !== -1, rotulo + ' em ind devia manter «' + w + '» em português: ' + x);
      });
    }
  };
  Object.keys(FESTAS).forEach(function (festa) {
    ok(FESTAS[festa].ind !== undefined, 'a festa ' + festa + ' devia ter o bloco ind');
    ok(FESTAS[festa].id === undefined, 'a festa ' + festa + ' não pode ter um bloco id (o código é ind)');
    if (FESTAS[festa].ind !== undefined) comparar('festa ' + festa, FESTAS[festa].fr, FESTAS[festa].ind, FESTAS[festa].pt);
  });
  ok(Object.keys(FESTAS).length >= 8, 'devia haver pelo menos 8 festas');
  ok(nFestas >= 400, 'as festas em ind deviam ter pelo menos 400 textos (têm ' + nFestas + ')');
  const festasInd = JSON.stringify(Object.keys(FESTAS).map(function (f) { return FESTAS[f].ind; }));
  ok(/Fygmo II/.test(festasInd), 'as festas em ind deviam dizer «Fygmo II»');
  // Glossário das festas (mestre/GLOSSARIO-ID.md).
  const fi = function (f, k) { return FESTAS[f] && FESTAS[f].ind ? FESTAS[f].ind[k] : undefined; };
  ok(/Hari Santo Martinus/.test(fi('saomartinho', 'titulo')) && /Misa Tengah Malam/.test(festasInd) && /Rabu Abu/.test(fi('carnaval', 'quemEstaMascaradoVitoria')) && /Hari Raya Tiga Raja/.test(fi('reis', 'diaGrandeAviso')), 'festas em ind: Hari Santo Martinus, Misa Tengah Malam, Rabu Abu, Hari Raya Tiga Raja');
  ok(/Santo Antonius/.test(fi('santos', 'subtitulo')) && /Santo Yohanes/.test(fi('santos', 'subtitulo')) && /Santo Petrus/.test(fi('santos', 'subtitulo')), 'os Santos Populares em ind: Santo Antonius, Santo Yohanes, Santo Petrus');
  ok(/Pesta Panen Anggur/.test(fi('vindimas', 'titulo')) && /Bu Lurdes/.test(fi('vindimas', 'subtitulo')) && !/Dona/.test(festasInd), 'a Festa das Vindimas em ind é «Pesta Panen Anggur» e a Dona Lurdes é «Bu Lurdes»');
  ok(fi('pascoa', 'btnAmendoas') === 'Almond' && fi('pascoa', 'amendoasTitulo') === 'Almond' && /^Almond bergula/.test(fi('pascoa', 'amendoasSucesso')), 'as amêndoas da Páscoa em ind são «Almond» («almond bergula»)');
  ok(fi('reis', 'btnFava') === 'Kacang Fava' && fi('reis', 'favaTitulo') === 'Kacang Fava' && /kacang fava/.test(fi('natal', 'boloReiDerrota')), 'a fava em ind é «Kacang Fava» (botão e título dos Reis) e «kacang fava» nas frases do Bolo-Rei');
  ok(fi('santiago', 'titulo') === 'Pekan Raya Sant’Iago', 'a Feira de Sant’Iago em ind é «Pekan Raya Sant’Iago» (o nome fica, com ’)');
  // Caderno
  const CADERNO = constDe('caderno.js', 'CADERNO_PAGINAS');
  ok(CADERNO.length >= 15, 'o Caderno devia ter pelo menos 15 páginas');
  CADERNO.forEach(function (p) {
    ok(p.ind !== undefined, 'a página ' + p.id + ' do Caderno devia ter ind');
    ok(p.id === undefined || typeof p.id === 'string', 'a página ' + p.id + ' do Caderno: o campo id continua a ser a identificação');
    if (!p.ind) return;
    ok(Object.keys(p.ind).sort().join() === 'corpo,titulo', 'Caderno ' + p.id + ' em ind só tem titulo e corpo');
    grafia('Caderno ' + p.id + ' título', p.ind.titulo);
    grafia('Caderno ' + p.id + ' corpo', p.ind.corpo);
    neutra('Caderno ' + p.id, p.ind.corpo);
    ok(simb(p.ind.corpo) === simb(p.pt.corpo), 'Caderno ' + p.id + ' em ind devia ter os mesmos símbolos que pt');
    ok(p.ind.corpo.indexOf('Fygmo2') === -1, 'Caderno ' + p.id + ' em ind: «Fygmo II», nunca «Fygmo2»');
    if (/Fygmo II|YoshiCat/.test(p.pt.corpo)) ok((p.pt.corpo.match(/Fygmo II|YoshiCat/g) || []).join() === (p.ind.corpo.match(/Fygmo II|YoshiCat/g) || []).join(), 'Caderno ' + p.id + ' em ind devia manter YoshiCat/Fygmo II');
  });
  ok(CADERNO.some(function (p) { return p.ind && /Fygmo II/.test(p.ind.corpo); }), 'o Caderno em ind devia dizer «Fygmo II»');
  const cad = function (id) { const p = CADERNO.filter(function (x) { return x.id === id; })[0]; return p && p.ind ? p.ind : { titulo: '', corpo: '' }; };
  ok(cad('cave_1').titulo === 'Catatan Ruang Bawah Tanah' && /^Simpanan Istimewa/.test(cad('cave_2').titulo) && cad('adega_1').titulo === 'Rencana Kilang Anggur' && /^Rencana Kebun Anggur/.test(cad('vinha_1').titulo), 'Caderno em ind: Ruang Bawah Tanah, Simpanan Istimewa, Kilang Anggur, Kebun Anggur (glossário)');
  ok(/brendi anggur/i.test(cad('adega_2').titulo + cad('adega_2').corpo), 'Caderno em ind: a aguardente é «brendi anggur»');
  // Estrada: todos os textos com fr têm ind.
  const ESTRADA_NOMES = ['ESTRADA_VIZINHOS', 'ESTRADA_BENS', 'ESTRADA_TROCA', 'ESTRADA_PEDIDOS', 'ESTRADA_PEDIDO_FALAS', 'ESTRADA_OFERTA', 'ESTRADA_OFERTA_FALAS', 'ESTRADA_MESA_SADO', 'ESTRADA_MESA_AZEITAO', 'ESTRADA_MESA_SESIMBRA', 'ESTRADA_MESA_PALMELA', 'ESTRADA_MESA_ALCACER', 'ESTRADA_MESA_MONTADO', 'ESTRADA_MOINHO_MARE'];
  const fonteEstrada = fs.readFileSync(path.join(JS_DIR, 'estrada-dados.js'), 'utf8');
  const ctxEstrada = vm.createContext({});
  vm.runInContext(fonteEstrada, ctxEstrada);
  const estradaConst = function (n) { return vm.runInContext(n, ctxEstrada); };
  let nFr = 0, nInd = 0;
  const andar = function (rotulo, no) {
    if (no === null || typeof no !== 'object') return;
    if (typeof no.fr === 'string') {
      nFr++;
      ok(typeof no.ind === 'string', rotulo + ' devia ter ind (tem fr)');
      if (typeof no.ind === 'string') {
        nInd++;
        grafia('Estrada ' + rotulo, no.ind);
        neutra('Estrada ' + rotulo, no.ind);
        if (typeof no.pt === 'string') {
          ok(simb(no.ind) === simb(no.pt), 'Estrada ' + rotulo + ' em ind devia ter os mesmos símbolos que pt: ' + no.ind);
          const num = function (t) { return (t.match(/\d+/g) || []).join(); };
          ok(num(no.ind) === num(no.pt.replace(/XIX/, '19').replace(/XVI/, '16').replace(/XX/, '20')), 'Estrada ' + rotulo + ' em ind: os números têm de ser os de pt: ' + no.ind);
        }
      }
    }
    ok(no.id === undefined || typeof no.id === 'string', rotulo + ': o campo id é a identificação, nunca um texto por língua');
    Object.keys(no).forEach(function (k) { andar(rotulo + '.' + k, no[k]); });
  };
  ESTRADA_NOMES.forEach(function (n) { andar(n, estradaConst(n)); });
  // Constantes da Estrada que não estejam na lista acima também não podem ter fr sem ind.
  const outras = (fonteEstrada.match(/^const [A-Z][A-Z0-9_]+(?= =)/gm) || []).map(function (m) { return m.slice(6); }).filter(function (n) { return ESTRADA_NOMES.indexOf(n) === -1; });
  outras.forEach(function (n) { andar(n, estradaConst(n)); });
  ok(nFr >= 117 && nFr === nInd, 'a Estrada devia ter ind em todos os textos que têm fr (' + nInd + ' de ' + nFr + ')');
  const viz = estradaConst('ESTRADA_VIZINHOS');
  ok(viz.every(function (v) { return /^(Pak|Bu) [A-ZÀ-Ý][a-zà-ÿ]+$|^Tomás$/.test(v.nome.ind); }), 'os nomes dos vizinhos em ind: «Pak …», «Bu …» ou só o nome (Tomás): ' + viz.map(function (v) { return v.nome.ind; }).join(', '));
  ok(viz.every(function (v) { return /^Dona |^Sr\. /.test(v.nome.pt) ? (/^Dona /.test(v.nome.pt) ? /^Bu /.test(v.nome.ind) : /^Pak /.test(v.nome.ind)) : true; }), 'em ind a Dona X é «Bu X» e o Sr. X é «Pak X»');
  ok(viz.every(function (v) { return v.nome.ind.split(' ').pop() === v.nome.pt.split(' ').pop(); }), 'os vizinhos em ind mantêm o nome português (com acentos)');
  ok(viz.every(function (v) { return /^[a-z]/.test(v.papel.ind); }), 'os papéis dos vizinhos em ind começam com minúscula (como em pt)');
  // «vizinho» (com género em pt) é «tetangga», que não tem género.
  ok(viz.every(function (v) { return v.falas.concat([v.troca]).every(function (f) { return !/vizinho/.test(f.texto.pt) || /tetangga/.test(f.texto.ind); }); }), 'em ind o «vizinho» com que os vizinhos chamam o jogador é «tetangga» (sem género)');
  const bens = estradaConst('ESTRADA_BENS');
  ok(bens.every(function (b) { return b.nome && /^[A-Z]/.test(b.nome.ind); }), 'os nomes dos bens da Estrada em ind começam por maiúscula');
  ok(/^Keju! Kamu menyelamatkan/.test(estradaConst('ESTRADA_OFERTA_FALAS').marisa.queijo_azeitao.texto.ind), 'a Marisa agradece o queijo tratando o jogador por «kamu»');
  ok(/^Kamu punya brendi ampas, tetangga\?/.test(estradaConst('ESTRADA_PEDIDO_FALAS').bagaceira.texto.ind), 'o pedido de bagaceira na Estrada em ind usa «brendi ampas» (glossário) e chama o jogador «tetangga»');
})();

// Parte 3: dados/ (níveis, objetivos, capítulos, visitas, palavras, Enciclopédia, histórias e provas) em indonésio.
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
  ok(ev('DADOS_LINGUAS_OPCIONAIS.indexOf("ind") !== -1'), 'ind devia ser língua opcional dos dados');
  // Todos os textos {pt, …} de dados/: onde há fr há ind, e cada ind passa a grafia e as regras do glossário.
  const MANTER_PT = ['marnoto', 'redura', 'desb[óo]ia', 'entrecasco', 'maquia', 'alvará régio', 'pousada', 'Assobiador', 'Consoada', 'Bolo-Rei', 'Folar', 'Manjerico', 'Sardinhada', 'Arraial', 'Janeiras', 'Jeropiga', 'rabanadas', 'filhós', 'água-pé'];
  const VOCATIVO = /\b(saudara|saudari|nyonya|nak|anakku|sayang|bung)\b/i;
  // Os números (datas, hectares, percentagens) são os de pt: «24 600» conta como 24600 e «13.ª» como 13.
  const numeros = function (x) { return Array.from(new Set((String(x).match(/\d[\d  ]*\d|\d/g) || []).map(function (n) { return n.replace(/[  ]/g, ''); }))).sort().join(','); };
  const semAcento = function (x) { return String(x).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/’/g, '\''); };
  const textos = [];
  const andar = function (rotulo, no) {
    if (no === null || typeof no !== 'object') return;
    if (typeof no.pt === 'string') textos.push([rotulo, no]);
    Object.keys(no).forEach(function (k) { andar(rotulo + '.' + k, no[k]); });
  };
  TIPOS.forEach(function (t) { DADOS[t].forEach(function (e) { andar(t + ' ' + e.id, e); }); });
  let nFr = 0, nInd = 0;
  textos.forEach(function (x) {
    const r = x[0], o = x[1];
    ok(o.id === undefined, r + ': um texto não pode ter o campo id (o código da língua é ind)');
    if (o.fr !== undefined) { nFr++; ok(typeof o.ind === 'string', r + ' devia ter ind (tem fr)'); }
    if (typeof o.ind !== 'string') return;
    nInd++;
    grafia(r, o.ind);
    ok(!VOCATIVO.test(o.ind), r + ' em ind chama o jogador com uma palavra de género ou idade (saudara, nyonya, nak…): ' + o.ind);
    ok(numeros(o.ind) === numeros(o.pt), r + ' em ind: os números têm de ser os de pt (' + numeros(o.ind) + ' ≠ ' + numeros(o.pt) + ')');
    MANTER_PT.forEach(function (w) { const re = new RegExp(w, 'i'); if (re.test(o.pt)) ok(re.test(o.ind), r + ' em ind: «' + w + '» fica em português, como em pt'); });
    // Sem explicações à parte da língua nem siglas que o pt não tem.
    ok(!/\bbahasa (Indonesia|Portugis)\s*:|\bdalam bahasa Indonesia\b/i.test(o.ind), r + ' em ind: sem «Dalam bahasa Indonesia: …» (o texto não traduz a palavra à parte)');
    (o.ind.match(/\(([A-Z]{2,})\)/g) || []).forEach(function (sigla) { ok(o.pt.indexOf(sigla) !== -1, r + ' em ind: «' + sigla + '» entre parênteses só onde o pt o tem'); });
    ['YoshiCat', 'Fygmo II'].forEach(function (w) { if (o.pt.indexOf(w) !== -1) ok(o.ind.indexOf(w) !== -1, r + ' em ind devia dizer «' + w + '»'); });
  });
  ok(nFr >= 300 && nFr === nInd, 'dados/ devia ter ind em todos os textos que têm fr (' + nInd + ' de ' + nFr + ')');
  TIPOS.forEach(function (n) {
    const src = fs.readFileSync(path.join(RAIZ, 'dados', n + '.js'), 'utf8');
    const a = (src.match(/\bfr: /g) || []).length, b = (src.match(/\bind: /g) || []).length;
    ok(a > 0 && a === b, 'dados/' + n + '.js devia ter ind onde tem fr (' + b + ' de ' + a + ')');
  });
  // Regras próprias de cada tipo.
  ok(DADOS.niveis.every(function (n) { return !n.nome || /^(Moscatel|Verdelho) /.test(n.nome.ind); }), 'os nomes dos níveis em ind começam por «Moscatel» (ou «Verdelho», a casta do Pico)');
  DADOS.objetivos.forEach(function (o) {
    const nums = (o.texto.ind || '').match(/\d+/g) || [];
    ok(nums.length === 1 && Number(nums[0]) === o.alvo, 'objetivo ' + o.id + ' em ind devia trazer só o número do alvo (' + o.alvo + ') em algarismos');
    ok(/^(Temukan|Buat) /.test(o.texto.ind || ''), 'objetivo ' + o.id + ' em ind é uma ordem a «kamu» sem sujeito («Temukan…», «Buat…»)');
  });
  ok(DADOS.capitulos.every(function (c) { return !c.objetivo || / di Ensiklopedia\.$/.test(c.objetivo.ind); }), 'os objetivos dos capítulos em ind acabam em «di Ensiklopedia.»');
  // Palavras da Quinta: a explicação não repete a palavra que o ecrã já mostra (só se o pt a usar).
  DADOS.palavras.forEach(function (w) {
    const e = w.explicacao || {};
    if (typeof e.ind !== 'string') return;
    const chave = semAcento(w.palavra);
    if (semAcento(e.pt).indexOf(chave) === -1) ok(semAcento(e.ind).indexOf(chave) === -1, 'palavra ' + w.id + ' em ind: a explicação não repete «' + w.palavra + '» (o pt não a diz)');
  });
  const tudo = JSON.stringify(textos.map(function (x) { return x[1].ind; }));
  ok(/tambak garam/.test(tudo), 'a salina em ind é «tambak garam»');
  ok(/sotong/.test(tudo), 'o choco em ind é «sotong»');
  ok(/pohon ek gabus/.test(tudo), 'o sobreiro em ind é «pohon ek gabus»');
  ok(/penggilingan zaitun/.test(tudo), 'o lagar de azeite em ind é «penggilingan zaitun» (o «Lagar» é o do vinho)');
  ok(/\bbrendi\b/.test(tudo) && !/aguardente/i.test(tudo), 'a aguardente em ind é «brendi» («brendi ampas», «brendi anggur»)');
  ok(/Kincir Pasang Mourisca/.test(tudo) && /pintu air/.test(tudo), 'o Moinho de Maré em ind é «Kincir Pasang» e a comporta «pintu air» (glossário)');
  ok(/ikan layur hitam/i.test(tudo) && /lumba-lumba hidung botol/.test(tudo), 'o peixe-espada preto é «ikan layur hitam» e o golfinho-roaz «lumba-lumba hidung botol»');
  ok(/Ensiklopedia/.test(tudo) && !/Enciclop[ée]dia/.test(tudo), 'a Enciclopédia em ind é «Ensiklopedia»');
  // Os séculos ficam em numeração romana, como em pt («abad XVII»), para os números serem os mesmos.
  ok(!/abad ke-\d/.test(tudo), 'os séculos em ind escrevem-se como em pt, em romano («abad XVII»), nunca «abad ke-17»');
  // Provas às cegas: sem números, tempo nem Fygmo; descrições sem nome de cor; a linha que ensina diz só a sua cor.
  const PROIBIDO_IND = /\d|fygmo|\b(?:se|ber)?(?:hari|jam|tahun|bulan|minggu|pekan|menit|detik)(?:an)?\b/i;
  const COR_IND = { 1: /\b(?:ter)?muda\b/i, 2: /\b(?:ke)?emas(?:an)?\b/i, 3: /\bambar\b/i, 4: /\btembaga\b/i };
  const PRV = DADOS.provas, ensino = {};
  PRV.forEach(function (p) {
    const x = p.texto.ind;
    ok(typeof x === 'string', 'prova ' + p.id + ' devia ter ind');
    if (typeof x !== 'string') return;
    ok(x.trim().length >= 20, 'prova ' + p.id + ' em ind: texto curto de mais');
    ok(!PROIBIDO_IND.test(x), 'prova ' + p.id + ' em ind: tem números, palavras de tempo (hari, jam, tahun, bulan, minggu, pekan…) ou «Fygmo»: ' + x);
    const nomes = [1, 2, 3, 4].filter(function (c) { return COR_IND[c].test(x); });
    if (p.ensino === true) { ensino[p.cor] = x; ok(nomes.length === 1 && nomes[0] === p.cor, 'prova ' + p.id + ' em ind: a linha que ensina diz só o nome da sua cor: ' + x); }
    else ok(nomes.length === 0, 'prova ' + p.id + ' em ind: a descrição diz o nome de uma cor (muda, emas/keemasan, ambar, tembaga; cuidado com «merah muda», «kuning muda»): ' + x);
    ok(x.indexOf('Ruang Bawah Tanah') !== -1 || !/Cave/.test(p.texto.pt), 'prova ' + p.id + ' em ind: a Cave é «Ruang Bawah Tanah»');
  });
  ok(Object.keys(ensino).length === 4 && /^Muda: /.test(ensino[1]) && /^Keemasan: /.test(ensino[2]) && /^Ambar: /.test(ensino[3]) && /^Tembaga: /.test(ensino[4]), 'em ind há uma linha que ensina por cor, a começar por Muda, Keemasan, Ambar e Tembaga (como as garrafas)');
  ok(new Set(PRV.map(function (p) { return p.texto.ind; })).size === PRV.length, 'as provas em ind são todas diferentes');
  [[3, /jeruk manisan/i], [4, /\bbuah ara\b/i], [4, /\bkenari\b/i], [3, /\bbuah kering\b/i]].forEach(function (c) {
    const fora = PRV.filter(function (p) { return p.cor !== c[0] && c[1].test(p.texto.ind); }).map(function (p) { return p.id; });
    ok(fora.length === 0, 'em ind ' + c[1] + ' só na cor ' + c[0] + ' (está em ' + fora.join(', ') + ')');
    ok(PRV.some(function (p) { return p.cor === c[0] && c[1].test(p.texto.ind); }), 'em ind ' + c[1] + ' aparece na cor ' + c[0]);
  });
  // O validador do jogo recusa as mesmas coisas em ind.
  const provaTeste = function (id, cor, x) { return ev('dadosAcrescentar("provas", ' + JSON.stringify({ id: id, cor: cor, texto: { pt: 'Nariz fresco.', en: 'Fresh nose.', es: 'Nariz fresca.', ind: x } }) + ')'); };
  ok(provaTeste('teste_ind_d1', 2, 'Aroma bunga musim semi dan madu.') === true, 'uma descrição da prova em ind sem cor nem tempo devia entrar');
  ok(provaTeste('teste_ind_d2', 2, 'Beberapa minggu di dalam tong.') === false, 'uma descrição da prova em ind com «minggu» devia ser recusada');
  ok(provaTeste('teste_ind_d3', 1, 'Kuning muda, harum bunga.') === false, 'uma descrição da prova em ind com «muda» («kuning muda») devia ser recusada');
})();


// Parte 4: a Enciclopédia do código (js/explorar.js), a prova (js/prova.js) e as rimas (dados/rimas.js) em indonésio.
(function () {
  const numeros = function (x) { return Array.from(new Set((String(x).match(/\d[\d  ]*\d|\d/g) || []).map(function (n) { return n.replace(/[  ]/g, ''); }))).sort().join(','); };
  const MANTER_PT = ['Consoada', 'Bolo-Rei', 'Folar', 'Janeiras', 'Magusto', 'Curtimenta', 'Torna-Viagem', 'Enterro do Bacalhau', 'aletria', 'careto', 'marchas'];
  // As 34 entradas de js/explorar.js (sem as de dados/): ids, ordem, imagem e meses iguais aos de pt; números iguais.
  const src = fs.readFileSync(path.join(JS_DIR, 'explorar.js'), 'utf8');
  const ENC = vm.runInNewContext(/const ENCYCLOPEDIA_ENTRIES = \{[\s\S]*?\n\};/.exec(src)[0].replace('const ENCYCLOPEDIA_ENTRIES =', '(') .replace(/;$/, ')'), {});
  ok(Array.isArray(ENC.ind), 'js/explorar.js devia ter ENCYCLOPEDIA_ENTRIES.ind');
  const encInd = ENC.ind || [];
  ok(encInd.length === 34 && encInd.length === ENC.pt.length && encInd.length === ENC.fr.length, 'ENCYCLOPEDIA_ENTRIES.ind devia ter as 34 entradas de pt e fr (tem ' + encInd.length + ')');
  ok(encInd.map(function (e) { return e.id; }).join() === ENC.pt.map(function (e) { return e.id; }).join(), 'ENCYCLOPEDIA_ENTRIES.ind devia ter os mesmos ids de pt, pela mesma ordem');
  encInd.forEach(function (e, i) {
    const q = ENC.pt[i] || {};
    const r = 'Enciclopédia ' + e.id;
    ok(Object.keys(e).sort().join() === Object.keys(q).sort().join(), r + ' em ind devia ter os mesmos campos que pt');
    Object.keys(q).forEach(function (k) { if (k !== 'titulo' && k !== 'texto') ok(JSON.stringify(e[k]) === JSON.stringify(q[k]), r + ' em ind: ' + k + ' devia ser igual ao de pt'); });
    grafia(r + ' (título)', e.titulo);
    grafia(r + ' (texto)', e.texto);
    ok(e.texto.length > 40 && e.titulo.length > 2, r + ' em ind tem um texto curto');
    ok(e.texto !== q.texto && e.texto !== (ENC.fr[i] || {}).texto, r + ' em ind devia estar traduzido (não é o pt nem o fr)');
    ok(numeros(e.titulo + ' ' + e.texto) === numeros(q.titulo + ' ' + q.texto), r + ' em ind: os números têm de ser os de pt (' + numeros(e.texto) + ' ≠ ' + numeros(q.texto) + ')');
    ok(!/abad ke-\d/.test(e.texto), r + ' em ind: os séculos ficam em romano («abad XIX»)');
    MANTER_PT.forEach(function (w) { const re = new RegExp(w, 'i'); if (re.test(q.texto)) ok(re.test(e.texto), r + ' em ind: «' + w + '» fica em português, como em pt'); });
    ['YoshiCat', 'Fygmo II', 'Moscatel'].forEach(function (w) { if (q.texto.indexOf(w) !== -1) ok(e.texto.indexOf(w) !== -1, r + ' em ind devia dizer «' + w + '»'); });
  });
  const tudoEnc = JSON.stringify(encInd.map(function (e) { return e.titulo + ' ' + e.texto; }));
  ok(/Embun Tepung Palsu/.test(tudoEnc) && /pohon anggur/.test(tudoEnc) && /\bbrendi\b/i.test(tudoEnc) && !/aguardente/i.test(tudoEnc), 'a Enciclopédia em ind usa o glossário (Embun Tepung Palsu, pohon anggur, brendi)');
  ok(/kacang fava/.test(tudoEnc) && /\balmond\b/i.test(tudoEnc), 'a Enciclopédia em ind diz «kacang fava» (Bolo-Rei) e «almond»');
  // No jogo: a Enciclopédia em ind junta as entradas de dados/ e cai para pt entrada a entrada.
  ok(ev('encyclopediaEntriesDe("ind").length') === ev('encyclopediaEntriesDe("pt").length'), 'a Enciclopédia em ind devia ter tantas entradas como a de pt (código + dados/)');
  ok(ev('encyclopediaEntriesDe("ind").every(function (e, i) { const q = encyclopediaEntriesDe("pt")[i]; return e.id === q.id && e.texto !== q.texto; })'), 'a Enciclopédia em ind devia estar toda em indonésio, pela ordem de pt');
  ok(ev('(function () { const g = ENCYCLOPEDIA_ENTRIES.ind, c = g.slice(); g.splice(0, 1); const r = encyclopediaEntriesDe("ind")[0].texto === ENCYCLOPEDIA_ENTRIES.pt[0].texto; g.length = 0; c.forEach(function (x) { g.push(x); }); return r; })()'), 'uma entrada sem ind devia aparecer em português na Enciclopédia em indonésio');

  // js/prova.js: as descrições levam o ind.
  ok(ev('provaTextoDaDescricao({ pt: "P", en: "E", es: "S", uk: "U", ind: "I" }).ind') === 'I', 'provaTextoDaDescricao devia copiar o ind');
  ok(ev('provaTextoDaDescricao({ pt: "P", en: "E", es: "S", ind: "" }).ind') === undefined, 'provaTextoDaDescricao não copia um ind vazio');
  ok(ev('PROVA_DESCRICOES.length > 0 && PROVA_DESCRICOES.every(function (d) { return typeof d.texto.ind === "string" && d.texto.ind !== ""; })'), 'todas as descrições da prova no jogo deviam ter ind');

  // Rimas: as 12 em ind, escritas de raiz (a certa rima com o fim da linha1, as erradas não).
  const RIM = [];
  vm.runInNewContext(fs.readFileSync(path.join(RAIZ, 'dados', 'rimas.js'), 'utf8'), { dadosAcrescentar: function (t, e) { if (t === 'rimas') RIM.push(e); } });
  ok(RIM.length === 12 && RIM.every(function (r) { return r.ind && r.fr; }), 'as 12 rimas deviam ter ind (e fr)');
  ok(ev('RIMAS.length === 12 && RIMAS.every(function (r) { return r.ind && r.ind.linha1; })'), 'as 12 rimas no jogo deviam ter o verso ind');
  // A rima indonésia: a última vogal e o que se lhe segue («datang/hilang» → «ang», «kebun/daun» → «un», «segar/trotoar» → «ar»).
  const rimaDe = function (w) { const m = /[aiueo][^aiueo]*$/.exec(String(w).toLowerCase().replace(/[^a-z]/g, '')); return m ? m[0] : ''; };
  const usadas = new Set();
  RIM.forEach(function (e) {
    const r = e.ind;
    if (!r) return;
    const rot = 'rima ' + e.id;
    ok(ev('dadosMotivoRimaLingua(' + JSON.stringify(r) + ', "ind")') === null, rot + ' em ind: o validador do jogo recusa-a');
    grafia(rot + ' (linha1)', r.linha1);
    grafia(rot + ' (linha2)', r.linha2.replace('___', 'X'));
    [r.certa].concat(r.erradas).forEach(function (w) { grafia(rot + ' (palavra)', w); });
    const fim = r.linha1.replace(/[^\p{L}\s-]/gu, '').trim().split(/\s+/).pop();
    ok(rimaDe(r.certa) !== '' && rimaDe(r.certa) === rimaDe(fim), rot + ' em ind: a certa («' + r.certa + '») devia rimar com o fim da linha1 («' + fim + '»)');
    r.erradas.forEach(function (w) { ok(rimaDe(w) !== rimaDe(r.certa), rot + ' em ind: a errada «' + w + '» não pode rimar com a certa'); });
    ok(r.certa.toLowerCase() !== fim.toLowerCase(), rot + ' em ind: a certa não pode ser a mesma palavra do fim da linha1');
    ok(r.linha1 !== e.pt.linha1 && r.linha2 !== e.pt.linha2, rot + ' em ind devia estar em indonésio');
    ['YoshiCat', 'Fygmo II', 'Chizo', 'Marisa', 'Valentim', 'Setúbal', 'Sado', 'Moscatel', 'Quinta'].forEach(function (w) { if ((e.pt.linha1 + e.pt.linha2).indexOf(w) !== -1) ok((r.linha1 + r.linha2).indexOf(w) !== -1, rot + ' em ind devia falar de «' + w + '», como o pt'); });
    usadas.add(r.certa.toLowerCase());
  });
  ok(usadas.size === 12, 'as 12 rimas em ind têm palavras certas diferentes');
  // O validador do jogo também recusa rimas ind mal formadas.
  const rimaTeste = function (x) { return ev('dadosMotivoRimaLingua(' + JSON.stringify(x) + ', "ind")'); };
  ok(rimaTeste({ linha1: 'A,', linha2: 'B ___', certa: 'dua kata', erradas: ['x', 'y'] }) !== null, 'o validador recusa uma palavra com espaço em ind');
  ok(rimaTeste({ linha1: 'A,', linha2: 'B', certa: 'a', erradas: ['x', 'y'] }) !== null, 'o validador recusa uma linha2 sem «___» em ind');
})();
if (falhas > 0) { console.log('\n' + falhas + ' falha(s).'); process.exit(1); }
console.log('OK: o indonésio (ind) é opcional e está ' + (ativa ? 'ligado' : 'escondido') + ' (LINGUA_ID_ATIVA = ' + ativa + ').');
