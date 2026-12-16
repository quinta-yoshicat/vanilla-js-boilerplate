// Auxiliar dos verificar-*.js (não é um teste): lê o instantâneo de ids dados/ids-publicados.json (a lista, por tipo, dos ids que o
// jogo carrega de dados/; só cresce; quem o mantém é scripts/sincronizar-dados.js --aplicar) para os testes de dados/ não terem
// totais nem listas de ids escritos à mão: uma PR que só acrescenta entradas em dados/ não obriga a mexer neles.
//
//   ids(tipo)      os ids do tipo ('visitas', 'niveis', 'historias', 'capitulos', 'enciclopedia', 'palavras', 'provas', 'objetivos')
//   total(tipo)    quantos são
//   ficheiro(f)    os ids que devem estar no ficheiro dados/f (ex.: 'palavras.js' -> os de 'palavras')
//   soltas()       os ids da Enciclopédia que NÃO são de um pacote de nível (os que entram no grupo «antes do nível 11»: níveis 5 a 10
//                  e entradas soltas), pela ordem do instantâneo; PACOTES_DE_NIVEL são os ids dos pacotes dos níveis 11 a 28 (e as 3
//                  entradas extra dos níveis 13, 14 e 15), que não mudam
//   soltasAteNivel(n)  quantas das soltas já existem para um jogador de nível n (as que têm nivelMinimo <= n; lido de dados/enciclopedia.js)
//   igual(a, b)    as duas listas têm os mesmos ids (sem olhar à ordem; a ordem de carga prova-se noutro sítio)
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const CAMINHO = path.join(__dirname, '..', 'dados', 'ids-publicados.json');
const TIPOS = ['visitas', 'niveis', 'historias', 'capitulos', 'enciclopedia', 'palavras', 'provas', 'objetivos', 'rimas'];
const FICHEIRO_DO_TIPO = { 'visitas.js': 'visitas', 'niveis.js': 'niveis', 'historias.js': 'historias', 'capitulos.js': 'capitulos', 'objetivos.js': 'objetivos', 'enciclopedia.js': 'enciclopedia', 'palavras.js': 'palavras', 'provas.js': 'provas', 'rimas.js': 'rimas' };

// Os pacotes dos níveis 11 a 28 (3 entradas da Enciclopédia cada) e as 3 extra que ficam a seguir às de Palmela, Azeitão e Sesimbra.
const PACOTES_DE_NIVEL = [
  'arrabida_biosfera', 'arrabida_plantas', 'arrabida_mar',
  'sado_reserva', 'sado_golfinhos', 'sado_troia',
  'palmela_castelo', 'palmela_capelo', 'palmela_castelao', 'festa_vindimas_palmela',
  'azeitao_queijo', 'azeitao_adega', 'azeitao_palacio', 'torta_azeitao_doce',
  'sesimbra_castelo', 'sesimbra_vila', 'sesimbra_espichel', 'peixe_espada_preto',
  'setubal_forte', 'setubal_roxo', 'setubal_familias',
  'sal_alcacer', 'sal_setubal', 'sal_redura',
  'arroz_arrozais', 'arroz_carolino', 'arroz_consumo',
  'sobreiro_cortica', 'sobreiro_assobiador', 'sobreiro_rolha',
  'bocage_poeta', 'bocage_casa', 'bocage_dia',
  'favaios_moscatel', 'favaios_adega', 'favaios_planalto',
  'douro_1756', 'douro_unesco', 'douro_vales',
  'rabelo_barco', 'rabelo_gaia', 'rabelo_regata',
  'porto_centro', 'porto_ponte', 'porto_aguardente',
  'verde_1908', 'verde_ramada', 'verde_alvarinho',
  'talha_romana', 'talha_frades', 'talha_cucufate',
  'pico_currais', 'pico_verdelho', 'pico_museu',
  'madeira_levadas', 'madeira_roda', 'madeira_estufa'
];

const dados = JSON.parse(fs.readFileSync(CAMINHO, 'utf8'));
TIPOS.forEach(function (t) {
  if (!Array.isArray(dados[t])) throw new Error('dados/ids-publicados.json: falta a lista «' + t + '» (corre node scripts/sincronizar-dados.js --aplicar)');
});

function ids(tipo) {
  if (!Array.isArray(dados[tipo])) throw new Error('tipo desconhecido: ' + tipo);
  return dados[tipo].slice();
}
function total(tipo) { return ids(tipo).length; }
function ficheiro(f) {
  if (!FICHEIRO_DO_TIPO[f]) throw new Error('ficheiro de dados desconhecido: ' + f);
  return ids(FICHEIRO_DO_TIPO[f]);
}
function soltas() { return ids('enciclopedia').filter(function (id) { return PACOTES_DE_NIVEL.indexOf(id) === -1; }); }
// O nivelMinimo de cada entrada de dados/enciclopedia.js (o ficheiro corrido com um dadosAcrescentar() que só guarda o que recebe).
function nivelMinimoDeDados() {
  const r = {};
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'dados', 'enciclopedia.js'), 'utf8'), vm.createContext({ dadosAcrescentar: function (t, e) { r[e.id] = e.nivelMinimo; return true; } }), { filename: 'dados/enciclopedia.js' });
  return r;
}
function soltasAteNivel(n) {
  const minimos = nivelMinimoDeDados();
  return soltas().filter(function (id) { return minimos[id] <= n; }).length;
}
function igual(a, b) { return a.length === b.length && a.slice().sort().join() === b.slice().sort().join(); }

module.exports = { ids, total, ficheiro, soltas, soltasAteNivel, igual, PACOTES_DE_NIVEL, TIPOS };
