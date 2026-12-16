#!/usr/bin/env node
// O «Agente (propor nível)» escreve os níveis nas 11 línguas do jogo (como o Mestre desde a PR #366). Este teste fixa:
// a) mestre/linguas-nivel.js (o que o programa corre antes de abrir a PR da fase B): os níveis 11 a 25 reais passam; uma cópia do
//    nível 25 sem uma língua (no nome, numa fala, no capítulo, numa entrada), com «id» em vez de «ind», com um ptbr igual ao pt, sem
//    a história ou sem uma entrada falha, e diz onde;
// b) mestre/AGENTE-PROPOR.md: as 11 línguas na fase B (o ptbr só se mudar), a fase A só em português, a leitura do mestre/LIVRO.md
//    (secção 5 e seguintes) e dos 5 glossários, os 9 scripts/verificar-lingua-*.js na lista de testes (com a ordem de corrigir a
//    entrada antes do commit), o texto da PR com a revisão das traduções, o nível 25 como modelo; nada das «5 línguas»;
// c) mestre/agente-propor.mjs e .github/workflows/agente-propor.yml: o pedido da fase B com as línguas, o livro e os glossários, a
//    conferência das línguas antes da PR (processo à parte, sem segredos), o limite por defeito (300 cêntimos na fase A, 800 na B,
//    o mesmo no programa e no workflow) e o tempo da fase B dentro do tempo do job;
// d) os ficheiros nomeados existem (o livro, os 5 glossários e os 9 testes de línguas) e o mapa já não fala de 5 línguas;
// e) as duas regras (es «el YoshiCat»; nada de «Lagar» e «talha» fora do português, com hi e ind como únicas exceções do Lagar) estão no
//    AGENTE-PROPOR.md, valem também para o texto copiado nos verificar-nivel-N.js, e os 2 testes delas estão no passo de testar;
// f) as curiosidades do bot: o agente não mexe em bot/ nem corre o gerador; o programa gera bot/src/curiosidades.js no ramo
//    (mestre/curiosidades-ramo.js, num processo sem segredos) antes de abrir a PR, e o gerador dá o mesmo que o ficheiro do jogo.
//
// Uso: node scripts/verificar-agente-propor.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
'use strict';
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const ln = require(path.join(RAIZ, 'mestre', 'linguas-nivel.js'));
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }
const ler = function (f) { return fs.readFileSync(path.join(RAIZ, f), 'utf8'); };
const lerDados = function (f) { return ler(path.join('dados', f)); };

const LINGUAS = ['pt', 'en', 'es', 'fr', 'de', 'it', 'uk', 'ru', 'hi', 'ind', 'ar'];
const TESTES_LINGUAS = ['fr', 'ptbr', 'de', 'it', 'uk', 'ru', 'hi', 'id', 'ar'].map(function (l) { return 'verificar-lingua-' + l + '.js'; });
const GLOSSARIOS = ['UK', 'ID', 'AR', 'RU', 'HI'].map(function (g) { return 'GLOSSARIO-' + g + '.md'; });

// ---------- a) mestre/linguas-nivel.js ----------
ok(JSON.stringify(ln.LINGUAS) === JSON.stringify(LINGUAS) && JSON.stringify(ln.LINGUAS_OPCIONAIS) === JSON.stringify(['ptbr']), '(a) as línguas são as 11 do jogo, pela ordem dos ficheiros, e o ptbr é opcional');
const mestreJs = ler('mestre/mestre.js');
ok(/const LINGUAS = \['pt', 'en', 'es', 'fr', 'de', 'it', 'uk', 'ru', 'hi', 'ind', 'ar'\];/.test(mestreJs), '(a) as línguas são as mesmas do Mestre (mestre/mestre.js)');

const vm = require('vm');
const caps = [];
vm.runInNewContext(lerDados('capitulos.js'), { dadosAcrescentar: function (t, e) { if (t === 'capitulos') caps.push(e); } });
for (let n = 11; n <= 25; n++) {
  const cap = caps.filter(function (c) { return c.id === 'cap' + n; })[0];
  const ids = cap && cap.criterio && cap.criterio[0] && cap.criterio[0].ids;
  const p = ids ? ln.problemasDoNivel(n, ids, lerDados) : ['sem cap' + n];
  ok(p.length === 0, '(a) o nível ' + n + ' real tem as 11 línguas em tudo: ' + p.slice(0, 3).join('; '));
}

const IDS25 = ['verde_1908', 'verde_ramada', 'verde_alvarinho'];
// Uma cópia dos dados com uma mudança num ficheiro.
function comMudanca(ficheiro, de, para) {
  return function (f) {
    const t = lerDados(f);
    if (f !== ficheiro) return t;
    if (t.indexOf(de) === -1) throw new Error('não achei o texto a mudar em ' + f);
    return t.replace(de, para);
  };
}
function falhaCom(rotulo, leitor, ids, esperado) {
  let p;
  try { p = ln.problemasDoNivel(25, ids || IDS25, leitor); } catch (e) { p = null; ok(false, '(a) ' + rotulo + ': a mutação não se aplicou (' + e.message + ')'); return; }
  ok(p.length > 0 && p.some(function (x) { return x.indexOf(esperado) !== -1; }), '(a) ' + rotulo + ' devia falhar com «' + esperado + '» (deu: ' + p.join('; ') + ')');
}
falhaCom('o nome do nível 25 sem hi', comMudanca('niveis.js', "hi: 'मिन्यु का मुश्कातेल', ", ''), null, 'nivel_25.nome: faltam hi');
falhaCom('o nome do nível 25 com «id» em vez de «ind»', comMudanca('niveis.js', "ind: 'Moscatel dari Minho'", "id: 'Moscatel dari Minho'"), null, 'nunca «id»');
falhaCom('a fala 1 do nível 25 sem ar', comMudanca('historias.js', "ar: 'تركنا بورتو", "xx: 'تركنا بورتو"), null, 'historia_25 fala 1: faltam ar');
falhaCom('o objetivo do capítulo 25 sem uk', comMudanca('capitulos.js', "uk: 'Відкрий 3 історії про Vinho Verde в Енциклопедії.',", ''), null, 'cap25.objetivo: faltam uk');
falhaCom('o capítulo 25 com um ptbr igual ao pt', comMudanca('capitulos.js', "pt: 'O Minho Verde',", "pt: 'O Minho Verde', ptbr: 'O Minho Verde',"), null, 'cap25.titulo: o ptbr só se escreve');
falhaCom('o capítulo 25 com uma língua vazia', comMudanca('capitulos.js', "ind: 'Temukan 3 kisah tentang Vinho Verde di Ensiklopedia.'", "ind: '  '"), null, 'cap25.objetivo: faltam ind');
falhaCom('o nível 25 sem a história', comMudanca('historias.js', "id: 'historia_25'", "id: 'historia_99'"), null, 'falta historia_25');
falhaCom('uma entrada que não existe', lerDados, ['verde_1908', 'verde_ramada', 'verde_nao_existe'], 'falta a entrada verde_nao_existe');
const encTxt = lerDados('enciclopedia.js');
const iRamada = encTxt.indexOf("id: 'verde_ramada'");
const iRu = encTxt.indexOf('ru:', encTxt.indexOf('texto:', iRamada));
falhaCom('o texto de verde_ramada sem ru', function (f) { return f === 'enciclopedia.js' ? encTxt.slice(0, iRu) + 'xr:' + encTxt.slice(iRu + 3) : lerDados(f); }, null, 'verde_ramada.texto: faltam ru');
ok(ln.problemasDoTexto({ pt: 'a', en: 'b', es: 'c', fr: 'd', ptbr: 'e', de: 'f', it: 'g', uk: 'h', ru: 'i', hi: 'j', ind: 'k', ar: 'l' }, 't').length === 0, '(a) um ptbr diferente do pt é aceite');
ok(ln.problemasDoTexto(null, 't').length === 1, '(a) um texto em falta é um problema');

// ---------- b) mestre/AGENTE-PROPOR.md ----------
const md = ler('mestre/AGENTE-PROPOR.md');
const faseA = md.slice(md.indexOf('## FASE A'), md.indexOf('## FASE B'));
const faseB = md.slice(md.indexOf('## FASE B'), md.indexOf('## Termos fixos'));
ok(md.indexOf('## FASE A') !== -1 && md.indexOf('## FASE B') > md.indexOf('## FASE A') && md.indexOf('## Termos fixos') > md.indexOf('## FASE B'), '(b) o AGENTE-PROPOR.md tem as secções FASE A, FASE B e Termos fixos, por esta ordem');
ok(!/5 línguas|\*\*pt, en, es, fr, de\*\*|línguas: pt, en, es, fr, de[.;)]/i.test(md), '(b) o AGENTE-PROPOR.md já não fala das 5 línguas');
ok(/11 línguas do jogo: pt, en, es, fr, de, it, uk, ru, hi, ind e ar/.test(faseB), '(b) a fase B escreve as 11 línguas: pt, en, es, fr, de, it, uk, ru, hi, ind e ar');
ok(/`ind`, nunca `id`/.test(faseB), '(b) a fase B diz que o indonésio é «ind», nunca «id»');
ok(/`ptbr`[^.]*só se escreve se mudar/.test(faseB), '(b) a fase B só escreve o ptbr se mudar');
ok(/os dados, a história, o capítulo e as 3 entradas da Enciclopédia/.test(faseB) && /prova/.test(faseB), '(b) as línguas valem para os dados, a história, o capítulo, as 3 entradas e as provas');
ok(/\*\*lê\*\* `mestre\/LIVRO\.md`, secção 5/.test(faseB) && /5\.8 hi/.test(faseB), '(b) a fase B manda ler o mestre/LIVRO.md, secção 5 e seguintes (até à 5.8)');
GLOSSARIOS.forEach(function (g) { ok(faseB.indexOf(g === 'GLOSSARIO-UK.md' ? 'mestre/GLOSSARIO-UK.md' : g) !== -1, '(b) a fase B manda ler ' + g); });
TESTES_LINGUAS.forEach(function (t) { ok(faseB.indexOf(t) !== -1, '(b) o passo de testar corre ' + t); });
ok(/\*\*9 testes de línguas\*\*/.test(faseB) && /Se um teste de línguas \(ou o `verificar-es-yoshicat\.js` ou o `verificar-palavras-portuguesas\.js`\) falhar, corrige a entrada[^*]*antes do commit\*\*, e a cópia dela no `verificar-nivel-N\.js`/.test(faseB), '(b) se um teste de línguas falhar, o agente corrige a entrada antes do commit');
ok(/O que o Yoshi_Cat tem de fazer\*\* \(rever as traduções em en, es, fr, de, it, uk, ru, hi, ind e ar/.test(faseB), '(b) o texto da PR («O que o Yoshi_Cat tem de fazer») manda rever as traduções nas 10 línguas');
ok(!/rever as traduções em fr e de/.test(md), '(b) a PR já não fala só de fr e de');
ok(/nível 25, já com as 11 línguas/.test(md) && /cópia do 25/.test(faseB), '(b) o modelo é o nível 25 (já com as 11 línguas)');
ok(/não escrevas\*\* as versões noutras línguas/.test(faseA) && !/it, uk, ru, hi, ind e ar\)/.test(faseA.replace(/nem en, es, fr, de, it, uk, ru, hi, ind, ar ou ptbr/, '')), '(b) a fase A fica só em português');
ok(/em `mestre\/` \(menos `mestre\/mapa-jogo\.md` na fase B; o `mestre\/LIVRO\.md` e os `mestre\/GLOSSARIO-\*\.md` só os lês\)/.test(md), '(b) o agente lê o livro e os glossários mas não os muda');

// ---------- c) o programa e o workflow ----------
const mjs = ler('mestre/agente-propor.mjs');
const yml = ler('.github/workflows/agente-propor.yml');
ok(/import linguasNivel from '\.\/linguas-nivel\.js';/.test(mjs), '(c) o programa usa mestre/linguas-nivel.js');
ok(/const LIMITE_POR_DEFEITO = \{ A: '300', B: '800' \};/.test(mjs) && /process\.env\.LIMITE_CENTIMOS \|\| ''\)\.trim\(\) \|\| LIMITE_POR_DEFEITO\[FASE\]/.test(mjs), '(c) o limite por defeito é 300 cêntimos na fase A e 800 na B, quando o input vem vazio');
ok(/limite_centimos:[\s\S]*?300 na fase A, 800 na fase B[\s\S]*?default: ''/.test(yml), '(c) o workflow diz o mesmo limite por defeito (vazio = 300 na A, 800 na B)');
const tempoB = Number((/TEMPO_MAX_MIN = \{ A: (\d+), B: (\d+) \}/.exec(mjs) || [])[2]);
const tempoJob = Number((/timeout-minutes: (\d+)/.exec(yml) || [])[1]);
ok(tempoB >= 60 && tempoJob >= tempoB + 15, '(c) a fase B tem tempo para as 11 línguas (' + tempoB + ' min) e o job tem folga (' + tempoJob + ' min)');
ok(/Os textos do jogo vão nas \$\{linguasNivel\.LINGUAS\.length\} línguas/.test(mjs) && /lê mestre\/LIVRO\.md \(secção 5/.test(mjs) && /GLOSSARIO-HI\.md/.test(mjs) && /9 scripts\/verificar-lingua-\*\.js/.test(mjs), '(c) o pedido da fase B leva as línguas, o livro, os glossários e os testes de línguas');
ok(/só em português/.test(mjs), '(c) o pedido da fase A diz que é só em português');
ok(/function linguasDoRamo\(ramo\)/.test(mjs) && /env: \{ PATH: process\.env\.PATH \|\| '' \}/.test(mjs) && /const faltasLinguas = linguasDoRamo\(ramo\);/.test(mjs), '(c) antes de abrir a PR o programa confere as línguas num processo à parte, sem segredos no ambiente');
ok(mjs.indexOf('linguasDoRamo(ramo)') < mjs.indexOf("`repos/${REPO}/pulls`"), '(c) a conferência das línguas vem antes de abrir a PR');
ok(/O_QUE_FAZER_PR =[\s\S]*?Rever as traduções: en, es, fr, de, it, uk, ru, hi, ind e ar/.test(mjs), '(c) se o agente não escrever «O que o Yoshi_Cat tem de fazer», o programa põe a revisão das traduções');
ok(/11 línguas do jogo/.test(yml) && /verificar-lingua-\*\.js/.test(yml), '(c) o cabeçalho do workflow fala das 11 línguas e dos testes de línguas');

// ---------- d) os ficheiros nomeados existem ----------
ok(fs.existsSync(path.join(RAIZ, 'mestre', 'LIVRO.md')), '(d) existe mestre/LIVRO.md');
GLOSSARIOS.forEach(function (g) { ok(fs.existsSync(path.join(RAIZ, 'mestre', g)), '(d) existe mestre/' + g); });
const testesNoDisco = fs.readdirSync(path.join(RAIZ, 'scripts')).filter(function (n) { return /^verificar-lingua-[a-z]+\.js$/.test(n); }).sort();
ok(JSON.stringify(testesNoDisco) === JSON.stringify(TESTES_LINGUAS.slice().sort()), '(d) os testes de línguas no disco são os 9 da lista: ' + testesNoDisco.join(', '));
const livro = ler('mestre/LIVRO.md');
['5.1b PORTUGUÊS DO BRASIL', '5.1 FRANCÊS', '5.2 ALEMÃO', '5.3 ITALIANO', '5.4 UCRANIANO', '5.5 INDONÉSIO', '5.6 ÁRABE', '5.7 RUSSO', '5.8 HINDI'].forEach(function (s) {
  ok(livro.indexOf(s) !== -1, '(d) o LIVRO.md tem a secção «' + s + '» que o agente manda ler');
});
const mapa = ler('mestre/mapa-jogo.md');
ok(!/\{ pt, en, es, fr, de \}|em 5 línguas|Línguas: pt, en, es, fr e de/.test(mapa) && /11 línguas/.test(mapa), '(d) o mestre/mapa-jogo.md fala das 11 línguas, não das 5');

// ---------- e) as duas regras ----------
const termos = md.slice(md.indexOf('## Termos fixos'));
ok(/\*\*«el YoshiCat» em espanhol\.\*\*/.test(termos) && /nunca «YoshiCat» sozinho/.test(termos) && /scripts\/verificar-es-yoshicat\.js/.test(termos), '(e) a regra «el YoshiCat» em es está nos Termos fixos, com o teste');
ok(/\*\*Nada de palavras portuguesas fora do português\*\*/.test(termos) && /Exceções, só estas: \*\*hi\*\* \(«लागार»\) e \*\*ind\*\* \(«Lagar»\)/.test(termos) && /«talha» só como nome do vinho/.test(termos) && /scripts\/verificar-palavras-portuguesas\.js/.test(termos), '(e) a regra das palavras portuguesas («Lagar», com hi e ind como exceções; «talha» só no nome do vinho) está nos Termos fixos, com o teste');
ok(/\*\*O texto copiado à letra no `scripts\/verificar-nivel-N\.js`\*\*[^\n]*também respeita estas duas regras/.test(termos), '(e) as duas regras valem também para o texto copiado nos verificar-nivel-N.js');
ok(/`node scripts\/verificar-es-yoshicat\.js`, `node scripts\/verificar-palavras-portuguesas\.js`/.test(faseB) && /duas regras de «Termos fixos e línguas»/.test(faseB), '(e) a fase B manda seguir as duas regras e corre os 2 testes delas');
['verificar-es-yoshicat.js', 'verificar-palavras-portuguesas.js'].forEach(function (t) { ok(fs.existsSync(path.join(RAIZ, 'scripts', t)), '(e) existe scripts/' + t); });
const VALORES_EXCECOES = /const EXCECOES_LAGAR = \['hi', 'ind'\];/.test(ler('scripts/verificar-palavras-portuguesas.js'));
ok(VALORES_EXCECOES, '(e) o teste das palavras portuguesas tem as mesmas exceções do Lagar (hi e ind)');

// ---------- f) as curiosidades do bot ----------
const cr = require(path.join(RAIZ, 'mestre', 'curiosidades-ramo.js'));
ok(/Não corras o `node scripts\/gerar-curiosidades\.js` nem mexas em `bot\/`/.test(faseB) && /o `bot\/src\/curiosidades\.js` gera-o o programa/.test(faseB), '(f) o agente não corre o gerador nem mexe em bot/: é o programa');
ok(!PERMITIDOS_TEM_BOT(mjs), '(f) o agente continua sem poder mexer em bot/ (PERMITIDOS sem bot/)');
ok(/import curiosidadesRamo from '\.\/curiosidades-ramo\.js';/.test(mjs) && /function curiosidadesNoRamo\(ramo\)/.test(mjs) && /const cur = curiosidadesNoRamo\(ramo\);/.test(mjs), '(f) o programa gera as curiosidades no ramo');
ok(mjs.indexOf('const fora = ') < mjs.indexOf('const cur = curiosidadesNoRamo(ramo);') && mjs.indexOf('const cur = curiosidadesNoRamo(ramo);') < mjs.indexOf("`repos/${REPO}/pulls`"), '(f) depois de conferir os ficheiros do agente e antes de abrir a PR');
ok(/'-X', 'PUT', `repos\/\$\{REPO\}\/contents\/\$\{caminho\}`/.test(mjs) && /branch: ramo/.test(mjs), '(f) o commit vai para o ramo do agente (API do GitHub), nunca para a master');
ok(/env: \{ PATH: process\.env\.PATH \|\| '' \}/.test(ler('mestre/curiosidades-ramo.js')), '(f) o gerador corre num processo sem segredos no ambiente');
let gerado = null;
try { gerado = cr.gerarCuriosidades(ler('dados/enciclopedia.js'), RAIZ); } catch (e) { ok(false, '(f) o gerador no ramo falhou: ' + e.message); }
ok(gerado !== null && gerado === ler('bot/src/curiosidades.js'), '(f) gerado a partir do dados/enciclopedia.js do jogo, dá o bot/src/curiosidades.js do jogo');
let falhou = false;
try { cr.gerarCuriosidades('isto não é javascript (', RAIZ); } catch (e) { falhou = true; }
ok(falhou, '(f) se o dados/enciclopedia.js do ramo não correr, o gerador dá erro (o programa põe o aviso na PR)');
ok(/gera\s*#?\s*bot\/src\/curiosidades\.js no ramo/.test(yml.replace(/\n#\s*/g, ' ')), '(f) o cabeçalho do workflow diz que o programa gera bot/src/curiosidades.js no ramo');

function PERMITIDOS_TEM_BOT(fonte) {
  const bloco = (/const PERMITIDOS = \[([\s\S]*?)\];/.exec(fonte) || [])[1] || '';
  return /bot/.test(bloco) || !bloco;
}

if (falhas) { console.log('\n' + falhas + ' verificação(ões) falharam.'); process.exit(1); }
console.log('OK: o Agente (propor nível) escreve e confere as 11 línguas; o livro, os glossários e os 9 testes de línguas estão ligados.');
