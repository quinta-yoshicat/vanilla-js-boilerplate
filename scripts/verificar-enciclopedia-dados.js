#!/usr/bin/env node
// Histórias novas da Enciclopédia por dados: dadosAcrescentar('enciclopedia', { ... }) (js/dados.js) com NÍVEL MÍNIMO.
// As entradas de teste vivem só no ambiente simulado (módulo vm, scripts/_jogo-vm.js); nada fica no jogo.
//
// Prova:
//  (a) uma entrada com nivelMinimo 11 não aparece nem se desbloqueia a um jogador de nível 4 (sorteio do Explorar,
//      desbloqueio por ação, Enciclopédia, totais) e aparece e desbloqueia ao nível 11; um jogador antigo não a vê antes;
//  (b) a mensagem de «todo o conhecimento desbloqueado» e os totais (Guardião, Sábio) só contam as entradas disponíveis;
//  (c) entradas mal escritas são ignoradas, sem erro e sem mudar nada; nunca se substitui uma que existe; só se copiam
//      os campos conhecidos; entra nas 3 línguas;
//  (d) título e texto com <b>, &, aspas e <script> saem escapados (uma só vez) na Enciclopédia e no Explorar;
//  (e) o estado guardado só tem ids e carrega bem se a entrada deixar de existir (o id solto não conta);
//  (f) as entradas de hoje ficam idênticas às da master (impressão digital) e dados/ só traz as histórias da Cave de Reserva (nível 5) e da Coleção (6), da Arrábida (nível 11), do Sado (12), de Palmela e a da Festa das Vindimas (13), de Azeitão (14), de Sesimbra (15), de Setúbal (16), de Alcácer (17, o sal do Sado), da Comporta (18, o arroz do Sado), do Montado (19, o sobreiro e a cortiça) e de Bocage (20, o poeta de Setúbal).
//
// Uso: node scripts/verificar-enciclopedia-dados.js
// JS_DIR=pasta  corre sobre outra versão dos js/ (para provar que o teste apanha o que se estraga).
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const vm = require('vm');
const { abrirJogo } = require('./_jogo-vm');
const instantaneo = require('./_ids-publicados');   // os ids de dados/ (dados/ids-publicados.json): as entradas novas só entram no instantâneo, sem mexer aqui

const RAIZ = path.join(__dirname, '..');
const JS_DIR = process.env.JS_DIR || path.join(RAIZ, 'js');
const LINGUAS = ['pt', 'en', 'es'];
// sha256 do JSON das 32 primeiras entradas de ENCYCLOPEDIA_ENTRIES (as de antes da festa dos Reis, nas 3 línguas), já com a frase de Ricardo II na forma cautelosa («Diz-se que ...») e o nome «Fygmo II»; a 33.ª é a «janeiras».
const IMPRESSAO_DIGITAL_DE_HOJE = '79386ed7d1d967c6ee9095119e2b0f8d597ab3bfb59664e03740f7bc66ba153f'; // muda só com o campo imagem de «poda», «mildio» e «lendaSaoMartinho» (js/explorar.js); a anterior (5e34b9b8…) só não tinha a da lenda
// Os textos pedidos das 6 histórias dos níveis 5 e 6, palavra por palavra (escritos aqui, à parte; não lidos de dados/).
const TEXTOS_5_6 = {
  cave_idade_rotulo: {"nivelMinimo":5,"titulo":{"pt":"Quantos anos tem o Moscatel?","en":"How old is the Moscatel?","es":"¿Cuántos años tiene el Moscatel?"},"texto":{"pt":"Num Moscatel de Setúbal, o rótulo pode dizer «5 anos», «10 anos», «20 anos», de 5 em 5 anos até «40 anos». Só se pode escrever esse número se os vinhos da garrafa tiverem, no mínimo, essa idade.","en":"On a Moscatel de Setúbal, the label may say \"5 years\", \"10 years\", \"20 years\", in steps of 5 up to \"40 years\". The number can only be written if the wines in the bottle are at least that old.","es":"En un Moscatel de Setúbal, la etiqueta puede decir «5 años», «10 años», «20 años», de 5 en 5 hasta «40 años». Solo se puede escribir ese número si los vinos de la botella tienen, como mínimo, esa edad."}},
  cave_varias_colheitas: {"nivelMinimo":5,"titulo":{"pt":"Muitas colheitas na mesma garrafa","en":"Many harvests in the same bottle","es":"Muchas cosechas en la misma botella"},"texto":{"pt":"Um Moscatel «de 20 anos» pode juntar vinhos de muitas colheitas. Um lote conhecido reúne 19, e a mais nova tem pelo menos 20 anos.","en":"A \"20-year-old\" Moscatel can blend wines from many harvests. One well-known blend brings together 19, and the youngest is at least 20 years old.","es":"Un Moscatel «de 20 años» puede juntar vinos de muchas cosechas. Un lote conocido reúne 19, y la más joven tiene al menos 20 años."}},
  cave_estufa: {"nivelMinimo":5,"titulo":{"pt":"A «estufa» dos Moscatéis","en":"The Moscatel \"greenhouse\"","es":"La «estufa» de los Moscateles"},"texto":{"pt":"Alguns produtores guardam o Moscatel em armazéns a que chamam «estufas», onde a temperatura varia muito ao longo do ano. Um estudo concluiu que essas variações fazem o vinho envelhecer mais depressa.","en":"Some producers keep the Moscatel in warehouses they call \"greenhouses\", where the temperature varies a lot through the year. A study concluded that these variations make the wine age faster.","es":"Algunos productores guardan el Moscatel en almacenes a los que llaman «estufas», donde la temperatura varía mucho a lo largo del año. Un estudio concluyó que esas variaciones hacen que el vino envejezca más deprisa."}},
  colecao_cores_do_tempo: {"nivelMinimo":6,"titulo":{"pt":"As cores do tempo","en":"The colours of time","es":"Los colores del tiempo"},"texto":{"pt":"Com os anos, o Moscatel muda de cor: um de 10 anos é dourado carregado ou cor de topázio, e um de 40 anos já é âmbar, com laivos avermelhados.","en":"With the years, Moscatel changes colour: a 10-year-old is deep gold or topaz, and a 40-year-old is already amber, with reddish tinges.","es":"Con los años, el Moscatel cambia de color: uno de 10 años es dorado intenso o color topacio, y uno de 40 años ya es ámbar, con matices rojizos."}},
  colecao_colheitas_antigas: {"nivelMinimo":6,"titulo":{"pt":"A coleção de colheitas","en":"The collection of vintages","es":"La colección de cosechas"},"texto":{"pt":"Uma casa de Azeitão guarda uma coleção de colheitas antigas de Moscatel de Setúbal, que envelhecem numa adega chamada «dos Teares Velhos».","en":"A house in Azeitão keeps a collection of old Moscatel de Setúbal vintages, which age in a cellar called \"dos Teares Velhos\".","es":"Una casa de Azeitão guarda una colección de cosechas antiguas de Moscatel de Setúbal, que envejecen en una bodega llamada «dos Teares Velhos»."}},
  colecao_cem_anos: {"nivelMinimo":6,"titulo":{"pt":"Garrafas com mais de cem anos","en":"Bottles over a hundred years old","es":"Botellas de más de cien años"},"texto":{"pt":"Há Moscatéis de Setúbal de colheitas muito antigas, como as de 1911 e de 1924. Uma casa de Azeitão foi lançando estas edições especiais: a de 1911 em 2014 e a de 1924 em 2024.","en":"There are Moscatel de Setúbal wines from very old vintages, such as 1911 and 1924. A house in Azeitão has been releasing these special editions: 1911 in 2014 and 1924 in 2024.","es":"Hay Moscateles de Setúbal de cosechas muy antiguas, como las de 1911 y 1924. Una casa de Azeitão fue lanzando estas ediciones especiales: la de 1911 en 2014 y la de 1924 en 2024."}}
};
const REP_NIVEL_4 = 120;
const REP_NIVEL_11 = 3600;

let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }
function js(o) { return JSON.stringify(o); }
// O Explorar (js/explorar.js: explorarEscapar) escapa & < > e aspas duplas; a plica fica (é segura no texto de um elemento).
function escExplorar(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function T3(base) { const t = {}; LINGUAS.forEach(function (l) { t[l] = base + ' [' + l + ']'; }); return t; }

// Abre o jogo REAL com a Enciclopédia e um nível 11 de teste (só no vm). dadosDir: null = sem a pasta dados/.
function abrir(opcoes) {
  const o = opcoes || {};
  const avisos = [];
  const g = abrirJogo({ jsDir: JS_DIR, dadosDir: o.dadosDir === undefined ? null : o.dadosDir, explorar: true, ecraReal: true, estadoGuardado: o.estadoGuardado, aoAvisar: function (m) { avisos.push(m); } });
  g.avisos = avisos;
  // Ganchos que vivem no main.js (não carregado aqui) e a época de teste.
  g.ev(`
    function mostrarNovaEntrada() {} function atualizarDialogo() {}
    function faseRealAtual() { return 'repouso'; }
    function randInt(a, b) { return a; }
  `);
  // O conquistas.js (Sábio, total da Enciclopédia) não está no ambiente base.
  vm.runInContext(fs.readFileSync(path.join(JS_DIR, 'conquistas.js'), 'utf8'), g.cx, { filename: 'js/conquistas.js' });
  if (o.nivel11 !== false) ok(g.ev('dadosAcrescentar("niveis", ' + js({ id: 'nivel_t11', min: REP_NIVEL_11, nome: T3('Nível teste') }) + ')') === true, 'o nível 11 de teste devia entrar');
  return g;
}
function jogador(g, rep, antigo) {
  g.ev('state.acesso.jogadorAntigo = ' + (antigo ? 'true' : 'false') + '; state.reputacao = ' + rep + '; state.encyclopedia.unlocked = []; state.conhecimento = 0;');
}
function lingua(g, l) { g.ev("currentLang = '" + l + "';"); }
function entradaTeste(extra) {
  return Object.assign({ id: 'cultura_t11', titulo: T3('Cultura de teste'), texto: T3('Texto de teste'), nivelMinimo: 11 }, extra || {});
}
// Desbloqueia no estado todas as entradas disponíveis para o nível atual, menos a(s) pedida(s).
function abrirTodasMenos(g, excecoes) {
  g.ev('state.encyclopedia.unlocked = encyclopediaEntries().map(function (e) { return e.id; }).filter(function (i) { return ' + js(excecoes) + '.indexOf(i) === -1; });');
}
function estadoDasListas(g) { return g.ev('JSON.stringify(ENCYCLOPEDIA_ENTRIES)'); }

// =====================================================================
// (f) O conteúdo de hoje ficou igual; dados/ não traz entradas de enciclopédia
// =====================================================================
{
  const g = abrir({ nivel11: false });
  // As 32 de antes da festa dos Reis ficam iguais; a 33.ª (a «janeiras») e a 34.ª (a «santosPopulares») são verificadas em verificar-enciclopedia-natal.js.
  const lista = g.ev('JSON.stringify({ pt: ENCYCLOPEDIA_ENTRIES.pt.slice(0, 32), en: ENCYCLOPEDIA_ENTRIES.en.slice(0, 32), es: ENCYCLOPEDIA_ENTRIES.es.slice(0, 32) })');
  ok(crypto.createHash('sha256').update(lista).digest('hex') === IMPRESSAO_DIGITAL_DE_HOJE, '(f) as entradas de hoje (ENCYCLOPEDIA_ENTRIES) devem ser idênticas às da master (as 32 de antes da festa dos Reis)');
  ok(['pt', 'en', 'es'].every(function (l) { return g.ev('ENCYCLOPEDIA_ENTRIES.' + l + '.length') === 34 && g.ev('ENCYCLOPEDIA_ENTRIES.' + l + '[32].id') === 'janeiras' && g.ev('ENCYCLOPEDIA_ENTRIES.' + l + '[33].id') === 'santosPopulares'; }), '(f) e só se juntaram a «janeiras» e a «santosPopulares», no fim, nas 3 línguas');
  // A entrada «origem»: o rei Ricardo II importar Moscatel não está confirmado, por isso diz-se com cautela e admite-se que a origem exata ainda está por desvendar.
  const CAUTELA = { pt: ['Diz-se que ', 'ainda está por desvendar'], en: ['It is said that ', 'is still unknown'], es: ['Se dice que ', 'aún está por descubrir'] };
  LINGUAS.forEach(function (l) {
    const origem = JSON.parse(lista)[l].filter(function (e) { return e.id === 'origem'; })[0];
    ok(!!origem && origem.texto.indexOf(CAUTELA[l][0]) === 0, '(f) a entrada «origem» (' + l + ') devia começar por «' + CAUTELA[l][0] + '»');
    ok(!!origem && origem.texto.indexOf(CAUTELA[l][1]) !== -1, '(f) a entrada «origem» (' + l + ') devia dizer que a origem exata ' + CAUTELA[l][1]);
    ok(!!origem && /(Ricardo|Richard) II/.test(origem.texto) && /XIV|14th/.test(origem.texto), '(f) a entrada «origem» (' + l + ') mantém o rei Ricardo II e o século XIV');
    ok(JSON.parse(lista)[l].filter(function (e) { return e.id === 'regiao'; })[0].texto.indexOf('1907') !== -1, '(f) a entrada «regiao» (' + l + ') mantém a demarcação em 1907');
  });
  ok(g.ev('ENCYCLOPEDIA_ENTRIES.pt.length') === 34 && g.ev('ENCYCLOPEDIA_ENTRIES.en.length') === 34 && g.ev('ENCYCLOPEDIA_ENTRIES.es.length') === 34, '(f) 34 histórias em cada língua');
  ok(g.ev('ENCYCLOPEDIA_ENTRIES.pt.some(function (e) { return e.nivelMinimo !== undefined; })') === false, '(f) nenhuma entrada de hoje tem nivelMinimo');
  ['pt', 'en', 'es'].forEach(function (l) {
    lingua(g, l);
    ok(g.ev('encyclopediaEntries() === ENCYCLOPEDIA_ENTRIES.' + l) === true, '(f) sem nivelMinimo, a lista do jogo é exatamente a de hoje (' + l + ')');
  });
  // Com a pasta dados/ real: as 32 de antes (nas 3 línguas) ficam idênticas, a 33.ª é a «janeiras», a 34.ª a «santosPopulares», e só entram as 3 da Cave de Reserva (nível mínimo 5), as 3 da Coleção (6), as 3 da Arrábida (nível mínimo 11), as 3 do
  // Sado (12), as 3 de Palmela e a da Festa das Vindimas (13), as 3 de Azeitão (14), as 3 de Sesimbra (15), as 3 de Setúbal (16), as 3 de Alcácer (17), as 3 da Comporta (18), as 3 do Montado (19) e as 3 de Bocage (20), por esta ordem, sem imagem (cada nível novo acrescenta aqui o seu grupo).
  const real = abrir({ dadosDir: path.join(RAIZ, 'dados'), nivel11: false });
  const GRUPOS = [
    { nome: 'Cave de Reserva', nivel: 5, ids: ['cave_idade_rotulo', 'cave_varias_colheitas', 'cave_estufa'] },
    { nome: 'Coleção', nivel: 6, ids: ['colecao_cores_do_tempo', 'colecao_colheitas_antigas', 'colecao_cem_anos'] },
    // Pacote «Cultura da Azeitona» (PR 1): uma só entrada, de nível mínimo 8 (antes 7), logo a seguir à Coleção.
    { nome: 'Azeitona', nivel: 8, ids: ['azeite_do_olival_ao_lagar'], imagem: 'assets/ecras/azeite_do_olival_ao_lagar.jpg' },
    // Pacote «Cultura da Cortiça» (PR 2): uma só entrada, de nível mínimo 10 (antes 7), a seguir à da azeitona, com imagem.
    { nome: 'Cortiça', nivel: 10, ids: ['tirada_da_cortica'], imagem: 'assets/ecras/tirada_da_cortica.jpg' },
    // Pacote «Cultura do Sal» (PR 3): uma só entrada, de nível mínimo 7, a seguir à da cortiça, com imagem.
    { nome: 'Sal', nivel: 7, ids: ['salina_marnoto'], imagem: 'assets/ecras/salina_marnoto.jpg' },
    // Pacote «Cultura do Mel (Arrábida)» (PR 4): uma só entrada, de nível mínimo 7, a seguir à do sal; leva a imagem mel_arrabida.jpg (feita).
    { nome: 'Mel', nivel: 7, ids: ['mel_arrabida'], imagem: 'assets/ecras/mel_arrabida.jpg' },
    // Pacote «Pesca do choco e golfinhos» (PR 5): uma só entrada, de nível mínimo 9 (antes 7), a seguir à do mel, SEM imagem (por criar).
    { nome: 'Choco', nivel: 9, ids: ['pesca_choco_sado'] },
    // Pacote «Cultura do Arroz» (PR 6): duas entradas, de nível mínimo 9 (antes 7), a seguir à do choco; só arroz_agua leva imagem (já existia).
    { nome: 'Arroz (água e aves)', nivel: 9, ids: ['arroz_agua', 'arroz_aves'], imagens: { arroz_agua: 'assets/ecras/yoshi_nos_arrozais.jpg', arroz_aves: 'assets/ecras/aves_arrozais_sado.jpg' } },
    // Pacote «Cultura do Queijo de Azeitão» (PR 7): uma entrada, de nível mínimo 7, a seguir às do arroz; leva a imagem estrada_amelia (já existia).
    { nome: 'Queijo de Azeitão (coalho)', nivel: 7, ids: ['azeitao_coalho'], imagens: { azeitao_coalho: 'assets/ecras/estrada_amelia.jpg' } },
    // Pacote «Cultura das Pinhas e do Pinhão» (PR 8): uma entrada, de nível mínimo 8 (antes 7), a seguir à do queijo; leva a imagem estrada_sr_albano (já existia).
    { nome: 'Pinhão (três anos)', nivel: 8, ids: ['pinha_tres_anos'], imagens: { pinha_tres_anos: 'assets/ecras/estrada_sr_albano.jpg' } },
    // Pacote «Castanhas» (PR 9): uma entrada, de nível mínimo 8 (antes 7), a seguir à das pinhas; leva a imagem souto_castanheiros.jpg (feita).
    { nome: 'Souto', nivel: 8, ids: ['souto'], imagem: 'assets/ecras/souto_castanheiros.jpg' },
    // Pacote «feira_santiago» (PR 10): uma entrada, de nível mínimo 7, a seguir à do souto; leva a imagem santiago_festa (a mesma do menu da festa «santiago»).
    { nome: "Feira de Sant'Iago", nivel: 7, ids: ['feira_santiago'], imagens: { feira_santiago: 'assets/ecras/santiago_festa.jpg' } },
    // Pacote «Moinho de Maré da Mourisca»: uma entrada, de nível mínimo 10 (o nível 10 passa a ter 2, com a da cortiça), a seguir à da feira; leva a imagem moinho_mare_a.jpg (feita), a mesma da ação «Fechar a comporta» da Estrada.
    { nome: 'Moinho de Maré da Mourisca', nivel: 10, ids: ['moinho_mare_mourisca'], imagens: { moinho_mare_mourisca: 'assets/ecras/moinho_mare_a.jpg' } },
    // Imagens que já existiam em assets/ecras: uma por entrada (campo «imagens»: id -> caminho), só onde mostram mesmo o tema.
    { nome: 'Arrábida', nivel: 11, ids: ['arrabida_biosfera', 'arrabida_plantas', 'arrabida_mar'], imagens: { arrabida_biosfera: 'assets/ecras/arrabida_colina.jpg' } },
    { nome: 'Sado', nivel: 12, ids: ['sado_reserva', 'sado_golfinhos', 'sado_troia'], imagens: { sado_reserva: 'assets/ecras/sado_estuario.jpg', sado_golfinhos: 'assets/ecras/golfinhos_sado.jpg' } },
    { nome: 'Palmela', nivel: 13, ids: ['palmela_castelo', 'palmela_capelo', 'palmela_castelao'], imagens: { palmela_castelo: 'assets/ecras/palmela_castelo.jpg' } },
    // Festa das Vindimas de Palmela: uma 4.ª entrada de nível 13, a seguir às 3 de Palmela (o capítulo 13 continua a pedir só essas 3); leva a imagem vindimas_palmela_festa (a mesma do menu da festa «vindimas»).
    { nome: 'Festa das Vindimas de Palmela', nivel: 13, ids: ['festa_vindimas_palmela'], imagens: { festa_vindimas_palmela: 'assets/ecras/vindimas_palmela_festa.jpg' } },
    { nome: 'Azeitão', nivel: 14, ids: ['azeitao_queijo', 'azeitao_adega', 'azeitao_palacio'], imagens: { azeitao_queijo: 'assets/ecras/azeitao_vila.jpg' } },
    // A Torta de Azeitão: uma 4.ª entrada de nível 14 (o máximo por nível), a seguir às 3 de Azeitão (o capítulo 14 continua a pedir só essas 3); leva a imagem mesa_azeitao.jpg, a mesma da ação «Mesa de Azeitão» da Estrada.
    { nome: 'Torta de Azeitão', nivel: 14, ids: ['torta_azeitao_doce'], imagens: { torta_azeitao_doce: 'assets/ecras/mesa_azeitao.jpg' } },
    { nome: 'Sesimbra', nivel: 15, ids: ['sesimbra_castelo', 'sesimbra_vila', 'sesimbra_espichel'], imagens: { sesimbra_vila: 'assets/ecras/sesimbra_vila.jpg' } },
    // O Peixe-espada Preto: uma 4.ª entrada de nível 15, a seguir às 3 de Sesimbra (o capítulo 15 continua a pedir só essas 3); leva a imagem mesa_sesimbra.jpg, a mesma da ação «Mesa de Sesimbra» da Estrada.
    { nome: 'Peixe-espada Preto', nivel: 15, ids: ['peixe_espada_preto'], imagens: { peixe_espada_preto: 'assets/ecras/mesa_sesimbra.jpg' } },
    { nome: 'Setúbal', nivel: 16, ids: ['setubal_forte', 'setubal_roxo', 'setubal_familias'], imagens: { setubal_roxo: 'assets/ecras/moscatel_roxo_com_uvas.jpg' } },
    { nome: 'Alcácer', nivel: 17, ids: ['sal_alcacer', 'sal_setubal', 'sal_redura'], imagens: { sal_alcacer: 'assets/ecras/sal_alcacer.jpg', sal_setubal: 'assets/ecras/sal_setubal.jpg', sal_redura: 'assets/ecras/sal_redura.jpg' } },
    { nome: 'Comporta', nivel: 18, ids: ['arroz_arrozais', 'arroz_carolino', 'arroz_consumo'], imagens: { arroz_arrozais: 'assets/ecras/arrozal_personagens.jpg', arroz_carolino: 'assets/ecras/arrozal_2.jpg' } },
    { nome: 'Montado', nivel: 19, ids: ['sobreiro_cortica', 'sobreiro_assobiador', 'sobreiro_rolha'], imagens: { sobreiro_assobiador: 'assets/ecras/sobreiro_assobiador.jpg', sobreiro_rolha: 'assets/ecras/cortica.jpg' } },
    { nome: 'Bocage', nivel: 20, ids: ['bocage_poeta', 'bocage_casa', 'bocage_dia'], imagens: { bocage_casa: 'assets/ecras/casa_bocage.jpg' } },
    { nome: 'Favaios', nivel: 21, ids: ['favaios_moscatel', 'favaios_adega', 'favaios_planalto'], imagens: { favaios_adega: 'assets/ecras/adega_de_favaios.jpg' } },
    { nome: 'Alto Douro', nivel: 22, ids: ['douro_1756', 'douro_unesco', 'douro_vales'], imagens: { douro_1756: 'assets/ecras/marco_do_douro.jpg' } },
    { nome: 'Rabelo', nivel: 23, ids: ['rabelo_barco', 'rabelo_gaia', 'rabelo_regata'], imagens: { rabelo_barco: 'assets/ecras/barco_rabelo_pipas.jpg' } },
    { nome: 'Porto', nivel: 24, ids: ['porto_centro', 'porto_ponte', 'porto_aguardente'], imagens: { porto_ponte: 'assets/ecras/ponte_luis_porto.jpg' } },
    { nome: 'Vinho Verde', nivel: 25, ids: ['verde_1908', 'verde_ramada', 'verde_alvarinho'], imagens: { verde_ramada: 'assets/ecras/ramada_vinho_verde.jpg' } },
    { nome: 'Vinho de talha', nivel: 26, ids: ['talha_romana', 'talha_frades', 'talha_cucufate'], imagens: { talha_romana: 'assets/ecras/adega_de_talhas.jpg' } },
    { nome: 'Pico', nivel: 27, ids: ['pico_currais', 'pico_verdelho', 'pico_museu'], imagens: { pico_currais: 'assets/ecras/curral_de_pedra_pico.jpg' } },
    { nome: 'Madeira', nivel: 28, ids: ['madeira_levadas', 'madeira_roda', 'madeira_estufa'], imagens: { madeira_levadas: 'assets/ecras/levada_da_madeira.jpg' } }
  ];
  // GRUPOS são as entradas já publicadas, com o conteúdo fixo (não mudam). Uma entrada nova de dados/ não precisa de entrar aqui: basta estar
  // no instantâneo de ids e cumprir a forma de uma entrada (NOVAS, mais abaixo).
  const TODOS = GRUPOS.reduce(function (t, g) { return t.concat(g.ids); }, []);
  const NOVAS = instantaneo.ids('enciclopedia').filter(function (id) { return TODOS.indexOf(id) === -1; });
  ok(TODOS.every(function (id) { return instantaneo.ids('enciclopedia').indexOf(id) !== -1; }), '(f) todas as entradas publicadas deste teste estão no instantâneo de ids');
  ok(real.avisos.length === 0, '(f) carregar o jogo com dados/ não devia avisar nada: ' + real.avisos);
  ok(instantaneo.igual(real.ev('DADOS_ACRESCENTADOS.enciclopedia.map(function (e) { return e.id; })'), instantaneo.ids('enciclopedia')), '(f) de dados/ só deviam vir as histórias do instantâneo de ids (dados/ids-publicados.json): ' + real.ev('DADOS_ACRESCENTADOS.enciclopedia.map(function (e) { return e.id; }).join()'));
  const dasTresLinguas = real.ev('JSON.stringify({ pt: ENCYCLOPEDIA_ENTRIES.pt.slice(0, 32), en: ENCYCLOPEDIA_ENTRIES.en.slice(0, 32), es: ENCYCLOPEDIA_ENTRIES.es.slice(0, 32) })');
  ok(['pt', 'en', 'es'].every(function (l) { return real.ev('ENCYCLOPEDIA_ENTRIES.' + l + '[32].id') === 'janeiras' && real.ev('ENCYCLOPEDIA_ENTRIES.' + l + '[33].id') === 'santosPopulares'; }), '(f) a 33.ª e a 34.ª entradas de hoje, nas 3 línguas, são a «janeiras» (Reis) e a «santosPopulares», logo a seguir às 32 de antes');
  ok(crypto.createHash('sha256').update(dasTresLinguas).digest('hex') === IMPRESSAO_DIGITAL_DE_HOJE, '(f) com dados/ as 32 entradas de antes da festa dos Reis ficam idênticas às da master, nas 3 línguas');
  LINGUAS.forEach(function (l) {
    const todasDeDados = real.ev('ENCYCLOPEDIA_ENTRIES.' + l + '.slice(34)');
    ok(todasDeDados.length === instantaneo.total('enciclopedia'), '(f) ' + l + ': depois das 34 de hoje vêm só as ' + instantaneo.total('enciclopedia') + ' de dados/ (o instantâneo)');
    // As publicadas (TODOS) ficam pela mesma ordem; as novas (NOVAS) podem estar entre elas e só têm de cumprir a forma de uma entrada.
    const fim = todasDeDados.filter(function (e) { return TODOS.indexOf(e.id) !== -1; });
    ok(fim.length === TODOS.length && fim.map(function (e) { return e.id; }).join() === TODOS.join(), '(f) ' + l + ': as ' + TODOS.length + ' entradas já publicadas de dados/ ficam pela mesma ordem');
    todasDeDados.filter(function (e) { return NOVAS.indexOf(e.id) !== -1; }).forEach(function (e) {
      ok(Number.isInteger(e.nivelMinimo) && e.nivelMinimo >= 1 && typeof e.titulo === 'string' && e.titulo !== '' && typeof e.texto === 'string' && e.texto !== '' && !/[<>&]/.test(e.titulo + e.texto), '(f) ' + l + ': a entrada nova «' + e.id + '» tem nível mínimo (inteiro >= 1), título e texto, sem < > &');
    });
    let desde = 0;
    GRUPOS.forEach(function (gr) {
      const grupo = fim.slice(desde, desde + gr.ids.length);
      desde += gr.ids.length;
      ok(grupo.length === gr.ids.length && grupo.every(function (e) { return e.nivelMinimo === gr.nivel && e.imagem === (gr.imagens ? gr.imagens[e.id] : gr.imagem) && !e.manual && e.estacao === undefined && e.meses === undefined && typeof e.titulo === 'string' && typeof e.texto === 'string'; }), '(f) ' + l + ': as 3 do ' + gr.nome + ' são de nível ' + gr.nivel + ', sem manual, estação nem meses' + (gr.imagem ? ' e com a imagem ' + gr.imagem : ', sem imagem'));
    });
  });
  // As 6 dos níveis 5 e 6: título e texto exatos nas 3 línguas, nível mínimo certo, só os campos pedidos, nada de < > & nem de bots ou IA.
  Object.keys(TEXTOS_5_6).forEach(function (id) {
    LINGUAS.forEach(function (l) {
      const e = real.ev('ENCYCLOPEDIA_ENTRIES.' + l + '.filter(function (e) { return e.id === ' + js(id) + '; })[0]');
      const t = TEXTOS_5_6[id];
      ok(!!e && e.titulo === t.titulo[l] && e.texto === t.texto[l] && e.nivelMinimo === t.nivelMinimo, '(f) ' + id + ' (' + l + '): título, texto e nível mínimo exatos');
      ok(!!e && Object.keys(e).sort().join() === 'id,nivelMinimo,texto,titulo', '(f) ' + id + ' (' + l + '): só id, nivelMinimo, titulo e texto: ' + (e && Object.keys(e)));
      ok(!!e && !/[<>&]|https?:|bot\b|bots\b|\bIA\b|inteligência artificial|artificial intelligence|inteligencia artificial/i.test(e.titulo + ' ' + e.texto), '(f) ' + id + ' (' + l + '): sem < > &, links, bots nem IA');
    });
  });
  // A Torta de Azeitão: título e texto exatos nas 3 línguas, um só parágrafo, só os factos pedidos, sem fontes nem links no jogo e com a grafia «YoshiCat».
  {
    const TORTA = {
      pt: { titulo: 'A Torta de Azeitão', texto: 'A Torta de Azeitão é um bolo enrolado de massa fina de ovos, recheado com doce de ovos, e sabe a limão e a canela. A sua origem remonta ao fim do século XIX e deve-se a Manuel Rodrigues, o «Cego». A pastelaria O Cego, em Azeitão, vende as tortas originais desde 1901.' },
      en: { titulo: 'The Azeitão Roll Cake', texto: 'The Torta de Azeitão is a rolled cake made of thin egg batter, filled with doce de ovos (a sweet egg filling), and it tastes of lemon and cinnamon. Its origin goes back to the end of the 19th century, at the hands of Manuel Rodrigues, known as "O Cego". The pastry shop O Cego, in Azeitão, has sold the original tortas since 1901.' },
      es: { titulo: 'La Torta de Azeitão', texto: 'La Torta de Azeitão es un bizcocho enrollado de masa fina de huevos, relleno de dulce de huevos, y sabe a limón y a canela. Su origen se remonta a finales del siglo XIX y se debe a Manuel Rodrigues, el «Cego». La pastelería O Cego, en Azeitão, vende las tortas originales desde 1901.' }
    };
    LINGUAS.forEach(function (l) {
      const e = real.ev('ENCYCLOPEDIA_ENTRIES.' + l + '.filter(function (e) { return e.id === "torta_azeitao_doce"; })[0]');
      ok(!!e && e.titulo === TORTA[l].titulo && e.texto === TORTA[l].texto && e.nivelMinimo === 14 && e.imagem === 'assets/ecras/mesa_azeitao.jpg', '(f) torta_azeitao_doce (' + l + '): título, texto, nível mínimo 14 e imagem exatos');
      ok(!!e && Object.keys(e).sort().join() === 'id,imagem,nivelMinimo,texto,titulo', '(f) torta_azeitao_doce (' + l + '): só id, imagem, nivelMinimo, titulo e texto: ' + (e && Object.keys(e)));
      ok(!!e && e.texto.indexOf('\n') === -1 && !/[<>&]|https?:|www\.|e-konomista|wikipedia|visitlisboa|noponto|\bbot\b|bots\b|\bIA\b|Mestre|Yoshi_Cat|\bdocument\b/i.test(e.titulo + ' ' + e.texto), '(f) torta_azeitao_doce (' + l + '): um só parágrafo, sem < > &, links, fontes, «Mestre», bots nem IA');
    });
  }
  // O Peixe-espada Preto: título e texto exatos nas 3 línguas, um só parágrafo, só os factos pedidos, sem fontes nem links no jogo.
  {
    const PEIXE = {
      pt: { titulo: 'O Peixe-espada Preto', texto: 'O peixe-espada preto é uma das espécies mais importantes da pesca local e uma referência da gastronomia de Sesimbra. O espinhel (palangre), a que os pescadores chamam «aparelho», é uma das artes de pesca mais tradicionais de Sesimbra. A Câmara Municipal de Sesimbra tem organizado semanas gastronómicas dedicadas ao peixe-espada preto, para dar a conhecer a espécie capturada pelos barcos sesimbrenses.' },
      en: { titulo: 'The Black Scabbardfish', texto: 'The black scabbardfish is one of the most important species in local fishing and a reference in Sesimbra\'s gastronomy. The longline (espinhel, or palangre), which the fishermen call the "aparelho", is one of the most traditional fishing methods in Sesimbra. The Sesimbra Municipal Council has organised gastronomic weeks dedicated to the black scabbardfish, to make known the species caught by the boats of Sesimbra.' },
      es: { titulo: 'El Pez Sable Negro', texto: 'El pez sable negro es una de las especies más importantes de la pesca local y una referencia de la gastronomía de Sesimbra. El palangre (espinhel), al que los pescadores llaman «aparelho», es una de las artes de pesca más tradicionales de Sesimbra. El Ayuntamiento de Sesimbra ha organizado semanas gastronómicas dedicadas al pez sable negro, para dar a conocer la especie capturada por los barcos de Sesimbra.' }
    };
    LINGUAS.forEach(function (l) {
      const e = real.ev('ENCYCLOPEDIA_ENTRIES.' + l + '.filter(function (e) { return e.id === "peixe_espada_preto"; })[0]');
      ok(!!e && e.titulo === PEIXE[l].titulo && e.texto === PEIXE[l].texto && e.nivelMinimo === 15 && e.imagem === 'assets/ecras/mesa_sesimbra.jpg', '(f) peixe_espada_preto (' + l + '): título, texto, nível mínimo 15 e imagem exatos');
      ok(!!e && Object.keys(e).sort().join() === 'id,imagem,nivelMinimo,texto,titulo', '(f) peixe_espada_preto (' + l + '): só id, imagem, nivelMinimo, titulo e texto: ' + (e && Object.keys(e)));
      ok(!!e && e.texto.indexOf('\n') === -1 && !/[<>&]|https?:|www\.|visitsesimbra|sesimbra\.pt|rcaap|\bbot\b|bots\b|\bIA\b|Mestre|Yoshi_Cat|\bdocument\b/i.test(e.titulo + ' ' + e.texto), '(f) peixe_espada_preto (' + l + '): um só parágrafo, sem < > &, links, fontes, «Mestre», bots nem IA');
    });
  }
  const codigo = fs.readFileSync(path.join(RAIZ, 'dados', 'enciclopedia.js'), 'utf8').replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
  ok((codigo.match(/dadosAcrescentar\(/g) || []).length === instantaneo.total('enciclopedia') && TODOS.every(function (id) { return codigo.indexOf("id: '" + id + "'") !== -1; }), '(f) dados/enciclopedia.js devia ter só as ' + instantaneo.total('enciclopedia') + ' chamadas do instantâneo (e as ' + TODOS.length + ' já publicadas)');
}

// =====================================================================
// (a) Nível mínimo: sorteio, desbloqueio, Enciclopédia, totais
// =====================================================================
{
  const g = abrir();
  ok(g.ev('dadosAcrescentar("enciclopedia", ' + js(entradaTeste()) + ')') === true, '(a) a entrada de teste devia entrar');
  LINGUAS.forEach(function (l) {
    const e = g.ev('ENCYCLOPEDIA_ENTRIES.' + l + '[ENCYCLOPEDIA_ENTRIES.' + l + '.length - 1]');
    ok(e.id === 'cultura_t11' && e.titulo === 'Cultura de teste [' + l + ']' && e.texto === 'Texto de teste [' + l + ']' && e.nivelMinimo === 11, '(a) a entrada devia estar nas 3 línguas, cada uma com o seu texto (' + l + ')');
  });
  ok(g.ev('DADOS_ACRESCENTADOS.enciclopedia.length') === 1, '(a) DADOS_ACRESCENTADOS devia registar a entrada');

  // Nível 4.
  jogador(g, REP_NIVEL_4, false); lingua(g, 'pt');
  ok(g.ev('nivelPelaReputacao(state.reputacao)') === 4, '(a) o jogador devia estar no nível 4');
  ok(g.ev('encyclopediaEntries().length') === 34, '(a) nível 4: a lista do jogo devia ter só as 34 de hoje');
  ok(g.ev("entradasBloqueadas().some(function (e) { return e.id === 'cultura_t11'; })") === false, '(a) nível 4: não devia entrar no sorteio');
  ok(g.ev("desbloquearEntradaEnciclopedia('cultura_t11')") === null && g.ev('state.encyclopedia.unlocked.length') === 0 && g.ev('state.conhecimento') === 0, '(a) nível 4: não se devia desbloquear por uma ação (nem somar Conhecimento)');
  g.ev('renderEnciclopedia();');
  let h = g.el('enciclopedia-container').innerHTML;
  ok(h.indexOf('Cultura de teste') === -1 && (h.match(/encyclopedia-card/g) || []).length === 34 && h.indexOf('0 / 34') !== -1, '(a) nível 4: a Enciclopédia não devia mostrar a entrada (nem como cartão bloqueado): 34 cartões');
  for (let i = 0; i < 80; i++) g.ev('enterExplorar();');
  ok(g.ev("state.encyclopedia.unlocked.indexOf('cultura_t11')") === -1, '(a) nível 4: o Explorar nunca devia desbloqueá-la');
  // Um jogador antigo (tudo aberto por ecrã) NÃO ultrapassa o nível mínimo.
  jogador(g, 0, true);
  ok(g.ev("ecraDesbloqueado('enciclopedia')") === true && g.ev("entradasBloqueadas().some(function (e) { return e.id === 'cultura_t11'; })") === false && g.ev("desbloquearEntradaEnciclopedia('cultura_t11')") === null, '(a) jogador antigo: continua a não ver a entrada antes do nível 11');

  // Nível 11.
  jogador(g, REP_NIVEL_11, false);
  ok(g.ev('nivelPelaReputacao(state.reputacao)') === 11, '(a) o jogador devia estar no nível 11');
  ok(g.ev('encyclopediaEntries().length') === 35, '(a) nível 11: a lista do jogo devia ter 35');
  ok(g.ev("entradasBloqueadas().some(function (e) { return e.id === 'cultura_t11'; })") === true, '(a) nível 11: devia entrar no sorteio');
  g.ev('renderEnciclopedia();');
  h = g.el('enciclopedia-container').innerHTML;
  ok((h.match(/encyclopedia-card/g) || []).length === 35 && h.indexOf('0 / 35') !== -1, '(a) nível 11: a Enciclopédia devia ter 35 cartões (a nova bloqueada, como as outras)');
  abrirTodasMenos(g, ['cultura_t11']);
  g.ev('enterExplorar();');
  ok(g.ev("state.encyclopedia.unlocked.indexOf('cultura_t11') !== -1") && g.ev('state.conhecimento') === 1, '(a) nível 11: o Explorar devia desbloqueá-la');
  g.ev('renderEnciclopedia();');
  h = g.el('enciclopedia-container').innerHTML;
  ok(h.indexOf('Cultura de teste [pt]') !== -1 && h.indexOf('Texto de teste [pt]') !== -1 && h.indexOf('35 / 35') !== -1, '(a) nível 11: depois de desbloqueada, a Enciclopédia mostra-a (35 / 35)');
  jogador(g, REP_NIVEL_11, false);
  const nova = g.ev("desbloquearEntradaEnciclopedia('cultura_t11')");
  ok(nova && nova.id === 'cultura_t11' && nova.titulo === 'Cultura de teste [pt]', '(a) nível 11: a ação devia desbloqueá-la e devolver a entrada na língua atual');
  // Um jogador antigo no nível 11 também a tem.
  jogador(g, REP_NIVEL_11, true);
  ok(g.ev("entradasBloqueadas().some(function (e) { return e.id === 'cultura_t11'; })") === true, '(a) jogador antigo no nível 11: também a vê');
  // As entradas de hoje continuam com o seu comportamento: manual e estação nunca saem do sorteio.
  jogador(g, REP_NIVEL_11, false);
  ok(g.ev("entradasBloqueadas().every(function (e) { return !e.manual; })"), '(a) as entradas manuais continuam fora do sorteio');
  // A entrada nova também pode ser manual e/ou de estação (os campos de hoje).
  ok(g.ev('dadosAcrescentar("enciclopedia", ' + js(entradaTeste({ id: 'cultura_manual_t', manual: true, estacao: 'inverno', meses: [1, 2] })) + ')') === true, '(a) manual, estacao e meses opcionais devem entrar');
  ok(g.ev("entradasBloqueadas().some(function (e) { return e.id === 'cultura_manual_t'; })") === false, '(a) a entrada nova manual não entra no sorteio');
}

// =====================================================================
// (b) «Todo o conhecimento desbloqueado» e os totais só contam o que está disponível
// =====================================================================
{
  const g = abrir();
  g.ev('dadosAcrescentar("enciclopedia", ' + js(entradaTeste()) + ')');
  const MSG = g.ev("t('explorar.tudoDesbloqueado')");
  // Nível 4 com as 34 de hoje abertas: já sabe tudo o que existe PARA ELE.
  jogador(g, REP_NIVEL_4, false); lingua(g, 'pt');
  abrirTodasMenos(g, []);
  ok(g.ev('state.encyclopedia.unlocked.length') === 34, '(b) preparação: 34 abertas');
  g.ev('enterExplorar();');
  let h = g.el('explorar-container').innerHTML;
  ok(h.indexOf(esc(MSG)) !== -1 && h.indexOf('34 / 34') !== -1, '(b) nível 4: a mensagem de «todo o conhecimento» devia sair, com 34 / 34, sem contar a entrada do nível 11');
  ok(g.ev('tituloEspecialCumprido()') === true, '(b) nível 4: o Guardião conta só as disponíveis (34 de 34)');
  ok(g.ev('conquistasTotalEnciclopedia()') === 34 && g.ev('CONQUISTAS_CONFIG.filter(function (c) { return c.id === "sabio"; })[0].cumprida()') === true, '(b) nível 4: o Sábio conta só as disponíveis (34)');
  ok(g.ev("capitulosResolverAlvo('totalEnciclopedia')") === 34, '(b) nível 4: o alvo totalEnciclopedia conta 34');
  // Nível 11 com as mesmas 34: já falta uma.
  g.ev('state.reputacao = ' + REP_NIVEL_11 + ';');
  g.ev('enterExplorar();');
  ok(g.ev("state.encyclopedia.unlocked.indexOf('cultura_t11') !== -1"), '(b) nível 11: com 34 abertas, o Explorar devia dar a que falta');
  jogador(g, REP_NIVEL_11, false);
  abrirTodasMenos(g, ['cultura_t11']);
  ok(g.ev('tituloEspecialCumprido()') === false && g.ev('conquistasTotalEnciclopedia()') === 35 && g.ev('CONQUISTAS_CONFIG.filter(function (c) { return c.id === "sabio"; })[0].cumprida()') === false, '(b) nível 11: com 34 de 35 o Guardião e o Sábio ainda não valem');
  ok(g.ev("capitulosResolverAlvo('totalEnciclopedia')") === 35, '(b) nível 11: o alvo totalEnciclopedia conta 35');
  g.ev('state.encyclopedia.unlocked.push("cultura_t11");');
  ok(g.ev('tituloEspecialCumprido()') === true, '(b) nível 11: com as 35 o Guardião vale');
  // A medalha já ganha antes não se perde com entradas novas.
  jogador(g, REP_NIVEL_11, false);
  g.ev('state.conquistasGanhas = { guardiao: true };');
  ok(g.ev('tituloEspecialDesbloqueado()') === true, '(b) quem já tinha o Guardião continua a tê-lo');
}

// =====================================================================
// (c) Entradas mal escritas são ignoradas, sem erro, sem mudar nada
// =====================================================================
{
  const g = abrir();
  const antes = estadoDasListas(g);
  function ignorada(entrada, porque, tipo) {
    const a = estadoDasListas(g);
    const n = g.avisos.length;
    let r;
    try { r = g.ev('dadosAcrescentar(' + js(tipo || 'enciclopedia') + ', ' + js(entrada) + ')'); } catch (e) { ok(false, '(c) ' + porque + ': lançou erro (' + e.message + ')'); return; }
    ok(r === false, '(c) ' + porque + ': devia devolver false');
    ok(g.avisos.length === n + 1 && g.avisos[n].indexOf('[dados]') === 0, '(c) ' + porque + ': devia fazer um console.warn');
    ok(estadoDasListas(g) === a, '(c) ' + porque + ': não devia mudar nada');
  }
  const base = entradaTeste;
  ignorada(Object.assign(base(), { id: 'origem' }), 'id igual a uma entrada de hoje');
  ignorada(Object.assign(base(), { id: 'vindimasMaisCedo' }), 'id (com maiúsculas) igual a uma entrada de hoje');
  ignorada(Object.assign(base(), { id: 'Cultura-T' }), 'id mal formado (maiúscula e hífen)');
  ignorada(Object.assign(base(), { id: 'camelCase' }), 'id com maiúsculas');
  ignorada(Object.assign(base(), { id: 'com espaco' }), 'id com espaço');
  ignorada(Object.assign(base(), { id: '' }), 'id vazio');
  ignorada(Object.assign(base(), { id: undefined }), 'sem id');
  ignorada(Object.assign(base(), { titulo: { pt: 'a', en: 'b' } }), 'título sem es');
  ignorada(Object.assign(base(), { titulo: undefined }), 'sem título');
  ignorada(Object.assign(base(), { texto: { pt: 'a', en: ' ', es: 'c' } }), 'texto com uma língua vazia');
  ignorada(Object.assign(base(), { texto: 'só um texto' }), 'texto que não é { pt, en, es }');
  ignorada(Object.assign(base(), { nivelMinimo: undefined }), 'sem nivelMinimo');
  ignorada(Object.assign(base(), { nivelMinimo: 0 }), 'nivelMinimo 0');
  ignorada(Object.assign(base(), { nivelMinimo: -3 }), 'nivelMinimo negativo');
  ignorada(Object.assign(base(), { nivelMinimo: '11' }), 'nivelMinimo em texto');
  ignorada(Object.assign(base(), { nivelMinimo: 2.5 }), 'nivelMinimo que não é inteiro');
  ignorada(Object.assign(base(), { imagem: 'http://exemplo.pt/a.jpg' }), 'imagem de fora');
  ignorada(Object.assign(base(), { imagem: 'javascript:alert(1)' }), 'imagem javascript:');
  ignorada(Object.assign(base(), { imagem: 'assets/../js/state.js' }), 'imagem com ..');
  ignorada(Object.assign(base(), { imagem: 'assets/ecras/a.jpg" onerror="x' }), 'imagem com aspas');
  ignorada(Object.assign(base(), { imagem: 'imagens/a.jpg' }), 'imagem fora de assets/');
  ignorada(Object.assign(base(), { imagem: 7 }), 'imagem que não é texto');
  ignorada(Object.assign(base(), { meses: [13] }), 'mês 13');
  ignorada(Object.assign(base(), { meses: [] }), 'meses vazio');
  ignorada(Object.assign(base(), { meses: 'janeiro' }), 'meses que não é lista');
  ignorada(Object.assign(base(), { estacao: 'monção' }), 'estação que não existe');
  ignorada(Object.assign(base(), { manual: false }), 'manual que não é true');
  ignorada('uma entrada solta', 'entrada que não é objeto');
  ignorada(null, 'entrada null');
  ignorada([base()], 'entrada que é uma lista');
  // Id que existe só numa língua (a lista em en tem um id que as outras não têm): continua a ser recusado.
  g.ev("ENCYCLOPEDIA_ENTRIES.en.push({ id: 'so_em_en_t', titulo: 'x', texto: 'y' });");
  const comExtra = estadoDasListas(g);
  const n = g.avisos.length;
  ok(g.ev('dadosAcrescentar("enciclopedia", ' + js(base({ id: 'so_em_en_t' })) + ')') === false && g.avisos.length === n + 1 && estadoDasListas(g) === comExtra, '(c) um id que já existe em QUALQUER língua é recusado');
  g.ev("ENCYCLOPEDIA_ENTRIES.en.pop();");
  ok(estadoDasListas(g) === antes, '(c) preparação: listas de volta ao início');
  // Uma boa entra uma só vez; repetir não a substitui; só copia os campos que conhece.
  const boa = base({ id: 'boa_t', perigo: '<script>', extra: { a: 1 }, imagem: 'assets/ecras/enciclopedia_magusto.jpg', meses: [3, 4], estacao: 'primavera', manual: true });
  ok(g.ev('dadosAcrescentar("enciclopedia", ' + js(boa) + ')') === true, '(c) a entrada boa devia entrar');
  LINGUAS.forEach(function (l) {
    const e = g.ev('ENCYCLOPEDIA_ENTRIES.' + l + '[ENCYCLOPEDIA_ENTRIES.' + l + '.length - 1]');
    ok(Object.keys(e).sort().join() === 'estacao,id,imagem,manual,meses,nivelMinimo,texto,titulo', '(c) só devia copiar os campos que conhece (' + l + '): ' + Object.keys(e).join());
  });
  const apos = estadoDasListas(g);
  ignorada(Object.assign(base({ id: 'boa_t' }), { titulo: T3('Outro título') }), 'id repetido (já acrescentado)');
  ok(estadoDasListas(g) === apos, '(c) repetir o id não devia substituir a entrada');
  ignorada(base(), 'tipo desconhecido', 'enciclopedias');
  // Sem a lista no jogo (ordem dos scripts errada): ignorada, sem erro.
  const sem = abrirJogo({ jsDir: JS_DIR, dadosDir: null });
  const antesSem = sem.ev('typeof ENCYCLOPEDIA_ENTRIES');
  ok(antesSem === 'undefined', '(c) preparação: sem explorar.js não há ENCYCLOPEDIA_ENTRIES');
  let rs;
  try { rs = sem.ev('dadosAcrescentar("enciclopedia", ' + js(base()) + ')'); } catch (e) { ok(false, '(c) sem a lista lançou erro'); }
  ok(rs === false, '(c) sem a lista de entradas devia ser ignorada');
}

// =====================================================================
// (d) Escape: o ecrã nunca parte
// =====================================================================
{
  const PERIGO = { pt: 'Título <b>pt</b> & "aspas" d\'ouro <script>alert(1)</script>', en: 'Title <b>en</b> & "quotes" d\'or <script>alert(1)</script>', es: 'Título <b>es</b> & "comillas" d\'oro <script>alert(1)</script>' };
  const TEXTO = { pt: 'Texto <i>pt</i> & <img src=x onerror=alert(1)> "q" \'p\' <script>alert(2)</script>', en: 'Text <i>en</i> & <img src=x onerror=alert(1)> "q" \'p\' <script>alert(2)</script>', es: 'Texto <i>es</i> & <img src=x onerror=alert(1)> "q" \'p\' <script>alert(2)</script>' };
  const g = abrir();
  ok(g.ev('dadosAcrescentar("enciclopedia", ' + js({ id: 'perigo_t', titulo: PERIGO, texto: TEXTO, nivelMinimo: 11, imagem: 'assets/ecras/enciclopedia_magusto.jpg' }) + ')') === true, '(d) a entrada de teste devia entrar (o validador do jogo aceita < > &; é o verificar-dados.js que os recusa)');
  ok(fs.existsSync(path.join(RAIZ, 'assets/ecras/enciclopedia_magusto.jpg')), '(d) preparação: a imagem de teste existe');
  LINGUAS.forEach(function (l) {
    jogador(g, REP_NIVEL_11, false); lingua(g, l);
    abrirTodasMenos(g, []);
    g.ev('renderEnciclopedia();');
    const h = g.el('enciclopedia-container').innerHTML;
    ok(h.indexOf('<script') === -1 && h.indexOf('<b>') === -1 && h.indexOf('<i>') === -1 && h.indexOf('<img src=x') === -1, '(d) ' + l + ': sem <script>, <b>, <i> nem <img src=x> a sério');
    ok(h.indexOf('<h3>' + esc(PERIGO[l]) + '</h3>') !== -1 && h.indexOf('<p>' + esc(TEXTO[l]) + '</p>') !== -1, '(d) ' + l + ': o título e o texto saem escapados, uma só vez');
    ok(h.indexOf('&amp;amp;') === -1 && h.indexOf('&amp;lt;') === -1 && h.indexOf('&amp;quot;') === -1 && h.indexOf('&amp;#39;') === -1, '(d) ' + l + ': nada escapado duas vezes');
    ok(h.indexOf('<img src="assets/ecras/enciclopedia_magusto.jpg" alt="">') !== -1, '(d) ' + l + ': a imagem sai como sempre');
    // Defesa a mais: mesmo que uma imagem com aspas chegasse à lista (o dadosAcrescentar recusa-a), a Enciclopédia escapa-a.
    g.ev(`ENCYCLOPEDIA_ENTRIES.${l}.push({ id: 'imagem_t', titulo: 'T', texto: 'X', imagem: 'assets/a.jpg" onerror="alert(1)', nivelMinimo: 1 }); state.encyclopedia.unlocked.push('imagem_t'); renderEnciclopedia();`);
    const hi = g.el('enciclopedia-container').innerHTML;
    ok(hi.indexOf('onerror="alert(1)') === -1 && hi.indexOf('src="assets/a.jpg&quot; onerror=&quot;alert(1)"') !== -1, '(d) ' + l + ': a imagem com aspas sai escapada e não abre um atributo novo');
    g.ev(`ENCYCLOPEDIA_ENTRIES.${l}.pop(); state.encyclopedia.unlocked.pop();`);
    // O Explorar: a entrada nova no cartão da Enciclopédia.
    jogador(g, REP_NIVEL_11, false);
    abrirTodasMenos(g, ['perigo_t']);
    g.ev('enterExplorar();');
    const x = g.el('explorar-container').innerHTML;
    ok(x.indexOf('<script') === -1 && x.indexOf('<b>') === -1 && x.indexOf(escExplorar(PERIGO[l])) !== -1 && x.indexOf('&amp;amp;') === -1, '(d) ' + l + ': o cartão da Enciclopédia no Explorar escapa o título, uma só vez');
  });
}

// =====================================================================
// (e) O estado guardado só tem ids, e carrega se a entrada deixar de existir
// =====================================================================
{
  const g = abrir();
  g.ev('dadosAcrescentar("enciclopedia", ' + js(entradaTeste({ titulo: T3('Titulo secreto'), texto: T3('Texto secreto') })) + ')');
  jogador(g, REP_NIVEL_11, false); lingua(g, 'pt');
  abrirTodasMenos(g, ['cultura_t11']);
  g.ev('enterExplorar();'); // desbloqueia e grava
  const salvo = g.guardado.yoshicat_quinta_state_v2;
  ok(typeof salvo === 'string' && salvo.length > 100, '(e) devia ter gravado o estado');
  const estado = JSON.parse(salvo);
  ok(estado.encyclopedia.unlocked.indexOf('cultura_t11') !== -1, '(e) o estado guarda o id da entrada');
  ok(salvo.indexOf('Titulo secreto') === -1 && salvo.indexOf('Texto secreto') === -1, '(e) o estado não guarda nenhum texto da entrada (só ids)');
  ok(salvo.indexOf('nivelMinimo') === -1, '(e) o estado não guarda o nivelMinimo');

  // Jogo B: a entrada deixou de existir (nem o nível 11 do teste: o jogo de origem). O jogador tinha o id dela e
  // 33 das 34 de hoje (falta a «origem»): a contar só os ids que existem são 33; a contar todos os ids seriam 34.
  estado.encyclopedia.unlocked = estado.encyclopedia.unlocked.filter(function (i) { return i !== 'origem'; });
  ok(estado.encyclopedia.unlocked.length === 34 && estado.encyclopedia.unlocked.indexOf('cultura_t11') !== -1, '(e) preparação: 33 de hoje + o id solto');
  const b = abrir({ estadoGuardado: JSON.stringify(estado), nivel11: false }); lingua(b, 'pt');
  ok(b.ev("state.encyclopedia.unlocked.indexOf('cultura_t11') !== -1"), '(e) o id solto continua guardado (nunca se apaga)');
  let erro = null;
  try { b.ev('renderEnciclopedia();'); } catch (e) { erro = e.message; }
  ok(erro === null, '(e) o jogo devia carregar e desenhar a Enciclopédia sem erro: ' + erro);
  const hb = b.el('enciclopedia-container').innerHTML;
  ok(!/NaN|undefined|null/.test(hb), '(e) sem NaN, undefined nem null no ecrã: ' + hb.slice(0, 200));
  ok(b.ev('encyclopediaContarDesbloqueadas()') === 33, '(e) o id solto não conta nos totais (33 das de hoje)');
  ok(b.el('enciclopedia-container').innerHTML.indexOf('33 / 34') !== -1, '(e) a Enciclopédia mostra 33 / 34, sem inflar');
  ok(b.ev('tituloEspecialCumprido()') === false, '(e) com o id solto, o Guardião não vale por engano (falta uma de hoje)');
  // O Explorar do jogo B desenha sem erro e ainda dá a que falta.
  try { b.ev('enterExplorar();'); } catch (e) { ok(false, '(e) o Explorar devia desenhar sem erro: ' + e.message); }
  ok(!/NaN|undefined|null/.test(b.el('explorar-container').innerHTML), '(e) o Explorar sem NaN, undefined nem null');
  ok(b.ev('encyclopediaContarDesbloqueadas()') === 34 && b.ev("state.encyclopedia.unlocked.indexOf('origem')") !== -1, '(e) o Explorar devia continuar a dar as que faltam');

  // Jogo C: a entrada volta. Nada se repete.
  const c = abrir({ estadoGuardado: JSON.stringify(estado) }); lingua(c, 'pt');
  c.ev('dadosAcrescentar("enciclopedia", ' + js(entradaTeste({ titulo: T3('Titulo secreto'), texto: T3('Texto secreto') })) + ')');
  c.ev('renderEnciclopedia();');
  ok(c.el('enciclopedia-container').innerHTML.indexOf('Titulo secreto [pt]') !== -1, '(e) com a entrada de volta, aparece desbloqueada');
  ok(c.ev("desbloquearEntradaEnciclopedia('cultura_t11')") === null, '(e) já desbloqueada: não se desbloqueia outra vez');
}

if (falhas) { console.log(falhas + ' falha(s)'); process.exit(1); }
console.log('OK');
