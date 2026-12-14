#!/usr/bin/env node
// O NÍVEL 24 REAL, «Moscatel do Porto» (Parte 3, O País, continua o rabelo do nível 23: o rio chega ao Porto), que vive só como dados (dados/niveis.js, historias.js,
// enciclopedia.js e capitulos.js): o nível (19350 de Reputação), a história de 4 falas (a 1.ª com a foto assets/ecras/ribeira_do_porto.jpg e a 3.ª com assets/ecras/ponte_luis_porto.jpg, SEM som), as 3
// histórias do Porto na Enciclopédia (nível mínimo 24; só a segunda leva imagem) e o capítulo 24 «O Porto à beira-rio» (critério temIds nessas 3).
// Só traz os textos e números do nível: a prova em si está no auxiliar scripts/_pacote-nivel.js. Textos escritos aqui, à parte (não lidos de dados/).
//
// Uso: node scripts/verificar-nivel-24.js
// JS_DIR=pasta  DADOS_DIR=pasta  correm sobre outra versão dos js/ ou dos dados/ (para provar que o teste apanha o que se estraga).
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const { correr } = require('./_pacote-nivel');

correr({
  nivel: 24,
  imagens: { porto_ponte: 'assets/ecras/ponte_luis_porto.jpg' },
  limiares: [0, 15, 50, 120, 300, 600, 1000, 1500, 2100, 2800, 3650, 4550, 5500, 6500, 7550, 8650, 9850, 11050, 12350, 13750, 15150, 16550, 17950, 19350],
  nome: { pt: 'Moscatel do Porto', en: 'Porto Moscatel', es: 'Moscatel de Oporto' },
  nomeAnt: { pt: 'Moscatel do Rabelo', en: 'Rabelo Moscatel', es: 'Moscatel del Rabelo' },
  foto: 'assets/ecras/ribeira_do_porto.jpg',
  fotoRaiz: 'ribeira_do_porto.jpg',
  fotosExtra: { 3: 'assets/ecras/ponte_luis_porto.jpg' }, // a fala 3 também leva foto (as falas 2 e 4 não)
  falas: [
    {
      pt: 'Seguimos o rio com os rabelos e, de repente, o Douro abriu-se numa cidade inteira, a subir pela colina. Eu e o Chizo chegámos à Ribeira, no Porto, mesmo à beira da água.',
      en: 'We followed the river with the rabelos and, all of a sudden, the Douro opened onto a whole city climbing up the hill. Chizo and I reached the Ribeira, in Porto, right beside the water.',
      es: 'Seguimos el río con los rabelos y, de repente, el Duero se abrió a una ciudad entera, que sube por la colina. Chizo y yo llegamos a la Ribeira, en Oporto, justo a orillas del agua.'
    },
    {
      pt: 'Chizo, foi aqui que o rio encontrou o mar, e foi daqui que o nome do Porto nasceu: os romanos chamavam-lhe Portus, que quer dizer porto.',
      en: 'Chizo, this is where the river met the sea, and this is where the name of Porto was born: the Romans called it Portus, which means port.',
      es: 'Chizo, aquí fue donde el río se encontró con el mar, y de aquí nació el nombre de Oporto: los romanos la llamaban Portus, que quiere decir puerto.'
    },
    {
      pt: 'Olha lá para cima, Chizo! Uma ponte de ferro com dois andares, um por cima do outro, a ligar o Porto a Gaia. O Chizo ladrou de contente e eu segurei o chapéu por causa do vento.',
      en: 'Look up there, Chizo! An iron bridge with two levels, one above the other, linking Porto to Gaia. Chizo barked happily and I held on to my hat because of the wind.',
      es: '¡Mira hacia arriba, Chizo! Un puente de hierro con dos pisos, uno encima del otro, que une Oporto con Gaia. Chizo ladró contento y yo sujeté el sombrero por el viento.'
    },
    {
      pt: 'Daqui já se vê o armazém do vinho do outro lado. Vamos à Enciclopédia descobrir o que o Porto tem a ver com o nosso Moscatel?',
      en: 'From here I can already see the wine warehouse on the other side. Shall we go to the Encyclopedia and find out what Porto has to do with our Moscatel?',
      es: 'Desde aquí ya se ve el almacén del vino al otro lado. ¿Vamos a la Enciclopedia a descubrir qué tiene que ver Oporto con nuestro Moscatel?'
    }
  ],
  ids: ['porto_centro', 'porto_ponte', 'porto_aguardente'],
  enc: {
    porto_centro: {
      titulo: { pt: 'O centro histórico do Porto', en: 'The Historic Centre of Porto', es: 'El centro histórico de Oporto' },
      texto: {
        pt: 'O centro histórico do Porto é Património Mundial da UNESCO desde 1996. Fica nas colinas sobre a foz do Douro e tem 2000 anos: os romanos chamaram-lhe Portus, o nome do «porto».',
        en: 'The historic centre of Porto has been a UNESCO World Heritage Site since 1996. It stands on the hills above the mouth of the Douro and is 2000 years old: the Romans called it Portus, the name for a “port”.',
        es: 'El centro histórico de Oporto es Patrimonio Mundial de la UNESCO desde 1996. Está en las colinas sobre la desembocadura del Duero y tiene 2000 años: los romanos lo llamaron Portus, el nombre del «puerto».'
      }
    },
    porto_ponte: {
      titulo: { pt: 'A ponte de dois andares', en: 'The Two-Level Bridge', es: 'El puente de dos pisos' },
      texto: {
        pt: 'A Ponte Luís I liga o Porto a Vila Nova de Gaia por cima do Douro. É de ferro, tem dois tabuleiros, um por cima do outro, e foi construída entre 1881 e 1886.',
        en: 'The Luís I Bridge links Porto to Vila Nova de Gaia above the Douro. It is made of iron, has two decks, one above the other, and was built between 1881 and 1886.',
        es: 'El Puente Luís I une Oporto con Vila Nova de Gaia por encima del Duero. Es de hierro, tiene dos tableros, uno encima del otro, y se construyó entre 1881 y 1886.'
      }
    },
    porto_aguardente: {
      titulo: { pt: 'O Porto e o Moscatel do Douro', en: 'Port and the Douro Moscatel', es: 'El Oporto y el Moscatel del Duero' },
      texto: {
        pt: 'O vinho do Porto faz-se parando a fermentação do mosto com aguardente de uva. A aguardente do Porto e a do Moscatel do Douro são certificadas pelo mesmo instituto, o IVDP.',
        en: 'Port wine is made by stopping the fermentation of the must with grape spirit. The spirit for Port and for the Douro Moscatel is certified by the same institute, the IVDP.',
        es: 'El vino de Oporto se hace parando la fermentación del mosto con aguardiente de uva. El aguardiente del Oporto y el del Moscatel del Duero los certifica el mismo instituto, el IVDP.'
      }
    }
  },
  cap: {
    titulo: { pt: 'O Porto à beira-rio', en: 'Porto by the River', es: 'Oporto junto al río' },
    objetivo: { pt: 'Descobre as 3 histórias do Porto na Enciclopédia.', en: 'Discover the 3 stories about Porto in the Encyclopedia.', es: 'Descubre las 3 historias de Oporto en la Enciclopedia.' },
    conclusao: { pt: 'O Porto tem ruas e pontes para contar, e o nosso caminho continua.', en: 'Porto has streets and bridges with stories to tell, and our road goes on.', es: 'Oporto tiene calles y puentes que contar, y nuestro camino continúa.' }
  },
  // As entradas dos pacotes anteriores, por grupo de nivelMinimo (11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23).
  grupos: [
    ['arrabida_biosfera', 'arrabida_plantas', 'arrabida_mar'],
    ['sado_reserva', 'sado_golfinhos', 'sado_troia'],
    ['palmela_castelo', 'palmela_capelo', 'palmela_castelao'],
    ['azeitao_queijo', 'azeitao_adega', 'azeitao_palacio'],
    ['sesimbra_castelo', 'sesimbra_vila', 'sesimbra_espichel'],
    ['setubal_forte', 'setubal_roxo', 'setubal_familias'],
    ['sal_alcacer', 'sal_setubal', 'sal_redura'],
    ['arroz_arrozais', 'arroz_carolino', 'arroz_consumo'],
    ['sobreiro_cortica', 'sobreiro_assobiador', 'sobreiro_rolha'],
    ['bocage_poeta', 'bocage_casa', 'bocage_dia'],
    ['favaios_moscatel', 'favaios_adega', 'favaios_planalto'],
    ['douro_1756', 'douro_unesco', 'douro_vales'],
    ['rabelo_barco', 'rabelo_gaia', 'rabelo_regata']
  ]
});
