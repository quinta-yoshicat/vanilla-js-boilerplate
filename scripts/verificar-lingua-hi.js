#!/usr/bin/env node
// O hindi (hi) é uma língua OPCIONAL e está LIGADA (constante única LINGUA_HI_ATIVA = true, em js/i18n.js). Partes 1 a 4 de 4.
// a) ligada: o botão «🇮🇳 हिन्दी» (btn-lingua-hi, data-i18n="lingua.hi") nasce escondido no HTML e o ecrã mostra-o; o jogo aceita
//    'hi' (linguaDisponivel, setLanguage, selecionarLingua), um save com 'hi' lê-se em hindi, <html lang="hi" dir="ltr">,
//    localeAtual() hi-IN-u-nu-latn (dias e meses em hindi, algarismos ocidentais), t() devolve o texto tal como está (os nomes
//    latinos não se isolam: o hindi é LTR); trocar para o árabe e voltar repõe dir="ltr"; as outras línguas continuam a escolher-se;
//    o ecrã Escolher Língua tem 12 botões, todos visíveis. Numa cópia de js/ com a constante a false o hindi volta a esconder-se;
//    sem TRANSLATIONS.hi continuaria recusado.
// b) fonte: sem fonte Devanagari inventada (nenhum @font-face aponta para um ficheiro que não existe); um @font-face
//    'Noto Sans Devanagari' (assets/fontes/noto-sans-devanagari-wght-normal.woff2, variável 100 900, font-display swap,
//    unicode-range que cobre as letras Devanagari e nenhuma latina, sem pré-carregamento); :lang(hi) com a Nunito primeiro
//    (letras latinas) e depois 'Noto Sans Devanagari', 'Nirmala UI', 'Mangal', sans-serif; letter-spacing 0 e entrelinha 1.6; as
//    caixas de uma linha com overflow: hidden que mostram texto (o sinal do cartão da Quinta e o título do desbloqueio) ganham
//    altura em hindi. O woff2 e a licença (LICENSE-NotoSansDevanagari-OFL.txt) andam juntos e, com FONTE_HI_OBRIGATORIA = true,
//    o teste falha se faltarem.
// c) mestre/GLOSSARIO-HI.md existe, com as regras, os nomes, a transcrição, os termos e as regras das provas às cegas.
// d) TRANSLATIONS.hi: as chaves de pt pela mesma ordem, os mesmos {marcadores}, tags, símbolos e algarismos que pt; reserva em pt;
//    grafia: Devanagari + latim só nos nomes (YoshiCat, Fygmo II, Chizo…), nunca «Fygmo 2», nunca «grappa», nunca algarismos
//    devanagari, nenhuma palavra com letras latinas e Devanagari misturadas, danda «।» no fim das frases (nunca «.» depois de uma
//    letra Devanagari), aspas só «», ortografia fixa (nukta, anusvara, chandrabindu), «आप» sem verbo com género, sem substantivo
//    ou verbo concordado com {n}; termos fixos do glossário.
// e) Proteger, capítulos, visitas (personagens, visitas e falas da bagaceira) e encomendas em hindi, com as chaves de pt.
// f) Nada em falta: todos os textos do jogo com fr (chaves, dados, festas, Estrada, Caderno, Enciclopédia, provas, rimas) e todos os
//    objetos com pt e en têm hi (HI_COMPLETO_VERBOSO=1 conta-os).
// g) Parte 2: as 8 festas (FESTAS_STRINGS.*.hi com a forma de pt: chaves, listas e opção certa, logo a seguir ao ru), o Caderno
//    (15 páginas) e a Estrada (todos os textos com fr têm hi, logo a seguir ao ru): grafia, {marcadores}, algarismos e símbolos
//    iguais a pt, danda onde pt acaba em ponto, palavras portuguesas das festas em Devanagari (कोंसुआदा, बोलु-रेइ, ज़ेरुपिगा…),
//    vizinhos «दोना/सेन्योर X», bens com os nomes do glossário, séculos em romano como em pt («XIX सदी»); o «dia grande» é
//    «मुख्य दिन» e «बड़ा दिन»/«बड़े दिन» (= Natal) são recusados em todos os textos.
// h) Parte 3: dados/ (visitas, níveis, histórias, capítulos, objetivos, palavras e provas; a Enciclopédia e as rimas são a parte 4):
//    hi em todos os textos com fr, logo a seguir ao ru; grafia, números e símbolos de pt, danda; palavras portuguesas em Devanagari
//    (transcrição do glossário); termos ambíguos (reserva natural, Ordem, miradouro, lagar de azeite); níveis «X का मुश्कातेल»;
//    Prova às cegas sem números, palavras de tempo, Fygmo nem nome de cor; o validador do jogo recusa o mesmo, e só em hi.
// i) Parte 4: ENCYCLOPEDIA_ENTRIES.hi (34 entradas com os campos de pt; no jogo, as 94 em hindi, com as imagens de pt) e as 60 de
//    dados/enciclopedia.js (grafia, números, símbolos, danda, transcrições e termos ambíguos do glossário); as 12 rimas escritas de
//    raiz (forma de pt, 3 palavras hindis, a certa rima com o fim da linha1 e as erradas não); js/prova.js copia o hi; a secção
//    5.8 do mestre/LIVRO.md, dados/LEIAME.md (LIGADO) e o glossário (Enciclopédia e rimas).
// Só lê; corre o jogo real num ambiente simulado (módulo vm). Uso: node scripts/verificar-lingua-hi.js
// JS_DIR=pasta  DADOS_DIR=pasta  INDEX_HTML=ficheiro  GLOSSARIO=ficheiro  LIVRO=ficheiro  corre sobre outra versão (para provar que o teste apanha o que se estraga).
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { abrirJogo } = require('./_jogo-vm');

const RAIZ = path.join(__dirname, '..');
const JS_DIR = process.env.JS_DIR || path.join(RAIZ, 'js');
const DADOS_DIR = process.env.DADOS_DIR || path.join(RAIZ, 'dados');
const INDEX_HTML = process.env.INDEX_HTML || path.join(RAIZ, 'index.html');
const GLOSSARIO = process.env.GLOSSARIO || path.join(RAIZ, 'mestre', 'GLOSSARIO-HI.md');
const LIVRO = process.env.LIVRO || path.join(RAIZ, 'mestre', 'LIVRO.md');
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

const html = fs.readFileSync(INDEX_HTML, 'utf8');
const jogo = abrirJogo({ jsDir: JS_DIR, dadosDir: DADOS_DIR, explorar: true, estadoGuardado: JSON.stringify({ lang: 'hi' }) });
const ev = jogo.ev;
const TODAS = ['pt', 'en', 'es', 'fr', 'de', 'it', 'uk', 'ind', 'ar', 'ru', 'hi'];

// ---------------------------------------------------------------- a) ligada
const ativa = ev('typeof LINGUA_HI_ATIVA === "undefined" ? undefined : LINGUA_HI_ATIVA');
ok(typeof ativa === 'boolean', 'LINGUA_HI_ATIVA devia ser uma constante true/false');
ok(ativa === true, 'o hindi devia estar LIGADO (LINGUA_HI_ATIVA = true, parte 4)');
const botao = html.match(/<button[^>]*id="btn-lingua-hi"[^>]*>([^<]*)<\/button>/);
ok(botao !== null, 'o index.html devia ter o botão do hindi (btn-lingua-hi) no ecrã Escolher Língua');
ok(botao && /\shidden[\s>=]/.test(botao[0]) && /selecionarLingua\('hi'\)/.test(botao[0]) && /data-i18n="lingua\.hi"/.test(botao[0]) && botao[1] === '🇮🇳 हिन्दी', 'o botão do hindi nasce escondido no HTML (hidden, como os outros opcionais; o ecrã mostra-o), chama selecionarLingua(\'hi\'), tem data-i18n="lingua.hi" e diz «🇮🇳 हिन्दी», como os outros');
ok(botao && !/\sdir=/.test(botao[0]), 'o botão do hindi não leva dir (o hindi é LTR)');
ok((html.match(/selecionarLingua\('/g) || []).length === 12, 'o ecrã Escolher Língua devia ter 12 botões de língua (pt, ptbr, en, es, fr, de, it, uk, ind, ar, ru e hi)');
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
if (ativa === true) {
  ok(ev('linguaDisponivel("hi")') === true, 'com LINGUA_HI_ATIVA a true o hindi devia estar disponível');
  ok(ev('currentLang') === 'hi' && ev('state.lang') === 'hi', 'um save com lang "hi" devia ler-se em hindi');
  ev('document.documentElement = { lang: "", dir: "" }; applyTranslations()');
  ok(ev('document.documentElement.lang') === 'hi' && ev('document.documentElement.dir') === 'ltr', 'em hindi: <html lang="hi" dir="ltr">');
  ok(ev('localeAtual()') === 'hi-IN-u-nu-latn' && /शनिवार/.test(new Intl.DateTimeFormat(ev('localeAtual()'), { weekday: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 9, 10)))), 'em hindi: localeAtual() é hi-IN-u-nu-latn e as datas saem em hindi («शनिवार»)');
  // encomendas.js não corre no vm: corre-se a função do prazo, tal como está no ficheiro.
  const fnDia = /function encomendaDiaTexto\(dia\) \{[\s\S]*?\n\}/.exec(fs.readFileSync(path.join(JS_DIR, 'encomendas.js'), 'utf8'));
  const prazo = fnDia ? ev('(function () { ' + fnDia[0] + ' return encomendaDiaTexto("2026-10-10"); })()') : null;
  ok(prazo === 'शनिवार, 10/10', 'em hindi: o prazo de uma encomenda sai «शनिवार, 10/10» (saiu ' + prazo + ')');
  ['home.title', 'proteger.fala.fygmo2Ganha', 'lagar.assaltoDesc'].forEach(function (k) {
    ok(ev('t(' + JSON.stringify(k) + ')') === ev('TRANSLATIONS.hi[' + JSON.stringify(k) + ']'), 'em hindi: t("' + k + '") dá o texto hindi sem mexer em nada (os nomes latinos só se isolam em árabe)');
  });
  ok(!/[⁦-⁩]/.test(ev('t("proteger.fala.fygmo2Ganha")')), 'em hindi não se metem FSI/PDI à volta de YoshiCat/Fygmo II');
  ev('document.getElementById("btn-lingua-hi").hidden = true; renderLinguaScreen()');
  ok(ev('document.getElementById("btn-lingua-hi").hidden') === false, 'o ecrã Escolher Língua devia mostrar o botão do hindi');
  ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');
  ev('setLanguage("ar"); applyTranslations()');
  ok(ev('currentLang') === 'ar' && ev('document.documentElement.dir') === 'rtl', 'do hindi para o árabe: dir="rtl"');
  ev('selecionarLingua("hi"); applyTranslations()');
  ok(ev('currentLang') === 'hi' && ev('state.lang') === 'hi' && ev('document.documentElement.lang') === 'hi' && ev('document.documentElement.dir') === 'ltr' && ev('__irPara') !== null, 'selecionarLingua("hi") escolhe o hindi e volta a pôr <html lang="hi" dir="ltr">');
  ['en', 'fr', 'de', 'it', 'uk', 'ind', 'ar', 'ru', 'ptbr', 'pt', 'hi'].forEach(function (l) {
    ev('setLanguage("' + l + '"); applyTranslations()');
    ok(ev('currentLang') === l && ev('document.documentElement.dir') === (l === 'ar' ? 'rtl' : 'ltr'), 'a língua ' + l + ' escolhe-se, com a direção certa');
  });
  ok(ev('document.documentElement.lang') === 'hi', 'de volta ao hindi: <html lang="hi">');
  // Com as constantes de agora o ecrã mostra os 12 botões.
  const g = abrirJogo({ jsDir: JS_DIR, estadoGuardado: JSON.stringify({ lang: 'pt' }) });
  const opcionais = ['ptbr', 'fr', 'de', 'it', 'uk', 'ind', 'ar', 'ru', 'hi'];
  opcionais.forEach(function (l) { g.ev('document.getElementById("btn-lingua-' + l + '").hidden = true'); });
  g.ev('renderLinguaScreen()');
  const visiveisOpc = opcionais.filter(function (l) { return g.ev('document.getElementById("btn-lingua-' + l + '").hidden') === false; });
  const fixos = (html.match(/<button[^>]*selecionarLingua\('[a-z]+'\)[^>]*>/g) || []).filter(function (b) { return !/\shidden[\s>=]/.test(b); }).length;
  ok(fixos + visiveisOpc.length === 12 && visiveisOpc.length === opcionais.length, 'o ecrã Escolher Língua devia mostrar os 12 botões, com o do hindi (visíveis: ' + (fixos + visiveisOpc.length) + ')');
}
// Numa cópia de js/ com a constante a false: o hindi volta a esconder-se; sem TRANSLATIONS.hi também seria recusado.
(function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hi-js-'));
  try {
    fs.readdirSync(JS_DIR).forEach(function (f) {
      if (!/\.js$/.test(f)) return;
      let s = fs.readFileSync(path.join(JS_DIR, f), 'utf8');
      if (f === 'i18n.js') s = s.replace(/const LINGUA_HI_ATIVA = (false|true);/, 'const LINGUA_HI_ATIVA = false;');
      fs.writeFileSync(path.join(dir, f), s);
    });
    const g = abrirJogo({ jsDir: dir, estadoGuardado: JSON.stringify({ lang: 'hi' }) });
    ok(g.ev('linguaDisponivel("hi")') === false && g.ev('currentLang') === 'pt' && g.ev('state.lang') === 'hi', 'desligado (cópia): um save com «hi» lê-se como português, sem ser reposto');
    g.ev('document.getElementById("btn-lingua-hi").hidden = false; renderLinguaScreen()');
    ok(g.ev('document.getElementById("btn-lingua-hi").hidden') === true, 'desligado (cópia): o ecrã esconde o botão do hindi');
    g.ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');
    g.ev('selecionarLingua("hi")');
    ok(g.ev('currentLang') === 'pt' && g.ev('__irPara') === null, 'desligado (cópia): selecionarLingua("hi") é ignorado');
    const h = abrirJogo({ jsDir: JS_DIR, estadoGuardado: JSON.stringify({ lang: 'pt' }) });
    h.ev('delete TRANSLATIONS.hi');
    ok(h.ev('linguaDisponivel("hi")') === false, 'ligado mas sem TRANSLATIONS.hi: o hindi seria recusado');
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
  // A fonte Devanagari própria: Noto Sans Devanagari, só o subconjunto Devanagari.
  const FONTE_HI_OBRIGATORIA = true; // o woff2 e a licença da Noto Sans Devanagari estão em assets/fontes/: se faltarem, o teste falha
  const faces = (css.match(/@font-face \{[^}]*\}/g) || []).filter(function (f) { return /font-family: 'Noto Sans Devanagari';/.test(f); });
  ok(faces.length === 1, 'devia haver um @font-face da Noto Sans Devanagari (subconjunto Devanagari)');
  const f = faces[0] || '';
  const src = (/url\('([^']+)'\) format\('woff2'\)/.exec(f) || [])[1];
  ok(src === 'assets/fontes/noto-sans-devanagari-wght-normal.woff2', 'o @font-face Devanagari aponta para assets/fontes/noto-sans-devanagari-wght-normal.woff2 (woff2, servido do próprio domínio)');
  ok(/font-weight: 100 900;/.test(f) && /font-display: swap;/.test(f), 'o @font-face Devanagari é variável (100 900) e com font-display: swap');
  const faixa = (/unicode-range: ([^;]+);/.exec(f) || [])[1] || '';
  const cobre = function (ch) {
    const c = ch.codePointAt(0);
    return faixa.split(',').some(function (r) { const q = r.trim().replace('U+', '').split('-'); const a = parseInt(q[0], 16), b = parseInt(q[1] || q[0], 16); return c >= a && c <= b; });
  };
  const falta = Array.from('हिन्दी अआइईउऊएऐओऔ कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसह ािीुूृेैोौंःँ़्। क़ख़ग़ज़ड़ढ़फ़ ₹').filter(function (ch) { return ch !== ' ' && !cobre(ch); });
  ok(faixa !== '' && falta.length === 0, 'o unicode-range da fonte Devanagari devia cobrir as letras, as matras, o danda e o ₹ (falta: ' + falta.join('') + ')');
  ok(!Array.from('AZaz09«»!?.').some(cobre), 'o unicode-range da fonte Devanagari não pode apanhar letras latinas nem algarismos (essas ficam na Nunito)');
  ok(!/<link[^>]*rel="preload"[^>]*font/i.test(html) && !/<link[^>]*as="font"/i.test(html), 'sem pré-carregamento de fontes (as outras línguas também não o têm)');
  const temWoff = fs.existsSync(path.join(path.dirname(INDEX_HTML), src || 'x'));
  const temLic = fs.existsSync(path.join(pasta, 'LICENSE-NotoSansDevanagari-OFL.txt'));
  ok(temWoff === temLic, 'o woff2 da Noto Sans Devanagari e a licença LICENSE-NotoSansDevanagari-OFL.txt andam juntos (woff2: ' + temWoff + ', licença: ' + temLic + ')');
  if (temLic) {
    const lic = fs.readFileSync(path.join(pasta, 'LICENSE-NotoSansDevanagari-OFL.txt'), 'utf8');
    ok(/SIL OPEN FONT LICENSE Version 1\.1/.test(lic) && /Noto Project Authors/.test(lic), 'a licença da Noto Sans Devanagari devia ser a OFL 1.1 com o aviso de copyright do Noto');
  }
  if (temWoff) {
    const b = fs.readFileSync(path.join(path.dirname(INDEX_HTML), src));
    ok(b.slice(0, 4).toString('latin1') === 'wOF2', 'o ficheiro da fonte Devanagari devia ser um woff2 a sério (começa por wOF2)');
  }
  if (!temWoff || !temLic) {
    if (FONTE_HI_OBRIGATORIA) ok(false, 'falta a fonte Devanagari em assets/fontes/ (noto-sans-devanagari-wght-normal.woff2 e LICENSE-NotoSansDevanagari-OFL.txt)');
    else console.log('AVISO: falta a fonte Devanagari em assets/fontes/ (noto-sans-devanagari-wght-normal.woff2 e LICENSE-NotoSansDevanagari-OFL.txt); até lá o hindi usa as fontes Devanagari do sistema.');
  }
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
  // Parte 3: a secção dos dados, com o registo dos termos ambíguos.
  const parte3 = txt.indexOf('## Dados (parte 3)') === -1 ? '' : txt.slice(txt.indexOf('## Dados (parte 3)'));
  ok(parte3 !== '' && parte3.indexOf('### Termos ambíguos') !== -1, 'o glossário devia ter a secção «## Dados (parte 3)» com o registo «### Termos ambíguos»');
  ['| dia grande (das festas) | मुख्य दिन | बड़ा दिन |', '| रिज़र्व |', '| ऑर्डर |', '| lagar de azeite | तेल-घानी | लागार |', '| âmbar (cor) | एंबर | अंबर |', '| miradouro | व्यूपॉइंट |', 'राजा सांशु प्रथम', 'फ़िलिप द्वितीय', 'का मुश्कातेल', 'विश्वकोश में X की 3 कहानियाँ खोजिए।', 'चाशनी वाला संतरा', 'सूखे मेवे', 'अंजीर', 'अखरोट', '| Douro / Alto Douro | दोरु / आल्तु दोरु |', '| barco rabelo | राबेलु नाव |', '| pousada | पोज़ादा |', '| alvará régio | आलवारा रेज़िउ |', '| Assobiador (o sobreiro) | असुबियादोर |', '| sobreiro | कॉर्क ओक |'].forEach(function (w) {
    ok(parte3.indexOf(w) !== -1, 'o glossário devia fixar, na secção da parte 3, «' + w + '»');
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
// (Parte 2: os séculos em romano, como em pt, e a assinatura «F. और F. II» da carta do Caderno. Parte 3: mais séculos e a sigla DOP.)
const LATIM_OK = ['YoshiCat', 'Fygmo', 'II', 'Chizo', 'Telegram', 'state.js', 'yc_state_', 'apagar', 'XVI', 'XIX', 'XX', 'F', 'XII', 'XV', 'XVII', 'DOP', 'VI', 'XIII', 'XIV', 'DOC'];
// Género dirigido ao jogador: «आप» (sozinho, sem pospositiva colada) seguido, na mesma oração, de um verbo que concorda com o sujeito.
const VERBO_COM_GENERO = new RegExp('(?:[' + DEV + ']*(?:ते|ती|ता)\\s+(?:हैं|थे|थीं|हो)|[' + DEV + ']*(?:ेंगे|ेंगी|ँगे|ँगी|ोगे|ोगी|ेगा|ेगी)|(?:रहे|रही|चुके|चुकी|सकते|सकती|गए|गई|गये|गयी|आए|आई|हुए|हुई|पाए|पाई|लिए|ली|दिए|दी))(?![' + DEV + '])');
function generoComAap(x) {
  // «आप» sozinho; «अपने-आप»/«अपने आप» (por si) não é o jogador.
  const re = new RegExp('(?<![' + DEV + ']|अपने[- ])आप(?![' + DEV + '])');
  const partes = String(x).split(/[।?!,:;—]/);
  return partes.some(function (p) { const m = re.exec(p); return m !== null && VERBO_COM_GENERO.test(p.slice(m.index + m[0].length)); });
}
const TU = palavraHi('तुम|तुमने|तुमको|तुम्हारा|तुम्हारी|तुम्हारे|तुम्हें|तुमसे|तू|तूने|तेरा|तेरी|तेरे|तुझे|तुझसे');
const TU_PERMITIDO = /^(ronda\.pedido|ronda\.saiu)$/; // o YoshiCat fala com o Chizo
// Substantivos e verbos concordados com {n}: recusados colados a um {marcador} de número (os de nome, cor, dia, tempo… não contam).
const CONCORDADO = new RegExp('\\{(?!nome\\}|bem\\}|bens\\}|cor\\}|dia\\}|tempo\\}|lista\\}|ficha\\}|hora\\}|palavra\\}|pedido\\})[a-z]+\\}\\s+(?:(?:बोतल|बूँद|मुहर|प्रविष्टि|कहानी|पंक्ति|पन्ना|पन्ने|दिन|घंट|बार|ऑर्डर)[' + DEV + ']*|[' + DEV + ']*(?:ों|ें|ियाँ|ाएँ|एँ|ियों))(?![' + DEV + '])');
// Ortografia fixa: as grafias que o glossário recusa.
const GRAFIA_ERRADA = palavraHi('फार्म|ज्यादा|खास|खाली|खर्च|इंतजार|दरवाजा|दरवाजे|दरवाजों|फसल|कदम|कदमों|किला|गलत|बाग|जरूरत|ताकत|कीमती|पहुंच[' + DEV + ']*|बूंद[' + DEV + ']*|तांबई|ताम्बई|सूंघ[' + DEV + ']*|यहां|वहां|कहां|हां|आंगन|अंगूर-बाग|गये|गयी|लिये|दिये|चाहिये|कम्पोस्ट|डॉ\\.|मोस्कातेल|मस्कट|मस्कटेल|मुस्कातेल|खुशबू|खुश|कटलफिश|डॉल्फिन|तहखाना|तहखाने|गुजर[' + DEV + ']*|नजर|जोर|जमीन|बाजार|तरबूज|पकौडा|फ़िर');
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

  // ---------------------------------------------------------------- f) nada em falta onde há fr
  const chavesFr = ev('Object.keys(TRANSLATIONS.fr)'), chavesHi = new Set(ev('Object.keys(TRANSLATIONS.hi || {})'));
  const semHi = chavesFr.filter(function (k) { return !chavesHi.has(k); });
  ok(semHi.length === 0, 'chaves de i18n com fr e sem hi: ' + semHi.slice(0, 8).join(', ') + (semHi.length > 8 ? ' … (' + semHi.length + ')' : ''));
  const nomesConst = [];
  fs.readdirSync(JS_DIR).forEach(function (f) { if (/\.js$/.test(f)) (fs.readFileSync(path.join(JS_DIR, f), 'utf8').match(/^(?:const|let|var) [A-Z][A-Z0-9_]+(?= =)/gm) || []).forEach(function (m) { nomesConst.push(m.split(' ')[1]); }); });
  const completo = JSON.parse(ev('(function (nomes) { const faltas = [], vistos = new Set(); let nos = 0; function achatar(o, p, r) { if (o && typeof o === "object") Object.keys(o).forEach(function (k) { achatar(o[k], p + "." + k, r); }); else r.push(p); return r; } function andar(o, p, d) { if (!o || typeof o !== "object" || vistos.has(o) || d > 12) return; vistos.add(o); if (Object.prototype.hasOwnProperty.call(o, "fr") && (typeof o.fr === "string" || typeof o.fr === "object")) { nos++; if (o.hi === undefined) faltas.push(p + " (sem hi)"); else { const a = achatar(o.fr, "", []), b = new Set(achatar(o.hi, "", [])); a.forEach(function (k) { if (!b.has(k)) faltas.push(p + k + " (hi não tem a chave)"); }); } } Object.keys(o).forEach(function (k) { if (k !== "hi") andar(o[k], p + "." + k, d + 1); }); } nomes.forEach(function (n) { let v; try { v = eval(n); } catch (e) { return; } andar(v, n, 0); }); return JSON.stringify({ nos: nos, faltas: faltas }); })(' + JSON.stringify(nomesConst) + ')'));
  ok(completo.nos >= 200, 'a verificação de textos em falta devia percorrer pelo menos 200 textos com fr (percorreu ' + completo.nos + ')');
  // Tudo o que tem fr tem hi (também a Enciclopédia e as rimas). As encomendas não correm no vm: confere-se à parte (já acima).
  ok(completo.faltas.length === 0, 'textos com fr e sem hi: ' + completo.faltas.slice(0, 8).join('; '));
  // E todos os objetos com pt e en (os textos que nem o fr tem) têm hi.
  const semHiPtEn = JSON.parse(ev('(function (nomes) { const f = [], v = new Set(); function andar(o, p, d) { if (!o || typeof o !== "object" || v.has(o) || d > 12) return; v.add(o); if (o.pt !== undefined && o.en !== undefined && o.hi === undefined) f.push(p); Object.keys(o).forEach(function (k) { andar(o[k], p + "." + k, d + 1); }); } nomes.forEach(function (n) { let x; try { x = eval(n); } catch (e) { return; } andar(x, n, 0); }); return JSON.stringify(f); })(' + JSON.stringify(nomesConst) + ')'));
  ok(semHiPtEn.length === 0, 'objetos com pt e en e sem hi: ' + semHiPtEn.slice(0, 8).join('; '));
  if (process.env.HI_COMPLETO_VERBOSO) {
    console.log('Textos com fr verificados: ' + completo.nos + '; chaves de i18n fr: ' + chavesFr.length + ', hi: ' + chavesHi.size + '; sem hi: ' + completo.faltas.length);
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

// ---------------------------------------------------------------- h) parte 3: dados/ (sem a Enciclopédia nem as rimas, que são a parte 4)
(function () {
  const TIPOS = ['visitas', 'niveis', 'historias', 'capitulos', 'objetivos', 'palavras', 'provas', 'enciclopedia']; // a Enciclopédia de dados/ é da parte 4
  const DADOS = {};
  TIPOS.forEach(function (tipo) {
    const lista = [];
    vm.runInNewContext(fs.readFileSync(path.join(DADOS_DIR, tipo + '.js'), 'utf8'), { dadosAcrescentar: function (t, e) { if (t === tipo) lista.push(e); } });
    DADOS[tipo] = lista;
  });
  ok(DADOS.niveis.length >= 13 && DADOS.capitulos.length >= 13 && DADOS.palavras.length >= 54 && DADOS.visitas.length >= 5 && DADOS.objetivos.length >= 2 && DADOS.historias.length >= 13 && DADOS.provas.length >= 24, 'os ficheiros de dados/ deviam estar lidos');
  ok(ev('DADOS_LINGUAS_OPCIONAIS.indexOf("hi") !== -1'), 'hi devia ser língua opcional dos dados (DADOS_LINGUAS_OPCIONAIS)');
  // O jogo aceita e guarda o hi; recusa-o vazio ou com < > &; o hi não substitui as 3 obrigatórias.
  const palavra = function (id, expl) { return 'dadosAcrescentar("palavras", ' + JSON.stringify({ id: id, palavra: id.replace(/_/g, ''), explicacao: expl }) + ')'; };
  ok(ev(palavra('teste_hi_a', { pt: 'a', en: 'b', es: 'c', hi: 'क' })) === true && ev('PALAVRAS_DA_QUINTA.filter(function (p) { return p.id === "teste_hi_a"; })[0].explicacao.hi') === 'क', 'uma palavra com hi devia entrar e guardar o hi');
  ok(ev(palavra('teste_hi_b', { pt: 'a', en: 'b', es: 'c', hi: '' })) === false, 'um hi vazio devia ser ignorado');
  ok(ev(palavra('teste_hi_c', { pt: 'a', en: 'b', es: 'c', hi: 'क<ख' })) === false && ev(palavra('teste_hi_d', { pt: 'a', en: 'b', es: 'c', hi: 'क&ख' })) === false && ev(palavra('teste_hi_e', { pt: 'a', en: 'b', es: 'c', hi: 'क>ख' })) === false, 'um hi com < > ou & devia ser ignorado');
  ok(ev(palavra('teste_hi_f', { pt: 'a', en: 'b', hi: 'क' })) === false, 'sem es continua a ser ignorada (hi não substitui as 3 obrigatórias)');
  ok(ev('OBJETIVOS_POOL_A.concat(OBJETIVOS_POOL_B).filter(function (o) { return o.dados; }).every(function (o) { return typeof o.texto.hi === "string"; })'), 'os objetivos de dados/ guardam o hi (js/objetivos.js)');
  ok(ev('PROVA_DESCRICOES.every(function (d) { return typeof d.texto.hi === "string"; }) && [1, 2, 3, 4].every(function (c) { return typeof PROVA_ENSINO[c].texto.hi === "string"; })'), 'as provas de dados/ guardam o hi (js/dados.js)');
  // Todos os textos { pt, … }: onde há fr há hi, logo a seguir ao ru, com a grafia, os números e os símbolos de pt.
  // As palavras portuguesas transcritas em Devanagari pela pronúncia de Portugal (glossário, secção «Dados»).
  const TRANSCR = { 'marnoto': 'मार्नोतु', 'redura': 'रेदुरा', 'desb[óo]ia': 'देज़बोया', 'entrecasco': 'एंत्रेकाश्कु', 'maquia': 'माकिया', 'alvará régio': 'आलवारा रेज़िउ', 'pousada': 'पोज़ादा', 'Assobiador': 'असुबियादोर', 'Águas de Moura': 'आगुआश दि मोरा', 'Bocage': 'बुकाज़', 'Favaios': 'फ़ावाइउश', 'Douro': 'दोरु', 'rabelo': 'राबेलु', 'Arrábida': 'अराबिदा', 'Sado': 'सादु', 'Setúbal': 'सेतुबाल', 'Azeitão': 'अज़ेइताउँ', 'Sesimbra': 'सेज़िंब्रा', 'Palmela': 'पालमेला', 'Comporta': 'कोंपोर्ता', 'Tróia': 'त्रोया', 'Moscatel Roxo': 'मुश्कातेल रोशु', 'Moscatel de Alexandria': 'मुश्कातेल दि अलेशांद्रिया', 'Moscatel Galego Branco': 'मुश्कातेल गालेगु ब्रांकु', 'Castelão': 'काश्तेलाउँ', 'São Martinho': 'साउँ मार्तिन्यु', 'Moscatel': 'मुश्कातेल', 'Hermenegildo Capelo': 'एरमेनेज़िल्दु कापेलु', 'Roberto Ivens': 'रोबर्तु ईवेंश', 'Manuel Maria Barbosa du Bocage': 'मानुएल मरीया बारबोज़ा दु बुकाज़' };
  const simbPt = function (x) { return simb(String(x).replace(/"([^"]*)"/g, '«$1»')); };
  const numeros = function (x) { return (String(x).match(/\d+/g) || []).sort().join(','); };
  // Uma palavra portuguesa inteira (não «usado» por «Sado»); com maiúscula é um nome e só conta com maiúscula («Comporta», não a comporta).
  const palavraPt = function (w) { return new RegExp('(?<![A-Za-zÀ-ÿ])(?:' + w + ')(?![A-Za-zÀ-ÿ])', /^[A-ZÁÉ]/.test(w) ? '' : 'i'); };
  const semAcento = function (x) { return String(x).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  const textos = [];
  const andar = function (rotulo, no) {
    if (no === null || typeof no !== 'object') return;
    if (typeof no.pt === 'string') { textos.push([rotulo, no]); return; }
    Object.keys(no).forEach(function (k) { andar(rotulo + '.' + k, no[k]); });
  };
  TIPOS.forEach(function (t) { DADOS[t].forEach(function (e) { andar(t + ' ' + e.id, e); }); });
  let nFr = 0, nHi = 0;
  textos.forEach(function (x) {
    const r = x[0], o = x[1];
    if (o.fr !== undefined) { nFr++; ok(typeof o.hi === 'string', r + ' devia ter hi (tem fr)'); }
    if (typeof o.hi !== 'string') return;
    nHi++;
    const ks = Object.keys(o);
    ok(ks.indexOf('hi') === ks.indexOf('ru') + 1, r + ': o hi vem logo a seguir ao ru');
    grafia(r, o.hi);
    ok(new RegExp('[' + DEV + ']').test(o.hi), r + ' em hi devia estar em hindi: ' + o.hi);
    ok(numeros(o.hi) === numeros(o.pt), r + ' em hi: os números têm de ser os de pt (' + numeros(o.hi) + ' ≠ ' + numeros(o.pt) + ')');
    ok(simb(o.hi) === simbPt(o.pt), r + ' em hi devia ter os mesmos símbolos que pt (— … « » % e emojis só onde pt os tem): ' + o.hi);
    if (/[^.]\.$/.test(o.pt.trim())) ok(/।$/.test(o.hi), r + ' em hi devia acabar com o danda «।» (pt acaba em ponto final): ' + o.hi);
    if (/\?$/.test(o.pt.trim())) ok(/\?$/.test(o.hi), r + ' em hi devia acabar com «?», como pt: ' + o.hi);
    Object.keys(TRANSCR).forEach(function (w) { if (palavraPt(w).test(o.pt)) ok(o.hi.indexOf(TRANSCR[w]) !== -1, r + ' em hi: «' + w + '» transcreve-se «' + TRANSCR[w] + '»: ' + o.hi); });
    // Em latim só os nomes (YoshiCat, Fygmo, Chizo), a sigla DOP e os séculos em numeração romana, como em pt («XII सदी»).
    (o.hi.match(/[A-Za-zÀ-ÿ]+/g) || []).forEach(function (w) {
      ok(['YoshiCat', 'Fygmo', 'Chizo', 'DOP', 'DOC'].indexOf(w) !== -1 && o.pt.indexOf(w) !== -1 || (/^[IVXLC]+$/.test(w) && o.pt.indexOf(w) !== -1), r + ' em hi: «' + w + '» em latim (só YoshiCat, Fygmo, Chizo, DOP/DOC e os números romanos de pt): ' + o.hi);
    });
    (o.pt.match(/s[ée]culos? (X[XVI]*)/g) || []).forEach(function (m) { const n = m.split(' ')[1]; ok(o.hi.indexOf(n + ' ') !== -1 && /सदी/.test(o.hi), r + ' em hi devia dizer «' + n + ' सदी»: ' + o.hi); });
    ['YoshiCat', 'Fygmo II', 'Chizo', 'DOP', 'DOC'].forEach(function (w) { if (o.pt.indexOf(w) !== -1) ok(o.hi.indexOf(w) !== -1, r + ' em hi devia dizer «' + w + '» (em latim, como pt)'); });
    // Termos ambíguos (glossário): «रिज़र्व» é a Reserva da Cave, a reserva natural é «संरक्षित क्षेत्र»; «ऑर्डर» é a encomenda, a Ordem
    // de Santiago é «धर्मसंघ»; o miradouro é «व्यूपॉइंट» («दर्शन» é o olhar para o sagrado); o lagar de azeite é «तेल-घानी» («लागार» é o do vinho).
    if (/Reserva (?:Natural|da Biosfera)/.test(o.pt)) ok(/संरक्षित क्षेत्र/.test(o.hi) && !/रिज़र्व/.test(o.hi), r + ' em hi: a reserva natural é «संरक्षित क्षेत्र» (nunca «रिज़र्व», que é a Reserva da Cave): ' + o.hi);
    if (/Ordem de/.test(o.pt)) ok(/धर्मसंघ/.test(o.hi) && !/ऑर्डर/.test(o.hi), r + ' em hi: a Ordem de Santiago é «धर्मसंघ» (nunca «ऑर्डर», que é a encomenda): ' + o.hi);
    if (/miradouro/i.test(o.pt)) ok(/व्यूपॉइंट/.test(o.hi) && !/दर्शन/.test(o.hi), r + ' em hi: o miradouro é «व्यूपॉइंट»: ' + o.hi);
    if (/lagar/i.test(o.pt) && /azeit/i.test(o.pt + ' ' + r)) ok(/तेल-घानी|कोल्हू/.test(o.hi) && !/लागार/.test(o.hi), r + ' em hi: o lagar de azeite é «तेल-घानी» (o «लागार» é o do vinho): ' + o.hi);
  });
  ok(nFr >= 189 && nFr === nHi, 'dados/ devia ter hi em todos os textos que têm fr (' + nHi + ' de ' + nFr + ')');
  TIPOS.forEach(function (n) {
    const src = fs.readFileSync(path.join(DADOS_DIR, n + '.js'), 'utf8');
    const a = (src.match(/\bfr: /g) || []).length, b = (src.match(/\bhi: /g) || []).length;
    ok(a > 0 && a === b, 'dados/' + n + '.js devia ter hi onde tem fr (' + b + ' de ' + a + ')');
  });
  // Palavras da Quinta: a explicação não repete a palavra que o ecrã já mostra (nem em latim nem transcrita), salvo onde pt a repete.
  DADOS.palavras.forEach(function (p) {
    const x = p.explicacao.hi || '', w = semAcento(p.palavra);
    ok(semAcento(x).indexOf(w) === -1, 'palavra ' + p.id + ' em hi: a explicação não repete «' + p.palavra + '»');
    Object.keys(TRANSCR).forEach(function (k) {
      if (new RegExp('^' + k + '$', 'i').test(p.palavra) && !new RegExp(k, 'i').test(p.explicacao.pt)) ok(x.indexOf(TRANSCR[k]) === -1, 'palavra ' + p.id + ' em hi: a explicação não repete a palavra transcrita: ' + x);
    });
  });
  // Regras de cada tipo.
  ok(DADOS.niveis.every(function (n) { return new RegExp('^[' + DEV + '][' + DEV + ' ]* का (?:मुश्कातेल|वेर्देल्यु)$').test(n.nome.hi); }), 'os nomes dos níveis em hi são «X का मुश्कातेल» (ou «X का वेर्देल्यु», a casta do Pico) (अराबिदा का मुश्कातेल…): ' + DADOS.niveis.map(function (n) { return n.nome.hi; }).join(', '));
  ok(new Set(DADOS.niveis.map(function (n) { return n.nome.hi; })).size === DADOS.niveis.length, 'os nomes dos níveis em hi são todos diferentes');
  DADOS.objetivos.forEach(function (o) {
    const nums = (o.texto.hi || '').match(/\d+/g) || [];
    ok(nums.length === 1 && Number(nums[0]) === o.alvo, 'objetivo ' + o.id + ' em hi devia trazer só o número do alvo (' + o.alvo + ') em algarismos');
    ok(/(?:ि|इ)ए[:।]/.test(o.texto.hi || ''), 'objetivo ' + o.id + ' em hi: imperativo respeitoso «-इए» (खोजिए, बनाइए): ' + o.texto.hi);
  });
  DADOS.capitulos.forEach(function (c) { ok(new RegExp('^विश्वकोश में [' + DEV + ' ]+ की 3 कहानियाँ खोजिए।$').test(c.objetivo.hi), 'capítulo ' + c.id + ' em hi: o objetivo diz «विश्वकोश में X की 3 कहानियाँ खोजिए।»: ' + c.objetivo.hi); });
  DADOS.historias.forEach(function (h) {
    h.falas.forEach(function (f, i) { if (/^Abriu:/.test(f.texto.pt)) ok(/^खुल गईं: विश्वकोश में [ऀ-ॿ ]+ की नई कहानियाँ।$/.test(f.texto.hi), 'história ' + h.id + ' fala ' + i + ' em hi: «खुल गईं: विश्वकोश में X की नई कहानियाँ।»: ' + f.texto.hi); });
  });
  const tudo = JSON.stringify(textos.map(function (x) { return x[1].hi; }));
  ok(/तेल-घानी/.test(tudo), 'o lagar de azeite em hi é «तेल-घानी»');
  ok(/असुबियादोर/.test(tudo) && /पोज़ादा/.test(tudo) && /आलवारा रेज़िउ/.test(tudo) && /रेदुरा/.test(tudo) && /माकिया/.test(tudo), 'transcrições: असुबियादोर, पोज़ादा, आलवारा रेज़िउ, रेदुरा, माकिया');
  ok(/विश्वकोश/.test(tudo) && /फ़ार्म/.test(tudo) && /तहख़ान/.test(tudo) && /अंगूर-बाग़/.test(tudo) && /कॉर्क ओक/.test(tudo), 'termos do glossário nos dados: विश्वकोश, फ़ार्म, तहख़ाना, अंगूर-बाग़, कॉर्क ओक');
  ok(!palavraHi('चीज़').test(tudo.replace(/किस चीज़|चीज़ें/g, '')) && !/ग्रैपा|grappa/i.test(tudo), 'o queijo é «पनीर» (nunca «चीज़») e a aguardente «ब्रांडी»');
  // Provas às cegas, com as regras escritas aqui (independentes das do jogo).
  const PROIBIDO_HI = new RegExp('\\d|fygmo|' + palavraHi('दिन|दिनों|दिनभर|दिन-भर|दैनिक|रोज़ाना|रोजाना|घंटा|घंटे|घंटों|घण्टा|घण्टे|घण्टों|साल|सालों|सालाना|सालभर|साल-भर|वर्ष|वर्षों|वार्षिक|बरस|बरसों|महीना|महीने|महीनों|माह|मासिक|सप्ताह|सप्ताहों|साप्ताहिक|हफ़्ता|हफ़्ते|हफ़्तों|हफ्ता|हफ्ते|हफ्तों').source, 'i');
  const COR_HI = { 1: palavraHi('युवा'), 2: /सुनहर/, 3: /एंबर|एम्बर|अंबर|अम्बर/, 4: /ताँब|तांब|ताम्ब/ };
  const PRV = DADOS.provas, ensino = {};
  PRV.forEach(function (p) {
    const x = p.texto.hi;
    if (typeof x !== 'string') return;
    ok(x.trim().length >= 20, 'prova ' + p.id + ' em hi: texto curto de mais');
    ok(!PROIBIDO_HI.test(x), 'prova ' + p.id + ' em hi: tem números, palavras de tempo ou «Fygmo»: ' + x);
    const nomes = [1, 2, 3, 4].filter(function (c) { return COR_HI[c].test(x); });
    if (p.ensino === true) { ensino[p.cor] = x; ok(nomes.length === 1 && nomes[0] === p.cor && x.indexOf(['', 'युवा', 'सुनहरा', 'एंबर', 'ताँबई'][p.cor] + ':') === 0, 'prova ' + p.id + ' em hi: a linha que ensina começa pelo nome da sua cor («युवा:», «सुनहरा:», «एंबर:», «ताँबई:») e não diz outra: ' + x); }
    else ok(nomes.length === 0, 'prova ' + p.id + ' em hi: a descrição diz o nome de uma cor: ' + x);
  });
  ok(Object.keys(ensino).length === 4, 'em hi há uma linha que ensina por cor');
  ok(new Set(PRV.map(function (p) { return p.texto.hi; })).size === PRV.length, 'as provas em hi são todas diferentes');
  [[3, /चाशनी वाले संतरे|चाशनी वाला संतरा/], [4, /अंजीर/], [4, /अखरोट/], [3, /सूखे मेव/]].forEach(function (c) {
    const fora = PRV.filter(function (p) { return p.cor !== c[0] && c[1].test(p.texto.hi); }).map(function (p) { return p.id; });
    ok(fora.length === 0, 'em hi ' + c[1] + ' só na cor ' + c[0] + ' (está em ' + fora.join(', ') + ')');
    ok(PRV.some(function (p) { return p.cor === c[0] && c[1].test(p.texto.hi); }), 'em hi ' + c[1] + ' aparece na cor ' + c[0]);
  });
  // O validador do jogo (js/dados.js) recusa o mesmo em hi, e só em hi.
  let nTeste = 0;
  const provaTeste = function (cor, x, l) { const t = { pt: 'Nariz fresco.', en: 'Fresh nose.', es: 'Nariz fresca.' }; t[l || 'hi'] = x; return ev('dadosAcrescentar("provas", ' + JSON.stringify({ id: 'teste_hi_p' + (nTeste++), cor: cor, texto: t }) + ')'); };
  ok(provaTeste(2, 'वसंत के फूलों और शहद की ख़ुशबू।') === true, 'uma descrição da prova em hi sem cor nem tempo devia entrar');
  ok(provaTeste(2, 'वर्षा के बाद की ख़ुशबू, शाम और सुबह, मसाला, थोड़ा समय, देर तक।') === true, 'em hi «वर्षा» (chuva), «शाम», «सुबह», «मसाला», «समय» e «देर» não são palavras de tempo proibidas');
  ok(provaTeste(2, 'सोने जैसी चमक और शहद।') === true, 'em hi «सोने जैसी» (como o ouro) não é o nome da cor «सुनहरा»');
  [['कुछ दिन तहख़ाने में।', 'दिन'], ['शहद, कई दिनों का आराम।', 'दिनों'], ['शहद, कुछ घंटे आराम।', 'घंटे'], ['शहद, एक घण्टा आराम।', 'घण्टा'], ['शहद, एक साल आराम।', 'साल'], ['शहद, सालों का धीरज।', 'सालों'], ['शहद, वर्षों का धीरज।', 'वर्षों'], ['शहद, बरसों का धीरज।', 'बरसों'], ['शहद, कुछ महीने आराम।', 'महीने'], ['शहद, एक माह आराम।', 'माह'], ['शहद, एक सप्ताह आराम।', 'सप्ताह'], ['शहद, कुछ हफ़्ते आराम।', 'हफ़्ते'], ['शहद, एक हफ्ता आराम।', 'हफ्ता'], ['शहद, रोज़ाना चखी जाती है।', 'रोज़ाना'], ['शहद, दैनिक स्वाद।', 'दैनिक'], ['Fygmo को शहद पसंद है।', 'Fygmo'], ['शहद और 2 संतरे।', 'números']].forEach(function (c) {
    ok(provaTeste(2, c[0]) === false, 'uma descrição da prova em hi com «' + c[1] + '» devia ser recusada');
  });
  ok(provaTeste(1, 'ताँबे जैसी झलक, अंजीर।') === false && provaTeste(1, 'एंबर जैसी चमक और शहद।') === false && provaTeste(3, 'युवा और ताज़ा वाइन।') === false && provaTeste(1, 'सुनहरी चमक और शहद।') === false && provaTeste(2, 'ताँबई चमक और शहद।') === false, 'uma descrição da prova em hi com o nome de uma cor (ताँबे, एंबर, युवा, सुनहरी, ताँबई) devia ser recusada');
  ok(provaTeste(2, 'Fresh honey, साल.', 'en') === true, 'as palavras de tempo hindis só se recusam em hi (o en não é afetado)');
})();

// ---------------------------------------------------------------- i) parte 4: Enciclopédia, rimas, provas no ecrã, livro e glossário
(function () {
  // (As 60 entradas de dados/enciclopedia.js já passaram em h), com as regras dos dados; aqui as 34 de js/explorar.js e o jogo.)
  const TRANSCR = { 'marnoto': 'मार्नोतु', 'maquia': 'माकिया', 'Sado': 'सादु', 'Setúbal': 'सेतुबाल', 'Azeitão': 'अज़ेइताउँ', 'Arrábida': 'अराबिदा', 'Palmela': 'पालमेला', 'Moscatel': 'मुश्कातेल', 'Castelão': 'काश्तेलाउँ', 'Douro': 'दोरु', 'Bocage': 'बुकाज़', 'São Martinho': 'साउँ मार्तिन्यु', 'Consoada': 'कोंसुआदा', 'Bolo-Rei': 'बोलु-रेइ', 'Jeropiga': 'ज़ेरुपिगा', 'Torna-Viagem': 'तोर्ना-वियाज़ाइँ', 'magusto': 'मागुश्तु', 'Entrudo': 'एंत्रुदु', 'caretos': 'कारेतुश', 'curtimenta': 'कुर्तिमेंता', 'eutipiose': 'यूटिपियोसिस', 'Trás-os-Montes': 'त्राज़-उश-मोंतिश' };
  const palavraPt = function (w) { return new RegExp('(?<![A-Za-zÀ-ÿ])(?:' + w + ')(?![A-Za-zÀ-ÿ])', /^[A-ZÁÉ]/.test(w) ? '' : 'i'); };
  const simbPt = function (x) { return simb(String(x).replace(/"([^"]*)"/g, '«$1»')); };
  const numeros = function (x) { return (String(x).match(/\d+/g) || []).sort().join(','); };
  const temDev = function (x) { return new RegExp('[' + DEV + ']').test(x); };
  // A Enciclopédia de js/explorar.js: ENCYCLOPEDIA_ENTRIES.hi com as 34 entradas de pt, pela mesma ordem e com os mesmos campos.
  const src = fs.readFileSync(path.join(JS_DIR, 'explorar.js'), 'utf8');
  const lista = function (l) { const m = new RegExp('\n  ' + l + ': \\[\n([\\s\\S]*?)\n  \\]').exec(src); return m ? vm.runInNewContext('[' + m[1] + ']') : null; };
  const encPt = lista('pt'), encHi = lista('hi');
  ok(Array.isArray(encHi) && encHi.length === 34 && encPt.length === 34, 'js/explorar.js devia ter ENCYCLOPEDIA_ENTRIES.hi com as 34 entradas de pt');
  ok(/\n  ru: \[[\s\S]*?\n  \],\n  hi: \[/.test(src), 'em js/explorar.js a lista hi vem logo a seguir à ru');
  ok(/lingua === 'hi'/.test((/function encyclopediaMostrar[\s\S]*?\n\}/.exec(src) || [''])[0]) || /lingua === 'hi'/.test(src), 'js/explorar.js devia juntar a lista hi com a reserva em pt, como as outras línguas opcionais');
  (encHi || []).forEach(function (e, i) {
    const p = encPt[i] || {};
    const campos = function (x) { const c = Object.assign({}, x); delete c.titulo; delete c.texto; return JSON.stringify(c); };
    ok(campos(e) === campos(p), 'Enciclopédia ' + e.id + ' em hi: id, imagem, meses, estacao e manual iguais a pt (e pela mesma ordem)');
    ['titulo', 'texto'].forEach(function (k) {
      const x = e[k], xpt = p[k], r = 'Enciclopédia ' + e.id + '.' + k;
      ok(typeof x === 'string' && x.trim() !== '' && x !== xpt && temDev(x), r + ' devia estar em hindi');
      if (typeof x !== 'string') return;
      grafia(r, x);
      ok(numeros(x) === numeros(xpt), r + ' em hi: os números têm de ser os de pt (' + numeros(x) + ' ≠ ' + numeros(xpt) + ')');
      ok(simb(x) === simbPt(xpt), r + ' em hi devia ter os mesmos símbolos que pt (— … « » % só onde pt os tem): ' + x);
      if (/[^.]\.$/.test(xpt.trim())) ok(/।$/.test(x), r + ' em hi devia acabar com o danda «।» (pt acaba em ponto final): ' + x);
      Object.keys(TRANSCR).forEach(function (w) { if (palavraPt(w).test(xpt)) ok(x.indexOf(TRANSCR[w]) !== -1, r + ' em hi: «' + w + '» diz-se «' + TRANSCR[w] + '»: ' + x); });
      (x.match(/[A-Za-zÀ-ÿ]+/g) || []).forEach(function (w) {
        ok(['YoshiCat', 'Fygmo', 'Chizo', 'DOP', 'DOC'].indexOf(w) !== -1 && xpt.indexOf(w) !== -1 || (/^[IVXLC]+$/.test(w) && xpt.indexOf(w) !== -1), r + ' em hi: «' + w + '» em latim (só YoshiCat, Fygmo, Chizo, DOP/DOC e os números romanos de pt): ' + x);
      });
      ['YoshiCat', 'Fygmo II', 'Chizo', 'DOP', 'DOC'].forEach(function (w) { if (xpt.indexOf(w) !== -1) ok(x.indexOf(w) !== -1, r + ' em hi devia dizer «' + w + '»'); });
      // Termos ambíguos (glossário): os mesmos dos dados.
      if (/Reserva (?:Natural|da Biosfera)/.test(xpt)) ok(/संरक्षित क्षेत्र/.test(x) && !/रिज़र्व/.test(x), r + ' em hi: a reserva natural é «संरक्षित क्षेत्र»: ' + x);
      if (/Ordem de/.test(xpt)) ok(/धर्मसंघ/.test(x) && !/ऑर्डर/.test(x), r + ' em hi: a Ordem é «धर्मसंघ»: ' + x);
      if (/lagar/i.test(xpt) && /azeit/i.test(xpt)) ok(/तेल-घानी/.test(x), r + ' em hi: o lagar de azeite é «तेल-घानी»: ' + x);
      if (/aguardente/i.test(xpt)) ok(/ब्रांडी/.test(x), r + ' em hi: a aguardente é «ब्रांडी»: ' + x);
    });
  });
  // No jogo: a Enciclopédia em hindi tem todas as entradas (as 94: as 34 do código e as 60 de dados/), sempre em hindi, com as imagens de pt.
  const jogoEnc = JSON.parse(ev('JSON.stringify({ pt: ENCYCLOPEDIA_ENTRIES.pt, hi: ENCYCLOPEDIA_ENTRIES.hi || [] })'));
  ok(jogoEnc.pt.length >= 94 && jogoEnc.hi.length === jogoEnc.pt.length && jogoEnc.hi.every(function (e, i) { return e.id === jogoEnc.pt[i].id && e.imagem === jogoEnc.pt[i].imagem && e.nivelMinimo === jogoEnc.pt[i].nivelMinimo; }), 'no jogo, ENCYCLOPEDIA_ENTRIES.hi devia ter as ' + jogoEnc.pt.length + ' entradas de pt, pela mesma ordem, com as mesmas imagens e níveis (tem ' + jogoEnc.hi.length + ')');
  const emPt = jogoEnc.hi.filter(function (e) { return !temDev(e.titulo) || !temDev(e.texto); }).map(function (e) { return e.id; });
  ok(emPt.length === 0, 'entradas da Enciclopédia em hi sem texto hindi: ' + emPt.join(', '));
  ok(ev('encyclopediaEntriesDe("hi").length') === ev('encyclopediaEntriesDe("pt").length') && ev('encyclopediaEntriesDe("hi").every(function (e) { return /[\\u0900-\\u097F]/.test(e.texto); })'), 'encyclopediaEntriesDe("hi") devia dar as entradas de pt, em hindi');
  // Rimas: as 12 com hi escrito de raiz, na forma de pt; a certa rima com o fim da linha1 e as erradas não.
  const rimas = [];
  vm.runInNewContext(fs.readFileSync(path.join(DADOS_DIR, 'rimas.js'), 'utf8'), { dadosAcrescentar: function (t, e) { if (t === 'rimas') rimas.push(e); } });
  ok(rimas.length === 12 && rimas.every(function (r) { return r.hi && Object.keys(r).indexOf('hi') === Object.keys(r).indexOf('ru') + 1; }), 'as 12 rimas de dados/rimas.js devem ter hi, logo a seguir ao ru');
  // Rima (aproximada): sem nukta, «ँ» = «ं», as vogais iniciais = as matras («ओर» rima com «भोर»); os 2 últimos sinais iguais.
  const MATRA = { 'आ': 'ा', 'इ': 'ि', 'ई': 'ी', 'उ': 'ु', 'ऊ': 'ू', 'ए': 'े', 'ऐ': 'ै', 'ओ': 'ो', 'औ': 'ौ', 'ऑ': 'ॉ' };
  const som = function (w) { return String(w).replace(/[^\u0900-\u0963\u0966-\u097F]/g, '').replace(/\u093C/g, '').replace(/ँ/g, 'ं').replace(/[आइईउऊएऐओऔऑ]/g, function (c) { return MATRA[c]; }).replace(/^अ/, '').slice(-2); };
  const ultima = function (l) { const p = l.replace(new RegExp('[^' + DEV + ' ]', 'g'), ' ').trim().split(/\s+/); return p[p.length - 1]; };
  rimas.forEach(function (r) {
    const x = r.hi;
    if (!x) return;
    const rot = 'rima ' + r.id + ' em hi';
    ok(typeof x.linha1 === 'string' && typeof x.linha2 === 'string' && x.linha1.indexOf('___') === -1 && x.linha2.split('___').length === 2 && /___$/.test(x.linha2), rot + ': linha1 sem «___» e linha2 a acabar no único «___»');
    const pal = [x.certa].concat(x.erradas || []);
    ok(Array.isArray(x.erradas) && x.erradas.length === 2 && pal.every(function (w) { return typeof w === 'string' && new RegExp('^[' + DEV + ']+$').test(w); }) && new Set(pal).size === 3, rot + ': 3 palavras hindis diferentes, uma só palavra cada');
    grafia(rot + ' (linha1)', x.linha1);
    grafia(rot + ' (linha2)', x.linha2.replace('___', x.certa));
    pal.forEach(function (w) { grafia(rot + ' (palavra)', w); });
    ok(temDev(x.linha1) && temDev(x.linha2), rot + ': as linhas deviam estar em hindi');
    const fim = ultima(x.linha1);
    ok(som(x.certa) === som(fim), rot + ': «' + x.certa + '» devia rimar com «' + fim + '»');
    (x.erradas || []).forEach(function (w) { ok(som(w) !== som(fim), rot + ': a errada «' + w + '» não devia rimar com «' + fim + '»'); });
    ok(!r.ru || x.linha1 !== r.ru.linha1, rot + ': escrita de raiz');
    ['YoshiCat', 'Fygmo II', 'Chizo'].forEach(function (w) { if (r.pt.linha1.indexOf(w) !== -1 || r.pt.linha2.indexOf(w) !== -1) ok((x.linha1 + x.linha2).indexOf(w) !== -1, rot + ' devia dizer «' + w + '», como pt'); });
  });
  ok(ev('RIMAS.length === 12 && RIMAS.every(function (r) { return r.hi && r.hi.linha2.indexOf("___") !== -1; })'), 'no jogo, as 12 rimas (RIMAS) têm hi');
  // A Prova às cegas mostra-se em hindi: js/prova.js copia o hi das descrições e das linhas de ensino.
  ok(ev('provaTextoDaDescricao({ pt: "a", en: "b", es: "c", hi: "क" }).hi') === 'क', 'js/prova.js (provaTextoDaDescricao) devia copiar o hi');
  ok(ev('(function () { const r = provaRondasDoDia("2026-10-10"); return r.length === 3 && r.every(function (x) { return /[\\u0900-\\u097F]/.test(x.descricao.texto.hi); }); })()'), 'as rondas da Prova às cegas de um dia trazem o texto em hi');
  ok(ev('[1, 2, 3, 4].every(function (c) { return /^(युवा|सुनहरा|एंबर|ताँबई):/.test(PROVA_ENSINO[c].texto.hi); })'), 'as linhas que ensinam cada cor estão em hi no jogo («युवा:», «सुनहरा:», «एंबर:», «ताँबई:»)');
  // Livro do Mestre, LEIAME e glossário.
  const livro = fs.readFileSync(LIVRO, 'utf8');
  const sec = (/\n5\.8 HINDI \(hi\)\n([\s\S]*?)\n\n/.exec(livro) || [])[1] || '';
  ok(/já está ligado/.test(sec) && /O Mestre escreve `hi` em todas as entradas novas/.test(sec) && !/não escrevas `hi`/.test(sec) && /GLOSSARIO-HI\.md/.test(sec) && /«आप»/.test(sec) && /-इए/.test(sec) && /danda/.test(sec) && /nukta/.test(sec) && /ग्रैपा/.test(sec) && /Fygmo 2/.test(sec) && /बड़ा दिन/.test(sec) && /Rimas em hi/.test(sec) && /Provas às cegas em hi/.test(sec), 'mestre/LIVRO.md devia ter a secção 5.8 HINDI (hi): ligado, o Mestre escreve hi, glossário, «आप» e «-इए», danda, nukta, nunca «ग्रैपा», «Fygmo 2» nem «बड़ा दिन», provas e rimas');
  const leiame = fs.readFileSync(path.join(DADOS_DIR, 'LEIAME.md'), 'utf8');
  ok(/\*\*hi \(hindi\) é opcional e está LIGADO\*\* \(`LINGUA_HI_ATIVA = true`/.test(leiame) && /\*\*12 rimas originais\*\* \(`rima_ronda_vinha`[^)]*`hi`\)/.test(leiame), 'dados/LEIAME.md devia dizer que o hi está LIGADO e que as 12 rimas têm hi');
  const glos = fs.readFileSync(GLOSSARIO, 'utf8');
  ok(/partes 1 a 4 de 4 \(língua LIGADA, `LINGUA_HI_ATIVA = true`/.test(glos), 'o glossário devia dizer que o hindi está nas partes 1 a 4 e LIGADO');
  ok(/## Enciclopédia \(parte 4\)/.test(glos) && /## Rimas em hindi/.test(glos) && /### Termos ambíguos da Enciclopédia/.test(glos), 'o glossário devia ter as secções «Enciclopédia (parte 4)», «Termos ambíguos da Enciclopédia» e «Rimas em hindi»');
  ['तोर्ना-वियाज़ाइँ', 'फ़ोर्टिफ़ाइड वाइन', 'अंगूरी ब्रांडी', 'त्राज़-उश-मोंतिश', 'कारेतुश', 'एंत्रुदु', 'मागुश्तु', 'कुर्तिमेंता', 'यूटिपियोसिस', 'तेर्रा फ़्रिया', 'लेंट', 'DOC'].forEach(function (w) { ok(glos.indexOf(w) !== -1, 'o glossário devia fixar o termo da parte 4 «' + w + '»'); });
  // Os termos do glossário usados na Enciclopédia (código e dados) e o que nunca se diz.
  const encDados = [];
  vm.runInNewContext(fs.readFileSync(path.join(DADOS_DIR, 'enciclopedia.js'), 'utf8'), { dadosAcrescentar: function (t, e) { if (t === 'enciclopedia') encDados.push(e); } });
  const tudo = JSON.stringify((encHi || []).concat(encDados.map(function (e) { return { titulo: e.titulo.hi, texto: e.texto.hi }; })));
  ok(/तोर्ना-वियाज़ाइँ/.test(tudo) && /फ़ोर्टिफ़ाइड वाइन/.test(tudo) && /अंगूरी ब्रांडी/.test(tudo) && /तेर्रा फ़्रिया/.test(tudo), 'na Enciclopédia em hi: तोर्ना-वियाज़ाइँ, फ़ोर्टिफ़ाइड वाइन, अंगूरी ब्रांडी, तेर्रा फ़्रिया');
  ok(!palavraHi('तेरा|उदार|मागी').test(tudo) && (tudo.match(/उपवास/g) || []).length === (tudo.match(/लेंट के उपवास/g) || []).length, 'na Enciclopédia em hi nunca «तेरा» (= teu), «उदार» nem «मागी», e «उपवास» só como «लेंट के उपवास» (glossário, termos ambíguos)');
})();

if (falhas > 0) { console.log('\n' + falhas + ' falha(s).'); process.exit(1); }
console.log('OK: o hindi (partes 1 a 4) está traduzido e ' + (ativa ? 'ligado' : 'escondido') + ' (LINGUA_HI_ATIVA = ' + ativa + ').');
