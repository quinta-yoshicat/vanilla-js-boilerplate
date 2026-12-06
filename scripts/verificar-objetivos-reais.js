#!/usr/bin/env node
// O objetivo real de dados/objetivos.js (dia_explorar_2), com o jogo real em vm, simulando um dia:
// 1) entram no jogo com o evento, o alvo e o texto nas 3 línguas (o número do alvo em algarismos, o YoshiCat, sem «Mestre», «bot» nem «IA»);
// 2) entram no sorteio com o mesmo peso que os de código (um bilhete cada) e só quando o evento é possível hoje;
// 3) o contador sobe a cada ação, chega ao alvo e dá +2 de Reputação uma só vez;
// 4) o alvo pedido cabe no máximo do evento e (Explorar) exige entradas por descobrir.
// Os ids vêm do instantâneo dados/ids-publicados.json; nada fica gravado.
//
// Uso: node scripts/verificar-objetivos-reais.js     (JS_DIR=pasta corre sobre outra versão dos js/)
const path = require('path');
const { abrirJogo } = require('./_jogo-vm');
const instantaneo = require('./_ids-publicados');

const JS_DIR = process.env.JS_DIR || path.join(__dirname, '..', 'js');
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

const ESPERADOS = {
  dia_explorar_2: { evento: 'explorar_descobrir', alvo: 2, grupo: 'B' }
};
const IDS = Object.keys(ESPERADOS);

const avisos = [];
const j = abrirJogo({ jsDir: JS_DIR, explorar: true, aoAvisar: function (m) { avisos.push(m); } });
const ev = j.ev;

// ----- 1. O que o jogo carrega -----
ok(avisos.length === 0, 'carregar dados/ não devia avisar nada: ' + avisos);
IDS.forEach(function (id) { ok(instantaneo.ids('objetivos').indexOf(id) !== -1, id + ' devia estar no instantâneo de ids'); });
ok(ev('DADOS_ACRESCENTADOS.objetivos.length') === instantaneo.total('objetivos'), 'os objetivos carregados são os do instantâneo');
IDS.forEach(function (id) {
  const e = ESPERADOS[id];
  const d = ev('objetivoDeDados(' + JSON.stringify(id) + ')');
  ok(d && d.evento === e.evento && d.alvo === e.alvo, id + ': evento e alvo certos');
  ok(ev('OBJETIVOS_POOL_' + e.grupo + '.some(function (o) { return o.id === ' + JSON.stringify(id) + '; })') === true, id + ': na lista do grupo ' + e.grupo);
  ['pt', 'en', 'es'].forEach(function (l) {
    const texto = ev('objetivoEntrada(' + JSON.stringify(id) + ').texto.' + l);
    const numeros = texto.match(/\d+/g) || [];
    ok(numeros.length === 1 && numeros[0] === String(e.alvo), id + ' (' + l + '): o texto traz só o número do alvo (' + e.alvo + '): ' + texto);
    ok(/YoshiCat/.test(texto), id + ' (' + l + '): a personagem é «YoshiCat»');
    ok(!/Yoshi_Cat|Mestre|\bbot\b|\bIA\b|[<>&]/i.test(texto), id + ' (' + l + '): sem «Yoshi_Cat», «Mestre», «bot», «IA» nem < > &');
    ok(texto.length <= 100, id + ' (' + l + '): texto curto (' + texto.length + ')');
  });
});
// Todos os de ESPERADOS existem como objetivos de dados (sem contagem exata: as entradas novas do Mestre são validadas por verificar-dados --estrito).
IDS.forEach(function (id) { ok(ev('OBJETIVOS_POOL_A.concat(OBJETIVOS_POOL_B).filter(function (o) { return o.dados === true && o.id === ' + JSON.stringify(id) + '; }).length') === 1, id + ': devia existir como objetivo de dados'); });
// O alvo cabe no máximo do evento (senão seria impossível).
IDS.forEach(function (id) { ok(ESPERADOS[id].alvo <= ev('objetivoAlvoMaximo(' + JSON.stringify(ESPERADOS[id].evento) + ')'), id + ': o alvo cabe no máximo do evento'); });

// ----- 2. Um dia: a Vinha a crescer, Explorar com entradas por descobrir -----
ev('state.vinha.fase = "crescendo"; state.vinha.pontosCuidado = 0; state.vinha.adubo = 0');
ev('function ecraDesbloqueado() { return true; } function entradasBloqueadas() { return [1, 2, 3]; } function vitoriasProtegerComPremioRestantesHoje() { return 0; }');
const a = ev('OBJETIVOS_POOL_A.filter(function (o) { return o.elegivel(); }).map(function (o) { return o.id; })');
ok(a.join() === 'vinha_ervas,vinha_regar', 'sorteio A: só os de código (nenhum objetivo de dados da Vinha): ' + a);
const b = ev('OBJETIVOS_POOL_B.filter(function (o) { return o.elegivel(); }).map(function (o) { return o.id; })');
ok(b.indexOf('explorar_descobrir') !== -1 && b.indexOf('dia_explorar_2') !== -1, 'sorteio B: Explorar de código e de dados: ' + b);
// Peso igual: percorrendo todos os bilhetes, cada um sai uma vez.
[['A', a], ['B', b]].forEach(function (g) {
  const saidos = [];
  for (let i = 0; i < g[1].length; i++) {
    ev('randInt = function (x, y) { return Math.min(' + i + ', y); }');
    ev('gerarObjetivosDoDia()');
    // O objetivo 1 vem de A; o 2 de B (sem repetir). Lê-se o da lista que se está a contar.
    saidos.push(g[0] === 'A' ? ev('state.objetivos.lista[0].id') : ev('state.objetivos.lista[1].id'));
  }
  if (g[0] === 'A') ok(saidos.join() === g[1].join(), 'A: cada bilhete sai uma vez: ' + saidos);
  else ok(g[1].every(function (id) { return saidos.indexOf(id) !== -1; }), 'B: cada bilhete sai uma vez: ' + saidos);
});
// Sem entradas por descobrir, o de dados de Explorar não entra (nem o de código).
ev('function entradasBloqueadas() { return [1]; }');
ok(ev('objetivoDeDados("dia_explorar_2").elegivel()') === false, 'Explorar com 1 entrada por descobrir: o objetivo de alvo 2 não entra');
ev('function entradasBloqueadas() { return [1, 2, 3]; }');

// ----- 3. O contador chega ao alvo e dá +2 -----
IDS.forEach(function (id) {
  const e = ESPERADOS[id];
  ev('state.objetivos.dia = diaLisboaDeHoje(); state.objetivos.lista = [{ id: ' + JSON.stringify(id) + ', cumprido: false }, { id: "vinha_cavar", cumprido: false }]; state.objetivos.bonusDiaDado = false; state.reputacao = 100');
  for (let i = 1; i <= e.alvo; i++) {
    ev('marcarObjetivoCumprido(' + JSON.stringify(e.evento) + ')');
    const n = ev('state.objetivos.lista[0].n'); const c = ev('state.objetivos.lista[0].cumprido');
    ok(n === i, id + ': depois de ' + i + ' ação(ões) o contador devia ser ' + i + ' (é ' + n + ')');
    ok(c === (i === e.alvo), id + ': ' + (i === e.alvo ? 'cumpre-se ao chegar ao alvo' : 'ainda por cumprir com ' + i));
    ok(ev('state.reputacao') === (i === e.alvo ? 102 : 100), id + ': +2 só no alvo (Reputação ' + ev('state.reputacao') + ')');
  }
  ev('marcarObjetivoCumprido(' + JSON.stringify(e.evento) + ')');
  ok(ev('state.objetivos.lista[0].n') === e.alvo && ev('state.reputacao') === 102, id + ': depois de cumprido não paga outra vez');
});
// Os 3 do dia juntos (este e dois de código): +2 cada, +5 e o selo.
ev('state.objetivos.dia = diaLisboaDeHoje(); state.objetivos.lista = [{ id: "vinha_ervas", cumprido: false }, { id: "dia_explorar_2", cumprido: false }, { id: "vinha_regar", cumprido: false }]; state.objetivos.bonusDiaDado = false; state.objetivos.selosTotal = 0; state.reputacao = 100');
ev('["vinha_ervas","explorar_descobrir","explorar_descobrir","vinha_regar"].forEach(function (x) { marcarObjetivoCumprido(x); })');
ok(ev('state.reputacao') === 100 + 6 + 5 && ev('state.objetivos.selosTotal') === 1 && ev('state.objetivos.bonusDiaDado') === true, 'os 3 cumpridos: +2 cada, +5 e 1 selo (Reputação ' + ev('state.reputacao') + ')');

console.log(falhas === 0 ? 'OK' : falhas + ' verificação(ões) falharam');
process.exit(falhas === 0 ? 0 : 1);
