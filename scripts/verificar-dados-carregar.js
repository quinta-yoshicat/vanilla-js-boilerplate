#!/usr/bin/env node
// A "caixa de correio" dadosAcrescentar(tipo, entrada) de js/dados.js e a pasta dados/:
// 1) uma entrada boa é acrescentada à lista certa (visitas, níveis, histórias, capítulos, palavras) e o jogo usa-a;
// 2) entradas más (id repetido, id mal formado, tipo desconhecido, não-objeto, campos em falta, tipo
//    "objetivos" ainda não suportado) são IGNORADAS com um console.warn, sem lançar erro e sem mudar nada;
// 3) uma entrada que já existe nunca é substituída;
// 4) o index.html carrega js/palavras.js (a lista do glossário), o dados.js e os 7 ficheiros de dados/ depois das listas e antes do main.js, e
//    os ficheiros de dados/ só trazem o que está combinado: as visitas marisa_5 e henrique_5 e os pacotes dos níveis 11 a 20 (nível,
//    história, 3 histórias da Enciclopédia e capítulo cada) e as 54 palavras do glossário (tipo 'palavras'); objetivos.js só tem comentários; as listas de origem ficam iguais.
// As entradas de teste vivem só no ambiente simulado (módulo vm); nada fica no jogo.
//
// Uso: node scripts/verificar-dados-carregar.js
// JS_DIR=pasta  INDEX_HTML=ficheiro  corre sobre outra versão dos js/ ou do index.html (para provar que
//   os testes apanham o que se estraga).
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');
const { abrirJogo, FICHEIROS_DE_DADOS } = require('./_jogo-vm');

const RAIZ = path.join(__dirname, '..');
const JS_DIR = process.env.JS_DIR || path.join(RAIZ, 'js');
const INDEX_HTML = process.env.INDEX_HTML || path.join(RAIZ, 'index.html');
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

const avisos = [];
// As secções 0 a 5 correm sobre o jogo de origem (dadosDir: null = sem a pasta dados/), para provarem a caixa de correio
// sem se misturarem com a visita real de dados/visitas.js; a secção 0b e a 6 tratam da pasta dados/.
const jogo = abrirJogo({ jsDir: JS_DIR, dadosDir: null, aoAvisar: function (m) { avisos.push(m); } });
const ev = jogo.ev;
function js(obj) { return JSON.stringify(obj); }
function acrescentar(tipo, entrada) { return ev('dadosAcrescentar(' + js(tipo) + ', ' + js(entrada) + ')'); }
function estado() {
  return js([ev('VISITAS.length'), ev('NIVEIS_CONFIG.length'), Object.keys(ev('HISTORIA_NIVEIS')).join(), ev('CAPITULOS_CONFIG.length'),
    ev('OBJETIVOS_GRUPO_C.length'), ev('DADOS_ACRESCENTADOS'), ev('JSON.stringify(PALAVRAS_DA_QUINTA)')]);
}
// Esta entrada deve ser ignorada: devolve false, avisa na consola e não muda nada.
function ignorada(tipo, entrada, porque) {
  const antes = estado();
  const n = avisos.length;
  let r;
  try { r = acrescentar(tipo, entrada); } catch (e) { ok(false, porque + ': lançou erro (' + e.message + ')'); return; }
  ok(r === false, porque + ': devia devolver false');
  ok(avisos.length === n + 1 && avisos[n].indexOf('[dados]') === 0, porque + ': devia fazer um console.warn');
  ok(estado() === antes, porque + ': não devia mudar nada');
}

const TEXTO = function (pt) { return { pt: pt, en: pt + ' (en)', es: pt + ' (es)' }; };

// ----- 0. Ponto de partida: o jogo de origem (sem a pasta dados/) não acrescenta nada -----
{
  ok(avisos.length === 0, 'carregar o jogo de origem não devia avisar nada: ' + avisos);
  ok(ev('DADOS_ACRESCENTADOS.visitas.length + DADOS_ACRESCENTADOS.niveis.length + DADOS_ACRESCENTADOS.historias.length + DADOS_ACRESCENTADOS.capitulos.length + DADOS_ACRESCENTADOS.objetivos.length') === 0, 'dados/ devia estar vazio');
  ok(ev('VISITAS.length') === 12 && ev('NIVEIS_CONFIG.length') === 10 && ev('CAPITULOS_CONFIG.length') === 10 && ev('OBJETIVOS_GRUPO_C.length') === 5, 'o jogo devia ter as listas de sempre (12 visitas, 10 níveis, 10 capítulos, 5 do Grupo C)');
  ok(Object.keys(ev('HISTORIA_NIVEIS')).join() === '2,3,4,5,6,7,8,9,10', 'o jogo devia ter as histórias dos níveis 2 a 10');
  ok(ev('PALAVRAS_DA_QUINTA.length') === 0 && ev('palavrasTotal()') === 0 && ev('palavrasResumo()') === '0' && ev('palavrasOrdenadas().length') === 0 && ev('DADOS_ACRESCENTADOS.palavras.length') === 0, 'sem a pasta dados/ o glossário devia estar vazio (a lista começa vazia)');
}

// O que dados/ traz de verdade, ficheiro a ficheiro (os ids pela ordem em que aparecem): a visita marisa_5 e os pacotes dos
// níveis 11 («Moscatel da Arrábida»), 12 («Moscatel do Sado»), 13 («Moscatel de Palmela»), 14 («Moscatel de Azeitão»), 15 («Moscatel de Sesimbra»), 16 («Moscatel de Setúbal»), 17 («Moscatel de Alcácer»), 18 («Moscatel da Comporta»), 19 («Moscatel do Montado») e 20 («Moscatel do Poeta»), cada um
// com nível, história, 3 histórias da Enciclopédia e capítulo (mais as 18 histórias soltas da Enciclopédia dos níveis 5 a 10, sem nível nem capítulo). Os outros testes de dados (verificar-nivel-11/12/13/14/15/16/17/18/19/20.js, verificar-enciclopedia-dados.js)
// provam o conteúdo; aqui prova-se que nada mais entra por dados/ (cada nível novo acrescenta aqui os seus ids).
const IDS_CAVE = ['cave_idade_rotulo', 'cave_varias_colheitas', 'cave_estufa']; // nível 5
const IDS_COLECAO = ['colecao_cores_do_tempo', 'colecao_colheitas_antigas', 'colecao_cem_anos']; // nível 6
const IDS_ARRABIDA = ['arrabida_biosfera', 'arrabida_plantas', 'arrabida_mar'];
const IDS_SADO = ['sado_reserva', 'sado_golfinhos', 'sado_troia'];
const IDS_PALMELA = ['palmela_castelo', 'palmela_capelo', 'palmela_castelao'];
const IDS_VINDIMAS = ['festa_vindimas_palmela'];   // festa «Vindimas de Palmela» (nível mínimo 13; leva a imagem vindimas_palmela_festa.jpg; fica a seguir às 3 de Palmela, mas o capítulo 13 continua a pedir só as 3 de Palmela)
const IDS_AZEITAO = ['azeitao_queijo', 'azeitao_adega', 'azeitao_palacio'];
const IDS_TORTA = ['torta_azeitao_doce'];   // «A Torta de Azeitão» (nível mínimo 14; leva a imagem mesa_azeitao.jpg; fica a seguir às 3 de Azeitão, mas o capítulo 14 continua a pedir só as 3 de Azeitão)
const IDS_SESIMBRA = ['sesimbra_castelo', 'sesimbra_vila', 'sesimbra_espichel'];
const IDS_PEIXE = ['peixe_espada_preto'];   // «O Peixe-espada Preto» (nível mínimo 15; leva a imagem mesa_sesimbra.jpg; fica a seguir às 3 de Sesimbra, mas o capítulo 15 continua a pedir só as 3 de Sesimbra)
const IDS_SETUBAL = ['setubal_forte', 'setubal_roxo', 'setubal_familias'];
const IDS_ALCACER = ['sal_alcacer', 'sal_setubal', 'sal_redura'];
const IDS_COMPORTA = ['arroz_arrozais', 'arroz_carolino', 'arroz_consumo'];
const IDS_MONTADO = ['sobreiro_cortica', 'sobreiro_assobiador', 'sobreiro_rolha'];
const IDS_BOCAGE = ['bocage_poeta', 'bocage_casa', 'bocage_dia'];
const IDS_MOINHO = ['moinho_mare_mourisca'];   // pacote «Moinho de Maré da Mourisca» (nível mínimo 10; leva a imagem moinho_mare_a.jpg), a seguir à da Feira de Sant\'Iago (a última do grupo dos níveis 5 a 10, antes da Arrábida)
const IDS_ARROZ = ['arroz_agua', 'arroz_aves'];   // PR 6 dos pacotes: «Cultura do Arroz» (nível mínimo 9; as duas levam imagem: arroz_agua e arroz_aves)
const IDS_QUEIJO = ['azeitao_coalho'];   // PR 7 dos pacotes: «Cultura do Queijo de Azeitão» (nível mínimo 7; leva a imagem estrada_amelia, que já existia)
const IDS_SOUTO = ['souto'];   // PR 9 dos pacotes: «Castanhas» (nível mínimo 8; leva a imagem souto_castanheiros.jpg)
const IDS_FEIRA = ['feira_santiago'];   // PR 10 dos pacotes: «Feira de Sant\'Iago», parte 1 de 2 (nível mínimo 7; sem imagem, feira_santiago.jpg está «por_criar»)
const IDS_PINHA = ['pinha_tres_anos'];   // PR 8 dos pacotes: «Cultura das Pinhas e do Pinhão» (nível mínimo 8; leva a imagem estrada_sr_albano, que já existia)
const IDS_CHOCO = ['pesca_choco_sado'];   // PR 5 dos pacotes: «Pesca do choco e golfinhos» (nível mínimo 9, sem imagem)
const IDS_MEL = ['mel_arrabida'];   // PR 4 dos pacotes: «Cultura do Mel (Arrábida)» (nível mínimo 7; leva a imagem mel_arrabida.jpg)
const IDS_SAL = ['salina_marnoto'];   // PR 3 dos pacotes: «Cultura do Sal» (nível mínimo 7)
const IDS_CORTICA = ['tirada_da_cortica'];   // PR 2 dos pacotes: «Cultura da Cortiça» (nível mínimo 10)
const IDS_AZEITE = ['azeite_do_olival_ao_lagar'];   // PR 1 dos pacotes: «Cultura da Azeitona» (nível mínimo 8)
// As 54 palavras do glossário (dados/palavras.js), por ordem alfabética; o conteúdo prova-o scripts/verificar-palavras.js.
const IDS_PALAVRAS = ['agua_ruca', 'aguardente_vinica', 'alambique', 'alvara', 'apicultor', 'arrozal', 'bacelo', 'bagaceira', 'bagaco', 'caldeacao', 'cardo', 'casta', 'choco', 'coalho', 'colhereiro', 'colmeia', 'covo', 'cristalizador', 'curtimenta', 'desboia', 'dop', 'entrecasco', 'estuario', 'feirante', 'flor_de_sal', 'fortificar', 'galga', 'jeropiga', 'lagar', 'magusto', 'manteigadas', 'maquia', 'marnoto', 'mildio', 'miolo', 'molheiro', 'montado', 'mosto', 'nectar', 'oidio', 'ourico', 'pinha', 'pinhal', 'pousio', 'redura', 'regadio', 'roaz', 'rosmaninho', 'seira', 'soro', 'souto', 'tiradia', 'torna_viagem', 'vinho_generoso'];
const ESPERADO_EM_DADOS = {
  'visitas.js': ['marisa_5', 'henrique_5', 'valentim_5', 'henrique_6'], 'niveis.js': ['nivel_11', 'nivel_12', 'nivel_13', 'nivel_14', 'nivel_15', 'nivel_16', 'nivel_17', 'nivel_18', 'nivel_19', 'nivel_20'],
  'historias.js': ['historia_11', 'historia_12', 'historia_13', 'historia_14', 'historia_15', 'historia_16', 'historia_17', 'historia_18', 'historia_19', 'historia_20'], 'capitulos.js': ['cap11', 'cap12', 'cap13', 'cap14', 'cap15', 'cap16', 'cap17', 'cap18', 'cap19', 'cap20'],
  'objetivos.js': [], 'enciclopedia.js': IDS_CAVE.concat(IDS_COLECAO, IDS_AZEITE, IDS_CORTICA, IDS_SAL, IDS_MEL, IDS_CHOCO, IDS_ARROZ, IDS_QUEIJO, IDS_PINHA, IDS_SOUTO, IDS_FEIRA, IDS_MOINHO, IDS_ARRABIDA, IDS_SADO, IDS_PALMELA, IDS_VINDIMAS, IDS_AZEITAO, IDS_TORTA, IDS_SESIMBRA, IDS_PEIXE, IDS_SETUBAL, IDS_ALCACER, IDS_COMPORTA, IDS_MONTADO, IDS_BOCAGE),
  'palavras.js': IDS_PALAVRAS,
  // A Prova às cegas (js/prova.js): 5 descrições e a linha que ensina, por cor (Jovem, Dourado, Âmbar, Cobre).
  'provas.js': ['jovem', 'dourado', 'ambar', 'cobre'].reduce(function (l, c) { return l.concat([1, 2, 3, 4, 5].map(function (i) { return 'prova_' + c + '_' + i; }), ['prova_ensino_' + c]); }, [])
};

// ----- 0b. Com a pasta dados/ real: só as visitas marisa_5 e henrique_5 e o pacote do nível 11 vêm de lá; o jogo de origem fica igual -----
{
  const avisos2 = [];
  const real = abrirJogo({ jsDir: JS_DIR, explorar: true, aoAvisar: function (m) { avisos2.push(m); } });
  ok(avisos2.length === 0, 'carregar o jogo com a pasta dados/ não devia avisar nada: ' + avisos2);
  const idsDe = function (tipo) { return real.ev('DADOS_ACRESCENTADOS.' + tipo + '.map(function (v) { return v.id; }).join()'); };
  ok(idsDe('visitas') === 'marisa_5,henrique_5,valentim_5,henrique_6', 'de dados/ só deviam vir as visitas marisa_5, henrique_5, valentim_5 e henrique_6, por esta ordem: ' + idsDe('visitas'));
  ok(idsDe('niveis') === 'nivel_11,nivel_12,nivel_13,nivel_14,nivel_15,nivel_16,nivel_17,nivel_18,nivel_19,nivel_20' && idsDe('historias') === 'historia_11,historia_12,historia_13,historia_14,historia_15,historia_16,historia_17,historia_18,historia_19,historia_20' && idsDe('capitulos') === 'cap11,cap12,cap13,cap14,cap15,cap16,cap17,cap18,cap19,cap20', 'de dados/ só deviam vir os pacotes dos níveis 11 a 20 (nivel_N, historia_N, capN)');
  ok(idsDe('enciclopedia') === IDS_CAVE.concat(IDS_COLECAO, IDS_AZEITE, IDS_CORTICA, IDS_SAL, IDS_MEL, IDS_CHOCO, IDS_ARROZ, IDS_QUEIJO, IDS_PINHA, IDS_SOUTO, IDS_FEIRA, IDS_MOINHO, IDS_ARRABIDA, IDS_SADO, IDS_PALMELA, IDS_VINDIMAS, IDS_AZEITAO, IDS_TORTA, IDS_SESIMBRA, IDS_PEIXE, IDS_SETUBAL, IDS_ALCACER, IDS_COMPORTA, IDS_MONTADO, IDS_BOCAGE).join(), 'de dados/ só deviam vir as 3 histórias da Cave de Reserva (nível 5), as 3 da Coleção (nível 6), a da Azeitona, a da Cortiça, a do Sal, a do Mel, a do Choco, as 2 do Arroz, a do Queijo de Azeitão, a das Pinhas, a do Souto e a da Feira de Sant\'Iago (nível 7), a do Moinho de Maré da Mourisca (nível 10), as 3 da Arrábida, as 3 do Sado, as 3 de Palmela, a da Festa das Vindimas de Palmela, as 3 de Azeitão, a da Torta de Azeitão, as 3 de Sesimbra, a do Peixe-espada Preto, as 3 de Setúbal, as 3 de Alcácer (o sal do Sado), as 3 da Comporta (o arroz do Sado), as 3 do Montado (o sobreiro e a cortiça) e as 3 de Bocage (o poeta de Setúbal), por esta ordem: ' + idsDe('enciclopedia'));
  ok(idsDe('objetivos') === '', 'dados/ não devia trazer objetivos');
  ok(idsDe('palavras') === IDS_PALAVRAS.join(), 'de dados/ só deviam vir as 54 palavras do glossário: ' + idsDe('palavras'));
  ok(real.ev('PALAVRAS_DA_QUINTA.map(function (p) { return p.id; }).join()') === IDS_PALAVRAS.join() && real.ev('palavrasTotal()') === 54, 'com dados/ as 54 palavras deviam ficar em PALAVRAS_DA_QUINTA (por ordem de entrada) e palavrasTotal() devia ser 54');
  ok(real.ev('VISITAS.length') === 16 && real.ev('NIVEIS_CONFIG.length') === 20 && real.ev('CAPITULOS_CONFIG.length') === 20 && real.ev('OBJETIVOS_GRUPO_C.length') === 5, 'com dados/ devia haver 16 visitas, 20 níveis, 20 capítulos e os 5 do Grupo C');
  ok(Object.keys(real.ev('HISTORIA_NIVEIS')).join() === '2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20' && real.ev('ENCYCLOPEDIA_ENTRIES.pt.length') === 85, 'com dados/ devia haver histórias dos níveis 2 a 20 e 85 entradas da Enciclopédia (34 de origem + 51 de dados/)');
  ok(real.ev('JSON.stringify(VISITAS.slice(0, 12))') === ev('JSON.stringify(VISITAS)'), 'as 12 visitas de origem (e a sua ordem) deviam ficar iguais com dados/');
  ok(real.ev('JSON.stringify(NIVEIS_CONFIG.slice(0, 10))') === ev('JSON.stringify(NIVEIS_CONFIG)'), 'os 10 níveis de origem deviam ficar iguais com dados/');
  ok(real.ev('JSON.stringify(CAPITULOS_CONFIG.slice(0, 10))') === ev('JSON.stringify(CAPITULOS_CONFIG)'), 'os 10 capítulos de origem deviam ficar iguais com dados/');
  ok(real.ev('JSON.stringify([2,3,4,5,6,7,8,9,10].map(function (n) { return HISTORIA_NIVEIS[n]; }))') === ev('JSON.stringify([2,3,4,5,6,7,8,9,10].map(function (n) { return HISTORIA_NIVEIS[n]; }))'), 'as histórias dos níveis 2 a 10 deviam ficar iguais com dados/');
  ok(real.ev('VISITAS[12].id') === 'marisa_5' && real.ev('VISITAS[13].id') === 'henrique_5' && real.ev('NIVEIS_CONFIG[10].id') === 'nivel_11' && real.ev('NIVEIS_CONFIG[11].id') === 'nivel_12' && real.ev('NIVEIS_CONFIG[12].id') === 'nivel_13' && real.ev('NIVEIS_CONFIG[13].id') === 'nivel_14' && real.ev('CAPITULOS_CONFIG[10].id') === 'cap11' && real.ev('CAPITULOS_CONFIG[11].id') === 'cap12' && real.ev('CAPITULOS_CONFIG[12].id') === 'cap13' && real.ev('NIVEIS_CONFIG[14].id') === 'nivel_15' && real.ev('CAPITULOS_CONFIG[13].id') === 'cap14' && real.ev('NIVEIS_CONFIG[15].id') === 'nivel_16' && real.ev('CAPITULOS_CONFIG[14].id') === 'cap15' && real.ev('NIVEIS_CONFIG[16].id') === 'nivel_17' && real.ev('CAPITULOS_CONFIG[15].id') === 'cap16' && real.ev('CAPITULOS_CONFIG[16].id') === 'cap17' && real.ev('NIVEIS_CONFIG[17].id') === 'nivel_18' && real.ev('CAPITULOS_CONFIG[17].id') === 'cap18' && real.ev('NIVEIS_CONFIG[18].id') === 'nivel_19' && real.ev('CAPITULOS_CONFIG[18].id') === 'cap19' && real.ev('NIVEIS_CONFIG[19].id') === 'nivel_20' && real.ev('CAPITULOS_CONFIG[19].id') === 'cap20', 'as entradas de dados/ ficam no fim das listas, por ordem');
}

// ----- 1. Visitas -----
{
  const boa = { id: 'valentim_teste', personagem: 'valentim', reputacao: 2, condicao: { tipo: 'estacao', valor: 'inverno' }, texto: TEXTO('Olá') };
  ok(acrescentar('visitas', boa) === true, 'visita boa: devia entrar');
  ok(ev('VISITAS.length') === 13 && ev("visitaPorId('valentim_teste').texto.en") === 'Olá (en)', 'visita boa: devia ficar em VISITAS e achar-se por id');
  ok(ev("escolherVisitaDoDia([], { nivel: 4, estacao: 'inverno', fase: 'repouso', festaAtiva: false, caveAberta: false, garrafaDias: null }, '2026-01-05')") !== undefined, 'a escolha da visita do dia devia continuar a funcionar');
  ok(ev("visitaCondicaoOk(visitaPorId('valentim_teste'), { nivel: 4, estacao: 'inverno' })") === true, 'a condição da visita nova devia funcionar');
  ok(acrescentar('visitas', { id: 'sem_condicao_teste', personagem: 'marisa', reputacao: 1, texto: TEXTO('Sem condição') }) === true, 'visita sem condicao: devia entrar');
  ok(ev("visitaPorId('sem_condicao_teste').condicao") === null, 'visita sem condicao: devia ficar com condicao null');
  ignorada('visitas', boa, 'visita: id repetido (já acrescentado)');
  const original = ev("JSON.stringify(visitaPorId('valentim_1'))");
  ignorada('visitas', { id: 'valentim_1', personagem: 'valentim', reputacao: 3, condicao: null, texto: TEXTO('Outra') }, 'visita: id de uma visita que já existe no jogo');
  ok(ev("JSON.stringify(visitaPorId('valentim_1'))") === original, 'visita: a que já existia não devia mudar');
  ignorada('visitas', { id: 'Valentim-9', personagem: 'valentim', reputacao: 1, texto: TEXTO('x') }, 'visita: id mal formado (maiúscula e hífen)');
  ignorada('visitas', { id: 'com espaco', personagem: 'valentim', reputacao: 1, texto: TEXTO('x') }, 'visita: id com espaço');
  ignorada('visitas', { id: '', personagem: 'valentim', reputacao: 1, texto: TEXTO('x') }, 'visita: id vazio');
  ignorada('visitas', { personagem: 'valentim', reputacao: 1, texto: TEXTO('x') }, 'visita: sem id');
  ignorada('visitas', { id: 'sem_personagem_t', personagem: 'ninguem', reputacao: 1, texto: TEXTO('x') }, 'visita: personagem que não existe');
  ignorada('visitas', { id: 'reputacao_t', personagem: 'valentim', reputacao: 9, texto: TEXTO('x') }, 'visita: reputacao fora de 1 a 3');
  ignorada('visitas', { id: 'sem_es_t', personagem: 'valentim', reputacao: 1, texto: { pt: 'a', en: 'b' } }, 'visita: falta o es');
  ignorada('visitas', { id: 'sem_texto_t', personagem: 'valentim', reputacao: 1 }, 'visita: sem texto');
  ignorada('visitas', { id: 'condicao_t', personagem: 'valentim', reputacao: 1, condicao: { tipo: 'lua' }, texto: TEXTO('x') }, 'visita: condição de tipo desconhecido');
}

// ----- 2. Níveis -----
{
  const boa = { id: 'nivel_teste', min: 3600, nome: TEXTO('Teste') };
  ok(acrescentar('niveis', boa) === true, 'nível bom: devia entrar');
  ok(ev('NIVEIS_CONFIG.length') === 11 && ev('nivelPelaReputacao(3600)') === 11 && ev('nivelPelaReputacao(3599)') === 10, 'nível bom: devia ser o nível 11 a partir de 3600');
  ok(ev("(function () { currentLang = 'en'; return nivelNome(NIVEIS_CONFIG[10]); })()") === 'Teste (en)', 'nível bom: o nome devia vir da entrada');
  ignorada('niveis', boa, 'nível: id repetido');
  ignorada('niveis', { id: 'nivel_baixo_t', min: 3000, nome: TEXTO('x') }, 'nível: limiar que não sobe');
  ignorada('niveis', { id: 'nivel_igual_t', min: 3600, nome: TEXTO('x') }, 'nível: limiar igual ao do último');
  ignorada('niveis', { id: 'nivel_sem_nome', min: 4000 }, 'nível: sem nome');
  ignorada('niveis', { id: 'nivel_sem_en', min: 4000, nome: { pt: 'a', es: 'b' } }, 'nível: falta o en');
  ignorada('niveis', { id: 'nivel_chave_t', min: 4000, nomeKey: 'nivel.nome.nao_existe' }, 'nível: nomeKey que não existe');
  ignorada('niveis', { id: 'nivel_min_t', min: '4000', nome: TEXTO('x') }, 'nível: limiar que não é número');
  ok(acrescentar('niveis', { id: 'nivel_chave_ok', min: 4000, nomeKey: 'nivel.nome.1' }) === true, 'nível com nomeKey que existe: devia entrar');
}

// ----- 3. Histórias -----
{
  const boa = { id: 'historia_teste', nivel: 11, falas: [{ texto: TEXTO('Fala 1'), foto: 'assets/mapa/mapa_quinta.jpg' }, { chave: 'historia.nivel2.2' }] };
  ok(acrescentar('historias', boa) === true, 'história boa: devia entrar');
  ok(ev('HISTORIA_NIVEIS[11].length') === 2, 'história boa: devia ficar em HISTORIA_NIVEIS[11]');
  ok(ev("(function () { currentLang = 'es'; return traduzirFalasHistoria(HISTORIA_NIVEIS[11])[0].texto; })()") === 'Fala 1 (es)', 'história boa: a fala devia vir da entrada');
  ok(ev('traduzirFalasHistoria(HISTORIA_NIVEIS[11])[1].texto') === ev("t('historia.nivel2.2')"), 'história boa: a fala com chave devia vir do i18n.js');
  ignorada('historias', boa, 'história: id repetido');
  const nivel5 = ev('JSON.stringify(HISTORIA_NIVEIS[5])');
  ignorada('historias', { id: 'historia_5_t', nivel: 5, falas: [{ texto: TEXTO('x') }] }, 'história: nível que já tem história');
  ok(ev('JSON.stringify(HISTORIA_NIVEIS[5])') === nivel5, 'história: a do nível 5 não devia mudar');
  ignorada('historias', { id: 'historia_1_t', nivel: 1, falas: [{ texto: TEXTO('x') }] }, 'história: nível 1');
  ignorada('historias', { id: 'historia_vazia_t', nivel: 12, falas: [] }, 'história: sem falas');
  ignorada('historias', { id: 'historia_semfalas_t', nivel: 12 }, 'história: sem lista de falas');
  ignorada('historias', { id: 'historia_chave_t', nivel: 12, falas: [{ chave: 'historia.nao_existe' }] }, 'história: chave que não existe');
  ignorada('historias', { id: 'historia_fala_t', nivel: 12, falas: ['texto solto'] }, 'história: fala que não é objeto');
  ignorada('historias', { id: 'historia_en_t', nivel: 12, falas: [{ texto: { pt: 'a', es: 'b' } }] }, 'história: fala sem en');
}

// ----- 4. Capítulos -----
{
  const boa = {
    id: 'cap_teste', nivel: 11, criterio: [{ tipo: 'numero', caminho: 'garrafas', alvo: 1 }],
    titulo: TEXTO('Título'), objetivo: TEXTO('Objetivo'), conclusao: TEXTO('Conclusão')
  };
  ok(acrescentar('capitulos', boa) === true, 'capítulo bom: devia entrar');
  ok(ev('CAPITULOS_CONFIG.length') === 11, 'capítulo bom: devia ficar em CAPITULOS_CONFIG');
  ok(ev("(function () { currentLang = 'en'; return cStr('cap_teste').titulo + '|' + cStr('cap_teste').objetivo + '|' + capituloConclusao('cap_teste'); })()") === 'Título (en)|Objetivo (en)|Conclusão (en)', 'capítulo bom: os textos deviam vir da entrada');
  ok(ev("capitulosLerCriterio(CAPITULOS_CONFIG[10]).total") === 1, 'capítulo bom: o critério devia ler-se');
  ignorada('capitulos', boa, 'capítulo: id repetido');
  const cap1 = ev('JSON.stringify(CAPITULOS_CONFIG[0])');
  ignorada('capitulos', { id: 'cap1', nivel: 1, criterio: boa.criterio, titulo: TEXTO('x'), objetivo: TEXTO('x'), conclusao: TEXTO('x') }, 'capítulo: id de um que já existe no jogo');
  ok(ev('JSON.stringify(CAPITULOS_CONFIG[0])') === cap1, 'capítulo: o cap1 não devia mudar');
  ignorada('capitulos', { id: 'cap_tipo_t', nivel: 11, criterio: [{ tipo: 'magia', caminho: 'garrafas', alvo: 1 }], titulo: TEXTO('x'), objetivo: TEXTO('x'), conclusao: TEXTO('x') }, 'capítulo: tipo de critério desconhecido');
  ignorada('capitulos', { id: 'cap_caminho_t', nivel: 11, criterio: [{ tipo: 'numero', alvo: 1 }], titulo: TEXTO('x'), objetivo: TEXTO('x'), conclusao: TEXTO('x') }, 'capítulo: critério sem caminho');
  ignorada('capitulos', { id: 'cap_alvo_t', nivel: 11, criterio: [{ tipo: 'numero', caminho: 'garrafas', alvo: 0 }], titulo: TEXTO('x'), objetivo: TEXTO('x'), conclusao: TEXTO('x') }, 'capítulo: alvo 0');
  ignorada('capitulos', { id: 'cap_criterio_t', nivel: 11, criterio: [], titulo: TEXTO('x'), objetivo: TEXTO('x'), conclusao: TEXTO('x') }, 'capítulo: critério vazio');
  ignorada('capitulos', { id: 'cap_es_t', nivel: 11, criterio: boa.criterio, titulo: TEXTO('x'), objetivo: TEXTO('x'), conclusao: { pt: 'a', en: 'b' } }, 'capítulo: falta o es na conclusão');
  ignorada('capitulos', { id: 'cap_falante_t', nivel: 11, falante: 'Ninguem', criterio: boa.criterio, titulo: TEXTO('x'), objetivo: TEXTO('x'), conclusao: TEXTO('x') }, 'capítulo: falante que não existe');
  ignorada('capitulos', { id: 'cap_nivel_t', nivel: 'onze', criterio: boa.criterio, titulo: TEXTO('x'), objetivo: TEXTO('x'), conclusao: TEXTO('x') }, 'capítulo: nível que não é número');
  ok(acrescentar('capitulos', { id: 'cap_falante_ok', nivel: 11, falante: 'Chizo', criterio: [{ tipo: 'temChaves', caminho: 'despensa.recebidos', chaves: ['a'] }], titulo: TEXTO('x'), objetivo: TEXTO('x'), conclusao: TEXTO('x') }) === true, 'capítulo com falante que existe e temChaves: devia entrar');
}

// ----- 4b. Palavras do glossário (PALAVRAS_DA_QUINTA, js/palavras.js) -----
{
  const listasAntes = ev('[VISITAS.length, NIVEIS_CONFIG.length, CAPITULOS_CONFIG.length, typeof ENCYCLOPEDIA_ENTRIES === "undefined" ? 0 : 1].join()');
  const boa = { id: 'palavra_teste', palavra: 'Zebrão', explicacao: TEXTO('um bicho de teste.') };
  ok(acrescentar('palavras', boa) === true, 'palavra boa: devia entrar');
  ok(ev('PALAVRAS_DA_QUINTA.length') === 1 && ev('palavrasTotal()') === 1 && ev('palavrasResumo()') === '1', 'palavra boa: devia ficar em PALAVRAS_DA_QUINTA (total e resumo 1)');
  ok(ev("PALAVRAS_DA_QUINTA[0].palavra") === 'Zebrão' && ev("PALAVRAS_DA_QUINTA[0].explicacao.en") === 'um bicho de teste. (en)' && ev("'nivel' in PALAVRAS_DA_QUINTA[0]") === false, 'palavra boa: palavra e as 3 explicações copiadas, sem nivel quando não vem');
  ignorada('palavras', boa, 'palavra: id repetido (já acrescentado)');
  const original = ev('JSON.stringify(PALAVRAS_DA_QUINTA[0])');
  ignorada('palavras', { id: 'outra_t', palavra: 'zebrao', explicacao: TEXTO('x') }, 'palavra: a mesma palavra sem acento nem maiúscula');
  ignorada('palavras', { id: 'outra_t', palavra: ' ZEBRÃO ', explicacao: TEXTO('x') }, 'palavra: a mesma palavra com maiúsculas e espaços');
  ignorada('palavras', { id: 'palavra_teste', palavra: 'Outra', explicacao: TEXTO('x') }, 'palavra: id de uma que já existe (não a substitui)');
  ok(ev('JSON.stringify(PALAVRAS_DA_QUINTA[0])') === original, 'palavra: a que já existia não devia mudar');
  ignorada('palavras', { id: 'Palavra-9', palavra: 'a', explicacao: TEXTO('x') }, 'palavra: id mal formado (maiúscula e hífen)');
  ignorada('palavras', { id: 'com espaco', palavra: 'a', explicacao: TEXTO('x') }, 'palavra: id com espaço');
  ignorada('palavras', { id: 'acentuado_é', palavra: 'a', explicacao: TEXTO('x') }, 'palavra: id com acento');
  ignorada('palavras', { id: '', palavra: 'a', explicacao: TEXTO('x') }, 'palavra: id vazio');
  ignorada('palavras', { palavra: 'a', explicacao: TEXTO('x') }, 'palavra: sem id');
  ignorada('palavras', { id: 'sem_palavra_t', explicacao: TEXTO('x') }, 'palavra: sem a palavra');
  ignorada('palavras', { id: 'palavra_vazia_t', palavra: '   ', explicacao: TEXTO('x') }, 'palavra: palavra só com espaços');
  ignorada('palavras', { id: 'palavra_num_t', palavra: 5, explicacao: TEXTO('x') }, 'palavra: palavra que não é texto');
  ignorada('palavras', { id: 'sem_expl_t', palavra: 'b' }, 'palavra: sem explicacao');
  ignorada('palavras', { id: 'sem_es_t', palavra: 'c', explicacao: { pt: 'a', en: 'b' } }, 'palavra: falta o es');
  ignorada('palavras', { id: 'en_vazio_t', palavra: 'd', explicacao: { pt: 'a', en: '  ', es: 'c' } }, 'palavra: explicação en só com espaços');
  ignorada('palavras', { id: 'expl_texto_t', palavra: 'e', explicacao: 'só texto' }, 'palavra: explicacao que não é { pt, en, es }');
  [0, -1, 1.5, '3', null, NaN, true].forEach(function (n, i) {
    ignorada('palavras', { id: 'nivel_mau_' + i, palavra: 'f' + i, explicacao: TEXTO('x'), nivel: n }, 'palavra: nivel ' + String(n) + ' (devia ser um inteiro >= 1)');
  });
  ok(ev('PALAVRAS_DA_QUINTA.length') === 1, 'palavras: as ignoradas não deviam entrar na lista');
  // O nivel, quando vem bom, copia-se; os campos que o tipo não conhece ficam de fora; a ordem de entrada não conta para o alfabeto.
  ok(acrescentar('palavras', { id: 'palavra_nivel', palavra: 'Ábaco', explicacao: TEXTO('outro bicho.'), nivel: 4, intruso: 'x', explicacao_extra: 'y' }) === true, 'palavra com nivel: devia entrar');
  ok(ev('PALAVRAS_DA_QUINTA[1].nivel') === 4 && ev('Object.keys(PALAVRAS_DA_QUINTA[1]).sort().join()') === 'explicacao,id,nivel,palavra', 'palavra com nivel: só copia os campos que conhece (id, palavra, explicacao, nivel)');
  ok(ev("palavrasOrdenadas().map(function (p) { return p.id; }).join()") === 'palavra_nivel,palavra_teste', 'palavrasOrdenadas devia pôr «Ábaco» antes de «Zebrão» (sem contar acentos nem maiúsculas)');
  ok(ev("PALAVRAS_DA_QUINTA.map(function (p) { return p.id; }).join()") === 'palavra_teste,palavra_nivel', 'palavrasOrdenadas não devia mexer na lista (fica pela ordem de entrada)');
  ok(ev('palavrasTotal()') === 2 && ev('palavrasResumo()') === '2', 'o resumo é só o total («2»)');
  // O texto entra tal e qual (não se escapa ao guardar): quem o desenhar tem de passar por escaparHtml (a PR do ecrã prova-o com «<b>x</b>&»).
  ok(acrescentar('palavras', { id: 'palavra_html', palavra: 'Html', explicacao: TEXTO('<b>x</b>&') }) === true && ev("PALAVRAS_DA_QUINTA[2].explicacao.pt") === '<b>x</b>&', 'o texto entra tal e qual; escapar é com quem desenha');
  ok(ev("escaparHtml(PALAVRAS_DA_QUINTA[2].explicacao.pt)") === '&lt;b&gt;x&lt;/b&gt;&amp;', 'escaparHtml (js/i18n.js) devia escapar <b>x</b>&');
  // Só lê: nenhum tipo novo mexe no resto do jogo.
  ok(ev('[VISITAS.length, NIVEIS_CONFIG.length, CAPITULOS_CONFIG.length, typeof ENCYCLOPEDIA_ENTRIES === "undefined" ? 0 : 1].join()') === listasAntes, 'as palavras não mexem nas outras listas');
}

// ----- 5. Tipos desconhecidos, objetivos e entradas que não são objetos -----
{
  ignorada('objetivos', { id: 'objetivo_teste', texto: TEXTO('x') }, 'objetivos: ainda não suportado');
  ok(avisos[avisos.length - 1].indexOf('ainda não é suportado') !== -1, 'objetivos: o aviso devia dizer que ainda não é suportado: ' + avisos[avisos.length - 1]);
  ignorada('mestre', { id: 'x_teste' }, 'tipo desconhecido');
  ignorada('VISITAS', { id: 'x_teste' }, 'tipo desconhecido (nome da lista)');
  ignorada(undefined, { id: 'x_teste' }, 'tipo em falta');
  [null, undefined, 5, 'texto', true, [], [1, 2]].forEach(function (e, i) {
    const antes = estado(); const n = avisos.length;
    let r; try { r = ev('dadosAcrescentar("visitas", ' + (e === undefined ? 'undefined' : js(e)) + ')'); } catch (x) { ok(false, 'não-objeto ' + i + ': lançou erro'); return; }
    ok(r === false && avisos.length === n + 1 && estado() === antes, 'não-objeto ' + i + ' (' + js(e) + '): devia ser ignorado com aviso e sem mudar nada');
  });
  // Entrada impossível de ler (uma propriedade que lança erro): ignora-se, sem partir.
  const antes = estado();
  let r2; try { r2 = ev('dadosAcrescentar("visitas", Object.defineProperty({}, "id", { get: function () { throw new Error("boom"); } }))'); } catch (x) { ok(false, 'entrada ilegível: lançou erro'); }
  ok(r2 === false && estado() === antes, 'entrada ilegível: devia ser ignorada');
  let r3; try { r3 = ev('dadosAcrescentar(Object.create(null), { id: "x_teste" })'); } catch (x) { ok(false, 'tipo ilegível: lançou erro'); }
  ok(r3 === false, 'tipo ilegível: devia ser ignorado');
}

// ----- 6. index.html: ordem dos scripts; e dados/ só com comentários -----
{
  const html = fs.readFileSync(INDEX_HTML, 'utf8');
  const pos = function (f) { return html.indexOf('<script src="' + f + '?v='); };
  ok(/<script src="js\/dados\.js\?v=\d+"><\/script>/.test(html), 'index.html devia carregar js/dados.js (com ?v=)');
  const listas = ['js/niveis.js', 'js/historia.js', 'js/objetivos.js', 'js/capitulos.js', 'js/visitas.js'];
  listas.forEach(function (f) { ok(pos(f) !== -1 && pos(f) < pos('js/dados.js'), f + ' devia carregar ANTES de js/dados.js'); });
  ok(pos('js/dados.js') < pos('js/main.js') && pos('js/main.js') !== -1, 'js/dados.js devia carregar ANTES de js/main.js');
  ok(pos('js/palavras.js') !== -1 && pos('js/palavras.js') < pos('js/dados.js'), 'js/palavras.js (a lista do glossário) devia carregar ANTES de js/dados.js');
  ok(pos('dados/palavras.js') > pos('dados/enciclopedia.js') && pos('dados/enciclopedia.js') !== -1, 'dados/palavras.js devia carregar a seguir a dados/enciclopedia.js');
  let anterior = pos('js/dados.js');
  FICHEIROS_DE_DADOS.forEach(function (f) {
    const p = pos('dados/' + f);
    ok(p !== -1, 'index.html devia carregar dados/' + f + ' (com ?v=)');
    ok(p > anterior, 'dados/' + f + ' devia carregar a seguir ao anterior, na ordem visitas, niveis, historias, capitulos, objetivos');
    ok(p < pos('js/main.js'), 'dados/' + f + ' devia carregar ANTES de js/main.js');
    anterior = p;
  });
  const naPasta = fs.readdirSync(path.join(RAIZ, 'dados')).filter(function (f) { return /\.js$/.test(f); }).sort().join();
  ok(naPasta === FICHEIROS_DE_DADOS.slice().sort().join(), 'a pasta dados/ devia ter só os ' + FICHEIROS_DE_DADOS.length + ' ficheiros de dados (.js): ' + naPasta);
  FICHEIROS_DE_DADOS.forEach(function (f) {
    const codigo = fs.readFileSync(path.join(RAIZ, 'dados', f), 'utf8').replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
    const esperados = ESPERADO_EM_DADOS[f];
    ok(Array.isArray(esperados), 'dados/' + f + ': falta dizer o que devia ter neste teste');
    // Cada ficheiro tem só as chamadas esperadas, pela ordem, e mais nada fora delas.
    const pedacos = codigo.split('dadosAcrescentar(').slice(1);
    const ids = pedacos.map(function (p) { const m = /\bid: '([a-z0-9_]+)'/.exec(p); return m ? m[1] : '?'; });
    ok(ids.join() === (esperados || []).join(), 'dados/' + f + ' devia ter só as entradas ' + JSON.stringify(esperados) + ', tem ' + JSON.stringify(ids));
    ok(codigo === '' || /^dadosAcrescentar\(/.test(codigo), 'dados/' + f + ' devia começar numa chamada dadosAcrescentar: ' + codigo.slice(0, 60));
  });
  // O dados.js não toca em mais nada do jogo: só as 4 listas, pelo dadosAcrescentar.
  const src = fs.readFileSync(path.join(JS_DIR, 'dados.js'), 'utf8');
  ok(!/saveState|localStorage|state\.|Math\.random|Date\.now/.test(src), 'js/dados.js não devia ler nem gravar o estado do jogo');
}

if (falhas) { console.log(falhas + ' falha(s)'); process.exit(1); }
console.log('OK');
