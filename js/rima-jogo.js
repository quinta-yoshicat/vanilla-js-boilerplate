// ---------------------------------------------------------------------
// RIMA DO DIA no ecrã (PR 1: vê-se e joga-se, mas só com rimas em dados/rimas.js; nesta PR o ficheiro está vazio e tudo fica escondido).
//
// As regras são as de js/rima.js (rimaPodeJogar, rimaComecar, rimaVerificar, rimaTerminar) e o estado é state.rima (js/state.js). O ecrã
// «rima» abre-se pelo cartão «Rimas na Casa Bocage» do Explorar (EXPLORAR_SITIOS, js/explorar.js), que só aparece com o nível 20+ e
// pelo menos 3 rimas (rimaDisponivel). Fundo: assets/ecras/casa_bocage.jpg (FUNDO_DOS_ECRAS, js/main.js). Sem sons novos.
//
//   - Primeira abertura: um texto curto de apresentação (o YoshiCat e o Chizo, na Casa Bocage, a brincar às rimas) e «Vamos rimar»;
//     grava state.rima.apresentado = true (um saveState). Em modo de teste não grava.
//   - Antes de jogar: a descrição e o botão (ou «Já rimaste hoje», apagado). Modo de teste (?rima=1 ou o modo de teste geral): deixa
//     jogar sempre, mas NUNCA grava nem conta para o objetivo.
//   - Começar: rimaComecar() grava ultimoDia LOGO (um saveState). A sessão fica só em memória (rimaJogo): ao sair do ecrã e voltar no mesmo
//     dia sem fechar a app, retoma-se a mesma; fechar a app perde a ronda do dia, sem castigo.
//   - Cada verso: as 2 linhas (a segunda com o espaço em branco) e 3 palavras, na ordem que rimaRondasDoDia deu (a ordem muda de verso
//     para verso e de dia para dia). Depois de escolher: certo, errado normal ou «do Fygmo II», cada um com a sua mensagem leve (o Chizo
//     ou o Fygmo II reagem), a linha completa com a palavra certa, e «Seguinte» (ou «Ver resultado» no último). A resposta não muda e o
//     toque duplo não conta.
//   - Fim: rimaTerminar() soma 1 aos dias e as certas aos acertos (sem prémio próprio); marcarObjetivoCumprido('rima_jogar') conta ao
//     ACABAR (nunca ao começar nem em teste); grava UMA vez. Mostra «Acertaste X de 3» e uma fala.
//   - Acertar toca o som de objetivoCumprido (já existe: como a Prova às cegas); errar não toca nada.
// Sem Math.random: as rondas e a ordem das palavras vêm do dia. Leve: só texto, sem imagens novas.
// ---------------------------------------------------------------------

// A ronda a decorrer (só em memória): { sessao (de rimaComecar), teste, indice (0 a 2), escolhas, revelada, resultado (null ou { certas, pago }) }.
let rimaJogo = null;
let rimaOcupado = false; // trava o toque duplo

function rimaDiaDeHoje() {
  return diaLisboaDeHoje();
}

// Modo de teste: ?rima=1 no endereço, ou o modo de teste geral (?visita=, ?dias=, ...: visitaEmModoTeste).
function rimaModoTeste() {
  try { if (new URLSearchParams(location.search).get('rima') === '1') return true; } catch (e) { /* sem endereço */ }
  return typeof visitaEmModoTeste === 'function' && visitaEmModoTeste() === true;
}

// O que o botão mostra (só lê): 'escondido', 'pode' ou 'ja_hoje'. Em modo de teste não olha para o ultimoDia.
function rimaBotaoEstado() {
  if (!rimaDisponivel(state)) return 'escondido';
  const p = rimaPodeJogar(state, rimaDiaDeHoje(), false);
  if (p.ok) return 'pode';
  if (p.motivo === 'ja_hoje') return rimaModoTeste() ? 'pode' : 'ja_hoje';
  return 'escondido';
}

function rimaEmCurso() {
  return !!rimaJogo;
}

function rimaLingua() {
  return typeof currentLang === 'string' && currentLang ? currentLang : 'pt';
}

function rimaEscapar(x) {
  return typeof escaparHtml === 'function' ? escaparHtml(x) : String(x);
}

// Uma ronda acabada (ou de outro dia) esquece-se ao entrar no ecrã; uma a meio, do mesmo dia, retoma-se.
function rimaAoEntrar() {
  if (rimaJogo && (rimaJogo.resultado || rimaJogo.sessao.dia !== rimaDiaDeHoje())) rimaJogo = null;
}

// A cara e o nome de quem fala («Chizo» ou «Fygmo2», as chaves de PERSONAGENS_CARAS em js/personagens.js).
function rimaCabecaHtml(personagem, subtitulo) {
  const cara = typeof caraDoPersonagem === 'function' ? caraDoPersonagem(personagem) : null;
  const nome = typeof nomeVisivelPersonagem === 'function' ? nomeVisivelPersonagem(personagem) : personagem;
  return '<div class="rima-cabeca">' +
    (cara ? '<img class="rima-cara" src="' + cara + '" alt="" width="32" height="32">' : '') +
    '<p><span class="rima-nome">' + rimaEscapar(nome) + '</span>' + (subtitulo ? ' <span class="rima-ronda">· ' + subtitulo + '</span>' : '') + '</p>' +
  '</div>';
}

// O verso: a linha 1 e a linha 2, com o «___» (o espaço em branco) por uma lacuna, ou pela palavra dada.
// Em árabe os nomes latinos (Chizo, Fygmo II…) saem isolados (textoParaMostrar, js/i18n.js); nas outras línguas, tal e qual.
function rimaVersoHtml(texto, palavra) {
  const mostrar = typeof textoParaMostrar === 'function' ? textoParaMostrar : function (x) { return x; };
  const partes = texto.linha2.split('___').map(mostrar);
  const meio = palavra ? '<strong class="rima-palavra">' + rimaEscapar(palavra) + '</strong>' : '<span class="rima-lacuna">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>';
  return '<p class="rima-verso"><span class="rima-linha">' + rimaEscapar(mostrar(texto.linha1)) + '</span><br>' +
    '<span class="rima-linha">' + rimaEscapar(partes[0]) + meio + rimaEscapar(partes[1]) + '</span></p>';
}

// O bloco do jogo a decorrer (verso, resposta revelada ou resultado). Só lê.
function rimaBlocoHtml() {
  const j = rimaJogo;
  if (j.resultado) {
    const r = j.resultado;
    const fala = t(r.certas === RIMA_RONDAS ? 'rima.fala3' : (r.certas > 0 ? 'rima.fala1' : 'rima.fala0'));
    return '<div class="rima-bloco rima-fim">' + rimaCabecaHtml(r.certas === RIMA_RONDAS || r.certas === 0 ? 'Fygmo2' : 'Chizo', '') +
      '<p class="rima-veredicto">' + t('rima.resultado').replace('{n}', r.certas) + '</p>' +
      (j.teste ? '<p class="rima-nota">' + t('rima.teste') + '</p>' : '') +
      '<p class="rima-fala">«' + fala + '»</p>' +
    '</div>';
  }
  const ronda = j.sessao.rondas[j.indice];
  const rima = RIMAS.filter(function (x) { return x.id === ronda.id; })[0];
  const texto = rimaTextoDaRima(rima, rimaLingua());
  const palavras = rimaPalavrasDaRonda(ronda, rimaLingua());
  if (!texto || palavras.length !== RIMA_OPCOES.length) return '<div class="rima-bloco"></div>';
  const subtitulo = t('rima.verso').replace('{n}', j.indice + 1);
  if (!j.revelada) {
    return '<div class="rima-bloco">' + rimaCabecaHtml('Chizo', subtitulo) + rimaVersoHtml(texto, '') +
      '<div class="rima-opcoes" role="group" aria-label="' + rimaEscapar(t('rima.pergunta')) + '">' +
        palavras.map(function (p, i) {
          return '<button type="button" class="btn-pill rima-opcao" onclick="rimaEscolherClique(' + i + ')"><span>' + rimaEscapar(p.palavra) + '</span></button>';
        }).join('') +
      '</div>' +
    '</div>';
  }
  const escolha = j.escolhas[j.indice];
  const tipo = rimaTipoDaEscolha(j.sessao, j.indice, escolha);
  const certa = palavras.filter(function (p) { return p.tipo === 'certa'; })[0].palavra;
  const chave = tipo === 'certa' ? 'rima.certo' : (tipo === 'fygmo' ? 'rima.fygmo' : 'rima.errado');
  return '<div class="rima-bloco">' + rimaCabecaHtml(tipo === 'fygmo' ? 'Fygmo2' : 'Chizo', subtitulo) + rimaVersoHtml(texto, certa) +
    '<p class="rima-veredicto ' + (tipo === 'certa' ? 'certo' : 'errado') + '">' + t(chave) + '</p>' +
    (tipo === 'certa' ? '' : '<p class="rima-certa">' + t('rima.palavraCerta').replace('{palavra}', rimaEscapar(certa)) + '</p>') +
    '<button type="button" class="btn-pill pill-main rima-seguinte" onclick="rimaSeguinteClique()">' +
      t(j.indice < RIMA_RONDAS - 1 ? 'rima.seguinte' : 'rima.verResultado') + '</button>' +
  '</div>';
}

// O que o ecrã mostra no painel de baixo, pela ordem: a apresentação (1.ª abertura), a ronda a decorrer, ou a descrição e o botão.
function rimaPainelHtml() {
  const voltar = '<button type="button" class="btn-ghost" onclick="voltarEcraAnterior()" data-i18n="nav.voltar"></button>';
  if (rimaJogo) return rimaBlocoHtml() + (rimaJogo.resultado ? voltar : '');
  const estado = rimaBotaoEstado();
  if (estado === 'escondido') return voltar;
  if (!rimaEstado(state).apresentado && !rimaModoTeste()) {
    return '<div class="rima-bloco">' + rimaCabecaHtml('YoshiCat', '') +
      '<p class="rima-intro">' + t('rima.intro') + '</p>' +
      '<button type="button" class="btn-pill pill-main rima-botao" onclick="rimaApresentarClique()">' + t('rima.introOk') + '</button></div>' + voltar;
  }
  const botao = estado === 'ja_hoje'
    ? '<button type="button" class="btn-pill rima-botao" disabled><span>' + t('rima.jaHoje') + '</span></button>'
    : '<button type="button" class="btn-pill pill-main rima-botao" onclick="rimaComecarClique()"><span>' + t('rima.btn') + '</span></button>';
  return '<div class="rima-bloco"><p class="rima-desc">' + t('rima.desc') + '</p></div>' + botao + voltar;
}

function rimaDesenhar() {
  const container = document.getElementById('rima-container');
  if (!container) return;
  const dias = rimaEstado(state).dias;
  container.innerHTML =
    '<div class="topcard">' +
      '<p class="mini-title" data-i18n="rima.title"></p>' +
      '<p class="mini-sub">' + t('rima.dias').replace('{n}', dias) + '</p>' +
    '</div>' +
    '<div class="action-panel rima-painel">' + rimaPainelHtml() + '</div>';
  if (typeof atualizarDialogo === 'function') atualizarDialogo('', '');
  applyTranslations();
}

// Ao entrar no ecrã (ver goTo() em js/main.js).
function renderRima() {
  rimaAoEntrar();
  rimaDesenhar();
}

// Primeira abertura: «Vamos rimar» grava que já viu a apresentação (um saveState).
function rimaApresentarClique() {
  if (rimaOcupado) return;
  rimaOcupado = true;
  try {
    rimaEstado(state).apresentado = true;
    saveState(state);
  } finally {
    rimaOcupado = false;
  }
  rimaDesenhar();
}

// Tocar no botão: começa (grava ultimoDia LOGO, um saveState). Em modo de teste não grava nada.
function rimaComecarClique() {
  if (rimaOcupado || rimaJogo) return;
  rimaOcupado = true;
  try {
    const dia = rimaDiaDeHoje();
    if (rimaModoTeste()) {
      if (rimaBotaoEstado() === 'pode') {
        rimaJogo = { sessao: { dia: dia, rondas: rimaRondasDoDia(dia), paga: false }, teste: true, indice: 0, escolhas: [], revelada: false, resultado: null };
      }
    } else {
      const r = rimaComecar(state, dia, false);
      if (r.ok) {
        saveState(state);
        if (typeof atualizarResumoQuinta === 'function') atualizarResumoQuinta();
        rimaJogo = { sessao: r.sessao, teste: false, indice: 0, escolhas: [], revelada: false, resultado: null };
      }
    }
  } finally {
    rimaOcupado = false;
  }
  rimaDesenhar();
}

// Escolher uma palavra (0 a 2: a posição no ecrã): fica escolhida (não muda) e mostra-se se rimou.
function rimaEscolherClique(escolha) {
  const j = rimaJogo;
  if (rimaOcupado || !j || j.resultado || j.revelada || !Number.isInteger(escolha) || escolha < 0 || escolha >= RIMA_OPCOES.length) return;
  rimaOcupado = true;
  try {
    j.escolhas[j.indice] = escolha;
    j.revelada = true;
    if (rimaVerificar(j.sessao, j.indice, escolha)) {
      if (typeof vibrar === 'function') vibrar('sucesso');
      if (typeof tocarSom === 'function') tocarSom('objetivoCumprido');
    }
  } finally {
    rimaOcupado = false;
  }
  rimaDesenhar();
}

// «Seguinte» / «Ver resultado».
function rimaSeguinteClique() {
  const j = rimaJogo;
  if (rimaOcupado || !j || j.resultado || !j.revelada) return;
  rimaOcupado = true;
  try {
    if (j.indice < RIMA_RONDAS - 1) {
      j.indice++;
      j.revelada = false;
    } else {
      rimaAcabar(j);
    }
  } finally {
    rimaOcupado = false;
  }
  rimaDesenhar();
}

function rimaContarCertas(j) {
  let n = 0;
  for (let i = 0; i < RIMA_RONDAS; i++) if (rimaVerificar(j.sessao, i, j.escolhas[i])) n++;
  return n;
}

// O fim: conta UMA vez (rimaTerminar marca a sessão como paga) e grava UMA vez. Em modo de teste só conta no ecrã.
function rimaAcabar(j) {
  if (j.teste) {
    j.resultado = { certas: rimaContarCertas(j), pago: false };
    return;
  }
  const r = rimaTerminar(state, j.sessao, j.escolhas);
  if (r.ok) {
    // O objetivo do dia «Joga a Rima do dia» (js/objetivos.js) conta ao ACABAR (aqui), nunca ao começar nem em teste.
    if (typeof marcarObjetivoCumprido === 'function') marcarObjetivoCumprido('rima_jogar');
    saveState(state);
    if (typeof updateStatsDisplays === 'function') updateStatsDisplays();
    if (typeof atualizarResumoQuinta === 'function') atualizarResumoQuinta();
    j.resultado = { certas: r.certas, pago: true };
  } else {
    j.resultado = { certas: rimaContarCertas(j), pago: false };
  }
}
