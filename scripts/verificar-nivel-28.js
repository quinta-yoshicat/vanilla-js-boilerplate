#!/usr/bin/env node
// O NÍVEL 28 REAL, «Moscatel da Madeira» (Parte 3, O País, continua o Pico do nível 27: dos Açores, por mar, até à ilha da Madeira, às levadas e ao vinho que viajou), que vive só como dados (dados/niveis.js, historias.js,
// enciclopedia.js e capitulos.js): o nível (24950 de Reputação), a história de 4 falas (a 1.ª com a foto assets/ecras/ilha_da_madeira.jpg e a 3.ª com assets/ecras/levada_da_madeira.jpg, SEM som), as 3
// histórias da Madeira na Enciclopédia (nível mínimo 28; só a primeira leva imagem) e o capítulo 28 «O Vinho que Viajou» (critério temIds nessas 3).
// Só traz os textos e números do nível: a prova em si está no auxiliar scripts/_pacote-nivel.js. Textos escritos aqui, à parte (não lidos de dados/).
//
// Uso: node scripts/verificar-nivel-28.js
// JS_DIR=pasta  DADOS_DIR=pasta  correm sobre outra versão dos js/ ou dos dados/ (para provar que o teste apanha o que se estraga).
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const { correr } = require('./_pacote-nivel');

correr({
  nivel: 28,
  imagens: { madeira_levadas: 'assets/ecras/levada_da_madeira.jpg' },
  limiares: [0, 15, 50, 120, 300, 600, 1000, 1500, 2100, 2800, 3650, 4550, 5500, 6500, 7550, 8650, 9850, 11050, 12350, 13750, 15150, 16550, 17950, 19350, 20750, 22150, 23550, 24950],
  nome: { pt: 'Moscatel da Madeira', en: 'Madeira Moscatel', es: 'Moscatel de Madeira' },
  nomeAnt: { pt: 'Verdelho do Pico', en: 'Pico Verdelho', es: 'Verdelho del Pico' },
  foto: 'assets/ecras/ilha_da_madeira.jpg',
  fotoRaiz: 'ilha_da_madeira.jpg',
  fotosExtra: { 3: 'assets/ecras/levada_da_madeira.jpg' }, // a fala 3 também leva foto (as falas 2 e 4 não)
  falas: [
    {
      pt: 'Deixámos os Açores e voltámos a atravessar o mar, eu e o Chizo, até à ilha da Madeira. As montanhas verdes descem a pique até ao Atlântico e há vinhas nas encostas, sobre a baía.',
      en: 'We left the Azores and crossed the sea once more, Chizo and I, all the way to the island of Madeira. Green mountains drop steeply down to the Atlantic, and there are vines on the slopes above the bay.',
      es: 'Dejamos las Azores y volvimos a cruzar el mar, Chizo y yo, hasta la isla de Madeira. Las montañas verdes caen en picado hasta el Atlántico y hay viñas en las laderas, sobre la bahía.'
    },
    {
      pt: 'O Chizo fareja o ar do porto. Os navios que seguiam para as Índias e para o Novo Mundo paravam aqui e levavam vinho nos porões. Com o calor da viagem, o vinho ficava melhor, e o que regressava à ilha chamava-se «vinho da roda».',
      en: 'Chizo sniffs the harbour air. Ships bound for the Indies and the New World stopped here and carried wine in their holds. The heat of the voyage made the wine better, and the wine that came back to the island was called “vinho da roda”.',
      es: 'Chizo olfatea el aire del puerto. Los barcos que iban a las Indias y al Nuevo Mundo paraban aquí y llevaban vino en sus bodegas. Con el calor del viaje, el vino mejoraba, y el que volvía a la isla se llamaba «vinho da roda».'
    },
    {
      pt: 'Chove mais no norte da ilha e menos no sul. Por isso, desde o século XVI, canais de pedra, as levadas, levam a água da montanha às terras secas. Têm mais de dois mil quilómetros, e ao lado de muitas há caminhos onde o Chizo e eu passeamos.',
      en: 'It rains more in the north of the island and less in the south. That is why, since the 16th century, stone channels called levadas have carried water from the mountain to the dry lands. They run for more than two thousand kilometres, and beside many of them there are paths where Chizo and I go for walks.',
      es: 'Llueve más en el norte de la isla y menos en el sur. Por eso, desde el siglo XVI, unos canales de piedra, las levadas, llevan el agua de la montaña a las tierras secas. Tienen más de dos mil kilómetros, y junto a muchas hay caminos por donde Chizo y yo paseamos.'
    },
    {
      pt: 'O vinho da Madeira é um vinho generoso, primo do nosso Moscatel, e envelhece ao calor, de um modo só dele. Vem à Enciclopédia ver as histórias da ilha, enquanto eu e o Chizo seguimos viagem.',
      en: 'Madeira wine is a fortified wine, a cousin of our Moscatel, and it ages in the heat, in a way all its own. Come to the Encyclopedia to see the stories of the island, while Chizo and I carry on with our journey.',
      es: 'El vino de Madeira es un vino generoso, primo de nuestro Moscatel, y envejece con el calor, de una manera solo suya. Ven a la Enciclopedia a ver las historias de la isla, mientras Chizo y yo seguimos el viaje.'
    }
  ],
  ids: ['madeira_levadas', 'madeira_roda', 'madeira_estufa'],
  enc: {
    madeira_levadas: {
      titulo: { pt: 'As levadas da Madeira', en: 'The Levadas of Madeira', es: 'Las levadas de Madeira' },
      texto: {
        pt: 'Na Madeira chove mais a norte e menos a sul. Desde o século XVI, canais de pedra chamados levadas levam a água da montanha às terras do sul. Têm mais de 2000 km e hoje são também caminhos de passeio.',
        en: 'In Madeira it rains more in the north and less in the south. Since the 16th century, stone channels called levadas have carried water from the mountain to the lands of the south. They run for more than 2000 km and today are also walking paths.',
        es: 'En Madeira llueve más en el norte y menos en el sur. Desde el siglo XVI, unos canales de piedra llamados levadas llevan el agua de la montaña a las tierras del sur. Tienen más de 2000 km y hoy son también caminos para pasear.'
      }
    },
    madeira_roda: {
      titulo: { pt: 'O vinho da roda', en: 'The “Vinho da Roda”', es: 'El «vinho da roda»' },
      texto: {
        pt: 'Os navios rumo às Índias e ao Novo Mundo paravam na Madeira e levavam vinho nos porões. O calor da viagem melhorava-o, e o vinho que voltava à ilha ficou conhecido como «vinho da roda».',
        en: 'Ships bound for the Indies and the New World stopped at Madeira and carried wine in their holds. The heat of the voyage improved it, and the wine that came back to the island became known as “vinho da roda”.',
        es: 'Los barcos rumbo a las Indias y al Nuevo Mundo paraban en Madeira y llevaban vino en sus bodegas. El calor del viaje lo mejoraba, y el vino que volvía a la isla pasó a conocerse como «vinho da roda».'
      }
    },
    madeira_estufa: {
      titulo: { pt: 'A estufa e o canteiro', en: 'The Estufa and the Canteiro', es: 'La estufa y el canteiro' },
      texto: {
        pt: 'O vinho da Madeira é fortificado e envelhece ao calor. Na estufa é aquecido com suavidade, cerca de 90 dias a 50 °C. No canteiro envelhece devagar nos cascos, só com o calor natural da adega, durante anos.',
        en: 'Madeira wine is fortified and ages in the heat. In the estufa it is gently warmed, for about 90 days at 50 °C. In the canteiro it ages slowly in casks, with only the natural warmth of the winery, for years.',
        es: 'El vino de Madeira es fortificado y envejece con el calor. En la estufa se calienta con suavidad, unos 90 días a 50 °C. En el canteiro envejece despacio en toneles, solo con el calor natural de la bodega, durante años.'
      }
    }
  },
  cap: {
    titulo: { pt: 'O Vinho que Viajou', en: 'The Wine That Travelled', es: 'El vino que viajó' },
    objetivo: { pt: 'Descobre as 3 histórias da Madeira na Enciclopédia.', en: 'Discover the 3 stories of Madeira in the Encyclopedia.', es: 'Descubre las 3 historias de Madeira en la Enciclopedia.' },
    conclusao: { pt: 'As histórias da Madeira já têm lugar na tua Enciclopédia. O YoshiCat e o Chizo seguem viagem, com o Moscatel no coração.', en: 'The stories of Madeira now have a place in your Encyclopedia. YoshiCat and Chizo go on their journey, with Moscatel in their hearts.', es: 'Las historias de Madeira ya tienen su lugar en tu Enciclopedia. El YoshiCat y Chizo siguen viaje, con el Moscatel en el corazón.' }
  },
  // As entradas dos pacotes anteriores, por grupo de nivelMinimo (11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27).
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
    ['rabelo_barco', 'rabelo_gaia', 'rabelo_regata'],
    ['porto_centro', 'porto_ponte', 'porto_aguardente'],
    ['verde_1908', 'verde_ramada', 'verde_alvarinho'],
    ['talha_romana', 'talha_frades', 'talha_cucufate'],
    ['pico_currais', 'pico_verdelho', 'pico_museu']
  ]
});
