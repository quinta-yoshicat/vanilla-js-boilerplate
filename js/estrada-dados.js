// ---------------------------------------------------------------------
// ESTRADA — vizinhos e bens (Nível 7 "Vizinhos e Estrada"): PR 1, SÓ DADOS E TEXTOS.
//
// Dados lidos por js/estrada.js (o ecrã A Estrada, onde se trocam os bens) e por js/despensa.js (regras
// das trocas e das ofertas), como js/visitas.js é lido pela Quinta.
//
// Treze vizinhos (a Dona Amélia, o Sr. Joaquim, o Tomás e o Sr. Armindo, de nível 7, a Dona Rosa, de nível 11, o Sr. Álvaro, de nível 12, a Dona
// Lurdes, de nível 13, a Dona Natália, de nível 14, o Sr. Zeferino, de nível 15, a Dona Maria, de nível 16, o Sr. Albano, de nível 17, a Dona
// Fernanda, de nível 18, e o Sr. Anselmo, de nível 19), cada um com 3 falas e 1 fala de troca; e treze bens, um por vizinho. Os textos são pt/en/es.
//
// "nivelMinimo": o nível do jogador (js/niveis.js) a partir do qual o vizinho existe: abaixo dele não aparece na Estrada,
// não pede, não troca e não conta para nenhum cálculo (ver despensaVizinhoDisponivel em js/despensa.js). Sem o campo vale
// ESTRADA_NIVEL_MINIMO_PADRAO (7, o nível em que a Estrada abre); um valor que não seja um inteiro >= 1 deixa o vizinho fechado.
// Os de EN e ES foram escritos a partir do PT e NÃO foram revistos por um
// falante nativo.
//
// FACTOS REAIS SÓ COM FONTE: cada fala tem "fonte" (lista de ids de
// ESTRADA_FONTES) ou "semFacto: true" (só humor ou fala de troca). Cada bem
// tem "fonte". Não se acrescentam fontes que não estejam em ESTRADA_FONTES.
// Um texto provisório escreve-se "[por escrever]" (em pt, en e es);
// `node scripts/verificar-estrada.js --final` falha enquanto restar essa marca.
//
// "cara": caminho da cara de cada vizinho (128 x 128, como as de js/personagens.js).
// "caraPendente: false" = o ficheiro existe; "true" = ainda não existe. As caras
// ainda NÃO estão em PERSONAGENS_CARAS (js/personagens.js): isso fica para um PR seguinte.
// ---------------------------------------------------------------------

const ESTRADA_POR_ESCREVER = '[por escrever]';

// O nível mínimo de um vizinho que não traga "nivelMinimo": o nível em que a Estrada abre (NIVEL_NECESSARIO_POR_ECRA.estrada).
const ESTRADA_NIVEL_MINIMO_PADRAO = 7;

// As únicas fontes autorizadas. "url" só existe quando há um endereço aprovado.
const ESTRADA_FONTES = {
  agroportal_dop: {
    titulo: 'Agroportal — Tudo sobre o Queijo de Azeitão DOP',
    url: 'https://www.agroportal.pt/tudo-sobre-o-queijo-de-azeitao-dop/'
  },
  agroportal_988711: {
    titulo: 'Agroportal — Queijo de Azeitão (ovelhas da Beira no século XIX, flor de cardo, área de Palmela, Sesimbra e Setúbal)',
    url: 'https://www.agroportal.pt/?p=988711'
  },
  kiwa_queijos_dop: {
    titulo: 'Kiwa — Queijos DOP (pasta do queijo)',
    url: 'https://www.kiwa.com/pt/pt/servicos/certificacao/queijos-dop-certificacao/'
  },
  infopedia_estuario_sado: {
    titulo: 'Infopedia — artigo "Reserva Natural do Estuário do Sado" (fama do sal de Setúbal, sem sais magnesianos, salinas entre a Mitrena e o Pontal)'
  },
  infopedia_alcacer_do_sal: {
    titulo: 'Infopedia — artigo "Alcácer do Sal" (o nome vem do sal)'
  },
  zimbramel: {
    titulo: 'Viral Agenda — Zimbramel, Feira do Mel da Península de Setúbal (criada em 1999, em Sesimbra; plantas e produtos)',
    url: 'https://www.viralagenda.com/pt/events/1821332/zimbramel-feira-do-mel-da-peninsula-de-setubal'
  },
  turismo_lisboa_choco: {
    titulo: 'Visit Lisboa — Choco Frito de Setúbal (o prato mais famoso de Setúbal, o choco frito)',
    url: 'https://www.visitlisboa.com/pt-pt/locais/choco-frito-de-setubal'
  },
  deco_choco_frito: {
    titulo: 'DECO Proteste — Choco frito de Setúbal: os melhores restaurantes (choco do Sado pequeno, mais rijo; muitas vezes congelado nos restaurantes)',
    url: 'https://www.deco.proteste.pt/familia-consumo/ferias-lazer/noticias/choco-frito-setubal-melhores-restaurantes-ricardo-dias-felner'
  },
  awards35_sado: {
    titulo: '35 Awards 2021 — Portugal (pescadores do Sado, na zona de Possanco; poucos e envelhecidos, o estuário ainda dá de comer)',
    url: 'https://35awards.com/winners2021/country/PT/'
  },
  ancient_history_troia: {
    titulo: 'Ancient History Sites — Roman Ruins of Troia (Tróia, em frente a Setúbal; séculos I a VI; salga de peixe)',
    url: 'https://www.ancient-history-sites.com/sites/roman-ruins-of-troia/'
  },
  e_konomista_torta: {
    titulo: 'e-konomista — Torta de Azeitão',
    url: 'https://www.e-konomista.pt/torta-de-azeitao/'
  },
  destination_eat_drink_torta: {
    titulo: 'Destination Eat Drink — Torta de Azeitão',
    url: 'https://destinationeatdrink.com/torta-de-azeitao/'
  },
  fodors_azeitao: {
    titulo: 'Fodor\'s — Vila Nogueira de Azeitão (restaurants)',
    url: 'https://cdn.fodors.com/world/europe/portugal/side-trips-from-lisbon/places/the-setubal-peninsula/vila-nogueira-de-azeitao/restaurants'
  },
  agroportal_pinhao: {
    titulo: 'Agroportal — O pinhão',
    url: 'https://bo.agroportal.pt/?p=738578'
  },
  agroportal_pinheiro_manso: {
    titulo: 'Agroportal — Pinheiro-manso e alterações climáticas: uma perspetiva ecofisiológica',
    url: 'https://www.agroportal.pt/pinheiro-manso-e-alteracoes-climaticas-uma-perspetiva-ecofisiologica'
  },
  agroportal_pinhao_alcacer: {
    titulo: 'Agroportal — Já estivemos melhor da pinha: o percurso acidentado do pinhão',
    url: 'https://bo.agroportal.pt/ja-estivemos-melhor-da-pinha-o-percurso-acidentado-do-pinhao'
  },
  ipb_pinhao: {
    titulo: 'Instituto Politécnico de Bragança — Pine nuts authenticity in the Portuguese market',
    url: 'https://bibliotecadigital.ipb.pt/entities/publication/c87a89f1-b7e4-4720-9439-9e3c9e70b33f/full'
  },
  oppla_pinha: {
    titulo: 'OPPLA — Manual cone harvesting of Pinus pinea in Portugal',
    url: 'https://oppla.eu/casestudy/20602'
  },
  agroportal_arroz_alcacer: {
    titulo: 'Agroportal — Alcácer do Sal: concelho que mais arroz produz tem feira dedicada ao sector',
    url: 'https://www.agroportal.pt/?p=763922'
  },
  uevora_arroz: {
    titulo: 'Universidade de Évora — A cultura do arroz em Portugal',
    url: 'https://rdpc.uevora.pt/bitstream/10174/15309/1/A%20cultura%20do%20arroz%20em%20Portugal.pdf'
  },
  visitportugal_museu_arroz: {
    titulo: 'Visit Portugal — Espaço Museológico Museu do Arroz',
    url: 'https://www.visitportugal.com/pt-pt/content/espaco-museologico-museu-do-arroz'
  },
  catavino_arroz: {
    titulo: 'Catavino — Portugal\'s Arroz Carolino: The Native Rice of Portuguese Gastronomy',
    url: 'https://catavino.net/portuguese-rice-arroz-carolino/'
  },
  iniav_arroz: {
    titulo: 'INIAV — Melhoramento do arroz carolino',
    url: 'https://projects.iniav.pt/redagrotec/images/Projetos/melhoramento_plantas/PA18653.pdf'
  },
  observador_arroz: {
    titulo: 'Observador — Portugueses comem 16 kg de arroz branco por ano, acima da média da UE',
    url: 'https://observador.pt/2023/03/13/portugueses-comem-16-kg-de-arroz-branco-por-ano-acima-da-media-da-uniao-europeia/'
  },
  amorim_tiradia: {
    titulo: 'Amorim — Art and heritage: the tradition of cork harvesting and its craft',
    url: 'https://www.amorim.com/en/media/videos/art-and-heritage-the-tradition-of-cork-harvesting-and-its-craft/5484/'
  },
  dn_tirar_cortica: {
    titulo: 'Diário de Notícias — A arte de tirar cortiça do tio Zé',
    url: 'https://www.dn.pt/arquivo/diario-de-noticias/a-arte-de-tirar-cortica-do-tio-ze-11709500.html'
  },
  fsc_cortica: {
    titulo: 'FSC Portugal — Cortiça certificada',
    url: 'https://pt.fsc.org/sites/default/files/2025-10/Brochura%20Corti%C3%A7a.pdf'
  },
  agroportal_sobreiro: {
    titulo: 'Agroportal — O sobreiro',
    url: 'https://bo.agroportal.pt/?p=742049'
  },
  sapo24_cortica: {
    titulo: 'SAPO24 — Roubos de cortiça no Alentejo, Ribatejo e Centro',
    url: 'https://24noticias.sapo.pt/atualidade/artigos/roubos-de-cortica-no-alentejo-ribatejo-e-centro-ja-sao-mais-de-260-so-em-2024-o-que-podem-fazer-os-proprietarios'
  },
  amorim_manual_rolhas: {
    titulo: 'Amorim — Manual de rolhas',
    url: 'https://www.amorim.com/xms/files/Documentacao/Manual_Rolhas_PT.pdf'
  },
  lifecooler_arrabida: {
    titulo: 'Lifecooler — Serra da Arrábida',
    url: 'https://lifecooler.com/artigo/atividades/serra-da-arrbida/349413'
  },
  lonelyplanet_arrabida: {
    titulo: 'Lonely Planet — Parque Natural da Arrábida',
    url: 'https://www.lonelyplanet.com/destinations/portugal/parque-natural-da-arrabida'
  },
  visitportugal_arrabida: {
    titulo: 'Visit Portugal — Parque Natural da Arrábida',
    url: 'https://www.visitportugal.com/pt-pt/content/parque-natural-da-arrabida'
  },
  postal_ostras: {
    titulo: 'Postal — Espanhóis apontam esta baía portuguesa como das «mais belas do mundo»',
    url: 'https://postal.pt/nacional/paraiso-gastronomico-para-comer-ostras-espanhois-apontam-baia-portuguesa-como-das-mais-belas-do-mundo/'
  },
  idealista_ostras: {
    titulo: 'Idealista — Pratos típicos de Setúbal',
    url: 'https://www.idealista.pt/news/node/70503'
  },
  uc_ostras_setubal: {
    titulo: 'Universidade de Coimbra — Ostras, um fruto de Setúbal',
    url: 'https://estudogeral.uc.pt/bitstream/10316/93365/1/JoseAlmeida_versaofinal.pdf'
  },
  dn_setubal: {
    titulo: 'Diário de Notícias — Em toada marítima por Setúbal',
    url: 'https://www.dn.pt/sociedade/em-toada-maritima-por-setubal'
  },
  turismolisboa_palmela: {
    titulo: 'Turismo de Lisboa — Palmela',
    url: 'https://www.visitlisboa.com/pt-pt/p/lisbon-flavours/vinho/palmela'
  },
  diario_republica_palmela: {
    titulo: 'Diário da República — Portaria 783/2009 (Palmela)',
    url: 'https://diariodarepublica.pt/dr/detalhe/portaria/783-2009-492995'
  },
  wipo_palmela: {
    titulo: 'WIPO Lex — Portaria 783/2009 (Palmela)',
    url: 'https://www.wipo.int/wipolex/zh/legislation/details/8107'
  },
  sesimbra_artes_pesca: {
    titulo: 'Câmara Municipal de Sesimbra — Artes de Pesca (folheto)',
    url: 'https://www.sesimbra.pt/cmsesimbra/uploads/writer_file/document/2919/FolhetoArtesPesca.pdf'
  },
  sesimbra_vidas_de_mar: {
    titulo: 'Câmara Municipal de Sesimbra — Vidas de Mar (Agenda do Município, n.º 60)',
    url: 'https://www.sesimbra.pt/cmsesimbra/uploads/document/file/834/SA60.pdf'
  },
  ipma_artes_pesca: {
    titulo: 'IPMA — Artes de pesca artesanais',
    url: 'https://www.ipma.pt/pt/media/noticias/documentos/2021/Artes_Pesca_artesanais.pdf'
  },
  etnografica_sesimbra: {
    titulo: 'Etnográfica — Os caminhos do peixe fresco na pesca artesanal em Sesimbra',
    url: 'https://revistas.rcaap.pt/etnografica/article/download/33685/23530/147341'
  },
  rr_sesimbra: {
    titulo: 'Renascença — Entre os pescadores de Sesimbra não faltam queixas sobre Bruxelas',
    url: 'https://rr.pt/noticia/politica/2024/05/21/entre-os-pescadores-de-sesimbra-nao-faltam-queixas-sobre-bruxelas/379227/'
  },
  cp_setubal: {
    titulo: 'CP — Setúbal: onde o comboio cruza com cultura e tradição',
    url: 'https://cp.pt/info/w/setubal-onde-o-comboio-cruza-com-cultura-e-tradicao'
  },
  livramento_comum: {
    titulo: 'Mercado do Livramento de Setúbal (estudo)',
    url: 'https://comum.rcaap.pt/bitstreams/138941e8-d413-4381-ad88-e069e1970f98/download'
  },
  dicadeportugal_setubal: {
    titulo: 'Dica de Portugal — Roteiro de 1 dia em Setúbal',
    url: 'https://dicadeportugal.com/setubal/roteiro-de-1-dia-em-setubal'
  }
};

const ESTRADA_VIZINHOS = [
  {
    id: 'dona_amelia',
    nivelMinimo: 7,
    nome: { pt: 'Dona Amélia', en: 'Dona Amélia', es: 'Dona Amélia', fr: 'Mme Amélia', de: 'Dona Amélia', it: 'Dona Amélia', uk: 'Пані Амелія', ru: 'Сеньора Амелия', hi: 'दोना अमेलिया', ind: 'Bu Amélia', ar: 'السيدة أميليا' },
    papel: { pt: 'queijeira de Azeitão', en: 'Azeitão cheesemaker', es: 'quesera de Azeitão', fr: 'fromagère d’Azeitão', de: 'Käserin aus Azeitão', it: 'casara di Azeitão', uk: 'сироварка з Azeitão', ru: 'сыровар из Азейтана', hi: 'अज़ेइताउँ की पनीर बनाने वाली', ind: 'pembuat keju dari Azeitão', ar: 'صانعة جبن أزيتاو' },
    cara: 'assets/personagens/vizinha_amelia.jpg',
    caraPendente: false,
    bem: 'queijo_azeitao',
    falas: [
      {
        id: 'dona_amelia_1',
        texto: {
          pt: 'Leite de ovelha e flor de cardo, que nasce sozinha no monte. O resto é paciência.',
          en: 'Sheep\'s milk and thistle flower, which grows wild on the hillside. The rest is patience.',
          es: 'Leche de oveja y flor de cardo, que nace sola en el monte. Lo demás es paciencia.', fr: 'Du lait de brebis et de la fleur de chardon, qui pousse toute seule sur la colline. Le reste, c’est de la patience.', de: 'Schafsmilch und Distelblüte, die von allein auf dem Hügel wächst. Der Rest ist Geduld.', it: 'Latte di pecora e fiore di cardo, che nasce da solo sul monte. Il resto è pazienza.', uk: 'Овече молоко й квітка будяка, що сама росте на пагорбах. Решта — терпіння.', ru: 'Овечье молоко и цветок чертополоха, который сам растёт на холмах. Остальное дело терпения.', hi: 'भेड़ का दूध और ऊँटकटारे का फूल, जो पहाड़ी पर अपने-आप उगता है। बाक़ी सब धीरज है।', ind: 'Susu domba dan bunga thistle, yang tumbuh sendiri di bukit. Sisanya soal kesabaran.', ar: 'حليب النعاج وزهرة الشوك التي تنبت وحدها في التلال. والباقي صبر.'
        },
        fonte: ['agroportal_dop', 'agroportal_988711']
      },
      {
        id: 'dona_amelia_2',
        texto: {
          pt: 'Dizem que foi um senhor da Beira que trouxe as ovelhas, com saudades da sua terra.',
          en: 'They say a gentleman from the Beira brought the sheep, homesick for his homeland.',
          es: 'Dicen que fue un señor de la Beira quien trajo las ovejas, con morriña de su tierra.', fr: 'On dit que c’est un monsieur de la Beira qui a amené les brebis, le mal du pays au cœur.', de: 'Man sagt, ein Herr aus der Beira habe die Schafe mitgebracht, mit Heimweh nach seiner Heimat.', it: 'Dicono che sia stato un signore della Beira a portare le pecore, con la nostalgia della sua terra.', uk: 'Кажуть, овець привіз сюди один пан із Beira, бо сумував за рідним краєм.', ru: 'Говорят, овец сюда привёз один сеньор из Бейры, который скучал по родным краям.', hi: 'कहते हैं कि बेइरा के एक सज्जन ये भेड़ें लाए थे, अपने इलाक़े की याद में।', ind: 'Katanya seorang bapak dari Beira yang membawa domba-domba itu ke sini, karena rindu kampung halamannya.', ar: 'يقال إن رجلا من بيرا هو من جلب النعاج، وفي قلبه حنين إلى أرضه.'
        },
        fonte: ['agroportal_988711', 'agroportal_dop']
      },
      {
        id: 'dona_amelia_3',
        texto: {
          pt: 'Pasta amanteigada e um picante no fim. Quem prova, volta.',
          en: 'A buttery paste with a little kick at the end. Whoever tastes it comes back.',
          es: 'Pasta mantecosa y un picante al final. Quien lo prueba, vuelve.', fr: 'Une pâte beurrée et un petit piquant en finale. Qui y goûte revient.', de: 'Eine butterweiche Paste und ein kleines Prickeln zum Schluss. Wer sie probiert, kommt wieder.', it: 'Pasta burrosa e un piccolo piccante alla fine. Chi lo assaggia, ritorna.', uk: 'Маслянистий сир, а наприкінці гострота. Хто скуштує, той повертається.', ru: 'Мягкий, как масло, а в конце лёгкая острота. Кто попробует, тот возвращается.', hi: 'मक्खन जैसा मुलायम पनीर और आख़िर में हल्की-सी तीखी चटक। जो चखता है, लौटकर आता है।', ind: 'Teksturnya lembut seperti mentega dan ada rasa pedas di akhir. Siapa yang mencicipinya, pasti kembali.', ar: 'عجينة طرية كالزبدة ولذعة في الآخر. من يتذوقه يعود.'
        },
        fonte: ['kiwa_queijos_dop', 'agroportal_dop']
      }
    ],
    troca: {
      texto: {
        pt: 'Queijo por uvas da Quinta? Combinado.',
        en: 'Cheese for Quinta grapes? Deal.',
        es: '¿Queso por uvas de la Quinta? Trato hecho.', fr: 'Du fromage contre des raisins de la Quinta ? Marché conclu.', de: 'Käse für Trauben von der Quinta? Abgemacht.', it: 'Formaggio in cambio di uve della Quinta? Affare fatto.', uk: 'Сир за виноград із Quinta? Домовилися.', ru: 'Сыр за виноград Усадьбы? Договорились.', hi: 'फ़ार्म के अंगूरों के बदले पनीर? पक्का।', ind: 'Keju ditukar buah anggur dari Quinta? Setuju.', ar: 'جبن مقابل عنب المزرعة؟ اتفقنا.'
      },
      semFacto: true
    }
  },
  {
    id: 'sr_joaquim',
    nivelMinimo: 7,
    nome: { pt: 'Sr. Joaquim', en: 'Mr. Joaquim', es: 'Sr. Joaquim', fr: 'M. Joaquim', de: 'Herr Joaquim', it: 'Signor Joaquim', uk: 'Пан Жоакін', ru: 'Сеньор Жоакин', hi: 'सेन्योर ज़ुआकीं', ind: 'Pak Joaquim', ar: 'السيد جواكين' },
    papel: { pt: 'salineiro do Sado', en: 'Sado salt worker', es: 'salinero del Sado', fr: 'saunier du Sado', de: 'Salzbauer vom Sado', it: 'salinaro del Sado', uk: 'солевар із Sado', ru: 'солевар с Саду', hi: 'सादु का नमक बनाने वाला', ind: 'petani garam dari Sado', ar: 'عامل ملاحة في سادو' },
    cara: 'assets/personagens/vizinho_joaquim.jpg',
    caraPendente: false,
    bem: 'sal_sado',
    falas: [
      {
        id: 'sr_joaquim_1',
        texto: {
          pt: 'O sal de Setúbal sempre teve fama de ser dos melhores. Dizem que é por lhe faltarem os sais magnesianos.',
          en: 'Setúbal salt has always had a reputation as one of the best. They say it is because it lacks magnesium salts.',
          es: 'La sal de Setúbal siempre ha tenido fama de ser de las mejores. Dicen que es porque le faltan las sales magnésicas.', fr: 'Le sel de Setúbal a toujours eu la réputation d’être l’un des meilleurs. On dit que c’est parce qu’il n’a pas de sels magnésiens.', de: 'Das Salz von Setúbal hatte schon immer den Ruf, eines der besten zu sein. Man sagt, das liege daran, dass ihm die Magnesiumsalze fehlen.', it: 'Il sale di Setúbal ha sempre avuto fama di essere tra i migliori. Dicono che sia perché gli mancano i sali magnesiaci.', uk: 'Сіль із Setúbal завжди мала славу однієї з найкращих. Кажуть, бо в ній бракує магнієвих солей.', ru: 'Сетубальская соль всегда славилась как одна из лучших. Говорят, потому что в ней мало магниевых солей.', hi: 'सेतुबाल का नमक हमेशा से सबसे अच्छे नमकों में गिना जाता रहा है। कहते हैं, इसलिए कि उसमें मैग्नीशियम वाले लवण नहीं होते।', ind: 'Garam dari Setúbal sejak dulu terkenal sebagai salah satu yang terbaik. Katanya karena tidak mengandung garam magnesium.', ar: 'ملح سيتوبال اشتهر دائما بأنه من الأفضل. يقال إن السبب أنه يخلو من أملاح المغنيسيوم.'
        },
        fonte: ['infopedia_estuario_sado']
      },
      {
        id: 'sr_joaquim_2',
        texto: {
          pt: 'As salinas ainda ocupam as margens do Sado, da Mitrena ao Pontal. Trabalho de sol e paciência.',
          en: 'The salt pans still line the banks of the Sado, from Mitrena to Pontal. Work of sun and patience.',
          es: 'Las salinas todavía ocupan las orillas del Sado, de Mitrena a Pontal. Trabajo de sol y paciencia.', fr: 'Les salines occupent encore les rives du Sado, de la Mitrena au Pontal. Un travail de soleil et de patience.', de: 'Die Salinen säumen noch immer die Ufer des Sado, von Mitrena bis Pontal. Arbeit aus Sonne und Geduld.', it: 'Le saline occupano ancora le rive del Sado, da Mitrena al Pontal. Un lavoro di sole e di pazienza.', uk: 'Солеварні досі тягнуться берегами Sado, від Mitrena до Pontal. Робота сонця й терпіння.', ru: 'Солеварни и сейчас тянутся по берегам Саду, от Митрены до Понтала. Работа для солнца и терпения.', hi: 'नमक की क्यारियाँ आज भी सादु के किनारों पर हैं, मित्रेना से पोंताल तक। धूप और धीरज का काम।', ind: 'Tambak garam masih memenuhi tepian Sado, dari Mitrena sampai Pontal. Kerja matahari dan kesabaran.', ar: 'ما زالت الملاحات تشغل ضفاف نهر سادو، من ميترينا إلى بونتال. عمل شمس وصبر.'
        },
        fonte: ['infopedia_estuario_sado']
      },
      {
        id: 'sr_joaquim_3',
        texto: {
          pt: 'Alcácer do Sal tem o sal no nome. Foi outrora um grande centro produtor.',
          en: 'Alcácer do Sal has salt in its name. It was once a major production centre.',
          es: 'Alcácer do Sal lleva la sal en el nombre. Fue en otro tiempo un gran centro productor.', fr: 'Alcácer do Sal porte le sel dans son nom. Ce fut jadis un grand centre de production.', de: 'Alcácer do Sal trägt das Salz im Namen. Es war einst ein großes Erzeugerzentrum.', it: 'Alcácer do Sal ha il sale nel nome. Un tempo fu un grande centro di produzione.', uk: 'Alcácer do Sal має сіль навіть у назві. Колись це був великий центр солеваріння.', ru: 'У Алкасер-ду-Сал соль прямо в названии. Когда-то там добывали очень много соли.', hi: 'आलकासेर दु साल के नाम में ही नमक है, क्योंकि पुर्तगाली में साल का अर्थ नमक है। कभी यह नमक बनाने का बड़ा केंद्र था।', ind: 'Alcácer do Sal punya garam di namanya. Dulu kota itu pusat penghasil garam yang besar.', ar: 'ألكاسر دو سال تحمل الملح في اسمها. كانت في الماضي مركزا كبيرا لإنتاجه.'
        },
        fonte: ['infopedia_alcacer_do_sal']
      }
    ],
    troca: {
      texto: {
        pt: 'Sal por uvas? Há troca.',
        en: 'Salt for grapes? It\'s a trade.',
        es: '¿Sal por uvas? Hay trato.', fr: 'Du sel contre des raisins ? Ça se fait.', de: 'Salz gegen Trauben? Das lässt sich machen.', it: 'Sale in cambio di uve? Si può fare.', uk: 'Сіль за виноград? Можна поміняти.', ru: 'Соль за виноград? Можно обменяться.', hi: 'अंगूरों के बदले नमक? सौदा पक्का।', ind: 'Garam ditukar buah anggur? Bisa.', ar: 'ملح مقابل العنب؟ المقايضة ممكنة.'
      },
      semFacto: true
    }
  },
  {
    id: 'tomas',
    nivelMinimo: 7,
    nome: { pt: 'Tomás', en: 'Tomás', es: 'Tomás', fr: 'Tomás', de: 'Tomás', it: 'Tomás', uk: 'Томаш', ru: 'Томаш', hi: 'तुमाश', ind: 'Tomás', ar: 'توماس' },
    papel: { pt: 'apicultor de Sesimbra', en: 'Sesimbra beekeeper', es: 'apicultor de Sesimbra', fr: 'apiculteur de Sesimbra', de: 'Imker aus Sesimbra', it: 'apicoltore di Sesimbra', uk: 'пасічник із Sesimbra', ru: 'пчеловод из Сезимбры', hi: 'सेज़िंब्रा का मधुमक्खी पालक', ind: 'peternak lebah dari Sesimbra', ar: 'نحال من سيزيمبرا' },
    cara: 'assets/personagens/vizinho_tomas.jpg',
    caraPendente: false,
    bem: 'mel_sesimbra',
    falas: [
      {
        id: 'tomas_1',
        // Lista de plantas confirmada na página da Zimbramel (Viral Agenda) pelo Claude.ai a 07/10/2026.
        texto: {
          pt: 'O mel daqui sabe ao que as abelhas encontram: alecrim, tomilho, orégãos, murta, esteva e rosmaninho.',
          en: 'The honey here tastes of whatever the bees find: rosemary, thyme, oregano, myrtle, rockrose and lavender.',
          es: 'La miel de aquí sabe a lo que encuentran las abejas: romero, tomillo, orégano, mirto, jara y cantueso.', fr: 'Le miel d’ici a le goût de ce que les abeilles trouvent : romarin, thym, origan, myrte, ciste et lavande papillon.', de: 'Der Honig von hier schmeckt nach dem, was die Bienen finden: Rosmarin, Thymian, Oregano, Myrte, Zistrose und Schopflavendel.', it: 'Il miele di qui sa di ciò che le api trovano: rosmarino, timo, origano, mirto, cisto e lavanda selvatica.', uk: 'Тутешній мед смакує тим, що знаходять бджоли: розмарином, чебрецем, орегано, миртом, ладанником і лавандою.', ru: 'Здешний мёд пахнет тем, что находят пчёлы: розмарином, тимьяном, орегано, миртом, ладанником и лавандой.', hi: 'यहाँ के शहद में वही स्वाद है जो मधुमक्खियों को मिलता है: रोज़मेरी, थाइम, ऑरिगैनो, मर्टल, सिस्टस और जंगली लैवेंडर।', ind: 'Madu di sini rasanya seperti apa yang ditemukan lebah: rosemary, thyme, oregano, murad, semak cistus, dan lavender liar.', ar: 'عسل هذه الأنحاء طعمه طعم ما يجده النحل: إكليل الجبل والزعتر والأوريغانو والآس والقريضة والخزامى البرية.'
        },
        fonte: ['zimbramel']
      },
      {
        id: 'tomas_2',
        texto: {
          pt: 'Em Sesimbra há uma feira do mel desde 1999, a Zimbramel. Há cera, favos e doçaria.',
          en: 'In Sesimbra there has been a honey fair since 1999, the Zimbramel. There is wax, honeycomb and sweets.',
          es: 'En Sesimbra hay una feria de la miel desde 1999, la Zimbramel. Hay cera, panales y dulces.', fr: 'À Sesimbra, il y a une foire du miel depuis 1999, la Zimbramel. On y trouve de la cire, des rayons et des douceurs.', de: 'In Sesimbra gibt es seit 1999 eine Honigmesse, die Zimbramel. Es gibt Wachs, Waben und Süßes.', it: 'A Sesimbra c’è una fiera del miele dal 1999, la Zimbramel. Ci sono cera, favi e dolci.', uk: 'У Sesimbra з 1999 року є медовий ярмарок, Zimbramel. Там є віск, стільники й солодощі.', ru: 'С 1999 в Сезимбре проходит медовая ярмарка, Зимбрамел. Там есть воск, соты и сладости.', hi: 'सेज़िंब्रा में 1999 से शहद का एक मेला लगता है, ज़िंब्रामेल। वहाँ मोम, छत्ते और मिठाइयाँ मिलती हैं।', ind: 'Di Sesimbra ada pasar madu sejak 1999, namanya Zimbramel. Ada lilin lebah, sarang madu, dan kue-kue manis.', ar: 'في سيزيمبرا سوق للعسل منذ 1999 اسمه زيمبراميل. فيه شمع وأقراص عسل وحلويات.'
        },
        fonte: ['zimbramel']
      },
      {
        id: 'tomas_3',
        texto: {
          pt: 'Abelhas e videiras entendem-se bem, cada qual na sua flor.',
          en: 'Bees and vines get along well, each on its own flower.',
          es: 'Abejas y viñas se entienden bien, cada cual en su flor.', fr: 'Les abeilles et les vignes s’entendent bien, chacune sur sa fleur.', de: 'Bienen und Reben verstehen sich gut, jede auf ihrer Blüte.', it: 'Le api e le viti vanno d’accordo, ciascuna sul suo fiore.', uk: 'Бджоли й лози добре ладнають, кожне на своїй квітці.', ru: 'Пчёлы и лозы хорошо ладят, каждая на своём цветке.', hi: 'मधुमक्खियाँ और बेलें आपस में अच्छी तरह निभाती हैं, हर कोई अपने फूल पर।', ind: 'Lebah dan pohon anggur rukun saja, masing-masing dengan bunganya sendiri.', ar: 'النحل والكرمات يتفاهمان جيدا، كل منهما في زهرته.'
        },
        semFacto: true
      }
    ],
    troca: {
      texto: {
        pt: 'Mel por uvas? Combinado. Mas não conte às abelhas.',
        en: 'Honey for grapes? Deal. But don\'t tell the bees.',
        es: '¿Miel por uvas? Trato hecho. Pero no se lo cuente a las abejas.', fr: 'Du miel contre des raisins ? Marché conclu. Mais ne le dites pas aux abeilles.', de: 'Honig gegen Trauben? Abgemacht. Aber sag es nicht den Bienen weiter.', it: 'Miele in cambio di uve? Affare fatto. Ma non dirlo alle api.', uk: 'Мед за виноград? Домовилися. Тільки не кажи бджолам.', ru: 'Мёд за виноград? Договорились. Только пчёлам не говори.', hi: 'अंगूरों के बदले शहद? पक्का। पर मधुमक्खियों को मत बताइएगा।', ind: 'Madu ditukar buah anggur? Setuju. Tapi jangan bilang-bilang ke lebahnya.', ar: 'عسل مقابل العنب؟ اتفقنا. لكن لا داعي لإخبار النحل.'
      },
      semFacto: true
    }
  },
  {
    id: 'sr_armindo',
    nivelMinimo: 7,
    nome: { pt: 'Sr. Armindo', en: 'Mr. Armindo', es: 'Sr. Armindo', fr: 'M. Armindo', de: 'Herr Armindo', it: 'Signor Armindo', uk: 'Пан Армінду', ru: 'Сеньор Арминду', hi: 'सेन्योर आर्मिंदु', ind: 'Pak Armindo', ar: 'السيد أرميندو' },
    papel: { pt: 'pescador do Sado', en: 'Sado fisherman', es: 'pescador del Sado', fr: 'pêcheur du Sado', de: 'Fischer vom Sado', it: 'pescatore del Sado', uk: 'рибалка з Sado', ru: 'рыбак с Саду', hi: 'सादु का मछुआरा', ind: 'nelayan dari Sado', ar: 'صياد من سادو' },
    cara: 'assets/personagens/vizinho_armindo.jpg',
    caraPendente: false,
    bem: 'choco_sado',
    falas: [
      {
        id: 'sr_armindo_1',
        texto: {
          pt: 'Bom dia, vizinho. Pesco no Sado desde miúdo, cá pelos lados do Possanco. Já somos poucos e de cabelo branco, mas o estuário ainda dá de comer a muita gente.',
          en: 'Good morning, neighbour. I\'ve fished the Sado since I was a boy, around Possanco. There are few of us left, and white-haired, but the estuary still feeds many people.',
          es: 'Buenos días, vecino. Pesco en el Sado desde niño, por los lados de Possanco. Quedamos pocos y de pelo blanco, pero el estuario aún da de comer a mucha gente.', fr: 'Bonjour à toi. Je pêche dans le Sado depuis tout petit, du côté du Possanco. Nous ne sommes plus beaucoup et nous avons les cheveux blancs, mais l’estuaire nourrit encore bien du monde.', de: 'Guten Tag, Nachbar. Ich fische seit Kindertagen im Sado, hier bei Possanco. Wir sind nur noch wenige und haben weißes Haar, aber die Flussmündung ernährt noch viele Menschen.', it: 'Buongiorno a te. Pesco nel Sado fin da bambino, qui dalle parti del Possanco. Siamo rimasti in pochi e con i capelli bianchi, ma l’estuario dà ancora da mangiare a molta gente.', uk: 'Добридень. Я рибалю на Sado змалку, тут, біля Possanco. Нас лишилося мало, і всі сиві, але естуарій досі годує багатьох людей.', ru: 'Добрый день. Я рыбачу на Саду с детства, здесь, у Посанку. Нас осталось мало, и все седые, но эстуарий до сих пор кормит многих людей.', hi: 'नमस्ते, पड़ोसी जी। मैं बचपन से सादु में मछली पकड़ता हूँ, यहीं पुसांकु की तरफ़। अब हम थोड़े ही बचे हैं और बाल सफ़ेद हो चुके हैं, पर मुहाना आज भी बहुत लोगों का पेट भरता है।', ind: 'Selamat pagi, tetangga. Saya menangkap ikan di Sado sejak kecil, di sekitar Possanco. Kami tinggal sedikit dan rambut kami sudah putih, tapi muara ini masih memberi makan banyak orang.', ar: 'صباح الخير. أصطاد في سادو منذ الصغر، في نواحي بوسانكو. صرنا قلة وشعرنا أبيض، لكن المصب ما زال يطعم كثيرا من الناس.'
        },
        fonte: ['awards35_sado']
      },
      {
        id: 'sr_armindo_2',
        texto: {
          pt: 'O choco do Sado é pequeno e pede mais mastigação do que o que se vê por aí. Mas é daqui. Nos restaurantes, muitas vezes já vem congelado.',
          en: 'Sado cuttlefish is small and takes more chewing than the kind you see around. But it\'s ours. In restaurants, it often comes frozen.',
          es: 'El choco del Sado es pequeño y pide más masticación que el que se ve por ahí. Pero es de aquí. En los restaurantes, muchas veces ya viene congelado.', fr: 'La seiche du Sado est petite et demande plus de mastication que celle qu’on voit ailleurs. Mais elle est d’ici. Dans les restaurants, elle arrive souvent déjà congelée.', de: 'Der Tintenfisch vom Sado ist klein und will mehr gekaut werden als der, den man anderswo sieht. Aber er ist von hier. In den Restaurants kommt er oft schon tiefgekühlt an.', it: 'La seppia del Sado è piccola e vuole più masticazione di quella che si vede in giro. Ma è di qui. Nei ristoranti spesso arriva già congelata.', uk: 'Каракатиця з Sado невелика, і жувати її треба більше, ніж ту, що продають деінде. Зате вона тутешня. У ресторанах її часто подають уже замороженою.', ru: 'Каракатица с Саду маленькая, и жевать её дольше, чем ту, что продают повсюду. Зато она здешняя. В ресторанах её часто подают уже замороженной.', hi: 'सादु की कटलफ़िश छोटी होती है और बाहर मिलने वाली कटलफ़िश से ज़्यादा चबानी पड़ती है। पर है यहीं की। रेस्तराँ में अक्सर वह जमी हुई आती है।', ind: 'Sotong dari Sado itu kecil dan lebih alot daripada yang biasa kamu lihat. Tapi asalnya dari sini. Di restoran, sering kali sudah beku.', ar: 'حبار سادو صغير ويحتاج إلى مضغ أكثر مما يرى في أماكن أخرى. لكنه من هنا. في المطاعم كثيرا ما يأتي مجمدا.'
        },
        fonte: ['deco_choco_frito', 'turismo_lisboa_choco']
      },
      {
        id: 'sr_armindo_3',
        texto: {
          pt: 'Para guardar o peixe não há nada como o sal. Em Tróia, em frente a Setúbal, já os romanos salgavam peixe. Se me trouxeres sal do Sr. Joaquim, agradeço.',
          en: 'Nothing keeps fish like salt. At Tróia, across from Setúbal, the Romans were already salting fish. If you bring me salt from Mr. Joaquim, I\'d be grateful.',
          es: 'Para conservar el pescado no hay nada como la sal. En Tróia, frente a Setúbal, ya los romanos salaban pescado. Si me traes sal del Sr. Joaquim, te lo agradezco.', fr: 'Pour conserver le poisson, rien ne vaut le sel. À Tróia, en face de Setúbal, les Romains salaient déjà le poisson. Si tu m’apportes du sel de M. Joaquim, merci.', de: 'Um Fisch zu konservieren, geht nichts über Salz. In Tróia, gegenüber von Setúbal, haben schon die Römer Fisch gesalzen. Wenn Du mir Salz von Herrn Joaquim bringst, bin ich Dir dankbar.', it: 'Per conservare il pesce non c’è niente come il sale. A Tróia, di fronte a Setúbal, già i Romani salavano il pesce. Se mi porti del sale dal signor Joaquim, te ne sono grato.', uk: 'Щоб зберегти рибу, немає нічого кращого за сіль. У Tróia, навпроти Setúbal, рибу солили ще римляни. Якщо принесеш мені сіль від пана Жоакіна, буду вдячний.', ru: 'Чтобы сохранить рыбу, нет ничего лучше соли. В Трое, напротив Сетубала, рыбу солили ещё римляне. Если принесёшь мне соль от сеньора Жоакина, буду благодарен.', hi: 'मछली को बचाकर रखने के लिए नमक जैसा कुछ नहीं। सेतुबाल के सामने त्रोया में रोमन लोग भी मछली में नमक लगाते थे। अगर सेन्योर ज़ुआकीं का नमक ला सकें, तो मेहरबानी होगी।', ind: 'Untuk mengawetkan ikan, tidak ada yang mengalahkan garam. Di Tróia, di seberang Setúbal, orang Romawi sudah mengasinkan ikan. Kalau kamu membawakan garam dari Pak Joaquim, saya berterima kasih.', ar: 'لحفظ السمك لا شيء مثل الملح. في ترويا، قبالة سيتوبال، كان الرومان يملحون السمك. إن أحضرت لي ملحا من السيد جواكين فشكرا.'
        },
        fonte: ['ancient_history_troia']
      }
    ],
    troca: {
      texto: {
        pt: 'Um choco do Sado por umas uvas? Pequeno, mas é nosso.',
        en: 'A Sado cuttlefish for some grapes? Small, but ours.',
        es: '¿Un choco del Sado por unas uvas? Pequeño, pero nuestro.', fr: 'Une seiche du Sado contre quelques raisins ? Petite, mais c’est la nôtre.', de: 'Ein Tintenfisch vom Sado für ein paar Trauben? Klein, aber er gehört uns.', it: 'Una seppia del Sado in cambio di qualche uva? Piccola, ma è nostra.', uk: 'Каракатиця з Sado за трохи винограду? Невелика, зате наша.', ru: 'Каракатицу с Саду за немного винограда? Маленькая, зато наша.', hi: 'कुछ अंगूरों के बदले सादु की एक कटलफ़िश? छोटी है, पर हमारी है।', ind: 'Satu sotong dari Sado ditukar sedikit buah anggur? Kecil, tapi milik kita.', ar: 'حبار من سادو مقابل بعض العنب؟ صغير، لكنه منا.'
      },
      semFacto: true
    }
  },
  {
    id: 'dona_natalia',
    nivelMinimo: 14,
    nome: { pt: 'Dona Natália', en: 'Dona Natália', es: 'Dona Natália', fr: 'Mme Natália', de: 'Dona Natália', it: 'Dona Natália', uk: 'Пані Наталія', ru: 'Сеньора Наталия', hi: 'दोना नातालिया', ind: 'Bu Natália', ar: 'السيدة ناتاليا' },
    papel: { pt: 'pasteleira de Azeitão', en: 'Azeitão pastry cook', es: 'pastelera de Azeitão', fr: 'pâtissière d’Azeitão', de: 'Konditorin aus Azeitão', it: 'pasticcera di Azeitão', uk: 'кондитерка з Azeitão', ru: 'кондитер из Азейтана', hi: 'अज़ेइताउँ की केक बनाने वाली', ind: 'pembuat kue dari Azeitão', ar: 'صانعة حلويات من أزيتاو' },
    cara: 'assets/personagens/vizinha_natalia.jpg',
    caraPendente: false,
    bem: 'torta_azeitao',
    falas: [
      {
        id: 'dona_natalia_1',
        texto: {
          pt: 'A torta de Azeitão é um bolo fino, enrolado com doce de ovos e polvilhado com canela.',
          en: 'Torta de Azeitão is a thin sponge, rolled up with egg custard and dusted with cinnamon.',
          es: 'La torta de Azeitão es un bizcocho fino, enrollado con dulce de huevo y espolvoreado con canela.', fr: 'La torta d’Azeitão est un gâteau fin, roulé avec de la confiture d’œufs et saupoudré de cannelle.', de: 'Die Torta de Azeitão ist ein dünner Kuchen, mit Eiercreme aufgerollt und mit Zimt bestäubt.', it: 'La torta di Azeitão è un dolce sottile, arrotolato con crema d’uovo e spolverato di cannella.', uk: 'Торт з Azeitão — це тонкий бісквіт, згорнутий рулетом із яєчним кремом і посипаний корицею.', ru: 'Торт из Азейтана делают из тонкого бисквита: его сворачивают рулетом с яичным кремом и посыпают корицей.', hi: 'अज़ेइताउँ का रोल केक एक पतला केक है, अंडे की मिठाई के साथ लपेटा हुआ और ऊपर दालचीनी छिड़की हुई।', ind: 'Torta dari Azeitão itu bolu tipis, digulung dengan selai telur dan ditaburi kayu manis.', ar: 'فطيرة أزيتاو كعكة رقيقة ملفوفة بكريمة البيض ومرشوشة بالقرفة.'
        },
        fonte: ['e_konomista_torta', 'fodors_azeitao']
      },
      {
        id: 'dona_natalia_2',
        texto: {
          pt: 'Diz-se que nasceu aqui, em Azeitão, numa família de pasteleiros, no fim do século XIX.',
          en: 'They say it was born right here in Azeitão, in a family of pastry makers, at the end of the 19th century.',
          es: 'Dicen que nació aquí, en Azeitão, en una familia de pasteleros, a finales del siglo XIX.', fr: 'On dit qu’elle est née ici, à Azeitão, dans une famille de pâtissiers, à la fin du XIXe siècle.', de: 'Man sagt, sie sei hier in Azeitão entstanden, in einer Konditorfamilie, Ende des 19. Jahrhunderts.', it: 'Si dice che sia nata qui, ad Azeitão, in una famiglia di pasticceri, alla fine dell’Ottocento.', uk: 'Кажуть, він з’явився тут, в Azeitão, у родині кондитерів наприкінці XIX століття.', ru: 'Говорят, он родился здесь, в Азейтане, в семье кондитеров, в конце XIX века.', hi: 'कहते हैं कि इसका जन्म यहीं अज़ेइताउँ में, केक बनाने वालों के एक परिवार में, XIX सदी के आख़िर में हुआ।', ind: 'Katanya kue ini lahir di sini, di Azeitão, dalam sebuah keluarga pembuat kue, pada akhir abad ke-19.', ar: 'يقال إنها ولدت هنا في أزيتاو، عند عائلة من صناع الحلويات، في أواخر القرن XIX.'
        },
        fonte: ['e_konomista_torta', 'destination_eat_drink_torta']
      },
      {
        id: 'dona_natalia_3',
        texto: {
          pt: 'Com um cálice de Moscatel ao lado, nem se fala!',
          en: "With a glass of Moscatel beside it, you can't beat it!",
          es: '¡Con una copita de Moscatel al lado, no hay nada igual!', fr: 'Avec un petit verre de Moscatel à côté, ne m’en parle pas !', de: 'Mit einem Gläschen Moscatel dazu, da kannst Du Dir den Rest sparen!', it: 'Con un calice di Moscatel accanto, non c’è niente di meglio!', uk: 'А з келихом Moscatel поруч — годі й казати!', ru: 'А с рюмочкой муската рядом и говорить нечего!', hi: 'बग़ल में मुश्कातेल का एक छोटा गिलास हो, तो फिर क्या कहना!', ind: 'Ditemani segelas kecil Moscatel, wah, tidak usah ditanya lagi!', ar: 'ومع كأس صغيرة من الموسكاتيل بجانبها، لا كلام!'
        },
        semFacto: true
      }
    ],
    troca: {
      texto: {
        pt: 'Leva lá uma torta, vizinho! Fresquinha, ainda a cheirar a canela.',
        en: 'Take a torta, neighbour! Fresh, still smelling of cinnamon.',
        es: '¡Llévate una torta, vecino! Fresquita, todavía huele a canela.', fr: 'Tiens, prends une torta ! Toute fraîche, elle sent encore la cannelle.', de: 'Nimm eine Torta mit, Nachbar! Ganz frisch, sie duftet noch nach Zimt.', it: 'Portati via una torta! Freschissima, profuma ancora di cannella.', uk: 'Бери торт! Свіженький, іще пахне корицею.', ru: 'Бери торт! Свеженький, ещё пахнет корицей.', hi: 'लीजिए एक रोल केक, पड़ोसी जी! ताज़ा, अभी भी दालचीनी की ख़ुशबू वाला।', ind: 'Bawalah satu torta, tetangga! Masih segar, masih harum kayu manis.', ar: 'هذه فطيرة لك، من جار إلى جار! طازجة، ما زالت تفوح منها رائحة القرفة.'
      },
      semFacto: true
    }
  },
  {
    id: 'sr_albano',
    nivelMinimo: 17,
    nome: { pt: 'Sr. Albano', en: 'Mr. Albano', es: 'Sr. Albano', fr: 'M. Albano', de: 'Herr Albano', it: 'Signor Albano', uk: 'Пан Албану', ru: 'Сеньор Албану', hi: 'सेन्योर आलबानु', ind: 'Pak Albano', ar: 'السيد ألبانو' },
    papel: { pt: 'apanhador de pinha de Alcácer', en: 'Alcácer pine cone picker', es: 'recolector de piñas de Alcácer', fr: 'ramasseur de pommes de pin d’Alcácer', de: 'Pinienzapfensammler aus Alcácer', it: 'raccoglitore di pigne di Alcácer', uk: 'збирач соснових шишок з Alcácer', ru: 'сборщик шишек из Алкасера', hi: 'आलकासेर में चीड़ के शंकु बटोरने वाला', ind: 'pemetik buah pinus dari Alcácer', ar: 'جامع أكواز الصنوبر من ألكاسر' },
    cara: 'assets/personagens/vizinho_albano.jpg',
    caraPendente: false,
    bem: 'pinhao_alcacer',
    falas: [
      {
        id: 'sr_albano_1',
        texto: {
          pt: 'O pinhão é a semente do pinheiro-manso: cada pinha guarda-o lá dentro.',
          en: 'The pine nut is the seed of the stone pine: each cone keeps it inside.',
          es: 'El piñón es la semilla del pino piñonero: cada piña lo guarda dentro.', fr: 'Le pignon est la graine du pin pignon : chaque pomme de pin le garde à l’intérieur.', de: 'Der Pinienkern ist der Samen der Schirmpinie: Jeder Zapfen birgt ihn in seinem Inneren.', it: 'Il pinolo è il seme del pino domestico: ogni pigna lo custodisce al suo interno.', uk: 'Кедровий горішок — це насіння пінії: кожна шишка ховає його всередині.', ru: 'Орешки пинии растут на итальянской сосне: каждая шишка прячет их внутри.', hi: 'चिलगोज़ा छतरीदार चीड़ का बीज है: हर शंकु उसे अपने अंदर सँभालकर रखता है।', ind: 'Kacang pinus adalah biji pohon pinus payung: setiap buah pinus menyimpannya di dalam.', ar: 'حب الصنوبر بذرة الصنوبر الثمري: كل كوز يحفظه في داخله.'
        },
        fonte: ['agroportal_pinhao', 'ipb_pinhao']
      },
      {
        id: 'sr_albano_2',
        texto: {
          pt: 'Aqui em Alcácer dizem que esta terra é o «solar do pinhão».',
          en: "Here in Alcácer they say this land is the 'home of the pine nut'.",
          es: "Aquí en Alcácer dicen que esta tierra es el 'solar del piñón'.", fr: 'Ici, à Alcácer, on dit que cette terre est le « fief du pignon ».', de: 'Hier in Alcácer sagt man, dieses Land sei das «Stammhaus des Pinienkerns».', it: 'Qui ad Alcácer dicono che questa terra è la «culla del pinolo».', uk: 'Тут, в Alcácer, кажуть, що цей край — «батьківщина кедрового горішка».', ru: 'Здесь, в Алкасере, говорят, что эта земля и есть «родина орешков пинии».', hi: 'यहाँ आलकासेर में कहते हैं कि यह धरती «चिलगोज़ों का घर» है।', ind: 'Di Alcácer sini, orang bilang tanah ini «rumahnya kacang pinus».', ar: 'هنا في ألكاسر يقولون إن هذه الأرض «موطن حب الصنوبر».'
        },
        fonte: ['agroportal_pinheiro_manso', 'agroportal_pinhao_alcacer']
      },
      {
        id: 'sr_albano_3',
        texto: {
          pt: 'Ainda há quem apanhe a pinha à mão, subindo às árvores com ferramentas próprias.',
          en: 'There are still people who pick the cones by hand, climbing the trees with special tools.',
          es: 'Todavía hay quien recoge las piñas a mano, subiendo a los árboles con herramientas propias.', fr: 'Il y a encore des gens qui ramassent les pommes de pin à la main, en grimpant aux arbres avec des outils spéciaux.', de: 'Es gibt noch Leute, die die Zapfen von Hand sammeln und mit eigenem Werkzeug auf die Bäume klettern.', it: 'C’è ancora chi raccoglie le pigne a mano, arrampicandosi sugli alberi con attrezzi appositi.', uk: 'Дехто й досі збирає шишки вручну, вилазячи на дерева з особливими знаряддями.', ru: 'Некоторые до сих пор собирают шишки вручную, забираясь на деревья с особыми инструментами.', hi: 'अब भी कुछ लोग ख़ास औज़ारों के साथ पेड़ों पर चढ़कर हाथ से शंकु तोड़ते हैं।', ind: 'Masih ada yang memetik buah pinus dengan tangan, memanjat pohon dengan alat khusus.', ar: 'ما زال هناك من يجمع الأكواز باليد، صاعدا إلى الأشجار بأدوات خاصة.'
        },
        fonte: ['oppla_pinha', 'agroportal_pinhao']
      }
    ],
    troca: {
      texto: {
        pt: 'Leva lá uns pinhões, vizinho! Fresquinhos, acabados de sair da pinha.',
        en: 'Take some pine nuts, neighbour! Fresh, straight out of the cone.',
        es: '¡Llévate unos piñones, vecino! Frescos, recién salidos de la piña.', fr: 'Tiens, prends des pignons ! Tout frais, tout juste sortis de la pomme de pin.', de: 'Nimm ein paar Pinienkerne mit, Nachbar! Ganz frisch, gerade aus dem Zapfen.', it: 'Portati via dei pinoli! Freschissimi, appena usciti dalla pigna.', uk: 'Бери кедрові горішки! Свіженькі, щойно з шишки.', ru: 'Бери орешки пинии! Свеженькие, только что из шишки.', hi: 'लीजिए कुछ चिलगोज़े, पड़ोसी जी! ताज़ा, अभी-अभी शंकु से निकले।', ind: 'Bawalah sedikit kacang pinus, tetangga! Masih segar, baru keluar dari buahnya.', ar: 'هذا حب صنوبر لك، من جار إلى جار! طازج، خرج للتو من الكوز.'
      },
      semFacto: true
    }
  },
  {
    id: 'dona_fernanda',
    nivelMinimo: 18,
    nome: { pt: 'Dona Fernanda', en: 'Dona Fernanda', es: 'Dona Fernanda', fr: 'Mme Fernanda', de: 'Dona Fernanda', it: 'Dona Fernanda', uk: 'Пані Фернанда', ru: 'Сеньора Фернанда', hi: 'दोना फ़र्नांदा', ind: 'Bu Fernanda', ar: 'السيدة فرناندا' },
    papel: { pt: 'arrozeira da Comporta', en: 'Comporta rice farmer', es: 'arrocera de la Comporta', fr: 'riziculteuse de la Comporta', de: 'Reisbäuerin aus Comporta', it: 'risaia della Comporta', uk: 'рисоводка з Comporta', ru: 'рисовод из Компорты', hi: 'कोंपोर्ता की धान उगाने वाली', ind: 'petani padi dari Comporta', ar: 'مزارعة أرز من كومبورتا' },
    cara: 'assets/personagens/vizinha_fernanda.jpg',
    caraPendente: false,
    bem: 'arroz_sado',
    falas: [
      {
        id: 'dona_fernanda_1',
        texto: {
          pt: 'O arroz cresce com os pés na água: os arrozais ficam alagados, junto ao estuário do Sado.',
          en: 'Rice grows with its feet in the water: the paddies are flooded, right by the Sado estuary.',
          es: 'El arroz crece con los pies en el agua: los arrozales están inundados, junto al estuario del Sado.', fr: 'Le riz pousse les pieds dans l’eau : les rizières sont inondées, près de l’estuaire du Sado.', de: 'Der Reis wächst mit den Füßen im Wasser: Die Reisfelder stehen unter Wasser, an der Mündung des Sado.', it: 'Il riso cresce con i piedi nell’acqua: le risaie sono allagate, vicino all’estuario del Sado.', uk: 'Рис росте, стоячи ногами у воді: рисові поля затоплюють біля естуарію Sado.', ru: 'Рис растёт с ногами в воде: рисовые поля у эстуария Саду стоят затопленными.', hi: 'धान पानी में पैर डुबोकर उगता है: धान के खेत पानी से भरे रहते हैं, सादु के मुहाने के पास।', ind: 'Padi tumbuh dengan kaki di dalam air: sawahnya selalu tergenang, di dekat muara Sado.', ar: 'الأرز ينمو وقدماه في الماء: حقول الأرز تبقى مغمورة، قرب مصب نهر سادو.'
        },
        fonte: ['agroportal_arroz_alcacer', 'uevora_arroz']
      },
      {
        id: 'dona_fernanda_2',
        texto: {
          pt: 'Aqui na Comporta, a antiga fábrica de descasque é hoje o Museu do Arroz.',
          en: 'Here in Comporta, the old rice-hulling factory is now the Rice Museum.',
          es: 'Aquí en la Comporta, la antigua fábrica de descascarillado es hoy el Museo del Arroz.', fr: 'Ici, à la Comporta, l’ancienne usine de décorticage est aujourd’hui le Musée du Riz.', de: 'Hier in Comporta ist die alte Schälfabrik heute das Reismuseum.', it: 'Qui alla Comporta, la vecchia fabbrica di sbramatura è oggi il Museo del Riso.', uk: 'Тут, у Comporta, стара фабрика з лущення рису тепер — Музей рису.', ru: 'Здесь, в Компорте, в старой фабрике по очистке риса теперь Музей риса.', hi: 'यहाँ कोंपोर्ता में, धान कूटने का पुराना कारख़ाना आज चावल संग्रहालय है।', ind: 'Di Comporta sini, bekas pabrik penggilingan padi sekarang menjadi Museu do Arroz.', ar: 'هنا في كومبورتا، صار مصنع التقشير القديم اليوم متحف الأرز.'
        },
        fonte: ['visitportugal_museu_arroz', 'catavino_arroz']
      },
      {
        id: 'dona_fernanda_3',
        texto: {
          pt: 'Os portugueses são os maiores comedores de arroz da Europa!',
          en: 'The Portuguese eat more rice per person than anyone else in Europe!',
          es: '¡Los portugueses son los que más arroz comen de toda Europa!', fr: 'Les Portugais sont les plus grands mangeurs de riz d’Europe !', de: 'Die Portugiesen sind die größten Reisesser Europas!', it: 'I portoghesi sono i più grandi mangiatori di riso d’Europa!', uk: 'Португальці їдять найбільше рису в Європі!', ru: 'Португальцы едят больше всех риса в Европе!', hi: 'पुर्तगाली लोग यूरोप में सबसे ज़्यादा चावल खाते हैं!', ind: 'Orang Portugis adalah pemakan nasi terbanyak di Eropa!', ar: 'البرتغاليون أكثر من يأكل الأرز في أوروبا!'
        },
        fonte: ['iniav_arroz', 'observador_arroz']
      }
    ],
    troca: {
      texto: {
        pt: 'Leva lá um pacote de arroz, vizinho! Do bom carolino do Sado.',
        en: 'Take a bag of rice, neighbour! Good Sado carolino.',
        es: '¡Llévate un paquete de arroz, vecino! Del buen carolino del Sado.', fr: 'Tiens, prends un paquet de riz ! Du bon carolino du Sado.', de: 'Nimm eine Packung Reis mit, Nachbar! Guter Carolino-Reis vom Sado.', it: 'Portati via un pacco di riso! Del buon carolino del Sado.', uk: 'Бери пакет рису! Доброго carolino з Sado.', ru: 'Бери пакет риса! Хорошего каролину с Саду.', hi: 'लीजिए चावल का एक पैकेट, पड़ोसी जी! सादु का बढ़िया कारोलिनु।', ind: 'Bawalah sebungkus beras, tetangga! Beras carolino terbaik dari Sado.', ar: 'هذه علبة أرز لك، من جار إلى جار! من أرز كارولينو الجيد من سادو.'
      },
      semFacto: true
    }
  },
  {
    id: 'sr_anselmo',
    nivelMinimo: 19,
    nome: { pt: 'Sr. Anselmo', en: 'Mr. Anselmo', es: 'Sr. Anselmo', fr: 'M. Anselmo', de: 'Herr Anselmo', it: 'Signor Anselmo', uk: 'Пан Ансельму', ru: 'Сеньор Анселму', hi: 'सेन्योर आंसेलमु', ind: 'Pak Anselmo', ar: 'السيد أنسيلمو' },
    papel: { pt: 'tirador de cortiça do montado', en: 'cork stripper of the montado', es: 'sacador de corcho del montado', fr: 'leveur de liège du montado', de: 'Korkschäler aus dem Montado', it: 'decorticatore di sughero del montado', uk: 'знімач корку з Montado', ru: 'сборщик пробки из монтаду', hi: 'मोंतादु में कॉर्क उतारने वाला', ind: 'pengupas gabus dari montado', ar: 'نازع الفلين في المونتادو' },
    cara: 'assets/personagens/vizinho_anselmo.jpg',
    caraPendente: false,
    bem: 'cortica_montado',
    falas: [
      {
        id: 'sr_anselmo_1',
        texto: {
          pt: 'A cortiça não se apanha, tira-se: com um machado, de nove em nove anos.',
          en: "Cork isn't picked, it's stripped: with an axe, every nine years.",
          es: 'El corcho no se coge, se saca: con un hacha, cada nueve años.', fr: 'Le liège ne se ramasse pas, il se lève : à la hache, tous les neuf ans.', de: 'Kork pflückt man nicht, man schält ihn: mit einer Axt, alle neun Jahre.', it: 'Il sughero non si raccoglie, si stacca: con un’ascia, ogni nove anni.', uk: 'Корок не збирають, його знімають: сокирою, раз на дев’ять років.', ru: 'Пробку не собирают, а снимают: топором, раз в девять лет.', hi: 'कॉर्क तोड़ा नहीं जाता, उतारा जाता है: कुल्हाड़ी से, हर नौ साल में।', ind: 'Gabus tidak dipetik, tapi dikupas: dengan kapak, setiap sembilan tahun sekali.', ar: 'الفلين لا يقطف بل ينزع: بالفأس، مرة كل تسع سنوات.'
        },
        fonte: ['dn_tirar_cortica', 'amorim_tiradia']
      },
      {
        id: 'sr_anselmo_2',
        texto: {
          pt: 'Quando acabamos, marcamos o tronco com o último algarismo do ano, para saber quando volta a vez.',
          en: "When we finish, we mark the trunk with the last digit of the year, so we know when it's time again.",
          es: 'Cuando terminamos, marcamos el tronco con la última cifra del año, para saber cuándo vuelve a tocar.', fr: 'Quand on a fini, on marque le tronc avec le dernier chiffre de l’année, pour savoir quand revient le tour.', de: 'Wenn wir fertig sind, markieren wir den Stamm mit der letzten Ziffer des Jahres, um zu wissen, wann er wieder dran ist.', it: 'Quando abbiamo finito, segniamo il tronco con l’ultima cifra dell’anno, per sapere quando tocca di nuovo.', uk: 'Коли закінчуємо, позначаємо стовбур останньою цифрою року, щоб знати, коли знову настане черга.', ru: 'Закончив, мы пишем на стволе последнюю цифру года, чтобы знать, когда снова придёт очередь.', hi: 'काम पूरा होने पर हम तने पर साल का आख़िरी अंक लिख देते हैं, ताकि पता रहे कि अगली बारी कब है।', ind: 'Setelah selesai, kami menandai batangnya dengan angka terakhir tahun itu, supaya tahu kapan gilirannya tiba lagi.', ar: 'حين ننتهي نعلم الجذع بآخر رقم من السنة، لنعرف متى يحين الدور من جديد.'
        },
        fonte: ['agroportal_sobreiro', 'dn_tirar_cortica']
      },
      {
        id: 'sr_anselmo_3',
        texto: {
          pt: 'Só a partir da terceira tirada é que a cortiça serve para rolhas.',
          en: 'Only from the third stripping on is the cork good enough for stoppers.',
          es: 'Solo a partir de la tercera saca sirve el corcho para tapones.', fr: 'Ce n’est qu’à partir de la troisième levée que le liège sert à faire des bouchons.', de: 'Erst ab der dritten Schälung taugt der Kork für Flaschenkorken.', it: 'Solo dalla terza decorticazione il sughero serve per i tappi.', uk: 'Лише з третього знімання корок годиться на корки для пляшок.', ru: 'Только начиная с третьего съёма пробка годится для винных пробок.', hi: 'तीसरी बार उतारने के बाद ही कॉर्क डाटों के काम आता है।', ind: 'Baru mulai kupasan ketiga gabusnya bisa dipakai untuk tutup botol.', ar: 'لا يصلح الفلين للسدادات إلا ابتداء من النزعة الثالثة.'
        },
        fonte: ['sapo24_cortica', 'amorim_manual_rolhas']
      }
    ],
    troca: {
      texto: {
        pt: 'Leva lá um bocado de cortiça, vizinho! Ainda cheira a mato.',
        en: 'Take a piece of cork, neighbour! It still smells of the woods.',
        es: '¡Llévate un trozo de corcho, vecino! Todavía huele a monte.', fr: 'Tiens, prends un morceau de liège ! Il sent encore la brousse.', de: 'Nimm ein Stück Kork mit, Nachbar! Er riecht noch nach Wald.', it: 'Portati via un pezzo di sughero! Sa ancora di bosco.', uk: 'Бери шматок корку! Він іще пахне хащами.', ru: 'Бери кусок пробки! Он ещё пахнет лесом.', hi: 'लीजिए कॉर्क का एक टुकड़ा, पड़ोसी जी! अभी भी झाड़ियों की गंध आती है।', ind: 'Bawalah sepotong gabus, tetangga! Masih harum semak belukar.', ar: 'هذه قطعة فلين لك، من جار إلى جار! ما زالت تفوح منها رائحة الأحراش.'
      },
      semFacto: true
    }
  },
  {
    id: 'dona_rosa',
    nivelMinimo: 11,
    nome: { pt: 'Dona Rosa', en: 'Dona Rosa', es: 'Dona Rosa', fr: 'Mme Rosa', de: 'Dona Rosa', it: 'Dona Rosa', uk: 'Пані Роза', ru: 'Сеньора Роза', hi: 'दोना रोज़ा', ind: 'Bu Rosa', ar: 'السيدة روزا' },
    papel: { pt: 'apanhadora de ervas da Arrábida', en: 'Arrábida herb gatherer', es: 'recolectora de hierbas de la Arrábida', fr: 'cueilleuse d’herbes de l’Arrábida', de: 'Kräutersammlerin aus der Arrábida', it: 'raccoglitrice di erbe dell’Arrábida', uk: 'збирачка трав з Arrábida', ru: 'собирательница трав из Аррабиды', hi: 'अराबिदा की जड़ी-बूटियाँ चुनने वाली', ind: 'pemetik tanaman herba dari Arrábida', ar: 'جامعة أعشاب من أرابيدا' },
    cara: 'assets/personagens/vizinha_rosa.jpg',
    caraPendente: false,
    bem: 'ervas_arrabida',
    falas: [
      {
        id: 'dona_rosa_1',
        texto: {
          pt: 'Na Arrábida crescem o alecrim, o tomilho e a lavanda, entre muitas outras plantas do Mediterrâneo.',
          en: 'In the Arrábida grow rosemary, thyme and lavender, among many other Mediterranean plants.',
          es: 'En la Arrábida crecen el romero, el tomillo y la lavanda, entre muchas otras plantas del Mediterráneo.', fr: 'Dans l’Arrábida poussent le romarin, le thym et la lavande, parmi bien d’autres plantes de la Méditerranée.', de: 'In der Arrábida wachsen Rosmarin, Thymian und Lavendel, neben vielen anderen Mittelmeerpflanzen.', it: 'Sull’Arrábida crescono il rosmarino, il timo e la lavanda, insieme a molte altre piante del Mediterraneo.', uk: 'В Arrábida ростуть розмарин, чебрець і лаванда, а також багато інших середземноморських рослин.', ru: 'В Аррабиде растут розмарин, тимьян и лаванда, а с ними много других средиземноморских растений.', hi: 'अराबिदा में रोज़मेरी, थाइम और लैवेंडर उगते हैं, भूमध्य सागर के कई और पौधों के साथ।', ind: 'Di Arrábida tumbuh rosemary, thyme, dan lavender, di antara banyak tanaman Mediterania lainnya.', ar: 'في أرابيدا ينمو إكليل الجبل والزعتر والخزامى، بين نباتات متوسطية كثيرة أخرى.'
        },
        fonte: ['lifecooler_arrabida', 'lonelyplanet_arrabida']
      },
      {
        id: 'dona_rosa_2',
        texto: {
          pt: 'O Parque Natural da Arrábida estende-se entre Setúbal e Sesimbra.',
          en: 'The Arrábida Natural Park stretches between Setúbal and Sesimbra.',
          es: 'El Parque Natural de la Arrábida se extiende entre Setúbal y Sesimbra.', fr: 'Le Parc Naturel de l’Arrábida s’étend entre Setúbal et Sesimbra.', de: 'Der Naturpark der Arrábida erstreckt sich zwischen Setúbal und Sesimbra.', it: 'Il Parco Naturale dell’Arrábida si estende tra Setúbal e Sesimbra.', uk: 'Природний парк Arrábida простягається між Setúbal і Sesimbra.', ru: 'Природный парк Аррабида тянется от Сетубала до Сезимбры.', hi: 'अराबिदा प्राकृतिक उद्यान सेतुबाल और सेज़िंब्रा के बीच फैला है।', ind: 'Taman Alam Arrábida membentang antara Setúbal dan Sesimbra.', ar: 'يمتد منتزه أرابيدا الطبيعي بين سيتوبال وسيزيمبرا.'
        },
        fonte: ['visitportugal_arrabida', 'lifecooler_arrabida']
      },
      {
        id: 'dona_rosa_3',
        texto: {
          pt: 'O Convento da Arrábida é do século XVI, e os frades franciscanos viveram lá até ao século XIX.',
          en: 'The Arrábida Convent dates from the 16th century, and Franciscan friars lived there until the 19th century.',
          es: 'El Convento de la Arrábida es del siglo XVI, y los frailes franciscanos vivieron allí hasta el siglo XIX.', fr: 'Le Couvent de l’Arrábida date du XVIe siècle, et les frères franciscains y ont vécu jusqu’au XIXe siècle.', de: 'Das Kloster der Arrábida stammt aus dem 16. Jahrhundert, und die Franziskanermönche lebten dort bis ins 19. Jahrhundert.', it: 'Il Convento dell’Arrábida è del Cinquecento, e i frati francescani vi vissero fino all’Ottocento.', uk: 'Монастир Arrábida походить із XVI століття, і ченці-францисканці жили там аж до XIX століття.', ru: 'Монастырь Аррабиды построен в XVI веке, и монахи-францисканцы жили там до XIX века.', hi: 'अराबिदा का मठ XVI सदी का है, और फ़्रांसिस्कन संन्यासी XIX सदी तक वहाँ रहे।', ind: 'Biara Arrábida berasal dari abad ke-16, dan para biarawan Fransiskan tinggal di sana sampai abad ke-19.', ar: 'دير أرابيدا من القرن XVI، وعاش فيه الرهبان الفرنسيسكان حتى القرن XIX.'
        },
        fonte: ['visitportugal_arrabida', 'lifecooler_arrabida']
      }
    ],
    troca: {
      texto: {
        pt: 'Leva lá um molhinho de ervas, vizinho! Ainda cheira à serra.',
        en: 'Take a little bunch of herbs, neighbour! It still smells of the hills.',
        es: '¡Llévate un manojito de hierbas, vecino! Todavía huele a sierra.', fr: 'Tiens, prends une petite botte d’herbes ! Elle sent encore la montagne.', de: 'Nimm ein Sträußchen Kräuter mit, Nachbar! Es riecht noch nach dem Gebirge.', it: 'Portati via un mazzetto di erbe! Sa ancora di montagna.', uk: 'Бери пучечок трав! Він іще пахне горами.', ru: 'Бери пучок трав! Он ещё пахнет горами.', hi: 'लीजिए जड़ी-बूटियों का एक छोटा गुच्छा, पड़ोसी जी! अभी भी पहाड़ की ख़ुशबू है।', ind: 'Bawalah seikat kecil herba, tetangga! Masih harum pegunungan.', ar: 'هذه حزمة أعشاب صغيرة لك، من جار إلى جار! ما زالت تفوح منها رائحة الجبل.'
      },
      semFacto: true
    }
  },
  {
    id: 'sr_alvaro',
    nivelMinimo: 12,
    nome: { pt: 'Sr. Álvaro', en: 'Mr. Álvaro', es: 'Sr. Álvaro', fr: 'M. Álvaro', de: 'Herr Álvaro', it: 'Signor Álvaro', uk: 'Пан Алвару', ru: 'Сеньор Алвару', hi: 'सेन्योर आलवारु', ind: 'Pak Álvaro', ar: 'السيد ألفارو' },
    papel: { pt: 'criador de ostras do Sado', en: 'Sado oyster farmer', es: 'criador de ostras del Sado', fr: 'ostréiculteur du Sado', de: 'Austernzüchter vom Sado', it: 'allevatore di ostriche del Sado', uk: 'устричник із Sado', ru: 'устричник с Саду', hi: 'सादु में सीपें पालने वाला', ind: 'peternak tiram dari Sado', ar: 'مربي محار في سادو' },
    cara: 'assets/personagens/vizinho_alvaro.jpg',
    caraPendente: false,
    bem: 'ostras_sado',
    falas: [
      {
        id: 'sr_alvaro_1',
        texto: {
          pt: 'A ostra portuguesa cria-se nas águas calmas do estuário do Sado.',
          en: 'The Portuguese oyster is raised in the calm waters of the Sado estuary.',
          es: 'La ostra portuguesa se cría en las aguas tranquilas del estuario del Sado.', fr: 'L’huître portugaise s’élève dans les eaux calmes de l’estuaire du Sado.', de: 'Die Portugiesische Auster wächst im ruhigen Wasser der Sado-Mündung.', it: 'L’ostrica portoghese si alleva nelle acque calme dell’estuario del Sado.', uk: 'Португальську устрицю вирощують у спокійних водах естуарію Sado.', ru: 'Португальскую устрицу выращивают в спокойных водах эстуария Саду.', hi: 'पुर्तगाली सीप सादु के मुहाने के शांत पानी में पलती है।', ind: 'Tiram Portugis dibesarkan di perairan tenang muara Sado.', ar: 'المحار البرتغالي يربى في المياه الهادئة لمصب نهر سادو.'
        },
        fonte: ['postal_ostras', 'idealista_ostras']
      },
      {
        id: 'sr_alvaro_2',
        texto: {
          pt: 'No século XX, o Sado e o Tejo foram referências na produção de ostras em Portugal.',
          en: 'In the 20th century, the Sado and the Tagus were leading oyster producers in Portugal.',
          es: 'En el siglo XX, el Sado y el Tajo fueron referencias en la producción de ostras en Portugal.', fr: 'Au XXe siècle, le Sado et le Tage ont été des références dans la production d’huîtres au Portugal.', de: 'Im 20. Jahrhundert waren der Sado und der Tejo in Portugal Vorbilder in der Austernzucht.', it: 'Nel Novecento, il Sado e il Tago sono stati un riferimento nella produzione di ostriche in Portogallo.', uk: 'У XX столітті Sado і Tejo були взірцями вирощування устриць у Португалії.', ru: 'В XX веке Саду и Тежу были образцом устричного хозяйства в Португалии.', hi: 'XX सदी में सादु और तेज़ु पुर्तगाल में सीप उत्पादन के जाने-माने नाम थे।', ind: 'Pada abad ke-20, Sado dan Tejo menjadi acuan dalam produksi tiram di Portugal.', ar: 'في القرن XX كان سادو وتيجو مرجعين في إنتاج المحار في البرتغال.'
        },
        fonte: ['postal_ostras', 'uc_ostras_setubal']
      },
      {
        id: 'sr_alvaro_3',
        texto: {
          pt: 'As ostras são uma das iguarias de Setúbal e comem-se sobretudo ao natural, com um toque de limão.',
          en: "Oysters are one of Setúbal's delicacies and are mostly eaten raw, with a squeeze of lemon.",
          es: 'Las ostras son una de las delicias de Setúbal y se comen sobre todo al natural, con un toque de limón.', fr: 'Les huîtres sont l’un des mets fins de Setúbal et se mangent surtout nature, avec un filet de citron.', de: 'Austern gehören zu den Köstlichkeiten von Setúbal und werden vor allem pur gegessen, mit einem Spritzer Zitrone.', it: 'Le ostriche sono una delle prelibatezze di Setúbal e si mangiano soprattutto al naturale, con una spruzzata di limone.', uk: 'Устриці — один із делікатесів Setúbal, і їх їдять переважно сирими, з краплею лимона.', ru: 'Устрицы входят в число лакомств Сетубала, и едят их чаще всего свежими, с капелькой лимона.', hi: 'सीपें सेतुबाल के ख़ास पकवानों में से हैं और ज़्यादातर कच्ची खाई जाती हैं, नींबू की हल्की-सी छुअन के साथ।', ind: 'Tiram adalah salah satu hidangan istimewa Setúbal dan biasanya dimakan mentah, dengan sedikit perasan lemon.', ar: 'المحار من أطايب سيتوبال، ويؤكل غالبا نيئا مع قليل من الليمون.'
        },
        fonte: ['idealista_ostras', 'dn_setubal']
      }
    ],
    troca: {
      texto: {
        pt: 'Leva lá umas ostras, vizinho! Fresquinhas do Sado.',
        en: 'Take some oysters, neighbour! Fresh from the Sado.',
        es: '¡Llévate unas ostras, vecino! Frescas del Sado.', fr: 'Tiens, prends des huîtres ! Toutes fraîches du Sado.', de: 'Nimm ein paar Austern mit, Nachbar! Ganz frisch vom Sado.', it: 'Portati via delle ostriche! Freschissime del Sado.', uk: 'Бери устриці! Свіженькі, із Sado.', ru: 'Бери устрицы! Свеженькие, с Саду.', hi: 'लीजिए कुछ सीपें, पड़ोसी जी! सादु से ताज़ा।', ind: 'Bawalah beberapa tiram, tetangga! Segar dari Sado.', ar: 'هذا محار لك، من جار إلى جار! طازج من سادو.'
      },
      semFacto: true
    }
  },
  {
    id: 'dona_lurdes',
    nivelMinimo: 13,
    nome: { pt: 'Dona Lurdes', en: 'Dona Lurdes', es: 'Dona Lurdes', fr: 'Mme Lurdes', de: 'Dona Lurdes', it: 'Dona Lurdes', uk: 'Пані Лурдеш', ru: 'Сеньора Лурдеш', hi: 'दोना लूर्दिश', ind: 'Bu Lurdes', ar: 'السيدة لورديش' },
    papel: { pt: 'vindimadora de Palmela', en: 'Palmela grape picker', es: 'vendimiadora de Palmela', fr: 'vendangeuse de Palmela', de: 'Weinleserin aus Palmela', it: 'vendemmiatrice di Palmela', uk: 'збирачка винограду з Palmela', ru: 'сборщица винограда из Палмелы', hi: 'पालमेला की अंगूर तोड़ने वाली', ind: 'pemetik anggur dari Palmela', ar: 'قاطفة عنب من بالميلا' },
    cara: 'assets/personagens/vizinha_lurdes.jpg',
    caraPendente: false,
    bem: 'castelao_palmela',
    falas: [
      {
        id: 'dona_lurdes_1',
        texto: {
          pt: 'A casta tinta tradicional de Palmela é o Castelão.',
          en: 'The traditional red grape of Palmela is Castelão.',
          es: 'La casta tinta tradicional de Palmela es el Castelão.', fr: 'Le cépage rouge traditionnel de Palmela est le Castelão.', de: 'Die traditionelle rote Rebsorte von Palmela ist die Castelão.', it: 'Il vitigno rosso tradizionale di Palmela è il Castelão.', uk: 'Традиційний червоний сорт винограду в Palmela — Castelão.', ru: 'Традиционный красный сорт винограда Палмелы называется Каштелан.', hi: 'पालमेला की पारंपरिक लाल अंगूर की क़िस्म काश्तेलाउँ है।', ind: 'Varietas anggur merah tradisional Palmela adalah Castelão.', ar: 'الصنف الأحمر التقليدي في بالميلا هو كاستيلاو.'
        },
        fonte: ['turismolisboa_palmela', 'diario_republica_palmela']
      },
      {
        id: 'dona_lurdes_2',
        texto: {
          pt: 'Para um tinto ser de Palmela, o Castelão tem de ser pelo menos dois terços do mosto (o sumo das uvas, antes de virar vinho).',
          en: 'For a red wine to be from Palmela, Castelão must be at least two thirds of the must (the grape juice, before it becomes wine).',
          es: 'Para que un tinto sea de Palmela, el Castelão tiene que ser al menos dos tercios del mosto (el zumo de las uvas, antes de ser vino).', fr: 'Pour qu’un rouge soit de Palmela, le Castelão doit représenter au moins deux tiers du moût (le jus des raisins, avant qu’il devienne du vin).', de: 'Damit ein Rotwein aus Palmela kommt, muss die Castelão mindestens zwei Drittel des Mosts ausmachen (des Traubensafts, bevor er zu Wein wird).', it: 'Perché un rosso sia di Palmela, il Castelão deve essere almeno due terzi del mosto (il succo dell’uva, prima che diventi vino).', uk: 'Щоб червоне вино вважалося вином із Palmela, Castelão має становити щонайменше дві третини сусла (виноградного соку, ще до того, як він стане вином).', ru: 'Чтобы красное вино считалось вином Палмелы, Каштелан должен составлять не меньше двух третей сусла (виноградного сока, пока он ещё не стал вином).', hi: 'किसी लाल वाइन को पालमेला की कहलाने के लिए, अंगूर-रस (वाइन बनने से पहले अंगूरों का रस) में कम से कम दो-तिहाई काश्तेलाउँ होना चाहिए।', ind: 'Supaya sebuah anggur merah bisa disebut dari Palmela, Castelão harus paling sedikit dua pertiga dari sari anggurnya (perasan buah anggur, sebelum menjadi anggur).', ar: 'لكي يكون النبيذ الأحمر من بالميلا، يجب أن يكون كاستيلاو ثلثي العصير على الأقل (عصير العنب قبل أن يصير نبيذا).'
        },
        fonte: ['diario_republica_palmela', 'wipo_palmela']
      },
      {
        id: 'dona_lurdes_3',
        texto: {
          pt: 'Um copo de Castelão ao fim de um dia de vindima sabe sempre bem.',
          en: 'A glass of Castelão at the end of a harvest day always tastes good.',
          es: 'Una copa de Castelão al final de un día de vendimia siempre sabe bien.', fr: 'Un verre de Castelão à la fin d’une journée de vendanges fait toujours du bien.', de: 'Ein Glas Castelão am Ende eines Weinlesetages schmeckt immer gut.', it: 'Un bicchiere di Castelão alla fine di una giornata di vendemmia fa sempre bene.', uk: 'Склянка Castelão наприкінці дня збору винограду завжди до смаку.', ru: 'Бокал Каштелана в конце дня сбора винограда всегда кстати.', hi: 'अंगूर-तुड़ाई के दिन के बाद काश्तेलाउँ का एक गिलास हमेशा अच्छा लगता है।', ind: 'Segelas Castelão setelah seharian panen anggur selalu nikmat.', ar: 'كأس من كاستيلاو في آخر يوم من القطاف طيبة دائما.'
        },
        semFacto: true
      }
    ],
    troca: {
      texto: {
        pt: 'Leva lá uma garrafa, vizinho! É da nossa adega.',
        en: 'Take a bottle, neighbour! It is from our winery.',
        es: '¡Llévate una botella, vecino! Es de nuestra bodega.', fr: 'Tiens, prends une bouteille ! Elle vient de notre chai.', de: 'Nimm eine Flasche mit, Nachbar! Sie ist aus unserem Keller.', it: 'Portati via una bottiglia! Viene dalla nostra cantina.', uk: 'Бери пляшку! Вона з нашої винарні.', ru: 'Бери бутылку! Она из нашей винодельни.', hi: 'लीजिए एक बोतल, पड़ोसी जी! हमारी अपनी वाइनरी की है।', ind: 'Bawalah sebotol, tetangga! Dari kilang anggur kami.', ar: 'هذه زجاجة لك، من جار إلى جار! من دار نبيذنا.'
      },
      semFacto: true
    }
  },
  {
    id: 'sr_zeferino',
    nivelMinimo: 15,
    nome: { pt: 'Sr. Zeferino', en: 'Mr. Zeferino', es: 'Sr. Zeferino', fr: 'M. Zeferino', de: 'Herr Zeferino', it: 'Signor Zeferino', uk: 'Пан Зеферіну', ru: 'Сеньор Зеферину', hi: 'सेन्योर ज़ेफ़रीनु', ind: 'Pak Zeferino', ar: 'السيد زيفيرينو' },
    papel: { pt: 'pescador de Sesimbra', en: 'Sesimbra fisherman', es: 'pescador de Sesimbra', fr: 'pêcheur de Sesimbra', de: 'Fischer aus Sesimbra', it: 'pescatore di Sesimbra', uk: 'рибалка з Sesimbra', ru: 'рыбак из Сезимбры', hi: 'सेज़िंब्रा का मछुआरा', ind: 'nelayan dari Sesimbra', ar: 'صياد من سيزيمبرا' },
    cara: 'assets/personagens/vizinho_zeferino.jpg',
    caraPendente: false,
    bem: 'peixe_espada_sesimbra',
    falas: [
      {
        id: 'sr_zeferino_1',
        texto: {
          pt: 'A história de Sesimbra está ligada à pesca, e hoje continua a ser um dos portos de pesca mais importantes do país.',
          en: 'The history of Sesimbra is tied to fishing, and today it is still one of the most important fishing ports in the country.',
          es: 'La historia de Sesimbra está ligada a la pesca, y hoy sigue siendo uno de los puertos pesqueros más importantes del país.', fr: 'L’histoire de Sesimbra est liée à la pêche, et aujourd’hui encore c’est l’un des ports de pêche les plus importants du pays.', de: 'Die Geschichte von Sesimbra ist mit dem Fischfang verbunden, und heute ist es noch immer einer der wichtigsten Fischereihäfen des Landes.', it: 'La storia di Sesimbra è legata alla pesca, e ancora oggi è uno dei porti di pesca più importanti del paese.', uk: 'Історія Sesimbra пов’язана з рибальством, і сьогодні це досі один із найважливіших рибальських портів країни.', ru: 'История Сезимбры связана с рыбной ловлей, и сегодня это по-прежнему один из главных рыболовных портов страны.', hi: 'सेज़िंब्रा का इतिहास मछली पकड़ने से जुड़ा है, और आज भी यह देश के सबसे अहम मछली बंदरगाहों में से एक है।', ind: 'Sejarah Sesimbra terikat dengan penangkapan ikan, dan sampai sekarang masih menjadi salah satu pelabuhan ikan terpenting di negeri ini.', ar: 'تاريخ سيزيمبرا مرتبط بالصيد، وما زالت اليوم من أهم موانئ الصيد في البلاد.'
        },
        fonte: ['sesimbra_artes_pesca', 'sesimbra_vidas_de_mar']
      },
      {
        id: 'sr_zeferino_2',
        texto: {
          pt: 'O peixe-espada preto pesca-se ao anzol, em águas muito fundas.',
          en: 'Black scabbardfish is caught on a hook, in very deep waters.',
          es: 'El pez sable negro se pesca con anzuelo, en aguas muy profundas.', fr: 'Le sabre noir se pêche à l’hameçon, dans des eaux très profondes.', de: 'Der Schwarze Degenfisch wird mit der Angel gefangen, in sehr tiefem Wasser.', it: 'Il pesce sciabola nero si pesca all’amo, in acque molto profonde.', uk: 'Чорну рибу-шаблю ловлять на гачок, у дуже глибоких водах.', ru: 'Чёрную рыбу-саблю ловят на крючок, на очень большой глубине.', hi: 'काली तलवार-मछली बहुत गहरे पानी में काँटे से पकड़ी जाती है।', ind: 'Ikan layur hitam ditangkap dengan kail, di perairan yang dalam sekali.', ar: 'سمك السيف الأسود يصطاد بالصنارة، في مياه عميقة جدا.'
        },
        fonte: ['sesimbra_artes_pesca', 'ipma_artes_pesca']
      },
      {
        id: 'sr_zeferino_3',
        texto: {
          pt: 'Em Sesimbra pescam-se o carapau, a cavala, o polvo e o peixe-espada.',
          en: 'In Sesimbra they catch horse mackerel, mackerel, octopus and scabbardfish.',
          es: 'En Sesimbra se pescan el jurel, la caballa, el pulpo y el pez sable.', fr: 'À Sesimbra, on pêche le chinchard, le maquereau, le poulpe et le sabre.', de: 'In Sesimbra fängt man Holzmakrele, Makrele, Oktopus und Degenfisch.', it: 'A Sesimbra si pescano il sugarello, lo sgombro, il polpo e il pesce sciabola.', uk: 'У Sesimbra ловлять ставриду, скумбрію, восьминога й рибу-шаблю.', ru: 'В Сезимбре ловят ставриду, скумбрию, осьминога и рыбу-саблю.', hi: 'सेज़िंब्रा में हॉर्स मैकेरल, बांगड़ा, ऑक्टोपस और तलवार-मछली पकड़ी जाती हैं।', ind: 'Di Sesimbra orang menangkap ikan selar, makerel, gurita, dan ikan layur.', ar: 'في سيزيمبرا يصطاد الإسقمري والماكريل والأخطبوط وسمك السيف.'
        },
        fonte: ['etnografica_sesimbra', 'rr_sesimbra']
      }
    ],
    troca: {
      texto: {
        pt: 'Leva lá um peixe-espada, vizinho! Saiu esta manhã.',
        en: 'Take a scabbardfish, neighbour! It came out this morning.',
        es: '¡Llévate un pez sable, vecino! Salió esta mañana.', fr: 'Tiens, prends un sabre ! Il est sorti ce matin.', de: 'Nimm einen Degenfisch mit, Nachbar! Er kam heute Morgen herein.', it: 'Portati via un pesce sciabola! È uscito stamattina.', uk: 'Бери рибу-шаблю! Спіймана сьогодні вранці.', ru: 'Бери рыбу-саблю! Поймана сегодня утром.', hi: 'लीजिए एक तलवार-मछली, पड़ोसी जी! आज सुबह ही पकड़ी गई।', ind: 'Bawalah seekor ikan layur, tetangga! Baru ditangkap tadi pagi.', ar: 'هذه سمكة سيف لك، من جار إلى جار! خرجت هذا الصباح.'
      },
      semFacto: true
    }
  },
  {
    id: 'dona_maria',
    nivelMinimo: 16,
    nome: { pt: 'Dona Maria', en: 'Dona Maria', es: 'Dona Maria', fr: 'Mme Maria', de: 'Dona Maria', it: 'Dona Maria', uk: 'Пані Марія', ru: 'Сеньора Мария', hi: 'दोना मरीया', ind: 'Bu Maria', ar: 'السيدة ماريا' },
    papel: { pt: 'peixeira do Mercado do Livramento', en: 'fishmonger at the Livramento Market', es: 'pescadera del Mercado do Livramento', fr: 'poissonnière du Marché du Livramento', de: 'Fischhändlerin vom Mercado do Livramento', it: 'pescivendola del Mercado do Livramento', uk: 'торговка рибою з ринку Livramento', ru: 'торговка рыбой на рынке Ливраменту', hi: 'लिव्रामेंतु बाज़ार की मछली बेचने वाली', ind: 'penjual ikan di Mercado do Livramento', ar: 'بائعة سمك في سوق ليفرامينتو' },
    cara: 'assets/personagens/vizinha_maria.jpg',
    caraPendente: false,
    bem: 'peixe_livramento',
    falas: [
      {
        id: 'dona_maria_1',
        texto: {
          pt: 'O Mercado do Livramento nasceu em 1876, e o edifício de hoje é de 1930.',
          en: "The Livramento Market was born in 1876, and today's building dates from 1930.",
          es: 'El Mercado do Livramento nació en 1876, y el edificio de hoy es de 1930.', fr: 'Le Marché du Livramento est né en 1876, et l’édifice actuel date de 1930.', de: 'Der Mercado do Livramento entstand 1876, und das heutige Gebäude stammt von 1930.', it: 'Il Mercado do Livramento è nato nel 1876, e l’edificio di oggi è del 1930.', uk: 'Ринок Livramento з’явився 1876 року, а нинішня будівля — 1930 року.', ru: 'Рынок Ливраменту появился в 1876, а нынешнее здание построено в 1930.', hi: 'लिव्रामेंतु बाज़ार 1876 में शुरू हुआ, और आज की इमारत 1930 की है।', ind: 'Mercado do Livramento lahir pada 1876, dan gedungnya yang sekarang dari tahun 1930.', ar: 'ولد سوق ليفرامينتو سنة 1876، والمبنى الحالي من سنة 1930.'
        },
        fonte: ['cp_setubal', 'livramento_comum']
      },
      {
        id: 'dona_maria_2',
        texto: {
          pt: 'As paredes do mercado estão cobertas de azulejos com cenas de pesca e da vida do Sado.',
          en: 'The walls of the market are covered in tiles with scenes of fishing and life on the Sado.',
          es: 'Las paredes del mercado están cubiertas de azulejos con escenas de pesca y de la vida del Sado.', fr: 'Les murs du marché sont couverts d’azulejos avec des scènes de pêche et de la vie du Sado.', de: 'Die Wände des Marktes sind mit Azulejos bedeckt, die Szenen vom Fischfang und aus dem Leben am Sado zeigen.', it: 'Le pareti del mercato sono coperte di azulejos con scene di pesca e della vita sul Sado.', uk: 'Стіни ринку вкриті азулежу зі сценами рибальства й життя на Sado.', ru: 'Стены рынка покрыты изразцами азулежу со сценами рыбной ловли и жизни на Саду.', hi: 'बाज़ार की दीवारें अज़ुलेज़ुश से ढकी हैं, यानी रंगीन टाइलें, जिन पर मछली पकड़ने और सादु के जीवन के दृश्य हैं।', ind: 'Dinding pasar ini dilapisi azulejo bergambar adegan penangkapan ikan dan kehidupan di Sado.', ar: 'جدران السوق مغطاة ببلاط مزخرف فيه مشاهد من الصيد ومن الحياة على نهر سادو.'
        },
        fonte: ['cp_setubal', 'dicadeportugal_setubal']
      },
      {
        id: 'dona_maria_3',
        texto: {
          pt: 'O peixe fresco do Sado é a grande estrela do mercado.',
          en: 'The fresh fish from the Sado is the star of the market.',
          es: 'El pescado fresco del Sado es la gran estrella del mercado.', fr: 'Le poisson frais du Sado est la grande vedette du marché.', de: 'Der frische Fisch vom Sado ist der große Star des Marktes.', it: 'Il pesce fresco del Sado è la grande stella del mercato.', uk: 'Свіжа риба з Sado — головна зірка ринку.', ru: 'Главная звезда рынка: свежая рыба с Саду.', hi: 'सादु की ताज़ा मछली ही बाज़ार का सबसे बड़ा सितारा है।', ind: 'Ikan segar dari Sado adalah bintang utama pasar ini.', ar: 'سمك سادو الطازج هو النجم الكبير في السوق.'
        },
        fonte: ['cp_setubal', 'dicadeportugal_setubal']
      }
    ],
    troca: {
      texto: {
        pt: 'Leva lá um peixe fresco, vizinho! Saiu hoje do Sado.',
        en: 'Take a fresh fish, neighbour! It came out of the Sado today.',
        es: '¡Llévate un pescado fresco, vecino! Salió hoy del Sado.', fr: 'Tiens, prends du poisson frais ! Il est sorti du Sado aujourd’hui.', de: 'Nimm einen frischen Fisch mit, Nachbar! Er kam heute aus dem Sado.', it: 'Portati via del pesce fresco! È uscito oggi dal Sado.', uk: 'Бери свіжу рибу! Сьогодні з Sado.', ru: 'Бери свежую рыбу! Сегодня с Саду.', hi: 'लीजिए एक ताज़ा मछली, पड़ोसी जी! आज ही सादु से आई है।', ind: 'Bawalah seekor ikan segar, tetangga! Baru keluar dari Sado hari ini.', ar: 'هذه سمكة طازجة لك، من جار إلى جار! خرجت اليوم من سادو.'
      },
      semFacto: true
    }
  }
];

const ESTRADA_BENS = [
  {
    id: 'queijo_azeitao',
    nome: { pt: 'Queijo de Azeitão', en: 'Azeitão cheese', es: 'Queso de Azeitão', fr: 'Fromage d’Azeitão', de: 'Käse aus Azeitão', it: 'Formaggio di Azeitão', uk: 'Сир з Azeitão', ru: 'Сыр из Азейтана', hi: 'अज़ेइताउँ का पनीर', ind: 'Keju Azeitão', ar: 'جبن أزيتاو' },
    descricao: {
      pt: 'Queijo de ovelha de pasta amanteigada, feito com flor de cardo na região de Palmela, Sesimbra e Setúbal.',
      en: 'A sheep\'s milk cheese with a buttery paste, made with thistle flower in the Palmela, Sesimbra and Setúbal area.',
      es: 'Queso de oveja de pasta mantecosa, hecho con flor de cardo en la zona de Palmela, Sesimbra y Setúbal.', fr: 'Fromage de brebis à pâte beurrée, fait avec de la fleur de chardon dans la région de Palmela, Sesimbra et Setúbal.', de: 'Schafskäse mit butterweicher Paste, mit Distelblüte in der Gegend von Palmela, Sesimbra und Setúbal hergestellt.', it: 'Formaggio di pecora a pasta burrosa, fatto con fiore di cardo nella regione di Palmela, Sesimbra e Setúbal.', uk: 'Овечий сир із маслянистою текстурою, який роблять із квіткою будяка в краї Palmela, Sesimbra і Setúbal.', ru: 'Овечий сыр, мягкий, как масло, который делают с цветком чертополоха в районе Палмелы, Сезимбры и Сетубала.', hi: 'मक्खन जैसा मुलायम भेड़ के दूध का पनीर, जो पालमेला, सेज़िंब्रा और सेतुबाल के इलाक़े में ऊँटकटारे के फूल से बनता है।', ind: 'Keju susu domba bertekstur lembut seperti mentega, dibuat dengan bunga thistle di daerah Palmela, Sesimbra, dan Setúbal.', ar: 'جبن نعاج بعجينة طرية كالزبدة، يصنع بزهرة الشوك في منطقة بالميلا وسيزيمبرا وسيتوبال.'
    },
    fonte: ['agroportal_dop', 'agroportal_988711', 'kiwa_queijos_dop']
  },
  {
    id: 'sal_sado',
    nome: { pt: 'Sal do Sado', en: 'Sado salt', es: 'Sal del Sado', fr: 'Sel du Sado', de: 'Salz vom Sado', it: 'Sale del Sado', uk: 'Сіль із Sado', ru: 'Соль с Саду', hi: 'सादु का नमक', ind: 'Garam Sado', ar: 'ملح سادو' },
    descricao: {
      pt: 'Sal das salinas do estuário do Sado, entre a Mitrena e o Pontal.',
      en: 'Salt from the salt pans of the Sado estuary, between Mitrena and Pontal.',
      es: 'Sal de las salinas del estuario del Sado, entre Mitrena y Pontal.', fr: 'Sel des salines de l’estuaire du Sado, entre la Mitrena et le Pontal.', de: 'Salz aus den Salinen der Sado-Mündung, zwischen Mitrena und Pontal.', it: 'Sale delle saline dell’estuario del Sado, tra Mitrena e Pontal.', uk: 'Сіль із солеварень естуарію Sado, між Mitrena і Pontal.', ru: 'Соль из солеварен эстуария Саду, между Митреной и Понталом.', hi: 'सादु के मुहाने की नमक की क्यारियों का नमक, मित्रेना और पोंताल के बीच।', ind: 'Garam dari tambak di muara Sado, antara Mitrena dan Pontal.', ar: 'ملح من ملاحات مصب نهر سادو، بين ميترينا وبونتال.'
    },
    fonte: ['infopedia_estuario_sado']
  },
  {
    id: 'mel_sesimbra',
    nome: { pt: 'Mel de Sesimbra', en: 'Sesimbra honey', es: 'Miel de Sesimbra', fr: 'Miel de Sesimbra', de: 'Honig aus Sesimbra', it: 'Miele di Sesimbra', uk: 'Мед із Sesimbra', ru: 'Мёд из Сезимбры', hi: 'सेज़िंब्रा का शहद', ind: 'Madu Sesimbra', ar: 'عسل سيزيمبرا' },
    descricao: {
      pt: 'Mel da Península de Setúbal, que tem feira própria em Sesimbra, a Zimbramel.',
      en: 'Honey from the Setúbal Peninsula, which has its own fair in Sesimbra, the Zimbramel.',
      es: 'Miel de la Península de Setúbal, que tiene feria propia en Sesimbra, la Zimbramel.', fr: 'Miel de la Péninsule de Setúbal, qui a sa propre foire à Sesimbra, la Zimbramel.', de: 'Honig von der Halbinsel Setúbal, die in Sesimbra eine eigene Messe hat, die Zimbramel.', it: 'Miele della Penisola di Setúbal, che ha una fiera tutta sua a Sesimbra, la Zimbramel.', uk: 'Мед із півострова Setúbal, що має власний ярмарок у Sesimbra, Zimbramel.', ru: 'Мёд с полуострова Сетубал, у которого есть своя ярмарка в Сезимбре, Зимбрамел.', hi: 'सेतुबाल प्रायद्वीप का शहद, जिसका सेज़िंब्रा में अपना मेला लगता है, ज़िंब्रामेल।', ind: 'Madu dari Semenanjung Setúbal, yang punya pasar madunya sendiri di Sesimbra, Zimbramel.', ar: 'عسل من شبه جزيرة سيتوبال، وله سوق خاص في سيزيمبرا اسمه زيمبراميل.'
    },
    fonte: ['zimbramel']
  },
  {
    id: 'choco_sado',
    nome: { pt: 'Choco do Sado', en: 'Sado cuttlefish', es: 'Choco del Sado', fr: 'Seiche du Sado', de: 'Tintenfisch vom Sado', it: 'Seppia del Sado', uk: 'Каракатиця з Sado', ru: 'Каракатица с Саду', hi: 'सादु की कटलफ़िश', ind: 'Sotong Sado', ar: 'حبار سادو' },
    descricao: {
      pt: 'Choco pescado no estuário do Sado, ligado ao prato mais famoso de Setúbal: o choco frito.',
      en: 'Cuttlefish fished in the Sado estuary, tied to Setúbal\'s most famous dish: choco frito.',
      es: 'Choco pescado en el estuario del Sado, ligado al plato más famoso de Setúbal: el choco frito.', fr: 'Seiche pêchée dans l’estuaire du Sado, liée au plat le plus célèbre de Setúbal : la seiche frite.', de: 'In der Sado-Mündung gefangener Tintenfisch, verbunden mit dem berühmtesten Gericht von Setúbal: dem gebratenen Tintenfisch.', it: 'Seppia pescata nell’estuario del Sado, legata al piatto più famoso di Setúbal: la seppia fritta.', uk: 'Каракатиця, виловлена в естуарії Sado, головна героїня найвідомішої страви Setúbal: смаженої каракатиці.', ru: 'Каракатица, пойманная в эстуарии Саду, из которой готовят самое знаменитое блюдо Сетубала: жареную каракатицу.', hi: 'सादु के मुहाने में पकड़ी गई कटलफ़िश, जो सेतुबाल के सबसे मशहूर पकवान से जुड़ी है: तली हुई कटलफ़िश।', ind: 'Sotong yang ditangkap di muara Sado, terkait dengan hidangan paling terkenal dari Setúbal: sotong goreng.', ar: 'حبار يصطاد في مصب نهر سادو، ومرتبط بأشهر طبق في سيتوبال: الحبار المقلي.'
    },
    fonte: ['turismo_lisboa_choco']
  },
  {
    id: 'torta_azeitao',
    nome: { pt: 'Torta de Azeitão', en: 'Azeitão roll cake', es: 'Torta de Azeitão', fr: 'Torta d’Azeitão', de: 'Torta de Azeitão', it: 'Torta di Azeitão', uk: 'Торт з Azeitão', ru: 'Торт из Азейтана', hi: 'अज़ेइताउँ का रोल केक', ind: 'Torta Azeitão', ar: 'فطيرة أزيتاو' },
    descricao: {
      pt: 'Bolo fino enrolado, com doce de ovos e canela.',
      en: 'A thin sponge roll with egg custard and cinnamon.',
      es: 'Bizcocho fino enrollado con dulce de huevo y canela.', fr: 'Gâteau fin roulé, avec de la confiture d’œufs et de la cannelle.', de: 'Dünner aufgerollter Kuchen mit Eiercreme und Zimt.', it: 'Dolce sottile arrotolato, con crema d’uovo e cannella.', uk: 'Тонкий бісквітний рулет із яєчним кремом і корицею.', ru: 'Тонкий бисквитный рулет с яичным кремом и корицей.', hi: 'अंडे की मिठाई और दालचीनी वाला पतला लिपटा केक।', ind: 'Bolu tipis yang digulung, dengan selai telur dan kayu manis.', ar: 'كعكة رقيقة ملفوفة، بكريمة البيض والقرفة.'
    },
    fonte: ['e_konomista_torta', 'fodors_azeitao']
  },
  {
    id: 'pinhao_alcacer',
    nome: { pt: 'Pinhão de Alcácer', en: 'Alcácer pine nuts', es: 'Piñones de Alcácer', fr: 'Pignons d’Alcácer', de: 'Pinienkerne aus Alcácer', it: 'Pinoli di Alcácer', uk: 'Кедрові горішки з Alcácer', ru: 'Орешки пинии из Алкасера', hi: 'आलकासेर के चिलगोज़े', ind: 'Kacang Pinus Alcácer', ar: 'حب صنوبر ألكاسر' },
    descricao: {
      pt: 'A semente do pinheiro-manso, tirada da pinha.',
      en: 'The seed of the stone pine, taken from the cone.',
      es: 'La semilla del pino piñonero, sacada de la piña.', fr: 'La graine du pin pignon, extraite de la pomme de pin.', de: 'Der Samen der Schirmpinie, aus dem Zapfen gelöst.', it: 'Il seme del pino domestico, estratto dalla pigna.', uk: 'Насіння пінії, видобуте із шишки.', ru: 'Семена итальянской сосны, вынутые из шишки.', hi: 'छतरीदार चीड़ का बीज, शंकु से निकाला हुआ।', ind: 'Biji pohon pinus payung, diambil dari buah pinusnya.', ar: 'بذرة الصنوبر الثمري، تستخرج من الكوز.'
    },
    fonte: ['agroportal_pinhao', 'ipb_pinhao']
  },
  {
    id: 'arroz_sado',
    nome: { pt: 'Arroz Carolino do Sado', en: 'Sado carolino rice', es: 'Arroz carolino del Sado', fr: 'Riz Carolino du Sado', de: 'Carolino-Reis vom Sado', it: 'Riso Carolino del Sado', uk: 'Рис carolino з Sado', ru: 'Рис каролину с Саду', hi: 'सादु का कारोलिनु चावल', ind: 'Beras Carolino Sado', ar: 'أرز كارولينو من سادو' },
    descricao: {
      pt: 'Arroz carolino, cultivado em arrozais alagados junto ao estuário do Sado.',
      en: 'Carolino rice, grown in flooded paddies beside the Sado estuary.',
      es: 'Arroz carolino, cultivado en arrozales inundados junto al estuario del Sado.', fr: 'Riz carolino, cultivé dans des rizières inondées près de l’estuaire du Sado.', de: 'Carolino-Reis, angebaut in überfluteten Reisfeldern an der Sado-Mündung.', it: 'Riso carolino, coltivato in risaie allagate vicino all’estuario del Sado.', uk: 'Рис carolino, вирощений на затоплених рисових полях біля естуарію Sado.', ru: 'Рис каролину, выращенный на затопленных полях у эстуария Саду.', hi: 'कारोलिनु चावल, सादु के मुहाने के पास पानी भरे धान के खेतों में उगाया गया।', ind: 'Beras carolino, ditanam di sawah tergenang di dekat muara Sado.', ar: 'أرز كارولينو، يزرع في حقول أرز مغمورة قرب مصب نهر سادو.'
    },
    fonte: ['uevora_arroz', 'agroportal_arroz_alcacer']
  },
  {
    id: 'cortica_montado',
    nome: { pt: 'Cortiça do Montado', en: 'Montado cork', es: 'Corcho del Montado', fr: 'Liège du Montado', de: 'Kork aus dem Montado', it: 'Sughero del Montado', uk: 'Корок із Montado', ru: 'Пробка из Монтаду', hi: 'मोंतादु का कॉर्क', ind: 'Gabus Montado', ar: 'فلين المونتادو' },
    descricao: {
      pt: 'A casca do sobreiro, que se tira de nove em nove anos sem matar a árvore.',
      en: 'The bark of the cork oak, taken every nine years without killing the tree.',
      es: 'La corteza del alcornoque, que se saca cada nueve años sin matar al árbol.', fr: 'L’écorce du chêne-liège, qu’on lève tous les neuf ans sans tuer l’arbre.', de: 'Die Rinde der Korkeiche, die alle neun Jahre abgeschält wird, ohne den Baum zu töten.', it: 'La corteccia della quercia da sughero, che si stacca ogni nove anni senza uccidere l’albero.', uk: 'Кора коркового дуба, яку знімають раз на дев’ять років, не вбиваючи дерева.', ru: 'Кора пробкового дуба, которую снимают раз в девять лет, не губя дерево.', hi: 'कॉर्क ओक की छाल, जो हर नौ साल में पेड़ को मारे बिना उतारी जाती है।', ind: 'Kulit pohon ek gabus, yang dikupas setiap sembilan tahun sekali tanpa membunuh pohonnya.', ar: 'لحاء البلوط الفليني، ينزع مرة كل تسع سنوات دون أن تموت الشجرة.'
    },
    fonte: ['amorim_tiradia', 'fsc_cortica']
  },
  {
    id: 'ervas_arrabida',
    nome: { pt: 'Ervas da Arrábida', en: 'Arrábida herbs', es: 'Hierbas de la Arrábida', fr: 'Herbes de l’Arrábida', de: 'Kräuter aus der Arrábida', it: 'Erbe dell’Arrábida', uk: 'Трави з Arrábida', ru: 'Травы из Аррабиды', hi: 'अराबिदा की जड़ी-बूटियाँ', ind: 'Herba Arrábida', ar: 'أعشاب أرابيدا' },
    descricao: {
      pt: 'Alecrim, tomilho e lavanda apanhados na serra.',
      en: 'Rosemary, thyme and lavender picked in the hills.',
      es: 'Romero, tomillo y lavanda recogidos en la sierra.', fr: 'Romarin, thym et lavande cueillis dans la montagne.', de: 'Rosmarin, Thymian und Lavendel, im Gebirge gesammelt.', it: 'Rosmarino, timo e lavanda raccolti in montagna.', uk: 'Розмарин, чебрець і лаванда, зібрані в горах.', ru: 'Розмарин, тимьян и лаванда, собранные в горах.', hi: 'पहाड़ पर चुनी गई रोज़मेरी, थाइम और लैवेंडर।', ind: 'Rosemary, thyme, dan lavender yang dipetik di pegunungan.', ar: 'إكليل الجبل والزعتر والخزامى، تجمع من الجبل.'
    },
    fonte: ['lifecooler_arrabida', 'lonelyplanet_arrabida']
  },
  {
    id: 'ostras_sado',
    nome: { pt: 'Ostras do Sado', en: 'Sado oysters', es: 'Ostras del Sado', fr: 'Huîtres du Sado', de: 'Austern vom Sado', it: 'Ostriche del Sado', uk: 'Устриці з Sado', ru: 'Устрицы с Саду', hi: 'सादु की सीपें', ind: 'Tiram Sado', ar: 'محار سادو' },
    descricao: {
      pt: 'Ostras criadas nas águas calmas do estuário do Sado.',
      en: 'Oysters raised in the calm waters of the Sado estuary.',
      es: 'Ostras criadas en las aguas tranquilas del estuario del Sado.', fr: 'Huîtres élevées dans les eaux calmes de l’estuaire du Sado.', de: 'Austern, die im ruhigen Wasser der Sado-Mündung gezüchtet wurden.', it: 'Ostriche allevate nelle acque calme dell’estuario del Sado.', uk: 'Устриці, вирощені в спокійних водах естуарію Sado.', ru: 'Устрицы, выращенные в спокойных водах эстуария Саду.', hi: 'सादु के मुहाने के शांत पानी में पाली गई सीपें।', ind: 'Tiram yang dibesarkan di perairan tenang muara Sado.', ar: 'محار يربى في المياه الهادئة لمصب نهر سادو.'
    },
    fonte: ['postal_ostras', 'idealista_ostras']
  },
  {
    id: 'castelao_palmela',
    nome: { pt: 'Castelão de Palmela', en: 'Palmela Castelão', es: 'Castelão de Palmela', fr: 'Castelão de Palmela', de: 'Castelão aus Palmela', it: 'Castelão di Palmela', uk: 'Castelão з Palmela', ru: 'Каштелан из Палмелы', hi: 'पालमेला की काश्तेलाउँ वाइन', ind: 'Castelão Palmela', ar: 'كاستيلاو بالميلا' },
    descricao: {
      pt: 'Uma garrafa de tinto de Castelão, a casta de Palmela.',
      en: 'A bottle of Castelão red, the grape of Palmela.',
      es: 'Una botella de tinto de Castelão, la casta de Palmela.', fr: 'Une bouteille de rouge de Castelão, le cépage de Palmela.', de: 'Eine Flasche Rotwein aus Castelão, der Rebsorte von Palmela.', it: 'Una bottiglia di rosso di Castelão, il vitigno di Palmela.', uk: 'Пляшка червоного вина з Castelão, сорту винограду з Palmela.', ru: 'Бутылка красного вина из Каштелана, сорта винограда Палмелы.', hi: 'काश्तेलाउँ की लाल वाइन की एक बोतल, जो पालमेला की अंगूर-क़िस्म है।', ind: 'Sebotol anggur merah Castelão, varietas anggur khas Palmela.', ar: 'زجاجة نبيذ أحمر من كاستيلاو، صنف بالميلا.'
    },
    fonte: ['turismolisboa_palmela', 'diario_republica_palmela']
  },
  {
    id: 'peixe_espada_sesimbra',
    nome: { pt: 'Peixe-espada preto de Sesimbra', en: 'Sesimbra black scabbardfish', es: 'Pez sable negro de Sesimbra', fr: 'Sabre noir de Sesimbra', de: 'Schwarzer Degenfisch aus Sesimbra', it: 'Pesce sciabola nero di Sesimbra', uk: 'Чорна риба-шабля з Sesimbra', ru: 'Чёрная рыба-сабля из Сезимбры', hi: 'सेज़िंब्रा की काली तलवार-मछली', ind: 'Ikan Layur Hitam Sesimbra', ar: 'سمك السيف الأسود من سيزيمبرا' },
    descricao: {
      pt: 'Peixe-espada preto, pescado ao anzol em águas fundas.',
      en: 'Black scabbardfish, caught on a hook in deep waters.',
      es: 'Pez sable negro, pescado con anzuelo en aguas profundas.', fr: 'Sabre noir, pêché à l’hameçon en eaux profondes.', de: 'Schwarzer Degenfisch, mit der Angel in tiefem Wasser gefangen.', it: 'Pesce sciabola nero, pescato all’amo in acque profonde.', uk: 'Чорна риба-шабля, виловлена на гачок у глибоких водах.', ru: 'Чёрная рыба-сабля, пойманная на крючок на большой глубине.', hi: 'काली तलवार-मछली, गहरे पानी में काँटे से पकड़ी गई।', ind: 'Ikan layur hitam, ditangkap dengan kail di perairan dalam.', ar: 'سمك السيف الأسود، يصطاد بالصنارة في مياه عميقة.'
    },
    fonte: ['sesimbra_artes_pesca', 'ipma_artes_pesca']
  },
  {
    id: 'peixe_livramento',
    nome: { pt: 'Peixe do Livramento', en: 'Livramento fish', es: 'Pescado del Livramento', fr: 'Poisson du Livramento', de: 'Fisch aus Livramento', it: 'Pesce del Livramento', uk: 'Риба з Livramento', ru: 'Рыба из Ливраменту', hi: 'लिव्रामेंतु की मछली', ind: 'Ikan Livramento', ar: 'سمك ليفرامينتو' },
    descricao: {
      pt: 'Peixe fresco do Sado, comprado no Mercado do Livramento.',
      en: 'Fresh fish from the Sado, from the Livramento Market.',
      es: 'Pescado fresco del Sado, del Mercado do Livramento.', fr: 'Poisson frais du Sado, acheté au Marché du Livramento.', de: 'Frischer Fisch vom Sado, auf dem Mercado do Livramento gekauft.', it: 'Pesce fresco del Sado, comprato al Mercado do Livramento.', uk: 'Свіжа риба з Sado, куплена на ринку Livramento.', ru: 'Свежая рыба с Саду, купленная на рынке Ливраменту.', hi: 'सादु की ताज़ा मछली, लिव्रामेंतु बाज़ार से ख़रीदी गई।', ind: 'Ikan segar dari Sado, dibeli di Mercado do Livramento.', ar: 'سمك طازج من سادو، يشترى من سوق ليفرامينتو.'
    },
    fonte: ['cp_setubal', 'dicadeportugal_setubal']
  }
];

// REGRAS DAS TROCAS (as contas estão em js/despensa.js e o ecrã é js/estrada.js).
// Tudo o que rege as trocas está só aqui, com nomes claros.
//   custoUvas                 uvas pagas por uma troca (a 1.ª troca de cada bem, a "prova", paga com
//                             1 garrafa disponível se houver; senão com estas uvas)
//   uvasMinimasDepoisDaTroca  o jogador nunca fica com menos de 10 uvas depois de pagar em uvas
//                             (só troca com custoUvas + este piso = 35 ou mais), para poder usar o Prensar
//   prateleiraMaxima          no máximo 3 de cada bem na Despensa; com 3 não se cobra nada
//   trocasPorDiaTeto          teto de trocas por dia, somando os vizinhos que já existem para o jogador (nivelMinimo; dia de Lisboa)
//   trocasPorVizinhoPorDia    1 troca por vizinho por dia
//   reputacaoPrimeiraTroca    +2 de Reputação só na 1.ª troca de cada bem (nunca nas repetidas)
// Sem gotas e sem castigos: uma troca recusada não tira nada.
const ESTRADA_TROCA_CUSTO_UVAS = 25;
const ESTRADA_TROCA_UVAS_MINIMAS_DEPOIS = 10;
const ESTRADA_TROCA_PRATELEIRA_MAXIMA = 3;
const ESTRADA_TROCA_TETO_POR_DIA = 3;
const ESTRADA_TROCA_POR_VIZINHO_POR_DIA = 1;
const ESTRADA_TROCA_REPUTACAO_PRIMEIRA = 2;

const ESTRADA_TROCA = {
  custoUvas: ESTRADA_TROCA_CUSTO_UVAS,
  uvasMinimasDepoisDaTroca: ESTRADA_TROCA_UVAS_MINIMAS_DEPOIS,
  prateleiraMaxima: ESTRADA_TROCA_PRATELEIRA_MAXIMA,
  trocasPorDiaTeto: ESTRADA_TROCA_TETO_POR_DIA,
  trocasPorVizinhoPorDia: ESTRADA_TROCA_POR_VIZINHO_POR_DIA,
  reputacaoPrimeiraTroca: ESTRADA_TROCA_REPUTACAO_PRIMEIRA
};

// PEDIDO DO DIA (só nas trocas repetidas): o que cada vizinho pode pedir em vez das uvas. O dia
// escolhe, pelo hash de (dia + ':' + id do vizinho), um destes pedidos; é igual nas 3 línguas.
//   'uvas'     paga as uvas do costume (custoUvas)
//   'sal_sado' paga com 1 sal da Despensa; se o jogador não tiver sal, paga as uvas
//   'bagaceira' paga com 1 Bagaceira (state.adega.bagaceira, ver js/alambique.js); se o jogador não tiver nenhuma, paga as uvas
// A Dona Amélia pede uvas ou sal; o Sr. Armindo pede uvas, sal ou bagaceira; o Sr. Joaquim, o Tomás, a Dona Rosa, o Sr. Álvaro, a Dona
// Lurdes, a Dona Natália, o Sr. Zeferino, a Dona Maria, o Sr. Albano, a Dona Fernanda e o Sr. Anselmo pedem sempre uvas (sem entrada aqui, um vizinho pede uvas).
// (O pedido do dia sai do mesmo hash de sempre, por isso mudar o nº de pedidos do Sr. Armindo muda os dias em que pede cada um.)
const ESTRADA_PEDIDOS = {
  dona_amelia: ['uvas', 'sal_sado'],
  sr_joaquim: ['uvas'],
  tomas: ['uvas'],
  sr_armindo: ['uvas', 'sal_sado', 'bagaceira']
};

// Fala do pedido (só humor, sem factos: "semFacto: true", como as falas de troca): mostra-se no cartão do vizinho nos dias em que
// o pedido do dia é esse bem e o botão está ativo.
const ESTRADA_PEDIDO_FALAS = {
  bagaceira: {
    semFacto: true,
    texto: {
      pt: 'Tens aí uma bagaceira, vizinho? Com ela, a troca fica combinada.',
      en: 'Got a pomace spirit there, neighbour? With that, we have a deal.',
      es: '¿Tienes por ahí un aguardiente de orujo, vecino? Con eso, trato hecho.', fr: 'Tu as une bagaceira ? Avec elle, l’échange est conclu.', de: 'Hast Du da einen Tresterbrand, Nachbar? Damit ist der Tausch abgemacht.', it: 'Hai un’acquavite di vinaccia? Con quella lo scambio è fatto.', uk: 'Маєш виноградну горілку? З нею обмін домовлено.', ru: 'Найдётся у тебя виноградная водка? С ней обмен и состоится.', hi: 'पड़ोसी जी, आपके पास कोई बागासेइरा है? उसके बदले सौदा पक्का।', ind: 'Kamu punya brendi ampas, tetangga? Dengan itu, pertukarannya jadi.', ar: 'هل لديك عرق التفل؟ به تتم المقايضة.'
    }
  }
};

// OFERTAS A UMA VISITA (PR 5C): oferecer 1 bem da Despensa a uma visita da Quinta (js/visitas.js).
//   reputacao   +1 de Reputação por oferta
//   porDia      no máximo 1 oferta por dia (dia de Lisboa; a marca é state.despensa.ofertaDia)
//   ordemEmpate o bem oferecido é o de que há mais; em caso de empate, por esta ordem (um bem fora da lista, como as ervas da Arrábida, as ostras do Sado, o Castelão de
//               Palmela, a torta de Azeitão, o peixe-espada de Sesimbra, o peixe do Livramento, o pinhão de Alcácer, o arroz do Sado e a cortiça do Montado, vem a seguir aos da lista, pela ordem de ESTRADA_BENS: ver despensaBemParaOferecer em js/despensa.js)
const ESTRADA_OFERTA_REPUTACAO = 1;
const ESTRADA_OFERTA_POR_DIA = 1;
const ESTRADA_OFERTA = {
  reputacao: ESTRADA_OFERTA_REPUTACAO,
  porDia: ESTRADA_OFERTA_POR_DIA,
  ordemEmpate: ['queijo_azeitao', 'mel_sesimbra', 'sal_sado', 'choco_sado']
};

// A MESA DO SADO (nível 16, a chegada da Dona Maria): uma ação do bloco da oferta às visitas (estradaOfertaHtml, js/estrada.js), com a mesma
// regra da mesa da vindima do Lagar (despensaMesaVindima, js/despensa.js; os valores do Lagar estão em LAGAR_CONFIG.mesa, js/lagar.js).
//   nivelMinimo  só existe a partir deste nível (também para um jogador antigo)
//   bens         1 de cada, da Despensa (só sobe "entregues"; "recebidos" e o capítulo 7 não mudam)
//   reputacao    +15 de Reputação, 1 vez por dia (dia de Lisboa; a marca é state.lagar.mesaSadoDia, independente da mesa da vindima)
//   imagem       a foto que se vê na ação (sem assalto dos porcos: esse é só do Lagar)
// Se mudares os bens, muda também o texto "estrada.mesaSadoPedido" (js/i18n.js).
const ESTRADA_MESA_SADO = {
  nivelMinimo: 16,
  bens: [{ bem: 'choco_sado', n: 1 }, { bem: 'ostras_sado', n: 1 }, { bem: 'peixe_livramento', n: 1 }],
  reputacao: 15,
  campo: 'mesaSadoDia',
  imagem: 'assets/ecras/mesa_sado.jpg'
};

// A MESA DE AZEITÃO (nível 14, a chegada da Dona Natália): outra ação do bloco da oferta às visitas (estradaOfertaHtml, js/estrada.js), com a
// mesma regra da Mesa do Sado e da mesa da vindima (despensaMesaVindima, js/despensa.js).
//   nivelMinimo  só existe a partir deste nível (também para um jogador antigo)
//   bens         1 de cada, da Despensa (só sobe "entregues"; "recebidos" e o capítulo 7 não mudam)
//   reputacao    +13 de Reputação, 1 vez por dia (dia de Lisboa; a marca é state.lagar.mesaAzeitaoDia, independente das outras mesas)
//   imagem       a foto que se vê na ação (sem assalto dos porcos: esse é só do Lagar)
// Se mudares os bens, muda também o texto "estrada.mesaAzeitaoPedido" (js/i18n.js).
const ESTRADA_MESA_AZEITAO = {
  nivelMinimo: 14,
  bens: [{ bem: 'torta_azeitao', n: 1 }, { bem: 'queijo_azeitao', n: 1 }, { bem: 'ervas_arrabida', n: 1 }],
  reputacao: 13,
  campo: 'mesaAzeitaoDia',
  imagem: 'assets/ecras/mesa_azeitao.jpg'
};

// A MESA DE SESIMBRA (nível 15, a chegada do Sr. Zeferino): outra ação do bloco da oferta às visitas (estradaOfertaHtml, js/estrada.js), com a
// mesma regra das outras mesas (despensaMesaVindima, js/despensa.js).
//   nivelMinimo  só existe a partir deste nível (também para um jogador antigo)
//   bens         1 de cada, da Despensa (só sobe "entregues"; "recebidos" e o capítulo 7 não mudam)
//   reputacao    +14 de Reputação, 1 vez por dia (dia de Lisboa; a marca é state.lagar.mesaSesimbraDia, independente das outras mesas)
//   imagem       a foto que se vê na ação (sem assalto dos porcos: esse é só do Lagar)
// Se mudares os bens, muda também o texto "estrada.mesaSesimbraPedido" (js/i18n.js).
const ESTRADA_MESA_SESIMBRA = {
  nivelMinimo: 15,
  bens: [{ bem: 'peixe_espada_sesimbra', n: 1 }, { bem: 'mel_sesimbra', n: 1 }, { bem: 'sal_sado', n: 1 }],
  reputacao: 14,
  campo: 'mesaSesimbraDia',
  imagem: 'assets/ecras/mesa_sesimbra.jpg'
};

// A MESA DE PALMELA (nível 13, a chegada da Dona Lurdes): outra ação do bloco da oferta às visitas (estradaOfertaHtml, js/estrada.js), com a
// mesma regra das outras mesas (despensaMesaVindima, js/despensa.js).
//   nivelMinimo  só existe a partir deste nível (também para um jogador antigo)
//   bens         1 de cada, da Despensa (só sobe "entregues"; "recebidos" e o capítulo 7 não mudam)
//   reputacao    +13 de Reputação, 1 vez por dia (dia de Lisboa; a marca é state.lagar.mesaPalmelaDia, independente das outras mesas)
//   imagem       a foto que se vê na ação (sem assalto dos porcos: esse é só do Lagar)
// O queijo de Azeitão também o gastam a mesa da vindima e a de Azeitão, e o choco do Sado a mesa do Sado: o stock é partilhado (quem gasta primeiro fica com ele).
// Se mudares os bens, muda também o texto "estrada.mesaPalmelaPedido" (js/i18n.js).
const ESTRADA_MESA_PALMELA = {
  nivelMinimo: 13,
  bens: [{ bem: 'castelao_palmela', n: 1 }, { bem: 'choco_sado', n: 1 }, { bem: 'queijo_azeitao', n: 1 }],
  reputacao: 13,
  campo: 'mesaPalmelaDia',
  imagem: 'assets/ecras/mesa_palmela.jpg'
};

// A MESA DE ALCÁCER (nível 18, a chegada da Dona Fernanda): outra ação do bloco da oferta às visitas (estradaOfertaHtml, js/estrada.js), com a
// mesma regra das outras mesas (despensaMesaVindima, js/despensa.js).
//   nivelMinimo  só existe a partir deste nível (também para um jogador antigo)
//   bens         1 de cada, da Despensa (só sobe "entregues"; "recebidos" e o capítulo 7 não mudam)
//   reputacao    +16 de Reputação, 1 vez por dia (dia de Lisboa; a marca é state.lagar.mesaAlcacerDia, independente das outras mesas)
//   imagem       a foto que se vê na ação (sem assalto dos porcos: esse é só do Lagar)
// O sal do Sado também o gastam a mesa da vindima e a de Sesimbra: o stock é partilhado (quem gasta primeiro fica com ele).
// Se mudares os bens, muda também o texto "estrada.mesaAlcacerPedido" (js/i18n.js).
const ESTRADA_MESA_ALCACER = {
  nivelMinimo: 18,
  bens: [{ bem: 'pinhao_alcacer', n: 1 }, { bem: 'arroz_sado', n: 1 }, { bem: 'sal_sado', n: 1 }],
  reputacao: 16,
  campo: 'mesaAlcacerDia',
  imagem: 'assets/ecras/mesa_alcacer.jpg'
};

// A MESA DO MONTADO (nível 19, a chegada do Sr. Anselmo): outra ação do bloco da oferta às visitas (estradaOfertaHtml, js/estrada.js), com a
// mesma regra das outras mesas (despensaMesaVindima, js/despensa.js).
//   nivelMinimo  só existe a partir deste nível (também para um jogador antigo)
//   bens         1 de cada, da Despensa (só sobe "entregues"; "recebidos" e o capítulo 7 não mudam)
//   reputacao    +17 de Reputação, 1 vez por dia (dia de Lisboa; a marca é state.lagar.mesaMontadoDia, independente das outras mesas)
//   imagem       a foto que se vê na ação (sem assalto dos porcos: esse é só do Lagar)
// O castelão de Palmela também o gasta a Mesa de Palmela, e as ervas da Arrábida a Mesa de Azeitão: o stock é partilhado (quem gasta primeiro fica com ele).
// Se mudares os bens, muda também o texto "estrada.mesaMontadoPedido" (js/i18n.js).
const ESTRADA_MESA_MONTADO = {
  nivelMinimo: 19,
  bens: [{ bem: 'cortica_montado', n: 1 }, { bem: 'castelao_palmela', n: 1 }, { bem: 'ervas_arrabida', n: 1 }],
  reputacao: 17,
  campo: 'mesaMontadoDia',
  imagem: 'assets/ecras/mesa_montado.jpg'
};

// O MOINHO DE MARÉ DA MOURISCA (nível 10): outra ação do bloco da oferta às visitas (estradaOfertaHtml, js/estrada.js), com uma espera em
// vez de bens (o mesmo padrão de cooldown da Vinha, js/vinha.js: guarda-se o carimbo Date.now() e vê-se quanto falta). Não gasta nada
// e não tem assalto dos porcos. O estado é state.moinho { fechadoEm, dia } (js/state.js).
//   nivelMinimo   só existe a partir deste nível (também para um jogador antigo)
//   esperaMs      6 horas entre «Fechar a comporta» e «Soltar a água»
//   reputacao     +10 de Reputação ao soltar a água, 1 vez por dia (dia de Lisboa; a marca é state.moinho.dia)
//   imagemFechar  a foto antes de soltar a água (a comporta fechada, com a maré cheia)
//   imagemSoltar  a foto depois de soltar a água (a água a correr para a roda)
const ESTRADA_MOINHO_MARE = {
  nivelMinimo: 10,
  esperaMs: 6 * 60 * 60 * 1000,
  reputacao: 10,
  imagemFechar: 'assets/ecras/moinho_mare_a.jpg',
  imagemSoltar: 'assets/ecras/moinho_mare_b.jpg'
};

// Fala especial de cada visita (id de VISITAS_PERSONAGENS) para cada bem oferecido: só gratidão, curiosidade e
// carinho, sem factos (por isso "semFacto: true", como as outras falas de humor). Sem dizer qual Moscatel vai com
// qual produto.
const ESTRADA_OFERTA_FALAS = {
  valentim: {
    queijo_azeitao: { semFacto: true, texto: {
      pt: 'Queijo para um velho enólogo? Aceito e agradeço. Hoje o almoço vai ser bom.',
      en: 'Cheese for an old winemaker? I accept, and I thank you. Lunch will be good today.',
      es: '¿Queso para un viejo enólogo? Lo acepto y te lo agradezco. Hoy el almuerzo será bueno.', fr: 'Du fromage pour un vieil œnologue ? J’accepte, et je te remercie. Le déjeuner sera bon aujourd’hui.', de: 'Käse für einen alten Önologen? Ich nehme ihn an und danke Dir. Heute wird das Mittagessen gut.', it: 'Formaggio per un vecchio enologo? Accetto e ti ringrazio. Oggi il pranzo sarà buono.', uk: 'Сир для старого винороба? Приймаю й дякую. Сьогодні обід буде добрий.', ru: 'Сыр для старого винодела? Принимаю с благодарностью. Сегодня обед будет хорошим.', hi: 'एक बूढ़े वाइन-विशेषज्ञ के लिए पनीर? मंज़ूर है, शुक्रिया। आज दोपहर का खाना अच्छा होगा।', ind: 'Keju untuk seorang pembuat anggur tua? Saya terima dengan senang hati. Hari ini makan siangnya bakal enak.', ar: 'جبن لخبير نبيذ عجوز؟ أقبله وأشكرك. سيكون الغداء اليوم طيبا.' } },
    sal_sado: { semFacto: true, texto: {
      pt: 'Sal! Até a conversa fica com mais sabor. Obrigado, há prendas que sabem bem só de as receber.',
      en: 'Salt! Even the conversation tastes better. Thank you, some gifts feel good just to receive.',
      es: '¡Sal! Hasta la conversación tiene más sabor. Gracias, hay regalos que saben bien solo de recibirlos.', fr: 'Du sel ! Même la conversation a plus de saveur. Merci, certains cadeaux font plaisir rien qu’à les recevoir.', de: 'Salz! Sogar das Gespräch bekommt mehr Geschmack. Danke, manche Geschenke schmecken schon allein dadurch gut, dass man sie bekommt.', it: 'Sale! Perfino la conversazione ha più sapore. Grazie, certi regali fanno piacere solo a riceverli.', uk: 'Сіль! Навіть розмова стає смачнішою. Дякую, є подарунки, які тішать уже тим, що їх отримуєш.', ru: 'Соль! С ней и разговор вкуснее. Спасибо, есть подарки, которые радуют уже тем, что их получаешь.', hi: 'नमक! इससे तो बातचीत भी ज़्यादा ज़ायक़ेदार हो जाती है। शुक्रिया, कुछ तोहफ़े पाकर ही मन ख़ुश हो जाता है।', ind: 'Garam! Obrolan pun jadi lebih berasa. Terima kasih, ada hadiah yang terasa nikmat hanya dengan menerimanya.', ar: 'ملح! حتى الحديث يصبح ألذ. شكرا، بعض الهدايا يطيب تلقيها وحده.' } },
    mel_sesimbra: { semFacto: true, texto: {
      pt: 'Mel para mim? Vou guardá-lo para as manhãs frias. Obrigado, de coração.',
      en: 'Honey for me? I\'ll keep it for the cold mornings. Thank you, from the heart.',
      es: '¿Miel para mí? La guardaré para las mañanas frías. Gracias, de corazón.', fr: 'Du miel pour moi ? Je le garderai pour les matins froids. Merci, de tout cœur.', de: 'Honig für mich? Den hebe ich für die kalten Morgen auf. Danke von Herzen.', it: 'Miele per me? Lo terrò per le mattine fredde. Grazie, di cuore.', uk: 'Мед для мене? Збережу його на холодні ранки. Дякую від щирого серця.', ru: 'Мёд для меня? Сберегу его для холодных утр. Спасибо от всего сердца.', hi: 'मेरे लिए शहद? इसे ठंडी सुबहों के लिए रखूँगा। दिल से शुक्रिया।', ind: 'Madu untuk saya? Akan saya simpan untuk pagi-pagi yang dingin. Terima kasih, dari lubuk hati.', ar: 'عسل لي؟ سأحفظه للصباحات الباردة. شكرا من القلب.' } },
    choco_sado: { semFacto: true, texto: {
      pt: 'Choco do Sado, pequeno, rijo e honesto. Como eu. Obrigado.',
      en: 'Sado cuttlefish, small, tough and honest. Like me. Thank you.',
      es: 'Choco del Sado, pequeño, duro y honesto. Como yo. Gracias.', fr: 'Une seiche du Sado, petite, dure et honnête. Comme moi. Merci.', de: 'Tintenfisch vom Sado, klein, zäh und ehrlich. Wie ich. Danke.', it: 'Seppia del Sado, piccola, dura e onesta. Come me. Grazie.', uk: 'Каракатиця з Sado: невелика, тверда й чесна. Як я. Дякую.', ru: 'Каракатица с Саду, маленькая, крепкая и честная. Как я. Спасибо.', hi: 'सादु की कटलफ़िश, छोटी, सख़्त और ईमानदार। मेरी तरह। शुक्रिया।', ind: 'Sotong dari Sado, kecil, alot, dan jujur. Seperti saya. Terima kasih.', ar: 'حبار من سادو، صغير وصلب وصادق. مثلي. شكرا.' } }
  },
  marisa: {
    queijo_azeitao: { semFacto: true, texto: {
      pt: 'Queijo! Salvaste-me o almoço. E o Sr. Valentim não precisa de saber.',
      en: 'Cheese! You saved my lunch. And Mr. Valentim doesn\'t need to know.',
      es: '¡Queso! Me has salvado el almuerzo. Y el Sr. Valentim no tiene por qué enterarse.', fr: 'Du fromage ! Tu m’as sauvé le déjeuner. Et M. Valentim n’a pas besoin de le savoir.', de: 'Käse! Du hast mir das Mittagessen gerettet. Und Herr Valentim muss es nicht erfahren.', it: 'Formaggio! Mi hai salvato il pranzo. E il signor Valentim non ha bisogno di saperlo.', uk: 'Сир! Ти рятуєш мені обід. А пану Валентіну знати не обов’язково.', ru: 'Сыр! Ты спасаешь мне обед. А сеньору Валентину знать не обязательно.', hi: 'पनीर! आपने मेरा दोपहर का खाना बचा लिया। और सेन्योर वालेंतीं को यह जानने की ज़रूरत नहीं।', ind: 'Keju! Kamu menyelamatkan makan siangku. Dan Pak Valentim tidak perlu tahu.', ar: 'جبن! أنقذت غدائي. والسيد فالنتين لا داعي لأن يعرف.' } },
    sal_sado: { semFacto: true, texto: {
      pt: 'Sal! Pouco glamour, muita gratidão. A marmita de amanhã agradece.',
      en: 'Salt! Not much glamour, a lot of gratitude. Tomorrow\'s lunchbox says thanks.',
      es: '¡Sal! Poco glamur, mucha gratitud. La fiambrera de mañana te lo agradece.', fr: 'Du sel ! Peu de glamour, beaucoup de gratitude. La gamelle de demain te remercie.', de: 'Salz! Wenig Glamour, viel Dankbarkeit. Die Brotzeit von morgen dankt es Dir.', it: 'Sale! Poco glamour, tanta gratitudine. Il pranzo al sacco di domani ti ringrazia.', uk: 'Сіль! Мало блиску, багато вдячності. Завтрашній обід у судочку дякує.', ru: 'Соль! Блеска мало, благодарности много. Мой завтрашний обед говорит спасибо.', hi: 'नमक! चमक-दमक कम, शुक्रगुज़ारी ज़्यादा। कल का टिफ़िन आपको शुक्रिया कहता है।', ind: 'Garam! Tidak glamor, tapi penuh rasa terima kasih. Bekal makan siang besok berterima kasih.', ar: 'ملح! قليل من البريق وكثير من الامتنان. علبة غداء الغد تشكرك.' } },
    mel_sesimbra: { semFacto: true, texto: {
      pt: 'Mel! Vou pô-lo no pão e fingir que é domingo. Obrigada, a sério.',
      en: 'Honey! I\'ll put it on my bread and pretend it\'s Sunday. Thank you, truly.',
      es: '¡Miel! La pondré en el pan y fingiré que es domingo. Gracias, de verdad.', fr: 'Du miel ! Je vais le mettre sur mon pain et faire comme si c’était dimanche. Merci, vraiment.', de: 'Honig! Ich streiche ihn aufs Brot und tue so, als wäre Sonntag. Danke, wirklich.', it: 'Miele! Lo metterò sul pane e farò finta che sia domenica. Grazie, davvero.', uk: 'Мед! Намажу його на хліб і вдаватиму, що сьогодні неділя. Дякую, щиро.', ru: 'Мёд! Намажу его на хлеб и представлю, что сегодня воскресенье. Спасибо, правда.', hi: 'शहद! इसे रोटी पर लगाऊँगी और सोचूँगी कि आज रविवार है। सच में शुक्रिया।', ind: 'Madu! Akan kuoleskan di roti dan aku pura-pura hari ini hari Minggu. Terima kasih, sungguh.', ar: 'عسل! سأضعه على الخبز وأتظاهر بأنه يوم الأحد. شكرا، حقا.' } },
    choco_sado: { semFacto: true, texto: {
      pt: 'Choco para o almoço? Até o Sr. Valentim vai calar-se. Obrigada.',
      en: 'Cuttlefish for lunch? Even Mr. Valentim will go quiet. Thank you.',
      es: '¿Choco para el almuerzo? Hasta el Sr. Valentim se callará. Gracias.', fr: 'De la seiche pour le déjeuner ? Même M. Valentim va se taire. Merci.', de: 'Tintenfisch zum Mittagessen? Sogar Herr Valentim wird verstummen. Danke.', it: 'Seppia per il pranzo? Perfino il signor Valentim si zittirà. Grazie.', uk: 'Каракатиця на обід? Навіть пан Валентін замовкне. Дякую.', ru: 'Каракатица на обед? Тут даже сеньор Валентин замолчит. Спасибо.', hi: 'दोपहर के खाने में कटलफ़िश? इससे तो सेन्योर वालेंतीं भी चुप हो जाएँगे। शुक्रिया।', ind: 'Sotong untuk makan siang? Pak Valentim pun pasti diam. Terima kasih.', ar: 'حبار للغداء؟ حتى السيد فالنتين سيسكت. شكرا.' } }
  },
  henrique: {
    queijo_azeitao: { semFacto: true, texto: {
      pt: 'Queijo oferecido sem eu pedir: a melhor maneira de me conquistar. Obrigado, com todo o rigor do meu paladar.',
      en: 'Cheese offered without my asking: the best way to win me over. Thank you, with all the rigour of my palate.',
      es: 'Queso ofrecido sin pedirlo: la mejor manera de conquistarme. Gracias, con todo el rigor de mi paladar.', fr: 'Du fromage offert sans que je le demande : la meilleure façon de me conquérir. Merci, avec toute la rigueur de mon palais.', de: 'Käse, ungefragt geschenkt: der beste Weg, mich zu gewinnen. Danke, mit der ganzen Strenge meines Gaumens.', it: 'Formaggio offerto senza che lo chiedessi: il modo migliore per conquistarmi. Grazie, con tutto il rigore del mio palato.', uk: 'Сир, подарований без мого прохання: найкращий спосіб мене завоювати. Дякую, з усією суворістю мого смаку.', ru: 'Сыр, подаренный без моей просьбы: лучший способ меня покорить. Спасибо, со всей строгостью моего вкуса.', hi: 'बिना माँगे दिया गया पनीर: मुझे जीतने का सबसे अच्छा तरीक़ा। शुक्रिया, अपनी जीभ की पूरी कसौटी के साथ।', ind: 'Keju yang diberikan tanpa saya minta: cara terbaik untuk memikat hati saya. Terima kasih, dengan segala ketelitian lidah saya.', ar: 'جبن يهدى إلي دون أن أطلبه: أفضل طريقة لكسب ودي. شكرا، بكل دقة ذوقي.' } },
    sal_sado: { semFacto: true, texto: {
      pt: 'Sal: o mais humilde dos presentes e o mais indispensável. Aceito com elegância.',
      en: 'Salt: the humblest of gifts and the most indispensable. I accept with elegance.',
      es: 'Sal: el más humilde de los regalos y el más indispensable. Lo acepto con elegancia.', fr: 'Du sel : le plus humble des cadeaux et le plus indispensable. J’accepte avec élégance.', de: 'Salz: das bescheidenste aller Geschenke und das unentbehrlichste. Ich nehme es mit Eleganz an.', it: 'Sale: il più umile dei regali e il più indispensabile. Lo accetto con eleganza.', uk: 'Сіль: найскромніший із подарунків і найнеобхідніший. Приймаю з елегантністю.', ru: 'Соль: самый скромный из подарков и самый незаменимый. Принимаю с изяществом.', hi: 'नमक: तोहफ़ों में सबसे विनम्र और सबसे ज़रूरी। बड़ी शालीनता से स्वीकार करता हूँ।', ind: 'Garam: hadiah yang paling sederhana dan yang paling tidak tergantikan. Saya terima dengan anggun.', ar: 'ملح: أبسط الهدايا وأشدها ضرورة. أقبله بأناقة.' } },
    mel_sesimbra: { semFacto: true, texto: {
      pt: 'Mel! Vou prová-lo devagar e com a seriedade que merece. Obrigado, é um gesto muito amável.',
      en: 'Honey! I will taste it slowly and with the seriousness it deserves. Thank you, that is a very kind gesture.',
      es: '¡Miel! La probaré despacio y con la seriedad que merece. Gracias, es un gesto muy amable.', fr: 'Du miel ! Je vais le déguster lentement et avec le sérieux qu’il mérite. Merci, c’est un geste très aimable.', de: 'Honig! Ich werde ihn langsam und mit dem Ernst probieren, den er verdient. Danke, das ist eine sehr liebenswürdige Geste.', it: 'Miele! Lo assaggerò lentamente e con la serietà che merita. Grazie, è un gesto molto gentile.', uk: 'Мед! Скуштую його повільно й з належною серйозністю. Дякую, це дуже люб’язно.', ru: 'Мёд! Попробую его медленно и с той серьёзностью, которой он заслуживает. Спасибо, это очень любезно.', hi: 'शहद! इसे धीरे-धीरे और उतनी गंभीरता से चखूँगा जितनी यह हक़दार है। शुक्रिया, यह बहुत प्यारा इशारा है।', ind: 'Madu! Akan saya cicipi pelan-pelan dan dengan keseriusan yang pantas. Terima kasih, itu sikap yang baik hati sekali.', ar: 'عسل! سأتذوقه على مهل وبالجدية التي يستحقها. شكرا، إنها لفتة لطيفة جدا.' } },
    choco_sado: { semFacto: true, texto: {
      pt: 'Um choco do Sado! Que presente tão maritimamente elegante. Aceito, com gratidão.',
      en: 'A Sado cuttlefish! What an elegantly maritime gift. I accept, with gratitude.',
      es: '¡Un choco del Sado! Qué regalo tan marítimamente elegante. Lo acepto, con gratitud.', fr: 'Une seiche du Sado ! Quel cadeau d’une élégance si maritime. J’accepte, avec gratitude.', de: 'Ein Tintenfisch vom Sado! Was für ein maritim elegantes Geschenk. Ich nehme ihn mit Dankbarkeit an.', it: 'Una seppia del Sado! Che regalo di un’eleganza così marinara. Accetto, con gratitudine.', uk: 'Каракатиця з Sado! Який вишукано морський подарунок. Приймаю з вдячністю.', ru: 'Каракатица с Саду! Какой изысканно морской подарок. Принимаю с благодарностью.', hi: 'सादु की एक कटलफ़िश! कितना समुद्री और शालीन तोहफ़ा। शुक्रिया के साथ स्वीकार करता हूँ।', ind: 'Seekor sotong dari Sado! Hadiah yang begitu anggun ala lautan. Saya terima, dengan rasa terima kasih.', ar: 'حبار من سادو! يا لها من هدية بحرية الأناقة. أقبلها بامتنان.' } }
  }
};
