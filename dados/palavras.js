// Ficheiro de dados — ver dados/LEIAME.md. PALAVRAS DA QUINTA: o glossário (palavras difíceis ou técnicas, com uma explicação simples).
// Cada entrada acrescenta-se com dadosAcrescentar('palavras', { ... }), pela ORDEM ALFABÉTICA da palavra (sem contar acentos nem maiúsculas):
//   { id, palavra, explicacao: { pt, en, es }, nivel (opcional) }
//   id         texto simples, único, só a-z, 0-9 e _ (sem acentos)
//   palavra    a palavra em português, igual nas 3 línguas (é o termo do jogo)
//   explicacao as 3 línguas, simples e curtas, sem a palavra à frente (o ecrã é que a põe)
//   nivel      opcional: o nível (inteiro >= 1) a partir do qual a palavra aparece. Por preencher em todas por agora.
// AINDA NÃO ESTÁ NO JOGO: este ficheiro não é carregado pelo index.html e js/dados.js ainda não conhece o tipo 'palavras'. Não aparece em
// nenhum ecrã, não mexe no estado nem na nuvem. A PR seguinte mostra-o (e passa a carregá-lo).
// Os textos EN e ES foram escritos a partir do PT e NÃO foram revistos por um falante nativo.

dadosAcrescentar('palavras', {
  id: 'agua_ruca',
  palavra: 'água ruça',
  explicacao: {
    pt: 'Líquido aguado que sai da prensa junto com o azeite e depois se separa dele.',
    en: 'Watery liquid that runs from the press with the oil and is later separated from it.',
    es: 'Líquido acuoso que sale de la prensa junto al aceite y luego se separa de él.',
    fr: 'Liquide aqueux qui sort du pressoir avec l’huile d’olive et s’en sépare ensuite.', de: 'Wässrige Flüssigkeit, die zusammen mit dem Olivenöl aus der Presse kommt und sich danach davon trennt.', it: 'Liquido acquoso che esce dal torchio insieme all’olio d’oliva e poi se ne separa.', uk: 'Водяниста рідина, що виходить із преса разом з оливковою олією, а потім від неї відокремлюється.', ru: 'Водянистая жидкость, которая выходит из пресса вместе с оливковым маслом, а потом отделяется от него.', hi: 'तेल के साथ कोल्हू से निकलने वाला पानी जैसा तरल, जो बाद में तेल से अलग हो जाता है।', ind: 'Cairan berair yang keluar dari alat pres bersama minyak zaitun, lalu terpisah darinya.', ar: 'سائل مائي يخرج من المكبس مع الزيت ثم ينفصل عنه.'
  }
});

dadosAcrescentar('palavras', {
  id: 'aguardente_vinica',
  palavra: 'aguardente vínica',
  explicacao: {
    pt: 'aguardente feita a partir de vinho. Junta-se ao mosto para fazer vinhos como o Moscatel.',
    en: 'a spirit made from wine. It is added to the must to make wines like Moscatel.',
    es: 'aguardiente hecho a partir de vino. Se añade al mosto para hacer vinos como el Moscatel.',
    fr: 'eau-de-vie faite à partir de vin. On l’ajoute au moût pour faire des vins comme le Moscatel.', de: 'Branntwein aus Wein. Er wird dem Most zugesetzt, um Weine wie den Moscatel zu machen.', it: 'acquavite fatta con il vino. Si aggiunge al mosto per fare vini come il Moscatel.', uk: 'спирт, зроблений із вина. Його додають до сусла, щоб робити такі вина, як Moscatel.', ru: 'спирт, сделанный из вина. Его добавляют в сусло, чтобы делать такие вина, как мускат.', hi: 'वाइन से बनी ब्रांडी। इसे अंगूर-रस में मिलाकर मुश्कातेल जैसी वाइनें बनाई जाती हैं।', ind: 'brendi yang dibuat dari anggur. Ditambahkan ke sari anggur untuk membuat anggur seperti Moscatel.', ar: 'عرق مصنوع من النبيذ. يضاف إلى العصير لصنع أنواع من النبيذ مثل الموسكاتيل.'
  }
});

dadosAcrescentar('palavras', {
  id: 'alambique',
  palavra: 'alambique',
  explicacao: {
    pt: 'aparelho onde se ferve o vinho ou o bagaço para fazer aguardente.',
    en: 'a device in which wine or pomace is boiled to make a spirit.',
    es: 'aparato donde se hierve el vino o el orujo para hacer aguardiente.',
    fr: 'appareil où l’on fait bouillir le vin ou le marc pour faire de l’eau-de-vie.', de: 'Gerät, in dem Wein oder Trester gekocht wird, um Branntwein zu gewinnen.', it: 'apparecchio dove si fa bollire il vino o la vinaccia per fare l’acquavite.', uk: 'апарат, у якому кип’ятять вино або вичавки, щоб отримати спирт.', ru: 'аппарат, в котором кипятят вино или выжимки, чтобы получить спирт.', hi: 'वह उपकरण जिसमें वाइन या खोई को उबालकर ब्रांडी बनाई जाती है।', ind: 'alat tempat anggur atau ampas anggur direbus untuk membuat brendi.', ar: 'جهاز يغلى فيه النبيذ أو التفل لصنع العرق.'
  }
});

dadosAcrescentar('palavras', {
  id: 'alvara',
  palavra: 'alvará',
  explicacao: {
    pt: 'documento oficial em que o rei, ou outra autoridade, dá licença para fazer alguma coisa. O da feira era um alvará régio, isto é, do rei.',
    en: 'an official paper in which the king, or another authority, gives permission to do something. The fair\'s was a royal alvará, that is, one from the king.',
    es: 'documento oficial en el que el rey, u otra autoridad, da licencia para hacer algo. El de la feria era un alvará real, es decir, del rey.',
    fr: 'acte officiel par lequel le roi, ou une autre autorité, donne la permission de faire quelque chose. Celui de la foire était un alvará royal, c’est-à-dire du roi.', de: 'Offizielles Dokument, in dem der König oder eine andere Behörde die Erlaubnis gibt, etwas zu tun. Das des Jahrmarkts war ein königlicher «Alvará», also vom König.', it: 'documento ufficiale con cui il re, o un’altra autorità, dà il permesso di fare qualcosa. Quello della fiera era un alvará regio, cioè del re.', uk: 'офіційний документ, яким король або інша влада дозволяє щось робити. Дозвіл на ярмарок був alvará régio, тобто королівський.', ru: 'официальный документ, которым король или другая власть разрешает что-то делать. Разрешение на ярмарку было алвара режиу, то есть королевским.', hi: 'सरकारी काग़ज़ जिसमें राजा या कोई और अधिकारी कुछ करने की इजाज़त देता है। मेले वाला आलवारा रेज़िउ था, यानी राजा का।', ind: 'surat resmi yang diberikan raja, atau penguasa lain, sebagai izin untuk melakukan sesuatu. Surat untuk pekan raya itu adalah alvará régio, artinya dari raja.', ar: 'وثيقة رسمية يعطي فيها الملك، أو سلطة أخرى، إذنا بفعل شيء ما. وثيقة السوق كانت ألفارا ريجيو، أي من الملك.'
  }
});

dadosAcrescentar('palavras', {
  id: 'apicultor',
  palavra: 'apicultor',
  explicacao: {
    pt: 'Pessoa que cuida das colmeias e recolhe o mel das abelhas.',
    en: 'Person who looks after the beehives and collects the honey from the bees.',
    es: 'Persona que cuida de las colmenas y recoge la miel de las abejas.',
    fr: 'Personne qui s’occupe des ruches et récolte le miel des abeilles.', de: 'Person, die sich um die Bienenstöcke kümmert und den Honig der Bienen erntet.', it: 'Persona che si occupa delle arnie e raccoglie il miele delle api.', uk: 'Людина, яка доглядає вулики й збирає мед бджіл.', ru: 'Человек, который ухаживает за ульями и собирает мёд у пчёл.', hi: 'वह व्यक्ति जो छत्तों की देखभाल करता है और मधुमक्खियों का शहद इकट्ठा करता है।', ind: 'Orang yang merawat sarang lebah dan mengumpulkan madu dari lebah.', ar: 'شخص يعتني بخلايا النحل ويجمع العسل منها.'
  }
});

dadosAcrescentar('palavras', {
  id: 'arrozal',
  palavra: 'arrozal',
  explicacao: {
    pt: 'Campo alagado onde se cultiva o arroz.',
    en: 'Flooded field where rice is grown.',
    es: 'Campo inundado donde se cultiva el arroz.',
    fr: 'Champ inondé où l’on cultive le riz.', de: 'Überflutetes Feld, auf dem Reis angebaut wird.', it: 'Campo allagato dove si coltiva il riso.', uk: 'Затоплене поле, де вирощують рис.', ru: 'Залитое водой поле, где выращивают рис.', hi: 'पानी भरा खेत जिसमें चावल उगाया जाता है।', ind: 'Ladang tergenang tempat padi ditanam.', ar: 'أرض مغمورة بالماء يزرع فيها الأرز.'
  }
});

dadosAcrescentar('palavras', {
  id: 'bacelo',
  palavra: 'bacelo',
  explicacao: {
    pt: 'videira nova, acabada de plantar.',
    en: 'a young vine, just planted.',
    es: 'vid joven, recién plantada.',
    fr: 'jeune vigne, tout juste plantée.', de: 'Junge Rebe, gerade erst gepflanzt.', it: 'vite giovane, appena piantata.', uk: 'молода лоза, щойно посаджена.', ru: 'молодая лоза, только что посаженная.', hi: 'नई बेल, जो अभी-अभी लगाई गई है।', ind: 'pohon anggur muda yang baru saja ditanam.', ar: 'كرمة صغيرة غرست للتو.'
  }
});

dadosAcrescentar('palavras', {
  id: 'bagaceira',
  palavra: 'bagaceira',
  explicacao: {
    pt: 'aguardente feita com o bagaço, destilada no alambique.',
    en: 'a spirit made from the pomace (bagaço), distilled in the still.',
    es: 'aguardiente hecho con el orujo (bagaço), destilado en el alambique.',
    fr: 'eau-de-vie faite avec le marc, distillée à l’alambic.', de: 'Branntwein aus Trester, in der Brennblase destilliert.', it: 'acquavite fatta con la vinaccia, distillata nell’alambicco.', uk: 'виноградна горілка, зроблена з вичавок і перегнана в аламбіку.', ru: 'крепкий напиток из выжимок, перегнанный в перегонном кубе.', hi: 'खोई से बनी ब्रांडी, जिसे भभके में आसवित किया जाता है।', ind: 'brendi yang dibuat dari ampas anggur, disuling di alat suling.', ar: 'عرق يصنع من التفل، ويقطر في الإنبيق.'
  }
});

dadosAcrescentar('palavras', {
  id: 'bagaco',
  palavra: 'bagaço',
  explicacao: {
    pt: 'o que sobra das uvas depois de prensadas: as cascas e as grainhas.',
    en: 'what is left of the grapes after pressing: the skins and the seeds.',
    es: 'lo que queda de las uvas después de prensarlas: los hollejos y las pepitas.',
    fr: 'ce qui reste des raisins après le pressage : les peaux et les pépins.', de: 'Das, was von den Trauben nach dem Pressen übrig bleibt: die Schalen und die Kerne.', it: 'ciò che resta dell’uva dopo la pressatura: le bucce e i vinaccioli.', uk: 'те, що лишається від винограду після пресування: шкірка й кісточки.', ru: 'то, что остаётся от винограда после отжима: кожица и косточки.', hi: 'अंगूर पेरने के बाद जो बचता है: छिलके और बीज।', ind: 'sisa buah anggur setelah dipres: kulit dan bijinya.', ar: 'ما يبقى من العنب بعد عصره: القشور والبذور.'
  }
});

dadosAcrescentar('palavras', {
  id: 'caldeacao',
  palavra: 'caldeação',
  explicacao: {
    pt: 'Água quente juntada à pasta antes de uma segunda prensagem.',
    en: 'Hot water added to the paste before a second pressing.',
    es: 'Agua caliente añadida a la pasta antes de un segundo prensado.',
    fr: 'Eau chaude ajoutée à la pâte avant un second pressage.', de: 'Heißes Wasser, das vor einem zweiten Pressen unter die Masse gemischt wird.', it: 'Acqua calda aggiunta alla pasta prima di una seconda pressatura.', uk: 'Гаряча вода, яку додають до маси перед другим пресуванням.', ru: 'Горячая вода, которую добавляют к массе перед вторым отжимом.', hi: 'दूसरी बार पेरने से पहले पिसे जैतून के गूदे में मिलाया गया गरम पानी।', ind: 'Air panas yang ditambahkan ke pasta zaitun sebelum pengepresan kedua.', ar: 'ماء ساخن يضاف إلى العجينة قبل عصرة ثانية.'
  }
});

dadosAcrescentar('palavras', {
  id: 'cardo',
  palavra: 'cardo',
  explicacao: {
    pt: 'Planta de flor roxa que nasce sozinha no monte; a sua flor serve de coalho.',
    en: 'Plant with a purple flower that grows wild in the countryside; its flower is used as rennet.',
    es: 'Planta de flor morada que nace sola en el monte; su flor sirve de cuajo.',
    fr: 'Plante à fleur violette qui pousse toute seule sur la colline ; sa fleur sert de présure.', de: 'Pflanze mit violetter Blüte, die von allein auf dem Hügel wächst; ihre Blüte dient als Lab.', it: 'Pianta dal fiore viola che nasce da sola sul monte; il suo fiore serve da caglio.', uk: 'Рослина з фіолетовою квіткою, що сама росте на пагорбах; її квітка служить заквашувачем.', ru: 'Растение с фиолетовым цветком, которое само растёт на холмах; его цветок помогает сделать сыр.', hi: 'बैंगनी फूल वाला काँटेदार पौधा जो पहाड़ी पर अपने-आप उगता है; इसका फूल दूध जमाने के काम आता है।', ind: 'Tanaman berbunga ungu yang tumbuh sendiri di bukit; bunganya dipakai sebagai pengental susu.', ar: 'نبتة بزهرة بنفسجية تنبت وحدها في التلال؛ زهرتها تستعمل منفحة للجبن.'
  }
});

dadosAcrescentar('palavras', {
  id: 'casta',
  palavra: 'casta',
  explicacao: {
    pt: 'o tipo de uva, como o Moscatel ou o Castelão.',
    en: 'the type of grape, like Moscatel or Castelão.',
    es: 'el tipo de uva, como el Moscatel o el Castelão.',
    fr: 'le type de raisin, comme le Moscatel ou le Castelão.', de: 'Die Art der Traube, wie der Moscatel oder der Castelão.', it: 'il tipo di uva, come il Moscatel o il Castelão.', uk: 'тип винограду, як-от Moscatel або Castelão.', ru: 'тип винограда, например мускат или Каштелан.', hi: 'अंगूर का प्रकार, जैसे मुश्कातेल या काश्तेलाउँ।', ind: 'jenis buah anggur, seperti Moscatel atau Castelão.', ar: 'نوع العنب، مثل الموسكاتيل أو كاستيلاو.'
  }
});

dadosAcrescentar('palavras', {
  id: 'choco',
  palavra: 'choco',
  explicacao: {
    pt: 'Animal marinho de corpo mole, parente do polvo e da lula, muito pescado no estuário do Sado.',
    en: 'Soft-bodied sea animal, a relative of the octopus and the squid, widely fished in the Sado estuary.',
    es: 'Animal marino de cuerpo blando, pariente del pulpo y del calamar, muy pescado en el estuario del Sado.',
    fr: 'Animal marin au corps mou, parent du poulpe et du calmar, très pêché dans l’estuaire du Sado.', de: 'Weiches Meerestier, verwandt mit Oktopus und Tintenfisch, das in der Sado-Mündung viel gefangen wird.', it: 'Animale marino dal corpo molle, parente del polpo e del calamaro, molto pescato nell’estuario del Sado.', uk: 'Морська тварина з м’яким тілом, родичка восьминога й кальмара, яку багато ловлять в естуарії Sado.', ru: 'Морское животное с мягким телом, родственник осьминога и кальмара; его много ловят в эстуарии Саду.', hi: 'नरम शरीर वाला समुद्री जीव, ऑक्टोपस और स्क्विड का रिश्तेदार, जिसे सादु के मुहाने में ख़ूब पकड़ा जाता है।', ind: 'Hewan laut bertubuh lunak, kerabat gurita dan cumi-cumi, yang banyak ditangkap di muara Sado.', ar: 'حيوان بحري رخو الجسم، قريب للأخطبوط والكالامار، يصطاد كثيرا في مصب نهر سادو.'
  }
});

dadosAcrescentar('palavras', {
  id: 'coalho',
  palavra: 'coalho',
  explicacao: {
    pt: 'Aquilo que faz o leite coalhar e virar queijo. No queijo de Azeitão vem da flor de cardo.',
    en: 'What makes milk curdle and turn into cheese. In Azeitão cheese it comes from the cardoon flower.',
    es: 'Lo que hace cuajar la leche y convertirla en queso. En el queso de Azeitão procede de la flor de cardo.',
    fr: 'Ce qui fait cailler le lait et le transforme en fromage. Dans le fromage d’Azeitão, elle vient de la fleur de chardon.', de: 'Das, was die Milch gerinnen lässt und zu Käse macht. Beim Käse aus Azeitão kommt es von der Distelblüte.', it: 'Ciò che fa cagliare il latte e lo trasforma in formaggio. Nel formaggio di Azeitão viene dal fiore del cardo.', uk: 'Те, від чого молоко згортається й стає сиром. У сирі з Azeitão його дає квітка будяка.', ru: 'То, от чего молоко свёртывается и становится сыром. Для сыра из Азейтана это цветок чертополоха.', hi: 'वह जो दूध को जमाकर पनीर बना देता है। अज़ेइताउँ के पनीर में यह कार्दु नाम के काँटेदार पौधे के फूल से आता है।', ind: 'Bahan yang membuat susu mengental dan menjadi keju. Pada keju dari Azeitão, bahan ini berasal dari bunga thistle.', ar: 'ما يجعل الحليب يتخثر ويصير جبنا. في جبن أزيتاو يأتي من زهرة الشوك.'
  }
});

dadosAcrescentar('palavras', {
  id: 'colhereiro',
  palavra: 'colhereiro',
  explicacao: {
    pt: 'Ave de bico comprido e achatado na ponta, como uma colher, que procura comida na água pouco funda.',
    en: 'Bird with a long bill, flattened at the tip like a spoon, that looks for food in shallow water.',
    es: 'Ave de pico largo y aplanado en la punta, como una cuchara, que busca comida en el agua poco profunda.',
    fr: 'Oiseau au long bec aplati au bout, comme une cuillère, qui cherche sa nourriture dans l’eau peu profonde.', de: 'Vogel mit langem Schnabel, der an der Spitze flach ist wie ein Löffel und im seichten Wasser nach Futter sucht.', it: 'Uccello dal becco lungo e appiattito in punta, come un cucchiaio, che cerca il cibo nell’acqua poco profonda.', uk: 'Птах із довгим дзьобом, пласким на кінці, як ложка, що шукає їжу на мілководді.', ru: 'Птица с длинным клювом, плоским на конце, как ложка; ищет корм на мелководье.', hi: 'लंबी चोंच वाला पक्षी, जिसकी चोंच का सिरा चम्मच जैसा चपटा होता है; यह कम गहरे पानी में खाना ढूँढता है।', ind: 'Burung berparuh panjang yang pipih di ujungnya, seperti sendok, yang mencari makan di air dangkal.', ar: 'طائر طويل المنقار، مفلطح في طرفه كالملعقة، يبحث عن طعامه في الماء الضحل.'
  }
});

dadosAcrescentar('palavras', {
  id: 'colmeia',
  palavra: 'colmeia',
  explicacao: {
    pt: 'Caixa onde vive uma colónia de abelhas e onde elas fazem o mel.',
    en: 'Box where a colony of bees lives and makes its honey.',
    es: 'Caja donde vive una colonia de abejas y donde hacen la miel.',
    fr: 'Caisse où vit une colonie d’abeilles et où elles font le miel.', de: 'Kasten, in dem ein Bienenvolk lebt und in dem die Bienen den Honig machen.', it: 'Cassetta dove vive una colonia di api e dove esse fanno il miele.', uk: 'Ящик, у якому живе бджолина родина і де бджоли роблять мед.', ru: 'Ящик, в котором живёт семья пчёл и где они делают мёд.', hi: 'वह डिब्बा जिसमें मधुमक्खियों की एक बस्ती रहती है और शहद बनाती है।', ind: 'Kotak tempat tinggal sekelompok lebah dan tempat mereka membuat madu.', ar: 'صندوق تعيش فيه جماعة من النحل وتصنع فيه العسل.'
  }
});

dadosAcrescentar('palavras', {
  id: 'covo',
  palavra: 'covo',
  explicacao: {
    pt: 'Armadilha de pesca, como uma gaiola, onde o choco ou o polvo entram e já não saem.',
    en: 'Fishing trap, like a cage, that cuttlefish or octopus go into and cannot get out of.',
    es: 'Trampa de pesca, como una jaula, en la que el choco o el pulpo entran y ya no salen.',
    fr: 'Piège de pêche, comme une cage, où la seiche ou le poulpe entrent et ne ressortent plus.', de: 'Fangvorrichtung wie ein Käfig, in die der Tintenfisch oder der Oktopus hineingeht und nicht mehr herauskommt.', it: 'Trappola da pesca, simile a una gabbia, dove la seppia o il polpo entrano e non escono più.', uk: 'Рибальська пастка, схожа на клітку: каракатиця чи восьминіг запливає досередини й уже не виходить.', ru: 'Рыболовная ловушка, похожая на клетку: каракатица или осьминог заходят в неё и уже не выходят.', hi: 'मछली पकड़ने का पिंजरे जैसा जाल, जिसमें कटलफ़िश या ऑक्टोपस घुस तो जाते हैं पर फिर निकल नहीं पाते।', ind: 'Perangkap ikan, seperti sangkar, tempat sotong atau gurita masuk dan tidak bisa keluar lagi.', ar: 'فخ صيد يشبه القفص، يدخله الحبار أو الأخطبوط ولا يخرج منه.'
  }
});

dadosAcrescentar('palavras', {
  id: 'cristalizador',
  palavra: 'cristalizador',
  explicacao: {
    pt: 'Tanque raso onde o sal cristaliza no fim do circuito da salina.',
    en: 'Shallow pond where the salt crystallizes at the end of the salina circuit.',
    es: 'Estanque poco profundo donde cristaliza la sal al final del circuito de la salina.',
    fr: 'Bassin peu profond où le sel cristallise à la fin du circuit de la saline.', de: 'Flaches Becken, in dem das Salz am Ende des Salinenkreislaufs kristallisiert.', it: 'Vasca bassa dove il sale cristallizza alla fine del circuito della salina.', uk: 'Мілкий басейн, де сіль кристалізується наприкінці циклу солеварні.', ru: 'Мелкий бассейн, где соль кристаллизуется в конце пути воды по солеварне.', hi: 'उथला हौज़ जहाँ नमक के खेत के आख़िरी हिस्से में नमक के क्रिस्टल बनते हैं।', ind: 'Kolam dangkal tempat garam mengkristal di akhir aliran tambak garam.', ar: 'حوض ضحل يتبلور فيه الملح في آخر مسار الملاحة.'
  }
});

dadosAcrescentar('palavras', {
  id: 'curtimenta',
  palavra: 'curtimenta',
  explicacao: {
    pt: 'o tempo em que o mosto fica em contacto com as cascas, para ganhar cor e aroma.',
    en: 'the time the must stays in contact with the skins, to gain colour and aroma.',
    es: 'el tiempo en que el mosto está en contacto con los hollejos, para ganar color y aroma.',
    fr: 'le temps pendant lequel le moût reste en contact avec les peaux, pour gagner en couleur et en arôme.',
    ptbr: 'o tempo em que o mosto fica em contato com as cascas, para ganhar cor e aroma.',
    de: 'Die Zeit, in der der Most mit den Schalen in Kontakt bleibt, um Farbe und Aroma zu gewinnen.', it: 'il tempo in cui il mosto resta a contatto con le bucce, per acquistare colore e aroma.', uk: 'час, коли сусло контактує зі шкіркою винограду, щоб набути кольору й аромату.', ru: 'время, когда сусло соприкасается с кожицей, чтобы набрать цвет и аромат.', hi: 'वह समय जब अंगूर-रस छिलकों के साथ रहता है, ताकि उसे रंग और ख़ुशबू मिले।', ind: 'waktu ketika sari anggur dibiarkan bersentuhan dengan kulit buahnya, supaya mendapat warna dan aroma.', ar: 'المدة التي يبقى فيها العصير ملامسا للقشور، ليكتسب اللون والرائحة.'
  }
});

dadosAcrescentar('palavras', {
  id: 'desboia',
  palavra: 'desbóia',
  explicacao: {
    pt: 'Primeiro descortiçamento de um sobreiro.',
    en: 'First stripping of a cork oak.',
    es: 'Primer descorche de un alcornoque.',
    fr: 'Premier démasclage d’un chêne-liège.', de: 'Erste Schälung einer Korkeiche.', it: 'Prima scortecciatura di una quercia da sughero.', uk: 'Перше знімання корку з коркового дуба.', ru: 'Первое снятие коры с пробкового дуба.', hi: 'कॉर्क ओक की छाल की पहली उतराई।', ind: 'Pengupasan gabus pertama dari sebatang pohon ek gabus.', ar: 'أول نزع لفلين شجرة بلوط فليني.'
  }
});

dadosAcrescentar('palavras', {
  id: 'dop',
  palavra: 'DOP',
  explicacao: {
    pt: 'Denominação de Origem Protegida: um nome protegido por lei, que só se usa se o produto vier daquela região.',
    en: 'PDO (Protected Designation of Origin): a name protected by law, used only if the product comes from that region.',
    es: 'DOP (Denominación de Origen Protegida): un nombre protegido por ley, que solo se usa si el producto viene de esa región.',
    fr: 'Appellation d’Origine Protégée : un nom protégé par la loi, qu’on ne peut utiliser que si le produit vient de cette région.', de: 'Geschützte Ursprungsbezeichnung: ein gesetzlich geschützter Name, der nur verwendet werden darf, wenn das Erzeugnis aus dieser Region kommt.', it: 'Denominazione di Origine Protetta: un nome protetto dalla legge, che si può usare solo se il prodotto viene da quella regione.', uk: 'Захищене найменування за походженням: назва, захищена законом, яку можна вживати, лише якщо продукт походить із того краю.', ru: 'Защищённое наименование места происхождения: название, защищённое законом, которое можно использовать, только если продукт сделан в этом краю.', hi: 'संरक्षित उत्पत्ति पदनाम: क़ानून से सुरक्षित नाम, जो तभी इस्तेमाल हो सकता है जब उत्पाद उसी इलाक़े से आए।', ind: 'Denominasi Asal yang Dilindungi: nama yang dilindungi undang-undang, yang hanya bisa dipakai kalau produknya berasal dari daerah itu.', ar: 'تسمية منشأ محمية: اسم يحميه القانون، ولا يستعمل إلا إذا جاء المنتج من تلك المنطقة.'
  }
});

dadosAcrescentar('palavras', {
  id: 'entrecasco',
  palavra: 'entrecasco',
  explicacao: {
    pt: 'Camada viva por baixo da cortiça, que o machado não pode ferir.',
    en: 'Living layer under the cork that the axe must not hurt.',
    es: 'Capa viva bajo el corcho que el hacha no debe dañar.',
    fr: 'Couche vivante sous le liège, que la hache ne doit pas blesser.', de: 'Lebendige Schicht unter dem Kork, die die Axt nicht verletzen darf.', it: 'Strato vivo sotto il sughero, che l’ascia non deve ferire.', uk: 'Жива шкірка під корком, якої сокира не сміє поранити.', ru: 'Живой слой под пробковой корой, который топор не должен ранить.', hi: 'कॉर्क के नीचे की जीवित परत, जिसे कुल्हाड़ी से चोट नहीं लगनी चाहिए।', ind: 'Lapisan hidup di bawah gabus, yang harus dijaga agar tidak terluka oleh kapak.', ar: 'طبقة حية تحت الفلين، لا يجوز أن تجرحها الفأس.'
  }
});

dadosAcrescentar('palavras', {
  id: 'estuario',
  palavra: 'estuário',
  explicacao: {
    pt: 'o sítio onde um rio entra no mar e a água doce se mistura com a salgada.',
    en: 'the place where a river meets the sea and fresh water mixes with salt water.',
    es: 'el lugar donde un río entra en el mar y el agua dulce se mezcla con la salada.',
    fr: 'l’endroit où un fleuve se jette dans la mer et où l’eau douce se mélange à l’eau salée.', de: 'Der Ort, an dem ein Fluss ins Meer mündet und sich das Süßwasser mit dem Salzwasser mischt.', it: 'il luogo dove un fiume sfocia nel mare e l’acqua dolce si mescola con quella salata.', uk: 'місце, де річка впадає в море і прісна вода змішується із солоною.', ru: 'место, где река впадает в море и пресная вода смешивается с солёной.', hi: 'वह जगह जहाँ नदी समुद्र में मिलती है और मीठा पानी खारे पानी से मिल जाता है।', ind: 'tempat sungai masuk ke laut dan air tawar bercampur dengan air asin.', ar: 'المكان الذي يدخل فيه نهر إلى البحر ويختلط فيه الماء العذب بالماء المالح.'
  }
});

dadosAcrescentar('palavras', {
  id: 'feirante',
  palavra: 'feirante',
  explicacao: {
    pt: 'pessoa que vende numa feira, na sua banca.',
    en: 'a person who sells at a fair, at their stall.',
    es: 'persona que vende en una feria, en su puesto.',
    fr: 'personne qui vend dans une foire, à son stand.', de: 'Person, die auf einem Jahrmarkt an ihrem Stand verkauft.', it: 'persona che vende in una fiera, al suo banco.', uk: 'людина, що торгує на ярмарку, у своїй ятці.', ru: 'человек, который торгует на ярмарке, за своим прилавком.', hi: 'वह व्यक्ति जो मेले में अपने स्टॉल पर सामान बेचता है।', ind: 'orang yang berjualan di pekan raya, di lapaknya.', ar: 'شخص يبيع في سوق، في كشكه.'
  }
});

dadosAcrescentar('palavras', {
  id: 'flor_de_sal',
  palavra: 'flor de sal',
  explicacao: {
    pt: 'Película fina de cristais que se forma à superfície da água da salina quando há evaporação intensa e tempo estável.',
    en: 'Thin film of crystals that forms on the surface of the salina water when evaporation is intense and the weather is stable.',
    es: 'Fina película de cristales que se forma en la superficie del agua de la salina cuando hay evaporación intensa y tiempo estable.',
    fr: 'Fine pellicule de cristaux qui se forme à la surface de l’eau de la saline quand l’évaporation est intense et le temps stable.', de: 'Dünne Haut aus Kristallen, die sich bei starker Verdunstung und beständigem Wetter auf der Wasseroberfläche der Saline bildet.', it: 'Sottile pellicola di cristalli che si forma sulla superficie dell’acqua della salina quando l’evaporazione è intensa e il tempo è stabile.', uk: 'Тонка плівка кристалів, що утворюється на поверхні води в солеварні під час сильного випаровування й сталої погоди.', ru: 'Тонкая плёнка кристаллов, которая появляется на поверхности воды в солеварне при сильном испарении и тихой погоде.', hi: 'क्रिस्टलों की पतली परत, जो तेज़ वाष्पीकरण और स्थिर मौसम में नमक के खेत के पानी की सतह पर बनती है।', ind: 'Lapisan tipis kristal yang terbentuk di permukaan air tambak garam saat penguapan kuat dan cuaca stabil.', ar: 'غشاء رقيق من البلورات يتكون على سطح ماء الملاحة حين يكون التبخر شديدا والطقس مستقرا.'
  }
});

dadosAcrescentar('palavras', {
  id: 'fortificar',
  palavra: 'fortificar',
  explicacao: {
    pt: 'juntar aguardente ao mosto para parar a fermentação: o vinho fica doce e mais forte.',
    en: 'to add spirit to the must to stop the fermentation: the wine stays sweet and gets stronger.',
    es: 'añadir aguardiente al mosto para detener la fermentación: el vino queda dulce y más fuerte.',
    fr: 'ajouter de l’eau-de-vie au moût pour arrêter la fermentation : le vin reste doux et devient plus fort.', de: 'Branntwein in den Most geben, um die Gärung zu stoppen: Der Wein wird süß und stärker.', it: 'aggiungere acquavite al mosto per fermare la fermentazione: il vino resta dolce e diventa più forte.', uk: 'додати спирт до сусла, щоб зупинити бродіння: вино стає солодким і міцнішим.', ru: 'добавить спирт в сусло, чтобы остановить брожение: вино остаётся сладким и становится крепче.', hi: 'किण्वन रोकने के लिए अंगूर-रस में ब्रांडी मिलाना: वाइन मीठी और ज़्यादा तेज़ बनती है।', ind: 'menambahkan brendi ke sari anggur untuk menghentikan fermentasi: anggurnya jadi manis dan lebih kuat.', ar: 'إضافة العرق إلى العصير لإيقاف التخمر: يصير النبيذ حلوا وأقوى.'
  }
});

dadosAcrescentar('palavras', {
  id: 'galga',
  palavra: 'galga',
  explicacao: {
    pt: 'Mó de pedra que esmaga a azeitona no lagar.',
    en: 'Stone wheel that crushes the olives in the mill.',
    es: 'Rueda de piedra que machaca la aceituna en la almazara.',
    fr: 'Meule de pierre qui écrase l’olive au Lagar.', de: 'Steinmühle, die im Lagar die Oliven zerquetscht.', it: 'Macina di pietra che schiaccia l’oliva nel frantoio.', uk: 'Кам’яний жорен, що розчавлює оливки в олійні.', ru: 'Каменный жернов, который давит оливки в маслодавильне.', hi: 'पत्थर की चक्की जो तेल-घानी में जैतून कुचलती है।', ind: 'Batu gilingan yang melumatkan buah zaitun di penggilingan zaitun.', ar: 'رحى حجرية تسحق الزيتون في معصرة الزيت.'
  }
});

dadosAcrescentar('palavras', {
  id: 'jeropiga',
  palavra: 'jeropiga',
  explicacao: {
    pt: 'bebida doce feita com mosto e aguardente, típica de festas como o São Martinho.',
    en: 'a sweet drink made from must and spirit, typical of festivals like St. Martin.',
    es: 'bebida dulce hecha con mosto y aguardiente, típica de fiestas como San Martín.',
    fr: 'boisson douce faite de moût et d’eau-de-vie, typique de fêtes comme la Saint-Martin.', de: 'Süßes Getränk aus Most und Branntwein, typisch für Feste wie Sankt Martin.', it: 'bevanda dolce fatta con mosto e acquavite, tipica di feste come San Martino.', uk: 'солодкий напій із сусла й спирту, типовий для свят, як-от День святого Мартина.', ru: 'сладкий напиток из сусла и спирта, обычный на праздниках вроде Дня святого Мартина.', hi: 'अंगूर-रस और ब्रांडी से बना मीठा पेय, जो साउँ मार्तिन्यु जैसे त्योहारों में ख़ास होता है।', ind: 'minuman manis yang dibuat dari sari anggur dan brendi, khas pesta seperti Hari Santo Martinus.', ar: 'مشروب حلو يصنع من العصير والعرق، معروف في أعياد مثل ساو مارتينيو.'
  }
});

dadosAcrescentar('palavras', {
  id: 'lagar',
  palavra: 'lagar',
  explicacao: {
    pt: 'o sítio onde se pisam e espremem as uvas.',
    en: 'the place where grapes are trodden and pressed.',
    es: 'el lugar donde se pisan y se exprimen las uvas.',
    fr: 'l’endroit où l’on foule et presse les raisins.', de: 'Der Ort, an dem die Trauben gestampft und ausgepresst werden.', it: 'il luogo dove si pigiano e si spremono le uve.', uk: 'місце, де топчуть і вичавлюють виноград.', ru: 'место, где топчут и выжимают виноград.', hi: 'वह जगह जहाँ अंगूर पैरों से कुचले और निचोड़े जाते हैं।', ind: 'tempat buah anggur diinjak dan diperas.', ar: 'المكان الذي يداس فيه العنب ويعصر.'
  }
});

dadosAcrescentar('palavras', {
  id: 'magusto',
  palavra: 'magusto',
  explicacao: {
    pt: 'festa de outono, por volta do São Martinho, em que se assam castanhas na fogueira e se prova o vinho novo.',
    en: "an autumn festival, around St. Martin's Day, where chestnuts are roasted on the bonfire and the new wine is tasted.",
    es: 'fiesta de otoño, en torno a San Martín, en la que se asan castañas en la hoguera y se prueba el vino nuevo.',
    fr: 'fête d’automne, vers la Saint-Martin, où l’on grille des châtaignes au feu et où l’on goûte le vin nouveau.', de: 'Herbstfest um Sankt Martin, bei dem man Kastanien am Feuer röstet und den neuen Wein kostet.', it: 'festa d’autunno, verso San Martino, in cui si arrostiscono le castagne sul fuoco e si assaggia il vino nuovo.', uk: 'осіннє свято близько Дня святого Мартина, коли на багатті печуть каштани й куштують молоде вино.', ru: 'осенний праздник около Дня святого Мартина, когда на костре жарят каштаны и пробуют молодое вино.', hi: 'पतझड़ का त्योहार, साउँ मार्तिन्यु के आसपास, जिसमें अलाव पर शाहबलूत भूने जाते हैं और नई वाइन चखी जाती है।', ind: 'pesta musim gugur, sekitar Hari Santo Martinus, ketika kastanye dipanggang di api unggun dan anggur baru dicicipi.', ar: 'عيد خريفي قرب ساو مارتينيو، تشوى فيه الكستناء على النار ويتذوق النبيذ الجديد.'
  }
});

dadosAcrescentar('palavras', {
  id: 'manteigadas',
  palavra: 'Manteigadas',
  explicacao: {
    pt: 'bairro de Setúbal onde fica o Parque Sant\'Iago, que é onde se faz a feira.',
    en: 'a neighbourhood of Setúbal where Parque Sant\'Iago is, which is where the fair is held.',
    es: 'barrio de Setúbal donde está el Parque Sant\'Iago, que es donde se hace la feria.',
    fr: 'quartier de Setúbal où se trouve le Parc Sant’Iago, là où se tient la foire.', de: 'Stadtteil von Setúbal, in dem der Sant’Iago-Park liegt, wo der Jahrmarkt stattfindet.', it: 'quartiere di Setúbal dove si trova il Parco Sant’Iago, che è dove si tiene la fiera.', uk: 'район Setúbal, де розташований парк Sant’Iago, у якому відбувається ярмарок.', ru: 'район Сетубала, где находится парк Сантьягу, в котором проходит ярмарка.', hi: 'सेतुबाल का एक मोहल्ला, जहाँ सांतियागु पार्क है, और वहीं मेला लगता है।', ind: 'kawasan di Setúbal tempat Parque Sant’Iago berada, yaitu tempat pekan raya diadakan.', ar: 'حي في سيتوبال فيه منتزه سانتياغو، حيث يقام السوق.'
  }
});

dadosAcrescentar('palavras', {
  id: 'maquia',
  palavra: 'maquia',
  explicacao: {
    pt: 'Pagamento em azeite que se dava ao lagar pelo trabalho.',
    en: 'Payment in olive oil given to the mill for its work.',
    es: 'Pago en aceite que se daba a la almazara por su trabajo.',
    fr: 'Paiement en huile d’olive que l’on donnait au Lagar pour le travail.', de: 'Bezahlung in Olivenöl, die man der Ölmühle für die Arbeit gab.', it: 'Pagamento in olio d’oliva che si dava al frantoio per il lavoro.', uk: 'Плата оливковою олією, яку давали олійні за роботу.', ru: 'Плата оливковым маслом, которую давали маслодавильне за работу.', hi: 'तेल-घानी को काम के बदले जैतून के तेल में दिया जाने वाला भुगतान।', ind: 'Bayaran berupa minyak zaitun yang diberikan kepada penggilingan zaitun sebagai upah kerjanya.', ar: 'أجرة بالزيت كانت تعطى لمعصرة الزيت مقابل عملها.'
  }
});

dadosAcrescentar('palavras', {
  id: 'marnoto',
  palavra: 'marnoto',
  explicacao: {
    pt: 'Salineiro que governa a água, a salinidade e a colheita numa salina.',
    en: 'Salt worker who manages the water, the salinity and the harvest in a salina.',
    es: 'Salinero que gobierna el agua, la salinidad y la cosecha en una salina.',
    fr: 'Saunier qui gère l’eau, la salinité et la récolte dans une saline.', de: 'Salinenarbeiter, der in einer Saline das Wasser, den Salzgehalt und die Ernte lenkt.', it: 'Salinaro che governa l’acqua, la salinità e la raccolta in una salina.', uk: 'Солевар, який керує водою, солоністю й збором солі в солеварні.', ru: 'Солевар, который управляет водой, солёностью и сбором соли на солеварне.', hi: 'नमक बनाने वाला, जो नमक के खेत में पानी, खारापन और फ़सल सँभालता है।', ind: 'Petani garam yang mengatur air, kadar garam, dan panen di tambak garam.', ar: 'عامل ملاحة يتحكم في الماء والملوحة والحصاد في الملاحة.'
  }
});

dadosAcrescentar('palavras', {
  id: 'mildio',
  palavra: 'míldio',
  explicacao: {
    pt: 'doença da vinha que aparece com humidade e chuva.',
    en: 'a vine disease that appears with humidity and rain.',
    es: 'enfermedad de la vid que aparece con humedad y lluvia.',
    fr: 'maladie de la vigne qui apparaît avec l’humidité et la pluie.', de: 'Rebkrankheit, die bei Feuchtigkeit und Regen auftritt.', it: 'malattia della vite che compare con l’umidità e la pioggia.', uk: 'хвороба виноградника, що з’являється за вологості й дощу.', ru: 'болезнь виноградника, которая появляется от сырости и дождя.', hi: 'बेल की बीमारी, जो नमी और बारिश में आती है।', ind: 'penyakit kebun anggur yang muncul karena lembap dan hujan.', ar: 'مرض يصيب الكرم ويظهر مع الرطوبة والمطر.'
  }
});

dadosAcrescentar('palavras', {
  id: 'miolo',
  palavra: 'miolo',
  explicacao: {
    pt: 'A parte branca de dentro do pinhão, depois de tirada a casca.',
    en: 'The white part inside the pine nut, after the shell is removed.',
    es: 'La parte blanca del interior del piñón, una vez quitada la cáscara.',
    fr: 'La partie blanche à l’intérieur du pignon, une fois la coque retirée.', de: 'Der weiße Teil im Inneren des Pinienkerns, nachdem die Schale entfernt wurde.', it: 'La parte bianca all’interno del pinolo, dopo aver tolto il guscio.', uk: 'Біла частина всередині кедрового горішка, коли зняти шкаралупу.', ru: 'Белая часть внутри орешка пинии, когда снята скорлупа.', hi: 'चिलगोज़े का अंदर का सफ़ेद हिस्सा, छिलका उतारने के बाद।', ind: 'Bagian putih di dalam kacang pinus, setelah kulitnya dibuang.', ar: 'الجزء الأبيض داخل حبة الصنوبر، بعد نزع قشرتها.'
  }
});

dadosAcrescentar('palavras', {
  id: 'molheiro',
  palavra: 'molheiro',
  explicacao: {
    pt: 'Quem recolhe as pranchas de cortiça que se soltam do sobreiro.',
    en: 'Worker who gathers the cork planks that come off the tree.',
    es: 'Trabajador que recoge las planchas de corcho que se sueltan del árbol.',
    fr: 'Celui qui ramasse les planches de liège détachées du chêne-liège.', de: 'Wer die Korkplatten einsammelt, die sich von der Korkeiche lösen.', it: 'Chi raccoglie le plance di sughero che si staccano dalla quercia da sughero.', uk: 'Той, хто збирає пластини корку, що відпадають від коркового дуба.', ru: 'Тот, кто собирает пласты пробки, отделившиеся от пробкового дуба.', hi: 'वह जो कॉर्क ओक से अलग होने वाले कॉर्क के तख़्ते इकट्ठा करता है।', ind: 'Orang yang mengumpulkan lembaran gabus yang lepas dari pohon ek gabus.', ar: 'من يجمع ألواح الفلين التي تنفصل عن شجرة البلوط الفليني.'
  }
});

dadosAcrescentar('palavras', {
  id: 'montado',
  palavra: 'montado',
  explicacao: {
    pt: 'paisagem de sobreiros, com pasto por baixo.',
    en: 'a landscape of cork oaks, with pasture underneath.',
    es: 'paisaje de alcornoques, con pasto debajo.',
    fr: 'paysage de chênes-lièges, avec des pâturages en dessous.', de: 'Landschaft aus Korkeichen mit Weide darunter.', it: 'paesaggio di querce da sughero, con il pascolo sotto.', uk: 'краєвид із коркових дубів, під якими пасовище.', ru: 'пейзаж из пробковых дубов с пастбищем под ними.', hi: 'कॉर्क ओक के पेड़ों वाला इलाक़ा, जिनके नीचे चरागाह होती है।', ind: 'bentang alam pohon ek gabus, dengan padang rumput di bawahnya.', ar: 'منظر من أشجار البلوط الفليني، وتحتها مرعى.'
  }
});

dadosAcrescentar('palavras', {
  id: 'mosto',
  palavra: 'mosto',
  explicacao: {
    pt: 'o sumo das uvas, antes de virar vinho.',
    en: 'grape juice, before it becomes wine.',
    es: 'el zumo de las uvas, antes de convertirse en vino.',
    fr: 'le jus des raisins, avant qu’il devienne du vin.',
    ptbr: 'o suco das uvas, antes de virar vinho.',
    de: 'Der Saft der Trauben, bevor er zu Wein wird.', it: 'il succo dell’uva, prima che diventi vino.', uk: 'виноградний сік, до того як він стане вином.', ru: 'сок винограда, пока он ещё не стал вином.', hi: 'अंगूरों का रस, वाइन बनने से पहले।', ind: 'perasan buah anggur, sebelum menjadi anggur.', ar: 'سائل العنب المعصور، قبل أن يصير نبيذا.'
  }
});

dadosAcrescentar('palavras', {
  id: 'nectar',
  palavra: 'néctar',
  explicacao: {
    pt: 'Líquido açucarado que as flores produzem e de que as abelhas fazem o mel.',
    en: 'Sugary liquid that flowers produce and that bees turn into honey.',
    es: 'Líquido azucarado que producen las flores y con el que las abejas hacen la miel.',
    fr: 'Liquide sucré que produisent les fleurs et dont les abeilles font le miel.', de: 'Zuckerhaltige Flüssigkeit, die die Blüten bilden und aus der die Bienen den Honig machen.', it: 'Liquido zuccherino che i fiori producono e di cui le api fanno il miele.', uk: 'Солодка рідина, яку виробляють квіти і з якої бджоли роблять мед.', ru: 'Сладкая жидкость, которую выделяют цветы и из которой пчёлы делают мёд.', hi: 'फूलों में बनने वाला मीठा तरल, जिससे मधुमक्खियाँ शहद बनाती हैं।', ind: 'Cairan manis yang dihasilkan bunga dan yang dibuat menjadi madu oleh lebah.', ar: 'سائل سكري تنتجه الأزهار ويصنع منه النحل العسل.'
  }
});

dadosAcrescentar('palavras', {
  id: 'oidio',
  palavra: 'oídio',
  explicacao: {
    pt: 'doença da vinha que aparece com calor, e deixa um pó esbranquiçado nas folhas.',
    en: 'a vine disease that appears with heat, and leaves a whitish powder on the leaves.',
    es: 'enfermedad de la vid que aparece con calor y deja un polvo blanquecino en las hojas.',
    fr: 'maladie de la vigne qui apparaît avec la chaleur et laisse une poudre blanchâtre sur les feuilles.', de: 'Rebkrankheit, die bei Hitze auftritt und einen weißlichen Staub auf den Blättern hinterlässt.', it: 'malattia della vite che compare con il caldo e lascia una polvere biancastra sulle foglie.', uk: 'хвороба виноградника, що з’являється в спеку й лишає на листі білуватий наліт.', ru: 'болезнь виноградника, которая появляется в жару и оставляет на листьях беловатый налёт.', hi: 'बेल की बीमारी, जो गर्मी में आती है और पत्तों पर सफ़ेद-सा पाउडर छोड़ जाती है।', ind: 'penyakit kebun anggur yang muncul saat panas, dan meninggalkan bubuk keputihan di daun.', ar: 'مرض يصيب الكرم ويظهر مع الحر، ويترك على الأوراق مسحوقا مائلا إلى البياض.'
  }
});

dadosAcrescentar('palavras', {
  id: 'ourico',
  palavra: 'ouriço',
  explicacao: {
    pt: 'a cápsula espinhosa que protege as castanhas e se abre no outono (não é o animal).',
    en: 'the spiny husk that protects the chestnuts and opens in autumn (not the animal).',
    es: 'la cápsula espinosa que protege las castañas y se abre en otoño (no es el animal).',
    fr: 'l’enveloppe épineuse qui protège les châtaignes et s’ouvre en automne (ce n’est pas l’animal).', de: 'Die stachelige Hülle, die die Kastanien schützt und sich im Herbst öffnet (nicht das Tier).', it: 'il riccio, l’involucro spinoso che protegge le castagne e si apre in autunno (non è l’animale).', uk: 'колюча оболонка, що захищає каштани й розкривається восени (не тварина).', ru: 'колючая оболочка, которая защищает каштаны и раскрывается осенью (это не животное).', hi: 'काँटेदार खोल जो शाहबलूत को बचाता है और पतझड़ में खुल जाता है (यह झाऊ चूहा नहीं है)।', ind: 'kulit berduri yang melindungi kastanye dan membuka di musim gugur (bukan hewan landak).', ar: 'الغلاف الشائك الذي يحمي الكستناء وينفتح في الخريف (وليس الحيوان).'
  }
});

dadosAcrescentar('palavras', {
  id: 'pinha',
  palavra: 'pinha',
  explicacao: {
    pt: 'Fruto do pinheiro, em forma de ovo, que guarda os pinhões lá dentro.',
    en: 'The fruit of the pine tree, egg-shaped, that keeps the pine nuts inside.',
    es: 'Fruto del pino, con forma de huevo, que guarda los piñones dentro.',
    fr: 'Fruit du pin, en forme d’œuf, qui garde les pignons à l’intérieur.', de: 'Frucht der Pinie, eiförmig, die die Pinienkerne in ihrem Inneren birgt.', it: 'Frutto del pino, a forma di uovo, che custodisce i pinoli al suo interno.', uk: 'Плід сосни, схожий на яйце, що ховає всередині кедрові горішки.', ru: 'Плод сосны в форме яйца, который хранит внутри орешки.', hi: 'चीड़ का फल, अंडे के आकार का, जिसके अंदर चिलगोज़े रहते हैं।', ind: 'Buah pohon pinus, berbentuk seperti telur, yang menyimpan kacang pinus di dalamnya.', ar: 'ثمرة شجرة الصنوبر، على شكل بيضة، تحفظ حب الصنوبر في داخلها.'
  }
});

dadosAcrescentar('palavras', {
  id: 'pinhal',
  palavra: 'pinhal',
  explicacao: {
    pt: 'Floresta de pinheiros.',
    en: 'A forest of pine trees.',
    es: 'Bosque de pinos.',
    fr: 'Forêt de pins.', de: 'Wald aus Pinien.', it: 'Foresta di pini.', uk: 'Сосновий ліс.', ru: 'Сосновый лес.', hi: 'चीड़ के पेड़ों का जंगल।', ind: 'Hutan pinus.', ar: 'غابة من أشجار الصنوبر.'
  }
});

dadosAcrescentar('palavras', {
  id: 'pousio',
  palavra: 'pousio',
  explicacao: {
    pt: 'terra deixada a descansar, sem plantar nada.',
    en: 'land left to rest, with nothing planted.',
    es: 'tierra que se deja descansar, sin plantar nada.',
    fr: 'terre laissée au repos, sans rien planter.', de: 'Land, das ruhen gelassen wird, ohne dass etwas gepflanzt wird.', it: 'terra lasciata a riposo, senza piantare niente.', uk: 'земля, яку лишають відпочивати, нічого не садячи.', ru: 'земля, оставленная отдыхать, без посадок.', hi: 'आराम के लिए छोड़ी गई ज़मीन, जिसमें कुछ नहीं बोया जाता।', ind: 'tanah yang dibiarkan beristirahat, tanpa ditanami apa pun.', ar: 'أرض تترك لترتاح، دون أن يزرع فيها شيء.'
  }
});

dadosAcrescentar('palavras', {
  id: 'redura',
  palavra: 'redura',
  explicacao: {
    pt: 'a colheita do sal nas salinas.',
    en: 'the salt harvest in the salt pans.',
    es: 'la cosecha de la sal en las salinas.',
    fr: 'la récolte du sel dans les salines.', de: 'Die Ernte des Salzes in den Salinen.', it: 'la raccolta del sale nelle saline.', uk: 'збір солі в солеварнях.', ru: 'сбор соли на солеварнях.', hi: 'नमक के खेतों में नमक की फ़सल इकट्ठा करना।', ind: 'panen garam di tambak garam.', ar: 'جني الملح في الملاحات.'
  }
});

dadosAcrescentar('palavras', {
  id: 'regadio',
  palavra: 'regadio',
  explicacao: {
    pt: 'Terreno que se rega com água de albufeiras ou canais, para as culturas crescerem no verão.',
    en: 'Land that is watered from reservoirs or canals so that crops can grow in summer.',
    es: 'Terreno que se riega con agua de embalses o canales para que los cultivos crezcan en verano.',
    fr: 'Terrain que l’on irrigue avec l’eau de retenues ou de canaux, pour que les cultures poussent en été.', de: 'Gelände, das mit Wasser aus Stauseen oder Kanälen bewässert wird, damit die Kulturen im Sommer wachsen.', it: 'Terreno che si irriga con l’acqua di bacini o canali, perché le colture crescano d’estate.', uk: 'Земля, яку зрошують водою з водосховищ або каналів, щоб улітку все росло.', ru: 'Земля, которую поливают водой из водохранилищ или каналов, чтобы посевы росли летом.', hi: 'ज़मीन जिसे जलाशयों या नहरों के पानी से सींचा जाता है, ताकि फ़सलें गर्मी में उग सकें।', ind: 'Lahan yang diairi dengan air dari waduk atau saluran, supaya tanaman bisa tumbuh di musim panas.', ar: 'أرض تسقى بماء السدود أو القنوات، كي تنمو المزروعات في الصيف.'
  }
});

dadosAcrescentar('palavras', {
  id: 'roaz',
  palavra: 'roaz',
  explicacao: {
    pt: 'Golfinho grande e robusto; no Sado vive uma comunidade que ali fica o ano inteiro.',
    en: 'Large, robust dolphin; in the Sado estuary there is a community that stays there all year round.',
    es: 'Delfín grande y robusto; en el Sado vive una comunidad que se queda allí todo el año.',
    fr: 'Grand dauphin robuste ; dans le Sado vit une communauté qui y reste toute l’année.', de: 'Großer, kräftiger Delfin; im Sado lebt eine Gemeinschaft, die das ganze Jahr dort bleibt.', it: 'Delfino grande e robusto; nel Sado vive una comunità che ci resta tutto l’anno.', uk: 'Великий і міцний дельфін; на Sado живе спільнота, що лишається там цілий рік.', ru: 'Крупный и крепкий дельфин; в Саду живёт стая, которая остаётся там круглый год.', hi: 'बड़ी और मज़बूत डॉल्फ़िन; सादु में इनका एक समुदाय है जो पूरे साल वहीं रहता है।', ind: 'Lumba-lumba besar dan kekar; di Sado ada satu kelompok yang tinggal di sana sepanjang tahun.', ar: 'دلفين كبير وقوي؛ في سادو تعيش جماعة منه تبقى هناك طوال السنة.'
  }
});

dadosAcrescentar('palavras', {
  id: 'rosmaninho',
  palavra: 'rosmaninho',
  explicacao: {
    pt: 'Planta aromática de flores roxas, parecida com a lavanda, comum nas serras e boa para as abelhas.',
    en: 'Aromatic plant with purple flowers, similar to lavender, common in the hills and good for bees.',
    es: 'Planta aromática de flores moradas, parecida a la lavanda, común en las sierras y buena para las abejas.',
    fr: 'Plante aromatique à fleurs violettes, semblable à la lavande, courante dans les montagnes et bonne pour les abeilles.', de: 'Aromatische Pflanze mit violetten Blüten, dem Lavendel ähnlich, häufig in den Bergen und gut für die Bienen.', it: 'Pianta aromatica dai fiori viola, simile alla lavanda, comune sulle montagne e buona per le api.', uk: 'Ароматна рослина з фіолетовими квітами, схожа на лаванду, поширена в горах і корисна для бджіл.', ru: 'Ароматное растение с фиолетовыми цветами, похожее на лаванду; часто встречается в горах и хорошо подходит пчёлам.', hi: 'बैंगनी फूलों वाला ख़ुशबूदार पौधा, लैवेंडर जैसा, जो पहाड़ों में आम है और मधुमक्खियों के लिए अच्छा है।', ind: 'Tanaman aromatik berbunga ungu, mirip lavender, yang umum di pegunungan dan baik untuk lebah.', ar: 'نبتة عطرية بأزهار بنفسجية، تشبه الخزامى، شائعة في الجبال ومفيدة للنحل.'
  }
});

dadosAcrescentar('palavras', {
  id: 'seira',
  palavra: 'seira',
  explicacao: {
    pt: 'Cesto redondo, de esparto, onde se põe a pasta da azeitona para a prensa.',
    en: 'Round esparto basket that holds the olive paste for the press.',
    es: 'Cesto redondo de esparto que sostiene la pasta de aceituna en la prensa.',
    fr: 'Panier rond, en sparte, où l’on met la pâte d’olive pour le pressoir.', de: 'Runder Korb aus Espartogras, in den die Olivenmasse für die Presse gelegt wird.', it: 'Cesto rotondo, di sparto, dove si mette la pasta delle olive per il torchio.', uk: 'Кругла кошиця з еспарто, у яку кладуть оливкову масу для преса.', ru: 'Круглая корзина из эспарто, в которую кладут оливковую массу для пресса.', hi: 'एस्पार्टो घास की गोल टोकरी, जिसमें कोल्हू के लिए पिसे जैतून का गूदा रखा जाता है।', ind: 'Keranjang bundar dari rumput esparto, tempat pasta zaitun ditaruh untuk dipres.', ar: 'سلة مستديرة من الحلفاء، يوضع فيها عجين الزيتون للعصر.'
  }
});

dadosAcrescentar('palavras', {
  id: 'soro',
  palavra: 'soro',
  explicacao: {
    pt: 'Líquido que sai do queijo quando se espreme a massa.',
    en: 'Liquid that comes out of the cheese when the curd is pressed.',
    es: 'Líquido que sale del queso cuando se prensa la masa.',
    fr: 'Liquide qui sort du fromage quand on presse la pâte.', de: 'Flüssigkeit, die aus dem Käse austritt, wenn die Masse ausgepresst wird.', it: 'Liquido che esce dal formaggio quando si spreme la massa.', uk: 'Рідина, що виходить із сиру, коли віджимають масу.', ru: 'Жидкость, которая вытекает из сыра, когда отжимают массу.', hi: 'पनीर का गूदा दबाने पर उससे निकलने वाला तरल।', ind: 'Cairan yang keluar dari keju saat adonannya diperas.', ar: 'السائل الذي يخرج من الجبن حين تعصر العجينة.'
  }
});

dadosAcrescentar('palavras', {
  id: 'souto',
  palavra: 'souto',
  explicacao: {
    pt: 'pomar de castanheiros.',
    en: 'an orchard of chestnut trees.',
    es: 'castañar: terreno poblado de castaños.',
    fr: 'verger de châtaigniers.', de: 'Obstgarten aus Kastanienbäumen.', it: 'frutteto di castagni.', uk: 'гай каштанів.', ru: 'каштановая роща.', hi: 'शाहबलूत के पेड़ों का बाग़।', ind: 'kebun pohon kastanye.', ar: 'بستان من أشجار الكستناء.'
  }
});

dadosAcrescentar('palavras', {
  id: 'tiradia',
  palavra: 'tiradia',
  explicacao: {
    pt: 'Campanha de extração da cortiça, de maio a agosto.',
    en: 'The cork harvest season, from May to August.',
    es: 'Campaña de extracción del corcho, de mayo a agosto.',
    fr: 'Campagne de levée du liège, de mai à août.', de: 'Die Zeit des Korkschälens, von Mai bis August.', it: 'Campagna di estrazione del sughero, da maggio ad agosto.', uk: 'Сезон знімання корку, з травня по серпень.', ru: 'Сезон снятия пробки, с мая по август.', hi: 'कॉर्क उतारने का मौसम, मई से अगस्त तक।', ind: 'Musim pengupasan gabus, dari Mei sampai Agustus.', ar: 'موسم نزع الفلين، من مايو إلى أغسطس.'
  }
});

dadosAcrescentar('palavras', {
  id: 'torna_viagem',
  palavra: 'torna-viagem',
  explicacao: {
    pt: 'vinho que ia de barco para terras distantes e voltava: a viagem melhorava-o.',
    en: 'wine that went by ship to faraway lands and came back: the voyage improved it.',
    es: 'vino que iba en barco a tierras lejanas y volvía: el viaje lo mejoraba.',
    fr: 'vin qui partait en bateau vers des terres lointaines et revenait : le voyage l’améliorait.', de: 'Wein, der per Schiff in ferne Länder fuhr und zurückkam: Die Reise machte ihn besser.', it: 'vino che partiva in barca verso terre lontane e tornava: il viaggio lo migliorava.', uk: 'вино, яке пливло кораблем у далекі краї й поверталося: подорож робила його кращим.', ru: 'вино, которое плыло на корабле в далёкие края и возвращалось: путешествие делало его лучше.', hi: 'वह वाइन जो जहाज़ से दूर देशों तक जाती थी और लौट आती थी: सफ़र उसे बेहतर बना देता था।', ind: 'anggur yang dibawa dengan kapal ke negeri-negeri jauh lalu kembali: perjalanannya membuatnya lebih baik.', ar: 'نبيذ كان يسافر بالسفينة إلى بلاد بعيدة ثم يعود: كانت الرحلة تحسنه.'
  }
});

dadosAcrescentar('palavras', {
  id: 'vinho_generoso',
  palavra: 'vinho generoso',
  explicacao: {
    pt: 'vinho a que se junta aguardente, por isso é mais forte e doce.',
    en: 'wine to which spirit is added, so it is stronger and sweet.',
    es: 'vino al que se añade aguardiente, por eso es más fuerte y dulce.',
    fr: 'vin auquel on ajoute de l’eau-de-vie, ce qui le rend plus fort et plus doux.', de: 'Wein, dem Branntwein zugesetzt wird, weshalb er stärker und süßer ist.', it: 'vino a cui si aggiunge acquavite, perciò è più forte e dolce.', uk: 'вино, до якого додають спирт, тому воно міцніше й солодше.', ru: 'вино, в которое добавляют спирт, поэтому оно крепче и слаще.', hi: 'वह वाइन जिसमें ब्रांडी मिलाई जाती है, इसलिए वह ज़्यादा तेज़ और मीठी होती है।', ind: 'anggur yang ditambah brendi, sehingga lebih kuat dan manis.', ar: 'نبيذ يضاف إليه العرق، لذلك هو أقوى وأحلى.'
  }
});
