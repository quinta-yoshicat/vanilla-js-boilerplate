#!/usr/bin/env node
// O NÍVEL 27 REAL, «Moscatel do Pico» (Parte 3, O País, continua o Alentejo do nível 26: do Alentejo, por mar, até à ilha do Pico, nos Açores, e às suas vinhas de pedra), que vive só como dados (dados/niveis.js, historias.js,
// enciclopedia.js e capitulos.js): o nível (23550 de Reputação), a história de 4 falas (a 1.ª com a foto assets/ecras/ilha_do_pico.jpg e a 3.ª com assets/ecras/curral_de_pedra_pico.jpg, SEM som), as 3
// histórias da vinha do Pico na Enciclopédia (nível mínimo 27; só a primeira leva imagem) e o capítulo 27 «A Ilha das Vinhas de Pedra» (critério temIds nessas 3).
// Só traz os textos e números do nível: a prova em si está no auxiliar scripts/_pacote-nivel.js. Textos escritos aqui, à parte (não lidos de dados/).
//
// Uso: node scripts/verificar-nivel-27.js
// JS_DIR=pasta  DADOS_DIR=pasta  correm sobre outra versão dos js/ ou dos dados/ (para provar que o teste apanha o que se estraga).
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const { correr } = require('./_pacote-nivel');

correr({
  nivel: 27,
  imagens: { pico_currais: 'assets/ecras/curral_de_pedra_pico.jpg' },
  limiares: [0, 15, 50, 120, 300, 600, 1000, 1500, 2100, 2800, 3650, 4550, 5500, 6500, 7550, 8650, 9850, 11050, 12350, 13750, 15150, 16550, 17950, 19350, 20750, 22150, 23550],
  nome: { pt: 'Moscatel do Pico', en: 'Pico Moscatel', es: 'Moscatel del Pico' },
  nomeAnt: { pt: 'Moscatel do Alentejo', en: 'Alentejo Moscatel', es: 'Moscatel del Alentejo' },
  foto: 'assets/ecras/ilha_do_pico.jpg',
  fotoRaiz: 'ilha_do_pico.jpg',
  fotosExtra: { 3: 'assets/ecras/curral_de_pedra_pico.jpg' }, // a fala 3 também leva foto (as falas 2 e 4 não)
  falas: [
    {
      pt: 'Deixámos o Alentejo e atravessámos o mar, eu e o Chizo, até à ilha do Pico, nos Açores. Ao fundo ergue-se uma montanha vulcânica e, à volta dela, a terra escura está cheia de pequenos muros de pedra.',
      en: 'We left the Alentejo and crossed the sea, Chizo and I, all the way to the island of Pico, in the Azores. In the distance a volcanic mountain rises, and all around it the dark land is full of little stone walls.',
      es: 'Dejamos el Alentejo y cruzamos el mar, Chizo y yo, hasta la isla del Pico, en las Azores. Al fondo se alza una montaña volcánica y, a su alrededor, la tierra oscura está llena de pequeños muros de piedra.'
    },
    {
      pt: 'O Chizo cheira as pedras pretas. São de basalto, a rocha do vulcão. Aqui quase não há terra para as vinhas, por isso juntaram pedra sobre pedra e fizeram pequenos currais.',
      en: 'Chizo sniffs the black stones. They are basalt, the volcano’s rock. There is hardly any soil here for vines, so people piled stone upon stone and built little walled plots called currais.',
      es: 'Chizo huele las piedras negras. Son de basalto, la roca del volcán. Aquí casi no hay tierra para las viñas, así que juntaron piedra sobre piedra e hicieron pequeños recintos llamados currais.'
    },
    {
      pt: 'Cada curral é um quadrado de muros baixos, com videiras lá dentro. Os muros guardam as uvas do vento e do sal do mar. É uma vinha feita à mão, pedra a pedra, ao longo de mais de quinhentos anos.',
      en: 'Each curral is a square of low walls with vines inside. The walls shield the grapes from the wind and the sea salt. It is a vineyard made by hand, stone by stone, over more than five hundred years.',
      es: 'Cada curral es un cuadrado de muros bajos, con vides dentro. Los muros protegen las uvas del viento y de la sal del mar. Es una viña hecha a mano, piedra a piedra, a lo largo de más de quinientos años.'
    },
    {
      pt: 'Dizem que os frades trouxeram para cá a casta Verdelho e que o vinho viajou até ao norte da Europa. Vem à Enciclopédia ver as histórias das vinhas de pedra do Pico, enquanto eu e o Chizo seguimos viagem.',
      en: 'They say the friars brought the Verdelho grape variety here and that the wine travelled all the way to northern Europe. Come to the Encyclopedia to see the stories of the stone vineyards of Pico, while Chizo and I carry on with our journey.',
      es: 'Dicen que los frailes trajeron aquí la casta Verdelho y que el vino viajó hasta el norte de Europa. Ven a la Enciclopedia a ver las historias de las viñas de piedra del Pico, mientras Chizo y yo seguimos el viaje.'
    }
  ],
  ids: ['pico_currais', 'pico_verdelho', 'pico_museu'],
  enc: {
    pico_currais: {
      titulo: { pt: 'Os currais de pedra do Pico', en: 'The Stone Currais of Pico', es: 'Los currais de piedra del Pico' },
      texto: {
        pt: 'Na ilha do Pico, nos Açores, as vinhas crescem em milhares de pequenos currais de pedra negra de basalto. Os muros protegem as videiras do vento e do sal do mar.',
        en: 'On the island of Pico, in the Azores, vines grow in thousands of small currais made of black basalt stone. The walls protect the vines from the wind and the sea salt.',
        es: 'En la isla del Pico, en las Azores, las viñas crecen en miles de pequeños currais de piedra negra de basalto. Los muros protegen las vides del viento y de la sal del mar.'
      }
    },
    pico_verdelho: {
      titulo: { pt: 'O Verdelho do Pico', en: 'The Verdelho of Pico', es: 'El Verdelho del Pico' },
      texto: {
        pt: 'No Pico faz-se vinho desde o século XV. Julga-se que os frades trouxeram a casta Verdelho, e o vinho branco e licoroso, como o Moscatel, foi vendido para o norte da Europa e para a Rússia.',
        en: 'Wine has been made on Pico since the 15th century. The Verdelho grape variety is thought to have been brought by friars, and the white, liqueur-style wine, like Moscatel, was sold to northern Europe and to Russia.',
        es: 'En el Pico se hace vino desde el siglo XV. Se cree que los frailes trajeron la casta Verdelho, y el vino blanco y licoroso, como el Moscatel, se vendió al norte de Europa y a Rusia.'
      }
    },
    pico_museu: {
      titulo: { pt: 'O Museu do Vinho da Madalena', en: 'The Wine Museum of Madalena', es: 'El Museo del Vino de Madalena' },
      texto: {
        pt: 'Na Madalena, o Museu do Vinho, criado em 1999, ocupa um antigo convento carmelita. Tem um lagar de três bicas, alambiques e dragoeiros com cerca de 500 a 1000 anos.',
        en: 'In Madalena, the Wine Museum, created in 1999, occupies a former Carmelite convent. It has a wine press with three spouts, stills and dragon trees about 500 to 1000 years old.',
        es: 'En Madalena, el Museo del Vino, creado en 1999, ocupa un antiguo convento carmelita. Tiene un lagar de tres caños, alambiques y dragos de unos 500 a 1000 años.'
      }
    }
  },
  cap: {
    titulo: { pt: 'A Ilha das Vinhas de Pedra', en: 'The Island of Stone Vineyards', es: 'La isla de las viñas de piedra' },
    objetivo: { pt: 'Descobre as 3 histórias da vinha do Pico na Enciclopédia.', en: 'Discover the 3 stories about the Pico vineyard in the Encyclopedia.', es: 'Descubre las 3 historias de la viña del Pico en la Enciclopedia.' },
    conclusao: { pt: 'As vinhas de pedra do Pico já têm lugar na tua Enciclopédia. O YoshiCat e o Chizo seguem viagem, com o Moscatel no coração.', en: 'The stone vineyards of Pico now have a place in your Encyclopedia. YoshiCat and Chizo go on their journey, with Moscatel in their hearts.', es: 'Las viñas de piedra del Pico ya tienen su lugar en tu Enciclopedia. El YoshiCat y Chizo siguen viaje, con el Moscatel en el corazón.' }
  },
  // As entradas dos pacotes anteriores, por grupo de nivelMinimo (11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26).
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
    ['talha_romana', 'talha_frades', 'talha_cucufate']
  ]
});
