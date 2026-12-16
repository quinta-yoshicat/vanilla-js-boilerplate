#!/usr/bin/env node
// O NÍVEL 25 REAL, «Moscatel do Minho» (Parte 3, O País, continua o Porto do nível 24: do rio para o Minho e os Vinhos Verdes), que vive só como dados (dados/niveis.js, historias.js,
// enciclopedia.js e capitulos.js): o nível (20750 de Reputação), a história de 4 falas (a 1.ª com a foto assets/ecras/minho_vinhas_verdes.jpg e a 3.ª com assets/ecras/ramada_vinho_verde.jpg, SEM som), as 3
// histórias do Vinho Verde na Enciclopédia (nível mínimo 25; só a segunda leva imagem) e o capítulo 25 «O Minho Verde» (critério temIds nessas 3).
// Só traz os textos e números do nível: a prova em si está no auxiliar scripts/_pacote-nivel.js. Textos escritos aqui, à parte (não lidos de dados/).
//
// Uso: node scripts/verificar-nivel-25.js
// JS_DIR=pasta  DADOS_DIR=pasta  correm sobre outra versão dos js/ ou dos dados/ (para provar que o teste apanha o que se estraga).
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const { correr } = require('./_pacote-nivel');

correr({
  nivel: 25,
  imagens: { verde_ramada: 'assets/ecras/ramada_vinho_verde.jpg' },
  limiares: [0, 15, 50, 120, 300, 600, 1000, 1500, 2100, 2800, 3650, 4550, 5500, 6500, 7550, 8650, 9850, 11050, 12350, 13750, 15150, 16550, 17950, 19350, 20750],
  nome: { pt: 'Moscatel do Minho', en: 'Minho Moscatel', es: 'Moscatel del Miño' },
  nomeAnt: { pt: 'Moscatel do Porto', en: 'Porto Moscatel', es: 'Moscatel de Oporto' },
  foto: 'assets/ecras/minho_vinhas_verdes.jpg',
  fotoRaiz: 'minho_vinhas_verdes.jpg',
  fotosExtra: { 3: 'assets/ecras/ramada_vinho_verde.jpg' }, // a fala 3 também leva foto (as falas 2 e 4 não)
  falas: [
    {
      pt: 'Deixámos o Porto e seguimos para norte, eu e o Chizo. Aqui tudo é verde: campos pequeninos, muros de pedra e videiras a trepar pelas árvores.',
      en: 'We left Porto and headed north, Chizo and I. Everything here is green: tiny fields, stone walls and vines climbing up the trees.',
      es: 'Dejamos Oporto y seguimos hacia el norte, Chizo y yo. Aquí todo es verde: campos pequeñitos, muros de piedra y vides trepando por los árboles.'
    },
    {
      pt: 'Chizo, aqui também há vinho, mas é diferente do nosso Moscatel: é o Vinho Verde, leve e fresco. Chove muito e o ar do mar entra pelos vales dos rios.',
      en: 'Chizo, there is wine here too, but it is different from our Moscatel: it is Vinho Verde, light and fresh. It rains a lot and the sea air comes in through the river valleys.',
      es: 'Chizo, aquí también hay vino, pero es distinto de nuestro Moscatel: es el Vinho Verde, ligero y fresco. Llueve mucho y el aire del mar entra por los valles de los ríos.'
    },
    {
      pt: 'Olha, Chizo! As videiras crescem lá no alto, numa ramada, apoiadas em pilares de granito, e as uvas ficam por cima do caminho. O Chizo passou por baixo a abanar o rabo e eu fiquei a espreitar as folhas, de chapéu na mão.',
      en: 'Look, Chizo! The vines grow way up high, on a ramada, resting on granite pillars, and the grapes hang above the path. Chizo walked underneath wagging his tail and I stood peeking at the leaves, hat in hand.',
      es: '¡Mira, Chizo! Las vides crecen allá arriba, en una ramada, apoyadas en pilares de granito, y las uvas quedan por encima del camino. Chizo pasó por debajo moviendo la cola y yo me quedé mirando las hojas, con el sombrero en la mano.'
    },
    {
      pt: 'Porque será que as vinhas subiram assim, para o alto? Vamos à Enciclopédia descobrir, Chizo?',
      en: 'Why do you think the vines climbed up so high? Shall we go to the Encyclopedia and find out, Chizo?',
      es: '¿Por qué habrán subido así las viñas, hacia lo alto? ¿Vamos a la Enciclopedia a descubrirlo, Chizo?'
    }
  ],
  ids: ['verde_1908', 'verde_ramada', 'verde_alvarinho'],
  enc: {
    verde_1908: {
      titulo: { pt: 'Verde desde 1908', en: 'Green Since 1908', es: 'Verde desde 1908' },
      texto: {
        pt: 'A região dos Vinhos Verdes foi demarcada a 18 de setembro de 1908, no noroeste de Portugal. Tem nove sub-regiões e é a maior denominação de origem do país.',
        en: 'The Vinho Verde region was demarcated on 18 September 1908, in the northwest of Portugal. It has nine sub-regions and is the largest appellation of origin in the country.',
        es: 'La región de los Vinhos Verdes se delimitó el 18 de septiembre de 1908, en el noroeste de Portugal. Tiene nueve subregiones y es la mayor denominación de origen del país.'
      }
    },
    verde_ramada: {
      titulo: { pt: 'A vinha lá no alto', en: 'The Vineyard Up High', es: 'La viña allá arriba' },
      texto: {
        pt: 'Nos Vinhos Verdes, no século XVII chegou o milho e as videiras foram para a beira dos campos. Subiram às árvores e às ramadas, sobre pilares de granito, para não roubarem terra à comida.',
        en: 'In the Vinho Verde region, in the 17th century maize arrived and the vines were moved to the edges of the fields. They climbed up trees and onto ramadas, on granite pillars, so as not to take land from food crops.',
        es: 'En los Vinhos Verdes, en el siglo XVII llegó el maíz y las vides pasaron al borde de los campos. Subieron a los árboles y a las ramadas, sobre pilares de granito, para no quitarle tierra a la comida.'
      }
    },
    verde_alvarinho: {
      titulo: { pt: 'Monção e Melgaço', en: 'Monção e Melgaço', es: 'Monção e Melgaço' },
      texto: {
        pt: 'Monção e Melgaço é uma das nove sub-regiões dos Vinhos Verdes. Rodeada de montanhas, que a protegem dos ventos do mar, tem invernos mais frios e verões mais quentes, e é a terra do Alvarinho.',
        en: 'Monção e Melgaço is one of the nine sub-regions of Vinho Verde. Surrounded by mountains that shield it from the sea winds, it has colder winters and hotter summers, and it is the home of Alvarinho.',
        es: 'Monção e Melgaço es una de las nueve subregiones de los Vinhos Verdes. Rodeada de montañas que la protegen de los vientos del mar, tiene inviernos más fríos y veranos más cálidos, y es la tierra del Alvarinho.'
      }
    }
  },
  cap: {
    titulo: { pt: 'O Minho Verde', en: 'The Green Minho', es: 'El Minho verde' },
    objetivo: { pt: 'Descobre as 3 histórias do Vinho Verde na Enciclopédia.', en: 'Discover the 3 stories about Vinho Verde in the Encyclopedia.', es: 'Descubre las 3 historias del Vinho Verde en la Enciclopedia.' },
    conclusao: { pt: 'O verde do Minho ainda tem muito para contar, e o nosso caminho continua.', en: 'The green of the Minho still has a lot to tell, and our road goes on.', es: 'El verde del Minho todavía tiene mucho que contar, y nuestro camino continúa.' }
  },
  // As entradas dos pacotes anteriores, por grupo de nivelMinimo (11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24).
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
    ['porto_centro', 'porto_ponte', 'porto_aguardente']
  ]
});
