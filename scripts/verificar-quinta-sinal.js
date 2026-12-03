#!/usr/bin/env node
// O SINAL no cartão da Quinta fechado (quintaPendentes() e atualizarSinalQuinta() em js/objetivos.js; a linha
// #quinta-sinal no index.html). Corre os ficheiros REAIS em vm (state, i18n, niveis, objetivos, visitas, alambique,
// festas, estrada-dados, despensa, estrada, encomendas) com um dia de Lisboa e um DOM falsos. Nada toca em browser.
//
// Prova:
//  (a) cada pendente aparece e desaparece no momento certo: 'visita' (visita de hoje por tocar; some ao tocar),
//      'encomenda' (pedido à espera; some ao aceitar ou com «Agora não»; volta se a encomenda em curso acabar hoje),
//      'oferta' (visita tocada e há copo de bagaceira com stock ou um bem da Estrada; some ao oferecer),
//      'festa' (festa aberta, aberta para este jogador, com tarefa por fazer; some com as tarefas feitas);
//  (b) a ordem de prioridade (visita, encomenda, oferta, festa) e sem repetições;
//  (c) vazio em modo de teste; nunca lança erro com um estado estranho; só lê (não grava nem muda o estado);
//  (d) a linha: «● Visita», «● Encomenda +1» (o 1.º e quantos mais), aria-label com a lista toda; sem pendentes não
//      existe (escondida e vazia); com o cartão aberto não aparece (CSS); o ponto pulsa só na 1.ª vez em cada dia
//      (e não com "reduzir movimento"); atualiza-se com o resumo (aceitar/recusar a encomenda, mudar de dia na Quinta);
//  (e) textos nas 3 línguas; a linha cabe no cartão fechado de 320 a 430 px (60% da largura) numa só linha pequena
//      (14 px + 2 px), sem cortar nem sair da caixa;
//  (f) a Prova às cegas (PR 3): 'prova' só quando provaPodeJogar() diz que sim (nível 6+, ainda não provou hoje),
//      nunca em modo de teste nem com uma prova a decorrer, sempre por último; começar e acabar a prova redesenham o
//      sinal, e o dia novo também (quintaSinalVerDia); «Prova às cegas» nas 3 línguas, numa linha;
//  (h) «Mesa para pôr» (quintaMesaPronta): um só sinal para as 7 mesas (vindima, Palmela, Azeitão, Sesimbra, Sado, Alcácer e
//      Montado), por último; acende com o nível, os 3 bens na Despensa e a mesa por pôr hoje; apaga ao pôr a mesa e volta no
//      dia seguinte; uma mesa que falha não esconde as outras; a da vindima só conta com o cartão do Lagar visível; receber
//      um bem (Trocar, na Estrada) redesenha o sinal; textos nas 3 línguas.
//
// Depois de passar, aplica "mutações" (estraga cada regra de propósito) e confirma que o teste as apanha.
// Uso: node scripts/verificar-quinta-sinal.js     Sai com 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const LER = function (f) { return fs.readFileSync(path.join(RAIZ, f), 'utf8'); };
const FICHEIROS = ['state.js', 'i18n.js', 'niveis.js', 'personagens.js', 'historia.js', 'capitulos.js', 'objetivos.js', 'visitas.js', 'alambique.js', 'festas.js', 'estrada-dados.js', 'despensa.js', 'estrada.js', 'encomendas.js', 'lagar.js'];
const FONTES = {};
FICHEIROS.forEach(function (f) { FONTES[f] = LER('js/' + f); });
FONTES['index.html'] = LER('index.html');
// A Prova às cegas (PR 3): só se carrega nos casos da secção (f), para os de antes ficarem como estavam.
['prova.js', 'dados.js', 'prova-jogo.js'].forEach(function (f) { FONTES[f] = LER('js/' + f); });
FONTES['provas.js'] = LER('dados/provas.js');
FONTES['dados-niveis.js'] = LER('dados/niveis.js');
const J = JSON.stringify;
const SEM_FESTA = '2026-07-15', SAO_MARTINHO = '2026-11-11';

function suite(fontes) {
  const falhas = [];
  function ok(cond, msg) { if (!cond) falhas.push(msg); }

  function abrir(o) {
    o = o || {};
    const relogio = { t: Date.parse((o.dia || SEM_FESTA) + 'T12:00:00Z') };
    const els = {};
    function el(id) {
      if (els[id]) return els[id];
      const classes = new Set(); const attrs = {};
      return (els[id] = { id: id, hidden: true, textContent: '', innerHTML: '', style: {},
        classList: { add: function (c) { classes.add(c); }, remove: function (c) { classes.delete(c); }, contains: function (c) { return classes.has(c); }, toggle: function (c, f) { if (f === undefined ? !classes.has(c) : f) classes.add(c); else classes.delete(c); } },
        setAttribute: function (k, v) { attrs[k] = String(v); }, removeAttribute: function (k) { delete attrs[k]; }, getAttribute: function (k) { return attrs[k] === undefined ? null : attrs[k]; } });
    }
    const ouvintes = {};
    const ativo = { id: o.ecra || 'screen-quinta' };
    const sb = {
      console: { log() {}, warn() {}, error() {} },
      localStorage: { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} },
      location: { search: o.search || '' }, URLSearchParams: URLSearchParams, Intl: Intl,
      document: { addEventListener: function (n, f) { (ouvintes[n] = ouvintes[n] || []).push(f); }, querySelectorAll: function () { return []; }, querySelector: function (s) { return s === '.screen.active' ? ativo : null; }, getElementById: el, visibilityState: 'visible' },
      setTimeout: function () {}, clearTimeout: function () {}, Image: function () {},
      Date: class extends Date { static now() { return relogio.t; } }
    };
    sb.window = sb; sb.window.addEventListener = function () {};
    sb.Telegram = { WebApp: {} };
    const cx = vm.createContext(sb);
    require('./_regras-tempo').injetarRegrasTempo(cx);
    const carregar = function (f) { vm.runInContext(fontes[f], cx, { filename: 'js/' + f }); };
    ['state.js', 'i18n.js', 'niveis.js', 'personagens.js'].forEach(carregar);
    vm.runInContext(`
      var __dia = ${J(o.dia || SEM_FESTA)}, SAVES = 0;
      function diaLisboaDeHoje() { return __dia; }
      function randInt(a, b) { return a; }
      function mostrarFalas() {} function reposicionarFlutuantes() {} function vibrar() {} function tocarSom() {} function updateStatsDisplays() {}
      function tempoAtual() { return { disponivel: false }; } function jaFezTarefaTempoHoje() { return true; }
      function vigiarSinalAgora() { return null; } function vigiarJaFezHoje() { return true; }
      function estacaoAtual() { return 'outono'; } function faseRealAtual() { return 'repouso'; }
      var VINHA_BONUS_ESTACAO = {}; var RESIDUOS_POR_COMPOSTAGEM = 99;
      function vitoriasProtegerComPremioRestantesHoje() { return 0; } function entradasBloqueadas() { return []; }
      function alambiquePodeDestilar() { return false; } function diasDescansadosNaCave() { return 0; }
      var ADEGA_CUSTO_UVAS_PRENSAR = 99, ADEGA_CUSTO_GOTAS_FORTIFICAR = 99, ADEGA_CUSTO_AGUARDENTE_FORTIFICAR = 99;
      var REGRAS_DESCANSO_CAVE = { diasMinimos: 99 };
      function garrafaPorDias(d) { return { nomeKey: 'adega.garrafaJovem', dias: d }; } function caveReservaAberta() { return true; } function garrafaQueMaisDescansou() { return null; }
      function cadernoEscapar(s) { return String(s); }
      function definirFundo() {} function atualizarDialogo() {} function applyTranslations() {}
      function festaAtual() { return null; } function festaTemTarefaPorFazerHoje() { return false; } // o js/festas.js real substitui-as
    `, cx);
    ['historia.js', 'capitulos.js', 'objetivos.js', 'visitas.js', 'alambique.js', 'festas.js', 'estrada-dados.js', 'despensa.js', 'estrada.js', 'encomendas.js', 'lagar.js', 'dados.js', 'dados-niveis.js'].forEach(carregar); // os níveis 11 a 20 vêm de dados/niveis.js (as mesas pedem os níveis 13 a 19)
    if (o.prova) ['prova.js', 'provas.js', 'prova-jogo.js'].forEach(carregar);
    vm.runInContext(`
      saveState = function () { SAVES++; };
      state = defaultState();
      state.reputacao = ${o.reputacao === undefined ? 1200 : o.reputacao}; state.acesso.jogadorAntigo = false; state.acesso.introMostrada = true;
      state.adega.bagaceira = ${o.bagaceira === undefined ? 0 : o.bagaceira};
      state.visitas = { feitas: {}, hoje: { dia: __dia, id: 'valentim_4', feita: ${o.tocada ? 'true' : 'false'} } };
    `, cx);
    const g = { cx: cx, els: els, relogio: relogio, ouvintes: ouvintes, ativo: ativo };
    g.ev = function (c) { return vm.runInContext(c, cx); };
    g.json = function (c) { return JSON.parse(vm.runInContext('JSON.stringify(' + c + ')', cx)); };
    g.p = function () { return g.json('quintaPendentes()'); };
    g.sinal = function () { g.ev('atualizarSinalQuinta()'); return el('quinta-sinal'); };
    g.dia = function (d) { g.ev('__dia = ' + J(d)); };
    return g;
  }

  // ---------------------------------------------------------------- (a) cada pendente
  {
    // visita: aparece por tocar, some ao tocar
    const g = abrir({ reputacao: 1200 }); // nível 7 (Estrada aberta), sem bagaceira nem bens, sem festa
    ok(J(g.p()) === J(['visita']), '(a) visita de hoje por tocar: ["visita"] (deu ' + J(g.p()) + ')');
    g.ev('visitaFazerHoje()');
    ok(g.p().indexOf('visita') === -1, '(a) depois de tocar, a visita sai');
    // encomenda: com a visita tocada (nível 5+) há pedido
    ok(g.p().indexOf('encomenda') !== -1, '(a) com a visita tocada, o pedido de encomenda aparece');
    g.ev('encomendaCriar(state, encomendaDiaDeHoje(), false)');
    ok(g.p().indexOf('encomenda') === -1, '(a) depois de aceitar (prazo daqui a 2 dias), a encomenda sai');
    g.ev("state.encomendas.atual.prazoDia = __dia;");
    ok(g.p().indexOf('encomenda') !== -1, '(a) a encomenda em curso que acaba hoje volta a contar');
    const r = abrir({ tocada: true });
    r.ev('encomendaRecusar(state, encomendaDiaDeHoje(), false)');
    ok(r.p().indexOf('encomenda') === -1, '(a) depois de «Agora não», a encomenda sai');
    ok(abrir({ reputacao: 120, tocada: true }).p().indexOf('encomenda') === -1, '(a) no nível 4 não há encomenda');
    // oferta: copo de bagaceira
    const c = abrir({ tocada: true, bagaceira: 2 });
    ok(c.p().indexOf('oferta') !== -1, '(a) visita tocada e bagaceira em stock: oferta');
    ok(abrir({ tocada: false, bagaceira: 2 }).p().indexOf('oferta') === -1, '(a) com a visita por tocar não há oferta (ainda)');
    ok(abrir({ tocada: true, bagaceira: 0 }).p().indexOf('oferta') === -1, '(a) sem bagaceira e sem bens: sem oferta');
    c.ev('visitaBagaceiraOferecer(state, visitaDiaEfetivo())');
    ok(c.p().indexOf('oferta') === -1, '(a) depois de oferecer o copo, a oferta sai');
    // oferta: bem da Estrada (nível 7)
    const e = abrir({ tocada: true, bagaceira: 0 });
    e.ev("state.despensa.recebidos = { queijo_azeitao: 2 }; state.despensa.entregues = {};");
    ok(e.p().indexOf('oferta') !== -1, '(a) um bem da Estrada para oferecer: oferta');
    e.ev("state.despensa.ofertaDia = __dia;");
    ok(e.p().indexOf('oferta') === -1, '(a) já ofereceu um bem hoje: sem oferta');
    const e6 = abrir({ tocada: true, bagaceira: 0, reputacao: 700 }); // nível 6: Estrada fechada
    e6.ev("state.despensa.recebidos = { queijo_azeitao: 2 };");
    ok(e6.p().indexOf('oferta') === -1, '(a) com a Estrada ainda fechada, o bem não conta');
    // festa
    const f = abrir({ dia: SAO_MARTINHO });
    ok(f.p().indexOf('festa') !== -1, '(a) São Martinho com tarefas por fazer: festa');
    f.ev("festaTarefas(festaAtual()).forEach(function (x) { festaRegistarTarefaHoje(festaAtual().id, x.id); });");
    ok(f.p().indexOf('festa') === -1, '(a) com as tarefas da festa feitas, a festa sai');
    ok(abrir({ dia: SEM_FESTA }).p().indexOf('festa') === -1, '(a) sem festa aberta, nada');
    ok(abrir({ dia: SAO_MARTINHO, reputacao: 50 }).p().indexOf('festa') === -1, '(a) a festa ainda fechada para o jogador (nível 3) não conta');
  }

  // ---------------------------------------------------------------- (b) ordem
  {
    const g = abrir({ dia: SAO_MARTINHO });
    g.ev("state.encomendas = { atual: { personagem: 'marisa', escalao: 1, aceiteDia: '2026-11-09', prazoDia: __dia, historicoInicio: 0 }, ultimoDia: '2026-11-09', cumpridas: 0 };");
    ok(J(g.p()) === J(['visita', 'encomenda', 'festa']), '(b) visita, encomenda (acaba hoje) e festa, por esta ordem: ' + J(g.p()));
    const h = abrir({ dia: SAO_MARTINHO, tocada: true, bagaceira: 1 });
    ok(J(h.p()) === J(['encomenda', 'oferta', 'festa']), '(b) pedido, oferta e festa, por esta ordem: ' + J(h.p()));
    const k = abrir({ tocada: true, bagaceira: 1 });
    k.ev("state.despensa.recebidos = { queijo_azeitao: 2 };");
    ok(J(k.p()) === J(['encomenda', 'oferta']), '(b) copo e bem ao mesmo tempo: uma só «oferta» (sem repetições)');
  }

  // ---------------------------------------------------------------- (c) modo de teste, estado estranho, só lê
  {
    ['?visita=valentim_4', '?dias=2', '?festa=saomartinho'].forEach(function (q) {
      ok(J(abrir({ search: q, dia: SAO_MARTINHO, tocada: true, bagaceira: 1 }).p()) === '[]', '(c) ' + q + ': vazio');
    });
    const g = abrir({ dia: SAO_MARTINHO });
    const estranhos = ["state.visitas = 'x'", 'state.visitas = { hoje: 3 }', 'state.encomendas = null', 'state.adega = null', 'state.despensa = 3', 'state.festas = "x"', 'state = {}'];
    estranhos.forEach(function (s) {
      const x = abrir({ dia: SAO_MARTINHO });
      x.ev(s);
      let rebentou = false, lista = null;
      try { lista = x.p(); x.sinal(); } catch (e) { rebentou = true; }
      ok(!rebentou && Array.isArray(lista), '(c) estado estranho (' + s + '): sem erro');
    });
    const antes = g.ev('JSON.stringify(state)');
    g.p(); g.p(); g.sinal();
    ok(g.ev('JSON.stringify(state)') === antes && g.ev('SAVES') === 0, '(c) quintaPendentes() e o sinal só leem: não mudam o estado nem gravam');
  }

  // ---------------------------------------------------------------- (d) a linha
  {
    const g = abrir({ dia: SAO_MARTINHO });
    let s = g.sinal();
    ok(s.hidden === false && /<span class="quinta-sinal-ponto" aria-hidden="true"><\/span><span class="quinta-sinal-texto" aria-hidden="true">Visita \+1<\/span>/.test(s.innerHTML), '(d) «● Visita +1» (visita e festa): ' + s.innerHTML);
    ok(s.getAttribute('aria-label') === 'Por tratar no cartão da Quinta: Visita, Festa', '(d) aria-label com a lista toda: ' + s.getAttribute('aria-label'));
    ok(s.classList.contains('pulsar'), '(d) a 1.ª vez no dia, o ponto pulsa');
    g.sinal();
    ok(g.els['quinta-sinal'].classList.contains('pulsar'), '(d) um desenho logo a seguir não corta a pulsação');
    g.relogio.t += 10000; g.sinal();
    ok(!g.els['quinta-sinal'].classList.contains('pulsar'), '(d) depois, no mesmo dia, não volta a pulsar');
    const so = abrir({ reputacao: 1200 });
    s = so.sinal();
    ok(/>Visita<\/span>$/.test(s.innerHTML) && s.innerHTML.indexOf('+') === -1, '(d) só uma pendente: «● Visita», sem «+»');
    so.ev('visitaFazerHoje(); encomendaRecusar(state, encomendaDiaDeHoje(), false);');
    s = so.sinal();
    ok(s.hidden === true && s.innerHTML === '' && s.getAttribute('aria-label') === null, '(d) sem pendentes, a linha não existe (escondida e vazia)');
    // atualiza-se com o resumo e com os cliques da encomenda
    const a = abrir({ tocada: true });
    a.ev('atualizarResumoQuinta()');
    ok(a.els['quinta-sinal'].hidden === false && /Encomenda/.test(a.els['quinta-sinal'].innerHTML), '(d) atualizarResumoQuinta() desenha o sinal');
    a.ev('encomendaAgoraNaoClique()');
    ok(a.els['quinta-sinal'].hidden === true, '(d) «Agora não» atualiza logo o sinal');
    const b = abrir({ tocada: true });
    b.ev('atualizarResumoQuinta(); encomendaAceitarClique()');
    ok(b.els['quinta-sinal'].hidden === true, '(d) «Aceitar» atualiza logo o sinal');
    // mudar de dia com a app aberta (na Quinta)
    const d = abrir({ tocada: true, bagaceira: 0 });
    d.ev('visitaBagaceiraOferecer = visitaBagaceiraOferecer; encomendaRecusar(state, encomendaDiaDeHoje(), false); atualizarResumoQuinta();');
    ok(d.els['quinta-sinal'].hidden === true, '(d) premissa: sem pendentes hoje');
    d.dia(SAO_MARTINHO); d.ev('quintaSinalVerDia()');
    ok(d.els['quinta-sinal'].hidden === false && /Festa|Visita/.test(d.els['quinta-sinal'].innerHTML) && d.els['quinta-sinal'].classList.contains('pulsar'), '(d) o dia muda com a app aberta na Quinta: o sinal redesenha-se (e pulsa no dia novo)');
    const fora = abrir({ ecra: 'screen-vinha' }); fora.dia(SAO_MARTINHO); fora.ev('quintaSinalVerDia()');
    ok(fora.els['quinta-sinal'] === undefined || fora.els['quinta-sinal'].hidden === true, '(d) fora da Quinta não redesenha');
    ok((d.ouvintes.visibilitychange || []).length >= 1, '(d) ao voltar à app (visibilitychange) também verifica o dia');
    // o CSS: aberto sem linha; [hidden] sem linha; sem animação com "reduzir movimento"
    const css = fontes['index.html'].replace(/\n\s*/g, ' ');
    ok(/\.quinta-sinal\[hidden\], \.topcard\.aberto \.quinta-sinal \{ display: none; \}/.test(css), '(d) com o cartão aberto (ou sem pendentes) a linha não aparece');
    ok(/@media \(prefers-reduced-motion: reduce\) \{ \.quinta-sinal\.pulsar \.quinta-sinal-ponto \{ animation: none; \} \}/.test(css), '(d) sem pulsação com "reduzir movimento"');
    ok(/<button type="button" class="topcard-header" onclick="alternarCartaoQuinta\(\)"[^>]*>\s*<span class="cartao-textos">[\s\S]*?<span id="quinta-resumo-linha" class="mini-sub"><\/span>[\s\S]*?<span id="quinta-sinal" class="quinta-sinal" role="img" hidden><\/span>[\s\S]*?<\/span>/.test(fontes['index.html']), '(d) a linha está dentro do cabeçalho do cartão (tocar nela abre-o como hoje), por baixo do resumo');
  }

  // ---------------------------------------------------------------- (e) textos e tamanho
  {
    const g = abrir();
    ['pt', 'en', 'es'].forEach(function (l) {
      const T = g.json('TRANSLATIONS.' + l);
      ['visita', 'encomenda', 'oferta', 'festa', 'moinho'].forEach(function (k) {
        const v = T['quinta.sinal.' + k];
        ok(typeof v === 'string' && v.length >= 3 && v.length <= 10, '(e) ' + l + ': quinta.sinal.' + k + ' curto (deu ' + J(v) + ')');
      });
      ok(typeof T['quinta.sinal.prova'] === 'string' && T['quinta.sinal.prova'].length >= 3 && T['quinta.sinal.prova'].length <= 14, '(e) ' + l + ': quinta.sinal.prova curto (deu ' + J(T['quinta.sinal.prova']) + ')');
      ok(typeof T['quinta.sinal.mesa'] === 'string' && T['quinta.sinal.mesa'].length >= 3 && T['quinta.sinal.mesa'].length <= 14, '(e) ' + l + ': quinta.sinal.mesa curto (deu ' + J(T['quinta.sinal.mesa']) + ')');
      ok(typeof T['quinta.sinal.aria'] === 'string' && T['quinta.sinal.aria'].indexOf('{lista}') !== -1, '(e) ' + l + ': quinta.sinal.aria com {lista}');
    });
    const css = fontes['index.html'].replace(/\n\s*/g, ' ');
    const regra = (/\.quinta-sinal \{([^}]*)\}/.exec(css) || ['', ''])[1];
    const px = function (p) { const m = new RegExp('(?:^|[ ;])' + p + ': ([0-9.]+)px').exec(regra); return m ? Number(m[1]) : null; };
    ok(px('height') + px('margin-top') <= 16 && px('line-height') <= px('height') && px('font-size') <= 12, '(e) uma linha pequena: ' + px('height') + ' + ' + px('margin-top') + ' px');
    ok(/white-space: nowrap;/.test(regra) && /overflow: hidden;/.test(regra) && /max-width: 100%;/.test(regra), '(e) numa só linha e sem sair da caixa');
    // A largura: o cartão fechado tem no máximo 60% da coluna (min(100vw, 480px)) menos o padding (10+10), a borda (2)
    // e a seta (16 + 8 de espaço). O texto mais comprido (com «+3»), a 11 px e em negrito (0,62 em por carater, com
    // margem), mais o ponto (8) e o espaço (5), tem de caber.
    [320, 360, 430].forEach(function (w) {
      const dentro = Math.min(w, 480) * 0.6 - 20 - 2 - 24;
      let maior = 0, qual = '';
      ['pt', 'en', 'es'].forEach(function (l) { ['visita', 'encomenda', 'oferta', 'festa', 'moinho', 'prova', 'mesa'].forEach(function (k) {
        const s = g.ev('TRANSLATIONS.' + l + "['quinta.sinal." + k + "']") + ' +3';
        const larg = s.length * 11 * 0.62 + 8 + 5;
        if (larg > maior) { maior = larg; qual = s; }
      }); });
      ok(maior <= dentro, '(e) ' + w + ' px: «' + qual + '» (' + maior.toFixed(0) + ' px) cabe em ' + dentro.toFixed(0) + ' px');
    });
  }

  // ---------------------------------------------------------------- (f) a Prova às cegas (PR 3)
  {
    ok(abrir().json('QUINTA_PENDENTES_ORDEM').join() === 'visita,encomenda,oferta,festa,moinho,prova,mesa', '(f) a ordem: visita, encomenda, oferta, festa, moinho, prova, mesa (a mesa por último, depois da prova)');
    ok(abrir({ prova: true, tocada: true }).ev("TRANSLATIONS.pt['quinta.sinal.prova']") === 'Prova às cegas', '(f) PT: «Prova às cegas»');
    // só a prova por tratar: visita tocada, encomenda recusada, sem bagaceira nem festa
    const so = function (rep, o) { const g = abrir(Object.assign({ prova: true, tocada: true, reputacao: rep }, o || {})); g.ev('encomendaRecusar(state, encomendaDiaDeHoje(), false); var __res = 0, __resOrig = atualizarResumoQuinta; atualizarResumoQuinta = function () { __res++; __resOrig(); };'); return g; };
    ok(so(300).p().indexOf('prova') === -1, '(f) nível 5: sem «prova»');
    const g = so(600);
    ok(J(g.p()) === J(['prova']), '(f) nível 6 sem a prova de hoje feita: «prova» (deu ' + J(g.p()) + ')');
    let sinal = g.sinal();
    ok(sinal.hidden === false && />Prova às cegas<\/span>$/.test(sinal.innerHTML), '(f) a linha: «● Prova às cegas»: ' + sinal.innerHTML);
    ok(J(abrir({ prova: true, dia: SAO_MARTINHO, reputacao: 1200 }).p()) === J(['visita', 'festa', 'prova']), '(f) com outras pendentes, a prova fica por último');
    g.ev('provaComecarClique()');
    ok(g.ev('state.prova.ultimoDia') === g.ev('__dia') && g.ev('__res') >= 1 && g.els['quinta-sinal'].hidden === true && g.p().indexOf('prova') === -1, '(f) começar a prova: sai logo do sinal (o resumo redesenha-se)');
    const antes = g.ev('__res');
    g.ev('provaJogo.sessao.rondas.forEach(function (r) { provaResponderClique(r.cor); provaSeguinteClique(); })');
    ok(g.ev('state.prova.dias') === 1 && g.ev('__res') > antes && g.els['quinta-sinal'].hidden === true, '(f) acabar a prova: o sinal redesenha-se e continua sem a prova');
    g.ev('provaJogo = null');
    ok(g.p().indexOf('prova') === -1, '(f) depois de provar hoje: sem «prova»');
    g.dia('2026-07-16'); g.ev('quintaSinalVerDia()');
    ok(g.p().indexOf('prova') !== -1 && g.els['quinta-sinal'].hidden === false && /Prova às cegas$/.test(g.els['quinta-sinal'].getAttribute('aria-label') || ''), '(f) à meia-noite (dia novo, pelo caminho de sempre): a prova volta ao sinal');
    const c = so(600); c.ev('provaJogo = { sessao: { dia: __dia, rondas: [], paga: false }, teste: false, indice: 0, respostas: [], revelada: false, resultado: null };');
    ok(c.p().indexOf('prova') === -1, '(f) com uma prova a decorrer: sem «prova»');
    ['?prova=1', '?visita=valentim_4'].forEach(function (q) { ok(so(600, { search: q }).p().indexOf('prova') === -1, '(f) modo de teste ' + q + ': sem «prova»'); });
    ok(so(600, { search: '?prova=0' }).p().indexOf('prova') !== -1, '(f) ?prova=0 não é modo de teste');
    const a = so(600); a.ev('state.prova.ultimoDia = "2026-07-16";');
    ok(a.p().indexOf('prova') === -1, '(f) relógio atrás (a prova foi feita «amanhã»): sem «prova», como em provaPodeJogar');
    // Só o bloco do sinal da prova (tentar('prova', ...)): os objetivos do dia têm as suas regras noutro sítio.
    const oTudo = fontes['objetivos.js'].replace(/\/\/.*$/gm, '');
    const o = oTudo.slice(oTudo.indexOf("tentar('prova'"), oTudo.indexOf('});', oTudo.indexOf("tentar('prova'")) + 3);
    ok(/provaPodeJogar\(state, provaDiaDeHoje\(\), false\)/.test(o) && !/ultimoDia|nivelPelaReputacao\(state\.reputacao\) >= 6/.test(o), '(f) usa provaPodeJogar (não repete a conta do nível nem do dia)');
  }
  // ---------------------------------------------------------------- (g) o Moinho de Maré da Mourisca
  {
    const H = 3600000;
    // Um jogador sem mais nada por tratar (visita tocada, encomenda recusada, sem bagaceira nem festa); só se mexe no moinho.
    const m = function (rep, moinho) {
      const g = abrir({ tocada: true, reputacao: rep });
      g.ev('encomendaRecusar(state, encomendaDiaDeHoje(), false); var __res = 0, __resOrig = atualizarResumoQuinta; atualizarResumoQuinta = function () { __res++; return __resOrig.apply(this, arguments); };');
      if (moinho) g.ev('state.moinho = ' + J(moinho(g.relogio.t)));
      return g;
    };
    const REP10 = 2800;
    const tem = function (g) { return g.p().indexOf('moinho') !== -1; };
    ok(!tem(m(REP10)) && J(m(REP10).p()) === '[]', '(g) comporta aberta (ainda por fechar): sem «moinho» (o sinal não é para «Fechar a comporta»)');
    ok(!tem(m(REP10, function (t) { return { fechadoEm: t - 1000, dia: null }; })), '(g) comporta fechada agora: sem «moinho»');
    ok(!tem(m(REP10, function (t) { return { fechadoEm: t - 6 * H + 1, dia: null }; })), '(g) a água ainda a encher (falta 1 ms): sem «moinho»');
    const pronta = m(REP10, function (t) { return { fechadoEm: t - 6 * H, dia: null }; });
    ok(J(pronta.p()) === J(['moinho']), '(g) passadas as 6 horas: «moinho» (deu ' + J(pronta.p()) + ')');
    ok(tem(m(REP10, function (t) { return { fechadoEm: t - 30 * H, dia: '2026-07-14' }; })), '(g) pronta, com a última recompensa de ontem: «moinho»');
    ok(!tem(m(REP10, function (t) { return { fechadoEm: t - 7 * H, dia: '2026-07-15' }; })), '(g) já soltou a água hoje (o dia da recompensa é o de hoje): sem «moinho»');
    ok(!tem(m(REP10 - 1, function (t) { return { fechadoEm: t - 7 * H, dia: null }; })), '(g) sem o nível 10 (2799): sem «moinho»');
    ok(!tem(m(0, function (t) { return { fechadoEm: t - 7 * H, dia: null }; })), '(g) nível 1: sem «moinho»');
    ok(!tem(m(REP10, function (t) { return { fechadoEm: t + 100 * H, dia: null }; })), '(g) carimbo no futuro: sem «moinho»');
    ok(!tem(m(REP10, function (t) { return { fechadoEm: t - 7 * H, dia: '2026-07-16' }; })), '(g) relógio atrás (a última recompensa é «amanhã»): sem «moinho»');
    ['x', -5, 0, 1.5, {}].forEach(function (c) { ok(!tem(m(REP10, function () { return { fechadoEm: c, dia: null }; })), '(g) carimbo inválido ' + J(c) + ': sem «moinho»'); });
    // A linha e o texto
    const sinal = pronta.sinal();
    ok(sinal.hidden === false && />Moinho<\/span>$/.test(sinal.innerHTML), '(g) a linha: «● Moinho»: ' + sinal.innerHTML);
    ok(pronta.ev("TRANSLATIONS.en['quinta.sinal.moinho']") === 'Mill' && pronta.ev("TRANSLATIONS.es['quinta.sinal.moinho']") === 'Molino', '(g) EN «Mill» e ES «Molino»');
    // Desaparece depois de soltar a água (pelo clique de sempre, que já redesenha o resumo)
    const antes = pronta.ev('__res');
    pronta.ev('estradaMoinhoClique()');
    ok(pronta.ev('state.moinho.dia') === pronta.ev('__dia') && !tem(pronta) && pronta.els['quinta-sinal'].hidden === true && pronta.ev('__res') > antes, '(g) depois de soltar a água: o sinal desaparece logo (o clique redesenha o resumo)');
    // «Fechar a comporta» pelo clique também não acende o sinal
    const f = m(REP10);
    f.ev('estradaMoinhoClique()');
    ok(f.ev('state.moinho.fechadoEm') === f.relogio.t && !tem(f), '(g) depois de «Fechar a comporta»: sem «moinho»');
    // O sinal usa a mesma função da ação (não repete as 6 horas) e só lê
    const oTudo = fontes['objetivos.js'].replace(/\/\/.*$/gm, '');
    const o = oTudo.slice(oTudo.indexOf("tentar('moinho'"), oTudo.indexOf('});', oTudo.indexOf("tentar('moinho'")) + 3);
    ok(/estradaMoinhoPendente\(\)/.test(o) && !/moinho\.|fechadoEm|esperaMs|HORA|3600000/.test(o), '(g) o sinal só chama estradaMoinhoPendente (não repete as 6 horas)');
    const ex = fontes['estrada.js'].replace(/\/\/.*$/gm, '');
    const corpo = (/function estradaMoinhoPendente\(\) \{[\s\S]*?\n\}\n/.exec(ex) || [''])[0];
    ok(/estradaMoinhoEstado\(/.test(corpo) && !/saveState|esperaMs|carimboCorrigirFuturo|3600000/.test(corpo), '(g) estradaMoinhoPendente usa estradaMoinhoEstado (a regra da ação) e só lê');
    const s0 = pronta.ev('SAVES'); pronta.p(); pronta.sinal();
    ok(pronta.ev('SAVES') === s0, '(g) calcular o sinal não grava');
    // O relógio de 60 s: quando a espera acaba na Quinta, o sinal aparece sem sair do ecrã
    const r = m(REP10, function (t) { return { fechadoEm: t - 2 * H, dia: null }; });
    r.ev('estradaMoinhoRelogio()');
    ok(!tem(r) && r.ev('__res') === 0, '(g) relógio: a meio da espera redesenha a linha mas não o resumo');
    r.relogio.t += 4 * H;
    r.ev('estradaMoinhoRelogio()');
    ok(tem(r) && r.ev('__res') === 1 && r.els['quinta-sinal'].hidden === false, '(g) relógio: ao acabar a espera redesenha o resumo e o sinal aparece');
    r.ev('estradaMoinhoRelogio()');
    ok(r.ev('__res') === 1, '(g) relógio: depois disso não redesenha mais');
  }
  // ---------------------------------------------------------------- (h) «Mesa para pôr»
  {
    const NOMES = ['vindima', 'palmela', 'azeitao', 'sesimbra', 'sado', 'alcacer', 'montado'];
    const base = abrir();
    const repCache = {};
    const repDoNivel = function (n) { if (repCache[n] === undefined) repCache[n] = base.ev('(function (n) { var r = 0; while (nivelPelaReputacao(r) < n) r++; return r; })(' + n + ')'); return repCache[n]; };
    const MESAS = NOMES.map(function (nome) {
      const cfg = nome === 'vindima' ? 'LAGAR_CONFIG.mesa' : 'ESTRADA_MESA_' + nome.toUpperCase();
      return { nome: nome, nivel: nome === 'vindima' ? 8 : base.ev(cfg + '.nivelMinimo'), bens: base.json(cfg + '.bens'), campo: nome === 'vindima' ? 'mesaDia' : base.ev(cfg + '.campo'), cfg: cfg };
    });
    ok(MESAS.map(function (m) { return m.nivel; }).join() === '8,13,14,15,16,18,19', '(h) os níveis das 7 mesas: ' + MESAS.map(function (m) { return m.nivel; }).join());
    // Um jogador sem mais nada por tratar (visita tocada, encomenda recusada): só se mexe nos bens e no nível.
    const mk = function (rep, bens, o) {
      const g = abrir(Object.assign({ tocada: true, reputacao: rep }, o || {}));
      g.ev('encomendaRecusar(state, encomendaDiaDeHoje(), false); state.despensa.ofertaDia = __dia; var __res = 0, __resOrig = atualizarResumoQuinta; atualizarResumoQuinta = function () { __res++; return __resOrig.apply(this, arguments); };'); // sem encomenda nem oferta de bens por tratar: só a mesa
      g.dar = function (lista, n) { g.ev('(function (l, n) { state.despensa.recebidos = state.despensa.recebidos || {}; l.forEach(function (b) { state.despensa.recebidos[b.bem] = (state.despensa.recebidos[b.bem] || 0) + n; }); })(' + J(lista) + ', ' + (n || 1) + ')'); };
      if (bens) g.dar(bens);
      return g;
    };
    const tem = function (g) { return g.p().indexOf('mesa') !== -1; };

    // acende com o nível e os 3 bens; não sem o nível, sem cada um dos bens, nem depois de feita hoje
    MESAS.forEach(function (m) {
      const rep = repDoNivel(m.nivel), abaixo = repDoNivel(m.nivel) - 1;
      ok(tem(mk(rep, m.bens)), '(h) ' + m.nome + ': com o nível ' + m.nivel + ' e os 3 bens, «mesa»');
      ok(!tem(mk(abaixo, m.bens)), '(h) ' + m.nome + ': um ponto de Reputação abaixo do nível ' + m.nivel + ', sem «mesa»');
      ok(!tem(mk(rep, null)), '(h) ' + m.nome + ': sem bens, sem «mesa»');
      m.bens.forEach(function (b) {
        ok(!tem(mk(rep, m.bens.filter(function (x) { return x.bem !== b.bem; }))), '(h) ' + m.nome + ': sem ' + b.bem + ', sem «mesa»');
      });
      const feita = mk(rep, m.bens); feita.ev('state.lagar.' + m.campo + ' = __dia;');
      ok(!tem(feita), '(h) ' + m.nome + ': já feita hoje, sem «mesa»');
      const atras = mk(rep, m.bens); atras.ev('state.lagar.' + m.campo + ' = "2026-07-16";');
      ok(!tem(atras), '(h) ' + m.nome + ': relógio atrás (a mesa foi posta «amanhã»), sem «mesa» (dia_anterior)');
      const ontem = mk(rep, m.bens); ontem.ev('state.lagar.' + m.campo + ' = "2026-07-14";');
      ok(tem(ontem), '(h) ' + m.nome + ': a mesa de ontem não conta, «mesa»');
    });
    // um jogador antigo tem a porta aberta mas não salta o nível da mesa
    const velho = mk(0, MESAS[6].bens); velho.ev('state.acesso.jogadorAntigo = true;');
    ok(!tem(velho), '(h) jogador antigo sem o nível 19 (Reputação 0): sem «mesa» do Montado');

    // um só sinal: com várias mesas prontas, uma só «mesa»; por último, depois da prova
    const todas = mk(repDoNivel(19), MESAS.reduce(function (l, m) { return l.concat(m.bens); }, []));
    ok(todas.p().filter(function (k) { return k === 'mesa'; }).length === 1, '(h) com as 7 mesas prontas, uma só «mesa»');
    ok(J(todas.p().slice(-1)) === J(['mesa']), '(h) a «mesa» fica no fim: ' + J(todas.p()));
    const com = abrir({ prova: true, dia: SAO_MARTINHO, reputacao: repDoNivel(19) });
    com.dar = function (l) { com.ev('state.despensa.recebidos = state.despensa.recebidos || {}; ' + J(l) + '.forEach(function (b) { state.despensa.recebidos[b.bem] = 1; })'); };
    com.dar(MESAS[6].bens);
    ok(J(com.p().slice(-3)) === J(['festa', 'prova', 'mesa']) && com.p()[0] === 'visita', '(h) com visita, festa e prova também por tratar, a «mesa» vem depois da prova: ' + J(com.p()));

    // a linha e os textos
    const g = mk(repDoNivel(19), MESAS[6].bens);
    const sinal = g.sinal();
    ok(sinal.hidden === false && />Mesa para pôr<\/span>$/.test(sinal.innerHTML) && sinal.getAttribute('aria-label') === 'Por tratar no cartão da Quinta: Mesa para pôr', '(h) a linha: «● Mesa para pôr»: ' + sinal.innerHTML);
    ok(g.ev("TRANSLATIONS.pt['quinta.sinal.mesa']") === 'Mesa para pôr' && g.ev("TRANSLATIONS.en['quinta.sinal.mesa']") === 'Table to set' && g.ev("TRANSLATIONS.es['quinta.sinal.mesa']") === 'Mesa por poner', '(h) PT «Mesa para pôr», EN «Table to set», ES «Mesa por poner»');
    const s0 = g.ev('SAVES'), antes = g.ev('JSON.stringify(state)'); g.p(); g.sinal();
    ok(g.ev('SAVES') === s0 && g.ev('JSON.stringify(state)') === antes, '(h) calcular o sinal da mesa só lê: não grava nem muda o estado');

    // apaga ao pôr a mesa (pelo clique de sempre, que redesenha o resumo) e volta no dia seguinte
    ['estradaMesaMontadoClique', 'estradaMesaSadoClique', 'estradaMesaAzeitaoClique', 'estradaMesaSesimbraClique', 'estradaMesaPalmelaClique', 'estradaMesaAlcacerClique', 'lagarMesaClique'].forEach(function (clique) {
      const m = MESAS.filter(function (x) { return x.nome === (clique === 'lagarMesaClique' ? 'vindima' : clique.replace('estradaMesa', '').replace('Clique', '').toLowerCase()); })[0];
      const x = mk(repDoNivel(m.nivel), null);
      x.dar(m.bens, 2); // bens para dois dias
      x.ev('atualizarResumoQuinta()');
      const r0 = x.ev('__res');
      ok(x.els['quinta-sinal'].hidden === false && /Mesa para pôr/.test(x.els['quinta-sinal'].innerHTML), '(h) ' + m.nome + ': o sinal «Mesa para pôr» está aceso');
      x.ev(clique + '()');
      ok(x.ev('state.lagar.' + m.campo) === x.ev('__dia') && !tem(x) && x.els['quinta-sinal'].hidden === true && x.ev('__res') > r0, '(h) ' + m.nome + ': ao pôr a mesa o sinal apaga-se logo (o clique redesenha o resumo)');
      x.dia('2026-07-16'); x.ev('quintaSinalVerDia()');
      ok(tem(x) && x.els['quinta-sinal'].hidden === false && /Mesa para pôr$/.test(x.els['quinta-sinal'].getAttribute('aria-label') || ''), '(h) ' + m.nome + ': no dia seguinte (ainda com bens) o sinal volta (aria-label: ' + x.els['quinta-sinal'].getAttribute('aria-label') + ')');
    });

    // uma mesa que falha não esconde as outras
    const f = mk(repDoNivel(19), MESAS[6].bens);
    ['lagarMesaEstado', 'estradaMesaPalmelaEstado', 'estradaMesaAzeitaoEstado', 'estradaMesaSesimbraEstado', 'estradaMesaSadoEstado', 'estradaMesaAlcacerEstado'].forEach(function (fn) {
      f.ev(fn + ' = function () { throw new Error("falhou"); };');
    });
    let rebentou = false, lista = null;
    try { lista = f.p(); } catch (e) { rebentou = true; }
    ok(!rebentou && lista.indexOf('mesa') !== -1, '(h) com as outras 6 mesas a falhar, a do Montado acende na mesma');
    const f2 = mk(repDoNivel(19), MESAS[0].bens);
    f2.ev('estradaMesaMontadoEstado = function () { throw new Error("falhou"); }; estradaMesaSadoEstado = function () { return null; };');
    ok(tem(f2), '(h) a Mesa do Montado a falhar (e a do Sado a dar nada) não esconde a da vindima');
    const f3 = mk(repDoNivel(19), MESAS[6].bens);
    MESAS.forEach(function (m, i) { if (i !== 6) f3.ev((m.nome === 'vindima' ? 'lagarMesaEstado' : 'estradaMesa' + m.nome.charAt(0).toUpperCase() + m.nome.slice(1) + 'Estado') + ' = undefined;'); });
    ok(tem(f3), '(h) as outras mesas nem existirem não rebenta nem esconde a do Montado');

    // a Mesa da vindima só conta com o cartão do Lagar visível (o mesmo ecraDesbloqueado('lagar') do Explorar)
    const v = MESAS[0];
    ok(v.nivel === 8 && base.ev("NIVEL_NECESSARIO_POR_ECRA.lagar") === 8, '(h) o cartão do Lagar abre no nível 8, como a mesa');
    const semCartao = mk(repDoNivel(8) - 1, v.bens);
    ok(semCartao.ev("ecraDesbloqueado('lagar')") === false && semCartao.ev('lagarMesaEstado(state, __dia).ok') === true && !tem(semCartao), '(h) Mesa da vindima sem o cartão do Lagar visível (nível 7): a mesa até estaria pronta, mas não conta');
    const comCartao = mk(repDoNivel(8), v.bens);
    ok(comCartao.ev("ecraDesbloqueado('lagar')") === true && tem(comCartao), '(h) com o cartão do Lagar visível (nível 8): conta');
    const antigo = mk(0, v.bens); antigo.ev('state.acesso.jogadorAntigo = true;');
    ok(antigo.ev("ecraDesbloqueado('lagar')") === true && tem(antigo), '(h) jogador antigo: o cartão do Lagar está visível e a mesa da vindima conta');

    // receber bens (Trocar, na Estrada) redesenha o sinal: acende logo
    const t = mk(repDoNivel(19), null, { reputacao: repDoNivel(19) });
    t.dar(MESAS[6].bens.filter(function (b) { return b.bem !== 'cortica_montado'; }), 1);
    t.ev('state.uvas = 1000; atualizarResumoQuinta();');
    ok(!tem(t) && t.els['quinta-sinal'].hidden === true, '(h) premissa: falta a cortiça do Montado, sem «mesa»');
    const r1 = t.ev('__res');
    t.ev("estradaTrocarClique('sr_anselmo')");
    ok(t.ev('despensaQuantos(state, "cortica_montado")') === 1 && tem(t) && t.els['quinta-sinal'].hidden === false && /Mesa para pôr/.test(t.els['quinta-sinal'].innerHTML) && t.ev('__res') > r1, '(h) depois de Trocar (recebe a cortiça), o sinal acende logo (o clique redesenha o resumo)');
    // gastar um bem a oferecê-lo a uma visita também redesenha (já o fazia): a mesa deixa de estar pronta e o sinal apaga-se
    const o = mk(repDoNivel(19), MESAS[6].bens);
    o.ev('atualizarResumoQuinta(); state.despensa.entregues = state.despensa.entregues || {}; state.despensa.entregues.cortica_montado = 1; atualizarResumoQuinta();');
    ok(!tem(o), '(h) sem um dos bens (gasto), o sinal apaga-se ao redesenhar');
    // o sinal só usa as regras das mesas (não repete o nível, os bens nem o dia)
    const oTudo = fontes['objetivos.js'].replace(/\/\/.*$/gm, '');
    const corpo = (/function quintaMesaPronta\(\) \{[\s\S]*?\n\}\n/.exec(oTudo) || [''])[0];
    ok(/lagarMesaEstado\(state, lagarDiaDeHoje\(\)\)/.test(corpo) && (corpo.match(/estradaMesa\w+Estado\(state, estradaDiaDeHoje\(\)\)/g) || []).length === 6 && !/despensaQuantos|nivelPelaReputacao|\.bens/.test(corpo), '(h) quintaMesaPronta usa o estado de cada mesa (a da vindima com o dia do Lagar, as 6 da Estrada com o da Estrada) e não repete as contas');
    ok(/tentar\('mesa', quintaMesaPronta\)/.test(oTudo), '(h) quintaPendentes usa quintaMesaPronta');
  }
  return falhas;
}

// `de` e `para` podem ser listas (várias trocas no mesmo ficheiro, para estragar duas guardas que se protegem uma à outra).
function mutar(f, de, para) {
  const des = Array.isArray(de) ? de : [de], paras = Array.isArray(para) ? para : [para];
  const c = Object.assign({}, FONTES);
  for (let i = 0; i < des.length; i++) {
    if (c[f].indexOf(des[i]) === -1) { console.log('FALHA: mutação impossível (texto não encontrado em ' + f + '): ' + des[i].slice(0, 70)); return null; }
    c[f] = c[f].split(des[i]).join(paras[i]);
  }
  return c;
}
const falhas = suite(FONTES);
let impossiveis = 0;
const MUTACOES = [
  ['a visita tocada continua', 'objetivos.js', '    if (r.feita === true) { visitaTocada = true; return false; }', '    if (r.feita === true) { visitaTocada = true; return true; }'],
  ['a visita nunca conta', 'objetivos.js', '    if (r.feita === true) { visitaTocada = true; return false; }\n    return true;', '    if (r.feita === true) { visitaTocada = true; return false; }\n    return false;'],
  ['a encomenda em curso conta sempre', 'objetivos.js', 'return !!a && encomendaAtiva(state, dia) && a.prazoDia === dia;', 'return !!a && encomendaAtiva(state, dia);'],
  ['sem o pedido de encomenda', 'objetivos.js', '    if (encomendaPodePedir(state, dia, false).ok) return true;\n', ''],
  // A visita tocada é pedida duas vezes (aqui e dentro de visitaBagaceiraPode): a mutação estraga as duas.
  ['oferta sem a visita tocada', 'objetivos.js', ['    if (!visitaTocada) return false;\n    let copo', "copo = typeof visitaBagaceiraPode === 'function' && visitaBagaceiraPode(state, visitaDiaEfetivo()).ok === true;"], ['    let copo', 'copo = state.adega.bagaceira >= 1;']],
  ['oferta sem o copo', 'objetivos.js', "copo = typeof visitaBagaceiraPode === 'function' && visitaBagaceiraPode(state, visitaDiaEfetivo()).ok === true;", 'copo = false;'],
  ['oferta repete o bem já oferecido', 'estrada.js', '    if (ultima !== null && ultima >= estradaDiaDeHoje()) return false;\n    return despensaBemParaOferecer', '    return despensaBemParaOferecer'],
  ['oferta sem o bem da Estrada', 'objetivos.js', "bem = typeof estradaOfertaPendente === 'function' && estradaOfertaPendente() === true;", 'bem = false;'],
  ['festa com tudo feito', 'objetivos.js', 'return !!festa && festaTemTarefaPorFazerHoje(festa) === true;', 'return !!festa;'],
  ['festa fechada conta', 'objetivos.js', "    if (typeof ecraDesbloqueado === 'function' && !ecraDesbloqueado('festa')) return false;\n    const festa", '    const festa'],
  ['ordem trocada', 'objetivos.js', "const QUINTA_PENDENTES_ORDEM = ['visita', 'encomenda', 'oferta', 'festa', 'moinho', 'prova', 'mesa'];", "const QUINTA_PENDENTES_ORDEM = ['festa', 'visita', 'encomenda', 'oferta', 'moinho', 'prova', 'mesa'];"],
  ['a prova antes da festa', 'objetivos.js', "const QUINTA_PENDENTES_ORDEM = ['visita', 'encomenda', 'oferta', 'festa', 'moinho', 'prova', 'mesa'];", "const QUINTA_PENDENTES_ORDEM = ['visita', 'encomenda', 'oferta', 'moinho', 'prova', 'mesa', 'festa'];"],
  ['a mesa antes da prova', 'objetivos.js', "const QUINTA_PENDENTES_ORDEM = ['visita', 'encomenda', 'oferta', 'festa', 'moinho', 'prova', 'mesa'];", "const QUINTA_PENDENTES_ORDEM = ['visita', 'encomenda', 'oferta', 'festa', 'moinho', 'mesa', 'prova'];"],
  ['a prova sempre por tratar', 'objetivos.js', '    return provaPodeJogar(state, provaDiaDeHoje(), false).ok === true;', '    return true;'],
  ['a prova em modo de teste', 'objetivos.js', "    if (typeof provaModoTeste === 'function' && provaModoTeste()) return false;\n", ''],
  ['a prova a decorrer conta', 'objetivos.js', "    if (typeof provaEmCurso === 'function' && provaEmCurso()) return false;\n", ''],
  ['começar a prova não atualiza o sinal', 'prova-jogo.js', "        saveState(state);\n        if (typeof atualizarResumoQuinta === 'function') atualizarResumoQuinta();", '        saveState(state);\n        void 0;'],
  ['acabar a prova não atualiza o sinal', 'prova-jogo.js', "    if (typeof updateStatsDisplays === 'function') updateStatsDisplays();\n    if (typeof atualizarResumoQuinta === 'function') atualizarResumoQuinta();", "    if (typeof updateStatsDisplays === 'function') updateStatsDisplays();"],
  ['texto da prova em falta (EN)', 'i18n.js', "    'quinta.sinal.prova': 'Blind tasting',\n", ''],
  ['em modo de teste mostra', 'objetivos.js', "  try { if (typeof visitaEmModoTeste === 'function' && visitaEmModoTeste()) return []; } catch (e) { return []; }\n", ''],
  ['um erro rebenta', 'objetivos.js', "  const tentar = function (chave, fn) { try { if (fn() === true) tem[chave] = true; } catch (e) { /* esta não conta */ } };", '  const tentar = function (chave, fn) { if (fn() === true) tem[chave] = true; };'],
  ['sem o «+1»', 'objetivos.js', "nomes[0] + (lista.length > 1 ? ' +' + (lista.length - 1) : '')", 'nomes[0]'],
  ['aria-label só com a 1.ª', 'objetivos.js', "replace('{lista}', nomes.join(', '))", "replace('{lista}', nomes[0])"],
  ['sem pendentes a linha fica', 'objetivos.js', "  if (!lista.length) { el.hidden = true; el.innerHTML = '';", "  if (!lista.length) { el.hidden = false; el.innerHTML = '';"],
  ['pulsa sempre', 'objetivos.js', '  else if (dia !== null && agora - quintaSinalPulsouEm < QUINTA_SINAL_PULSAR_MS) pulsar = true;', '  else pulsar = true;'],
  ['o resumo não desenha o sinal', 'objetivos.js', "    t('objetivos.resumoLabel') + ' ' + feitos + '/' + visiveis.length;\n  atualizarSinalQuinta();", "    t('objetivos.resumoLabel') + ' ' + feitos + '/' + visiveis.length;"],
  ['o dia novo não redesenha', 'objetivos.js', '    if (diaLisboaDeHoje() !== quintaSinalDia) atualizarResumoQuinta();', '    /* nada */'],
  ['a encomenda não atualiza o sinal', 'encomendas.js', "  if (typeof atualizarResumoQuinta === 'function') atualizarResumoQuinta(); // o sinal", '  // o sinal'],
  ['o cartão aberto mostra a linha', 'index.html', '.quinta-sinal[hidden], .topcard.aberto .quinta-sinal { display: none; }', '.quinta-sinal[hidden] { display: none; }'],
  ['a linha parte em duas', 'index.html', "      color: var(--dourado);\n      white-space: nowrap;\n    }", '      color: var(--dourado);\n    }'],
  ['a linha alta', 'index.html', '      margin-top: 2px;\n      height: 14px;', '      margin-top: 2px;\n      height: 24px;'],
  ['pulsa com "reduzir movimento"', 'index.html', '      .quinta-sinal.pulsar .quinta-sinal-ponto { animation: none; }\n', ''],
  ['texto em falta (ES)', 'i18n.js', "    'quinta.sinal.oferta': 'Ofrenda',\n", ''],
  ['o moinho sempre por soltar', 'objetivos.js', "return typeof estradaMoinhoPendente === 'function' && estradaMoinhoPendente() === true;", 'return true;'],
  ['o moinho conta ao fechar a comporta', 'estrada.js', "Date.now()).fase === 'soltar'; } catch (e) { return false; }", "Date.now()).ok === true; } catch (e) { return false; }"],
  ['a espera a acabar não redesenha o resumo', 'estrada.js', "    if (acabou && typeof atualizarResumoQuinta === 'function') atualizarResumoQuinta();\n", ''],
  ['texto do moinho em falta (ES)', 'i18n.js', "    'quinta.sinal.moinho': 'Molino',\n", ''],
  ['texto comprido de mais (EN)', 'i18n.js', "'quinta.sinal.festa': 'Festival',", "'quinta.sinal.festa': 'Festival of the season',"],
  // A mesa para pôr
  ['a mesa sempre por pôr', 'objetivos.js', "  tentar('mesa', quintaMesaPronta);", "  tentar('mesa', function () { return true; });"],
  ['a mesa nunca acende', 'objetivos.js', "  tentar('mesa', quintaMesaPronta);", "  tentar('mesa', function () { return false; });"],
  ['uma mesa que falha esconde as outras', 'objetivos.js', "  mesas.forEach(function (ler) { try { if (ler() === true) pronta = true; } catch (e) { /* esta mesa não conta */ } });", "  mesas.forEach(function (ler) { if (ler() === true) pronta = true; });"],
  ['a Mesa da vindima sem o cartão do Lagar', 'objetivos.js', "typeof ecraDesbloqueado === 'function' && ecraDesbloqueado('lagar') && lagarMesaEstado(", "lagarMesaEstado("],
  ['a Mesa da vindima usa o dia da Estrada', 'objetivos.js', 'lagarMesaEstado(state, lagarDiaDeHoje()).ok === true', "lagarMesaEstado(state, '2000-01-01').ok === true"],
  ['o relógio atrás conta como pronta', 'objetivos.js', 'estradaMesaSadoEstado(state, estradaDiaDeHoje()).ok === true', "(estradaMesaSadoEstado(state, estradaDiaDeHoje()).ok === true || estradaMesaSadoEstado(state, estradaDiaDeHoje()).motivo === 'dia_anterior')"],
  ['Trocar não atualiza o sinal', 'estrada.js', "  estradaDesenhar();\n  // Receber um bem pode deixar uma mesa pronta: o sinal do cartão da Quinta (js/objetivos.js) acende logo.\n  if (typeof atualizarResumoQuinta === 'function') atualizarResumoQuinta();\n}", "  estradaDesenhar();\n}"],
  ['pôr a Mesa da vindima não atualiza o sinal', 'lagar.js', "  lagarDesenhar();\n  // Pôr a mesa gasta bens: o sinal do cartão da Quinta (js/objetivos.js) pode ter de se apagar.\n  if (typeof atualizarResumoQuinta === 'function') atualizarResumoQuinta();\n}", "  lagarDesenhar();\n}"],
  ['texto da mesa em falta (EN)', 'i18n.js', "    'quinta.sinal.mesa': 'Table to set',\n", ''],
  ['texto da mesa em falta (ES)', 'i18n.js', "    'quinta.sinal.mesa': 'Mesa por poner',\n", ''],
  ['texto da mesa comprido de mais (PT)', 'i18n.js', "'quinta.sinal.mesa': 'Mesa para pôr',", "'quinta.sinal.mesa': 'Há uma mesa para pôr na Quinta',"]
];
// Uma mutação por mesa: a mesa passa a contar sempre (sem bens, sem nível), por isso o teste tem de a apanhar.
[['lagarMesaEstado(state, lagarDiaDeHoje()).ok === true', 'vindima'], ['estradaMesaPalmelaEstado(state, estradaDiaDeHoje()).ok === true', 'Palmela'], ['estradaMesaAzeitaoEstado(state, estradaDiaDeHoje()).ok === true', 'Azeitão'],
 ['estradaMesaSesimbraEstado(state, estradaDiaDeHoje()).ok === true', 'Sesimbra'], ['estradaMesaSadoEstado(state, estradaDiaDeHoje()).ok === true', 'Sado'], ['estradaMesaAlcacerEstado(state, estradaDiaDeHoje()).ok === true', 'Alcácer'],
 ['estradaMesaMontadoEstado(state, estradaDiaDeHoje()).ok === true', 'Montado']].forEach(function (x) {
  MUTACOES.push(['a mesa de ' + x[1] + ' conta sempre', 'objetivos.js', x[0], 'true']);
});
MUTACOES.forEach(function (m) {
  const f = mutar(m[1], m[2], m[3]);
  if (!f) { impossiveis++; return; }
  let apanhada; try { apanhada = suite(f).length > 0; } catch (e) { apanhada = true; }
  if (!apanhada) falhas.push('MUTAÇÃO NÃO APANHADA: ' + m[0]);
});
if (falhas.length || impossiveis) {
  falhas.forEach(function (m) { console.log('FALHA: ' + m); });
  console.log((falhas.length + impossiveis) + ' falha(s)');
  process.exit(1);
}
console.log('OK (' + MUTACOES.length + ' mutações apanhadas)');
