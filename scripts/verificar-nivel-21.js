#!/usr/bin/env node
// O NÍVEL 21 REAL, «Moscatel de Favaios» (Parte 3, O País, o Douro), que vive só como dados (dados/niveis.js, historias.js, enciclopedia.js e
// capitulos.js): o nível (15150 de Reputação), a história de 4 falas (a 1.ª com a foto assets/ecras/paisagem_de_favaios.jpg e a 3.ª com assets/ecras/adega_de_favaios.jpg, SEM som), as 3
// histórias de Favaios na Enciclopédia (nível mínimo 21; só a adega leva imagem) e o capítulo 21 «O Moscatel do Douro» (critério temIds nessas 3).
// Só traz os textos e números do nível: a prova em si está no auxiliar scripts/_pacote-nivel.js. Textos escritos aqui, à parte (não lidos de dados/).
//
// Uso: node scripts/verificar-nivel-21.js
// JS_DIR=pasta  DADOS_DIR=pasta  correm sobre outra versão dos js/ ou dos dados/ (para provar que o teste apanha o que se estraga).
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const { correr } = require('./_pacote-nivel');

correr({
  nivel: 21,
  imagens: { favaios_adega: 'assets/ecras/adega_de_favaios.jpg' },
  limiares: [0, 15, 50, 120, 300, 600, 1000, 1500, 2100, 2800, 3650, 4550, 5500, 6500, 7550, 8650, 9850, 11050, 12350, 13750, 15150],
  nome: { pt: 'Moscatel de Favaios', en: 'Favaios Moscatel', es: 'Moscatel de Favaios' },
  nomeAnt: { pt: 'Moscatel do Poeta', en: "Poet's Moscatel", es: 'Moscatel del Poeta' },
  foto: 'assets/ecras/paisagem_de_favaios.jpg',
  fotoRaiz: 'paisagem_de_favaios.jpg',
  fotosExtra: { 3: 'assets/ecras/adega_de_favaios.jpg' }, // a fala 3 também leva foto (as falas 2 e 4 não)
  falas: [
    {
      pt: 'O poeta partiu de Setúbal e eu fiquei a olhar para o mapa. Muito longe daqui, no Douro, há outro Moscatel. Hoje fui com o Chizo ver as vinhas de Favaios.',
      en: 'The poet left Setúbal and I stayed looking at the map. Far from here, in the Douro, there is another Moscatel. Today Chizo and I went to see the vineyards of Favaios.',
      es: 'El poeta salió de Setúbal y yo me quedé mirando el mapa. Muy lejos de aquí, en el Duero, hay otro Moscatel. Hoy fui con Chizo a ver los viñedos de Favaios.'
    },
    {
      pt: 'Estas vinhas são de uma casta diferente da nossa. Em Setúbal, o nosso Moscatel faz-se com a casta Moscatel de Alexandria; aqui, no Douro, usam a casta Moscatel Galego Branco.',
      en: 'These vines are a different grape from ours. In Setúbal, our Moscatel is made with the Moscatel de Alexandria grape; here in the Douro they use the Moscatel Galego Branco grape.',
      es: 'Estas viñas son de una uva distinta de la nuestra. En Setúbal, nuestro Moscatel se hace con la uva Moscatel de Alexandria; aquí, en el Duero, usan la uva Moscatel Galego Branco.'
    },
    {
      pt: 'Depois seguimos para a adega de Favaios. O Chizo cheirou tudo à volta, mas desta vez ficou quieto.',
      en: 'Then we went on to the Favaios winery. Chizo sniffed everything around, but this time he stayed calm.',
      es: 'Después seguimos hasta la bodega de Favaios. Chizo olfateó todo a su alrededor, pero esta vez se quedó tranquilo.'
    },
    {
      pt: 'É outro Moscatel, de outra casta e de outra terra, Chizo. Vamos descobrir mais sobre ele?',
      en: 'It is another Moscatel, from another grape and another land, Chizo. Shall we find out more about it?',
      es: 'Es otro Moscatel, de otra uva y de otra tierra, Chizo. ¿Descubrimos más sobre él?'
    }
  ],
  ids: ['favaios_moscatel', 'favaios_adega', 'favaios_planalto'],
  enc: {
    favaios_moscatel: {
      titulo: { pt: 'O Moscatel de Favaios', en: 'The Moscatel of Favaios', es: 'El Moscatel de Favaios' },
      texto: {
        pt: 'O Moscatel de Favaios é um Moscatel fortificado do Douro, feito com a casta Moscatel Galego Branco. O Moscatel de Setúbal usa outra casta, a Moscatel de Alexandria.',
        en: 'Moscatel de Favaios is a fortified Moscatel from the Douro, made with the Moscatel Galego Branco grape. Setúbal Moscatel uses another grape, Moscatel de Alexandria.',
        es: 'El Moscatel de Favaios es un Moscatel fortificado del Duero, hecho con la uva Moscatel Galego Branco. El Moscatel de Setúbal usa otra uva, la Moscatel de Alexandria.'
      }
    },
    favaios_adega: {
      titulo: { pt: 'A Adega de Favaios', en: 'The Adega de Favaios', es: 'La Adega de Favaios' },
      texto: {
        pt: 'A Adega de Favaios é uma cooperativa com cerca de 550 associados. Produz desde 1952 e faz cerca de dois milhões de garrafas por ano de Moscatel Clássico.',
        en: 'The Adega de Favaios is a cooperative with about 550 members. It has been producing since 1952 and makes about two million bottles a year of Moscatel Clássico.',
        es: 'La Adega de Favaios es una cooperativa con unos 550 socios. Produce desde 1952 y elabora unos dos millones de botellas al año de Moscatel Clássico.'
      }
    },
    favaios_planalto: {
      titulo: { pt: 'O planalto e os três anos', en: 'The Plateau and the Three Years', es: 'La meseta y los tres años' },
      texto: {
        pt: 'O Moscatel Clássico tem um estágio mínimo de 3 anos. A casta cresce sobretudo à volta de Alijó e de Favaios, a grande altitude.',
        en: 'Moscatel Clássico has a minimum ageing period of 3 years. The grape grows mostly around Alijó and Favaios, at high altitude.',
        es: 'El Moscatel Clássico tiene un mínimo de 3 años de crianza. La uva crece sobre todo alrededor de Alijó y de Favaios, a gran altitud.'
      }
    }
  },
  cap: {
    titulo: { pt: 'O Moscatel do Douro', en: 'The Moscatel of the Douro', es: 'El Moscatel del Duero' },
    objetivo: { pt: 'Descobre as 3 histórias de Favaios na Enciclopédia.', en: 'Discover the 3 stories about Favaios in the Encyclopedia.', es: 'Descubre las 3 historias de Favaios en la Enciclopedia.' },
    conclusao: { pt: 'De Setúbal ao Douro: há Moscatel em mais de uma terra, e o nosso caminho continua.', en: 'From Setúbal to the Douro: there is Moscatel in more than one land, and our road goes on.', es: 'De Setúbal al Duero: hay Moscatel en más de una tierra, y nuestro camino continúa.' }
  },
  // As entradas dos pacotes anteriores, por grupo de nivelMinimo (11, 12, 13, 14, 15, 16, 17, 18, 19, 20).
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
    ['bocage_poeta', 'bocage_casa', 'bocage_dia']
  ]
});
