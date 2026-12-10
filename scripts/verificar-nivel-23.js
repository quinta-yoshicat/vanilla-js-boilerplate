#!/usr/bin/env node
// O NÍVEL 23 REAL, «Moscatel do Rabelo» (Parte 3, O País, continua o Alto Douro do nível 22: do miradouro desce-se ao rio), que vive só como dados (dados/niveis.js, historias.js,
// enciclopedia.js e capitulos.js): o nível (17950 de Reputação), a história de 4 falas (a 1.ª com a foto assets/ecras/rio_douro_margem.jpg e a 3.ª com assets/ecras/barco_rabelo_pipas.jpg, SEM som), as 3
// histórias do rabelo na Enciclopédia (nível mínimo 23; só a primeira leva imagem) e o capítulo 23 «O Rabelo do Douro» (critério temIds nessas 3).
// Só traz os textos e números do nível: a prova em si está no auxiliar scripts/_pacote-nivel.js. Textos escritos aqui, à parte (não lidos de dados/).
//
// Uso: node scripts/verificar-nivel-23.js
// JS_DIR=pasta  DADOS_DIR=pasta  correm sobre outra versão dos js/ ou dos dados/ (para provar que o teste apanha o que se estraga).
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const { correr } = require('./_pacote-nivel');

correr({
  nivel: 23,
  imagens: { rabelo_barco: 'assets/ecras/barco_rabelo_pipas.jpg' },
  limiares: [0, 15, 50, 120, 300, 600, 1000, 1500, 2100, 2800, 3650, 4550, 5500, 6500, 7550, 8650, 9850, 11050, 12350, 13750, 15150, 16550, 17950],
  nome: { pt: 'Moscatel do Rabelo', en: 'Rabelo Moscatel', es: 'Moscatel del Rabelo' },
  nomeAnt: { pt: 'Moscatel do Alto Douro', en: 'Alto Douro Moscatel', es: 'Moscatel del Alto Duero' },
  foto: 'assets/ecras/rio_douro_margem.jpg',
  fotoRaiz: 'rio_douro_margem.jpg',
  fotosExtra: { 3: 'assets/ecras/barco_rabelo_pipas.jpg' }, // a fala 3 também leva foto (as falas 2 e 4 não)
  falas: [
    {
      pt: 'Deixámos o miradouro e descemos até ao rio, eu e o Chizo. Na margem do Douro havia barcos antigos, de vela quadrada, amarrados junto à água.',
      en: 'Chizo and I left the viewpoint and went down to the river. On the bank of the Douro there were old boats with square sails, moored beside the water.',
      es: 'Dejamos el mirador y bajamos hasta el río, Chizo y yo. En la orilla del Duero había barcos antiguos, de vela cuadrada, amarrados junto al agua.'
    },
    {
      pt: 'São barcos rabelos, Chizo. Têm o fundo chato e levavam as pipas de vinho pelo rio, desde as vinhas até ao Porto.',
      en: 'These are rabelo boats, Chizo. They have a flat bottom and carried the wine barrels down the river, from the vineyards to Porto.',
      es: 'Son barcos rabelos, Chizo. Tienen el fondo plano y llevaban las pipas de vino por el río, desde las viñas hasta Oporto.'
    },
    {
      pt: 'Este rabelo tem pipas a bordo e, lá atrás, um remo muito comprido para o guiar. O Chizo quis logo saltar lá para dentro, mas eu segurei-o.',
      en: 'This rabelo has barrels on board and, at the back, a very long oar to steer it. Chizo wanted to jump straight in, but I held him back.',
      es: 'Este rabelo lleva pipas a bordo y, allá atrás, un remo muy largo para guiarlo. Chizo quiso saltar enseguida adentro, pero yo lo sujeté.'
    },
    {
      pt: 'Imagino as pipas de vinho a descer o rio, Chizo. Vamos descobrir mais sobre estes barcos na Enciclopédia?',
      en: 'I can picture the wine barrels floating down the river, Chizo. Shall we find out more about these boats in the Encyclopedia?',
      es: 'Imagino las pipas de vino bajando por el río, Chizo. ¿Descubrimos más sobre estos barcos en la Enciclopedia?'
    }
  ],
  ids: ['rabelo_barco', 'rabelo_gaia', 'rabelo_regata'],
  enc: {
    rabelo_barco: {
      titulo: { pt: 'O barco rabelo', en: 'The Rabelo Boat', es: 'El barco rabelo' },
      texto: {
        pt: 'O rabelo é um barco típico do Douro, de fundo chato e vela quadrada. Levava as pipas de vinho rio abaixo e governava-se com um remo muito comprido, na popa.',
        en: 'The rabelo is a typical Douro boat, with a flat bottom and a square sail. It carried the wine barrels down the river and was steered with a very long oar at the stern.',
        es: 'El rabelo es un barco típico del Duero, de fondo plano y vela cuadrada. Llevaba las pipas de vino río abajo y se gobernaba con un remo muy largo, en la popa.'
      }
    },
    rabelo_gaia: {
      titulo: { pt: 'Do Douro às caves de Gaia', en: 'From the Douro to the Gaia Cellars', es: 'Del Duero a las bodegas de Gaia' },
      texto: {
        pt: 'Os rabelos levavam as pipas de vinho das vinhas do Alto Douro até às caves de Vila Nova de Gaia, em frente ao Porto. É lá que o vinho do Porto envelhece, antes de seguir para o mundo.',
        en: 'The rabelos carried the wine barrels from the Alto Douro vineyards to the cellars of Vila Nova de Gaia, across from Porto. That is where Port wine ages, before travelling on to the world.',
        es: 'Los rabelos llevaban las pipas de vino desde las viñas del Alto Duero hasta las bodegas de Vila Nova de Gaia, frente a Oporto. Allí envejece el vino de Oporto, antes de seguir hacia el mundo.'
      }
    },
    rabelo_regata: {
      titulo: { pt: 'A regata dos rabelos', en: 'The Rabelo Regatta', es: 'La regata de los rabelos' },
      texto: {
        pt: 'Todos os anos, a 24 de junho, os rabelos fazem uma regata nas festas de São João do Porto. Em 2024 foi a 40.ª, com as velas erguidas e o nome de cada marca de vinho.',
        en: 'Every year, on 24 June, the rabelos hold a regatta during the São João festivities in Porto. In 2024 it was the 40th, with sails raised and the name of each wine brand.',
        es: 'Todos los años, el 24 de junio, los rabelos hacen una regata en las fiestas de San Juan de Oporto. En 2024 fue la 40.ª, con las velas izadas y el nombre de cada marca de vino.'
      }
    }
  },
  cap: {
    titulo: { pt: 'O Rabelo do Douro', en: 'The Rabelo of the Douro', es: 'El Rabelo del Duero' },
    objetivo: { pt: 'Descobre as 3 histórias do rabelo na Enciclopédia.', en: 'Discover the 3 stories about the rabelo in the Encyclopedia.', es: 'Descubre las 3 historias del rabelo en la Enciclopedia.' },
    conclusao: { pt: 'O rio ainda tem muito para contar, e o nosso caminho continua.', en: 'The river still has plenty to tell, and our road goes on.', es: 'El río aún tiene mucho que contar, y nuestro camino continúa.' }
  },
  // As entradas dos pacotes anteriores, por grupo de nivelMinimo (11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22).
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
    ['douro_1756', 'douro_unesco', 'douro_vales']
  ]
});
