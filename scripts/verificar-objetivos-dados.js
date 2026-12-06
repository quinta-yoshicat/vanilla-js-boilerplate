#!/usr/bin/env node
// Os objetivos do dia que vêm de dados/objetivos.js (js/objetivos.js + js/dados.js):
// 1) a validação: uma entrada boa entra; id repetido, evento proibido, alvo fora dos limites, texto sem o número do alvo (ou com
//    outro número) são recusados com um console.warn e sem mudar nada;
// 2) o sorteio: cada objetivo de dados pesa o mesmo que um de código (um bilhete cada), e só entra se o evento original for possível hoje;
// 3) o contador «n»: cada vez que o evento acontece sobe 1; ao chegar ao alvo fica cumprido (+2; +5 e selo pelos três);
//    os de código não mudam; um save antigo sem «n» lê-se bem; um id de dados que já não exista é ignorado mas nunca apagado do save;
// 4) a primeira geração do dia (que corre antes de os dados carregarem) refaz-se uma só vez, e só se ainda estiver intacta;
// 5) com dados/objetivos.js vazio o jogo é o de sempre (nenhum sorteio a mais).
// As entradas de teste vivem só no ambiente simulado; nada fica em dados/objetivos.js.
//
// Uso: node scripts/verificar-objetivos-dados.js     (JS_DIR=pasta corre sobre outra versão dos js/)
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { abrirJogo } = require('./_jogo-vm');
const instantaneo = require('./_ids-publicados');

const RAIZ = path.join(__dirname, '..');
const JS_DIR = process.env.JS_DIR || path.join(RAIZ, 'js');
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }
function js(o) { return JSON.stringify(o); }
const TEXTO = function (n) { return { pt: 'Faz ' + n + ' vezes', en: 'Do it ' + n + ' times', es: 'Hazlo ' + n + ' veces' }; };
function entrada(id, evento, alvo) { return { id: id, evento: evento, alvo: alvo, texto: TEXTO(alvo) }; }

function novo(extra) {
  const avisos = [];
  const j = abrirJogo(Object.assign({ jsDir: JS_DIR, dadosDir: null, aoAvisar: function (m) { avisos.push(m); } }, extra || {}));
  j.avisos = avisos;
  j.acrescentar = function (e) { return j.ev('dadosAcrescentar("objetivos", ' + js(e) + ')'); };
  return j;
}
function lista(j) { return js(j.ev('state.objetivos.lista')); }

// ----- 0. dados/ de verdade: sem objetivos; o instantâneo também -----
{
  const j = abrirJogo({ jsDir: JS_DIR });
  ok(j.ev('DADOS_ACRESCENTADOS.objetivos.length') === instantaneo.total('objetivos'), 'os objetivos carregados de dados/ devem ser os do instantâneo');
  ok(j.ev('DADOS_ACRESCENTADOS.objetivos.length') === 0 ? j.ev('objetivosDadosTotal') === 0 : true, 'sem objetivos em dados/ não deve haver objetivos de dados nas listas');
}

// ----- 1. Validação -----
{
  const j = novo();
  ok(j.acrescentar(entrada('dados_regar_3', 'vinha_regar', 3)) === true, 'uma entrada boa devia entrar');
  ok(j.ev('objetivoDeDados("dados_regar_3") !== null && OBJETIVOS_POOL_A.some(function (o) { return o.id === "dados_regar_3"; })') === true, 'a entrada devia estar na lista A (grupo do evento)');
  ok(j.acrescentar(entrada('dados_prova_1', 'prova_jogar', 1)) === true && j.ev('OBJETIVOS_POOL_B.some(function (o) { return o.id === "dados_prova_1"; })') === true, 'um evento do grupo B devia entrar na lista B');
  ok(j.ev('objetivoTexto("dados_regar_3")') === 'Faz 3 vezes', 'o texto devia vir da entrada');
  ok(j.avisos.length === 0, 'entradas boas não avisam: ' + j.avisos);

  function recusada(e, porque) {
    const antes = js([j.ev('OBJETIVOS_POOL_A.length'), j.ev('OBJETIVOS_POOL_B.length'), j.ev('DADOS_ACRESCENTADOS.objetivos')]);
    const n = j.avisos.length;
    let r; try { r = j.acrescentar(e); } catch (x) { ok(false, porque + ': lançou erro'); return; }
    ok(r === false, porque + ': devia devolver false');
    ok(j.avisos.length === n + 1 && j.avisos[n].indexOf('[dados]') === 0, porque + ': devia fazer um console.warn');
    ok(js([j.ev('OBJETIVOS_POOL_A.length'), j.ev('OBJETIVOS_POOL_B.length'), j.ev('DADOS_ACRESCENTADOS.objetivos')]) === antes, porque + ': não devia mudar nada');
  }
  recusada(entrada('dados_regar_3', 'vinha_regar', 3), 'id repetido');
  recusada(entrada('vinha_regar', 'vinha_regar', 3), 'id igual ao de um objetivo de código');
  recusada(entrada('tempo_chuva', 'vinha_regar', 3), 'id igual ao de um objetivo do grupo C');
  ['festa_tarefa', 'tempo_chuva', 'tempo_vigiar', 'mesa_alguma', 'nao_existe', '', 5].forEach(function (ev) {
    recusada(entrada('dados_x_' + String(ev).length, ev, 2), 'evento proibido «' + ev + '»');
  });
  recusada(entrada('dados_x_a', 'vinha_regar', 0), 'alvo 0');
  recusada(entrada('dados_x_b', 'vinha_regar', 11), 'alvo 11');
  recusada(entrada('dados_x_c', 'vinha_regar', 2.5), 'alvo com decimais');
  recusada(entrada('dados_x_d', 'vinha_regar', '3'), 'alvo em texto');
  recusada(entrada('dados_x_e', 'vinha_cavar', 2), 'alvo 2 num evento de uma vez por dia');
  recusada({ id: 'dados_x_f', evento: 'vinha_regar', alvo: 3, texto: { pt: 'Rega as videiras', en: 'Water 3 times', es: 'Riega 3 veces' } }, 'texto PT sem o número');
  recusada({ id: 'dados_x_g', evento: 'vinha_regar', alvo: 3, texto: { pt: 'Rega 4 vezes', en: 'Water 3 times', es: 'Riega 3 veces' } }, 'texto PT com o número errado');
  recusada({ id: 'dados_x_h', evento: 'vinha_regar', alvo: 3, texto: { pt: 'Rega 3 vezes', en: 'Water 3 times', es: 'Riega tres veces' } }, 'texto ES com o número por extenso');
  recusada({ id: 'dados_x_i', evento: 'vinha_regar', alvo: 3, texto: { pt: 'Rega 3 vezes das 10', en: 'Water 3 times', es: 'Riega 3 veces' } }, 'texto com dois números');
  recusada({ id: 'dados_x_j', evento: 'vinha_regar', alvo: 3, texto: { pt: 'Rega 3 vezes', en: 'Water 3 times' } }, 'texto sem espanhol');
  recusada({ id: 'dados_x_k', evento: 'vinha_regar', alvo: 3 }, 'sem texto');
  recusada({ id: 'Dados X', evento: 'vinha_regar', alvo: 3, texto: TEXTO(3) }, 'id mal formado');
  ok(j.acrescentar(entrada('dados_regar_10', 'vinha_regar', 10)) === true && j.acrescentar(entrada('dados_cavar_1', 'vinha_cavar', 1)) === true, 'alvo 10 e alvo 1 (limite de um evento de uma vez) devem entrar');
}

// ----- 2. Sorteio: o mesmo peso e só se for possível hoje -----
{
  const j = novo();
  j.ev('state.vinha.fase = "crescendo"; state.vinha.adubo = 1');
  const base = j.ev('OBJETIVOS_POOL_A.filter(function (o) { return o.elegivel(); }).map(function (o) { return o.id; })');
  ok(base.join() === 'vinha_ervas,vinha_regar,vinha_adubar', 'ponto de partida: ervas, regar e adubar elegíveis (' + base + ')');
  j.acrescentar(entrada('dados_regar_3', 'vinha_regar', 3));
  j.acrescentar(entrada('dados_ervas_2', 'vinha_ervas', 2));
  j.acrescentar(entrada('dados_cavar_1', 'vinha_cavar', 1));   // cavar: não é possível hoje (a vinha está a crescer)
  const todos = j.ev('OBJETIVOS_POOL_A.filter(function (o) { return o.elegivel(); }).map(function (o) { return o.id; })');
  ok(todos.join() === 'vinha_ervas,vinha_regar,vinha_adubar,dados_regar_3,dados_ervas_2', 'só entram no sorteio os de dados cujo evento é possível hoje: ' + todos);
  // Com o sorteio a percorrer todos os bilhetes, cada um sai uma vez: o mesmo peso.
  const saidos = [];
  for (let i = 0; i < todos.length; i++) {
    j.ev('randInt = function (a, b) { return Math.min(' + i + ', b); }');
    j.ev('gerarObjetivosDoDia()');
    saidos.push(j.ev('state.objetivos.lista[0].id'));
  }
  ok(saidos.join() === todos.join(), 'cada objetivo (de código ou de dados) devia sair uma vez: ' + saidos);
  ok(j.ev('state.objetivos.lista.length') === 3, 'continua a haver 3 objetivos por dia');
}
// Proteger e Explorar: o objetivo de dados só entra se ainda couberem «alvo» vezes hoje.
{
  const j = novo();
  j.ev('function ecraDesbloqueado() { return true; } var vitoriasHoje = 2; function vitoriasProtegerComPremioRestantesHoje() { return vitoriasHoje; }');
  j.acrescentar(entrada('dados_proteger_3', 'proteger_vencer', 3));
  j.acrescentar(entrada('dados_proteger_2', 'proteger_vencer', 2));
  ok(j.ev('objetivoDeDados("dados_proteger_3").elegivel()') === false && j.ev('objetivoDeDados("dados_proteger_2").elegivel()') === true, 'Proteger: com 2 vitórias com prémio por fazer hoje, o alvo 3 não entra e o 2 sim');
  j.ev('function entradasBloqueadas() { return [1]; }');
  j.acrescentar(entrada('dados_explorar_2', 'explorar_descobrir', 2));
  ok(j.ev('objetivoDeDados("dados_explorar_2").elegivel()') === false, 'Explorar: com 1 entrada por descobrir, o alvo 2 não entra');
}

// ----- 3. Contador -----
{
  const j = novo();
  j.ev('state.vinha.fase = "crescendo"');
  j.acrescentar(entrada('dados_regar_3', 'vinha_regar', 3));
  j.acrescentar(entrada('dados_ervas_2', 'vinha_ervas', 2));
  j.ev('state.objetivos.dia = diaLisboaDeHoje(); state.objetivos.lista = [{ id: "dados_regar_3", cumprido: false }, { id: "vinha_ervas", cumprido: false }, { id: "dados_ervas_2", cumprido: false }]; state.reputacao = 100');
  ok(j.ev('marcarObjetivoCumprido("vinha_regar")') === false, 'a 1.ª rega só sobe o contador (nada cumprido)');
  ok(j.ev('state.objetivos.lista[0].n') === 1 && j.ev('state.objetivos.lista[0].cumprido') === false && j.ev('state.reputacao') === 100, 'n = 1, por cumprir, sem pontos');
  j.ev('marcarObjetivoCumprido("vinha_regar")');
  ok(j.ev('state.objetivos.lista[0].n') === 2 && j.ev('state.objetivos.lista[0].cumprido') === false, 'n = 2, por cumprir');
  ok(j.ev('state.objetivos.lista[1].cumprido') === false && j.ev('state.objetivos.lista[1].n') === undefined, 'um objetivo de código de outro evento não muda (nem ganha «n»)');
  ok(j.ev('state.objetivos.lista[2].cumprido') === false && j.ev('state.objetivos.lista[2].n') === undefined, 'um objetivo de dados de outro evento não muda (nem ganha «n»)');
  ok(j.ev('marcarObjetivoCumprido("vinha_regar")') !== undefined && j.ev('state.objetivos.lista[0].n') === 3 && j.ev('state.objetivos.lista[0].cumprido') === true, 'à 3.ª rega fica cumprido (n = 3)');
  ok(j.ev('state.reputacao') === 102, 'o objetivo de dados dá +2 ao ser cumprido: ' + j.ev('state.reputacao'));
  j.ev('marcarObjetivoCumprido("vinha_regar")');
  ok(j.ev('state.objetivos.lista[0].n') === 3 && j.ev('state.reputacao') === 102, 'depois de cumprido não sobe mais nem paga outra vez');
  // Os três cumpridos: bónus +5 e selo (como os de código).
  const k = novo();
  k.ev('state.vinha.fase = "crescendo"');
  k.acrescentar(entrada('dados_regar_2', 'vinha_regar', 2));
  k.ev('state.objetivos.dia = diaLisboaDeHoje(); state.objetivos.lista = [{ id: "dados_regar_2", cumprido: false }, { id: "vinha_ervas", cumprido: false }, { id: "vinha_adubar", cumprido: false }]; state.reputacao = 100; state.objetivos.selosTotal = 0');
  k.ev('marcarObjetivoCumprido("vinha_ervas"); marcarObjetivoCumprido("vinha_adubar"); marcarObjetivoCumprido("vinha_regar"); marcarObjetivoCumprido("vinha_regar")');
  ok(k.ev('state.objetivos.bonusDiaDado') === true && k.ev('state.objetivos.selosTotal') === 1 && k.ev('state.reputacao') === 100 + 2 * 3 + 5, 'os 3 cumpridos (um deles de dados): +2 cada, +5 e 1 selo: ' + k.ev('state.reputacao'));
  // Um objetivo de código e um de dados do MESMO evento na mesma lista: o de código cumpre-se à 1.ª, o de dados conta.
  const m = novo();
  m.ev('state.vinha.fase = "crescendo"');
  m.acrescentar(entrada('dados_regar_2', 'vinha_regar', 2));
  m.ev('state.objetivos.dia = diaLisboaDeHoje(); state.objetivos.lista = [{ id: "vinha_regar", cumprido: false }, { id: "dados_regar_2", cumprido: false }]');
  m.ev('marcarObjetivoCumprido("vinha_regar")');
  ok(m.ev('state.objetivos.lista[0].cumprido') === true && m.ev('state.objetivos.lista[1].n') === 1 && m.ev('state.objetivos.lista[1].cumprido') === false, 'o de código cumpre-se logo; o de dados fica a 1/2');
}

// ----- 4. Save antigo e ids que já não existem -----
{
  const hoje = abrirJogo({ jsDir: JS_DIR, dadosDir: null }).ev('diaLisboaDeHoje()');
  const guardado = js({ reputacao: 50, objetivos: { dia: hoje, lista: [{ id: 'vinha_cavar', cumprido: false }, { id: 'dados_antigo_3', cumprido: false, n: 1 }, { id: 'dados_regar_3', cumprido: false }], bonusDiaDado: false, selosTotal: 4 } });
  const j = novo({ estadoGuardado: guardado });
  const antes = lista(j);
  ok(j.ev('state.objetivos.lista.length') === 3, 'o save antigo lê-se: 3 linhas');
  ok(j.ev('objetivosComDados().map(function (o) { return o.id; }).join()') === 'vinha_cavar', 'sem os objetivos de dados carregados, só se vê o de código (os ids desconhecidos são ignorados ao ler)');
  j.ev('garantirObjetivosDoDia()');
  ok(lista(j) === antes, 'ler/garantir não apaga nem refaz a lista guardada');
  j.ev('marcarObjetivoCumprido("vinha_cavar")');
  const ids = j.ev('state.objetivos.lista.map(function (o) { return o.id; }).join()');
  ok(ids === 'vinha_cavar,dados_antigo_3,dados_regar_3', 'as linhas de ids de dados que não existem ficam no save: ' + ids);
  ok(j.ev('state.objetivos.lista[1].n') === 1, 'e com o «n» que tinham');
  // Passam a existir (a versão seguinte dos dados traz o id): a linha sem «n» lê-se com 0.
  j.ev('state.vinha.fase = "crescendo"');
  j.acrescentar(entrada('dados_regar_3', 'vinha_regar', 3));
  j.ev('state.objetivos.lista[0].cumprido = false');
  j.ev('marcarObjetivoCumprido("vinha_regar")');
  ok(j.ev('state.objetivos.lista[2].n') === 1, 'uma linha antiga sem «n» começa em 0 e sobe para 1');
  ok(j.ev('objetivosComDados().length') === 2, 'o objetivo de dados passa a aparecer quando o id existe (o dados_antigo_3 continua escondido)');
}

// ----- 5. Primeira geração do dia, antes de os dados carregarem -----
{
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'obj-dados-'));
  const comDados = path.join(tmp, 'com'); const vazio = path.join(tmp, 'vazio');
  fs.mkdirSync(comDados); fs.mkdirSync(vazio);
  fs.writeFileSync(path.join(comDados, 'objetivos.js'), "dadosAcrescentar('objetivos', " + js(entrada('dados_cavar_1', 'vinha_cavar', 1)) + ");\n");
  fs.writeFileSync(path.join(vazio, 'objetivos.js'), '// só comentários\n');
  // Sem nada guardado: o dia é gerado ao carregar (antes dos dados) e refeito uma só vez quando os dados já lá estão.
  const j = abrirJogo({ jsDir: JS_DIR, dadosDir: comDados });
  ok(j.ev('objetivosDadosTotal') === 1, 'o ficheiro de teste devia ter entrado');
  ok(j.ev('state.objetivos.lista[0].id') === 'vinha_cavar', 'a lista gerada ao carregar (randInt de teste devolve o mínimo)');
  j.ev('randInt = function (a, b) { return b; }');
  j.ev('garantirObjetivosDoDia()');
  ok(j.ev('state.objetivos.lista[0].id') === 'dados_cavar_1', 'na 1.ª chamada com os dados carregados a lista refaz-se com os objetivos de dados');
  const depois = lista(j);
  j.ev('randInt = function (a, b) { return a; }');
  j.ev('garantirObjetivosDoDia()');
  ok(lista(j) === depois, 'só se refaz uma vez');
  // Já mexida (algo cumprido ou avançado): nunca se refaz.
  const k = abrirJogo({ jsDir: JS_DIR, dadosDir: comDados });
  k.ev('state.objetivos.lista[0].cumprido = true; randInt = function (a, b) { return b; }');
  const igual = js(k.ev('state.objetivos.lista'));
  k.ev('garantirObjetivosDoDia()');
  ok(js(k.ev('state.objetivos.lista')) === igual, 'uma lista já mexida não se refaz');
  // Estado trocado entretanto (p. ex. a nuvem trouxe outra lista de hoje): não se refaz.
  const t = abrirJogo({ jsDir: JS_DIR, dadosDir: comDados });
  t.ev('state.objetivos.lista = [{ id: "vinha_cavar", cumprido: false }]; randInt = function (a, b) { return b; }');
  t.ev('garantirObjetivosDoDia()');
  ok(t.ev('state.objetivos.lista[0].id') === 'vinha_cavar', 'uma lista trocada entretanto (nuvem) não se refaz');
  // Lista já guardada para hoje: não se refaz.
  const hoje = j.ev('diaLisboaDeHoje()');
  const g = abrirJogo({ jsDir: JS_DIR, dadosDir: comDados, estadoGuardado: js({ reputacao: 5, objetivos: { dia: hoje, lista: [{ id: 'vinha_cavar', cumprido: false }], bonusDiaDado: false, selosTotal: 0 } }) });
  g.ev('randInt = function (a, b) { return b; }');
  g.ev('garantirObjetivosDoDia()');
  ok(g.ev('state.objetivos.lista[0].id') === 'vinha_cavar', 'uma lista já guardada para hoje nunca se refaz');
  // Ficheiro vazio: nenhum sorteio a mais (a mesma lista, o mesmo objeto).
  const v = abrirJogo({ jsDir: JS_DIR, dadosDir: vazio });
  const lv = v.ev('state.objetivos.lista');
  v.ev('randInt = function (a, b) { return b; }');
  v.ev('garantirObjetivosDoDia()');
  ok(v.ev('state.objetivos.lista') === lv || js(v.ev('state.objetivos.lista')) === js(lv), 'com o ficheiro vazio a lista do dia não se refaz');
  v.ev('state.objetivos.lista = state.objetivos.lista.slice()');
  fs.rmSync(tmp, { recursive: true, force: true });
}

// ----- 6. Com dados/ vazio o jogo é o de sempre -----
{
  const j = novo();
  const base = j.ev('OBJETIVOS_POOL_A.length + "," + OBJETIVOS_POOL_B.length + "," + OBJETIVOS_GRUPO_C.length');
  ok(base === '12,6,5', 'as listas de código: 12 de Vinha/Adega, 6 de Ação (com a Rima do dia) e 5 do Grupo C (' + base + ')');
  ok(j.ev('objetivosDadosTotal') === 0 && j.ev('OBJETIVOS_POOL_A.concat(OBJETIVOS_POOL_B).every(function (o) { return o.dados !== true; })') === true, 'sem entradas, nada de dados nas listas');
  ok(j.ev('OBJETIVOS_EVENTOS_DADOS.every(function (e) { return !/^(festa_|tempo_|mesa)/.test(e); })') === true, 'os eventos permitidos nunca incluem festas, tempo nem mesas');
}

console.log(falhas === 0 ? 'OK' : falhas + ' verificação(ões) falharam');
process.exit(falhas === 0 ? 0 : 1);
