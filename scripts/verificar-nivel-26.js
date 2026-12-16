#!/usr/bin/env node
// O NÍVEL 26 REAL, «Moscatel do Alentejo» (Parte 3, O País, continua o Minho do nível 25: de norte para a planície do Alentejo e o vinho de talha), que vive só como dados (dados/niveis.js, historias.js,
// enciclopedia.js e capitulos.js): o nível (22150 de Reputação), a história de 4 falas (a 1.ª com a foto assets/ecras/planicie_do_alentejo.jpg e a 3.ª com assets/ecras/adega_de_talhas.jpg, SEM som), as 3
// histórias do vinho de talha na Enciclopédia (nível mínimo 26; só a primeira leva imagem) e o capítulo 26 «O Alentejo das Talhas» (critério temIds nessas 3).
// Só traz os textos e números do nível: a prova em si está no auxiliar scripts/_pacote-nivel.js. Textos escritos aqui, à parte (não lidos de dados/).
//
// Uso: node scripts/verificar-nivel-26.js
// JS_DIR=pasta  DADOS_DIR=pasta  correm sobre outra versão dos js/ ou dos dados/ (para provar que o teste apanha o que se estraga).
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const { correr } = require('./_pacote-nivel');

correr({
  nivel: 26,
  imagens: { talha_romana: 'assets/ecras/adega_de_talhas.jpg' },
  limiares: [0, 15, 50, 120, 300, 600, 1000, 1500, 2100, 2800, 3650, 4550, 5500, 6500, 7550, 8650, 9850, 11050, 12350, 13750, 15150, 16550, 17950, 19350, 20750, 22150],
  nome: { pt: 'Moscatel do Alentejo', en: 'Alentejo Moscatel', es: 'Moscatel del Alentejo' },
  nomeAnt: { pt: 'Moscatel do Minho', en: 'Minho Moscatel', es: 'Moscatel del Miño' },
  foto: 'assets/ecras/planicie_do_alentejo.jpg',
  fotoRaiz: 'planicie_do_alentejo.jpg',
  fotosExtra: { 3: 'assets/ecras/adega_de_talhas.jpg' }, // a fala 3 também leva foto (as falas 2 e 4 não)
  falas: [
    {
      pt: 'Deixámos o Minho verde e descemos para sul, eu e o Chizo, até ao Alentejo. Aqui a terra abre-se numa planície enorme, de céu muito azul e vinhas espalhadas até onde a vista alcança.',
      en: 'We left the green Minho and headed south, Chizo and I, all the way to the Alentejo. Here the land opens into an enormous plain, with a very blue sky and vines scattered as far as the eye can see.',
      es: 'Dejamos el Minho verde y bajamos hacia el sur, Chizo y yo, hasta el Alentejo. Aquí la tierra se abre en una llanura enorme, de cielo muy azul y viñas esparcidas hasta donde alcanza la vista.'
    },
    {
      pt: 'Chizo, aqui o vinho faz-se à moda dos romanos: dentro de talhas de barro, enormes! Em vez de barris, como na nossa adega, é na mesma talha que o vinho se faz e fica a descansar. E o essencial quase não mudou em mais de dois mil anos.',
      en: 'Chizo, here wine is made the Roman way: inside huge clay jars called talhas! Instead of barrels, like in our winery, the wine is made and left to rest in the very same talha. And the essentials have barely changed in more than two thousand years.',
      es: 'Chizo, aquí el vino se hace a la manera de los romanos: ¡dentro de tinajas de barro, enormes! En vez de barriles, como en nuestra bodega, el vino se hace y reposa en la misma tinaja. Y lo esencial casi no ha cambiado en más de dos mil años.'
    },
    {
      pt: 'Olha, Chizo! Uma adega cheia de talhas de barro, alinhadas ao longo da parede. O Chizo cheirou uma talha de cima a baixo e eu espreitei lá para dentro, de chapéu na mão.',
      en: 'Look, Chizo! A winery full of clay talhas, lined up along the wall. Chizo sniffed one talha from top to bottom and I peeked inside, hat in hand.',
      es: '¡Mira, Chizo! Una bodega llena de tinajas de barro, alineadas a lo largo de la pared. Chizo olfateó una tinaja de arriba abajo y yo me asomé al interior, con el sombrero en la mano.'
    },
    {
      pt: 'Como é que um vinho se faz e se guarda dentro de uma talha só? Vamos à Enciclopédia descobrir, Chizo?',
      en: 'How can a wine be made and kept inside one single talha? Shall we go to the Encyclopedia and find out, Chizo?',
      es: '¿Cómo se hace y se guarda un vino dentro de una sola tinaja? ¿Vamos a la Enciclopedia a descubrirlo, Chizo?'
    }
  ],
  ids: ['talha_romana', 'talha_frades', 'talha_cucufate'],
  enc: {
    talha_romana: {
      titulo: { pt: 'O vinho de talha', en: 'Talha Wine', es: 'El vino de tinaja' },
      texto: {
        pt: 'O vinho de talha é uma maneira romana de fazer vinho, ainda viva no Alentejo. As uvas fermentam sozinhas dentro de uma grande talha de barro, e o vinho fica a descansar na mesma talha.',
        en: 'Talha wine is a Roman way of making wine, still alive in the Alentejo. The grapes ferment on their own inside a large clay talha, and the wine is left to rest in the same talha.',
        es: 'El vino de tinaja es una manera romana de hacer vino, aún viva en el Alentejo. Las uvas fermentan solas dentro de una gran tinaja de barro, y el vino queda reposando en la misma tinaja.'
      }
    },
    talha_frades: {
      titulo: { pt: 'Vila de Frades', en: 'Vila de Frades', es: 'Vila de Frades' },
      texto: {
        pt: 'Vila de Frades, no Alentejo, é considerada a capital do vinho de talha. Em regra no segundo fim de semana de dezembro, as adegas da vila abrem as portas na Vitifrades, a festa do vinho novo.',
        en: 'Vila de Frades, in the Alentejo, is considered the capital of talha wine. As a rule on the second weekend of December, the village’s wineries open their doors at Vitifrades, the new-wine festival.',
        es: 'Vila de Frades, en el Alentejo, está considerada la capital del vino de tinaja. Por lo general, el segundo fin de semana de diciembre, las bodegas de la villa abren sus puertas en la Vitifrades, la fiesta del vino nuevo.'
      }
    },
    talha_cucufate: {
      titulo: { pt: 'A villa de São Cucufate', en: 'The Villa of São Cucufate', es: 'La villa de São Cucufate' },
      texto: {
        pt: 'Em Vila de Frades ficam as ruínas romanas de São Cucufate, provavelmente a maior villa de Portugal. Tinha uma olaria e um lagar de vinho, e ali foram achados vestígios de vinho de talha.',
        en: 'In Vila de Frades lie the Roman ruins of São Cucufate, probably the largest villa in Portugal. It had a pottery workshop and a wine press, and traces of talha wine were found there.',
        es: 'En Vila de Frades están las ruinas romanas de São Cucufate, probablemente la mayor villa de Portugal. Tenía una alfarería y un lagar de vino, y allí se hallaron vestigios de vino de tinaja.'
      }
    }
  },
  cap: {
    titulo: { pt: 'O Alentejo das Talhas', en: 'The Alentejo of the Talhas', es: 'El Alentejo de las tinajas' },
    objetivo: { pt: 'Descobre as 3 histórias do vinho de talha na Enciclopédia.', en: 'Discover the 3 stories about talha wine in the Encyclopedia.', es: 'Descubre las 3 historias del vino de tinaja en la Enciclopedia.' },
    conclusao: { pt: 'Já sabes como as talhas de barro guardam o vinho no Alentejo. O YoshiCat e o Chizo seguem caminho, com a planície inteira por descobrir.', en: 'Now you know how the clay talhas keep wine in the Alentejo. YoshiCat and Chizo go on their way, with the whole plain still to discover.', es: 'Ya sabes cómo las tinajas de barro guardan el vino en el Alentejo. El YoshiCat y Chizo siguen su camino, con toda la llanura por descubrir.' }
  },
  // As entradas dos pacotes anteriores, por grupo de nivelMinimo (11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25).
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
    ['verde_1908', 'verde_ramada', 'verde_alvarinho']
  ]
});
