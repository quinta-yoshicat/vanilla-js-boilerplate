// ---------------------------------------------------------------------
// PROTEGER A QUINTA (4 estilos de mini-jogo: 3 escolhidos à sorte e o "Seguir o barril" da pista Adega)
//
// Personagens (nomes próprios, não traduzidos):
// - Fygmo  — porco malhado, mais velho, o "cérebro" (mapas, binóculos).
// - Fygmo2 — porco branco, mais novo, o "executor" (monóculo, arromba
//            fechaduras, age de noite).
// - Chizo  — o cão de guarda do YoshiCat, dorme perto da adega.
//
// Todo o texto do ecrã está em PT/EN/ES via PROTEGER_STRINGS[currentLang].
// A mecânica de cada estilo (e a opção/turno correto) é a mesma nas 3
// línguas — só o texto muda.
// ---------------------------------------------------------------------

const PROTEGER_STRINGS = {
  pt: {
    titulo: 'Proteger a Quinta',
    fechaduraSubtitulo: 'A Fechadura da Reserva Especial',
    disfarcesSubtitulo: 'Onde se escondem os disfarces de uva?',
    disfarcesIntro: 'Um dos montes de uvas ali à frente... não parece bem certo.',
    monteLabel: 'Monte',
    chizoSubtitulo: 'Acorda o Chizo a tempo',
    chizoExplicacao: 'Os porcos aproximam-se sozinhos. Acorda o Chizo no momento certo: nem cedo demais, nem tarde demais! Toca quando ouvires os passos junto à porta.',
    chizoComecar: 'Começar',
    iscoSubtitulo: 'Um isco para os porcos?',
    iscoPergunta: 'O bagaço de uva é ração: ponho um punhado no caminho e vejo quem aparece. Gasta 1 bagaço.',
    iscoBotao: 'Pôr isco (-1 bagaço)',
    iscoSem: 'Seguir sem isco',
    iscoFala: function (porco) { return porco ? 'O isco já chamou o ' + porco + '. Vem aí.' : 'O cheiro do bagaço já passou de focinho em focinho. Vem aí gente.'; },
    escutarSubtitulo: 'Escutar à porta',
    escutarPergunta: 'Há movimento junto à porta da Cave. Encosto o ouvido?',
    escutarEncostar: 'Encostar o ouvido',
    escutarEntrar: 'Entrar já',
    escutarFalas: [
      'Wuf. Está lá alguém. Ouço um monóculo a embaciar e um focinho a resfolegar: é o Fygmo II, de certeza.',
      'Shh. Do outro lado da porta, o Fygmo II ensaia baixinho uma voz de visita: «boa noite, só passava por aqui». Não convence nem um cão.',
      'Passinhos de quem pensa que ninguém ouve. O Fygmo II devia saber que eu ouço tudo, até o monóculo a ser limpo à manga.'
    ],
    chizoBotao: 'Acordar o Chizo!',
    protegida: 'A Quinta está protegida!',
    naoCorreuBem: 'Desta vez não correu bem...',
    jogarNovamente: 'Jogar Novamente',
    tentarOutraVez: 'Tentar Outra Vez',
    fechadura: [
      { situacao: 'O Fygmo II tira o monóculo e mede a fechadura da Reserva Especial milimetricamente, à procura do ponto fraco.', opcoes: ['Trocar a fechadura por um cadeado reforçado', 'Deixar uma luz acesa e esperar que ele desista', 'Gritar "quem está aí?" às escuras'], correta: 0 },
      { situacao: 'Um barulho de metal ecoa na cave — o Fygmo II está a testar ganzuas diferentes na fechadura.', opcoes: ['Ir dormir, deve ser só o vento', 'Colocar uma tranca extra na porta', 'Abrir a porta para ver quem é'], correta: 1 },
      { situacao: 'O Fygmo, escondido nas escadas da cave, aponta o binóculo e faz sinal ao Fygmo II para avançar.', opcoes: ['Acender as luzes da adega de repente', 'Esperar que ele abra a porta para o apanhar com as mãos na massa', 'Descer devagar para os apanhar de surpresa'], correta: 0 },
      { situacao: 'De monóculo posto, o Fygmo II encosta o ouvido à fechadura da Reserva Especial para ouvir as engrenagens.', opcoes: ['Distraí-lo com um balde a cair ruidosamente', 'Prender a porta com uma cadeira, por dentro', 'Ignorar: com tantas trancas, ele não entra'], correta: 0 }
    ],
    // Sem a Cave de Reserva aberta (ver caveReservaAberta() em js/garrafa.js) a Fechadura fala da adega.
    fechaduraSubtituloSemCave: 'A Fechadura da Adega',
    fechaduraSituacoesSemCave: [
      'O Fygmo II tira o monóculo e mede a fechadura da adega, milimetricamente, à procura do ponto fraco.',
      'Um barulho de metal ecoa na adega — o Fygmo II está a testar ganzuas diferentes na fechadura.',
      'O Fygmo, escondido atrás dos barris da adega, aponta o binóculo e faz sinal ao Fygmo II para avançar.',
      'De monóculo posto, o Fygmo II encosta o ouvido à fechadura da adega para ouvir as engrenagens.'
    ],
    fechaduraVitoriaSemCave: 'O Fygmo II guarda o monóculo com a dignidade possível e retira-se pela vinha. A adega fica a salvo.',
    fechaduraVitoria: 'O Fygmo II guarda o monóculo com a dignidade possível e retira-se pela vinha. A Reserva Especial fica a salvo.',
    fechaduraDerrota: 'Tarde demais… o Fygmo II abre a fechadura, tropeça num barril e foge sem levar nada.',
    fechaduraReservaFygmo: 'Hmpf… a Reserva safou-se. Mas já lhe sentimos o cheiro!',
    fechaduraReservaFygmo2: 'Ha! Por um focinho… a Reserva Especial ainda lá está. Voltamos!',
    fechaduraDerrotaGarrafa: 'O Fygmo II foge de patas vazias. A tua Reserva {cor} continua a salvo na Cave.',
    fechaduraReservaFygmoCor: 'Hmpf… a tua Reserva {cor} safou-se. Mas já lhe sentimos o cheiro!',
    fechaduraReservaFygmo2Cor: 'Ha! Uma Reserva {cor} destas não se desperdiça. Da próxima é nossa!',
    fechaduraReservaFygmoCobre: 'Hmpf… a Reserva Cobre safou-se. A mais escura da Cave… ainda vamos a ela!',
    fechaduraReservaFygmo2Cobre: 'Ha! A Reserva Cobre é a mais rara da Cave. Da próxima é nossa!',
    disfarceVitoria: function (porco) { return 'Debaixo das folhas estava o ' + porco + ', apanhado em flagrante a tentar fugir com a colheita!'; },
    disfarceDerrota: function (porco) { return 'Era só uva a sério… O ' + porco + ' foge a rir, de cesto vazio e orgulho cheio.'; },
    chizoTurnos: [
      'O Fygmo e o Fygmo II aproximam-se devagar da adega, escondidos entre as sombras...',
      'O Fygmo faz sinal ao Fygmo II para avançarem mais um pouco...',
      'Já se ouvem os passos deles junto à porta da adega...',
      'O Fygmo já está a abrir a porta da adega!'
    ],
    chizoVitoria: 'O Chizo acorda a tempo e ladra! O Fygmo e o Fygmo II fogem a correr, de mãos a abanar.',
    chizoCedo: 'Falso alarme: o Chizo volta a dormir. Os porcos riem-se, mas não levam nada.',
    chizoTarde: 'Tarde demais… os porcos já se foram. Ficaram só as pegadas.',
    cadernoPagina: 'Página nova no Caderno (Perfil).',
    cadernoCompleto: 'Os porcos já não têm papéis para perder.',
    cadernoPremio: 'Caderno completo! +{rep} de Reputação.',
    // Derrota da ronda 1 com pista (2 por alvo; ver protegerMensagemDerrota()): narração, sem castigo.
    derrotaPista: {
      vinha: [
        'Afinal o monte de uvas era o porco. Foge a rir, e a vinha fica intacta.',
        'O disfarce era bom demais. O porco ficou com a pose, mas não levou um cacho.'
      ],
      adega: [
        'Seguiste o barril errado: era só água. Os porcos riem-se, e a aguardente fica intacta.',
        'O barril certo mudou de sítio outra vez. Os porcos fingem inspeção e saem de mãos vazias.'
      ],
      cave: [
        'A fechadura aguentou. O monóculo embaciou, e o Fygmo II retirou-se com dignidade.',
        'Três trancas, um palito partido, zero garrafas. A Reserva dorme descansada.'
      ],
      nevoeiro: [
        'No nevoeiro, todos os vultos parecem porcos. Desta vez eram mesmo, mas foram-se sem nada.',
        'O Chizo acordou, o nevoeiro não. Os porcos passaram, tropeçaram e desistiram.'
      ],
      trovoada: [
        'A trovoada trouxe confusão, e os porcos trouxeram cestos vazios. Foram-se embora molhados.',
        'Um relâmpago, dois porcos, nenhum cacho. O Fygmo jura que foi o trovão.'
      ]
    }
  },

  en: {
    titulo: 'Protect the Quinta',
    fechaduraSubtitulo: 'The Special Reserve Lock',
    disfarcesSubtitulo: 'Where are the grape disguises hiding?',
    disfarcesIntro: "One of the grape piles up ahead... doesn't look quite right.",
    monteLabel: 'Pile',
    chizoSubtitulo: 'Wake Chizo in time',
    chizoExplicacao: 'The pigs are creeping closer on their own. Wake Chizo at the right moment: not too early, not too late! Tap when you hear the footsteps by the door.',
    chizoComecar: 'Start',
    iscoSubtitulo: 'Bait for the pigs?',
    iscoPergunta: 'Grape pomace is animal feed: I\'ll leave a handful on the path and see who shows up. Costs 1 pomace.',
    iscoBotao: 'Set the bait (-1 pomace)',
    iscoSem: 'Carry on without bait',
    iscoFala: function (porco) { return porco ? 'The bait has already caught ' + porco + "'s attention. Here he comes." : 'The smell of pomace is already going from snout to snout. Company is coming.'; },
    escutarSubtitulo: 'Listen at the door',
    escutarPergunta: 'Something is stirring by the Cave door. Press my ear to it?',
    escutarEncostar: 'Press my ear to the door',
    escutarEntrar: 'Go in now',
    escutarFalas: [
      'Woof. Somebody\'s there. I can hear a monocle fogging up and a snout huffing: it\'s Fygmo II, for sure.',
      'Shh. On the other side of the door, Fygmo II is softly rehearsing a visitor\'s voice: «good evening, just passing by». Wouldn\'t fool a dog.',
      'Tiny steps from someone who thinks nobody can hear. Fygmo II should know I hear everything, even the monocle being polished on a sleeve.'
    ],
    chizoBotao: 'Wake Chizo!',
    protegida: 'The Quinta is protected!',
    naoCorreuBem: "It didn't go well this time...",
    jogarNovamente: 'Play Again',
    tentarOutraVez: 'Try Again',
    fechadura: [
      { situacao: 'Fygmo II pulls out his monocle and measures the Special Reserve lock millimeter by millimeter, looking for a weak spot.', opcoes: ['Swap the lock for a reinforced padlock', 'Leave a light on and wait for him to give up', 'Shout "who\'s there?" into the dark'], correta: 0 },
      { situacao: 'A metallic clatter echoes through the cellar — Fygmo II is trying different picks on the lock.', opcoes: ['Go back to sleep, it must be the wind', 'Add an extra bolt to the door', 'Open the door to see who it is'], correta: 1 },
      { situacao: 'Hidden on the cellar stairs, Fygmo raises his binoculars and signals Fygmo II to move forward.', opcoes: ['Suddenly turn on the winery lights', 'Wait for him to open the door and catch him red-handed', 'Creep down slowly to take them by surprise'], correta: 0 },
      { situacao: 'Monocle in place, Fygmo II presses his ear against the Special Reserve lock to listen to the gears.', opcoes: ['Distract him with a noisy falling bucket', 'Wedge the door shut with a chair, from the inside', "Ignore it: with that many bolts, he won't get in"], correta: 0 }
    ],
    // Sem a Cave de Reserva aberta (ver caveReservaAberta() em js/garrafa.js) a Fechadura fala da adega.
    fechaduraSubtituloSemCave: 'The Winery Lock',
    fechaduraSituacoesSemCave: [
      'Fygmo II pulls out his monocle and measures the winery lock millimeter by millimeter, looking for a weak spot.',
      'A metallic clatter echoes through the winery — Fygmo II is trying different picks on the lock.',
      'Hidden behind the winery barrels, Fygmo raises his binoculars and signals Fygmo II to move forward.',
      'Monocle in place, Fygmo II presses his ear against the winery lock to listen to the gears.'
    ],
    fechaduraVitoriaSemCave: 'Fygmo II pockets his monocle with what dignity he can muster and withdraws through the vineyard. The winery stays safe.',
    fechaduraVitoria: 'Fygmo II pockets his monocle with what dignity he can muster and withdraws through the vineyard. The Special Reserve stays safe.',
    fechaduraDerrota: 'Too late… Fygmo II opens the lock, trips over a barrel and runs off empty-handed.',
    fechaduraReservaFygmo: 'Hmpf… the Reserve is safe. But we can smell it already!',
    fechaduraReservaFygmo2: 'Ha! By a nose… the Special Reserve is still there. We\'ll be back!',
    fechaduraDerrotaGarrafa: 'Fygmo II flees empty-handed. Your {cor} Reserve is still safe in the Cellar.',
    fechaduraReservaFygmoCor: 'Hmpf… your {cor} Reserve is safe. But we can smell it already!',
    fechaduraReservaFygmo2Cor: 'Ha! That {cor} Reserve won\'t go to waste. Next time it\'s ours!',
    fechaduraReservaFygmoCobre: 'Hmpf… the Copper Reserve is safe. The darkest in the Cellar… we\'ll get to it yet!',
    fechaduraReservaFygmo2Cobre: 'Ha! The Copper Reserve is the rarest in the Cellar. Next time it\'s ours!',
    disfarceVitoria: function (porco) { return 'Under the leaves was ' + porco + ', caught red-handed trying to escape with the harvest!'; },
    disfarceDerrota: function (porco) { return 'It was real grapes after all… ' + porco + ' runs off laughing, basket empty and pride full.'; },
    chizoTurnos: [
      'Fygmo and Fygmo II creep slowly toward the winery, hidden among the shadows...',
      'Fygmo signals Fygmo II to move forward a little more...',
      'You can already hear their footsteps by the winery door...',
      'Fygmo is already opening the winery door!'
    ],
    chizoVitoria: 'Chizo wakes up just in time and barks! Fygmo and Fygmo II run off empty-handed.',
    chizoCedo: 'False alarm: Chizo goes back to sleep. The pigs laugh, but they take nothing.',
    chizoTarde: 'Too late… the pigs are gone. Only the footprints remain.',
    cadernoPagina: 'New page in the Notebook (Profile).',
    cadernoCompleto: 'The pigs have no papers left to lose.',
    cadernoPremio: 'Notebook complete! +{rep} Reputation.',
    // Derrota da ronda 1 com pista (2 por alvo; ver protegerMensagemDerrota()): narração, sem castigo.
    derrotaPista: {
      vinha: [
        'The pile of grapes turned out to be the pig. He runs off laughing, and the vineyard stays untouched.',
        'The disguise was too good. The pig kept the pose, but didn\'t take a single bunch.'
      ],
      adega: [
        'You followed the wrong barrel: it was only water. The pigs laugh, and the brandy stays untouched.',
        'The right barrel moved again. The pigs pretend it\'s an inspection and leave empty-handed.'
      ],
      cave: [
        'The lock held. The monocle fogged up, and Fygmo II withdrew with dignity.',
        'Three locks, one broken toothpick, zero bottles. The Reserve sleeps peacefully.'
      ],
      nevoeiro: [
        'In the fog, every shape looks like a pig. This time they really were, but they left with nothing.',
        'Chizo woke up, the fog didn\'t. The pigs walked past, tripped, and gave up.'
      ],
      trovoada: [
        'The storm brought chaos, and the pigs brought empty baskets. They left soaking wet.',
        'One lightning flash, two pigs, no bunches. Fygmo swears it was the thunder.'
      ]
    }
  },

  es: {
    titulo: 'Proteger la Quinta',
    fechaduraSubtitulo: 'La Cerradura de la Reserva Especial',
    disfarcesSubtitulo: '¿Dónde se esconden los disfraces de uva?',
    disfarcesIntro: 'Uno de los montones de uvas ahí delante... no parece muy normal.',
    monteLabel: 'Montón',
    chizoSubtitulo: 'Despierta a Chizo a tiempo',
    chizoExplicacao: 'Los cerdos se acercan solos. Despierta a Chizo en el momento justo: ¡ni demasiado pronto, ni demasiado tarde! Toca cuando oigas los pasos junto a la puerta.',
    chizoComecar: 'Empezar',
    iscoSubtitulo: '¿Un cebo para los cerdos?',
    iscoPergunta: 'El orujo de uva es pienso: dejo un puñado en el camino y veo quién aparece. Gasta 1 orujo.',
    iscoBotao: 'Poner cebo (-1 orujo)',
    iscoSem: 'Seguir sin cebo',
    iscoFala: function (porco) { return porco ? 'El cebo ya llamó al ' + porco + '. Ahí viene.' : 'El olor del orujo ya pasa de hocico en hocico. Viene gente.'; },
    escutarSubtitulo: 'Escuchar a la puerta',
    escutarPergunta: 'Hay movimiento junto a la puerta de la Cava. ¿Pego la oreja?',
    escutarEncostar: 'Pegar la oreja',
    escutarEntrar: 'Entrar ya',
    escutarFalas: [
      'Guau. Hay alguien. Oigo un monóculo empañándose y un hocico resoplando: es Fygmo II, seguro.',
      'Shh. Al otro lado de la puerta, Fygmo II ensaya bajito una voz de visita: «buenas noches, solo pasaba por aquí». No engaña ni a un perro.',
      'Pasitos de quien cree que nadie lo oye. Fygmo II debería saber que lo oigo todo, hasta el monóculo limpiándose en la manga.'
    ],
    chizoBotao: '¡Despertar a Chizo!',
    protegida: '¡La Quinta está protegida!',
    naoCorreuBem: 'Esta vez no salió bien...',
    jogarNovamente: 'Jugar de Nuevo',
    tentarOutraVez: 'Intentar de Nuevo',
    fechadura: [
      { situacao: 'El Fygmo II saca el monóculo y mide la cerradura de la Reserva Especial al milímetro, buscando el punto débil.', opcoes: ['Cambiar la cerradura por un candado reforzado', 'Dejar una luz encendida y esperar a que desista', 'Gritar "¿quién anda ahí?" a oscuras'], correta: 0 },
      { situacao: 'Un ruido metálico resuena en la cava — el Fygmo II está probando ganzúas distintas en la cerradura.', opcoes: ['Irte a dormir, debe de ser el viento', 'Poner un cerrojo extra en la puerta', 'Abrir la puerta para ver quién es'], correta: 1 },
      { situacao: 'Escondido en las escaleras de la cava, el Fygmo apunta los prismáticos y hace señas al Fygmo II para que avance.', opcoes: ['Encender de repente las luces de la bodega', 'Esperar a que abra la puerta para pillarlo con las manos en la masa', 'Bajar despacio para pillarlos por sorpresa'], correta: 0 },
      { situacao: 'Con el monóculo puesto, el Fygmo II pega la oreja a la cerradura de la Reserva Especial para escuchar los engranajes.', opcoes: ['Distraerlo con un cubo que cae haciendo ruido', 'Atrancar la puerta con una silla, por dentro', 'Ignorarlo: con tantos cerrojos, no entra'], correta: 0 }
    ],
    // Sem a Cave de Reserva aberta (ver caveReservaAberta() em js/garrafa.js) a Fechadura fala da adega.
    fechaduraSubtituloSemCave: 'La Cerradura de la Bodega',
    fechaduraSituacoesSemCave: [
      'El Fygmo II saca el monóculo y mide la cerradura de la bodega al milímetro, buscando el punto débil.',
      'Un ruido metálico resuena en la bodega — el Fygmo II está probando ganzúas distintas en la cerradura.',
      'Escondido detrás de los barriles de la bodega, el Fygmo apunta los prismáticos y hace señas al Fygmo II para que avance.',
      'Con el monóculo puesto, el Fygmo II pega la oreja a la cerradura de la bodega para escuchar los engranajes.'
    ],
    fechaduraVitoriaSemCave: 'El Fygmo II guarda el monóculo con la dignidad que le queda y se retira por el viñedo. La bodega queda a salvo.',
    fechaduraVitoria: 'El Fygmo II guarda el monóculo con la dignidad que le queda y se retira por el viñedo. La Reserva Especial queda a salvo.',
    fechaduraDerrota: 'Demasiado tarde… el Fygmo II abre la cerradura, tropieza con un barril y huye sin llevarse nada.',
    fechaduraReservaFygmo: 'Hmpf… la Reserva se salvó. ¡Pero ya le olemos!',
    fechaduraReservaFygmo2: '¡Ja! Por un hocico… la Reserva Especial sigue ahí. ¡Volveremos!',
    fechaduraDerrotaGarrafa: 'El Fygmo II huye con las manos vacías. Tu Reserva {cor} sigue a salvo en la Cava.',
    fechaduraReservaFygmoCor: 'Hmpf… tu Reserva {cor} se salvó. ¡Pero ya le olemos!',
    fechaduraReservaFygmo2Cor: '¡Ja! Una Reserva {cor} así no se desperdicia. ¡A la próxima es nuestra!',
    fechaduraReservaFygmoCobre: 'Hmpf… la Reserva Cobre se salvó. La más oscura de la Cava… ¡aún vamos a por ella!',
    fechaduraReservaFygmo2Cobre: '¡Ja! La Reserva Cobre es la más rara de la Cava. ¡A la próxima es nuestra!',
    disfarceVitoria: function (porco) { return '¡Debajo de las hojas estaba el ' + porco + ', atrapado con las manos en la masa intentando huir con la cosecha!'; },
    disfarceDerrota: function (porco) { return 'Era solo uva de verdad… El ' + porco + ' huye riendo, con el cesto vacío y el orgullo lleno.'; },
    chizoTurnos: [
      'Fygmo y Fygmo II se acercan despacio a la bodega, escondidos entre las sombras...',
      'Fygmo le hace una señal a Fygmo II para que avance un poco más...',
      'Ya se oyen sus pasos junto a la puerta de la bodega...',
      '¡Fygmo ya está abriendo la puerta de la bodega!'
    ],
    chizoVitoria: '¡Chizo se despierta a tiempo y ladra! Fygmo y Fygmo II huyen corriendo con las manos vacías.',
    chizoCedo: 'Falsa alarma: Chizo vuelve a dormirse. Los cerdos se ríen, pero no se llevan nada.',
    chizoTarde: 'Demasiado tarde… los cerdos ya se han ido. Solo quedan las huellas.',
    cadernoPagina: 'Página nueva en el Cuaderno (Perfil).',
    cadernoCompleto: 'Los cerdos ya no tienen papeles que perder.',
    cadernoPremio: '¡Cuaderno completo! +{rep} de Reputación.',
    // Derrota da ronda 1 com pista (2 por alvo; ver protegerMensagemDerrota()): narração, sem castigo.
    derrotaPista: {
      vinha: [
        'El montón de uvas resultó ser el cerdo. Huye riéndose, y el viñedo queda intacto.',
        'El disfraz era demasiado bueno. El cerdo se quedó con la pose, pero no se llevó ni un racimo.'
      ],
      adega: [
        'Seguiste el barril equivocado: era solo agua. Los cerdos se ríen, y el aguardiente queda intacto.',
        'El barril correcto cambió de sitio otra vez. Los cerdos fingen una inspección y se van con las manos vacías.'
      ],
      cave: [
        'La cerradura aguantó. El monóculo se empañó, y Fygmo II se retiró con dignidad.',
        'Tres cerrojos, un palillo roto, cero botellas. La Reserva duerme tranquila.'
      ],
      nevoeiro: [
        'En la niebla, todas las siluetas parecen cerdos. Esta vez lo eran, pero se fueron sin nada.',
        'Chizo se despertó, la niebla no. Los cerdos pasaron, tropezaron y desistieron.'
      ],
      trovoada: [
        'La tormenta trajo confusión, y los cerdos trajeron cestos vacíos. Se fueron empapados.',
        'Un relámpago, dos cerdos, ningún racimo. Fygmo jura que fue el trueno.'
      ]
    }
  },

  fr: {
    titulo: 'Protéger la Quinta',
    fechaduraSubtitulo: 'La Serrure de la Réserve Spéciale',
    disfarcesSubtitulo: 'Où se cachent les déguisements de raisin ?',
    disfarcesIntro: 'L’un des tas de raisins là-devant… n’a pas l’air très net.',
    monteLabel: 'Tas',
    chizoSubtitulo: 'Réveille Chizo à temps',
    chizoExplicacao: 'Les cochons approchent tout seuls. Réveille Chizo au bon moment : ni trop tôt, ni trop tard ! Touche quand tu entends les pas près de la porte.',
    chizoComecar: 'Commencer',
    iscoSubtitulo: 'Un appât pour les cochons ?',
    iscoPergunta: 'Le marc de raisin, c’est de la pâtée : j’en mets une poignée sur le chemin et je regarde qui vient. Dépense 1 marc.',
    iscoBotao: 'Mettre un appât (-1 marc)',
    iscoSem: 'Continuer sans appât',
    iscoFala: function (porco) { return porco ? 'L’appât a déjà attiré ' + porco + '. Il arrive.' : 'L’odeur du marc est déjà passée de groin en groin. Du monde arrive.'; },
    escutarSubtitulo: 'Écouter à la porte',
    escutarPergunta: 'Il y a du mouvement près de la porte de la Cave. Je colle l’oreille ?',
    escutarEncostar: 'Coller l’oreille',
    escutarEntrar: 'Entrer tout de suite',
    escutarFalas: [
      'Ouaf. Il y a quelqu’un. J’entends un monocle qui s’embue et un groin qui souffle : c’est Fygmo II, sans aucun doute.',
      'Chut. De l’autre côté de la porte, Fygmo II répète à voix basse une voix de visiteur : « bonsoir, je passais par hasard ». Même un chien n’y croirait pas.',
      'Des petits pas de quelqu’un qui croit que personne n’entend. Fygmo II devrait savoir que j’entends tout, même le monocle qu’on essuie sur la manche.'
    ],
    chizoBotao: 'Réveiller Chizo !',
    protegida: 'La Quinta est protégée !',
    naoCorreuBem: 'Cette fois, ça ne s’est pas bien passé…',
    jogarNovamente: 'Rejouer',
    tentarOutraVez: 'Réessayer',
    fechadura: [
      { situacao: 'Fygmo II retire son monocle et mesure la serrure de la Réserve Spéciale au millimètre, à la recherche du point faible.', opcoes: ['Remplacer la serrure par un cadenas renforcé', 'Laisser une lumière allumée et espérer qu’il abandonne', 'Crier « qui est là ? » dans le noir'], correta: 0 },
      { situacao: 'Un bruit de métal résonne dans la cave — Fygmo II essaie différents crochets dans la serrure.', opcoes: ['Aller dormir, ce n’est sûrement que le vent', 'Mettre un verrou supplémentaire à la porte', 'Ouvrir la porte pour voir qui c’est'], correta: 1 },
      { situacao: 'Fygmo, caché dans l’escalier de la cave, pointe ses jumelles et fait signe à Fygmo II d’avancer.', opcoes: ['Allumer d’un coup les lumières du chai', 'Attendre qu’il ouvre la porte pour le prendre la main dans le sac', 'Descendre doucement pour les surprendre'], correta: 0 },
      { situacao: 'Monocle sur l’œil, Fygmo II colle l’oreille à la serrure de la Réserve Spéciale pour écouter les rouages.', opcoes: ['Le distraire avec un seau qui tombe dans un grand fracas', 'Bloquer la porte avec une chaise, de l’intérieur', 'Ignorer : avec tous ces verrous, il n’entrera pas'], correta: 0 }
    ],
    fechaduraSubtituloSemCave: 'La Serrure du Chai',
    fechaduraSituacoesSemCave: [
      'Fygmo II retire son monocle et mesure la serrure du chai au millimètre, à la recherche du point faible.',
      'Un bruit de métal résonne dans le chai — Fygmo II essaie différents crochets dans la serrure.',
      'Fygmo, caché derrière les tonneaux du chai, pointe ses jumelles et fait signe à Fygmo II d’avancer.',
      'Monocle sur l’œil, Fygmo II colle l’oreille à la serrure du chai pour écouter les rouages.'
    ],
    fechaduraVitoriaSemCave: 'Fygmo II range son monocle avec toute la dignité possible et se retire par le vignoble. Le chai est sauf.',
    fechaduraVitoria: 'Fygmo II range son monocle avec toute la dignité possible et se retire par le vignoble. La Réserve Spéciale est sauve.',
    fechaduraDerrota: 'Trop tard… Fygmo II ouvre la serrure, trébuche sur un tonneau et s’enfuit sans rien emporter.',
    fechaduraReservaFygmo: 'Hmpf… la Réserve s’en est tirée. Mais on a déjà son odeur !',
    fechaduraReservaFygmo2: 'Ha ! Pour un groin… la Réserve Spéciale est toujours là. On reviendra !',
    fechaduraDerrotaGarrafa: 'Fygmo II s’enfuit les pattes vides. Ta Réserve {cor} reste en sécurité dans la Cave.',
    fechaduraReservaFygmoCor: 'Hmpf… ta Réserve {cor} s’en est tirée. Mais on a déjà son odeur !',
    fechaduraReservaFygmo2Cor: 'Ha ! Une Réserve {cor} comme ça, on ne la laisse pas filer. La prochaine fois, elle est à nous !',
    fechaduraReservaFygmoCobre: 'Hmpf… la Réserve Cuivre s’en est tirée. La plus foncée de la Cave… on l’aura quand même !',
    fechaduraReservaFygmo2Cobre: 'Ha ! La Réserve Cuivre est la plus rare de la Cave. La prochaine fois, elle est à nous !',
    disfarceVitoria: function (porco) { return 'Sous les feuilles, il y avait ' + porco + ', pris en flagrant délit en train de fuir avec la récolte !'; },
    disfarceDerrota: function (porco) { return 'Ce n’était que du vrai raisin… ' + porco + ' s’enfuit en riant, panier vide et fierté pleine.'; },
    chizoTurnos: [
      'Fygmo et Fygmo II approchent doucement du chai, cachés dans l’ombre…',
      'Fygmo fait signe à Fygmo II d’avancer encore un peu…',
      'On entend déjà leurs pas près de la porte du chai…',
      'Fygmo est déjà en train d’ouvrir la porte du chai !'
    ],
    chizoVitoria: 'Chizo se réveille à temps et aboie ! Fygmo et Fygmo II détalent, bredouilles.',
    chizoCedo: 'Fausse alerte : Chizo se rendort. Les cochons rigolent, mais n’emportent rien.',
    chizoTarde: 'Trop tard… les cochons sont déjà partis. Il ne reste que les traces de pas.',
    cadernoPagina: 'Nouvelle page dans le Cahier (Profil).',
    cadernoCompleto: 'Les cochons n’ont plus de papiers à perdre.',
    cadernoPremio: 'Cahier complet ! +{rep} de Réputation.',
    derrotaPista: {
      vinha: [
        'Finalement, le tas de raisins, c’était le cochon. Il s’enfuit en riant, et le vignoble reste intact.',
        'Le déguisement était trop bon. Le cochon a gardé la pose, mais n’a pas pris une grappe.'
      ],
      adega: [
        'Tu as suivi le mauvais tonneau : il n’y avait que de l’eau. Les cochons rigolent, et l’eau-de-vie reste intacte.',
        'Le bon tonneau a encore changé de place. Les cochons font semblant d’inspecter et repartent les mains vides.'
      ],
      cave: [
        'La serrure a tenu bon. Le monocle s’est embué, et Fygmo II s’est retiré avec dignité.',
        'Trois verrous, un cure-dent cassé, zéro bouteille. La Réserve dort tranquille.'
      ],
      nevoeiro: [
        'Dans le brouillard, toutes les silhouettes ressemblent à des cochons. Cette fois, c’en étaient vraiment, mais ils sont repartis bredouilles.',
        'Chizo s’est réveillé, pas le brouillard. Les cochons sont passés, ont trébuché et ont abandonné.'
      ],
      trovoada: [
        'L’orage a semé la pagaille, et les cochons n’ont apporté que des paniers vides. Ils sont repartis trempés.',
        'Un éclair, deux cochons, aucune grappe. Fygmo jure que c’est la faute du tonnerre.'
      ]
    }
  },

  de: {
    titulo: 'Die Quinta beschützen',
    fechaduraSubtitulo: 'Das Schloss der Sonderreserve',
    disfarcesSubtitulo: 'Wo verstecken sich die Traubenverkleidungen?',
    disfarcesIntro: 'Einer der Traubenhaufen dort vorne… sieht nicht ganz echt aus.',
    monteLabel: 'Haufen',
    chizoSubtitulo: 'Weck Chizo rechtzeitig',
    chizoExplicacao: 'Die Schweine nähern sich ganz von allein. Weck Chizo im richtigen Moment: nicht zu früh, nicht zu spät! Tipp, wenn Du die Schritte an der Tür hörst.',
    chizoComecar: 'Anfangen',
    iscoSubtitulo: 'Ein Köder für die Schweine?',
    iscoPergunta: 'Traubentrester ist Schweinefutter: Ich lege eine Handvoll auf den Weg und schaue, wer kommt. Verbrauche 1 Trester.',
    iscoBotao: 'Einen Köder auslegen (-1 Trester)',
    iscoSem: 'Ohne Köder weitermachen',
    iscoFala: function (porco) { return porco ? 'Der Köder hat schon ' + porco + ' angelockt. Er kommt.' : 'Der Geruch des Tresters ist schon von Schnauze zu Schnauze gegangen. Es kommt Besuch.'; },
    escutarSubtitulo: 'An der Tür lauschen',
    escutarPergunta: 'Vor der Tür des Kellers tut sich etwas. Soll ich das Ohr anlegen?',
    escutarEncostar: 'Das Ohr anlegen',
    escutarEntrar: 'Gleich hineingehen',
    escutarFalas: [
      'Wuff. Da ist jemand. Ich höre ein Monokel beschlagen und eine Schnauze schnaufen: Das ist Fygmo II, ganz sicher.',
      'Psst. Auf der anderen Seite der Tür übt Fygmo II leise die Stimme eines Besuchers: «Guten Abend, ich komme zufällig vorbei.» Nicht einmal ein Hund würde das glauben.',
      'Kleine Schritte von jemandem, der glaubt, niemand höre sie. Fygmo II sollte wissen, dass ich alles höre, sogar das Monokel, das am Ärmel geputzt wird.'
    ],
    chizoBotao: 'Chizo wecken!',
    protegida: 'Die Quinta ist beschützt!',
    naoCorreuBem: 'Diesmal ist es nicht gut gelaufen…',
    jogarNovamente: 'Nochmal spielen',
    tentarOutraVez: 'Noch einmal versuchen',
    fechadura: [
      { situacao: 'Fygmo II nimmt sein Monokel ab und vermisst das Schloss der Sonderreserve auf den Millimeter, auf der Suche nach der Schwachstelle.', opcoes: ['Das Schloss durch ein verstärktes Vorhängeschloss ersetzen', 'Ein Licht brennen lassen und hoffen, dass er aufgibt', '«Wer ist da?» in die Dunkelheit rufen'], correta: 0 },
      { situacao: 'Ein Metallgeräusch hallt durch den Keller — Fygmo II probiert verschiedene Dietriche im Schloss aus.', opcoes: ['Schlafen gehen, das ist bestimmt nur der Wind', 'Einen zusätzlichen Riegel an der Tür anbringen', 'Die Tür öffnen, um zu sehen, wer es ist'], correta: 1 },
      { situacao: 'Fygmo, im Treppenhaus des Kellers versteckt, richtet sein Fernglas aus und winkt Fygmo II weiter.', opcoes: ['Alle Lichter der Kellerei auf einmal einschalten', 'Warten, bis er die Tür öffnet, um ihn auf frischer Tat zu ertappen', 'Leise hinuntergehen, um sie zu überraschen'], correta: 0 },
      { situacao: 'Das Monokel im Auge, legt Fygmo II das Ohr ans Schloss der Sonderreserve, um das Räderwerk zu belauschen.', opcoes: ['Ihn mit einem Eimer ablenken, der mit großem Krach umfällt', 'Die Tür von innen mit einem Stuhl blockieren', 'Ignorieren: Bei so vielen Riegeln kommt er nicht hinein'], correta: 0 }
    ],
    fechaduraSubtituloSemCave: 'Das Schloss der Kellerei',
    fechaduraSituacoesSemCave: [
      'Fygmo II nimmt sein Monokel ab und vermisst das Schloss der Kellerei auf den Millimeter, auf der Suche nach der Schwachstelle.',
      'Ein Metallgeräusch hallt durch die Kellerei — Fygmo II probiert verschiedene Dietriche im Schloss aus.',
      'Fygmo, hinter den Fässern der Kellerei versteckt, richtet sein Fernglas aus und winkt Fygmo II weiter.',
      'Das Monokel im Auge, legt Fygmo II das Ohr ans Schloss der Kellerei, um das Räderwerk zu belauschen.'
    ],
    fechaduraVitoriaSemCave: 'Fygmo II steckt sein Monokel mit aller möglichen Würde ein und zieht sich durch den Weinberg zurück. Die Kellerei ist sicher.',
    fechaduraVitoria: 'Fygmo II steckt sein Monokel mit aller möglichen Würde ein und zieht sich durch den Weinberg zurück. Die Sonderreserve ist gerettet.',
    fechaduraDerrota: 'Zu spät… Fygmo II öffnet das Schloss, stolpert über ein Fass und flieht, ohne etwas mitzunehmen.',
    fechaduraReservaFygmo: 'Hmpf… die Reserve ist davongekommen. Aber ihren Duft haben wir schon in der Nase!',
    fechaduraReservaFygmo2: 'Ha! Für eine Schnauze… die Sonderreserve ist immer noch da. Wir kommen wieder!',
    fechaduraDerrotaGarrafa: 'Fygmo II flieht mit leeren Pfoten. Deine Reserve {cor} bleibt sicher im Keller.',
    fechaduraReservaFygmoCor: 'Hmpf… Deine Reserve {cor} ist davongekommen. Aber ihren Duft haben wir schon in der Nase!',
    fechaduraReservaFygmo2Cor: 'Ha! Eine Reserve {cor} wie diese lässt man nicht entwischen. Beim nächsten Mal gehört sie uns!',
    fechaduraReservaFygmoCobre: 'Hmpf… die Reserve Kupfer ist davongekommen. Die dunkelste im Keller… wir kriegen sie trotzdem!',
    fechaduraReservaFygmo2Cobre: 'Ha! Die Reserve Kupfer ist die seltenste im Keller. Beim nächsten Mal gehört sie uns!',
    disfarceVitoria: function (porco) { return 'Unter den Blättern steckte ' + porco + ', auf frischer Tat ertappt, wie er mit der Ernte floh!'; },
    disfarceDerrota: function (porco) { return 'Das waren nur echte Trauben… ' + porco + ' rennt lachend davon, mit leerem Korb und vollem Stolz.'; },
    chizoTurnos: [
      'Fygmo und Fygmo II nähern sich leise der Kellerei, im Schatten versteckt…',
      'Fygmo winkt Fygmo II, noch ein Stück weiterzugehen…',
      'Man hört schon ihre Schritte an der Tür der Kellerei…',
      'Fygmo öffnet schon die Tür der Kellerei!'
    ],
    chizoVitoria: 'Chizo wacht rechtzeitig auf und bellt! Fygmo und Fygmo II rennen mit leeren Händen davon.',
    chizoCedo: 'Fehlalarm: Chizo schläft wieder ein. Die Schweine lachen, nehmen aber nichts mit.',
    chizoTarde: 'Zu spät… die Schweine sind schon weg. Es bleiben nur die Fußspuren.',
    cadernoPagina: 'Neue Seite im Notizbuch (Profil).',
    cadernoCompleto: 'Die Schweine haben keine Papiere mehr zu verlieren.',
    cadernoPremio: 'Notizbuch vollständig! +{rep} Ansehen.',
    derrotaPista: {
      vinha: [
        'Der Traubenhaufen war am Ende das Schwein. Es rennt lachend davon, und der Weinberg bleibt unversehrt.',
        'Die Verkleidung war zu gut. Das Schwein hat die Pose gehalten, aber keine einzige Traube genommen.'
      ],
      adega: [
        'Du bist dem falschen Fass gefolgt: Es war nur Wasser darin. Die Schweine lachen, und der Branntwein bleibt unberührt.',
        'Das richtige Fass hat wieder den Platz gewechselt. Die Schweine tun so, als würden sie inspizieren, und ziehen mit leeren Händen ab.'
      ],
      cave: [
        'Das Schloss hat gehalten. Das Monokel ist beschlagen, und Fygmo II hat sich würdevoll zurückgezogen.',
        'Drei Riegel, ein abgebrochener Zahnstocher, null Flaschen. Die Reserve schläft ruhig.'
      ],
      nevoeiro: [
        'Im Nebel sehen alle Silhouetten wie Schweine aus. Diesmal waren es wirklich welche, aber sie zogen mit leeren Händen ab.',
        'Chizo ist aufgewacht, der Nebel nicht. Die Schweine kamen vorbei, stolperten und gaben auf.'
      ],
      trovoada: [
        'Das Gewitter hat Chaos gestiftet, und die Schweine hatten nur leere Körbe dabei. Sie zogen klatschnass ab.',
        'Ein Blitz, zwei Schweine, keine Traube. Fygmo schwört, der Donner sei schuld.'
      ]
    }
  },
  it: {
    titulo: 'Proteggere la Quinta',
    fechaduraSubtitulo: 'La serratura della Riserva Speciale',
    disfarcesSubtitulo: 'Dove si nascondono i travestimenti d’uva?',
    disfarcesIntro: 'Uno dei mucchi d’uva là davanti… non sembra proprio vero.',
    monteLabel: 'Mucchio',
    chizoSubtitulo: 'Sveglia Chizo in tempo',
    chizoExplicacao: 'I maiali si avvicinano da soli. Sveglia Chizo al momento giusto: né troppo presto, né troppo tardi! Tocca quando senti i passi vicino alla porta.',
    chizoComecar: 'Comincia',
    iscoSubtitulo: 'Un’esca per i maiali?',
    iscoPergunta: 'La vinaccia è mangime: ne metto una manciata sul sentiero e vedo chi arriva. Costa 1 vinaccia.',
    iscoBotao: 'Metti l’esca (-1 vinaccia)',
    iscoSem: 'Vai avanti senza esca',
    iscoFala: function (porco) { return porco ? 'L’esca ha già chiamato ' + porco + '. Sta arrivando.' : 'L’odore della vinaccia è già passato di muso in muso. Sta arrivando qualcuno.'; },
    escutarSubtitulo: 'Ascoltare alla porta',
    escutarPergunta: 'C’è movimento vicino alla porta della Cella. Appoggio l’orecchio?',
    escutarEncostar: 'Appoggiare l’orecchio',
    escutarEntrar: 'Entrare subito',
    escutarFalas: [
      'Wuf. C’è qualcuno. Sento un monocolo che si appanna e un muso che sbuffa: è Fygmo II, di sicuro.',
      'Shh. Dall’altra parte della porta, Fygmo II prova a bassa voce una voce da visitatore: «Buonasera, passavo di qui per caso». Non convincerebbe nemmeno un cane.',
      'Passettini di chi pensa che nessuno senta. Fygmo II dovrebbe sapere che io sento tutto, perfino il monocolo pulito con la manica.'
    ],
    chizoBotao: 'Sveglia Chizo!',
    protegida: 'La Quinta è protetta!',
    naoCorreuBem: 'Stavolta non è andata bene…',
    jogarNovamente: 'Gioca di nuovo',
    tentarOutraVez: 'Riprova',
    fechadura: [
      { situacao: 'Fygmo II si toglie il monocolo e misura la serratura della Riserva Speciale al millimetro, in cerca del punto debole.', opcoes: ['Sostituire la serratura con un lucchetto rinforzato', 'Lasciare una luce accesa e sperare che rinunci', 'Gridare «chi è là?» al buio'], correta: 0 },
      { situacao: 'Un rumore di metallo risuona nella cella — Fygmo II sta provando grimaldelli diversi nella serratura.', opcoes: ['Andare a dormire: sarà solo il vento', 'Mettere un chiavistello in più alla porta', 'Aprire la porta per vedere chi è'], correta: 1 },
      { situacao: 'Fygmo, nascosto sulle scale della cella, punta il binocolo e fa segno a Fygmo II di avanzare.', opcoes: ['Accendere di colpo le luci della cantina', 'Aspettare che apra la porta per coglierlo con le mani nel sacco', 'Scendere piano per prenderli di sorpresa'], correta: 0 },
      { situacao: 'Con il monocolo ben fisso, Fygmo II appoggia l’orecchio alla serratura della Riserva Speciale per ascoltare gli ingranaggi.', opcoes: ['Distrarlo con un secchio che cade facendo un gran fracasso', 'Bloccare la porta con una sedia, da dentro', 'Ignorarlo: con tanti chiavistelli, non entra'], correta: 0 }
    ],
    fechaduraSubtituloSemCave: 'La serratura della cantina',
    fechaduraSituacoesSemCave: [
      'Fygmo II si toglie il monocolo e misura la serratura della cantina al millimetro, in cerca del punto debole.',
      'Un rumore di metallo risuona nella cantina — Fygmo II sta provando grimaldelli diversi nella serratura.',
      'Fygmo, nascosto dietro le botti della cantina, punta il binocolo e fa segno a Fygmo II di avanzare.',
      'Con il monocolo ben fisso, Fygmo II appoggia l’orecchio alla serratura della cantina per ascoltare gli ingranaggi.'
    ],
    fechaduraVitoriaSemCave: 'Fygmo II ripone il monocolo con tutta la dignità possibile e si ritira attraverso il vigneto. La cantina è al sicuro.',
    fechaduraVitoria: 'Fygmo II ripone il monocolo con tutta la dignità possibile e si ritira attraverso il vigneto. La Riserva Speciale è al sicuro.',
    fechaduraDerrota: 'Troppo tardi… Fygmo II apre la serratura, inciampa in una botte e scappa senza portare via nulla.',
    fechaduraReservaFygmo: 'Hmpf… la Riserva si è salvata. Ma ne sentiamo già il profumo!',
    fechaduraReservaFygmo2: 'Ah! Per un soffio… la Riserva Speciale è ancora lì. Torneremo!',
    fechaduraDerrotaGarrafa: 'Fygmo II scappa a zampe vuote. La tua Riserva di colore {cor} resta al sicuro nella Cella.',
    fechaduraReservaFygmoCor: 'Hmpf… la tua Riserva di colore {cor} si è salvata. Ma ne sentiamo già il profumo!',
    fechaduraReservaFygmo2Cor: 'Ah! Una Riserva di colore {cor} così non si lascia scappare. La prossima volta è nostra!',
    fechaduraReservaFygmoCobre: 'Hmpf… la Riserva Rame si è salvata. La più scura della Cella… la prenderemo lo stesso!',
    fechaduraReservaFygmo2Cobre: 'Ah! La Riserva Rame è la più rara della Cella. La prossima volta è nostra!',
    disfarceVitoria: function (porco) { return 'Sotto le foglie c’era ' + porco + ', colto in flagrante mentre cercava di scappare con il raccolto!'; },
    disfarceDerrota: function (porco) { return 'Era solo uva vera… ' + porco + ' scappa ridendo, con il cesto vuoto e l’orgoglio pieno.'; },
    chizoTurnos: [
      'Fygmo e Fygmo II si avvicinano piano alla cantina, nascosti tra le ombre…',
      'Fygmo fa segno a Fygmo II di avanzare ancora un po’…',
      'Si sentono già i loro passi vicino alla porta della cantina…',
      'Fygmo sta già aprendo la porta della cantina!'
    ],
    chizoVitoria: 'Chizo si sveglia in tempo e abbaia! Fygmo e Fygmo II scappano di corsa, a mani vuote.',
    chizoCedo: 'Falso allarme: Chizo si riaddormenta. I maiali ridono, ma non portano via nulla.',
    chizoTarde: 'Troppo tardi… i maiali se ne sono già andati. Sono rimaste solo le impronte.',
    cadernoPagina: 'Nuova pagina nel Quaderno (Profilo).',
    cadernoCompleto: 'I maiali non hanno più fogli da perdere.',
    cadernoPremio: 'Quaderno completo! +{rep} di Reputazione.',
    derrotaPista: {
      vinha: [
        'Alla fine il mucchio d’uva era il maiale. Scappa ridendo, e il vigneto resta intatto.',
        'Il travestimento era troppo buono. Il maiale ha tenuto la posa, ma non ha portato via un solo grappolo.'
      ],
      adega: [
        'Hai seguito la botte sbagliata: c’era solo acqua. I maiali ridono, e l’acquavite resta intatta.',
        'La botte giusta ha cambiato di nuovo posto. I maiali fingono un’ispezione e se ne vanno a mani vuote.'
      ],
      cave: [
        'La serratura ha retto. Il monocolo si è appannato, e Fygmo II si è ritirato con dignità.',
        'Tre chiavistelli, uno stuzzicadenti spezzato, zero bottiglie. La Riserva dorme tranquilla.'
      ],
      nevoeiro: [
        'Nella nebbia tutte le sagome sembrano maiali. Stavolta lo erano davvero, ma se ne sono andati senza niente.',
        'Chizo si è svegliato, la nebbia no. I maiali sono passati, sono inciampati e si sono arresi.'
      ],
      trovoada: [
        'Il temporale ha portato confusione, e i maiali hanno portato cesti vuoti. Se ne sono andati bagnati fradici.',
        'Un lampo, due maiali, nessun grappolo. Fygmo giura che è stato il tuono.'
      ]
    }
  },
  uk: {
    titulo: 'Захищати Quinta',
    fechaduraSubtitulo: 'Замок Особливого Резерву',
    disfarcesSubtitulo: 'Де ховаються виноградні маскування?',
    disfarcesIntro: 'Одна з купок винограду попереду… якась вона не така.',
    monteLabel: 'Купка',
    chizoSubtitulo: 'Розбуди Chizo вчасно',
    chizoExplicacao: 'Свині підкрадаються самі. Розбуди Chizo в слушну мить: не зарано й не запізно! Торкнися, коли почуєш кроки біля дверей.',
    chizoComecar: 'Почати',
    iscoSubtitulo: 'Принада для свиней?',
    iscoPergunta: 'Виноградні вичавки — це корм: кладу жменю на стежку й дивлюся, хто прийде. Коштує 1 вичавки.',
    iscoBotao: 'Покласти принаду (-1 вичавки)',
    iscoSem: 'Далі без принади',
    iscoFala: function (porco) { return porco ? 'Принада вже кличе: ' + porco + '. Ось-ось буде тут.' : 'Запах вичавок уже передається від рильця до рильця. Хтось іде.'; },
    escutarSubtitulo: 'Послухати під дверима',
    escutarPergunta: 'Біля дверей Льоху якийсь рух. Прикласти вухо?',
    escutarEncostar: 'Прикласти вухо',
    escutarEntrar: 'Увійти одразу',
    escutarFalas: [
      'Гав. Там хтось є. Чую, як запотіває монокль і сопе рильце: це точно Fygmo II.',
      'Тс-с. По той бік дверей Fygmo II стиха репетирує голос гостя: «Добрий вечір, я просто проходив повз». Не переконав би навіть собаку.',
      'Дрібні кроки того, хто думає, що його ніхто не чує. Fygmo II мав би знати, що я чую все, навіть як монокль протирають рукавом.'
    ],
    chizoBotao: 'Розбудити Chizo!',
    protegida: 'Quinta захищено!',
    naoCorreuBem: 'Цього разу не вийшло…',
    jogarNovamente: 'Грати Знову',
    tentarOutraVez: 'Спробувати Ще Раз',
    fechadura: [
      { situacao: 'Fygmo II знімає монокль і з точністю до міліметра вимірює замок Особливого Резерву, шукаючи слабке місце.', opcoes: ['Замінити замок посиленим навісним замком', 'Залишити світло й чекати, що він здасться', 'Крикнути в темряву «хто там?»'], correta: 0 },
      { situacao: 'У льоху лунає металевий брязкіт: Fygmo II пробує в замку різні відмички.', opcoes: ['Піти спати, це, мабуть, лише вітер', 'Поставити на двері ще один засув', 'Відчинити двері й подивитися, хто там'], correta: 1 },
      { situacao: 'Fygmo, сховавшись на сходах льоху, наводить бінокль і дає знак Fygmo II наступати.', opcoes: ['Раптом увімкнути світло у винарні', 'Почекати, доки він відчинить двері, щоб спіймати його на гарячому', 'Тихо спуститися й заскочити їх зненацька'], correta: 0 },
      { situacao: 'З моноклем на оці Fygmo II прикладає вухо до замка Особливого Резерву, щоб почути механізм.', opcoes: ['Відволікти його відром, що з гуркотом падає', 'Підперти двері стільцем зсередини', 'Не зважати: крізь стільки засувів він не пролізе'], correta: 0 }
    ],
    // Sem a Cave de Reserva aberta (ver caveReservaAberta() em js/garrafa.js) a Fechadura fala da adega.
    fechaduraSubtituloSemCave: 'Замок Винарні',
    fechaduraSituacoesSemCave: [
      'Fygmo II знімає монокль і з точністю до міліметра вимірює замок винарні, шукаючи слабке місце.',
      'У винарні лунає металевий брязкіт: Fygmo II пробує в замку різні відмички.',
      'Fygmo, сховавшись за бочками винарні, наводить бінокль і дає знак Fygmo II наступати.',
      'З моноклем на оці Fygmo II прикладає вухо до замка винарні, щоб почути механізм.'
    ],
    fechaduraVitoriaSemCave: 'Fygmo II ховає монокль з усією можливою гідністю й відступає через виноградник. Винарня в безпеці.',
    fechaduraVitoria: 'Fygmo II ховає монокль з усією можливою гідністю й відступає через виноградник. Особливий Резерв у безпеці.',
    fechaduraDerrota: 'Запізно… Fygmo II відмикає замок, спотикається об бочку й тікає ні з чим.',
    fechaduraReservaFygmo: 'Гм… Резерв уцілів. Але ми вже чуємо його запах!',
    fechaduraReservaFygmo2: 'Ха! На волосинку… Особливий Резерв іще там. Ми повернемося!',
    fechaduraDerrotaGarrafa: 'Fygmo II тікає з порожніми ратицями. Твій Резерв кольору {cor} і далі в безпеці в Льоху.',
    fechaduraReservaFygmoCor: 'Гм… твій Резерв кольору {cor} уцілів. Але ми вже чуємо його запах!',
    fechaduraReservaFygmo2Cor: 'Ха! Такий Резерв кольору {cor} не можна проґавити. Наступного разу він наш!',
    fechaduraReservaFygmoCobre: 'Гм… Мідний Резерв уцілів. Найтемніший у Льоху… ми ще до нього доберемося!',
    fechaduraReservaFygmo2Cobre: 'Ха! Мідний Резерв — найрідкісніший у Льоху. Наступного разу він наш!',
    disfarceVitoria: function (porco) { return 'Під листям ховається ' + porco + ': спіймано на гарячому зі спробою втекти з урожаєм!'; },
    disfarceDerrota: function (porco) { return 'Це був справжній виноград… ' + porco + ' тікає зі сміхом: кошик порожній, зате гордості повно.'; },
    chizoTurnos: [
      'Fygmo і Fygmo II повільно підкрадаються до винарні, ховаючись у тінях…',
      'Fygmo дає знак Fygmo II підійти ще трохи ближче…',
      'Уже чути їхні кроки біля дверей винарні…',
      'Fygmo вже відчиняє двері винарні!'
    ],
    chizoVitoria: 'Chizo вчасно прокидається й гавкає! Fygmo і Fygmo II тікають щодуху з порожніми руками.',
    chizoCedo: 'Хибна тривога: Chizo знову засинає. Свині сміються, але нічого не забирають.',
    chizoTarde: 'Запізно… свиней уже й слід прохолов. Лишилися тільки сліди.',
    cadernoPagina: 'Нова сторінка в Зошиті (Профіль).',
    cadernoCompleto: 'У свиней уже немає сторінок, які можна загубити.',
    cadernoPremio: 'Зошит заповнено! +{rep} Репутації.',
    // Derrota da ronda 1 com pista (2 por alvo; ver protegerMensagemDerrota()): narração, sem castigo.
    derrotaPista: {
      vinha: [
        'Виявляється, купка винограду і була свинею. Вона тікає зі сміхом, а виноградник цілий.',
        'Маскування було аж надто добре. Свиня зберегла позу, але не забрала жодного грона.'
      ],
      adega: [
        'Не та бочка: у ній лише вода. Свині сміються, а спирт цілий.',
        'Потрібна бочка знову змінює місце. Свині вдають перевірку й ідуть з порожніми руками.'
      ],
      cave: [
        'Замок витримує. Монокль запотіває, і Fygmo II з гідністю відступає.',
        'Три засуви, одна зламана зубочистка, нуль пляшок. Резерв спокійно спить.'
      ],
      nevoeiro: [
        'У тумані всі тіні схожі на свиней. Цього разу це справді вони, але йдуть ні з чим.',
        'Chizo прокидається, а туман ні. Свині проходять, спотикаються й здаються.'
      ],
      trovoada: [
        'Гроза приносить метушню, а свині — порожні кошики. Ідуть геть мокрі до нитки.',
        'Одна блискавка, дві свині, жодного грона. Fygmo клянеться, що це був грім.'
      ]
    }
  },
  ind: {
    titulo: 'Lindungi Quinta',
    fechaduraSubtitulo: 'Kunci Simpanan Istimewa',
    disfarcesSubtitulo: 'Di mana penyamaran buah anggur bersembunyi?',
    disfarcesIntro: 'Salah satu tumpukan buah anggur di depan sana… kelihatannya ada yang aneh.',
    monteLabel: 'Tumpukan',
    chizoSubtitulo: 'Bangunkan Chizo tepat waktu',
    chizoExplicacao: 'Para babi mendekat sendiri. Bangunkan Chizo di saat yang tepat: jangan terlalu cepat, jangan terlalu lambat! Ketuk saat kamu mendengar langkah di dekat pintu.',
    chizoComecar: 'Mulai',
    iscoSubtitulo: 'Umpan untuk para babi?',
    iscoPergunta: 'Ampas anggur itu pakan ternak: aku taruh segenggam di jalan dan lihat siapa yang datang. Memakai 1 ampas anggur.',
    iscoBotao: 'Pasang umpan (-1 ampas anggur)',
    iscoSem: 'Lanjut tanpa umpan',
    iscoFala: function (porco) { return porco ? 'Umpannya sudah memanggil ' + porco + '. Sebentar lagi datang.' : 'Bau ampas anggur sudah menyebar dari moncong ke moncong. Ada yang datang.'; },
    escutarSubtitulo: 'Menguping di pintu',
    escutarPergunta: 'Ada gerakan di dekat pintu Ruang Bawah Tanah. Tempelkan telinga?',
    escutarEncostar: 'Tempelkan telinga',
    escutarEntrar: 'Langsung masuk',
    escutarFalas: [
      'Guk. Ada seseorang di sana. Aku dengar monokel berembun dan moncong mendengus: pasti Fygmo II.',
      'Ssst. Di balik pintu, Fygmo II pelan-pelan berlatih suara tamu: «selamat malam, cuma kebetulan lewat». Anjing pun tidak percaya.',
      'Langkah kecil dari yang mengira tidak ada yang mendengar. Fygmo II seharusnya tahu aku mendengar semuanya, bahkan monokel yang dilap dengan lengan baju.'
    ],
    chizoBotao: 'Bangunkan Chizo!',
    protegida: 'Quinta aman!',
    naoCorreuBem: 'Kali ini kurang berhasil...',
    jogarNovamente: 'Main Lagi',
    tentarOutraVez: 'Coba Lagi',
    fechadura: [
      { situacao: 'Fygmo II melepas monokelnya dan mengukur kunci Simpanan Istimewa sampai ke milimeter, mencari titik lemahnya.', opcoes: ['Mengganti kunci dengan gembok yang lebih kuat', 'Membiarkan lampu menyala dan menunggu dia menyerah', 'Berteriak «siapa di sana?» dalam gelap'], correta: 0 },
      { situacao: 'Bunyi logam bergema di ruang bawah tanah — Fygmo II sedang mencoba berbagai kunci palsu di lubang kunci.', opcoes: ['Pergi tidur, pasti cuma angin', 'Memasang palang tambahan di pintu', 'Membuka pintu untuk melihat siapa itu'], correta: 1 },
      { situacao: 'Fygmo, bersembunyi di tangga ruang bawah tanah, mengarahkan teropongnya dan memberi isyarat kepada Fygmo II untuk maju.', opcoes: ['Tiba-tiba menyalakan lampu kilang anggur', 'Menunggu sampai dia membuka pintu supaya tertangkap basah', 'Turun pelan-pelan untuk mengejutkan mereka'], correta: 0 },
      { situacao: 'Dengan monokel terpasang, Fygmo II menempelkan telinga ke kunci Simpanan Istimewa untuk mendengar roda giginya.', opcoes: ['Mengalihkan perhatiannya dengan ember yang jatuh berisik', 'Mengganjal pintu dengan kursi dari dalam', 'Biarkan saja: dengan palang sebanyak itu, dia tidak akan masuk'], correta: 0 }
    ],
    fechaduraSubtituloSemCave: 'Kunci Kilang Anggur',
    fechaduraSituacoesSemCave: [
      'Fygmo II melepas monokelnya dan mengukur kunci kilang anggur sampai ke milimeter, mencari titik lemahnya.',
      'Bunyi logam bergema di kilang anggur — Fygmo II sedang mencoba berbagai kunci palsu di lubang kunci.',
      'Fygmo, bersembunyi di balik tong-tong kilang anggur, mengarahkan teropongnya dan memberi isyarat kepada Fygmo II untuk maju.',
      'Dengan monokel terpasang, Fygmo II menempelkan telinga ke kunci kilang anggur untuk mendengar roda giginya.'
    ],
    fechaduraVitoriaSemCave: 'Fygmo II menyimpan monokelnya dengan sisa martabat yang ada dan mundur lewat kebun anggur. Kilang anggur aman.',
    fechaduraVitoria: 'Fygmo II menyimpan monokelnya dengan sisa martabat yang ada dan mundur lewat kebun anggur. Simpanan Istimewa aman.',
    fechaduraDerrota: 'Terlambat… Fygmo II membuka kuncinya, tersandung tong, lalu kabur tanpa membawa apa-apa.',
    fechaduraReservaFygmo: 'Hmpf… Simpanannya selamat. Tapi kami sudah mencium baunya!',
    fechaduraReservaFygmo2: 'Ha! Nyaris saja… Simpanan Istimewa masih di sana. Kami akan kembali!',
    fechaduraDerrotaGarrafa: 'Fygmo II kabur dengan tangan hampa. Simpanan {cor}-mu tetap aman di Ruang Bawah Tanah.',
    fechaduraReservaFygmoCor: 'Hmpf… Simpanan {cor}-mu selamat. Tapi kami sudah mencium baunya!',
    fechaduraReservaFygmo2Cor: 'Ha! Simpanan {cor} seperti ini sayang kalau disia-siakan. Lain kali jadi milik kami!',
    fechaduraReservaFygmoCobre: 'Hmpf… Simpanan Tembaga selamat. Yang paling gelap di Ruang Bawah Tanah… nanti kami datang lagi!',
    fechaduraReservaFygmo2Cobre: 'Ha! Simpanan Tembaga itu yang paling langka di Ruang Bawah Tanah. Lain kali jadi milik kami!',
    disfarceVitoria: function (porco) { return 'Di bawah dedaunan ada ' + porco + ', tertangkap basah sedang mencoba kabur membawa hasil panen!'; },
    disfarceDerrota: function (porco) { return 'Itu buah anggur sungguhan… ' + porco + ' kabur sambil tertawa, keranjangnya kosong tapi bangganya penuh.'; },
    chizoTurnos: [
      'Fygmo dan Fygmo II mendekati kilang anggur pelan-pelan, bersembunyi di antara bayang-bayang...',
      'Fygmo memberi isyarat kepada Fygmo II untuk maju sedikit lagi...',
      'Langkah mereka sudah terdengar di dekat pintu kilang anggur...',
      'Fygmo sudah membuka pintu kilang anggur!'
    ],
    chizoVitoria: 'Chizo bangun tepat waktu dan menggonggong! Fygmo dan Fygmo II lari tunggang langgang dengan tangan kosong.',
    chizoCedo: 'Alarm palsu: Chizo tidur lagi. Para babi tertawa, tapi tidak membawa apa-apa.',
    chizoTarde: 'Terlambat… para babi sudah pergi. Yang tersisa cuma jejak kaki.',
    cadernoPagina: 'Halaman baru di Buku Catatan (Profil).',
    cadernoCompleto: 'Para babi sudah tidak punya kertas lagi untuk dijatuhkan.',
    cadernoPremio: 'Buku Catatan lengkap! +{rep} Reputasi.',
    derrotaPista: {
      vinha: [
        'Ternyata tumpukan buah anggur itu babinya. Dia kabur sambil tertawa, dan kebun anggur tetap utuh.',
        'Penyamarannya terlalu bagus. Babinya tetap berpose, tapi tidak membawa satu tandan pun.'
      ],
      adega: [
        'Kamu mengikuti tong yang salah: isinya cuma air. Para babi tertawa, dan brendinya tetap utuh.',
        'Tong yang benar pindah tempat lagi. Para babi pura-pura memeriksa dan pergi dengan tangan kosong.'
      ],
      cave: [
        'Kuncinya bertahan. Monokelnya berembun, dan Fygmo II mundur dengan penuh martabat.',
        'Tiga palang, satu tusuk gigi patah, nol botol. Simpanan tidur nyenyak.'
      ],
      nevoeiro: [
        'Dalam kabut, semua bayangan tampak seperti babi. Kali ini memang babi, tapi mereka pergi tanpa apa-apa.',
        'Chizo bangun, kabutnya tidak. Para babi lewat, tersandung, lalu menyerah.'
      ],
      trovoada: [
        'Badai petir membawa kekacauan, dan para babi membawa keranjang kosong. Mereka pergi basah kuyup.',
        'Satu kilat, dua babi, nol tandan. Fygmo bersumpah itu gara-gara guntur.'
      ]
    }
  },
  ar: {
    titulo: 'حماية المزرعة',
    fechaduraSubtitulo: 'قفل المخزون الخاص',
    disfarcesSubtitulo: 'أين تختبئ أقنعة العنب؟',
    disfarcesIntro: 'إحدى أكوام العنب هناك في الأمام... لا تبدو طبيعية تماما.',
    monteLabel: 'كومة',
    chizoSubtitulo: 'إيقاظ Chizo في الوقت المناسب',
    chizoExplicacao: 'الخنزيران يقتربان وحدهما. المطلوب إيقاظ Chizo في اللحظة المناسبة: لا مبكرا جدا ولا متأخرا جدا! اللمس عند سماع الخطوات قرب الباب.',
    chizoComecar: 'البدء',
    iscoSubtitulo: 'طعم للخنزيرين؟',
    iscoPergunta: 'تفل العنب علف: أضع حفنة منه في الطريق وأرى من يأتي. يستهلك 1 تفل.',
    iscoBotao: 'وضع الطعم (-1 تفل)',
    iscoSem: 'المتابعة بلا طعم',
    iscoFala: function (porco) { return porco ? 'الطعم جذب ' + porco + '. إنه قادم.' : 'رائحة التفل انتقلت من خطم إلى خطم. هناك من هو قادم.'; },
    escutarSubtitulo: 'التنصت عند الباب',
    escutarPergunta: 'هناك حركة قرب باب القبو. هل أقرب أذني؟',
    escutarEncostar: 'تقريب الأذن',
    escutarEntrar: 'الدخول فورا',
    escutarFalas: [
      'هاو. هناك أحد ما. أسمع مونوكلا يتغبش وخطما يشخر: إنه Fygmo II، بلا شك.',
      'صه. خلف الباب يتمرن Fygmo II بصوت خافت على صوت زائر: «مساء الخير، كنت مارا من هنا فقط». لا يقنع حتى كلبا.',
      'خطوات صغيرة لمن يظن أن لا أحد يسمع. كان على Fygmo II أن يعرف أنني أسمع كل شيء، حتى المونوكل وهو يمسح بالكم.'
    ],
    chizoBotao: 'إيقاظ Chizo!',
    protegida: 'المزرعة في أمان!',
    naoCorreuBem: 'لم تجر الأمور جيدا هذه المرة...',
    jogarNovamente: 'اللعب من جديد',
    tentarOutraVez: 'المحاولة مرة أخرى',
    fechadura: [
      { situacao: 'يخلع Fygmo II المونوكل ويقيس قفل المخزون الخاص بالمليمتر، باحثا عن نقطة الضعف.', opcoes: ['تبديل القفل بقفل معزز', 'ترك ضوء مشتعل وانتظار أن ييأس', 'الصراخ "من هناك؟" في الظلام'], correta: 0 },
      { situacao: 'صوت معدن يتردد في القبو — Fygmo II يجرب مفاتيح مزيفة مختلفة في القفل.', opcoes: ['الذهاب إلى النوم، لعلها الريح فقط', 'وضع مزلاج إضافي على الباب', 'فتح الباب لمعرفة من هناك'], correta: 1 },
      { situacao: 'Fygmo، مختبئا على درج القبو، يوجه منظاره ويشير إلى Fygmo II بالتقدم.', opcoes: ['إشعال أضواء دار النبيذ فجأة', 'انتظار أن يفتح الباب للإمساك به متلبسا', 'النزول ببطء لمفاجأتهما'], correta: 0 },
      { situacao: 'والمونوكل على عينه، يقرب Fygmo II أذنه من قفل المخزون الخاص ليسمع التروس.', opcoes: ['إلهاؤه بدلو يسقط بضجة', 'تثبيت الباب بكرسي من الداخل', 'التجاهل: مع كل هذه المزاليج لن يدخل'], correta: 0 }
    ],
    fechaduraSubtituloSemCave: 'قفل دار النبيذ',
    fechaduraSituacoesSemCave: [
      'يخلع Fygmo II المونوكل ويقيس قفل دار النبيذ بالمليمتر، باحثا عن نقطة الضعف.',
      'صوت معدن يتردد في دار النبيذ — Fygmo II يجرب مفاتيح مزيفة مختلفة في القفل.',
      'Fygmo، مختبئا خلف براميل دار النبيذ، يوجه منظاره ويشير إلى Fygmo II بالتقدم.',
      'والمونوكل على عينه، يقرب Fygmo II أذنه من قفل دار النبيذ ليسمع التروس.'
    ],
    fechaduraVitoriaSemCave: 'يعيد Fygmo II المونوكل إلى جيبه بما تبقى من كرامة وينسحب عبر الكرم. دار النبيذ في أمان.',
    fechaduraVitoria: 'يعيد Fygmo II المونوكل إلى جيبه بما تبقى من كرامة وينسحب عبر الكرم. المخزون الخاص في أمان.',
    fechaduraDerrota: 'فات الأوان… يفتح Fygmo II القفل، ويتعثر ببرميل، ويهرب دون أن يأخذ شيئا.',
    fechaduraReservaFygmo: 'همف… نجا المخزون. لكننا شممنا رائحته!',
    fechaduraReservaFygmo2: 'ها! بفارق خطم… المخزون الخاص ما زال هناك. سنعود!',
    fechaduraDerrotaGarrafa: 'يهرب Fygmo II خالي الحوافر. مخزونك {cor} ما زال في أمان في القبو.',
    fechaduraReservaFygmoCor: 'همف… نجا مخزونك {cor}. لكننا شممنا رائحته!',
    fechaduraReservaFygmo2Cor: 'ها! مخزون {cor} كهذا لا يفرط فيه. في المرة القادمة سيكون لنا!',
    fechaduraReservaFygmoCobre: 'همف… نجا المخزون النحاسي. الأغمق في القبو… سنصل إليه يوما!',
    fechaduraReservaFygmo2Cobre: 'ها! المخزون النحاسي هو الأندر في القبو. في المرة القادمة سيكون لنا!',
    disfarceVitoria: function (porco) { return 'تحت الأوراق كان ' + porco + '، وقد ضبط متلبسا وهو يحاول الهرب بالمحصول!'; },
    disfarceDerrota: function (porco) { return 'كان عنبا حقيقيا فقط… يهرب ' + porco + ' ضاحكا، بسلة فارغة وكبرياء ممتلئ.'; },
    chizoTurnos: [
      'Fygmo وFygmo II يقتربان ببطء من دار النبيذ، مختبئين بين الظلال...',
      'Fygmo يشير إلى Fygmo II ليتقدما قليلا بعد...',
      'صارت خطواتهما تسمع قرب باب دار النبيذ...',
      'Fygmo يفتح باب دار النبيذ الآن!'
    ],
    chizoVitoria: 'يستيقظ Chizo في الوقت المناسب وينبح! يهرب Fygmo وFygmo II راكضين، خاليي الوفاض.',
    chizoCedo: 'إنذار كاذب: يعود Chizo إلى النوم. يضحك الخنزيران، لكنهما لا يأخذان شيئا.',
    chizoTarde: 'فات الأوان… ذهب الخنزيران. لم يبق إلا آثار الأقدام.',
    cadernoPagina: 'صفحة جديدة في الدفتر (الملف الشخصي).',
    cadernoCompleto: 'لم يعد لدى الخنزيرين أوراق ليفقداها.',
    cadernoPremio: 'اكتمل الدفتر! +{rep} سمعة.',
    derrotaPista: {
      vinha: [
        'تبين أن كومة العنب هي الخنزير. يهرب ضاحكا، ويبقى الكرم سليما.',
        'كان القناع متقنا أكثر من اللازم. احتفظ الخنزير بالوقفة، لكنه لم يأخذ عنقودا واحدا.'
      ],
      adega: [
        'كانت المتابعة للبرميل الخطأ: فيه ماء فقط. يضحك الخنزيران، ويبقى العرق سليما.',
        'البرميل الصحيح غير مكانه مرة أخرى. يتظاهر الخنزيران بالتفتيش ويخرجان خاليي الأيدي.'
      ],
      cave: [
        'صمد القفل. تغبش المونوكل، وانسحب Fygmo II بكرامة.',
        'ثلاثة مزاليج، وعود أسنان مكسور، وصفر زجاجات. المخزون ينام مطمئنا.'
      ],
      nevoeiro: [
        'في الضباب كل الأشباح تبدو خنازير. هذه المرة كانت كذلك فعلا، لكنها ذهبت بلا شيء.',
        'استيقظ Chizo، أما الضباب فلا. مر الخنزيران وتعثرا ثم استسلما.'
      ],
      trovoada: [
        'جلبت العاصفة الرعدية الفوضى، وجلب الخنزيران سلالا فارغة. ذهبا مبللين.',
        'برق واحد، خنزيران، ولا عنقود. يقسم Fygmo أن الرعد هو السبب.'
      ]
    }
  },
  ru: {
    titulo: 'Защитить Усадьбу',
    fechaduraSubtitulo: 'Замок Особого резерва',
    disfarcesSubtitulo: 'Где прячется маскировка под виноград?',
    disfarcesIntro: 'Одна из куч винограда впереди... выглядит как-то подозрительно.',
    monteLabel: 'Куча',
    chizoSubtitulo: 'Разбуди Chizo вовремя',
    chizoExplicacao: 'Свиньи подходят сами. Разбуди Chizo в нужный момент: не слишком рано и не слишком поздно! Нажми, когда услышишь шаги у двери.',
    chizoComecar: 'Начать',
    iscoSubtitulo: 'Приманка для свиней?',
    iscoPergunta: 'Виноградные выжимки годятся на корм: положу горсть на дорожке и посмотрю, кто придёт. Тратится 1 порция выжимок.',
    iscoBotao: 'Положить приманку (-1 порция выжимок)',
    iscoSem: 'Продолжить без приманки',
    iscoFala: function (porco) { return porco ? 'Приманка сработала: ' + porco + ' уже идёт сюда.' : 'Запах выжимок уже передаётся от пятачка к пятачку. Кто-то идёт.'; },
    escutarSubtitulo: 'Подслушать у двери',
    escutarPergunta: 'У двери Погреба какое-то движение. Приложить ухо?',
    escutarEncostar: 'Приложить ухо',
    escutarEntrar: 'Сразу войти',
    escutarFalas: [
      'Гав. Там кто-то есть. Слышу, как запотевает монокль и сопит пятачок: это точно Fygmo II.',
      'Тсс. За дверью Fygmo II тихонько репетирует голос гостя: «добрый вечер, я просто проходил мимо». Не убедит даже собаку.',
      'Шажки того, кто думает, что его никто не слышит. Fygmo II пора бы знать, что я слышу всё, даже как монокль протирают рукавом.'
    ],
    chizoBotao: 'Разбудить Chizo!',
    protegida: 'Усадьба под защитой!',
    naoCorreuBem: 'На этот раз не получилось...',
    jogarNovamente: 'Играть снова',
    tentarOutraVez: 'Попробовать ещё раз',
    fechadura: [
      { situacao: 'Fygmo II снимает монокль и с точностью до миллиметра измеряет замок Особого резерва в поисках слабого места.', opcoes: ['Заменить замок на усиленный навесной', 'Оставить свет включённым и ждать, пока он сдастся', 'Крикнуть в темноту «кто там?»'], correta: 0 },
      { situacao: 'В погребе раздаётся звон металла — Fygmo II пробует в замке разные отмычки.', opcoes: ['Пойти спать: наверное, это просто ветер', 'Поставить на дверь ещё один засов', 'Открыть дверь и посмотреть, кто там'], correta: 1 },
      { situacao: 'Fygmo, спрятавшись на лестнице погреба, наводит бинокль и подаёт Fygmo II знак идти вперёд.', opcoes: ['Внезапно включить свет в винодельне', 'Дождаться, пока он откроет дверь, чтобы поймать его с поличным', 'Тихо спуститься, чтобы застать их врасплох'], correta: 0 },
      { situacao: 'С моноклем в глазу Fygmo II прикладывает ухо к замку Особого резерва, чтобы услышать механизм.', opcoes: ['Отвлечь его ведром, которое с грохотом падает', 'Подпереть дверь стулом изнутри', 'Не обращать внимания: с таким количеством засовов он не войдёт'], correta: 0 }
    ],
    fechaduraSubtituloSemCave: 'Замок Винодельни',
    fechaduraSituacoesSemCave: [
      'Fygmo II снимает монокль и с точностью до миллиметра измеряет замок винодельни в поисках слабого места.',
      'В винодельне раздаётся звон металла — Fygmo II пробует в замке разные отмычки.',
      'Fygmo, спрятавшись за бочками винодельни, наводит бинокль и подаёт Fygmo II знак идти вперёд.',
      'С моноклем в глазу Fygmo II прикладывает ухо к замку винодельни, чтобы услышать механизм.'
    ],
    fechaduraVitoriaSemCave: 'Fygmo II убирает монокль с остатками достоинства и уходит через виноградник. Винодельня в безопасности.',
    fechaduraVitoria: 'Fygmo II убирает монокль с остатками достоинства и уходит через виноградник. Особый резерв в безопасности.',
    fechaduraDerrota: 'Слишком поздно… Fygmo II открывает замок, спотыкается о бочку и убегает ни с чем.',
    fechaduraReservaFygmo: 'Хмпф… Резерв уцелел. Но мы уже учуяли его запах!',
    fechaduraReservaFygmo2: 'Ха! Не хватило самой малости… Особый резерв всё ещё на месте. Мы вернёмся!',
    fechaduraDerrotaGarrafa: 'Fygmo II убегает с пустыми копытами. Твоё {cor} из Резерва по-прежнему в безопасности в Погребе.',
    fechaduraReservaFygmoCor: 'Хмпф… твоё {cor} из Резерва уцелело. Но мы уже учуяли его запах!',
    fechaduraReservaFygmo2Cor: 'Ха! Такое {cor} из Резерва грех упускать. В следующий раз оно будет наше!',
    fechaduraReservaFygmoCobre: 'Хмпф… Медное из Резерва уцелело. Самое тёмное в Погребе… мы ещё до него доберёмся!',
    fechaduraReservaFygmo2Cobre: 'Ха! Медного в Погребе меньше всего. В следующий раз оно будет наше!',
    disfarceVitoria: function (porco) { return 'Под листьями прятался ' + porco + ': пойман с поличным, когда пытался сбежать с урожаем!'; },
    disfarceDerrota: function (porco) { return 'Это был просто настоящий виноград… ' + porco + ' убегает со смехом: корзина пустая, зато гордости полно.'; },
    chizoTurnos: [
      'Fygmo и Fygmo II медленно подкрадываются к винодельне, прячась в тени...',
      'Fygmo подаёт Fygmo II знак подойти ещё немного ближе...',
      'У двери винодельни уже слышны их шаги...',
      'Fygmo уже открывает дверь винодельни!'
    ],
    chizoVitoria: 'Chizo вовремя просыпается и лает! Fygmo и Fygmo II убегают со всех ног ни с чем.',
    chizoCedo: 'Ложная тревога: Chizo снова засыпает. Свиньи смеются, но ничего не уносят.',
    chizoTarde: 'Слишком поздно… свиньи уже ушли. Остались только следы.',
    cadernoPagina: 'Новая страница в Тетради (Профиль).',
    cadernoCompleto: 'У свиней больше нет бумажек, которые можно потерять.',
    cadernoPremio: 'Тетрадь собрана! +{rep} к репутации.',
    derrotaPista: {
      vinha: [
        'Оказывается, куча винограда и была свиньёй. Она убегает со смехом, а виноградник цел.',
        'Маскировка была слишком хороша. Свинья осталась при своей позе, но не унесла ни одной грозди.'
      ],
      adega: [
        'Не та бочка: в ней была только вода. Свиньи смеются, а спирт цел.',
        'Нужная бочка снова переехала. Свиньи изображают проверку и уходят с пустыми руками.'
      ],
      cave: [
        'Замок выдержал. Монокль запотел, и Fygmo II с достоинством удалился.',
        'Три засова, одна сломанная зубочистка, ноль бутылок. Резерв спит спокойно.'
      ],
      nevoeiro: [
        'В тумане любая тень похожа на свинью. На этот раз это и правда были свиньи, но ушли они ни с чем.',
        'Chizo проснулся, а туман нет. Свиньи прошли, споткнулись и сдались.'
      ],
      trovoada: [
        'Гроза принесла суматоху, а свиньи принесли пустые корзины. Ушли они мокрыми.',
        'Одна молния, две свиньи, ни одной грозди. Fygmo клянётся, что виноват гром.'
      ]
    }
  },

  hi: {
    titulo: 'फ़ार्म की रखवाली',
    fechaduraSubtitulo: 'ख़ास रिज़र्व का ताला',
    disfarcesSubtitulo: 'अंगूरों के भेस में कौन छिपा है?',
    disfarcesIntro: 'आगे अंगूरों के ढेरों में से एक... कुछ ठीक नहीं लग रहा।',
    monteLabel: 'ढेर',
    chizoSubtitulo: 'Chizo को समय पर जगाइए',
    chizoExplicacao: 'सूअर अपने-आप पास आ रहे हैं। Chizo को सही पल पर जगाइए: न बहुत जल्दी, न बहुत देर से! दरवाज़े के पास क़दमों की आहट सुनते ही दबाइए।',
    chizoComecar: 'शुरू कीजिए',
    iscoSubtitulo: 'सूअरों के लिए चारा?',
    iscoPergunta: 'अंगूर की खोई जानवरों का चारा है: रास्ते पर एक मुट्ठी रखकर देखता हूँ कि कौन आता है। 1 खोई ख़र्च होती है।',
    iscoBotao: 'चारा रखिए (-1 खोई)',
    iscoSem: 'बिना चारे के आगे बढ़िए',
    iscoFala: function (porco) { return porco ? 'चारे ने ' + porco + ' को बुला लिया है। वह आ रहा है।' : 'खोई की गंध एक थूथन से दूसरी थूथन तक पहुँच गई है। कोई आ रहा है।'; },
    escutarSubtitulo: 'दरवाज़े पर कान लगाना',
    escutarPergunta: 'तहख़ाने के दरवाज़े के पास कुछ हलचल है। कान लगाऊँ?',
    escutarEncostar: 'कान लगाइए',
    escutarEntrar: 'सीधे अंदर जाइए',
    escutarFalas: [
      'भौं। अंदर कोई है। मुझे मोनोकल पर भाप जमने और एक थूथन के सूँ-सूँ करने की आवाज़ सुनाई दे रही है: पक्का Fygmo II है।',
      'श्श। दरवाज़े के उस पार Fygmo II धीमी आवाज़ में मेहमान वाली आवाज़ का अभ्यास कर रहा है: «नमस्ते, मैं बस यहाँ से गुज़र रहा था»। एक कुत्ते को भी यक़ीन नहीं होगा।',
      'छोटे-छोटे क़दम, ऐसे किसी के जो सोचता है कि कोई नहीं सुन रहा। Fygmo II को पता होना चाहिए कि मैं सब सुनता हूँ, आस्तीन से मोनोकल पोंछने की आवाज़ भी।'
    ],
    chizoBotao: 'Chizo को जगाइए!',
    protegida: 'फ़ार्म सुरक्षित है!',
    naoCorreuBem: 'इस बार बात नहीं बनी...',
    jogarNovamente: 'फिर से खेलिए',
    tentarOutraVez: 'एक बार और कोशिश कीजिए',
    fechadura: [
      { situacao: 'Fygmo II मोनोकल उतारता है और कमज़ोर जगह ढूँढ़ते हुए ख़ास रिज़र्व के ताले को मिलीमीटर-मिलीमीटर नापता है।', opcoes: ['ताले की जगह एक मज़बूत पैडलॉक लगाइए', 'बत्ती जलती छोड़ दीजिए और उसके हार मानने का इंतज़ार कीजिए', 'अँधेरे में चिल्लाइए «कौन है?»'], correta: 0 },
      { situacao: 'तहख़ाने में धातु की खनक गूँजती है — Fygmo II ताले पर अलग-अलग नक़ली चाबियाँ आज़मा रहा है।', opcoes: ['सोने चलिए, शायद बस हवा होगी', 'दरवाज़े पर एक और कुंडी लगाइए', 'दरवाज़ा खोलकर देखिए कि कौन है'], correta: 1 },
      { situacao: 'तहख़ाने की सीढ़ियों पर छिपा Fygmo दूरबीन तानकर Fygmo II को आगे बढ़ने का इशारा करता है।', opcoes: ['अचानक वाइनरी की बत्तियाँ जला दीजिए', 'उसके दरवाज़ा खोलने का इंतज़ार कीजिए, ताकि उसे रंगे हाथों पकड़ा जाए', 'चुपके से नीचे उतरकर उन्हें अचानक पकड़िए'], correta: 0 },
      { situacao: 'मोनोकल लगाए Fygmo II ख़ास रिज़र्व के ताले से कान सटाकर उसके पुर्ज़ों की आवाज़ सुनता है।', opcoes: ['ज़ोर से गिरती बाल्टी की आवाज़ से उसका ध्यान भटकाइए', 'अंदर से कुर्सी अड़ाकर दरवाज़ा रोकिए', 'अनदेखा कीजिए: इतनी कुंडियों के रहते वह अंदर नहीं आ सकता'], correta: 0 }
    ],
    fechaduraSubtituloSemCave: 'वाइनरी का ताला',
    fechaduraSituacoesSemCave: [
      'Fygmo II मोनोकल उतारता है और कमज़ोर जगह ढूँढ़ते हुए वाइनरी के ताले को मिलीमीटर-मिलीमीटर नापता है।',
      'वाइनरी में धातु की खनक गूँजती है — Fygmo II ताले पर अलग-अलग नक़ली चाबियाँ आज़मा रहा है।',
      'वाइनरी के पीपों के पीछे छिपा Fygmo दूरबीन तानकर Fygmo II को आगे बढ़ने का इशारा करता है।',
      'मोनोकल लगाए Fygmo II वाइनरी के ताले से कान सटाकर उसके पुर्ज़ों की आवाज़ सुनता है।'
    ],
    fechaduraVitoriaSemCave: 'जितनी इज़्ज़त बची है, उसके साथ Fygmo II मोनोकल रख लेता है और अंगूर-बाग़ के रास्ते लौट जाता है। वाइनरी सुरक्षित है।',
    fechaduraVitoria: 'जितनी इज़्ज़त बची है, उसके साथ Fygmo II मोनोकल रख लेता है और अंगूर-बाग़ के रास्ते लौट जाता है। ख़ास रिज़र्व सुरक्षित है।',
    fechaduraDerrota: 'बहुत देर हो गई… Fygmo II ताला खोल लेता है, एक पीपे से टकराकर लड़खड़ाता है और कुछ लिए बिना भाग जाता है।',
    fechaduraReservaFygmo: 'हुँह… रिज़र्व बच गया। पर हमने उसकी गंध सूँघ ली है!',
    fechaduraReservaFygmo2: 'हा! बस बाल-बाल… ख़ास रिज़र्व अब भी वहीं है। हम लौटेंगे!',
    fechaduraDerrotaGarrafa: 'Fygmo II ख़ाली खुरों भाग जाता है। आपका {cor} रिज़र्व तहख़ाने में अब भी सुरक्षित है।',
    fechaduraReservaFygmoCor: 'हुँह… आपका {cor} रिज़र्व बच गया। पर हमने उसकी गंध सूँघ ली है!',
    fechaduraReservaFygmo2Cor: 'हा! ऐसा {cor} रिज़र्व बेकार नहीं जाना चाहिए। अगली बार यह हमारा होगा!',
    fechaduraReservaFygmoCobre: 'हुँह… ताँबई रिज़र्व बच गया। तहख़ाने का सबसे गहरा… हम उस तक भी पहुँचेंगे!',
    fechaduraReservaFygmo2Cobre: 'हा! ताँबई रिज़र्व तहख़ाने में सबसे दुर्लभ है। अगली बार यह हमारा होगा!',
    disfarceVitoria: function (porco) { return 'पत्तों के नीचे ' + porco + ' था, जो फ़सल लेकर भागने की कोशिश में रंगे हाथों पकड़ा गया!'; },
    disfarceDerrota: function (porco) { return 'वह तो असली अंगूर था… ' + porco + ' हँसता हुआ भाग जाता है: टोकरी ख़ाली, पर घमंड भरा हुआ।'; },
    chizoTurnos: [
      'Fygmo और Fygmo II परछाइयों में छिपते हुए धीरे-धीरे वाइनरी की ओर बढ़ते हैं...',
      'Fygmo इशारा करता है कि Fygmo II थोड़ा और आगे बढ़े...',
      'वाइनरी के दरवाज़े के पास उनके क़दमों की आहट सुनाई देने लगी है...',
      'Fygmo वाइनरी का दरवाज़ा खोल रहा है!'
    ],
    chizoVitoria: 'Chizo समय पर जागकर भौंकता है! Fygmo और Fygmo II ख़ाली हाथ भाग खड़े होते हैं।',
    chizoCedo: 'झूठा अलार्म: Chizo फिर सो जाता है। सूअर हँसते हैं, पर कुछ नहीं ले जाते।',
    chizoTarde: 'बहुत देर हो गई… सूअर जा चुके हैं। बस पैरों के निशान बचे हैं।',
    cadernoPagina: 'कॉपी में नया पन्ना (प्रोफ़ाइल)।',
    cadernoCompleto: 'सूअरों के पास अब खोने को कोई काग़ज़ नहीं बचा।',
    cadernoPremio: 'कॉपी पूरी हुई! प्रतिष्ठा +{rep}।',
    derrotaPista: {
      vinha: [
        'पता चला कि अंगूरों का ढेर ही सूअर था। वह हँसता हुआ भाग जाता है, और अंगूर-बाग़ सही-सलामत है।',
        'भेस कुछ ज़्यादा ही अच्छा था। सूअर का अंदाज़ तो रह गया, पर एक भी गुच्छा नहीं गया।'
      ],
      adega: [
        'नज़र ग़लत पीपे पर रही: उसमें बस पानी था। सूअर हँसते हैं, और ब्रांडी सही-सलामत है।',
        'सही पीपे की जगह फिर बदल गई। सूअर जाँच का नाटक करते हैं और ख़ाली हाथ निकल जाते हैं।'
      ],
      cave: [
        'ताला टिका रहा। मोनोकल पर भाप जम गई, और Fygmo II इज़्ज़त से पीछे हट गया।',
        'तीन कुंडियाँ, एक टूटी तीली, शून्य बोतलें। रिज़र्व चैन से सो रहा है।'
      ],
      nevoeiro: [
        'कोहरे में हर साया सूअर लगता है। इस बार सच में सूअर थे, पर ख़ाली हाथ चले गए।',
        'Chizo जाग गया, कोहरा नहीं। सूअर आए, लड़खड़ाए और हार मान गए।'
      ],
      trovoada: [
        'तूफ़ान गड़बड़ी लाया, और सूअर ख़ाली टोकरियाँ। वे भीगते हुए चले गए।',
        'एक बिजली, दो सूअर, एक भी गुच्छा नहीं। Fygmo क़सम खाता है कि ग़लती गरज की थी।'
      ]
    }
  }
};

function pStr() {
  return typeof juntarComReserva === 'function' ? juntarComReserva(PROTEGER_STRINGS, currentLang) : (PROTEGER_STRINGS[currentLang] || PROTEGER_STRINGS.pt);
}

// Fundo de cada momento do Proteger.
const PROTEGER_FUNDOS = {
  // 'contain' em vez do corte normal ao centro: nesta foto o YoshiCat e
  // o porco ficam nas pontas, e um corte ao centro quase não os mostra
  // (ver definirFundo() em js/main.js). Já era assim antes do Bocado 1.
  disfarces: { src: 'assets/ecras/apontar_esquerda.jpg', size: 'contain' },
  fechadura: { src: 'assets/ecras/adega_juntos.jpg', pos: 'right top' },
  chizo: { src: 'assets/ecras/chizo_vinha.jpg' }
};
const PROTEGER_FUNDO_VITORIA = 'assets/ecras/yoshi_cat_festejar_vitoria.jpg';
// Seguir o barril (pista Adega): a foto do YoshiCat na adega a deitar o aguardente (a mesma da história do nível 5).
const PROTEGER_FUNDO_BARRIL = 'assets/vinha/barril.jpg';
// Derrota: o Chizo e os Disfarces têm a sua própria imagem; a Fechadura e o
// Seguir o barril partilham a de sempre.
const PROTEGER_FUNDO_DERROTA = 'assets/ecras/yoshi_cat_cruzados_derrota_3.jpg';
const PROTEGER_FUNDO_DERROTA_CHIZO = 'assets/ecras/chizo_lenco.jpg';
// Disfarces: a vinha estragada pela chuva (paisagem 1104x973 com o gato em baixo à direita, por isso 'right center':
// num ecrã de telemóvel em pé a foto fica cortada dos lados e assim ficam à vista o gato e a tabuleta).
const PROTEGER_FUNDO_DERROTA_DISFARCES = { src: 'assets/ecras/derrota.jpg', pos: 'right center' };

// Guarda qual foi o último estilo jogado, só para showResultProteger()
// saber que imagem de derrota mostrar.
let ultimoTipoProteger = null;

// -----------------------------------------------------------------
// ESTAÇÕES DO ANO (Parte C): não há um mecanismo de "hoje não há
// ataque" — cada vez que se entra em Proteger aparece sempre um dos
// 3 jogos. Por isso a estação muda antes é QUAL jogo é mais provável:
//   Inverno: sem uvas maduras, os porcos vão sempre à Fechadura da
//            reserva (só há isso para roubar).
//   Verão e Outono: uvas maduras, os jogos das uvas (Disfarces e
//            Chizo) ficam bem mais prováveis do que a Fechadura.
//   Primavera: ainda não há uvas que valham a pena, a Fechadura fica
//            mais provável e os jogos das uvas menos.
// -----------------------------------------------------------------
const PESOS_PROTEGER_POR_ESTACAO = {
  inverno: { fechadura: 1, disfarces: 0, chizo: 0 },
  primavera: { fechadura: 0.5, disfarces: 0.25, chizo: 0.25 },
  verao: { fechadura: 0.15, disfarces: 0.425, chizo: 0.425 },
  outono: { fechadura: 0.15, disfarces: 0.425, chizo: 0.425 }
};

// -----------------------------------------------------------------
// GARRAFA ESCURA NA FECHADURA (só visual e narrativo, nada é gravado):
// com a Cave de Reserva aberta e a garrafa que mais descansou com 3 dias ou
// mais (Âmbar ou Cobre), a Fechadura aparece mais vezes, mostra essa garrafa
// no cartão do topo e as falas dos porcos nomeiam a cor. Perder nunca tira nada.
// Para testar: ?garrafaescura=3 (Âmbar) ou ?garrafaescura=4 (Cobre) força só a
// apresentação, sem tocar no estado nem no histórico. Funciona com ?estacao=.
// As funções de garrafa.js (carrega a seguir) só são usadas quando existem.
// -----------------------------------------------------------------
const PROTEGER_GARRAFA_ESCURA_DIAS = 3;

function garrafaEscuraForcadaNoEndereco() {
  let valor = null;
  try { valor = new URLSearchParams(location.search).get('garrafaescura'); } catch (e) { return null; }
  const n = Number(valor);
  return (valor !== null && (n === 3 || n === 4)) ? n : null;
}

// A garrafa escura do jogador ({ imagem, nomeKey, dias }) ou null.
function garrafaEscuraProteger() {
  if (typeof garrafaPorDias !== 'function') return null;
  let dias = garrafaEscuraForcadaNoEndereco();
  if (dias === null) {
    if (typeof caveReservaAberta !== 'function' || !caveReservaAberta()) return null;
    if (typeof garrafaQueMaisDescansou !== 'function') return null;
    dias = garrafaQueMaisDescansou();
  }
  if (typeof dias !== 'number' || !isFinite(dias) || dias < PROTEGER_GARRAFA_ESCURA_DIAS) return null;
  return garrafaPorDias(dias);
}

// Miniatura + legenda ("Âmbar · 3 dias") para o cartão do topo; vazio sem garrafa
// escura. A foto só entra na página quando a Fechadura abre (nada pré-carregado).
function garrafaEscuraMiniaturaHtml() {
  const g = garrafaEscuraProteger();
  if (!g || typeof garrafaLegenda !== 'function') return '';
  return '<div class="proteger-garrafa">' +
    '<img class="proteger-garrafa-foto" src="' + g.imagem + '" alt="">' +
    '<span class="proteger-garrafa-nome">' + garrafaLegenda(g) + '</span>' +
  '</div>';
}

function corDaGarrafaEscura(g) {
  return t(g.nomeKey);
}

// Com uma garrafa escura (Âmbar ou Cobre, ver garrafaEscuraProteger() abaixo)
// a Fechadura sai pelo menos com este peso (no inverno continua 1); os outros
// dois jogos repartem o resto na mesma proporção que já tinham.
const PROTEGER_PESO_FECHADURA_COM_GARRAFA = 0.45;

// Função pura: pesos dos 3 jogos numa estação, com ou sem garrafa escura.
function pesosProtegerPara(estacao, temGarrafaEscura) {
  const base = PESOS_PROTEGER_POR_ESTACAO[estacao];
  if (!temGarrafaEscura) return base;
  const fechadura = Math.max(base.fechadura, PROTEGER_PESO_FECHADURA_COM_GARRAFA);
  const outros = base.disfarces + base.chizo;
  if (fechadura === base.fechadura || outros <= 0) return base;
  const escala = (1 - fechadura) / outros;
  return { fechadura: fechadura, disfarces: base.disfarces * escala, chizo: base.chizo * escala };
}

// A pista do dia (js/assaltos.js) decide o minijogo só na 1.ª ronda de cada
// visita (as rondas extra do tempo mantêm o sorteio).
// Índice da pista de hoje: com ?pista= no endereço é 0; senão só depois da meia
// taça de hoje (índice = feitas - 1). null = sem pista. Só lê: não grava nada.
function protegerPistaIndice() {
  try {
    if (typeof assaltosAlvoForcadoNoEndereco === 'function' && assaltosAlvoForcadoNoEndereco()) return 0;
    const feitas = typeof rondaChizoFeitasHoje === 'function' ? rondaChizoFeitasHoje() : 0;
    return feitas >= 1 ? Math.min(feitas, 2) - 1 : null;
  } catch (e) { return null; }
}

// Isco desta visita, só em memória (ver protegerIscoResponder()): em modo de teste
// (?pista=) nunca se grava nem se gasta nada.
let protegerIscoTeste = false;      // "Pôr isco" tocado em modo de teste
let protegerIscoPendente = null;    // índice da pista à espera da resposta, ou null
let protegerIscoNaRonda = false;    // a ronda atual é a 1.ª e tem isco posto
let protegerPorcoIsco = null;       // 'Fygmo' | 'Fygmo2' | null: o porco chamado pelo isco
// Caderno dos Fygmos (js/caderno.js): alvo, isco e índice da pista, CAPTURADOS na
// ronda 1 (tipoProtegerPelaPista() repõe protegerIscoNaRonda e protegerPorcoIsco a
// cada ronda, por isso finishProteger() não os podia ler já nas rondas extra).
// null = sem pista com minijogo. Gasta-se uma vez (protegerDarPaginaCaderno()).
let protegerCaderno = null;         // { alvo, indice, isco, teste } | null
let protegerCadernoFala = '';       // 'pagina' | 'completo' | 'paginaPremio' | 'completoPremio' | '': fala da vitória desta visita

function protegerEmModoTeste() {
  return typeof assaltosAlvoForcadoNoEndereco === 'function' && !!assaltosAlvoForcadoNoEndereco();
}

// Há isco para a pista de hoje (posto agora em teste, ou gravado em state.proteger.isco)?
function protegerIscoPostoAgora(indice) {
  if (protegerEmModoTeste()) return protegerIscoTeste;
  return !!iscoAlvoFixado(state.proteger && state.proteger.isco, diaLisboaDeHoje(), indice);
}

// Devolve 'fechadura' | 'disfarces' | 'chizo' | 'barril' ou null (= sorteio de hoje).
// Precedência do alvo: ?pista= > isco fixado > cálculo ao vivo (alvoParaProteger).
function tipoProtegerPelaPista() {
  protegerIscoNaRonda = false;
  protegerPorcoIsco = null;
  try {
    if (protegerRondaAtual !== 1) return null;
    protegerCaderno = null;
    if (typeof alvoParaProteger !== 'function' || typeof tipoDeProtegerPelaPista !== 'function') return null;
    const indice = protegerPistaIndice();
    if (indice === null) return null;
    const alvo = alvoParaProteger(indice, state.proteger && state.proteger.isco, diaLisboaDeHoje());
    if (protegerIscoPostoAgora(indice)) {
      protegerIscoNaRonda = true;
      protegerPorcoIsco = porcoDoAlvo(alvo);
    }
    const tipo = tipoDeProtegerPelaPista(alvo);
    if (tipo !== null) protegerCaderno = { alvo: alvo, indice: indice, isco: protegerIscoNaRonda, teste: protegerEmModoTeste() };
    return (tipo === 'fechadura' || tipo === 'disfarces' || tipo === 'chizo' || tipo === 'barril') ? tipo : null;
  } catch (e) { return null; }
}

// Primeira fala da ronda: com isco, o balão nomeia o porco chamado antes da
// fala de sempre (só texto).
function protegerFalaInicio(texto) {
  if (protegerIscoNaRonda) mostrarFalas([pStr().iscoFala(protegerPorcoIsco && typeof nomeVisivelPersonagem === 'function' ? nomeVisivelPersonagem(protegerPorcoIsco) : protegerPorcoIsco), texto], 'YoshiCat');
  else atualizarDialogo(texto, 'YoshiCat');
}

// Passo "Pôr isco?" antes da 1.ª ronda de cada visita: só com pista que tenha
// minijogo, com bagaço e sem registo para este dia e este índice. Nada se gasta até se tocar numa pílula.
// Devolve o índice da pista a perguntar, ou null (não se pergunta).
function protegerIscoPerguntarAgora() {
  try {
    if (typeof iscoPerguntar !== 'function') return null;
    const indice = protegerPistaIndice();
    if (indice === null) return null;
    const bagaco = state.adega && state.adega.bagaco;
    const isco = protegerEmModoTeste() ? null : (state.proteger && state.proteger.isco);
    if (!iscoPerguntar(isco, diaLisboaDeHoje(), indice, bagaco)) return null;
    // Só se pergunta quando a pista leva a um minijogo (cave, vinha, nevoeiro,
    // trovoada, adega); com um alvo desconhecido a ronda segue sem passo.
    const alvo = alvoParaProteger(indice, isco, diaLisboaDeHoje());
    return tipoDeProtegerPelaPista(alvo) !== null ? indice : null;
  } catch (e) { return null; }
}

function renderIscoPergunta(indice) {
  protegerIscoPendente = indice;
  const S = pStr();
  const container = document.getElementById('proteger-container');
  container.innerHTML =
    protegerTopcardHtml(S, S.iscoSubtitulo, '<p class="mini-sub">' + t('adega.recursoBagaco') + ' ' + state.adega.bagaco + '</p>') +
    '<div class="action-panel"><div class="choice-stack">' +
      '<button type="button" class="btn-choice" onclick="protegerIscoResponder(true)">' + S.iscoBotao + '</button>' +
      '<button type="button" class="btn-choice" onclick="protegerIscoResponder(false)">' + S.iscoSem + '</button>' +
    '</div></div>';
  definirFundo('foto', PROTEGER_FUNDOS.chizo.src, PROTEGER_FUNDOS.chizo.pos);
  atualizarDialogo(S.iscoPergunta, 'YoshiCat');
}

// "Pôr isco": 1 bagaço e o registo { dia, indice, alvo } no MESMO saveState.
// "Seguir sem isco": registo com alvo null (não volta a perguntar). Nunca gasta
// duas vezes. Em modo de teste (?pista=) não grava nem gasta nada.
function protegerIscoResponder(poe) {
  const indice = protegerIscoPendente;
  if (indice === null) return; // já respondido (toque duplo)
  protegerIscoPendente = null;
  if (protegerEmModoTeste()) {
    protegerIscoTeste = !!poe;
  } else {
    const hoje = diaLisboaDeHoje();
    if (!iscoDoDia(state.proteger.isco, hoje, indice)) {
      const poeMesmo = !!poe && state.adega.bagaco >= 1;
      if (poeMesmo) state.adega.bagaco -= 1;
      state.proteger.isco = { dia: hoje, indice: indice, alvo: poeMesmo ? alvoDosPorcosDoDia(indice) : null };
      saveState(state);
    }
  }
  iniciarRondaProteger();
}

// -----------------------------------------------------------------
// ESCUTAR À PORTA DA CAVE: passo antes do isco e da Fechadura, só na 1.ª ronda da visita
// e só quando o alvo do dia é a Cave (a mesma pista que leva à Fechadura). "Encostar o ouvido"
// toca os passos e a porta (só com o "Som" do Perfil ligado) e mostra uma fala do Chizo, 1 de 3
// escolhida pelo dia de Lisboa; "Entrar já" segue sem som nem texto. Só atmosfera: sem
// Reputação, Gotas, custo, prémio, estado ou nuvem, e a fala nunca diz qual é a opção certa.
// -----------------------------------------------------------------
const PROTEGER_FUNDO_ESCUTAR = 'assets/ecras/cave_de_inverno.jpg';
const ESCUTAR_SOM_PASSOS = 'assets/sons/cave_passos.mp3';
const ESCUTAR_SOM_PORTA = 'assets/sons/cave_porta.mp3';
const ESCUTAR_VOLUME = 0.8;
const ESCUTAR_PASSOS_MS = 3600;        // um pouco mais do que cave_passos.mp3 (3,5 s): a porta entra logo a seguir
const ESCUTAR_PORTA_MS = 3400;         // um pouco mais do que cave_porta.mp3 (3,3 s)
const ESCUTAR_LEITURA_MS = 4500;       // sem som: o tempo de ler a fala

let protegerEscutarPendente = false;   // o ecrã está à espera de um toque
let protegerEscutarTimers = [];

// Índice (0 a n-1) da fala do dia; puro e estável, sem Math.random (como festaCenaDoDia).
function escutarPortaFalaDoDia(dia, n) {
  if (typeof dia !== 'string' || !Number.isInteger(n) || n <= 0) return 0;
  const semente = dia + '#escutar#porta';
  let h = 0;
  for (let i = 0; i < semente.length; i++) h = (h * 31 + semente.charCodeAt(i)) >>> 0;
  return h % n;
}

// Só lê: a visita começa agora (1.ª ronda), há pista e o alvo é a Cave?
function protegerEscutarAgora() {
  try {
    if (protegerRondaAtual !== 1 || typeof alvoParaProteger !== 'function') return false;
    const indice = protegerPistaIndice();
    if (indice === null) return false;
    const isco = protegerEmModoTeste() ? null : (state.proteger && state.proteger.isco);
    return alvoParaProteger(indice, isco, diaLisboaDeHoje()) === 'cave';
  } catch (e) { return false; }
}

function protegerEscutarParar() {
  protegerEscutarPendente = false;
  protegerEscutarTimers.forEach(function (id) { clearTimeout(id); });
  protegerEscutarTimers = [];
}

function protegerEscutarAgendar(ms, fn) {
  protegerEscutarTimers.push(setTimeout(fn, ms));
}

function renderEscutarPorta() {
  protegerEscutarPendente = true;
  const S = pStr();
  const container = document.getElementById('proteger-container');
  container.innerHTML =
    protegerTopcardHtml(S, S.escutarSubtitulo) +
    '<div class="action-panel"><div class="choice-stack">' +
      '<button type="button" class="btn-choice escutar-botao" onclick="protegerEscutarEncostar()">' + S.escutarEncostar + '</button>' +
      '<button type="button" class="btn-choice escutar-botao" onclick="protegerEscutarEntrar()">' + S.escutarEntrar + '</button>' +
    '</div></div>';
  definirFundo('foto', PROTEGER_FUNDO_ESCUTAR);
  atualizarDialogo(S.escutarPergunta, 'YoshiCat');
}

// "Entrar já": segue direto, sem som nem texto.
function protegerEscutarEntrar() {
  if (!protegerEscutarPendente) return; // toque duplo
  protegerEscutarParar();
  protegerIscoOuRonda();
}

// "Encostar o ouvido": passos e, logo a seguir, a porta (só com o Som ligado), a fala do Chizo e depois segue.
// Os botões ficam desativados até seguir.
function protegerEscutarEncostar() {
  if (!protegerEscutarPendente) return; // toque duplo
  protegerEscutarPendente = false;
  document.querySelectorAll('.escutar-botao').forEach(function (b) { b.disabled = true; });
  const S = pStr();
  const comSom = !!state.som;
  if (comSom) {
    tocarSomFicheiro(ESCUTAR_SOM_PASSOS, ESCUTAR_VOLUME);
    protegerEscutarAgendar(ESCUTAR_PASSOS_MS, function () { tocarSomFicheiro(ESCUTAR_SOM_PORTA, ESCUTAR_VOLUME); });
  }
  const falas = S.escutarFalas;
  mostrarFalas([falas[escutarPortaFalaDoDia(diaLisboaDeHoje(), falas.length)]], 'Chizo');
  protegerEscutarAgendar(comSom ? ESCUTAR_PASSOS_MS + ESCUTAR_PORTA_MS : ESCUTAR_LEITURA_MS, function () {
    protegerEscutarTimers = [];
    protegerIscoOuRonda();
  });
}

function escolherTipoProteger() {
  const daPista = tipoProtegerPelaPista();
  if (daPista) return daPista;
  const pesos = pesosProtegerPara(estacaoAtual(), !!garrafaEscuraProteger());
  const entradas = Object.keys(pesos).filter(function (tipo) { return pesos[tipo] > 0; });
  const total = entradas.reduce(function (soma, tipo) { return soma + pesos[tipo]; }, 0);
  let r = Math.random() * total;
  for (let i = 0; i < entradas.length; i++) {
    if (r < pesos[entradas[i]]) return entradas[i];
    r -= pesos[entradas[i]];
  }
  return entradas[entradas.length - 1];
}

// -----------------------------------------------------------------
// TEMPO REAL DE SETÚBAL (ver js/tempo.js): nevoeiro e trovoada tornam
// os porcos mais atrevidos — aparecem mais vezes seguidas na mesma
// visita ao Proteger, antes do ecrã de resultado final. Perder uma
// ronda termina a sessão como já acontecia (nunca há perda extra); os
// números ficam em TEMPO_CONFIG.vantagens.rondasExtraProteger.
// -----------------------------------------------------------------
let protegerRondaAtual = 1;
let protegerRondasTotal = 1;
let protegerRecompensaAcumulada = { uvas: 0, gotas: 0, rep: 0 };
let protegerAvisoTexto = '';

// -----------------------------------------------------------------
// LIMITE DIÁRIO DE PRÉMIOS — só as 2 primeiras vitórias de cada dia
// (dia em Lisboa, ver diaLisboaDeHoje() em js/tempo.js) dão Uvas, Gotas
// e Reputação. Depois disso o jogador pode continuar a jogar em "modo
// treino": ganha ou perde à mesma, só sem prémio nenhum.
// -----------------------------------------------------------------
const PROTEGER_VITORIAS_COM_PREMIO_POR_DIA = 2;

function garantirDiaProtegerAtualizado() {
  const hoje = diaLisboaDeHoje();
  if (diaLisboaMudou(hoje, state.proteger.diaVitoriasLisboa)) {
    state.proteger.diaVitoriasLisboa = hoje;
    state.proteger.vitoriasComPremioHoje = 0;
  }
}

function vitoriasProtegerComPremioRestantesHoje() {
  garantirDiaProtegerAtualizado();
  return Math.max(0, PROTEGER_VITORIAS_COM_PREMIO_POR_DIA - state.proteger.vitoriasComPremioHoje);
}

function rondasProtegerPorTempo() {
  const tempo = tempoAtual();
  const extra = tempo.disponivel ? (TEMPO_CONFIG.vantagens.rondasExtraProteger[tempo.ceu] || 0) : 0;
  return 1 + extra;
}

function avisoTempoProteger() {
  const tempo = tempoAtual();
  if (!tempo.disponivel) return '';
  if (tempo.ceu === 'trovoada') return t(tempo.granizo === true ? 'tempo.avisoGranizoProteger' : 'tempo.avisoTrovoadaProteger');
  if (tempo.ceu === 'nevoeiro') return t('tempo.avisoNevoeiroProteger');
  return '';
}

// Cartão pequeno do topo (título + subtítulo do estilo atual + aviso do
// tempo, se houver, + um indicador extra opcional — ver
// chizoIndicadorHtml()) — igual em qualquer um dos 3 estilos do Proteger.
function protegerTopcardHtml(S, subtitulo, indicadorHtml) {
  return '<div class="topcard">' +
    '<p class="mini-title">' + S.titulo + '</p>' +
    '<p class="mini-sub">' + subtitulo + '</p>' +
    (protegerAvisoTexto ? '<p class="mini-sub">' + protegerAvisoTexto + '</p>' : '') +
    (indicadorHtml || '') +
  '</div>';
}

function startProteger(continuando) {
  if (!continuando) {
    protegerRondaAtual = 1;
    protegerRondasTotal = rondasProtegerPorTempo();
    protegerRecompensaAcumulada = { uvas: 0, gotas: 0, rep: 0 };
    protegerAvisoTexto = avisoTempoProteger();
    protegerCaderno = null;
    protegerCadernoFala = '';
    if (vitoriasProtegerComPremioRestantesHoje() === 0) {
      protegerAvisoTexto = protegerAvisoTexto ? (protegerAvisoTexto + ' ' + t('proteger.modoTreino')) : t('proteger.modoTreino');
    }
  }
  if (!continuando) {
    protegerIscoTeste = false;
    protegerIscoPendente = null;
    protegerEscutarParar();
    if (protegerEscutarAgora()) { renderEscutarPorta(); return; }
    protegerIscoOuRonda();
    return;
  }
  iniciarRondaProteger();
}

// Depois do (eventual) passo "Escutar à porta": o passo do isco, se se aplicar, e a ronda.
function protegerIscoOuRonda() {
  const indiceIsco = protegerIscoPerguntarAgora();
  if (indiceIsco !== null) { renderIscoPergunta(indiceIsco); return; }
  iniciarRondaProteger();
}

function iniciarRondaProteger() {
  tocarSomFicheiro('assets/sons/porco_grunhir.mp3', 0.7);
  const tipo = escolherTipoProteger();
  if (tipo === 'fechadura') renderFechadura();
  else if (tipo === 'barril') renderBarril();
  else if (tipo === 'disfarces') renderDisfarces();
  else iniciarChizo();
}

// -----------------------------------------------------------------
// ESTILO 1 — "A Fechadura da Reserva Especial"
// (mecânica: escolha rápida entre 3 opções, 1 correta)
// -----------------------------------------------------------------

let currentFechaduraIndex = -1;
const PROTEGER_FECHADURA_CENAS_POR_PORCO = { Fygmo: [2], Fygmo2: [0, 1, 3] };

// Sem a Cave de Reserva aberta a Fechadura fala da adega (chaves ...SemCave em PROTEGER_STRINGS).
function fechaduraSemCave() {
  return !(typeof caveReservaAberta === 'function' && caveReservaAberta());
}

function renderFechadura() {
  ultimoTipoProteger = 'fechadura';
  const S = pStr();
  currentFechaduraIndex = randInt(0, S.fechadura.length - 1);
  // Com isco, a cena é do porco chamado (as cenas 0, 1 e 3 são do Fygmo2 e a 2 do
  // Fygmo, nas 3 línguas); só muda qual cena sai, nunca as opções nem a correta.
  if (protegerPorcoIsco) {
    const deste = PROTEGER_FECHADURA_CENAS_POR_PORCO[protegerPorcoIsco].filter(function (i) { return i < S.fechadura.length; });
    if (deste.length) currentFechaduraIndex = deste[randInt(0, deste.length - 1)];
  }
  const cena = S.fechadura[currentFechaduraIndex];
  const semCave = fechaduraSemCave();

  const container = document.getElementById('proteger-container');
  container.innerHTML =
    protegerTopcardHtml(S, semCave ? S.fechaduraSubtituloSemCave : S.fechaduraSubtitulo, garrafaEscuraMiniaturaHtml()) +
    '<div class="action-panel"><div class="choice-stack">' +
    cena.opcoes.map((op, i) =>
      '<button type="button" class="btn-choice" onclick="responderFechadura(' + i + ')">' + op + '</button>'
    ).join('') +
    '</div></div>';

  definirFundo('foto', PROTEGER_FUNDOS.fechadura.src, PROTEGER_FUNDOS.fechadura.pos);
  protegerFalaInicio(semCave ? S.fechaduraSituacoesSemCave[currentFechaduraIndex] : cena.situacao);
}

function responderFechadura(i) {
  const S = pStr();
  const cena = S.fechadura[currentFechaduraIndex];
  const venceu = i === cena.correta;
  // Garrafa escura em vista: a derrota não pode sugerir que ela se perdeu.
  const g = garrafaEscuraProteger();
  const derrota = g ? S.fechaduraDerrotaGarrafa.replace('{cor}', corDaGarrafaEscura(g)) : S.fechaduraDerrota;
  finishProteger(venceu, venceu ? (fechaduraSemCave() ? S.fechaduraVitoriaSemCave : S.fechaduraVitoria) : derrota);
}

// -----------------------------------------------------------------
// ESTILO 2 — "Onde se escondem os disfarces de uva?"
// (mecânica: 4 opções, 1 correta)
// -----------------------------------------------------------------

let currentDisfarceIndex = -1;
let currentDisfarcePorco = 'Fygmo';

// Ícone simples de traço para os montes de uvas (substitui o emoji 🍇).
const PROTEGER_UVA_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><circle cx="8" cy="15" r="2.8"></circle><circle cx="14" cy="17" r="2.8"></circle><circle cx="10" cy="10" r="2.8"></circle><circle cx="16" cy="12" r="2.8"></circle><path d="M11 4v3"></path><path d="M11 4c1.3-1.3 2.8-1.7 4.3-1.5"></path></svg>';

function renderDisfarces() {
  ultimoTipoProteger = 'disfarces';
  const S = pStr();
  currentDisfarceIndex = randInt(0, 3);
  currentDisfarcePorco = protegerPorcoIsco || (randInt(0, 1) === 0 ? 'Fygmo' : 'Fygmo2');

  const container = document.getElementById('proteger-container');
  container.innerHTML =
    protegerTopcardHtml(S, S.disfarcesSubtitulo) +
    '<div class="action-panel"><div class="grid-2x2">' +
    [0, 1, 2, 3].map(function (i) {
      return '<button type="button" class="btn-tile" onclick="responderDisfarce(' + i + ')">' + PROTEGER_UVA_SVG + '<span>' + S.monteLabel + ' ' + (i + 1) + '</span></button>';
    }).join('') +
    '</div></div>';

  definirFundo('foto', PROTEGER_FUNDOS.disfarces.src, PROTEGER_FUNDOS.disfarces.pos, PROTEGER_FUNDOS.disfarces.size);
  protegerFalaInicio(S.disfarcesIntro);
}

function responderDisfarce(i) {
  const S = pStr();
  const venceu = i === currentDisfarceIndex;
  const porcoVisivel = (typeof nomeVisivelPersonagem === 'function') ? nomeVisivelPersonagem(currentDisfarcePorco) : currentDisfarcePorco;
  const mensagem = venceu ? S.disfarceVitoria(porcoVisivel) : S.disfarceDerrota(porcoVisivel);
  finishProteger(venceu, mensagem);
}

// -----------------------------------------------------------------
// ESTILO 4 — "Seguir o barril" (a pista do dia é a Adega)
// (mecânica: seguir com os olhos o barril do aguardente enquanto os porcos
// trocam os 3 barris; a sequência e o resultado vêm da regra pura de
// js/barril.js, aqui só se desenha e se mede o tempo)
// -----------------------------------------------------------------

// Os 3 barris do "Seguir o barril": a mesma imagem nos 3 botões (300x300, recorte de assets/ecras/barril_simples.jpg).
const PROTEGER_BARRIL_IMG = 'assets/vinha/barril_botao.jpg';
try { new Image().src = PROTEGER_BARRIL_IMG; } catch (e) { /* pré-carga: não é obrigatória */ }
const PROTEGER_BARRIL_HTML = '<img class="barril-img" src="' + PROTEGER_BARRIL_IMG + '" width="300" height="300" alt="" draggable="false" decoding="async">';

let barrilSeq = null;            // { marcado, trocas, final } desta ronda (regra pura)
let barrilSlots = [0, 1, 2];     // barrilSlots[id] = posição (0 a 2) onde o barril "id" está agora
let barrilFase = 'parado';       // 'marca' | 'troca' | 'escolha' | 'fim' | 'parado'
let barrilSessao = 0;            // sobe ao sair ou recomeçar: temporizadores antigos deixam de fazer efeito
let barrilTimerId = null;

function barrilReduzMovimento() {
  try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
}

function barrilParar() {
  if (barrilTimerId) { clearTimeout(barrilTimerId); barrilTimerId = null; }
  barrilSessao++;
  barrilFase = 'parado';
}

function barrilAgendar(ms, fn) {
  const minha = barrilSessao;
  barrilTimerId = setTimeout(function () {
    barrilTimerId = null;
    if (minha === barrilSessao) fn();
  }, ms);
}

// A semente vem daqui (quem chama), não da regra: o dia de Lisboa, a ronda e um número ao acaso, para
// "Tentar outra vez" não repetir a mesma sequência.
function barrilSementeAtual() {
  return diaLisboaDeHoje() + '#barril#' + protegerRondaAtual + '#' + randInt(0, 999999);
}

function barrilLegenda(texto) {
  const el = document.getElementById('barris-legenda');
  if (el) el.textContent = texto;
}

function barrilAtualizarPosicoes() {
  barrilSlots.forEach(function (slot, id) {
    const el = document.getElementById('barril-' + id);
    if (!el) return;
    el.style.setProperty('--slot', slot);
    el.setAttribute('aria-label', t('proteger.barrilNome') + ' ' + (slot + 1));
  });
}

function renderBarril() {
  barrilParar();
  ultimoTipoProteger = 'barril';
  const S = pStr();
  barrilSeq = barrilSequencia(barrilSementeAtual());
  barrilSlots = [0, 1, 2];
  barrilFase = 'marca';

  const container = document.getElementById('proteger-container');
  container.innerHTML =
    protegerTopcardHtml(S, t('proteger.barrilSubtitulo')) +
    '<div class="action-panel"><p id="barris-legenda" class="barris-legenda" aria-live="polite"></p>' +
    '<div class="barris-fila">' +
    [0, 1, 2].map(function (i) {
      return '<button type="button" id="barril-' + i + '" class="barril-btn' + (i === barrilSeq.marcado ? ' marcado' : '') + '" style="--slot:' + i + '" disabled onclick="barrilEscolher(' + i + ')" aria-label="' + t('proteger.barrilNome') + ' ' + (i + 1) + '">' + PROTEGER_BARRIL_HTML + '</button>';
    }).join('') +
    '</div></div>';

  definirFundo('foto', PROTEGER_FUNDO_BARRIL);
  protegerFalaInicio(t('proteger.barrilIntro'));
  barrilLegenda(t('proteger.barrilMarca'));
  barrilAgendar(BARRIL_CONFIG.marcaMs, barrilComecarTrocas);
}

function barrilComecarTrocas() {
  barrilFase = 'troca';
  const marcado = document.getElementById('barril-' + barrilSeq.marcado);
  if (marcado) marcado.classList.remove('marcado');
  barrilLegenda(t('proteger.barrilSegue'));
  barrilFazerTroca(0);
}

function barrilFazerTroca(i) {
  if (i >= barrilSeq.trocas.length) { barrilEsperarToque(); return; }
  const a = barrilSeq.trocas[i][0], b = barrilSeq.trocas[i][1];
  const idA = barrilSlots.indexOf(a), idB = barrilSlots.indexOf(b);
  barrilSlots[idA] = b;
  barrilSlots[idB] = a;
  barrilAtualizarPosicoes();
  tocarSom('cavar');
  // Com "reduzir movimento" a troca é instantânea (ver o CSS), mas continua a haver pausa para se perceber.
  barrilAgendar(barrilReduzMovimento() ? 300 : BARRIL_CONFIG.trocaMs + BARRIL_CONFIG.pausaMs, function () { barrilFazerTroca(i + 1); });
}

function barrilEsperarToque() {
  barrilFase = 'escolha';
  barrilLegenda(t('proteger.barrilEscolhe'));
  [0, 1, 2].forEach(function (i) {
    const el = document.getElementById('barril-' + i);
    if (el) el.disabled = false;
  });
}

// O jogador toca num barril: o resultado é o da regra pura (posição tocada contra as trocas), nunca o do desenho.
function barrilEscolher(id) {
  if (barrilFase !== 'escolha' || !barrilSeq) return; // toque duplo ou durante as trocas
  barrilFase = 'fim';
  const venceu = barrilAcertou(barrilSeq, barrilSlots[id]);
  finishProteger(venceu, t(venceu ? 'proteger.barrilVitoria' : 'proteger.barrilDerrota'));
}

// -----------------------------------------------------------------
// ESTILO 3 — "Não acordes o Chizo"
// (mecânica nova: jogo de tempo/reação por turnos)
// -----------------------------------------------------------------

const CHIZO_TOTAL_TURNOS = 4;
const CHIZO_TURNO_CORRETO = CHIZO_TOTAL_TURNOS - 2; // penúltimo turno
const CHIZO_DURACAO_TURNO_MS = 2200;

// Duração real de assets/sons/porco_grunhir.mp3 (medida no ficheiro,
// ~1489ms) — quando há mais do que uma ronda na mesma visita (nevoeiro/
// trovoada), o grunhido do porco da ronda seguinte começa mesmo a seguir
// ao ladrar do Chizo desta ronda (ver finishProteger() -> startProteger()
// abaixo), por isso o ladrar tem de esperar que o grunhido acabe.
const SOM_DURACAO_PORCO_GRUNHIR_MS = 1490;
// Pausa curta entre o grunhido do porco acabar e o Chizo começar a
// ladrar, para os dois sons não se sobreporem e o jogador ouvir os dois.
const SOM_ATRASO_CAO_MS = 300;

let chizoTurnoAtual = 0;
let chizoTimerId = null;
let chizoSessao = 0;
let chizoResolvido = false;
// Id só da RONDA de Chizo (distinto de chizoSessao, que também sobe ao
// sair do ecrã Proteger — ver pararTemporizadorProteger() abaixo). Sobe
// só em comecarChizo(), quando uma ronda nova arranca a sério, para o
// ladrar atrasado (ver alertarChizo() abaixo) não ser cancelado só por
// se ter saído do ecrã Proteger depois de já ter ganho.
let chizoRondaId = 0;

// Cancela qualquer relógio do Chizo a correr — chamado quando se
// sai do Proteger pela barra de baixo a meio do minijogo (ver
// LIMPEZA_AO_SAIR_POR_ECRA em js/main.js). Sair conta como desistir:
// sem penalização, só pára o relógio.
function pararTemporizadorProteger() {
  protegerEscutarParar();
  if (typeof barrilParar === 'function') barrilParar();
  if (chizoTimerId) { clearTimeout(chizoTimerId); chizoTimerId = null; }
  chizoResolvido = true;
  chizoSessao++;
}

// Ícone simples de traço para o Chizo (substitui o emoji 🐶).
const PROTEGER_CAO_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M4 10c0-2 1.5-3 3-3l1.5 2h7L17 7c1.5 0 3 1 3 3v4c0 3-2.5 5-5 5h-6c-2.5 0-5-2-5-5v-4z"></path><path d="M8 19v2"></path><path d="M16 19v2"></path></svg>';

// Indicador pequeno no cartão do topo: quão perto os porcos estão (uma
// pegada 🐾 acesa por passo já andado, de CHIZO_TOTAL_TURNOS).
function chizoIndicadorHtml(turno) {
  let pontos = '';
  for (let i = 0; i < CHIZO_TOTAL_TURNOS; i++) {
    pontos += '<span class="passo' + (i <= turno ? ' ativo' : '') + '">🐾</span>';
  }
  return '<div class="passos-indicador">' + pontos + '</div>';
}

// O minijogo não começa sozinho: primeiro explica o desafio no balão e
// espera um toque em "Começar" (comecarChizo()) — só aí é que o
// relógio arranca de facto.
function iniciarChizo() {
  ultimoTipoProteger = 'chizo';
  pararTemporizadorProteger();
  chizoTurnoAtual = 0;

  const S = pStr();
  const container = document.getElementById('proteger-container');
  container.innerHTML =
    protegerTopcardHtml(S, S.chizoSubtitulo, chizoIndicadorHtml(-1)) +
    '<div class="action-panel"><button type="button" class="btn-pill pill-main pill-grande" onclick="comecarChizo()">' + S.chizoComecar + '</button></div>';

  definirFundo('foto', PROTEGER_FUNDOS.chizo.src, PROTEGER_FUNDOS.chizo.pos);
  protegerFalaInicio(S.chizoExplicacao);
}

function comecarChizo() {
  chizoSessao++;
  chizoRondaId++;
  const minhaSessao = chizoSessao;
  chizoTurnoAtual = 0;
  chizoResolvido = false;

  renderChizo();
  agendarProximoTurnoChizo(minhaSessao);
}

function agendarProximoTurnoChizo(minhaSessao) {
  chizoTimerId = setTimeout(function () {
    if (minhaSessao !== chizoSessao || chizoResolvido) return;

    chizoTurnoAtual++;
    if (chizoTurnoAtual >= CHIZO_TOTAL_TURNOS) {
      chizoResolvido = true;
      finishProteger(false, pStr().chizoTarde);
      return;
    }

    renderChizo();
    agendarProximoTurnoChizo(minhaSessao);
  }, CHIZO_DURACAO_TURNO_MS);
}

function renderChizo() {
  vibrar('leve'); // toque leve no início de cada passo (respeita o interruptor do Perfil)
  const S = pStr();
  const container = document.getElementById('proteger-container');
  container.innerHTML =
    protegerTopcardHtml(S, S.chizoSubtitulo, chizoIndicadorHtml(chizoTurnoAtual)) +
    '<div class="action-panel"><button type="button" class="btn-pill pill-main pill-grande" onclick="alertarChizo()">' + PROTEGER_CAO_SVG + ' <span>' + S.chizoBotao + '</span></button></div>';

  definirFundo('foto', PROTEGER_FUNDOS.chizo.src, PROTEGER_FUNDOS.chizo.pos);
  // Exceção às falas sem temporizador (ver mostrarFalas() em
  // js/main.js): dentro do minijogo com tempo, cada passo substitui a
  // mensagem na hora, sem esperar por nenhum toque.
  atualizarDialogo(S.chizoTurnos[chizoTurnoAtual], 'YoshiCat');
}

function alertarChizo() {
  if (chizoResolvido) return;
  chizoResolvido = true;
  if (chizoTimerId) clearTimeout(chizoTimerId);

  const S = pStr();
  if (chizoTurnoAtual === CHIZO_TURNO_CORRETO) {
    // O grunhido do porco da ronda seguinte pode arrancar já a seguir
    // (ver finishProteger() -> startProteger() abaixo) — só se ouve bem
    // se o ladrar esperar que esse grunhido acabe (ver constantes acima).
    // Usa chizoRondaId (só sobe em comecarChizo(), não ao sair do ecrã
    // Proteger) para só cancelar este ladrar se entretanto arrancou
    // mesmo uma ronda nova de Chizo — nunca só por se ter saído do
    // ecrã depois de já ter ganho.
    const minhaRonda = chizoRondaId;
    setTimeout(function () {
      if (minhaRonda !== chizoRondaId) return; // já começou uma ronda nova de Chizo
      tocarSomFicheiro('assets/sons/chizo_ladrar.mp3', 0.7);
    }, SOM_DURACAO_PORCO_GRUNHIR_MS + SOM_ATRASO_CAO_MS);
    finishProteger(true, S.chizoVitoria);
  } else if (chizoTurnoAtual < CHIZO_TURNO_CORRETO) {
    finishProteger(false, S.chizoCedo);
  } else {
    finishProteger(false, S.chizoTarde);
  }
}

// -----------------------------------------------------------------
// RESULTADO COMUM AOS 3 ESTILOS
// -----------------------------------------------------------------

// Página do Caderno numa vitória com prémio na 1.ª ronda, com a pista capturada
// (protegerCaderno). Nunca em ?pista= (modo de teste), nunca sem o Caderno aberto
// (nível 3, ou jogador antigo: ecraDesbloqueado('caderno')). Só escreve em
// state.caderno.paginas (ver cadernoDarPaginaDaVitoria() em js/caderno.js); o
// saveState é o da vitória. Uma só vez por visita: um toque duplo não repete.
function protegerDarPaginaCaderno() {
  const c = protegerCaderno;
  protegerCaderno = null;
  if (!c || c.teste || protegerEmModoTeste()) return;
  try {
    if (typeof cadernoDarPaginaDaVitoria !== 'function') return;
    if (typeof ecraDesbloqueado !== 'function' || !ecraDesbloqueado('caderno')) return;
    const r = cadernoDarPaginaDaVitoria(c.alvo, c.isco, c.indice);
    // As 15 páginas completas: prémio único de Reputação (ver cadernoPremioCompleto() em js/caderno.js; grava-se no
    // saveState da vitória).
    const premio = typeof cadernoPremioCompleto === 'function' ? cadernoPremioCompleto(state) : { ok: false };
    if (premio.ok) protegerCadernoFala = r.pagina ? 'paginaPremio' : 'completoPremio';
    else if (r.pagina) protegerCadernoFala = 'pagina';
    else if (r.completo) protegerCadernoFala = 'completo';
  } catch (e) { /* sem página, a vitória segue */ }
}

// Qual das 2 falas de derrota do alvo (0 ou 1). Pura: o mesmo (alvo, dia de Lisboa,
// índice da pista) dá sempre a mesma, para não mudar ao tentar outra vez no mesmo dia.
function protegerFalaDerrotaIndice(alvo, dia, indice) {
  const semente = dia + '#derrota#' + alvo + '#' + indice;
  let h = 0;
  for (let i = 0; i < semente.length; i++) h = (h * 31 + semente.charCodeAt(i)) >>> 0;
  return h % 2;
}

// Mensagem da derrota. Na ronda 1 com pista capturada (protegerCaderno), em vez da
// mensagem do minijogo usa uma das 2 falas do alvo. Sem pista (protegerCaderno null:
// sem pista, alvo sem minijogo como a adega, ou já gasta numa vitória com prémio) e
// nas rondas extra, fica a mensagem de sempre. Só texto: não grava nem muda nada.
function protegerMensagemDerrota(mensagem) {
  try {
    const c = protegerCaderno;
    if (protegerRondaAtual !== 1 || !c) return mensagem;
    const falas = pStr().derrotaPista && pStr().derrotaPista[c.alvo];
    if (!falas || falas.length !== 2) return mensagem;
    return falas[protegerFalaDerrotaIndice(c.alvo, diaLisboaDeHoje(), c.indice)];
  } catch (e) { return mensagem; }
}

// Nevoeiro perdido na ronda 1 com pista: primeiro o resultado do minijogo ("Falso alarme" ou
// "Tarde demais") e só depois a fala engraçada da derrota. Nos outros alvos fica só a fala
// de sempre. Devolve uma fala ou uma lista de falas.
function protegerMensagensDerrota(mensagem) {
  const fala = protegerMensagemDerrota(mensagem);
  let nevoeiro = false;
  try { nevoeiro = !!protegerCaderno && protegerCaderno.alvo === 'nevoeiro'; } catch (e) {}
  return (nevoeiro && fala !== mensagem) ? [mensagem, fala] : fala;
}

function finishProteger(venceu, mensagem) {
  if (venceu) {
    const ganhaPremio = vitoriasProtegerComPremioRestantesHoje() > 0;
    let uvasGanhas = 0, gotasGanhas = 0, repGanha = 0;

    if (ganhaPremio) {
      uvasGanhas = randInt(6, 12);
      gotasGanhas = randInt(6, 12);
      repGanha = randInt(2, 5);

      state.uvas += uvasGanhas;
      state.gotas += gotasGanhas;
      state.reputacao += repGanha;
      state.proteger.vitoriasComPremioHoje += 1;
      if (typeof marcarObjetivoCumprido === 'function') marcarObjetivoCumprido('proteger_vencer');
      // Só a 1.ª ronda da visita dá página (as rondas extra do tempo não). Grava-se
      // no mesmo saveState da vitória, logo a seguir.
      if (protegerRondaAtual === 1) protegerDarPaginaCaderno();
    }
    saveState(state);
    updateStatsDisplays();

    protegerRecompensaAcumulada.uvas += uvasGanhas;
    protegerRecompensaAcumulada.gotas += gotasGanhas;
    protegerRecompensaAcumulada.rep += repGanha;

    // Nevoeiro/trovoada: mais um porco aparece nesta mesma visita, sem
    // passar pelo ecrã de resultado (ver rondasProtegerPorTempo acima).
    if (protegerRondaAtual < protegerRondasTotal) {
      protegerRondaAtual++;
      startProteger(true);
      return;
    }

    showResultProteger(true, protegerRecompensaAcumulada.uvas, protegerRecompensaAcumulada.gotas, protegerRecompensaAcumulada.rep, mensagem, ganhaPremio);
  } else {
    showResultProteger(false, 0, 0, 0, protegerMensagensDerrota(mensagem));
  }
}

function showResultProteger(venceu, uvas, gotas, rep, mensagem, ganhaPremio) {
  vibrar(venceu ? 'sucesso' : 'erro');
  tocarSom(venceu ? 'protegerVitoria' : 'protegerDerrota');

  const S = pStr();
  const container = document.getElementById('proteger-container');

  // Ganhou: fica só o resultado no balão (a história, depois a
  // recompensa — toca para ver a segunda) e sai-se pela barra de
  // baixo, sem botão nenhum. Perdeu: fica um botão para tentar outra
  // vez, com nome próprio (já não "Jogar Novamente").
  // Logo a seguir ao resultado fala o porco: ganhou = Fygmo (perde),
  // perdeu = Fygmo2 (ganha). É só uma fala, não mexe em nada do estado.
  // Na Fechadura, com a Cave de Reserva aberta, o porco fala da Reserva
  // Especial (só texto; caveReservaAberta() só lê o estado, ver js/garrafa.js).
  const daReserva = ultimoTipoProteger === 'fechadura' && typeof caveReservaAberta === 'function' && caveReservaAberta();
  // Com garrafa escura (só na Fechadura), a fala nomeia a cor; a Cobre, a mais rara, tem um par próprio.
  const g = ultimoTipoProteger === 'fechadura' ? garrafaEscuraProteger() : null;
  const cobre = !!g && g.nomeKey === 'adega.garrafaCobre';
  const cor = g ? corDaGarrafaEscura(g) : '';
  const falaFygmo = g ? (cobre ? S.fechaduraReservaFygmoCobre : S.fechaduraReservaFygmoCor.replace('{cor}', cor))
    : (daReserva ? S.fechaduraReservaFygmo : t('proteger.fala.fygmoPerde'));
  const falaFygmo2 = g ? (cobre ? S.fechaduraReservaFygmo2Cobre : S.fechaduraReservaFygmo2Cor.replace('{cor}', cor))
    : (daReserva ? S.fechaduraReservaFygmo2 : t('proteger.fala.fygmo2Ganha'));
  // Com isco (e um porco chamado), é esse porco quem fala, ganhe ou perca.
  const falas = [].concat(mensagem, venceu
    ? { texto: falaFygmo, falante: protegerPorcoIsco || 'Fygmo' }
    : { texto: falaFygmo2, falante: protegerPorcoIsco || 'Fygmo2' });
  // Caderno (só texto): página nova, ou o alvo já tem todas. Depois do porco e antes do prémio.
  if (protegerCadernoFala) {
    const premioCaderno = protegerCadernoFala === 'paginaPremio' || protegerCadernoFala === 'completoPremio';
    if (protegerCadernoFala === 'pagina' || protegerCadernoFala === 'paginaPremio') falas.push(S.cadernoPagina);
    if (protegerCadernoFala === 'completo' || premioCaderno) falas.push(S.cadernoCompleto);
    if (premioCaderno) falas.push(S.cadernoPremio.replace('{rep}', CADERNO_PREMIO_REPUTACAO));
    protegerCadernoFala = ''; // mostrada uma só vez: não se repete noutro resultado da visita
  }
  if (venceu && ganhaPremio) {
    falas.push('+' + uvas + ' ' + t('stat.uvas') + ', +' + gotas + ' ' + t('stat.gotas') + ', +' + rep + ' ' + t('stat.reputacao'));
  } else if (venceu && !ganhaPremio) {
    falas.push(t('proteger.modoTreinoResultado'));
  }

  container.innerHTML =
    protegerTopcardHtml(S, venceu ? S.protegida : S.naoCorreuBem, ultimoTipoProteger === 'fechadura' ? garrafaEscuraMiniaturaHtml() : '') +
    (venceu ? '' : '<div class="action-panel"><button type="button" class="btn-pill pill-main pill-grande" onclick="startProteger()">' + S.tentarOutraVez + '</button></div>');

  let derrotaSrc = PROTEGER_FUNDO_DERROTA, derrotaPos;
  if (ultimoTipoProteger === 'chizo') derrotaSrc = PROTEGER_FUNDO_DERROTA_CHIZO;
  else if (ultimoTipoProteger === 'disfarces') { derrotaSrc = PROTEGER_FUNDO_DERROTA_DISFARCES.src; derrotaPos = PROTEGER_FUNDO_DERROTA_DISFARCES.pos; }
  if (venceu) definirFundo('foto', PROTEGER_FUNDO_VITORIA);
  else definirFundo('foto', derrotaSrc, derrotaPos);
  mostrarFalas(falas, 'YoshiCat');
}
