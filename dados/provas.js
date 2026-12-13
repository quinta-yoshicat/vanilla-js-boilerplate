// Ficheiro de dados — ver dados/LEIAME.md. A Prova às cegas (js/prova.js): cada entrada acrescenta-se com
// dadosAcrescentar('provas', { id, cor, texto: { pt, en, es } }) (js/dados.js). cor: 1 Jovem, 2 Dourado, 3 Âmbar, 4 Cobre.
// Uma descrição fala só de cor, aroma e de «pouco» ou «muito» descanso, sem números, «dias», «horas» nem «anos», e nunca
// diz o nome de uma cor (seria dar a resposta). Com ensino: true é a linha que ensina a cor (uma por cor), e essa diz o
// nome da sua cor. As palavras seguem as que o jogo já usa («mel e frutos secos», «figo e noz») e a Enciclopédia
// («As cores do tempo»: com o tempo o Moscatel escurece; o mais velho é o mais escuro, com laivos avermelhados).

// Jovem: pouco descanso
dadosAcrescentar('provas', { id: 'prova_jovem_1', cor: 1, texto: {
  pt: 'Cor de palha clara, cheira a uva fresca e a flor de laranjeira. Mal descansou na Cave.',
  en: 'Pale straw colour, smells of fresh grapes and orange blossom. It barely rested in the Cellar.',
  es: 'Color paja claro, huele a uva fresca y a azahar. Apenas reposó en la Cava.',
  fr: 'Couleur de paille claire, sent le raisin frais et la fleur d’oranger. Il a à peine reposé dans la Cave.',
  de: 'Helle Strohfarbe, es duftet nach frischen Trauben und nach Orangenblüten. Im Keller hat er kaum geruht.', it: 'Colore paglierino chiaro, profuma di uva fresca e di fiori d’arancio. Ha riposato appena nella Cella.', uk: 'Колір світлої соломи, пахне свіжим виноградом і квітом апельсина. Ледве встигло відпочити в Льоху.', ru: 'Цвет светлой соломы, пахнет свежим виноградом и цветами апельсина. Едва успело отдохнуть в Погребе.', hi: 'हल्का भूसे जैसा रंग, ताज़े अंगूर और संतरे के फूलों की ख़ुशबू। तहख़ाने में ज़रा-सा ही आराम किया है।', ind: 'Warnanya seperti jerami pucat, beraroma buah anggur segar dan bunga jeruk. Nyaris belum beristirahat di Ruang Bawah Tanah.', ar: 'لون القش الفاتح، رائحة عنب طازج وزهر البرتقال. بالكاد ارتاح في القبو.'
} });
dadosAcrescentar('provas', { id: 'prova_jovem_2', cor: 1, texto: {
  pt: 'Quase transparente, com reflexos verdes. No nariz, casca de limão e uva acabada de colher.',
  en: 'Almost clear, with green glints. Lemon peel and just-picked grapes on the nose.',
  es: 'Casi transparente, con reflejos verdes. En nariz, piel de limón y uva recién cogida.',
  fr: 'Presque transparent, avec des reflets verts. Au nez, zeste de citron et raisin tout juste cueilli.',
  de: 'Fast durchsichtig, mit grünen Reflexen. In der Nase Zitronenschale und frisch gepflückte Trauben.', it: 'Quasi trasparente, con riflessi verdi. Al naso, scorza di limone e uva appena colta.', uk: 'Майже прозоре, із зеленими відблисками. У носі лимонна шкірка й щойно зібраний виноград.', ru: 'Почти прозрачное, с зелёными отблесками. В носу лимонная цедра и только что собранный виноград.', hi: 'लगभग पारदर्शी, हरी झलक के साथ। सूँघने पर नींबू का छिलका और अभी-अभी तोड़े गए अंगूर।', ind: 'Hampir bening, dengan kilau kehijauan. Di hidung, kulit lemon dan buah anggur yang baru dipetik.', ar: 'شبه شفاف، بانعكاسات خضراء. في الأنف قشر ليمون وعنب قطف للتو.'
} });
dadosAcrescentar('provas', { id: 'prova_jovem_3', cor: 1, texto: {
  pt: 'Claro como a luz da manhã, leve na boca, a lembrar flores do campo e fruta fresca.',
  en: 'Light as the morning sun, delicate in the mouth, with wild flowers and fresh fruit.',
  es: 'Claro como la luz de la mañana, ligero en boca, con flores del campo y fruta fresca.',
  fr: 'Clair comme la lumière du matin, léger en bouche, avec des fleurs des champs et des fruits frais.',
  de: 'Klar wie das Licht am Morgen, leicht im Mund, mit Wiesenblumen und frischem Obst.', it: 'Chiaro come la luce del mattino, leggero in bocca, con fiori di campo e frutta fresca.', uk: 'Світле, як ранкове світло, легке в роті, нагадує польові квіти й свіжі фрукти.', ru: 'Светлое, как утренний свет, лёгкое во рту, напоминает полевые цветы и свежие фрукты.', hi: 'सुबह की रोशनी जैसी साफ़, मुँह में हल्की, जंगली फूलों और ताज़े फलों की याद दिलाती हुई।', ind: 'Jernih seperti cahaya pagi, ringan di mulut, mengingatkan pada bunga liar dan buah segar.', ar: 'صاف كضوء الصباح، خفيف في الفم، يذكر بأزهار الحقول والفاكهة الطازجة.'
} });
dadosAcrescentar('provas', { id: 'prova_jovem_4', cor: 1, texto: {
  pt: 'Amarelo muito claro, cheiro a jasmim e a uva madura. Descansou pouco e nota-se.',
  en: 'Very pale yellow, smelling of jasmine and ripe grapes. A short rest, and it shows.',
  es: 'Amarillo muy claro, huele a jazmín y a uva madura. Reposó poco y se nota.',
  fr: 'Jaune très pâle, parfum de jasmin et de raisin mûr. Il a peu reposé, et ça se sent.',
  de: 'Ganz helles Gelb, es duftet nach Jasmin und reifen Trauben. Er hat wenig geruht, und man merkt es.', it: 'Giallo molto chiaro, profumo di gelsomino e di uva matura. Ha riposato poco, e si sente.', uk: 'Дуже світло-жовте, пахне жасмином і стиглим виноградом. Відпочивало мало, і це відчутно.', ru: 'Очень светло-жёлтое, пахнет жасмином и спелым виноградом. Отдыхало мало, и это чувствуется.', hi: 'बहुत हल्का पीला, चमेली और पके अंगूर की ख़ुशबू। कम आराम किया है, और यह पता चलता है।', ind: 'Kuning pucat sekali, beraroma melati dan buah anggur matang. Istirahatnya singkat, dan itu terasa.', ar: 'أصفر فاتح جدا، رائحة ياسمين وعنب ناضج. ارتاح قليلا ويظهر ذلك.'
} });
dadosAcrescentar('provas', { id: 'prova_jovem_5', cor: 1, texto: {
  pt: 'Brilhante e pálido, fresco e frutado, como quem acabou de sair do lagar.',
  en: 'Bright and pale, fresh and fruity, as if it had just left the wine press.',
  es: 'Brillante y pálido, fresco y afrutado, como recién salido del lagar.',
  fr: 'Brillant et pâle, frais et fruité, comme s’il sortait tout juste du Lagar.',
  de: 'Glänzend und blass, frisch und fruchtig, wie frisch aus der Kelter.', it: 'Brillante e pallido, fresco e fruttato, come se uscisse allora dal Lagar.', uk: 'Блискуче й бліде, свіже й фруктове, наче щойно з Лагаря.', ru: 'Блестящее и бледное, свежее и фруктовое, будто только что из давильни.', hi: 'चमकीली और फीकी, ताज़ी और फलों से भरी, जैसे अभी-अभी लागार से निकली हो।', ind: 'Berkilau dan pucat, segar dan beraroma buah, seperti baru keluar dari Lagar.', ar: 'لامع وشاحب، منعش وفاكهي، كمن خرج للتو من المعصرة.'
} });
dadosAcrescentar('provas', { id: 'prova_ensino_jovem', cor: 1, ensino: true, texto: {
  pt: 'Jovem: pouco tempo na Cave, cor clara e aromas frescos de uva e flor.',
  en: 'Young: a short time in the Cellar, pale colour and fresh aromas of grape and flowers.',
  es: 'Joven: poco tiempo en la Cava, color claro y aromas frescos de uva y flores.',
  fr: 'Jeune : peu de temps dans la Cave, couleur claire et arômes frais de raisin et de fleurs.',
  de: 'Jung: kurze Zeit im Keller, helle Farbe und frische Aromen von Traube und Blüte.', it: 'Giovane: poco tempo nella Cella, colore chiaro e aromi freschi di uva e di fiori.', uk: 'Молоде: мало часу в Льоху, світлий колір і свіжі аромати винограду й квітів.', ru: 'Молодое: мало времени в Погребе, светлый цвет и свежие ароматы винограда и цветов.', hi: 'युवा: तहख़ाने में थोड़ा समय, हल्का रंग और अंगूर व फूलों की ताज़ा ख़ुशबू।', ind: 'Muda: sebentar saja di Ruang Bawah Tanah, warnanya terang dan aromanya segar, buah anggur dan bunga.', ar: 'فتي: وقت قصير في القبو، لون فاتح وروائح طازجة من العنب والزهر.'
} });

// Dourado: algum descanso
dadosAcrescentar('provas', { id: 'prova_dourado_1', cor: 2, texto: {
  pt: 'Cor de ouro brilhante, cheira a mel novo e a casca de laranja.',
  en: 'Bright gold colour, smells of new honey and orange peel.',
  es: 'Color oro brillante, huele a miel nueva y a piel de naranja.',
  fr: 'Couleur d’or brillant, sent le miel nouveau et l’écorce d’orange.',
  de: 'Leuchtende Farbe wie die Sonne am Mittag, es duftet nach neuem Honig und Orangenschale.', it: 'Colore oro brillante, profuma di miele nuovo e di scorza d’arancia.', uk: 'Колір яскравого сонця, пахне свіжим медом і апельсиновою шкіркою.', ru: 'Цвет яркого солнца, пахнет свежим мёдом и апельсиновой коркой.', hi: 'चमकते सोने जैसा रंग, नए शहद और संतरे के छिलके की ख़ुशबू।', ind: 'Warnanya kuning berkilau seperti logam mulia, beraroma madu baru dan kulit jeruk.', ar: 'لون المعدن الثمين اللامع، رائحة عسل جديد وقشر برتقال.'
} });
dadosAcrescentar('provas', { id: 'prova_dourado_2', cor: 2, texto: {
  pt: 'Amarelo carregado e luminoso, com damasco e flor de laranjeira já mais doces.',
  en: 'Deep, luminous yellow, with apricot and orange blossom, already sweeter.',
  es: 'Amarillo intenso y luminoso, con albaricoque y azahar, ya más dulces.',
  fr: 'Jaune intense et lumineux, avec de l’abricot et de la fleur d’oranger, déjà plus doux.',
  de: 'Kräftiges, strahlendes Gelb, mit Aprikose und Orangenblüte, schon etwas süßer.', it: 'Giallo intenso e luminoso, con albicocca e fiori d’arancio già più dolci.', uk: 'Насичене й сяйливе жовте, з абрикосом і квітом апельсина, уже солодшими.', ru: 'Насыщенное и сияющее жёлтое, с абрикосом и цветами апельсина, уже более сладкими.', hi: 'गहरा और चमकदार पीला, ख़ुबानी और संतरे के फूलों के साथ, जो अब ज़्यादा मीठे लगते हैं।', ind: 'Kuning pekat dan bercahaya, dengan aprikot dan bunga jeruk yang sudah lebih manis.', ar: 'أصفر غامق ومضيء، بمشمش وزهر برتقال صارا أحلى.'
} });
dadosAcrescentar('provas', { id: 'prova_dourado_3', cor: 2, texto: {
  pt: 'Cor de sol de fim de tarde, mel claro e pêssego maduro no nariz.',
  en: 'The colour of the late afternoon sun, light honey and ripe peach on the nose.',
  es: 'Color de sol al atardecer, miel clara y melocotón maduro en nariz.',
  fr: 'Couleur de soleil de fin d’après-midi, miel clair et pêche mûre au nez.',
  de: 'Farbe der Sonne am späten Nachmittag, heller Honig und reifer Pfirsich in der Nase.', it: 'Colore del sole di fine pomeriggio, miele chiaro e pesca matura al naso.', uk: 'Колір вечірнього сонця, світлий мед і стиглий персик у носі.', ru: 'Цвет вечернего солнца, светлый мёд и спелый персик в носу.', hi: 'ढलती शाम के सूरज जैसा रंग, सूँघने पर हल्का शहद और पका आड़ू।', ind: 'Warnanya seperti matahari sore, madu terang dan persik matang di hidung.', ar: 'لون شمس الغروب، عسل فاتح وخوخ ناضج في الأنف.'
} });
dadosAcrescentar('provas', { id: 'prova_dourado_4', cor: 2, texto: {
  pt: 'Brilho de ouro polido, aroma de alperce seco e uma pitada de mel.',
  en: 'Polished gold shine, aromas of dried apricot and a touch of honey.',
  es: 'Brillo de oro pulido, aroma de orejón y un toque de miel.',
  fr: 'Éclat d’or poli, arôme d’abricot sec et une pointe de miel.',
  de: 'Glanz wie polierter Messing, Duft von getrockneter Aprikose und eine Prise Honig.', it: 'Riflesso di oro lucido, aroma di albicocca secca e un pizzico di miele.', uk: 'Блиск полірованого металу, аромат сушеного абрикоса й дрібка меду.', ru: 'Блеск начищенного металла, аромат сушёного абрикоса и щепотка мёда.', hi: 'पॉलिश किए सोने जैसी चमक, सूखी ख़ुबानी की ख़ुशबू और चुटकी भर शहद।', ind: 'Kilaunya seperti perhiasan yang digosok, aroma aprikot kering dan sejumput madu.', ar: 'بريق حلية مصقولة، رائحة مشمش مجفف ولمسة عسل.'
} });
dadosAcrescentar('provas', { id: 'prova_dourado_5', cor: 2, texto: {
  pt: 'Já não é pálido nem escuro: cor de ouro, com damasco maduro e um fio de mel novo.',
  en: 'Neither pale nor dark any more: gold, with ripe apricot and a thread of new honey.',
  es: 'Ya no es pálido ni oscuro: color oro, con albaricoque maduro y un hilo de miel nueva.',
  fr: 'Il n’est plus ni pâle ni sombre : couleur d’or, avec de l’abricot mûr et un filet de miel nouveau.',
  de: 'Weder blass noch dunkel: strahlende Farbe, mit reifer Aprikose und einem Hauch von neuem Honig.', it: 'Non è più pallido né scuro: colore oro, con albicocca matura e un filo di miele nuovo.', uk: 'Уже не бліде й не темне: сонячний колір, зі стиглим абрикосом і ниточкою свіжого меду.', ru: 'Уже не бледное и не тёмное: солнечный цвет, спелый абрикос и капелька свежего мёда.', hi: 'अब न फीका है, न गहरा: सोने जैसा रंग, पकी ख़ुबानी और नए शहद की एक धार।', ind: 'Tidak lagi pucat, belum juga gelap: kuning cerah, dengan aprikot matang dan sentuhan madu baru.', ar: 'لم يعد شاحبا ولا داكنا: لون الشمس، بمشمش ناضج وخيط من عسل جديد.'
} });
dadosAcrescentar('provas', { id: 'prova_ensino_dourado', cor: 2, ensino: true, texto: {
  pt: 'Dourado: algum descanso na Cave, cor de ouro e aromas de mel e laranja.',
  en: 'Golden: some rest in the Cellar, gold colour and aromas of honey and orange.',
  es: 'Dorado: algo de reposo en la Cava, color oro y aromas de miel y naranja.',
  fr: 'Doré : un peu de repos dans la Cave, couleur d’or et arômes de miel et d’orange.',
  de: 'Gold: etwas Ruhe im Keller, goldene Farbe und Aromen von Honig und Orange.', it: 'Dorato: un po’ di riposo nella Cella, colore oro e aromi di miele e di arancia.', uk: 'Золотисте: трохи відпочинку в Льоху, колір золота й аромати меду та апельсина.', ru: 'Золотистое: немного отдыха в Погребе, цвет золота и ароматы мёда и апельсина.', hi: 'सुनहरा: तहख़ाने में कुछ आराम, सोने जैसा रंग और शहद व संतरे की ख़ुशबू।', ind: 'Keemasan: cukup beristirahat di Ruang Bawah Tanah, warnanya seperti emas dan aromanya madu dan jeruk.', ar: 'ذهبي: بعض الراحة في القبو، لون الذهب وروائح عسل وبرتقال.'
} });

// Âmbar: mais descanso
dadosAcrescentar('provas', { id: 'prova_ambar_1', cor: 3, texto: {
  pt: 'Cor de mel escuro, cheira a mel e frutos secos. Já descansou bastante na Cave.',
  en: 'The colour of dark honey, smells of honey and dried fruit. It has rested a good while in the Cellar.',
  es: 'Color de miel oscura, huele a miel y frutos secos. Ya reposó bastante en la Cava.',
  fr: 'Couleur de miel foncé, sent le miel et les fruits secs. Il a déjà bien longtemps reposé dans la Cave.',
  de: 'Farbe von dunklem Honig, es duftet nach Honig und Trockenfrüchten. Er hat schon ziemlich lange im Keller geruht.', it: 'Colore di miele scuro, profuma di miele e di frutta secca. Ha già riposato a lungo nella Cella.', uk: 'Колір темного меду, пахне медом і сухофруктами. Уже добре відпочило в Льоху.', ru: 'Цвет тёмного мёда, пахнет мёдом и сухофруктами. Уже хорошо отдохнуло в Погребе.', hi: 'गहरे शहद जैसा रंग, शहद और सूखे मेवों की ख़ुशबू। तहख़ाने में काफ़ी आराम किया है।', ind: 'Warnanya seperti madu gelap, beraroma madu dan buah kering. Sudah lama beristirahat di Ruang Bawah Tanah.', ar: 'لون عسل داكن، رائحة عسل ومكسرات. ارتاح كثيرا في القبو.'
} });
dadosAcrescentar('provas', { id: 'prova_ambar_2', cor: 3, texto: {
  pt: 'Tom de topázio, com aroma de tâmara e de laranja cristalizada.',
  en: 'Topaz tone, with date and candied orange on the nose.',
  es: 'Tono topacio, con dátil y naranja confitada en nariz.',
  fr: 'Teinte topaze, avec un arôme de datte et d’orange confite.',
  de: 'Der Ton eines Topas, mit dem Aroma von Datteln und kandierter Orange.', it: 'Tono di topazio, con aroma di dattero e di arancia candita.', uk: 'Топазовий тон, з ароматом фініка й зацукрованого апельсина.', ru: 'Оттенок топаза, с ароматом фиников и засахаренного апельсина.', hi: 'पुखराज जैसा रंग, खजूर और चाशनी वाले संतरे की ख़ुशबू के साथ।', ind: 'Warnanya seperti batu topaz, dengan aroma kurma dan jeruk manisan.', ar: 'بلون التوباز، برائحة التمر والبرتقال المسكر.'
} });
dadosAcrescentar('provas', { id: 'prova_ambar_3', cor: 3, texto: {
  pt: 'Cor de chá forte e brilhante, com tâmara e passas no nariz.',
  en: 'Like strong, bright tea, with dates and raisins on the nose.',
  es: 'Como un té fuerte y brillante, con dátiles y pasas en nariz.',
  fr: 'Couleur de thé fort et brillant, avec de la datte et des raisins secs au nez.',
  de: 'Farbe von starkem, glänzendem Tee, mit Datteln und Rosinen in der Nase.', it: 'Colore di tè forte e brillante, con dattero e uvetta al naso.', uk: 'Колір міцного й блискучого чаю, з фініком і родзинками в носі.', ru: 'Цвет крепкого блестящего чая, с финиками и изюмом в носу.', hi: 'तेज़ और चमकदार चाय जैसा रंग, सूँघने पर खजूर और किशमिश।', ind: 'Warnanya seperti teh kental yang berkilau, dengan kurma dan kismis di hidung.', ar: 'لون شاي قوي ولامع، بتمر وزبيب في الأنف.'
} });
dadosAcrescentar('provas', { id: 'prova_ambar_4', cor: 3, texto: {
  pt: 'Tom de mel escuro, aroma de passas e de amêndoa torrada.',
  en: 'Dark honey tone, aromas of raisins and toasted almond.',
  es: 'Tono de miel oscura, aromas de pasas y almendra tostada.',
  fr: 'Teinte de miel foncé, arômes de raisins secs et d’amande grillée.',
  de: 'Ton von dunklem Honig, Aroma von Rosinen und gerösteten Mandeln.', it: 'Tono di miele scuro, aroma di uvetta e di mandorla tostata.', uk: 'Тон темного меду, аромат родзинок і смаженого мигдалю.', ru: 'Оттенок тёмного мёда, аромат изюма и жареного миндаля.', hi: 'गहरे शहद जैसा रंग, किशमिश और भुने बादाम की ख़ुशबू।', ind: 'Warnanya seperti madu gelap, aroma kismis dan almond panggang.', ar: 'درجة عسل داكن، رائحة زبيب ولوز محمص.'
} });
dadosAcrescentar('provas', { id: 'prova_ambar_5', cor: 3, texto: {
  pt: 'Cor de mel de castanheiro, com aromas de frutos secos e de passas.',
  en: 'The colour of chestnut honey, with dried fruit and raisins.',
  es: 'Color de miel de castaño, con frutos secos y pasas.',
  fr: 'Couleur de miel de châtaignier, avec des arômes de fruits secs et de raisins secs.',
  de: 'Farbe von Kastanienhonig, mit Aromen von Trockenfrüchten und Rosinen.', it: 'Colore di miele di castagno, con aromi di frutta secca e di uvetta.', uk: 'Колір каштанового меду, з ароматами сухофруктів і родзинок.', ru: 'Цвет каштанового мёда, с ароматами сухофруктов и изюма.', hi: 'शाहबलूत के शहद जैसा रंग, सूखे मेवों और किशमिश की ख़ुशबू के साथ।', ind: 'Warnanya seperti madu pohon kastanye, dengan aroma buah kering dan kismis.', ar: 'لون عسل الكستناء، بروائح مكسرات وزبيب.'
} });
dadosAcrescentar('provas', { id: 'prova_ensino_ambar', cor: 3, ensino: true, texto: {
  pt: 'Âmbar: mais tempo na Cave, aromas de mel e frutos secos.',
  en: 'Amber: more time in the Cellar, aromas of honey and dried fruit.',
  es: 'Ámbar: más tiempo en la Cava, aromas de miel y frutos secos.',
  fr: 'Ambré : plus de temps dans la Cave, arômes de miel et de fruits secs.',
  de: 'Bernstein: mehr Zeit im Keller, Aromen von Honig und Trockenfrüchten.', it: 'Ambra: più tempo nella Cella, aromi di miele e di frutta secca.', uk: 'Бурштинове: довше в Льоху, аромати меду й сухофруктів.', ru: 'Янтарное: дольше в Погребе, ароматы мёда и сухофруктов.', hi: 'एंबर: तहख़ाने में और ज़्यादा समय, शहद और सूखे मेवों की ख़ुशबू।', ind: 'Ambar: lebih lama di Ruang Bawah Tanah, aroma madu dan buah kering.', ar: 'كهرماني: وقت أطول في القبو، روائح عسل ومكسرات.'
} });

// Cobre: o que mais descansou
dadosAcrescentar('provas', { id: 'prova_cobre_1', cor: 4, texto: {
  pt: 'Reflexos avermelhados, cheira a noz, caramelo e café. É o que mais descansou.',
  en: 'Reddish glints, smells of walnut, caramel and coffee. The one that rested the longest.',
  es: 'Reflejos rojizos, huele a nuez, caramelo y café. Es el que más reposó.',
  fr: 'Reflets rougeâtres, sent la noix, le caramel et le café. C’est celui qui a le plus reposé.',
  de: 'Rötliche Reflexe, es duftet nach Walnuss, Karamell und Kaffee. Er hat am längsten geruht.', it: 'Riflessi rossastri, profuma di noce, caramello e caffè. È quello che ha riposato di più.', uk: 'Червонуваті відблиски, пахне волоським горіхом, карамеллю й кавою. Відпочивало найдовше.', ru: 'Красноватые отблески, пахнет грецким орехом, карамелью и кофе. Отдыхало дольше всех.', hi: 'लालिमा लिए झलक, अखरोट, कैरेमल और कॉफ़ी की ख़ुशबू। सबसे ज़्यादा आराम इसी ने किया है।', ind: 'Kilau kemerahan, beraroma kenari, karamel, dan kopi. Inilah yang paling lama beristirahat.', ar: 'انعكاسات مائلة إلى الحمرة، رائحة جوز وكراميل وقهوة. هو الأطول راحة.'
} });
dadosAcrescentar('provas', { id: 'prova_cobre_2', cor: 4, texto: {
  pt: 'Escuro e profundo, quase castanho, com figo e noz e um final muito comprido.',
  en: 'Dark and deep, almost brown, with fig and walnut and a very long finish.',
  es: 'Oscuro y profundo, casi marrón, con higo y nuez y un final muy largo.',
  fr: 'Sombre et profond, presque brun, avec de la figue et de la noix et une finale très longue.',
  de: 'Dunkel und tief, fast braun, mit Feige und Walnuss und einem sehr langen Abgang.', it: 'Scuro e profondo, quasi marrone, con fico e noce e un finale molto lungo.', uk: 'Темне й глибоке, майже каштанове, з інжиром і волоським горіхом і дуже довгим післясмаком.', ru: 'Тёмное и глубокое, почти коричневое, с инжиром и грецким орехом и очень долгим послевкусием.', hi: 'गहरा और भरपूर, लगभग भूरा, अंजीर और अखरोट के साथ, और स्वाद बहुत देर तक टिकता है।', ind: 'Gelap dan dalam, hampir cokelat, dengan buah ara dan kenari dan rasa akhir yang panjang sekali.', ar: 'داكن وعميق، يكاد يكون بنيا، بتين وجوز وختام طويل جدا.'
} });
dadosAcrescentar('provas', { id: 'prova_cobre_3', cor: 4, texto: {
  pt: 'Cor de mogno com laivos vermelhos, aroma de cacau e de laranja amarga.',
  en: 'Mahogany with red streaks, aromas of cocoa and bitter orange.',
  es: 'Caoba con vetas rojas, aromas de cacao y naranja amarga.',
  fr: 'Couleur acajou aux veines rouges, arômes de cacao et d’orange amère.',
  de: 'Farbe von Mahagoni mit roten Schimmern, Aroma von Kakao und bitterer Orange.', it: 'Colore mogano con venature rosse, aroma di cacao e di arancia amara.', uk: 'Колір червоного дерева з червоними прожилками, аромат какао й гіркого апельсина.', ru: 'Цвет красного дерева с красными прожилками, аромат какао и горького апельсина.', hi: 'महोगनी जैसा रंग, लाल धारियों के साथ, कोको और कड़वे संतरे की ख़ुशबू।', ind: 'Warnanya seperti kayu mahoni dengan semburat merah, aroma kakao dan jeruk pahit.', ar: 'لون الماهوغني بخطوط حمراء، رائحة كاكاو وبرتقال مر.'
} });
dadosAcrescentar('provas', { id: 'prova_cobre_4', cor: 4, texto: {
  pt: 'Castanho com brilho avermelhado, cheiro a café torrado e a nozes.',
  en: 'Brown with a reddish shine, smelling of roasted coffee and walnuts.',
  es: 'Marrón con brillo rojizo, huele a café tostado y a nueces.',
  fr: 'Brun à l’éclat rougeâtre, parfum de café torréfié et de noix.',
  de: 'Braun mit rötlichem Glanz, Duft von geröstetem Kaffee und Walnüssen.', it: 'Marrone dal brillio rossastro, profumo di caffè tostato e di noci.', uk: 'Каштанове з червонуватим полиском, пахне смаженою кавою й волоськими горіхами.', ru: 'Коричневое с красноватым блеском, пахнет жареным кофе и грецкими орехами.', hi: 'भूरा, लाल चमक के साथ, भुनी कॉफ़ी और अखरोट की ख़ुशबू।', ind: 'Cokelat dengan kilau kemerahan, beraroma kopi sangrai dan kenari.', ar: 'بني ببريق مائل إلى الحمرة، رائحة قهوة محمصة وجوز.'
} });
dadosAcrescentar('provas', { id: 'prova_cobre_5', cor: 4, texto: {
  pt: 'O mais escuro da Cave: tons de tijolo, caramelo queimado e nozes tostadas.',
  en: 'The darkest in the Cellar: brick tones, burnt caramel and toasted walnuts.',
  es: 'El más oscuro de la Cava: tonos de ladrillo, caramelo quemado y nueces tostadas.',
  fr: 'Le plus sombre de la Cave : tons de brique, caramel brûlé et noix grillées.',
  de: 'Der Dunkelste im Keller: Ziegeltöne, verbrannter Karamell und geröstete Walnüsse.', it: 'Il più scuro della Cella: toni di mattone, caramello bruciato e noci tostate.', uk: 'Найтемніше в Льоху: цеглясті тони, палена карамель і підсмажені волоські горіхи.', ru: 'Самое тёмное в Погребе: кирпичные тона, жжёная карамель и поджаренные грецкие орехи.', hi: 'तहख़ाने में सबसे गहरा: ईंट जैसी रंगतें, जला कैरेमल और भुने अखरोट।', ind: 'Yang paling gelap di Ruang Bawah Tanah: nuansa bata, karamel gosong, dan kenari panggang.', ar: 'الأدكن في القبو: درجات الطوب، كراميل محروق وجوز محمص.'
} });
dadosAcrescentar('provas', { id: 'prova_ensino_cobre', cor: 4, ensino: true, texto: {
  pt: 'Cobre: o que mais descansou, reflexos avermelhados, figo e noz.',
  en: 'Copper: the one that rested the longest, reddish glints, fig and walnut.',
  es: 'Cobre: el que más reposó, reflejos rojizos, higo y nuez.',
  fr: 'Cuivré : celui qui a le plus reposé, reflets rougeâtres, figue et noix.',
  de: 'Kupfer: der mit der längsten Ruhe, rötliche Reflexe, Feige und Walnuss.', it: 'Rame: quello che ha riposato di più, riflessi rossastri, fico e noce.', uk: 'Мідне: відпочивало найдовше, червонуваті відблиски, інжир і волоський горіх.', ru: 'Медное: отдыхало дольше всех, красноватые отблески, инжир и грецкий орех.', hi: 'ताँबई: सबसे ज़्यादा आराम, लाल झलक, अंजीर और अखरोट।', ind: 'Tembaga: yang paling lama beristirahat, kilau kemerahan, buah ara dan kenari.', ar: 'نحاسي: الأطول راحة، انعكاسات مائلة إلى الحمرة، تين وجوز.'
} });
