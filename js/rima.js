// ---------------------------------------------------------------------
// RIMA DO DIA (PR 1: o mini-jogo e as regras; as rimas vêm depois, em dados/rimas.js, que nesta PR está VAZIO).
//
// A partir do nível 20 (Moscatel do Poeta, a Casa Bocage), uma vez por dia (dia de Lisboa), há uma ronda de 3 versos. Cada verso mostra
// 2 linhas; a segunda acaba num espaço em branco. O jogador escolhe entre 3 palavras: a que rima, uma errada normal e uma «do Fygmo II»
// (absurda e cómica). Acertar não dá prémio próprio: as respostas certas só somam a state.rima.acertos. Jogar a ronda até ao fim marca
// o objetivo do dia «rima_jogar» (js/objetivos.js, grupo B, +2 de Reputação como os outros), com o mesmo mecanismo do prova_jogar.
//
// Segue o padrão da Prova às cegas (js/prova.js): funções puras quanto ao tempo e ao acaso (o estado, o dia 'AAAA-MM-DD' de Lisboa e o
// modo de teste chegam por argumento; nada de Math.random nem do relógio: tudo sai do dia, com um hash) e nunca gravam (quem chama
// grava). Recusar nunca altera nada. Começar grava LOGO ultimoDia = hoje (as rondas do dia são sempre as mesmas, por isso recomeçar
// seria saber as respostas). O estado é state.rima = { ultimoDia, dias, acertos, apresentado } (js/state.js: rimaNormalizar, rimaEstado)
// e a nuvem junta-o em nuvemJuntarLeves() (js/nuvem.js).
//
// Só existe com pelo menos RIMA_MINIMO_DE_RIMAS rimas em dados/rimas.js (RIMAS, enchida por dadosAcrescentar('rimas', ...), js/dados.js):
// sem elas o mini-jogo está escondido, não há botão nem cartão e nenhum objetivo «rima_jogar» entra no sorteio. O código NÃO verifica se
// uma rima rima (não consegue): quem escreve as rimas e quem as revê é que confere.
// Usa: diaLisboaPartes, diaLisboaEfetivo (js/tempo.js), nivelPelaReputacao (js/niveis.js), rimaNormalizar e rimaEstado (js/state.js).
// ---------------------------------------------------------------------

const RIMA_NIVEL_MINIMO = 20;
const RIMA_RONDAS = 3;
const RIMA_MINIMO_DE_RIMAS = 3;
// Os 3 tipos de palavra de cada verso. A ordem em que aparecem muda de verso para verso (rimaOrdemDasOpcoes).
const RIMA_OPCOES = ['certa', 'normal', 'fygmo'];

// Enchida por dados/rimas.js (ver js/dados.js): { id, pt, en, es [, fr] } com cada língua { linha1, linha2, certa, erradas: [do Fygmo, normal] }.
const RIMAS = [];

// O mesmo tipo de hash de provaHash() (js/prova.js), com sementes próprias.
function rimaHash(semente) {
  let h = 0;
  for (let i = 0; i < semente.length; i++) h = (h * 31 + semente.charCodeAt(i)) >>> 0;
  return h;
}

// O texto de uma rima na língua pedida; sem essa língua (o fr é opcional), o português.
function rimaTextoDaRima(rima, lingua) {
  return (rima && (rima[lingua] || rima.pt)) || null;
}

// A ordem (embaralhada pelo dia e pelo id da rima) em que as 3 palavras aparecem: uma permutação de RIMA_OPCOES.
function rimaOrdemDasOpcoes(dia, id) {
  const livres = RIMA_OPCOES.slice();
  const ordem = [];
  for (let i = 0; i < RIMA_OPCOES.length; i++) {
    ordem.push(livres.splice(rimaHash(dia + '#rima#' + id + '#ordem#' + i) % livres.length, 1)[0]);
  }
  return ordem;
}

// As rondas do dia: [{ ronda (1 a 3), id, opcoes: ['certa'|'normal'|'fygmo' x3, pela ordem em que aparecem] }], com 3 rimas DIFERENTES.
// A rima da ronda r sai das que ainda não saíram, com a semente dia + '#rima#' + r. Sempre as mesmas para o mesmo dia.
// [] se o dia não for válido ou houver menos de RIMA_MINIMO_DE_RIMAS rimas.
function rimaRondasDoDia(dia) {
  if (typeof dia !== 'string' || diaLisboaPartes(dia) === null || RIMAS.length < RIMA_MINIMO_DE_RIMAS) return [];
  const livres = RIMAS.slice();
  const rondas = [];
  for (let r = 1; r <= RIMA_RONDAS; r++) {
    const rima = livres.splice(rimaHash(dia + '#rima#' + r) % livres.length, 1)[0];
    rondas.push({ ronda: r, id: rima.id, opcoes: rimaOrdemDasOpcoes(dia, rima.id) });
  }
  return rondas;
}

function rimaNivel(estado) {
  try { return nivelPelaReputacao(estado.reputacao); } catch (e) { return 0; }
}

// O mini-jogo existe para este jogador? Nível 20 ou mais (pela Reputação: um jogador antigo não o ultrapassa, é conteúdo) e rimas
// suficientes nos dados. Só lê.
function rimaDisponivel(estado) {
  if (!estado || typeof estado !== 'object') return false;
  return rimaNivel(estado) >= RIMA_NIVEL_MINIMO && RIMAS.length >= RIMA_MINIMO_DE_RIMAS;
}

// Pode jogar hoje? Só lê. { ok, motivo }, motivo null | 'modo_teste' | 'dia' | 'nivel' | 'sem_rimas' | 'ja_hoje'.
function rimaPodeJogar(estado, dia, modoTeste) {
  const recusa = function (motivo) { return { ok: false, motivo: motivo }; };
  if (modoTeste === true) return recusa('modo_teste');
  if (!estado || typeof estado !== 'object' || diaLisboaPartes(dia) === null) return recusa('dia');
  if (!(rimaNivel(estado) >= RIMA_NIVEL_MINIMO)) return recusa('nivel');
  if (RIMAS.length < RIMA_MINIMO_DE_RIMAS) return recusa('sem_rimas');
  const p = rimaNormalizar(estado.rima);
  // Uma por dia: com a data do aparelho atrás, o dia guardado (até DIAS_FUTURO_MAXIMO à frente) conta como hoje.
  if (p.ultimoDia !== null && diaLisboaEfetivo(dia, p.ultimoDia) === p.ultimoDia) return recusa('ja_hoje');
  if (rimaRondasDoDia(dia).length !== RIMA_RONDAS) return recusa('sem_rimas');
  return { ok: true, motivo: null };
}

// Começa a ronda de hoje: grava ultimoDia = dia JÁ (antes da 1.ª resposta). Valida antes; se recusar, não altera nada.
// Devolve { ok, motivo, sessao }, sessao = { dia, rondas, paga: false } (só em memória; quem chama guarda-a até ao fim).
function rimaComecar(estado, dia, modoTeste) {
  const p = rimaPodeJogar(estado, dia, modoTeste);
  if (!p.ok) return { ok: false, motivo: p.motivo, sessao: null };
  rimaEstado(estado).ultimoDia = dia;
  return { ok: true, motivo: null, sessao: { dia: dia, rondas: rimaRondasDoDia(dia), paga: false } };
}

// A escolha `escolha` (0 a 2: a posição da palavra no ecrã) da ronda `indice` (0 a 2) está certa? Só lê.
function rimaVerificar(sessao, indice, escolha) {
  if (!sessao || !Array.isArray(sessao.rondas)) return false;
  const r = sessao.rondas[indice];
  return !!r && Number.isInteger(escolha) && r.opcoes[escolha] === 'certa';
}

// Que tipo de palavra era a escolhida ('certa', 'normal' ou 'fygmo'), ou null.
function rimaTipoDaEscolha(sessao, indice, escolha) {
  if (!sessao || !Array.isArray(sessao.rondas)) return null;
  const r = sessao.rondas[indice];
  return r && Number.isInteger(escolha) && r.opcoes[escolha] ? r.opcoes[escolha] : null;
}

// As 3 palavras de uma ronda, na língua pedida, pela ordem em que aparecem: [{ tipo, palavra }]. [] se a rima já não existir.
function rimaPalavrasDaRonda(ronda, lingua) {
  const rima = RIMAS.filter(function (x) { return x.id === ronda.id; })[0];
  const texto = rimaTextoDaRima(rima, lingua);
  if (!texto) return [];
  const porTipo = { certa: texto.certa, fygmo: texto.erradas[0], normal: texto.erradas[1] };
  return ronda.opcoes.map(function (tipo) { return { tipo: tipo, palavra: porTipo[tipo] }; });
}

// Termina a ronda da sessão com as `respostas` (as 3 posições escolhidas, pela ordem das rondas): soma 1 a dias e as certas a acertos, UMA
// vez (sessao.paga). Não dá prémio (o objetivo do dia marca-o quem chama). Só conta uma sessão que tenha começado hoje neste estado
// (ultimoDia === sessao.dia): uma sessão velha ou de outro estado é recusada sem alterar nada. Não grava. { ok, motivo, certas }.
function rimaTerminar(estado, sessao, respostas) {
  const recusa = function (motivo) { return { ok: false, motivo: motivo, certas: 0 }; };
  if (!estado || typeof estado !== 'object' || !sessao || typeof sessao !== 'object' || !Array.isArray(sessao.rondas) || sessao.rondas.length !== RIMA_RONDAS) return recusa('sessao');
  if (sessao.paga === true) return recusa('ja_paga');
  if (!Array.isArray(respostas) || respostas.length !== RIMA_RONDAS || !respostas.every(function (e) { return Number.isInteger(e) && e >= 0 && e < RIMA_OPCOES.length; })) return recusa('respostas');
  const p = rimaNormalizar(estado.rima);
  if (p.ultimoDia !== sessao.dia) return recusa('outro_dia');
  let certas = 0;
  for (let i = 0; i < RIMA_RONDAS; i++) if (rimaVerificar(sessao, i, respostas[i])) certas++;
  const e = rimaEstado(estado);
  e.dias += 1;
  e.acertos += certas;
  sessao.paga = true;
  return { ok: true, motivo: null, certas: certas };
}
