#!/usr/bin/env node
// O português do Brasil (ptbr) é uma língua OPCIONAL e está LIGADA (constante única LINGUA_PTBR_ATIVA = true, em js/i18n.js).
// Traz só o que muda em relação ao português de Portugal (pt): onde falte texto em ptbr usa-se pt, nunca o inglês.
// a) desligado (cópia dos js/ com a constante a false, para garantir que o interruptor ainda desliga tudo): o botão «Português (Brasil)» fica escondido, o jogo não aceita 'ptbr' (nem por setLanguage, nem por
//    selecionarLingua, nem por um save com 'ptbr', que também não é reposto) e o jogador não vê nada de novo;
// b) ligado (como está): escolher ptbr muda a língua e guarda-a, <html lang> passa a pt-BR, as datas a
//    pt-BR; uma chave de t() em falta cai para pt; uma que exista em ptbr é usada; textoNaLingua e os capítulos idem;
// c) juntarComReserva / juntarListaComReserva: juntam chave a chave (também dentro de objetos) sem alterar os originais e sem
//    mudar o que as outras línguas faziam;
// d) js/dados.js: ptbr é opcional (aceite se vier, nunca exigido; vazio, com < > & ou sem o resto da entrada é recusado);
// e) o botão do português de Portugal não mudou; o interruptor está a true; o botão «Português (Brasil)» aparece no jogo real;
// f) o vocabulário já escrito (TRANSLATIONS.ptbr) e as 6 entradas de dados/ com ptbr (só o que muda) aparecem em ptbr, o resto em pt.
// Só lê; corre o jogo real num ambiente simulado (módulo vm). Uso: node scripts/verificar-lingua-ptbr.js
// Depois de passar, aplica "mutações" (cópias estragadas dos js/) e confirma que o teste as apanha.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { abrirJogo } = require('./_jogo-vm');

const RAIZ = path.join(__dirname, '..');
const JS = path.join(RAIZ, 'js');
const HTML = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const TMPS = [];

// Copia js/ para uma pasta temporária (fora do projeto), aplicando as trocas { ficheiro: [[de, para], ...] }.
function copia(trocas) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ptbr-js-'));
  TMPS.push(dir);
  fs.readdirSync(JS).forEach(function (f) {
    if (!/\.js$/.test(f)) return;
    let s = fs.readFileSync(path.join(JS, f), 'utf8');
    (trocas && trocas[f] || []).forEach(function (p) {
      if (p[0] instanceof RegExp) { if (!p[0].test(s)) throw new Error('mutação impossível: ' + p[0] + ' não está em ' + f); s = s.replace(p[0], p[1]); return; }
      if (s.indexOf(p[0]) === -1) throw new Error('mutação impossível: «' + p[0].slice(0, 60) + '» não está em ' + f);
      s = s.split(p[0]).join(p[1]);
    });
    fs.writeFileSync(path.join(dir, f), s);
  });
  return dir;
}
const LIGAR = { 'i18n.js': [[/const LINGUA_PTBR_ATIVA = (false|true);/, 'const LINGUA_PTBR_ATIVA = true;']] };
const DESLIGAR = { 'i18n.js': [[/const LINGUA_PTBR_ATIVA = (false|true);/, 'const LINGUA_PTBR_ATIVA = false;']] };
function juntar(a, b) {
  const r = {};
  [a, b].forEach(function (o) { Object.keys(o || {}).forEach(function (k) { r[k] = (r[k] || []).concat(o[k]); }); });
  return r;
}

function suite(trocasMutacao) {
  const falhas = [];
  function ok(cond, msg) { if (!cond) falhas.push(msg); }
  const desligado = function (guardado) {
    return abrirJogo({ jsDir: copia(juntar(trocasMutacao, DESLIGAR)), explorar: true, estadoGuardado: guardado });
  };
  const ligado = function (guardado) {
    return abrirJogo({ jsDir: copia(trocasMutacao), explorar: true, estadoGuardado: guardado });
  };
  const fontes = copia(trocasMutacao);   // os js/ (com a mutação, se houver) para as verificações de texto
  const lerJs = function (f) { return fs.readFileSync(path.join(fontes, f), 'utf8'); };
  const botao = HTML.match(/<button[^>]*data-i18n="lingua\.ptbr"[^>]*>/);

  // ---------------------------------------------------------------- (a) desligado
  {
    ok(botao !== null && /id="btn-lingua-ptbr"/.test(botao[0]) && /\shidden[\s>=]/.test(botao[0]) && /selecionarLingua\('ptbr'\)/.test(botao[0]), '(a) o index.html devia ter o botão «Português (Brasil)» escondido (hidden), a chamar selecionarLingua(\'ptbr\')');
    const j = desligado(JSON.stringify({ lang: 'ptbr' }));
    const ev = j.ev;
    ok(ev('LINGUA_PTBR_ATIVA') === false, '(a) na cópia desligada LINGUA_PTBR_ATIVA devia estar a false');
    ev('document.documentElement = { lang: "" }');
    ev('document.getElementById("btn-lingua-ptbr").hidden = false');   // mesmo que alguém o mostrasse, o ecrã volta a escondê-lo
    ev('renderLinguaScreen()');
    ok(ev('document.getElementById("btn-lingua-ptbr").hidden') === true, '(a) com o interruptor a false o botão «Português (Brasil)» devia ficar escondido');
    ok(ev('linguaDisponivel("ptbr")') === false, '(a) o ptbr não devia estar disponível');
    ok(ev('currentLang') === 'pt', '(a) um save com lang "ptbr" devia ler-se como português enquanto o ptbr está desligado');
    ok(ev('state.lang') === 'ptbr', '(a) o save com "ptbr" não devia ser reposto (state.lang continua "ptbr")');
    ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');
    ev('setLanguage("ptbr")');
    ok(ev('currentLang') === 'pt' && ev('state.lang') === 'ptbr', '(a) setLanguage("ptbr") devia ser ignorado');
    ev('selecionarLingua("ptbr")');
    ok(ev('currentLang') === 'pt' && ev('__irPara') === null, '(a) selecionarLingua("ptbr") (também por parâmetro de endereço) devia ser ignorado');
    ev('setLanguage("en")');
    ok(ev('currentLang') === 'en' && ev('document.documentElement.lang') === 'en', '(a) as outras línguas continuam a escolher-se');
    ev('setLanguage("pt")');
    ok(ev('document.documentElement.lang') === 'pt' && ev('localeAtual()') === 'pt-PT', '(a) o português de Portugal continua com <html lang="pt"> e datas pt-PT');
    ev('setLanguage("fr")');
    ok(ev('document.documentElement.lang') === 'fr' && ev('localeAtual()') === 'fr-FR', '(a) o francês continua a bater certo (fr e fr-FR)');
    ok(ev('t("nav.voltar")') !== 'nav.voltar' && ev('t("lingua.ptbr")').indexOf('Português (Brasil)') !== -1, '(a) o botão tem o seu texto («Português (Brasil)») nas línguas');
  }

  // ---------------------------------------------------------------- (b) ligado
  {
    const j = ligado();
    const ev = j.ev;
    ev('document.documentElement = { lang: "" }');
    ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');
    ev('document.getElementById("btn-lingua-ptbr").hidden = true');
    ev('renderLinguaScreen()');
    ok(ev('document.getElementById("btn-lingua-ptbr").hidden') === false, '(b) ligado, o botão «Português (Brasil)» devia aparecer');
    ok(ev('linguaDisponivel("ptbr")') === true, '(b) ligado, o ptbr devia estar disponível');
    const voltarPt = ev('t("nav.voltar")');
    ev('selecionarLingua("ptbr")');
    ok(ev('currentLang') === 'ptbr' && ev('state.lang') === 'ptbr' && ev('__irPara') === 'home', '(b) escolher ptbr devia mudar a língua, guardá-la e voltar ao início');
    ok(JSON.parse(j.guardado['yoshicat_quinta_state_v2']).lang === 'ptbr', '(b) a escolha devia ficar guardada no save');
    ok(ev('document.documentElement.lang') === 'pt-BR', '(b) o <html lang> devia passar a pt-BR');
    ok(ev('localeAtual()') === 'pt-BR', '(b) as datas devia usar pt-BR');
    // chave em falta cai para pt (nunca para o inglês)
    ok(ev('t("nav.voltar")') === voltarPt && ev('t("nav.voltar")') !== ev('TRANSLATIONS.en["nav.voltar"]') && ev('"nav.voltar" in TRANSLATIONS.ptbr') === false, '(b) uma chave em falta em ptbr devia usar o pt (nunca o inglês)');
    // o vocabulário do Brasil já escrito (js/i18n.js, TRANSLATIONS.ptbr)
    ok(ev('t("perfil.apagarAviso")').indexOf('celular') !== -1 && ev('t("perfil.apagarAviso")').indexOf('telemóvel') === -1, '(b) com ptbr, t("perfil.apagarAviso") devia dizer «celular»');
    ok(ev('t("vigiar.aviso.mildio")').indexOf('umidade') !== -1 && ev('t("vigiar.aviso.mildio")').indexOf('humidade') === -1, '(b) com ptbr, t("vigiar.aviso.mildio") devia dizer «umidade»');
    ok(ev('t("quinta.sinal.aria")') === 'Pendente no cartão da Quinta: {lista}' && ev('t("estrada.moinhoEspera")').indexOf('sendo represada') !== -1, '(b) com ptbr, outras chaves do Brasil (quinta.sinal.aria, estrada.moinhoEspera) dão o texto ptbr');
    ok(ev('t("chave.que.nao.existe")') === 'chave.que.nao.existe', '(b) uma chave que não existe em lado nenhum devolve a própria chave');
    ev('TRANSLATIONS.ptbr["nav.voltar"] = "Voltar (BR)"');
    ok(ev('t("nav.voltar")') === 'Voltar (BR)', '(b) um texto ptbr devia ser usado quando existe');
    ok(ev('t("lingua.title")') === ev('TRANSLATIONS.pt["lingua.title"]'), '(b) as outras chaves continuam a vir de pt');
    // textos dos dados
    ok(ev('textoNaLingua({ pt: "a", en: "b", es: "c" })') === 'a', '(b) textoNaLingua sem ptbr devia dar o pt');
    ok(ev('textoNaLingua({ pt: "a", en: "b", ptbr: "d" })') === 'd', '(b) textoNaLingua com ptbr devia dar o ptbr');
    ok(ev('textoNaLingua({ pt: "a", en: "b", ptbr: "" })') === 'a', '(b) um ptbr vazio devia cair para o pt');
    // capítulos: junta chave a chave
    ev('CAPITULOS_STRINGS.ptbr = { cap1: { titulo: "Título BR" } }');
    ok(ev('cStr("cap1").titulo') === 'Título BR' && ev('cStr("cap1").objetivo') === ev('CAPITULOS_STRINGS.pt.cap1.objetivo'), '(b) um capítulo ptbr incompleto devia usar o pt só no que falta (cStr)');
    ok(ev('cStr("cap2").titulo') === ev('CAPITULOS_STRINGS.pt.cap2.titulo'), '(b) um capítulo sem ptbr devia usar o pt');
    // enciclopédia
    ok(ev('encyclopediaEntriesDe("ptbr").length') === ev('encyclopediaEntriesDe("pt").length') && ev('encyclopediaEntriesDe("ptbr").length') > 1 && ev('encyclopediaEntriesDe("ptbr")[0].titulo') === ev('encyclopediaEntriesDe("pt")[0].titulo'), '(b) sem lista ptbr a Enciclopédia devia ser a de pt');
    ev('var __idEnc = encyclopediaEntriesDe("pt")[0].id; ENCYCLOPEDIA_ENTRIES.ptbr = [{ id: __idEnc, titulo: "Título BR" }]');
    ok(ev('encyclopediaEntriesDe("ptbr")[0].titulo') === 'Título BR' && ev('encyclopediaEntriesDe("ptbr")[0].texto') === ev('encyclopediaEntriesDe("pt")[0].texto') && ev('encyclopediaEntriesDe("ptbr")[1].titulo') === ev('encyclopediaEntriesDe("pt")[1].titulo'), '(b) uma entrada ptbr devia trocar só os campos que traz; as outras ficam em pt');
    ok(ev('encyclopediaEntriesDe("pt")[0].titulo') !== 'Título BR', '(b) a lista pt não devia ser alterada');
    // um save com ptbr, aberto com o interruptor ligado, fica em ptbr
    const k = ligado(JSON.stringify({ lang: 'ptbr' }));
    ok(k.ev('currentLang') === 'ptbr', '(b) um save com ptbr, com o ptbr ligado, devia abrir em ptbr');
    // voltar atrás
    ev('selecionarLingua("pt")');
    ok(ev('currentLang') === 'pt' && ev('document.documentElement.lang') === 'pt', '(b) voltar ao português de Portugal devia voltar ao <html lang> pt');
  }

  // ---------------------------------------------------------------- (c) juntarComReserva
  {
    const j = desligado();
    const ev = j.ev;
    ev('var D = { pt: { a: "A", b: { x: "X", y: "Y" }, l: [1, 2] }, en: { a: "A-en" }, ptbr: { b: { y: "Y-br" }, l: [9], c: "C-br" } }; var copiaD = JSON.stringify(D);');
    ok(ev('JSON.stringify(juntarComReserva(D, "ptbr"))') === '{"a":"A","b":{"x":"X","y":"Y-br"},"l":[9],"c":"C-br"}', '(c) ptbr devia juntar com pt chave a chave, também dentro dos objetos (listas e textos de ptbr substituem)');
    ok(ev('JSON.stringify(D) === copiaD'), '(c) juntarComReserva não devia alterar os dicionários');
    ok(ev('juntarComReserva(D, "en") === D.en'), '(c) uma língua que não é ptbr devia dar o seu dicionário tal como está (sem juntar)');
    ok(ev('juntarComReserva(D, "es") === D.pt'), '(c) uma língua sem dicionário devia dar o de pt');
    ok(ev('juntarComReserva({ pt: D.pt }, "ptbr") === D.pt'), '(c) ptbr sem dicionário devia dar o de pt');
    ok(ev('JSON.stringify(juntarComReserva({}, "ptbr"))') === '{}' && ev('JSON.stringify(juntarComReserva(null, "pt"))') === '{}', '(c) sem dicionários devia dar {} (sem falhar)');
    ok(ev('JSON.stringify(juntarListaComReserva([{ id: "a", t: "X" }], [{ id: "a", t: "A", u: "U" }, { id: "b", t: "B" }]))') === '[{"id":"a","t":"X","u":"U"},{"id":"b","t":"B"}]', '(c) juntarListaComReserva devia trocar por id, campo a campo, e manter as outras');
    ok(ev('juntarListaComReserva(undefined, [1]).length') === 1, '(c) juntarListaComReserva sem lista ptbr devia dar a de pt');
    // as ligações
    ok(/juntarComReserva\(CAPITULOS_STRINGS, currentLang\)/.test(lerJs('capitulos.js')), '(c) js/capitulos.js devia usar juntarComReserva');
    ok(/juntarComReserva\(PROTEGER_STRINGS, currentLang\)/.test(lerJs('proteger.js')), '(c) js/proteger.js devia usar juntarComReserva');
    ok(/juntarListaComReserva\(ENCYCLOPEDIA_ENTRIES\[lingua\], ENCYCLOPEDIA_ENTRIES\.pt\)/.test(lerJs('explorar.js')), '(c) js/explorar.js devia usar juntarListaComReserva');
  }

  // ---------------------------------------------------------------- (d) dados: ptbr opcional
  {
    const j = desligado();
    const ev = j.ev;
    const aceita = function (tipo, e) { return ev('dadosAcrescentar(' + JSON.stringify(tipo) + ', ' + JSON.stringify(e) + ')'); };
    const pal = function (n, expl) { return { id: 'teste_br_' + n, palavra: 'Testebr' + n, explicacao: expl }; };
    ok(aceita('palavras', pal(1, { pt: 'a', en: 'b', es: 'c' })) === true, '(d) uma palavra só com pt, en e es devia entrar (ptbr não é exigido)');
    ok(aceita('palavras', pal(2, { pt: 'a', en: 'b', es: 'c', ptbr: 'd' })) === true && ev('PALAVRAS_DA_QUINTA.filter(function (p) { return p.id === "teste_br_2"; })[0].explicacao.ptbr') === 'd', '(d) uma palavra com ptbr devia entrar e guardar o ptbr');
    ok(aceita('palavras', pal(3, { pt: 'a', en: 'b', es: 'c', fr: 'e', ptbr: 'd' })) === true, '(d) fr e ptbr podem vir juntos');
    ok(aceita('palavras', pal(4, { pt: 'a', en: 'b', es: 'c', ptbr: '' })) === false, '(d) um ptbr vazio devia ser ignorado');
    ok(aceita('palavras', pal(5, { pt: 'a', en: 'b', es: 'c', ptbr: 'a<b' })) === false, '(d) um ptbr com < devia ser ignorado');
    ok(aceita('palavras', pal(6, { pt: 'a', en: 'b', es: 'c', ptbr: 'a&b' })) === false, '(d) um ptbr com & devia ser ignorado');
    ok(aceita('palavras', pal(7, { en: 'b', es: 'c', ptbr: 'd' })) === false, '(d) sem pt continua a ser ignorada (ptbr não substitui o pt)');
    ok(JSON.stringify(ev('DADOS_LINGUAS')) === '["pt","en","es"]' && ev('JSON.stringify(DADOS_LINGUAS_OPCIONAIS)') === '["fr","ptbr","de","it","uk","ind","ar","ru","hi"]', '(d) as obrigatórias continuam pt, en, es; as opcionais são fr, ptbr, de, it, uk e ind');
    // enciclopédia: título e texto vêm juntos
    const enc = function (n, tit, tex) { return { id: 'teste_br_enc' + n, nivelMinimo: 1, titulo: tit, texto: tex }; };
    const n0 = ev('Array.isArray(ENCYCLOPEDIA_ENTRIES.ptbr) ? ENCYCLOPEDIA_ENTRIES.ptbr.length : 0');
    ok(aceita('enciclopedia', enc(1, { pt: 'a', en: 'b', es: 'c', ptbr: 'd' }, { pt: 'a', en: 'b', es: 'c', ptbr: 'd' })) === true && ev('ENCYCLOPEDIA_ENTRIES.ptbr.length') === n0 + 1, '(d) uma entrada da Enciclopédia com ptbr (título e texto) devia entrar na lista ptbr');
    ok(aceita('enciclopedia', enc(2, { pt: 'a', en: 'b', es: 'c', ptbr: 'd' }, { pt: 'a', en: 'b', es: 'c' })) === false, '(d) ptbr só no título (sem texto) devia ser ignorado');
    ok(n0 >= 3, '(d) a lista ptbr da Enciclopédia devia ser criada pelos dados com ptbr (tem ' + n0 + ')');
    ok(aceita('enciclopedia', enc(3, { pt: 'a', en: 'b', es: 'c', ptbr: 'd' }, { pt: 'a', en: 'b', es: 'c', ptbr: 'e' })) === true && ev('ENCYCLOPEDIA_ENTRIES.ptbr.length') === n0 + 2 && ev('ENCYCLOPEDIA_ENTRIES.ptbr[' + (n0 + 1) + '].titulo') === 'd', '(d) com lista ptbr, a entrada com ptbr entra nessa lista');
    // objetivos, provas e rimas
    ok(aceita('objetivos', { id: 'teste_br_obj', evento: 'vinha_regar', alvo: 3, texto: { pt: 'Rega 3 vezes', en: 'Water 3 times', es: 'Riega 3 veces', ptbr: 'Regue 3 vezes' } }) === true && ev('OBJETIVOS_POOL_A.concat(OBJETIVOS_POOL_B).filter(function (o) { return o.id === "teste_br_obj"; })[0].texto.ptbr') === 'Regue 3 vezes', '(d) um objetivo com ptbr devia entrar e guardar o ptbr');
    ok(aceita('objetivos', { id: 'teste_br_obj2', evento: 'vinha_regar', alvo: 3, texto: { pt: 'Rega 3 vezes', en: 'Water 3 times', es: 'Riega 3 veces', ptbr: 'Regue duas vezes' } }) === false, '(d) o número do ptbr tem de bater com o alvo (como nas outras línguas)');
    const prova = { id: 'teste_br_prova', cor: 1, texto: { pt: 'Aroma de fruta fresca e pouco descanso.', en: 'Fresh fruit aroma and little rest.', es: 'Aroma a fruta fresca y poco reposo.', ptbr: 'Aroma de fruta fresca e pouco descanso.' } };
    ok(aceita('provas', prova) === true && ev('PROVA_DESCRICOES.filter(function (p) { return p.id === "teste_br_prova"; })[0].texto.ptbr') === 'Aroma de fruta fresca e pouco descanso.', '(d) uma prova com ptbr devia entrar e guardar o ptbr');
    ok(aceita('provas', { id: 'teste_br_prova2', cor: 1, texto: { pt: 'Aroma de fruta fresca e pouco descanso.', en: 'Fresh fruit aroma and little rest.', es: 'Aroma a fruta fresca y poco reposo.', ptbr: 'Um vinho dourado de 3 anos.' } }) === false, '(d) o ptbr da prova segue as mesmas regras (sem números nem nome de outra cor)');
    const R = function (p) { return { linha1: 'Um ' + p, linha2: 'Dois ___ fim', certa: 'certa' + p, erradas: ['fygmo' + p, 'normal' + p] }; };
    ok(aceita('rimas', { id: 'teste_br_rima', pt: R('p'), en: R('e'), es: R('s'), ptbr: R('b') }) === true && ev('RIMAS.filter(function (r) { return r.id === "teste_br_rima"; })[0].ptbr.certa') === 'certab', '(d) uma rima com ptbr devia entrar e guardar o ptbr');
    ok(aceita('rimas', { id: 'teste_br_rima2', pt: R('p'), en: R('e'), es: R('s'), ptbr: { linha1: 'x', linha2: 'sem lacuna', certa: 'a', erradas: ['b', 'c'] } }) === false, '(d) uma rima com ptbr sem ___ devia ser ignorada (as mesmas regras)');
    ok(ev('rimaTextoDaRima(RIMAS.filter(function (r) { return r.id === "teste_br_rima"; })[0], "ptbr").certa') === 'certab', '(d) rimaTextoDaRima devia dar o ptbr quando existe');
    ok(ev('rimaTextoDaRima(RIMAS.filter(function (r) { return r.id === "teste_br_rima"; })[0], "fr").certa') === 'certap', '(d) sem fr, rimaTextoDaRima devia dar o pt (nunca o inglês)');
    // visitas: o texto fica inteiro
    ok(aceita('visitas', { id: 'teste_br_visita', personagem: 'valentim', reputacao: 1, condicao: null, texto: { pt: 'Olá', en: 'Hello', es: 'Hola', ptbr: 'Oi' } }) === true && ev('VISITAS.filter(function (v) { return v.id === "teste_br_visita"; })[0].texto.ptbr') === 'Oi', '(d) uma visita com ptbr devia entrar e guardar o ptbr');
  }

  // ---------------------------------------------------------------- (e) ficheiros
  {
    const i18n = lerJs('i18n.js');
    ok(/const LINGUA_PTBR_ATIVA = true;/.test(i18n), '(e) o interruptor LINGUA_PTBR_ATIVA devia estar a true (o português do Brasil está ligado)');
    ok(/onclick="selecionarLingua\('pt'\)" data-i18n="lingua\.pt">🇵🇹 Português<\/button>/.test(HTML) && !/id="btn-lingua-pt"/.test(HTML), '(e) o botão do português de Portugal não devia mudar');
    ok(HTML.indexOf('btn-lingua-ptbr') > HTML.indexOf("selecionarLingua('pt')") && HTML.indexOf('btn-lingua-ptbr') < HTML.indexOf("selecionarLingua('en')"), '(e) o botão «Português (Brasil)» devia vir logo a seguir ao do português de Portugal');
    ok(/localeAtual|LOCALE_DO_IDIOMA = \{[^}]*ptbr: 'pt-BR'/.test(i18n), '(e) o LOCALE_DO_IDIOMA devia ter ptbr: pt-BR');
  }
  // ---------------------------------------------------------------- (f) as chaves de TRANSLATIONS.ptbr
  {
    const j = desligado();
    const ev = j.ev;
    const marcadores = function (t) { return (String(t).match(/\{[^}]+\}/g) || []).sort().join(','); };
    const chaves = JSON.parse(ev('JSON.stringify(Object.keys(TRANSLATIONS.ptbr))'));
    ok(chaves.length >= 9, '(f) TRANSLATIONS.ptbr devia ter o vocabulário já escrito (tem ' + chaves.length + ' chaves)');
    chaves.forEach(function (k) {
      const pt = ev('TRANSLATIONS.pt[' + JSON.stringify(k) + ']'), br = ev('TRANSLATIONS.ptbr[' + JSON.stringify(k) + ']');
      ok(typeof pt === 'string' && pt !== '', '(f) a chave «' + k + '» de ptbr devia existir em pt');
      ok(typeof br === 'string' && br.trim() !== '', '(f) a chave «' + k + '» de ptbr devia ter texto');
      if (typeof pt === 'string' && typeof br === 'string') ok(marcadores(pt) === marcadores(br), '(f) a chave «' + k + '» devia ter os mesmos {marcadores} em ptbr e em pt (pt: «' + marcadores(pt) + '», ptbr: «' + marcadores(br) + '»)');
      ok(!/[<>&]/.test(br) && !/\b(Mestre|bot|IA)\b/.test(br.replace('chat do bot', '').replace('avisos do bot', '')), '(f) a chave «' + k + '» de ptbr sem < > &, nem «Mestre» nem «IA»');
      ok(br !== pt, '(f) a chave «' + k + '» de ptbr devia diferir de pt (só se escreve o que muda)');
    });
  }
  // ---------------------------------------------------------------- (g) os textos de dados/ com ptbr (só o que muda)
  {
    const j = ligado();
    const ev = j.ev;
    ev('document.documentElement = { lang: "" }');
    ev('var __irPara = null; function showMessage() {} function goTo(s) { __irPara = s; }');
    ev('encyclopediaNivelDoJogador = function () { return 99; }');   // as 3 entradas são de nível 7 a 9
    ev('renderLinguaScreen()');
    ok(ev('document.getElementById("btn-lingua-ptbr").hidden') === false, '(g) no jogo real o botão «Português (Brasil)» devia aparecer');
    const enc = function (id) { return ev('(function () { var e = encyclopediaEntriesDe(currentLang).filter(function (x) { return x.id === ' + JSON.stringify(id) + '; })[0]; return e ? e.texto : ""; })()'); };
    const palavra = function (id) { return ev('textoNaLingua(PALAVRAS_DA_QUINTA.filter(function (x) { return x.id === ' + JSON.stringify(id) + '; })[0].explicacao)'); };
    const historia = function () { return ev('(function () { var r = ""; Object.keys(HISTORIA_NIVEIS).forEach(function (n) { HISTORIA_NIVEIS[n].forEach(function (f) { if (f.texto && f.texto.pt && f.texto.pt.indexOf("Arroz de marisco") === 0) r = textoNaLingua(f.texto); }); }); return r; })()'); };
    // em pt (Portugal): tudo como estava
    ok(enc('pesca_choco_sado').indexOf('apanha-se choco') !== -1 && enc('azeitao_coalho').indexOf('cresce sobretudo nas terras secas') !== -1 && enc('pinha_tres_anos').indexOf('e apanha-se no inverno') !== -1, '(g) em pt as 3 entradas da Enciclopédia ficam como estavam');
    ok(historia().indexOf('um bocadinho do Sado') !== -1 && palavra('curtimenta').indexOf('em contacto') !== -1 && palavra('mosto').indexOf('o sumo das uvas') !== -1, '(g) em pt a história e as palavras ficam como estavam');
    ev('selecionarLingua("ptbr")');
    const c = enc('pesca_choco_sado'), q = enc('azeitao_coalho'), pn = enc('pinha_tres_anos');
    ok(c.indexOf('pesca-se choco') !== -1 && c.indexOf('apanha-se') === -1, '(g) em ptbr: «pesca-se choco»');
    ok(q.indexOf('cresce sobretudo nas terras secas') !== -1 && q.indexOf('estão a aumentar') === -1, '(g) em ptbr: a frase do cardo da Serra da Estrela');
    ok(pn.indexOf('e se colhe no inverno') !== -1 && pn.indexOf('para ficar pronta') !== -1 && pn.indexOf('apanha-se') === -1 && pn.indexOf('anos a ficar pronta') === -1, '(g) em ptbr: «e se colhe no inverno» e «para ficar pronta»');
    ok(historia().indexOf('um pedacinho do Sado') !== -1, '(g) em ptbr: «um pedacinho do Sado»');
    ok(palavra('curtimenta').indexOf('em contato') !== -1 && palavra('curtimenta').indexOf('contacto') === -1, '(g) em ptbr: «em contato»');
    ok(palavra('mosto').indexOf('o suco das uvas') !== -1 && palavra('mosto').indexOf('sumo') === -1, '(g) em ptbr: «o suco das uvas»');
    // o resto (sem ptbr) aparece em pt, nunca em inglês nem em branco
    const outra = ev('(function () { var a = ENCYCLOPEDIA_ENTRIES.pt.filter(function (x) { return !ENCYCLOPEDIA_ENTRIES.ptbr.some(function (y) { return y.id === x.id; }); })[0]; return a.id; })()');
    ok(enc(outra) !== '' && enc(outra) === ev('ENCYCLOPEDIA_ENTRIES.pt.filter(function (x) { return x.id === ' + JSON.stringify(outra) + '; })[0].texto'), '(g) uma entrada sem ptbr devia aparecer em pt');
    // a lista ptbr só tem as 3 entradas escritas (não é uma cópia do pt)
    ok(ev('ENCYCLOPEDIA_ENTRIES.ptbr.length') === 3, '(g) a lista ptbr da Enciclopédia devia ter só as 3 entradas que mudam (tem ' + ev('ENCYCLOPEDIA_ENTRIES.ptbr.length') + ')');
  }
  return falhas;
}

const falhas = suite(null);
const MUTACOES = [
  ['o ptbr desliga-se sozinho', { 'i18n.js': [['const LINGUA_PTBR_ATIVA = true;', 'const LINGUA_PTBR_ATIVA = false;']] }],
  ['linguaDisponivel ignora o interruptor', { 'i18n.js': [["if (lang === 'ptbr') return LINGUA_PTBR_ATIVA === true;", "if (lang === 'ptbr') return true;"]] }],
  ['o ptbr não se conhece nunca', { 'i18n.js': [["if (lang === 'ptbr') return LINGUA_PTBR_ATIVA === true;", "if (lang === 'ptbr') return false;"]] }],
  ['o botão não se esconde', { 'i18n.js': [['if (botaoPtbr) botaoPtbr.hidden = !LINGUA_PTBR_ATIVA;', 'if (botaoPtbr) botaoPtbr.hidden = false;']] }],
  ['o html lang escreve ptbr', { 'i18n.js': [["ptbr: 'pt-BR', ind: 'id', ar: 'ar', ru: 'ru', hi: 'hi' };\n", "ptbr: 'ptbr', ind: 'id', ar: 'ar', ru: 'ru', hi: 'hi' };\n"]] }],
  ['o html lang não tem mapa', { 'i18n.js': [['HTML_LANG_DO_IDIOMA[currentLang] || currentLang', 'currentLang']] }],
  ['as datas em ptbr são pt-PT', { 'i18n.js': [["ptbr: 'pt-BR', en:", "ptbr: 'pt-PT', en:"]] }],
  ['a reserva do ptbr é o inglês', { 'i18n.js': [["if (!proprio || typeof proprio !== 'object') return base;", "if (!proprio || typeof proprio !== 'object') return dicionarios.en;"]] }],
  ['textoNaLingua cai para o inglês', { 'i18n.js': [["return textoParaMostrar(texto[currentLang] || texto.pt || '');", "return textoParaMostrar(texto[currentLang] || texto.en || '');"]] }],
  ['t() cai para o inglês', { 'i18n.js': [['(TRANSLATIONS.pt[key] !== undefined ? TRANSLATIONS.pt[key] : key)', '(TRANSLATIONS.en[key] !== undefined ? TRANSLATIONS.en[key] : key)']] }],
  ['juntarComReserva não junta dentro dos objetos', { 'i18n.js': [['r[k] = eObjeto(base[k]) && eObjeto(extra[k]) ? juntarObjetos(base[k], extra[k]) : extra[k];', 'r[k] = extra[k];']] }],
  ['juntarComReserva altera o pt', { 'i18n.js': [['  const r = {};\n  Object.keys(base).forEach(function (k) { r[k] = base[k]; });', '  const r = base;']] }],
  ['juntarComReserva junta também as outras línguas', { 'i18n.js': [["if (lingua !== 'ptbr') return proprio || base;", "if (false) return proprio || base;"]] }],
  ['juntarListaComReserva perde as entradas só de pt', { 'i18n.js': [['return p ? Object.assign({}, e, p) : e;', 'return p ? Object.assign({}, e, p) : null;']] }],
  ['os capítulos não juntam', { 'capitulos.js': [['juntarComReserva(CAPITULOS_STRINGS, currentLang)', '(CAPITULOS_STRINGS[currentLang] || CAPITULOS_STRINGS.pt)']] }],
  ['o Proteger não junta', { 'proteger.js': [['juntarComReserva(PROTEGER_STRINGS, currentLang)', '(PROTEGER_STRINGS[currentLang] || PROTEGER_STRINGS.pt)']] }],
  ['a Enciclopédia não junta', { 'explorar.js': [["(lingua === 'ptbr' || lingua === 'de' || lingua === 'it' || lingua === 'uk' || lingua === 'ind' || lingua === 'ar' || lingua === 'ru' || lingua === 'hi') ? juntarListaComReserva(ENCYCLOPEDIA_ENTRIES[lingua], ENCYCLOPEDIA_ENTRIES.pt) : ", '']] }],
  ['o ptbr não é opcional nos dados', { 'dados.js': [["const DADOS_LINGUAS_OPCIONAIS = ['fr', 'ptbr', 'de', 'it', 'uk', 'ind', 'ar', 'ru', 'hi'];", "const DADOS_LINGUAS_OPCIONAIS = ['fr', 'de', 'it', 'uk', 'ind', 'ar', 'ru', 'hi'];"]] }],
  ['um ptbr vazio passa', { 'dados.js': [["if (!dadosTemTexto(opc)) return rotulo", "if (false) return rotulo"]] }],
  ['um ptbr com < passa', { 'dados.js': [["if (/[<>&]/.test(opc)) return rotulo", "if (false) return rotulo"]] }],
  ['a palavra perde o ptbr', { 'dados.js': [["  if (e.explicacao.ptbr !== undefined) p.explicacao.ptbr = e.explicacao.ptbr;\n", '']] }],
  ['a prova perde o ptbr', { 'dados.js': [["  if (e.texto.ptbr !== undefined) texto.ptbr = e.texto.ptbr;\n", '']] }],
  ['o objetivo perde o ptbr', { 'objetivos.js': [["e.texto.ptbr !== undefined ? { ptbr: e.texto.ptbr } : {}", '{}']] }],
  ['a lista ptbr da Enciclopédia não se cria', { 'dados.js': [["    if (l === 'ptbr' && !Array.isArray(ENCYCLOPEDIA_ENTRIES.ptbr)", "    if (false && !Array.isArray(ENCYCLOPEDIA_ENTRIES.ptbr)"]] }],
  ['a Enciclopédia ignora o ptbr', { 'dados.js': [['DADOS_LINGUAS_OPCIONAIS.forEach(function (l) {\n    // O ptbr', "['fr'].forEach(function (l) {\n    // O ptbr"]] }],
  ['um marcador perdido em ptbr', { 'i18n.js': [["Tenta novamente daqui a {tempo}.',\n    'quinta.sinal.aria'", "Tenta novamente daqui a pouco.',\n    'quinta.sinal.aria'"]] }],
  ['«celular» volta a «telemóvel»', { 'i18n.js': [['neste celular e na tua conta', 'neste telemóvel e na tua conta']] }],
  ['«umidade» volta a «humidade»', { 'i18n.js': [['Há umidade no ar', 'Há humidade no ar']] }],
  ['uma chave de ptbr que não existe em pt', { 'i18n.js': [["    'prova.fala1': 'Nada mau. O nariz está aprendendo;", "    'prova.fala1x': 'Nada mau. O nariz está aprendendo;"]] }],
  ['a rima do ptbr não se valida', { 'dados.js': [['function dadosLinguasDe(obj) {\n  return DADOS_LINGUAS.concat(DADOS_LINGUAS_OPCIONAIS.filter(', 'function dadosLinguasDe(obj) {\n  return DADOS_LINGUAS.concat(["fr"].filter(']] }]
];
let impossiveis = 0;
if (!process.env.SO_SUITE) MUTACOES.forEach(function (m) {
  let apanhada;
  try { apanhada = suite(m[1]).length > 0; } catch (e) { apanhada = !/mutação impossível/.test(String(e && e.message)); if (!apanhada) { impossiveis++; console.log('FALHA: ' + e.message); } }
  if (!apanhada) falhas.push('MUTAÇÃO NÃO APANHADA: ' + m[0]);
});
TMPS.forEach(function (d) { try { fs.rmSync(d, { recursive: true, force: true }); } catch (e) { /* limpeza */ } });
if (falhas.length || impossiveis) {
  falhas.forEach(function (m) { console.log('FALHA: ' + m); });
  console.log((falhas.length + impossiveis) + ' falha(s)');
  process.exit(1);
}
console.log('OK: o português do Brasil é opcional e está ligado (LINGUA_PTBR_ATIVA = true); ' + MUTACOES.length + ' mutações apanhadas');
