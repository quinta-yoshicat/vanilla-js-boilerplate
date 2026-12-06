#!/usr/bin/env node
// RIMA DO DIA (PR 1: o mini-jogo, sem rimas ainda): js/rima.js (regras), js/rima-jogo.js (ecrã), o tipo «rimas» de js/dados.js,
// o objetivo «rima_jogar» de js/objetivos.js, o estado state.rima e os textos de js/i18n.js. Corre os ficheiros REAIS em vm.
// As rimas de teste ficam só em memória (dadosAcrescentar): nunca se escrevem em dados/.
//
//  (a) dados/rimas.js vazio: o jogo fica escondido (mesmo no nível 20+), sem cartão no Explorar e sem «rima_jogar» no sorteio;
//  (b) com 3+ rimas de teste: nível 19 escondido, nível 20 aparece (também a jogador antigo, pela Reputação); com 2 rimas, escondido;
//  (c) a ronda corre: 3 versos, 3 palavras cada (certa, normal, do Fygmo), uma só vez por dia, grava ao começar, o objetivo só ao
//      acabar (+2 Reputação), acertos e dias contados sem prémio próprio; tocar outra vez não conta duas vezes;
//  (d) a ordem das palavras varia de verso para verso e de dia para dia, sempre as 3 palavras; sem Math.random;
//  (e) saves antigos (sem «rima», ou com lixo) leem-se bem; a nuvem junta o estado;
//  (f) o validador recusa entradas más (sem ___, dois ___, palavras iguais, id repetido, < > &, falta de língua, ...) e aceita o fr opcional;
//  (g) 1.ª abertura mostra a apresentação (uma vez); modo de teste não grava nem conta;
//  (h) textos novos nas 4 línguas, sem «Mestre», «bot» nem «IA».
// Depois de passar, aplica "mutações" e confirma que o teste as apanha.
// Uso: node scripts/verificar-rima.js     Sai com 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.join(__dirname, '..');
const LER = function (f) { return fs.readFileSync(path.join(RAIZ, f), 'utf8'); };
const ORDEM = [['state.js', 'js/state.js'], ['i18n.js', 'js/i18n.js'], ['niveis.js', 'js/niveis.js'], ['personagens.js', 'js/personagens.js'],
  ['prova.js', 'js/prova.js'], ['rima.js', 'js/rima.js'], ['dados.js', 'js/dados.js'], ['rimas.js', 'dados/rimas.js'], ['niveis-dados.js', 'dados/niveis.js'],
  ['objetivos.js', 'js/objetivos.js'], ['rima-jogo.js', 'js/rima-jogo.js']];
const FONTES = { 'index.html': LER('index.html') };
ORDEM.forEach(function (f) { FONTES[f[0]] = LER(f[1]); });
const J = JSON.stringify;
const DIA = '2026-10-10';
const LISTA = [{ id: 'rima_jogar', cumprido: false }, { id: 'prova_jogar', cumprido: false }, { id: 'reserva_visitar', cumprido: false }];
const REP = { 19: 12350, 20: 13750 };

function umaRima(n, extra) {
  const l = function (p) { return { linha1: 'Linha um ' + n + p, linha2: 'Linha dois ' + n + ' ___ fim', certa: 'certa' + n + p, erradas: ['fygmo' + n + p, 'normal' + n + p] }; };
  const e = { id: 'teste_' + n, pt: l('p'), en: l('e'), es: l('s') };
  return Object.assign(e, extra || {});
}

function suite(fontes) {
  const falhas = [];
  function ok(cond, msg) { if (!cond) falhas.push(msg); }

  function abrir(o) {
    o = o || {};
    const avisos = [];
    const els = {};
    const el = function (id) { if (!els[id]) els[id] = { id: id, innerHTML: '', textContent: '', style: {}, classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } }, setAttribute() {}, removeAttribute() {}, querySelector() { return null; }, querySelectorAll() { return []; }, addEventListener() {} }; return els[id]; };
    const sb = {
      console: { log() {}, warn: function (m) { avisos.push(String(m)); }, error() {} },
      localStorage: { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} },
      location: { search: o.search || '' }, URLSearchParams: URLSearchParams, Intl: Intl,
      document: { addEventListener() {}, querySelectorAll: function () { return []; }, querySelector: function () { return null; }, getElementById: el, createElement: function () { return el('x' + avisos.length); }, body: { classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } } } },
      addEventListener() {}, innerHeight: 640, innerWidth: 360, setInterval: function () { return 1; }, clearInterval() {}, setTimeout: function () { return 1; }, clearTimeout() {}, Image: function () {}, Date: Date, navigator: {}
    };
    sb.window = sb; sb.Telegram = { WebApp: {} };
    const cx = vm.createContext(sb);
    require('./_regras-tempo').injetarRegrasTempo(cx);
    ORDEM.forEach(function (f) {
      if (f[0] === 'objetivos.js') {
        vm.runInContext('var __grav = 0, __sons = [], __hoje = "' + DIA + '", __barra = 0; saveState = function () { __grav++; }; updateStatsDisplays = function () { __barra++; };' +
          ' function tocarSom(n) { __sons.push(n); } function vibrar() {} function atualizarDialogo() {} function applyTranslations() {} function voltarEcraAnterior() {}' +
          ' function diaLisboaDeHoje() { return __hoje; } randInt = function (a, b) { return a; };' +
          ' function festaAtual() { return null; } function festaTemTarefaPorFazerHoje() { return false; } function tempoAtual() { return { disponivel: false }; }' +
          ' function jaFezTarefaTempoHoje() { return true; } function vigiarSinalAgora() { return null; } function vigiarJaFezHoje() { return true; }' +
          ' function estacaoAtual() { return "outono"; } var VINHA_BONUS_ESTACAO = {}; var RESIDUOS_POR_COMPOSTAGEM = 3; function formatarTempoVinha(ms) { return ""; } function tocarSomDaAcao() {}' +
          ' function vitoriasProtegerComPremioRestantesHoje() { return 2; } function entradasBloqueadas() { return [1]; } function alambiquePodeDestilar() { return true; } function renderAdega() {}' +
          ' var VISITAS_PARAMETROS_TESTE = ["visita", "dias", "festa"]; function visitaEmModoTeste() { var p = new URLSearchParams(location.search); return VISITAS_PARAMETROS_TESTE.some(function (k) { return p.has(k); }); }', cx);
      }
      // Por omissão o ficheiro de rimas é simulado VAZIO (as regras testam-se com rimas de teste); com { real: true } carrega o dados/rimas.js verdadeiro.
      vm.runInContext(f[0] === 'rimas.js' && !o.real ? '' : fontes[f[0]], cx, { filename: f[1] });
    });
    vm.runInContext('renderColecaoDesenhar = function () {}; function atualizarResumoQuinta() {}', cx);
    const g = { cx: cx, avisos: avisos, el: el };
    g.ev = function (c) { return vm.runInContext(c, cx); };
    g.json = function (c) { return JSON.parse(vm.runInContext('JSON.stringify(' + c + ')', cx)); };
    g.rimas = function (n, extra) { for (let i = 1; i <= n; i++) g.ev('dadosAcrescentar("rimas", ' + J(umaRima(i, extra)) + ')'); };
    g.nivel = function (n, extra) {
      g.ev('state = defaultState(); state.reputacao = ' + REP[n] + '; state.niveis.nivelMostrado = ' + n + '; state.acesso.jogadorAntigo = ' + (extra && extra.antigo ? 'true' : 'false') + ';' +
        ' state.objetivos.dia = __hoje; state.objetivos.lista = ' + J((extra && extra.lista) || []) + '; state.objetivos.bonusDiaDado = false; __grav = 0; __sons = [];');
    };
    g.entrar = function () { g.ev('renderRima()'); return el('rima-container').innerHTML; };
    g.html = function () { return el('rima-container').innerHTML; };
    g.obj = function (id) { return g.json('state.objetivos.lista.filter(function (o) { return o.id === ' + J(id) + '; })[0] || null'); };
    g.elegivel = function () { return g.ev('OBJETIVOS_POOL_B.some(function (o) { return o.id === "rima_jogar" && o.elegivel(); })'); };
    // Joga a ronda toda: acerta os primeiros `certas` versos. Devolve a ordem (posições da certa) para comparar.
    g.jogar = function (certas) {
      g.ev('rimaComecarClique()');
      for (let i = 0; i < 3; i++) {
        const pos = g.ev('rimaJogo.sessao.rondas[' + i + '].opcoes.indexOf("certa")');
        const outra = pos === 0 ? 1 : 0;
        g.ev('rimaEscolherClique(' + (i < certas ? pos : outra) + ')');
        g.ev('rimaSeguinteClique()');
      }
      return g.html();
    };
    return g;
  }
  const tem = function (h, s) { return h.indexOf(s) !== -1; };
  const PT = function (k) { return abrir().ev('t(' + J(k) + ')'); };

  // ---------------------------------------------------------------- (a) ficheiro vazio
  {
    const g = abrir();
    ok(g.ev('RIMAS.length') === 0, '(a) dados/rimas.js está vazio');
    g.nivel(20);
    ok(g.ev('rimaDisponivel(state)') === false, '(a) nível 20 sem rimas: escondido');
    ok(g.ev('rimaPodeJogar(state, "' + DIA + '", false).motivo') === 'sem_rimas', '(a) motivo «sem_rimas»');
    ok(g.ev('rimaRondasDoDia("' + DIA + '").length') === 0, '(a) sem rondas');
    ok(g.ev('rimaBotaoEstado()') === 'escondido', '(a) o botão está escondido');
    ok(g.elegivel() === false, '(a) «rima_jogar» fora do sorteio');
    g.entrar(); ok(!tem(g.html(), 'rimaComecarClique') && !tem(g.html(), 'rimaApresentarClique'), '(a) o ecrã não mostra jogo nem apresentação');
    ok(g.ev('OBJETIVOS_POOL_B.some(function (o) { return o.id === "rima_jogar"; })') === true, '(a) «rima_jogar» existe no grupo B');
    ok(g.json('OBJETIVOS_ALVO_MAXIMO_POR_EVENTO.rima_jogar') === 1, '(a) alvo máximo 1');
  }

  // ---------------------------------------------------------------- (b) abertura
  {
    const g = abrir(); g.rimas(2); g.nivel(20);
    ok(g.ev('rimaDisponivel(state)') === false, '(b) 2 rimas: escondido');
    const h = abrir(); h.rimas(3);
    h.nivel(19); ok(h.ev('rimaDisponivel(state)') === false && h.elegivel() === false, '(b) nível 19: escondido e fora do sorteio');
    h.nivel(20); ok(h.ev('rimaDisponivel(state)') === true && h.elegivel() === true, '(b) nível 20 com 3 rimas: aparece e entra no sorteio');
    h.nivel(20, { antigo: true }); ok(h.ev('rimaDisponivel(state)') === true, '(b) jogador antigo no nível 20: aparece');
    h.nivel(19, { antigo: true }); ok(h.ev('rimaDisponivel(state)') === false, '(b) jogador antigo abaixo do 20: escondido');
    h.nivel(20); h.ev('state.rima.ultimoDia = __hoje'); ok(h.elegivel() === false, '(b) já rimou hoje: «rima_jogar» fora do sorteio');
  }

  // ---------------------------------------------------------------- (c) a ronda
  {
    const g = abrir(); g.rimas(4);
    g.nivel(20, { lista: LISTA });
    let h = g.entrar();
    ok(tem(h, 'rimaApresentarClique') && tem(h, PT('rima.introOk')) && !tem(h, 'rimaComecarClique'), '(c) 1.ª abertura: a apresentação');
    ok(!/Mestre|\bbot\b|\bIA\b/.test(PT('rima.intro')) && tem(PT('rima.intro'), 'YoshiCat') && tem(PT('rima.intro'), 'Chizo'), '(c) a apresentação fala do YoshiCat e do Chizo');
    g.ev('rimaApresentarClique()');
    ok(g.ev('__grav') === 1 && g.ev('state.rima.apresentado') === true, '(c) a apresentação grava uma vez');
    h = g.html(); ok(tem(h, 'rimaComecarClique') && !tem(h, 'rimaApresentarClique') && tem(h, PT('rima.btn')), '(c) depois: o botão «' + PT('rima.btn') + '»');
    g.entrar(); ok(!tem(g.html(), 'rimaApresentarClique'), '(c) a apresentação não volta');
    g.ev('__grav = 0');
    g.ev("rimaComecarClique()");
    ok(g.ev('__grav') === 1 && g.ev('state.rima.ultimoDia') === DIA, '(c) começar grava ultimoDia logo, uma vez');
    ok(g.obj('rima_jogar').cumprido === false, '(c) começar não conta para o objetivo');
    h = g.html();
    ok(tem(h, 'Linha um') && tem(h, 'rima-lacuna') && (h.match(/class="btn-pill rima-opcao"/g) || []).length === 3, '(c) o verso com lacuna e 3 palavras');
    ok(tem(h, 'Chizo'), '(c) o Chizo fala');
    // errar o 1.º com a «do Fygmo»
    const fyg = g.ev('rimaJogo.sessao.rondas[0].opcoes.indexOf("fygmo")');
    g.ev('rimaEscolherClique(' + fyg + ')');
    h = g.html();
    ok(tem(h, PT('rima.fygmo')) && tem(h, 'rima-palavra') && g.ev('__sons.length') === 0, '(c) palavra do Fygmo: mensagem do Fygmo, sem som');
    g.ev('rimaEscolherClique(0)'); ok(g.ev('rimaJogo.escolhas.length') === 1 && g.ev('rimaJogo.escolhas[0]') === fyg, '(c) a resposta não muda');
    g.ev('rimaSeguinteClique()');
    const pos2 = g.ev('rimaJogo.sessao.rondas[1].opcoes.indexOf("certa")');
    g.ev('rimaEscolherClique(' + pos2 + ')');
    ok(tem(g.html(), PT('rima.certo')) && g.json('__sons')[0] === 'objetivoCumprido', '(c) certa: mensagem certa e som já existente');
    g.ev('rimaSeguinteClique()');
    const nor = g.ev('rimaJogo.sessao.rondas[2].opcoes.indexOf("normal")');
    g.ev('rimaEscolherClique(' + nor + ')');
    ok(tem(g.html(), PT('rima.errado')) && tem(g.html(), PT('rima.verResultado')), '(c) errada normal: mensagem e «Ver resultado» no último');
    ok(g.ev('__grav') === 1 && g.obj('rima_jogar').cumprido === false, '(c) durante a ronda não grava mais nem cumpre o objetivo');
    const rep0 = g.ev('state.reputacao');
    g.ev('rimaSeguinteClique()');
    h = g.html();
    ok(tem(h, PT('rima.resultado').replace('{n}', '1')), '(c) mostra «Acertaste 1 de 3»');
    ok(g.obj('rima_jogar').cumprido === true && g.ev('state.reputacao') === rep0 + 2, '(c) o objetivo marca-se ao acabar (+2 Reputação)');
    ok(g.ev('state.rima.dias') === 1 && g.ev('state.rima.acertos') === 1, '(c) 1 dia e 1 acerto no contador');
    ok(g.ev('__grav') === 3, '(c) gravações: 1 ao começar e 2 ao acabar (o objetivo grava e a ronda grava)');
    const gravadas = g.ev('__grav');
    g.ev('rimaSeguinteClique()'); g.ev('rimaEscolherClique(0)');
    ok(g.ev('__grav') === gravadas && g.ev('state.rima.dias') === 1 && g.ev('state.rima.acertos') === 1 && g.ev('state.reputacao') === rep0 + 2, '(c) tocar outra vez no fim não conta nem grava');
    g.entrar();
    ok(g.ev('rimaBotaoEstado()') === 'ja_hoje' && /rima-botao" disabled/.test(g.html()) && tem(g.html(), PT('rima.jaHoje')), '(c) volta ao ecrã: «' + PT('rima.jaHoje') + '», apagado');
    ok(g.ev('rimaComecar(state, "' + DIA + '", false).ok') === false, '(c) uma só ronda por dia');
    ok(g.ev('state.reputacao') === rep0 + 2, '(c) sem prémio extra');
    g.ev('__hoje = "2026-10-11"'); g.ev('rimaJogo = null');
    ok(g.ev('rimaPodeJogar(state, __hoje, false).ok') === true, '(c) no dia seguinte pode outra vez');
    // 3 certas
    const g3 = abrir(); g3.rimas(4); g3.nivel(20, { lista: LISTA });
    g3.ev('state.rima.apresentado = true'); g3.entrar(); g3.jogar(3);
    ok(g3.ev('state.rima.acertos') === 3 && tem(g3.html(), PT('rima.resultado').replace('{n}', '3')), '(c) 3 certas: contador a 3');
    const g0 = abrir(); g0.rimas(4); g0.nivel(20, { lista: LISTA });
    g0.ev('state.rima.apresentado = true'); g0.entrar(); g0.jogar(0);
    ok(g0.ev('state.rima.acertos') === 0 && g0.ev('state.rima.dias') === 1 && g0.obj('rima_jogar').cumprido === true, '(c) 0 certas: conta o dia e o objetivo na mesma');
  }

  // ---------------------------------------------------------------- (d) a ordem
  {
    const g = abrir(); g.rimas(6);
    const vistas = {}; let diasComOrdensDiferentes = 0;
    for (let d = 1; d <= 20; d++) {
      const dia = '2026-11-' + String(d).padStart(2, '0');
      const r = g.json('rimaRondasDoDia("' + dia + '")');
      ok(r.length === 3 && new Set(r.map(function (x) { return x.id; })).size === 3, '(d) ' + dia + ': 3 rimas diferentes');
      r.forEach(function (x) {
        ok(x.opcoes.slice().sort().join() === 'certa,fygmo,normal', '(d) as 3 palavras em cada verso');
        vistas[x.opcoes.join()] = true;
      });
      if (new Set(r.map(function (x) { return x.opcoes.join(); })).size > 1) diasComOrdensDiferentes++;
      ok(J(r) === J(g.json('rimaRondasDoDia("' + dia + '")')), '(d) o mesmo dia dá sempre o mesmo');
    }
    ok(Object.keys(vistas).length >= 4, '(d) a ordem das opções varia (viram-se ' + Object.keys(vistas).length + ' ordens)');
    ok(diasComOrdensDiferentes >= 5, '(d) a ordem muda de verso para verso');
    ok(g.ev('rimaRondasDoDia("lixo").length') === 0 && g.ev('rimaRondasDoDia(null).length') === 0, '(d) dia inválido: sem rondas');
    ok(!/Math\.random/.test(fontes['rima.js'].replace(/\/\/.*$/gm, '')) && !/Math\.random/.test(fontes['rima-jogo.js'].replace(/\/\/.*$/gm, '')), '(d) sem Math.random');
  }

  // ---------------------------------------------------------------- (e) saves antigos e nuvem
  {
    const g = abrir(); g.rimas(3);
    g.nivel(20); g.ev('delete state.rima');
    ok(g.json('rimaEstado(state)').dias === 0 && g.ev('rimaPodeJogar(state, "' + DIA + '", false).ok') === true, '(e) save sem «rima»: lê-se (0 dias, pode jogar)');
    [null, 5, 'x', [], { ultimoDia: 'lixo', dias: -3, acertos: 'a', apresentado: 'sim' }, { ultimoDia: '2026-13-45', dias: 1.5 }].forEach(function (v, i) {
      g.nivel(20); g.ev('state.rima = ' + J(v));
      const e = g.json('rimaNormalizar(state.rima)');
      ok(e.ultimoDia === null && e.dias === 0 && e.acertos === 0 && e.apresentado === false, '(e) save com «rima» estranha #' + i + ': normaliza');
      ok(g.ev('rimaPodeJogar(state, "' + DIA + '", false).ok') === true, '(e) estranha #' + i + ': pode jogar');
    });
    g.nivel(20); g.ev('state.rima = { ultimoDia: "2026-10-12", dias: 4, acertos: 7, apresentado: true }');
    ok(g.ev('rimaPodeJogar(state, "' + DIA + '", false).motivo') === 'ja_hoje', '(e) dia guardado à frente conta como hoje');
    ok(g.json('defaultState().rima').dias === 0, '(e) defaultState tem «rima»');
    ok(/'rima'/.test(LER('js/nuvem.js')) && /nuvemLevesRima/.test(LER('js/nuvem.js')), '(e) a nuvem junta a «rima»');
    // rimaTerminar recusa o que não deve
    g.nivel(20); const r = g.ev('rimaComecar(state, "' + DIA + '", false)');
    ok(r.ok === true, '(e) começar devolve ok');
    g.ev('var __s = rimaComecar(defaultState(), "' + DIA + '", false).sessao;'); // estado novo: não afeta o de cima
    ok(g.ev('rimaTerminar(state, null, [0,0,0]).ok') === false && g.ev('rimaTerminar(state, { dia: "2026-01-01", rondas: rimaRondasDoDia("' + DIA + '"), paga: false }, [0,0,0]).motivo') === 'outro_dia', '(e) rimaTerminar recusa sessão nula ou de outro dia');
    ok(g.ev('rimaTerminar(state, { dia: "' + DIA + '", rondas: rimaRondasDoDia("' + DIA + '"), paga: false }, [0,1]).ok') === false, '(e) rimaTerminar recusa respostas incompletas');
    ok(g.ev('rimaTerminar(state, { dia: "' + DIA + '", rondas: rimaRondasDoDia("' + DIA + '"), paga: true }, [0,1,2]).ok') === false, '(e) rimaTerminar recusa sessão já paga');
  }

  // ---------------------------------------------------------------- (f) o validador
  {
    const g = abrir();
    const aceita = function (e) { return g.ev('dadosAcrescentar("rimas", ' + J(e) + ')'); };
    const troca = function (n, f) { const e = umaRima(n); f(e); return e; };
    ok(aceita(umaRima(1)) === true && g.ev('RIMAS.length') === 1, '(f) uma entrada boa entra');
    ok(aceita(umaRima(2, { fr: { linha1: 'Un', linha2: 'Deux ___ fin', certa: 'a', erradas: ['b', 'c'] } })) === true, '(f) com o fr opcional entra');
    const n0 = g.ev('RIMAS.length');
    const ms = [
      ['id repetido', umaRima(1)],
      ['id com maiúsculas', Object.assign(umaRima(3), { id: 'Teste_3' })],
      ['sem id', Object.assign(umaRima(3), { id: '' })],
      ['sem ___', troca(3, function (e) { e.pt.linha2 = 'sem espaço'; })],
      ['dois ___', troca(3, function (e) { e.en.linha2 = 'um ___ e outro ___'; })],
      ['___ na linha 1', troca(3, function (e) { e.es.linha1 = 'aqui ___'; })],
      ['palavras iguais', troca(3, function (e) { e.pt.erradas[0] = e.pt.certa; })],
      ['palavras iguais (maiúsculas)', troca(3, function (e) { e.pt.erradas[1] = e.pt.certa.toUpperCase(); })],
      ['as 2 erradas iguais', troca(3, function (e) { e.en.erradas[1] = e.en.erradas[0]; })],
      ['< no texto', troca(3, function (e) { e.pt.linha1 = 'a <b> c'; })],
      ['> no texto', troca(3, function (e) { e.es.certa = 'x>y'; })],
      ['& no texto', troca(3, function (e) { e.en.erradas[0] = 'a&b'; })],
      ['falta o pt', troca(3, function (e) { delete e.pt; })],
      ['falta o en', troca(3, function (e) { delete e.en; })],
      ['falta o es', troca(3, function (e) { delete e.es; })],
      ['fr mal feito', Object.assign(umaRima(3), { fr: { linha1: 'x', linha2: 'sem lacuna', certa: 'a', erradas: ['b', 'c'] } })],
      ['só 1 errada', troca(3, function (e) { e.pt.erradas = ['x']; })],
      ['3 erradas', troca(3, function (e) { e.pt.erradas = ['x', 'y', 'z']; })],
      ['palavra com espaço', troca(3, function (e) { e.pt.certa = 'duas palavras'; })],
      ['palavra vazia', troca(3, function (e) { e.pt.erradas[0] = ''; })],
      ['linha vazia', troca(3, function (e) { e.pt.linha1 = '   '; })],
      ['sem erradas', troca(3, function (e) { delete e.pt.erradas; })],
      ['não é objeto', 'texto']
    ];
    ms.forEach(function (m) { ok(aceita(m[1]) === false, '(f) recusa: ' + m[0]); });
    ok(g.ev('RIMAS.length') === n0, '(f) as recusadas não entram');
    ok(g.avisos.length >= ms.length, '(f) cada recusa avisa');
    ok(g.ev('RIMAS[0].pt.erradas.length') === 2 && g.ev('RIMAS[1].fr.certa') === 'a', '(f) a rima guarda as erradas e o fr');
    ok(g.ev('rimaTextoDaRima(RIMAS[0], "fr").linha1') === g.ev('RIMAS[0].pt.linha1'), '(f) sem fr, cai para o português');
    ok(g.ev('DADOS_TIPOS.indexOf("rimas") !== -1'), '(f) «rimas» é um tipo de dados');
  }

  // ---------------------------------------------------------------- (g) modo de teste
  {
    const g = abrir({ search: '?rima=1' }); g.rimas(3);
    g.nivel(20, { lista: LISTA });
    let h = g.entrar();
    ok(tem(h, 'rimaComecarClique') && !tem(h, 'rimaApresentarClique'), '(g) ?rima=1: salta a apresentação');
    g.jogar(3);
    ok(g.ev('__grav') === 0 && g.ev('state.rima.ultimoDia') === null && g.ev('state.rima.dias') === 0 && g.obj('rima_jogar').cumprido === false, '(g) o modo de teste não grava nem conta');
    ok(tem(g.html(), PT('rima.resultado').replace('{n}', '3')) && tem(g.html(), PT('rima.teste')), '(g) mas mostra o resultado e a nota de teste');
    g.entrar(); ok(g.ev('rimaBotaoEstado()') === 'pode', '(g) pode repetir em teste');
    const a = abrir({ search: '?rima=1' }); a.rimas(3); a.nivel(19);
    ok(a.ev('rimaBotaoEstado()') === 'escondido', '(g) abaixo do nível 20 nem em teste aparece');
    const b = abrir({ search: '?visita=x' }); b.rimas(3); b.nivel(20);
    ok(b.ev('rimaModoTeste()') === true, '(g) o modo de teste geral também conta');
  }

  // ---------------------------------------------------------------- (h) textos e ligações
  {
    const g = abrir();
    const chaves = ['objetivo.rima_jogar', 'explorar.sitio.rima', 'rima.title', 'rima.btn', 'rima.jaHoje', 'rima.desc', 'rima.dias', 'rima.verso', 'rima.pergunta', 'rima.certo',
      'rima.errado', 'rima.fygmo', 'rima.palavraCerta', 'rima.seguinte', 'rima.verResultado', 'rima.resultado', 'rima.teste', 'rima.fala0', 'rima.fala1', 'rima.fala3', 'rima.intro', 'rima.introOk'];
    ['pt', 'en', 'es', 'fr'].forEach(function (l) {
      chaves.forEach(function (k) {
        const v = g.ev('(function () { var l = currentLang; currentLang = ' + J(l) + '; var r = t(' + J(k) + '); currentLang = l; return r; })()');
        ok(typeof v === 'string' && v !== '' && v !== k, '(h) ' + l + ': falta o texto «' + k + '»');
        ok(!/\bMestre\b|\bbot\b|\bIA\b|\bAI\b/.test(v), '(h) ' + l + ': «' + k + '» tem palavra proibida');
        if (l !== 'pt') ok(l === 'fr' || v.indexOf('{') !== -1 || v !== g.ev('t(' + J(k) + ')') || /^[A-Za-zÀ-ÿ ]{0,4}$/.test(v), '(h) ' + l + ': «' + k + '» igual ao português');
      });
    });
    ok(!/Fygmo2/.test(['pt', 'en', 'es'].map(function (l) { return chaves.map(function (k) { return g.ev('(function () { var l = currentLang; currentLang = ' + J(l) + '; var r = t(' + J(k) + '); currentLang = l; return r; })()'); }).join(' '); }).join(' ')), '(h) nenhum texto diz «Fygmo2»');
    ok(/id="screen-rima"/.test(fontes['index.html']) && /id="rima-container"/.test(fontes['index.html']), '(h) o index tem o ecrã');
    const ix = fontes['index.html'];
    const pos = function (f) { return ix.indexOf('<script src="' + f + '?v='); };
    ok(pos('js/rima.js') !== -1 && pos('js/rima.js') > pos('js/prova.js') && pos('js/rima.js') < pos('js/dados.js') && pos('dados/rimas.js') > pos('js/dados.js') && pos('js/rima-jogo.js') > pos('dados/rimas.js'), '(h) ordem dos scripts: rima.js antes de dados.js, dados/rimas.js depois, rima-jogo.js no fim');
    ok(/js\/rima\.js\?v=\d+/.test(ix) && /dados\/rimas\.js\?v=\d+/.test(ix) && /js\/rima-jogo\.js\?v=\d+/.test(ix), '(h) os scripts novos têm ?v=');
    ok(/casa_bocage\.jpg/.test(LER('js/main.js')) && /rima: \{ src: 'assets\/ecras\/casa_bocage\.jpg'/.test(LER('js/main.js')), '(h) o fundo é o da Casa Bocage');
    ok(/screen === 'rima'/.test(LER('js/main.js')) && /rima: 'explorar'/.test(LER('js/main.js')), '(h) o goTo e a barra de baixo conhecem o ecrã');
    ok(/id: 'rima'/.test(LER('js/explorar.js')) && /rimaDisponivel/.test(LER('js/explorar.js')), '(h) o Explorar tem o cartão, escondido sem rimas');
    const ids = (LER('dados/rimas.js').match(/dadosAcrescentar\('rimas', \{ id: '([a-z0-9_]+)'/g) || []).map(function (x) { return x.replace(/^.*id: '|'$/g, ''); });
    const pub = JSON.parse(LER('dados/ids-publicados.json')).rimas;
    ok(ids.length === 12 && new Set(ids).size === 12 && ids.every(function (x) { return pub.indexOf(x) !== -1; }) && pub.length >= ids.length, '(h) as 12 rimas de dados/rimas.js estão todas em ids-publicados.json');
    ok(/LINGUA_FR_ATIVA\s*=\s*false/.test(LER('js/i18n.js')) || !/LINGUA_FR_ATIVA\s*=\s*true/.test(LER('js/i18n.js')), '(h) o francês continua desligado');
  }
  // ---------------------------------------------------------------- (i) as 12 rimas verdadeiras de dados/rimas.js
  {
    const g = abrir({ real: true });
    ok(g.ev('RIMAS.length') === 12 && g.avisos.length === 0, '(i) as 12 rimas entram todas, sem avisos (entraram ' + g.ev('RIMAS.length') + ')');
    ok(g.json('RIMAS').every(function (r) { return !!r.fr && ['pt', 'en', 'es', 'fr'].every(function (l) { return r[l].erradas.length === 2 && r[l].linha2.split('___').length === 2; }); }), '(i) todas têm as 4 línguas, 2 erradas e um só ___');
    g.nivel(19); ok(g.ev('rimaDisponivel(state)') === false && g.elegivel() === false, '(i) nível 19: escondido e sem objetivo');
    g.nivel(20); ok(g.ev('rimaDisponivel(state)') === true && g.elegivel() === true && g.ev('rimaBotaoEstado()') === 'pode', '(i) nível 20: o mini-jogo aparece e o objetivo entra no sorteio');
    g.nivel(20, { lista: LISTA }); g.ev('state.rima.apresentado = true'); g.entrar(); g.jogar(3);
    ok(g.ev('state.rima.acertos') === 3 && g.obj('rima_jogar').cumprido === true, '(i) uma ronda com as rimas verdadeiras corre até ao fim');
    // Em todas as línguas e para todos os dias de um ano, a ronda tem 3 rimas diferentes e as 3 palavras.
    for (let d = 0; d < 366; d++) {
      const dia = new Date(Date.UTC(2026, 0, 1 + d)).toISOString().slice(0, 10);
      const r = g.json('rimaRondasDoDia("' + dia + '")');
      if (r.length !== 3 || new Set(r.map(function (x) { return x.id; })).size !== 3) { ok(false, '(i) ' + dia + ': ronda inválida'); break; }
    }
  }
  return falhas;
}

function mutar(f, de, para) {
  const c = Object.assign({}, FONTES);
  if (c[f].indexOf(de) === -1) { console.log('FALHA: mutação impossível (texto não encontrado em ' + f + '): ' + de.slice(0, 70)); return null; }
  c[f] = c[f].split(de).join(para);
  return c;
}
if (process.env.DBG) { process.env.DBG = ""; }
const falhas = suite(FONTES);
let impossiveis = 0;
const MUTACOES = [
  ['abre abaixo do nível 20', 'rima.js', 'rimaNivel(estado) >= RIMA_NIVEL_MINIMO', 'rimaNivel(estado) >= 19'],
  ['abre com 2 rimas', 'rima.js', 'RIMAS.length >= RIMA_MINIMO_DE_RIMAS;', 'RIMAS.length >= 2;'],
  ['abre sem rimas', 'rima.js', 'RIMAS.length >= RIMA_MINIMO_DE_RIMAS;', 'true;'],
  ['não grava o dia ao começar', 'rima.js', 'rimaEstado(estado).ultimoDia = dia;', ''],
  ['a ordem não varia', 'rima.js', 'rimaOrdemDasOpcoes(dia, rima.id)', 'RIMA_OPCOES.slice()'],
  ['o objetivo conta ao começar', 'rima-jogo.js', "        saveState(state);\n        if (typeof atualizarResumoQuinta === 'function') atualizarResumoQuinta();\n        rimaJogo =", "        saveState(state); marcarObjetivoCumprido('rima_jogar');\n        rimaJogo ="],
  ['o objetivo nunca conta', 'rima-jogo.js', "marcarObjetivoCumprido('rima_jogar');\n    saveState(state);", 'saveState(state);'],
  ['grava duas vezes no fim', 'rima-jogo.js', '    saveState(state);\n    if (typeof updateStatsDisplays', '    saveState(state); saveState(state);\n    if (typeof updateStatsDisplays'],
  ['a resposta muda', 'rima-jogo.js', '|| j.revelada || !Number.isInteger', '|| !Number.isInteger'],
  ['o modo de teste grava', 'rima-jogo.js', '    if (rimaModoTeste()) {\n      if (rimaBotaoEstado()', '    if (false) {\n      if (rimaBotaoEstado()'],
  ['som ao errar', 'rima-jogo.js', '    if (rimaVerificar(j.sessao, j.indice, escolha)) {', '    if (true) {'],
  ['o «já rimaste» não se apaga', 'rima-jogo.js', "  if (p.motivo === 'ja_hoje') return rimaModoTeste() ? 'pode' : 'ja_hoje';", "  if (p.motivo === 'ja_hoje') return 'pode';"],
  ['a apresentação nunca grava', 'rima-jogo.js', '    rimaEstado(state).apresentado = true;\n', ''],
  ['Math.random', 'rima-jogo.js', '    j.escolhas[j.indice] = escolha;', '    j.escolhas[j.indice] = escolha; Math.random();'],
  ['o objetivo sai mesmo sem rimas', 'objetivos.js', "rimaPodeJogar(state, diaLisboaDeHoje(), false).ok", 'true'],
  ['o validador aceita sem ___', 'dados.js', "if (r.linha2.split(DADOS_RIMA_BRANCO).length !== 2) return", "if (false) return"],
  ['o validador aceita palavras iguais', 'dados.js', 'if (new Set(chaves).size !== 3) return', 'if (false) return'],
  ['o validador aceita < > &', 'dados.js', "if (/[<>&]/.test(todos)) return 'o texto em ' + l", "if (false) return 'o texto em ' + l"],
  ['o validador aceita palavras com espaços', 'dados.js', "|| /\\s/.test(palavras[i])) return", '|| false) return'],
  ['o validador aceita o ___ na linha 1', 'dados.js', "if (r.linha1.indexOf(DADOS_RIMA_BRANCO) !== -1) return", 'if (false) return'],
  ['um texto em falta em ES', 'i18n.js', "    'rima.seguinte': 'Siguiente',\n", ''],
  ['«Mestre» num texto', 'i18n.js', "    'rima.btn': 'Jogar a Rima do dia',", "    'rima.btn': 'Jogar a Rima do dia com o Mestre',"],
  ['sem o ecrã no index', 'index.html', '<div id="screen-rima"', '<div id="screen-rimax"'],
  ['o script antes dos dados', 'index.html', '<script src="dados/rimas.js?v=', '<script src="dados/rimas-x.js?v=']
];
if (!process.env.SO_SUITE) MUTACOES.forEach(function (m) {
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
