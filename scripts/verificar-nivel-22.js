#!/usr/bin/env node
// O NÍVEL 22 REAL, «Moscatel do Alto Douro» (Parte 3, O País, continua o Douro do nível 21), que vive só como dados (dados/niveis.js, historias.js,
// enciclopedia.js e capitulos.js): o nível (16550 de Reputação), a história de 4 falas (a 1.ª com a foto assets/ecras/vale_do_douro.jpg e a 3.ª com assets/ecras/marco_do_douro.jpg, SEM som), as 3
// histórias do Alto Douro na Enciclopédia (nível mínimo 22; só a primeira leva imagem) e o capítulo 22 «O Alto Douro» (critério temIds nessas 3).
// Só traz os textos e números do nível: a prova em si está no auxiliar scripts/_pacote-nivel.js. Textos escritos aqui, à parte (não lidos de dados/).
//
// Uso: node scripts/verificar-nivel-22.js
// JS_DIR=pasta  DADOS_DIR=pasta  correm sobre outra versão dos js/ ou dos dados/ (para provar que o teste apanha o que se estraga).
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const { correr } = require('./_pacote-nivel');

correr({
  nivel: 22,
  imagens: { douro_1756: 'assets/ecras/marco_do_douro.jpg' },
  limiares: [0, 15, 50, 120, 300, 600, 1000, 1500, 2100, 2800, 3650, 4550, 5500, 6500, 7550, 8650, 9850, 11050, 12350, 13750, 15150, 16550],
  nome: { pt: 'Moscatel do Alto Douro', en: 'Alto Douro Moscatel', es: 'Moscatel del Alto Duero' },
  nomeAnt: { pt: 'Moscatel de Favaios', en: 'Favaios Moscatel', es: 'Moscatel de Favaios' },
  foto: 'assets/ecras/vale_do_douro.jpg',
  fotoRaiz: 'vale_do_douro.jpg',
  fotosExtra: { 3: 'assets/ecras/marco_do_douro.jpg' }, // a fala 3 também leva foto (as falas 2 e 4 não)
  falas: [
    {
      pt: 'Seguimos viagem, eu e o Chizo, e chegámos a um miradouro. Lá em baixo estava o vale, com o rio Douro no fundo.',
      en: 'Chizo and I went on with our journey and reached a viewpoint. Down below was the valley, with the Douro River at the bottom.',
      es: 'Seguimos el viaje, Chizo y yo, y llegamos a un mirador. Allá abajo estaba el valle, con el río Duero en el fondo.'
    },
    {
      pt: 'As vinhas crescem nestas encostas, tão íngremes, num vale fundo. Nunca vi nada assim, Chizo.',
      en: 'The vines grow on these slopes, so steep, in a deep valley. I have never seen anything like it, Chizo.',
      es: 'Las viñas crecen en estas laderas, tan empinadas, en un valle profundo. Nunca vi nada igual, Chizo.'
    },
    {
      pt: 'Numa das vinhas encontrámos um marco de pedra muito antigo. O Chizo cheirou-o de alto a baixo. Eu fiquei a pensar: o que será que ele marca?',
      en: 'In one of the vineyards we found a very old stone marker. Chizo sniffed it from top to bottom. I wondered: what does it mark?',
      es: 'En una de las viñas encontramos un mojón de piedra muy antiguo. Chizo lo olfateó de arriba abajo. Yo me quedé pensando: ¿qué señalará?'
    },
    {
      pt: 'Vamos descobrir mais sobre este lugar na Enciclopédia, Chizo?',
      en: 'Shall we find out more about this place in the Encyclopedia, Chizo?',
      es: '¿Descubrimos más sobre este lugar en la Enciclopedia, Chizo?'
    }
  ],
  ids: ['douro_1756', 'douro_unesco', 'douro_vales'],
  enc: {
    douro_1756: {
      titulo: { pt: 'A região mais antiga', en: 'The Oldest Region', es: 'La región más antigua' },
      texto: {
        pt: 'A 10 de setembro de 1756, uma Carta Régia criou a Companhia Geral da Agricultura das Vinhas do Alto Douro e marcou a região. É a mais antiga região vitícola demarcada e regulamentada.',
        en: 'On 10 September 1756, a Royal Charter created the General Company for the Agriculture of the Vineyards of the Alto Douro and demarcated the region. It is the oldest demarcated and regulated wine region.',
        es: 'El 10 de septiembre de 1756, una Carta Regia creó la Compañía General de la Agricultura de las Viñas del Alto Duero y delimitó la región. Es la región vitícola delimitada y regulada más antigua.'
      }
    },
    douro_unesco: {
      titulo: { pt: 'Património Mundial', en: 'World Heritage', es: 'Patrimonio Mundial' },
      texto: {
        pt: 'Em 2001, a UNESCO classificou 24 600 hectares do Alto Douro como Património Mundial. A classificação foi confirmada a 14 de dezembro de 2001.',
        en: 'In 2001, UNESCO listed 24,600 hectares of the Alto Douro as a World Heritage Site. The listing was confirmed on 14 December 2001.',
        es: 'En 2001, la UNESCO declaró 24 600 hectáreas del Alto Duero como Patrimonio Mundial. La declaración se confirmó el 14 de diciembre de 2001.'
      }
    },
    douro_vales: {
      titulo: { pt: 'Vales fundos e três zonas', en: 'Deep Valleys and Three Zones', es: 'Valles profundos y tres zonas' },
      texto: {
        pt: 'A vinha do Douro cresce em vales fundos e encostas íngremes, ao longo do rio Douro e dos seus afluentes. A região tem três zonas: Baixo Corgo, Cima Corgo e Douro Superior. Favaios fica no Cima Corgo.',
        en: 'The Douro vineyards grow in deep valleys and steep slopes along the Douro River and its tributaries. The region has three zones: Baixo Corgo, Cima Corgo and Douro Superior. Favaios is in the Cima Corgo.',
        es: 'La viña del Duero crece en valles profundos y laderas empinadas, a lo largo del río Duero y de sus afluentes. La región tiene tres zonas: Baixo Corgo, Cima Corgo y Douro Superior. Favaios está en el Cima Corgo.'
      }
    }
  },
  cap: {
    titulo: { pt: 'O Alto Douro', en: 'The Alto Douro', es: 'El Alto Duero' },
    objetivo: { pt: 'Descobre as 3 histórias do Alto Douro na Enciclopédia.', en: 'Discover the 3 stories about the Alto Douro in the Encyclopedia.', es: 'Descubre las 3 historias del Alto Duero en la Enciclopedia.' },
    conclusao: { pt: 'O Douro guarda histórias antigas, e o nosso caminho continua.', en: 'The Douro keeps old stories, and our road goes on.', es: 'El Duero guarda historias antiguas, y nuestro camino continúa.' }
  },
  // As entradas dos pacotes anteriores, por grupo de nivelMinimo (11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21).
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
    ['favaios_moscatel', 'favaios_adega', 'favaios_planalto']
  ]
});
