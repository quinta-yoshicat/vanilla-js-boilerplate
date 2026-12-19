// Ficheiro de dados — ver dados/LEIAME.md. Cada entrada acrescenta-se com dadosAcrescentar('historias', { ... }) (js/dados.js).
// Aqui vão as HISTÓRIAS de nível novas: { id, nivel (a partir do 2), falas: [ { texto: { pt, en, es }, foto, som } ] }.
// As imagens e os sons têm de existir em assets/.

// Nível 11: a foto da fala 1 está em assets/ecras/. A fala 1 NÃO leva som: o som pedido (vento_arvores_passaros.mp3) dura
// cerca de 112 s, tocaria a volume 1 (as falas não têm volume) e não pára com a história (ver o relatório da PR).
dadosAcrescentar('historias', {
  id: 'historia_11',
  nivel: 11,
  falas: [
    {
      foto: 'assets/ecras/arrabida_colina.jpg',
      texto: {
        pt: 'Já ninguém fala só da Quinta: fala-se da terra inteira. Do alto da colina, o YoshiCat olha a Serra da Arrábida ao longe, com o mar do outro lado.',
        en: 'Nobody talks only about the Quinta anymore: people talk about the whole land. From the top of the hill, YoshiCat gazes at the Serra da Arrábida in the distance, with the sea on the other side.',
        es: 'Ya nadie habla solo de la Quinta: se habla de toda la tierra. Desde lo alto de la colina, el YoshiCat mira la Sierra de la Arrábida a lo lejos, con el mar al otro lado.',
        fr: 'Plus personne ne parle seulement de la Quinta : on parle de toute la région. Du haut de la colline, YoshiCat regarde la Serra da Arrábida au loin, avec la mer de l’autre côté.',
        de: 'Niemand spricht mehr nur von der Quinta: Man spricht vom ganzen Land. Oben auf dem Hügel schaut YoshiCat in der Ferne auf die Serra da Arrábida, auf der anderen Seite liegt das Meer.', it: 'Ormai nessuno parla solo della Quinta: si parla di tutta la terra. Dall’alto della collina, YoshiCat guarda in lontananza la Serra da Arrábida, con il mare dall’altra parte.', uk: 'Тепер уже говорять не лише про Quinta, а про весь край. З вершини пагорба YoshiCat дивиться на гори Arrábida вдалині, а по той бік — море.', ru: 'Теперь говорят не только об Усадьбе, а обо всём крае. С вершины холма YoshiCat смотрит на далёкие горы Аррабиды, а за ними море.', hi: 'अब लोग सिर्फ़ फ़ार्म की बात नहीं करते: पूरे इलाक़े की बात होती है। पहाड़ी की चोटी से YoshiCat दूर अराबिदा पर्वत को देखता है, जिसके उस पार समुद्र है।', ind: 'Sekarang orang tidak lagi bicara soal Quinta saja: orang bicara soal seluruh daerah. Dari puncak bukit, YoshiCat memandang Serra da Arrábida di kejauhan, dengan laut di seberangnya.', ar: 'لم يعد الحديث عن المزرعة وحدها: صار الحديث عن الأرض كلها. من أعلى التل ينظر YoshiCat إلى جبل أرابيدا البعيد، والبحر في الجهة الأخرى.'
      }
    },
    {
      texto: {
        pt: 'A serra guarda mato mediterrânico, pinhais, grutas e um mar cheio de vida. Tem mais de 1400 espécies de plantas: cerca de 40% de toda a flora de Portugal.',
        en: "The mountain range holds Mediterranean scrubland, pine forests, caves and a sea full of life. It has over 1,400 plant species: about 40% of all of Portugal's flora.",
        es: 'La sierra guarda matorral mediterráneo, pinares, cuevas y un mar lleno de vida. Tiene más de 1400 especies de plantas: cerca del 40% de toda la flora de Portugal.',
        fr: 'La montagne abrite du maquis méditerranéen, des pinèdes, des grottes et une mer pleine de vie. Elle compte plus de 1400 espèces de plantes : environ 40 % de toute la flore du Portugal.',
        de: 'Das Gebirge birgt mediterranes Buschland, Pinienwälder, Grotten und ein Meer voller Leben. Es hat über 1400 Pflanzenarten: etwa 40 % der gesamten Flora Portugals.', it: 'La serra custodisce macchia mediterranea, pinete, grotte e un mare pieno di vita. Ha più di 1400 specie di piante: circa il 40% di tutta la flora del Portogallo.', uk: 'Гори бережуть середземноморські чагарники, соснові ліси, печери й море, повне життя. Тут понад 1400 видів рослин: близько 40% усієї флори Португалії.', ru: 'Горы хранят средиземноморские заросли, сосновые леса, пещеры и море, полное жизни. Здесь больше 1400 видов растений: около 40% всей флоры Португалии.', hi: 'पर्वत पर भूमध्यसागरीय झाड़ियाँ, चीड़ के जंगल और गुफाएँ हैं, और पास का समुद्र जीवन से भरा है। यहाँ पौधों की 1400 से ज़्यादा प्रजातियाँ हैं: पुर्तगाल की सारी वनस्पतियों का लगभग 40%।', ind: 'Pegunungan itu menyimpan semak Mediterania, hutan pinus, gua-gua, dan laut yang penuh kehidupan. Di sana ada lebih dari 1400 spesies tanaman: sekitar 40% dari seluruh flora Portugal.', ar: 'يحفظ الجبل أحراشا متوسطية وغابات صنوبر ومغارات وبحرا مليئا بالحياة. فيه أكثر من 1400 نوع من النباتات: نحو 40% من كل نباتات البرتغال.'
      }
    },
    {
      texto: {
        pt: 'Em setembro de 2025, a UNESCO fez da Arrábida uma Reserva da Biosfera. E é aqui, entre a serra e o mar, que também nasce o Moscatel de Setúbal.',
        en: 'In September 2025, UNESCO made the Arrábida a Biosphere Reserve. And it is here, between the mountains and the sea, that Moscatel de Setúbal is also born.',
        es: 'En septiembre de 2025, la UNESCO hizo de la Arrábida una Reserva de la Biosfera. Y es aquí, entre la sierra y el mar, donde también nace el Moscatel de Setúbal.',
        fr: 'En septembre 2025, l’UNESCO a fait de l’Arrábida une Réserve de biosphère. Et c’est ici, entre la montagne et la mer, que naît aussi le Moscatel de Setúbal.',
        de: 'Im September 2025 hat die UNESCO die Arrábida zum Biosphärenreservat gemacht. Und genau hier, zwischen Gebirge und Meer, entsteht auch der Moscatel de Setúbal.', it: 'A settembre del 2025, l’UNESCO ha fatto dell’Arrábida una Riserva della Biosfera. Ed è qui, tra la serra e il mare, che nasce anche il Moscatel di Setúbal.', uk: 'У вересні 2025 року ЮНЕСКО оголосило Arrábida біосферним заповідником. І саме тут, між горами й морем, народжується Moscatel de Setúbal.', ru: 'В сентябре 2025 года ЮНЕСКО сделала Аррабиду биосферным заповедником. И именно здесь, между горами и морем, рождается и сетубальский мускат.', hi: 'सितंबर 2025 में यूनेस्को ने अराबिदा को जैवमंडल संरक्षित क्षेत्र घोषित किया। और यहीं, पर्वत और समुद्र के बीच, सेतुबाल का मुश्कातेल भी जन्म लेता है।', ind: 'Pada September 2025, UNESCO menjadikan Arrábida Cagar Biosfer. Dan di sinilah, di antara pegunungan dan laut, Moscatel de Setúbal juga lahir.', ar: 'في سبتمبر 2025 جعلت اليونسكو أرابيدا محمية للمحيط الحيوي. وهنا، بين الجبل والبحر، يولد أيضا موسكاتيل سيتوبال.'
      }
    },
    {
      texto: {
        pt: 'Abriu: novas histórias da Arrábida na Enciclopédia.',
        en: 'Unlocked: new stories about the Arrábida in the Encyclopedia.',
        es: 'Se abrió: nuevas historias de la Arrábida en la Enciclopedia.',
        fr: 'Débloqué : de nouvelles histoires de l’Arrábida dans l’Encyclopédie.',
        de: 'Freigeschaltet: neue Geschichten aus der Arrábida in der Enzyklopädie.', it: 'Sbloccate: nuove storie dell’Arrábida nell’Enciclopedia.', uk: 'Відкрито: нові історії про Arrábida в Енциклопедії.', ru: 'Открыто: новые истории Аррабиды в Энциклопедии.', hi: 'खुल गईं: विश्वकोश में अराबिदा की नई कहानियाँ।', ind: 'Terbuka: kisah-kisah baru tentang Arrábida di Ensiklopedia.', ar: 'فتح: قصص جديدة عن أرابيدا في الموسوعة.'
      }
    }
  ]
});

// Nível 12 («Moscatel do Sado»): a foto da fala 1 está em assets/ecras/; nenhuma fala leva som (as falas não têm volume).
dadosAcrescentar('historias', {
  id: 'historia_12',
  nivel: 12,
  falas: [
    {
      foto: 'assets/ecras/sado_estuario.jpg',
      texto: {
        pt: 'Do alto da colina, vê-se o rio Sado a abrir-se para o mar. A Quinta já é conhecida, mas o YoshiCat quer ir mais longe: descer até à água.',
        en: 'From the top of the hill, you can see the Sado river opening out to the sea. The Quinta is already well known, but YoshiCat wants to go further: down to the water.',
        es: 'Desde lo alto de la colina se ve el río Sado abriéndose al mar. La Quinta ya es conocida, pero el YoshiCat quiere ir más lejos: bajar hasta el agua.',
        fr: 'Du haut de la colline, on voit le fleuve Sado s’ouvrir sur la mer. La Quinta est déjà connue, mais YoshiCat veut aller plus loin : descendre jusqu’à l’eau.',
        de: 'Oben vom Hügel sieht man, wie sich der Fluss Sado zum Meer hin öffnet. Die Quinta ist schon bekannt, aber YoshiCat will weiter hinaus: hinunter bis ans Wasser.', it: 'Dall’alto della collina si vede il fiume Sado aprirsi verso il mare. La Quinta è già conosciuta, ma YoshiCat vuole andare più lontano: scendere fino all’acqua.', uk: 'З вершини пагорба видно, як річка Sado розкривається до моря. Quinta вже відома, але YoshiCat хоче піти далі: спуститися до води.', ru: 'С вершины холма видно, как река Саду открывается к морю. Усадьбу уже знают, но YoshiCat хочет пойти дальше: спуститься к воде.', hi: 'पहाड़ी की चोटी से सादु नदी समुद्र की ओर खुलती दिखती है। फ़ार्म अब जाना-पहचाना है, पर YoshiCat और आगे जाना चाहता है: नीचे पानी तक उतरना।', ind: 'Dari puncak bukit, terlihat sungai Sado yang melebar ke laut. Quinta sudah dikenal, tapi YoshiCat ingin pergi lebih jauh: turun sampai ke air.', ar: 'من أعلى التل يرى نهر سادو ينفتح على البحر. صارت المزرعة معروفة، لكن YoshiCat يريد الذهاب أبعد: النزول حتى الماء.'
      }
    },
    {
      texto: {
        pt: 'O estuário do Sado é Reserva Natural desde 1980. Em 1996 passou a Zona Húmida de Importância Internacional (Convenção de Ramsar), e recebe flamingos.',
        en: 'The Sado estuary has been a Nature Reserve since 1980. In 1996 it became a Wetland of International Importance (Ramsar Convention), and it is visited by flamingos.',
        es: 'El estuario del Sado es Reserva Natural desde 1980. En 1996 pasó a ser Humedal de Importancia Internacional (Convenio de Ramsar), y recibe flamencos.',
        fr: 'L’estuaire du Sado est Réserve naturelle depuis 1980. En 1996, il est devenu Zone humide d’importance internationale (Convention de Ramsar), et il accueille des flamants roses.',
        de: 'Die Mündung des Sado ist seit 1980 ein Naturreservat. 1996 wurde sie zum Feuchtgebiet von internationaler Bedeutung (Ramsar-Konvention), und es kommen Flamingos vorbei.', it: 'L’estuario del Sado è Riserva Naturale dal 1980. Nel 1996 è diventato Zona Umida di Importanza Internazionale (Convenzione di Ramsar), e ospita i fenicotteri.', uk: 'Естуарій Sado — природний заповідник із 1980 року. У 1996 році він став Водно-болотним угіддям міжнародного значення (Рамсарська конвенція), і сюди прилітають фламінго.', ru: 'Эстуарий Саду стал природным заповедником в 1980 году. В 1996 году он получил статус водно-болотного угодья международного значения (Рамсарская конвенция), и сюда прилетают фламинго.', hi: 'सादु का मुहाना 1980 से प्राकृतिक संरक्षित क्षेत्र है। 1996 में यह अंतरराष्ट्रीय महत्व की आर्द्रभूमि बना (रामसर संधि), और यहाँ फ़्लेमिंगो आते हैं।', ind: 'Muara Sado menjadi Cagar Alam sejak 1980. Pada 1996 kawasan ini menjadi Lahan Basah Penting Internasional (Konvensi Ramsar), dan menjadi tempat singgah flamingo.', ar: 'مصب سادو محمية طبيعية منذ 1980. وفي 1996 صار أرضا رطبة ذات أهمية دولية (اتفاقية رامسار)، وتزوره طيور النحام.'
      }
    },
    {
      texto: {
        pt: 'Aqui vive uma pequena comunidade de golfinhos que fica no estuário todo o ano. Os cientistas acompanham-nos há mais de 40 anos.',
        en: 'A small community of dolphins lives here, staying in the estuary all year round. Scientists have followed them for over 40 years.',
        es: 'Aquí vive una pequeña comunidad de delfines que permanece en el estuario todo el año. Los científicos los siguen desde hace más de 40 años.',
        fr: 'Ici vit une petite communauté de dauphins qui reste dans l’estuaire toute l’année. Les scientifiques les suivent depuis plus de 40 ans.',
        de: 'Hier lebt eine kleine Gemeinschaft von Delfinen, die das ganze Jahr in der Mündung bleibt. Forscher begleiten sie seit über 40 Jahren.', it: 'Qui vive una piccola comunità di delfini che resta nell’estuario tutto l’anno. Gli scienziati li seguono da più di 40 anni.', uk: 'Тут живе невелика спільнота дельфінів, які лишаються в естуарії цілий рік. Науковці спостерігають за ними понад 40 років.', ru: 'Здесь живёт небольшая стая дельфинов, которая остаётся в эстуарии круглый год. Учёные наблюдают за ними уже больше 40 лет.', hi: 'यहाँ डॉल्फ़िनों का एक छोटा समुदाय रहता है, जो पूरे साल मुहाने में ही रहता है। वैज्ञानिक 40 से ज़्यादा सालों से उन पर नज़र रखते हैं।', ind: 'Di sini tinggal sekelompok kecil lumba-lumba yang menetap di muara sepanjang tahun. Para ilmuwan sudah mengamati mereka selama lebih dari 40 tahun.', ar: 'هنا تعيش جماعة صغيرة من الدلافين تبقى في المصب طوال السنة. يتابعها العلماء منذ أكثر من 40 سنة.'
      }
    },
    {
      texto: {
        pt: 'Abriu: novas histórias do Sado na Enciclopédia.',
        en: 'Unlocked: new stories about the Sado in the Encyclopedia.',
        es: 'Se abrió: nuevas historias del Sado en la Enciclopedia.',
        fr: 'Débloqué : de nouvelles histoires du Sado dans l’Encyclopédie.',
        de: 'Freigeschaltet: neue Geschichten vom Sado in der Enzyklopädie.', it: 'Sbloccate: nuove storie del Sado nell’Enciclopedia.', uk: 'Відкрито: нові історії про Sado в Енциклопедії.', ru: 'Открыто: новые истории Саду в Энциклопедии.', hi: 'खुल गईं: विश्वकोश में सादु की नई कहानियाँ।', ind: 'Terbuka: kisah-kisah baru tentang Sado di Ensiklopedia.', ar: 'فتح: قصص جديدة عن سادو في الموسوعة.'
      }
    }
  ]
});

// Nível 13 («Moscatel de Palmela»): a foto da fala 1 está em assets/ecras/; nenhuma fala leva som (as falas não têm volume).
dadosAcrescentar('historias', {
  id: 'historia_13',
  nivel: 13,
  falas: [
    {
      foto: 'assets/ecras/palmela_castelo.jpg',
      texto: {
        pt: 'Do alto do castelo de Palmela vê-se a terra toda: vinhas e mar. O YoshiCat sobe a colina para ver até onde chega a sua Quinta.',
        en: 'From the top of Palmela castle you can see the whole land: vineyards and sea. YoshiCat climbs the hill to see how far his Quinta reaches.',
        es: 'Desde lo alto del castillo de Palmela se ve toda la tierra: viñedos y mar. El YoshiCat sube la colina para ver hasta dónde llega su Quinta.',
        fr: 'Du haut du château de Palmela, on voit toute la région : vignes et mer. YoshiCat monte sur la colline pour voir jusqu’où va sa Quinta.',
        de: 'Von der Burg von Palmela sieht man das ganze Land: Weinberge und Meer. YoshiCat steigt den Hügel hinauf, um zu sehen, wie weit seine Quinta reicht.', it: 'Dall’alto del castello di Palmela si vede tutta la terra: vigne e mare. YoshiCat sale sulla collina per vedere fin dove arriva la sua Quinta.', uk: 'З вершини замку Palmela видно весь край: виноградники й море. YoshiCat піднімається на пагорб, щоб побачити, куди сягає його Quinta.', ru: 'С вершины замка Палмелы виден весь край: виноградники и море. YoshiCat поднимается на холм, чтобы посмотреть, докуда доходит его Усадьба.', hi: 'पालमेला के क़िले से पूरा इलाक़ा दिखता है: अंगूर-बाग़ और समुद्र। YoshiCat पहाड़ी पर चढ़ता है, यह देखने के लिए कि उसका फ़ार्म कहाँ तक पहुँचता है।', ind: 'Dari puncak Kastel Palmela, seluruh daerah terlihat: kebun anggur dan laut. YoshiCat mendaki bukit untuk melihat sampai mana Quinta-nya membentang.', ar: 'من أعلى قلعة بالميلا ترى الأرض كلها: كروم وبحر. يصعد YoshiCat التل ليرى إلى أين تمتد مزرعته.'
      }
    },
    {
      texto: {
        pt: 'O castelo foi tomado aos mouros no século XII. Mais tarde foi entregue à Ordem de Santiago, no tempo de D. Sancho I. Hoje, o antigo convento é uma pousada.',
        en: 'The castle was taken from the Moors in the 12th century. Later it was given to the Order of Santiago, in the time of King Sancho I. Today, the old convent is an inn.',
        es: 'El castillo fue tomado a los moros en el siglo XII. Más tarde fue entregado a la Orden de Santiago, en tiempos de Sancho I. Hoy, el antiguo convento es una posada.',
        fr: 'Le château a été pris aux Maures au XIIe siècle. Plus tard, il a été confié à l’ordre de Santiago, au temps de D. Sancho Ier. Aujourd’hui, l’ancien couvent est une pousada.',
        de: 'Die Burg wurde im 12. Jahrhundert den Mauren abgenommen. Später wurde sie zur Zeit von D. Sancho I. dem Santiago-Orden übergeben. Heute ist das alte Kloster eine Pousada.', it: 'Il castello fu strappato ai mori nel XII secolo. Più tardi fu affidato all’Ordine di Sant’Iago, ai tempi di re Sancho I. Oggi l’antico convento è una pousada.', uk: 'Замок відвоювали в маврів у XII столітті. Згодом його передали Ордену Сантьяго, за часів короля Sancho I. Сьогодні колишній монастир — pousada.', ru: 'Замок отвоевали у мавров в XII веке. Позже его передали Ордену Сантьягу, во времена короля Саншу I. Сегодня бывший монастырь стал поузадой.', hi: 'XII सदी में यह क़िला मूरों से जीता गया। बाद में, राजा सांशु प्रथम के समय, इसे सांतियागु के धर्मसंघ को सौंप दिया गया। आज पुराना मठ एक पोज़ादा है, यानी ऐतिहासिक होटल।', ind: 'Kastel itu direbut dari bangsa Moor pada abad XII. Kemudian diserahkan kepada Ordo Santiago, pada masa D. Sancho I. Sekarang, bekas biaranya menjadi pousada.', ar: 'استعيدت القلعة من المور في القرن XII. ثم سلمت إلى رهبنة سانتياغو، في عهد الملك سانشو الأول. واليوم صار الدير القديم بوزادا.'
      }
    },
    {
      texto: {
        pt: 'Palmela é também terra de gente que foi longe. Hermenegildo Capelo nasceu aqui em 1841 e atravessou África, de Angola a Moçambique, com Roberto Ivens.',
        en: 'Palmela is also a land of people who went far. Hermenegildo Capelo was born here in 1841 and crossed Africa, from Angola to Mozambique, with Roberto Ivens.',
        es: 'Palmela es también tierra de gente que llegó lejos. Hermenegildo Capelo nació aquí en 1841 y atravesó África, de Angola a Mozambique, con Roberto Ivens.',
        fr: 'Palmela est aussi une terre de gens qui sont allés loin. Hermenegildo Capelo est né ici en 1841 et a traversé l’Afrique, de l’Angola au Mozambique, avec Roberto Ivens.',
        de: 'Palmela ist auch die Heimat von Menschen, die weit gekommen sind. Hermenegildo Capelo wurde hier 1841 geboren und durchquerte mit Roberto Ivens Afrika, von Angola bis Mosambik.', it: 'Palmela è anche terra di gente che è andata lontano. Hermenegildo Capelo nacque qui nel 1841 e attraversò l’Africa, dall’Angola al Mozambico, con Roberto Ivens.', uk: 'Palmela — ще й край людей, які заходили далеко. Hermenegildo Capelo народився тут 1841 року й перетнув Африку, від Анголи до Мозамбіку, разом із Roberto Ivens.', ru: 'Палмела ещё и земля людей, которые уходили далеко. Эрменежилду Капелу родился здесь в 1841 году и пересёк Африку, от Анголы до Мозамбика, вместе с Роберту Ивенсом.', hi: 'पालमेला दूर तक जाने वाले लोगों की धरती भी है। एरमेनेज़िल्दु कापेलु यहीं 1841 में पैदा हुए, और रोबर्तु ईवेंश के साथ उन्होंने अंगोला से मोज़ांबिक तक अफ़्रीका पार किया।', ind: 'Palmela juga kampung halaman orang-orang yang pergi jauh. Hermenegildo Capelo lahir di sini pada 1841 dan menyeberangi Afrika, dari Angola sampai Mozambik, bersama Roberto Ivens.', ar: 'بالميلا أيضا أرض أناس ذهبوا بعيدا. ولد إرمينيجيلدو كابيلو هنا سنة 1841 وعبر أفريقيا، من أنغولا إلى موزمبيق، مع روبرتو إيفنس.'
      }
    },
    {
      texto: {
        pt: 'Abriu: novas histórias de Palmela na Enciclopédia.',
        en: 'Unlocked: new stories about Palmela in the Encyclopedia.',
        es: 'Se abrió: nuevas historias de Palmela en la Enciclopedia.',
        fr: 'Débloqué : de nouvelles histoires de Palmela dans l’Encyclopédie.',
        de: 'Freigeschaltet: neue Geschichten aus Palmela in der Enzyklopädie.', it: 'Sbloccate: nuove storie di Palmela nell’Enciclopedia.', uk: 'Відкрито: нові історії про Palmela в Енциклопедії.', ru: 'Открыто: новые истории Палмелы в Энциклопедии.', hi: 'खुल गईं: विश्वकोश में पालमेला की नई कहानियाँ।', ind: 'Terbuka: kisah-kisah baru tentang Palmela di Ensiklopedia.', ar: 'فتح: قصص جديدة عن بالميلا في الموسوعة.'
      }
    }
  ]
});

// Nível 14 («Moscatel de Azeitão»): a foto da fala 1 está em assets/ecras/; nenhuma fala leva som (as falas não têm volume).
dadosAcrescentar('historias', {
  id: 'historia_14',
  nivel: 14,
  falas: [
    {
      foto: 'assets/ecras/azeitao_vila.jpg',
      texto: {
        pt: 'Ao pé da Serra da Arrábida fica Azeitão, terra de queijo, vinho e palácios. O YoshiCat vem ver como se vive e se trabalha por aqui.',
        en: 'At the foot of the Serra da Arrábida lies Azeitão, a land of cheese, wine and palaces. YoshiCat comes to see how people live and work here.',
        es: 'Al pie de la Sierra de la Arrábida está Azeitão, tierra de queso, vino y palacios. El YoshiCat viene a ver cómo se vive y se trabaja por aquí.',
        fr: 'Au pied de la Serra da Arrábida se trouve Azeitão, terre de fromage, de vin et de palais. YoshiCat vient voir comment on y vit et on y travaille.',
        de: 'Am Fuß der Serra da Arrábida liegt Azeitão, das Land von Käse, Wein und Palästen. YoshiCat kommt, um zu sehen, wie man hier lebt und arbeitet.', it: 'Ai piedi della Serra da Arrábida si trova Azeitão, terra di formaggio, vino e palazzi. YoshiCat viene a vedere come si vive e si lavora da queste parti.', uk: 'Біля підніжжя гір Arrábida лежить Azeitão, край сиру, вина й палаців. YoshiCat приходить подивитися, як тут живуть і працюють.', ru: 'У подножия гор Аррабиды лежит Азейтан, край сыра, вина и дворцов. YoshiCat приходит посмотреть, как здесь живут и работают.', hi: 'अराबिदा पर्वत की तलहटी में अज़ेइताउँ है, पनीर, वाइन और महलों की धरती। YoshiCat यह देखने आया है कि यहाँ लोग कैसे रहते और काम करते हैं।', ind: 'Di kaki Serra da Arrábida terletak Azeitão, daerah keju, anggur, dan istana. YoshiCat datang untuk melihat bagaimana orang hidup dan bekerja di sini.', ar: 'عند سفح جبل أرابيدا تقع أزيتاو، أرض الجبن والنبيذ والقصور. جاء YoshiCat ليرى كيف يعيش الناس ويعملون هنا.'
      }
    },
    {
      texto: {
        pt: 'O Queijo de Azeitão é feito com leite de ovelha, na Península de Setúbal. Tem pasta mole e amanteigada, e o nome está protegido: é DOP.',
        en: "Azeitão Cheese is made with sheep's milk on the Setúbal Peninsula. It has a soft, buttery paste, and its name is protected: it is a PDO.",
        es: 'El Queso de Azeitão se hace con leche de oveja, en la Península de Setúbal. Tiene pasta blanda y mantecosa, y su nombre está protegido: es DOP.',
        fr: 'Le Fromage d’Azeitão est fait avec du lait de brebis, dans la péninsule de Setúbal. Sa pâte est molle et onctueuse, et son nom est protégé : c’est une AOP.',
        de: 'Der Käse von Azeitão wird aus Schafsmilch auf der Halbinsel Setúbal gemacht. Er hat einen weichen, butterigen Teig, und sein Name ist geschützt: Er ist DOP.', it: 'Il formaggio di Azeitão si fa con latte di pecora, nella Penisola di Setúbal. Ha la pasta molle e burrosa, e il nome è protetto: è DOP.', uk: 'Сир з Azeitão роблять з овечого молока на півострові Setúbal. У нього м’яка масляниста текстура, а назва захищена: це DOP.', ru: 'Сыр из Азейтана делают из овечьего молока на полуострове Сетубал. Он мягкий и маслянистый, а его название защищено: это DOP.', hi: 'अज़ेइताउँ का पनीर भेड़ के दूध से, सेतुबाल प्रायद्वीप में बनता है। यह नरम और मक्खन जैसा होता है, और इसका नाम क़ानून से सुरक्षित है: यह DOP है।', ind: 'Keju dari Azeitão dibuat dari susu domba, di Semenanjung Setúbal. Teksturnya lunak dan lembut seperti mentega, dan namanya dilindungi: berstatus DOP.', ar: 'جبن أزيتاو يصنع من حليب النعاج، في شبه جزيرة سيتوبال. عجينته طرية كالزبدة، واسمه محمي: إنه DOP.'
      }
    },
    {
      texto: {
        pt: 'Em Azeitão há uma casa de vinhos fundada em 1834. Nas suas adegas ainda descansam moscatéis com mais de cem anos.',
        en: 'In Azeitão there is a wine house founded in 1834. In its cellars, Moscatel wines over a hundred years old still rest.',
        es: 'En Azeitão hay una casa de vinos fundada en 1834. En sus bodegas todavía reposan moscateles de más de cien años.',
        fr: 'À Azeitão, il y a une maison de vins fondée en 1834. Dans ses chais reposent encore des moscatels de plus de cent ans.',
        de: 'In Azeitão gibt es ein Weinhaus, das 1834 gegründet wurde. In seinen Kellereien ruhen noch immer Moscatels, die über hundert Jahre alt sind.', it: 'Ad Azeitão c’è una casa vinicola fondata nel 1834. Nelle sue cantine riposano ancora moscatel con più di cent’anni.', uk: 'В Azeitão є винний дім, заснований 1834 року. У його винарнях досі відпочивають Moscatel, яким понад сто років.', ru: 'В Азейтане есть винный дом, основанный в 1834 году. В его погребах до сих пор отдыхают мускаты старше ста лет.', hi: 'अज़ेइताउँ में 1834 में बना एक वाइन-घर है। उसके तहख़ानों में आज भी सौ साल से पुराने मुश्कातेल आराम करते हैं।', ind: 'Di Azeitão ada sebuah rumah anggur yang didirikan pada 1834. Di kilang-kilang anggurnya masih beristirahat Moscatel yang berumur lebih dari seratus tahun.', ar: 'في أزيتاو بيت نبيذ تأسس سنة 1834. وفي أقبيتها ما زالت ترتاح أنواع من الموسكاتيل عمرها أكثر من مئة سنة.'
      }
    },
    {
      texto: {
        pt: 'Abriu: novas histórias de Azeitão na Enciclopédia.',
        en: 'Unlocked: new stories about Azeitão in the Encyclopedia.',
        es: 'Se abrió: nuevas historias de Azeitão en la Enciclopedia.',
        fr: 'Débloqué : de nouvelles histoires d’Azeitão dans l’Encyclopédie.',
        de: 'Freigeschaltet: neue Geschichten aus Azeitão in der Enzyklopädie.', it: 'Sbloccate: nuove storie di Azeitão nell’Enciclopedia.', uk: 'Відкрито: нові історії про Azeitão в Енциклопедії.', ru: 'Открыто: новые истории Азейтана в Энциклопедии.', hi: 'खुल गईं: विश्वकोश में अज़ेइताउँ की नई कहानियाँ।', ind: 'Terbuka: kisah-kisah baru tentang Azeitão di Ensiklopedia.', ar: 'فتح: قصص جديدة عن أزيتاو في الموسوعة.'
      }
    }
  ]
});

// Nível 15 («Moscatel de Sesimbra»): as fotos das falas 1 e 3 estão em assets/ecras/; nenhuma fala leva som (as falas não têm volume).
dadosAcrescentar('historias', {
  id: 'historia_15',
  nivel: 15,
  falas: [
    {
      foto: 'assets/ecras/sesimbra_vila.jpg',
      texto: {
        pt: 'Chegámos a Sesimbra. Lá em cima, o castelo olha o mar desde que os mouros o ergueram.',
        en: "We've arrived in Sesimbra. Up there, the castle has watched over the sea since the Moors built it.",
        es: 'Hemos llegado a Sesimbra. Allá arriba, el castillo mira al mar desde que lo levantaron los moros.',
        fr: 'Nous voici à Sesimbra. Là-haut, le château regarde la mer depuis que les Maures l’ont élevé.',
        de: 'Wir sind in Sesimbra angekommen. Dort oben schaut die Burg aufs Meer, seit die Mauren sie errichtet haben.', it: 'Siamo arrivati a Sesimbra. Lassù, il castello guarda il mare da quando i mori lo costruirono.', uk: 'Ми прибули до Sesimbra. Нагорі замок дивиться на море відтоді, як його звели маври.', ru: 'Мы приехали в Сезимбру. Наверху замок смотрит на море с тех пор, как его построили мавры.', hi: 'हम सेज़िंब्रा पहुँच गए। ऊपर, क़िला तब से समुद्र को देख रहा है जब मूरों ने उसे बनाया था।', ind: 'Kita sudah sampai di Sesimbra. Di atas sana, kastelnya memandang laut sejak bangsa Moor mendirikannya.', ar: 'وصلنا إلى سيزيمبرا. هناك في الأعلى تطل القلعة على البحر منذ أن بناها المور.'
      }
    },
    {
      texto: {
        pt: 'D. Afonso Henriques tomou-o em 1165. Durante séculos, a vila viveu toda lá dentro, entre muralhas.',
        en: 'Afonso Henriques took it in 1165. For centuries, the whole town lived up there, inside the walls.',
        es: 'Afonso Henriques lo tomó en 1165. Durante siglos, la villa vivió toda allí dentro, entre murallas.',
        fr: 'D. Afonso Henriques l’a pris en 1165. Pendant des siècles, toute la ville a vécu là-dedans, entre les remparts.',
        de: 'D. Afonso Henriques hat sie 1165 erobert. Jahrhundertelang lebte der ganze Ort dort drinnen, zwischen den Mauern.', it: 'Re Afonso Henriques lo conquistò nel 1165. Per secoli, il paese visse tutto là dentro, tra le mura.', uk: 'Король Afonso Henriques здобув його 1165 року. Століттями містечко жило всередині, між мурами.', ru: 'Король Афонсу Энрикеш взял его в 1165 году. Веками городок жил весь внутри, за крепостными стенами.', hi: 'राजा अफ़ोंसु एनरीकिश ने 1165 में इसे जीत लिया। सदियों तक पूरा क़स्बा उसी के अंदर, दीवारों के बीच रहा।', ind: 'D. Afonso Henriques merebutnya pada 1165. Selama berabad-abad, seluruh kota tinggal di dalamnya, di antara tembok-tembok.', ar: 'استولى عليها الملك أفونسو هنريكيش سنة 1165. وطوال قرون عاشت البلدة كلها في داخلها، بين الأسوار.'
      }
    },
    {
      foto: 'assets/ecras/sesimbra_porto.jpg',
      texto: {
        pt: 'Mas o mar chamava. A partir do século XV, as pessoas desceram até à baía para pescar e construir barcos.',
        en: 'But the sea was calling. From the 15th century on, people came down to the bay to fish and build boats.',
        es: 'Pero el mar llamaba. A partir del siglo XV, la gente bajó hasta la bahía para pescar y construir barcos.',
        fr: 'Mais la mer appelait. À partir du XVe siècle, les gens sont descendus jusqu’à la baie pour pêcher et construire des bateaux.',
        de: 'Aber das Meer rief. Ab dem 15. Jahrhundert zogen die Menschen hinunter in die Bucht, um zu fischen und Boote zu bauen.', it: 'Ma il mare chiamava. Dal XV secolo, la gente scese fino alla baia per pescare e costruire barche.', uk: 'Але море кликало. Від XV століття люди спускалися до затоки, щоб рибалити й будувати човни.', ru: 'Но море звало. С XV века люди спускались к бухте, чтобы ловить рыбу и строить лодки.', hi: 'पर समुद्र बुलाता रहा। XV सदी से लोग मछली पकड़ने और नावें बनाने के लिए नीचे खाड़ी तक उतर आए।', ind: 'Tapi laut terus memanggil. Sejak abad XV, orang-orang turun ke teluk untuk menangkap ikan dan membuat perahu.', ar: 'لكن البحر كان ينادي. منذ القرن XV نزل الناس إلى الخليج ليصطادوا ويبنوا القوارب.'
      }
    },
    {
      texto: {
        pt: 'E ainda hoje há quem parta de madrugada. A vila mudou de sítio, mas nunca deixou o mar.',
        en: 'And still today some set out before dawn. The town changed place, but it never left the sea.',
        es: 'Y aún hoy hay quien sale de madrugada. La villa cambió de sitio, pero nunca dejó el mar.',
        fr: 'Et aujourd’hui encore, certains partent à l’aube. La ville a changé de place, mais elle n’a jamais quitté la mer.',
        de: 'Und noch heute fahren manche im Morgengrauen los. Der Ort hat seinen Platz gewechselt, aber das Meer nie verlassen.', it: 'E ancora oggi c’è chi parte all’alba. Il paese ha cambiato posto, ma non ha mai lasciato il mare.', uk: 'І досі є ті, хто вирушає на світанку. Містечко змінило місце, але ніколи не покинуло моря.', ru: 'И до сих пор кто-то выходит в море на рассвете. Городок переехал, но так и не оставил море.', hi: 'और आज भी कुछ लोग भोर में निकल पड़ते हैं। क़स्बे ने अपनी जगह बदली, पर समुद्र को कभी नहीं छोड़ा।', ind: 'Dan sampai sekarang masih ada yang berangkat saat subuh. Kotanya pindah tempat, tapi tidak pernah meninggalkan laut.', ar: 'وما زال اليوم من يبحر عند الفجر. غيرت البلدة مكانها، لكنها لم تترك البحر أبدا.'
      }
    }
  ]
});

// Nível 16 («Moscatel de Setúbal»): as fotos das falas 1 e 3 estão em assets/ecras/; nenhuma fala leva som (as falas não têm volume).
dadosAcrescentar('historias', {
  id: 'historia_16',
  nivel: 16,
  falas: [
    {
      foto: 'assets/ecras/yoshicat_sado_mirar.jpg',
      texto: {
        pt: 'Chegámos a Setúbal. Do alto do forte vê-se o rio Sado e, ao fundo, a península de Tróia.',
        en: "We've arrived in Setúbal. From the top of the fort you can see the Sado river and, far off, the Tróia peninsula.",
        es: 'Hemos llegado a Setúbal. Desde lo alto del fuerte se ven el río Sado y, al fondo, la península de Tróia.',
        fr: 'Nous voici à Setúbal. Du haut du fort, on voit le fleuve Sado et, au fond, la péninsule de Tróia.',
        de: 'Wir sind in Setúbal angekommen. Vom Fort oben sieht man den Fluss Sado und, ganz hinten, die Halbinsel Tróia.', it: 'Siamo arrivati a Setúbal. Dall’alto del forte si vede il fiume Sado e, in fondo, la penisola di Tróia.', uk: 'Ми прибули до Setúbal. З вершини форту видно річку Sado, а вдалині — півострів Tróia.', ru: 'Мы приехали в Сетубал. С вершины форта видна река Саду, а вдали полуостров Троя.', hi: 'हम सेतुबाल पहुँच गए। क़िले की ऊँचाई से सादु नदी दिखती है, और दूर त्रोया प्रायद्वीप।', ind: 'Kita sudah sampai di Setúbal. Dari atas benteng terlihat sungai Sado dan, di kejauhan, semenanjung Tróia.', ar: 'وصلنا إلى سيتوبال. من أعلى الحصن يرى نهر سادو، وفي البعيد شبه جزيرة ترويا.'
      }
    },
    {
      texto: {
        pt: 'O Forte de São Filipe foi construído no século XVI, no tempo de Filipe II de Espanha, para defender a cidade dos piratas.',
        en: 'São Filipe Fort was built in the 16th century, in the time of Philip II of Spain, to defend the city from pirates.',
        es: 'El Fuerte de São Filipe se construyó en el siglo XVI, en tiempos de Felipe II de España, para defender la ciudad de los piratas.',
        fr: 'Le Fort de São Filipe a été construit au XVIe siècle, au temps de Philippe II d’Espagne, pour défendre la ville des pirates.',
        de: 'Das Fort São Filipe wurde im 16. Jahrhundert zur Zeit von Philipp II. von Spanien gebaut, um die Stadt vor Piraten zu schützen.', it: 'Il Forte di São Filipe fu costruito nel XVI secolo, ai tempi di Filippo II di Spagna, per difendere la città dai pirati.', uk: 'Форт São Filipe збудували в XVI столітті, за часів Філіпа II Іспанського, щоб захищати місто від піратів.', ru: 'Форт Сан-Филипе построили в XVI веке, во времена Филиппа II Испанского, чтобы защищать город от пиратов.', hi: 'साउँ फ़िलिप का क़िला XVI सदी में, स्पेन के राजा फ़िलिप द्वितीय के समय, शहर को समुद्री डाकुओं से बचाने के लिए बनाया गया।', ind: 'Benteng São Filipe dibangun pada abad XVI, pada masa Felipe II dari Spanyol, untuk melindungi kota dari bajak laut.', ar: 'بني حصن ساو فيليبي في القرن XVI، في عهد فيليبي الثاني ملك إسبانيا، لحماية المدينة من القراصنة.'
      }
    },
    {
      foto: 'assets/ecras/yoshicat_binoculos_sado.jpg',
      texto: {
        pt: 'Cá em baixo, os produtores da península ajudaram a salvar uma uva rara que esteve quase a desaparecer: o Moscatel Roxo.',
        en: 'Down below, the growers of the peninsula helped save a rare grape that was almost lost: the Moscatel Roxo.',
        es: 'Allá abajo, los productores de la península ayudaron a salvar una uva rara que casi desapareció: la Moscatel Roxo.',
        fr: 'Ici en bas, les producteurs de la péninsule ont aidé à sauver un raisin rare qui a failli disparaître : le Moscatel Roxo.',
        de: 'Hier unten haben die Winzer der Halbinsel geholfen, eine seltene Traube zu retten, die fast verschwunden wäre: den Moscatel Roxo.', it: 'Quaggiù, i produttori della penisola hanno aiutato a salvare un’uva rara che stava quasi per scomparire: il Moscatel Roxo.', uk: 'А внизу виробники півострова допомогли врятувати рідкісний виноград, що мало не зник: Moscatel Roxo.', ru: 'А внизу виноделы полуострова помогли спасти редкий виноград, который чуть не исчез: Мускат Рошу.', hi: 'नीचे, प्रायद्वीप के उत्पादकों ने एक दुर्लभ अंगूर को बचाने में मदद की, जो लगभग ग़ायब हो चुका था: मुश्कातेल रोशु।', ind: 'Di bawah sini, para produsen di semenanjung membantu menyelamatkan buah anggur langka yang hampir lenyap: Moscatel Roxo.', ar: 'وهنا في الأسفل ساعد منتجو شبه الجزيرة على إنقاذ عنب نادر كاد يختفي: موسكاتيل روشو.'
      }
    },
    {
      texto: {
        pt: 'Hoje volta a dar vinhos premiados. Há coisas que quase se perdem, mas a terra guarda.',
        en: 'Today it makes award-winning wines again. Some things almost get lost, but the land keeps them.',
        es: 'Hoy vuelve a dar vinos premiados. Hay cosas que casi se pierden, pero la tierra las guarda.',
        fr: 'Aujourd’hui, il donne de nouveau des vins primés. Certaines choses manquent de se perdre, mais la terre se souvient.',
        de: 'Heute bringt sie wieder preisgekrönte Weine hervor. Manches geht fast verloren, aber die Erde bewahrt es auf.', it: 'Oggi torna a dare vini premiati. Ci sono cose che quasi si perdono, ma la terra le custodisce.', uk: 'Сьогодні він знову дає відзначені нагородами вина. Деякі речі майже губляться, але земля їх береже.', ru: 'Сегодня он снова даёт вина с наградами. Что-то почти теряется, но земля хранит.', hi: 'आज उससे फिर इनाम जीतने वाली वाइनें बनती हैं। कुछ चीज़ें लगभग खो जाती हैं, पर धरती उन्हें सँभालकर रखती है।', ind: 'Sekarang buah anggur itu kembali menghasilkan anggur yang meraih penghargaan. Ada hal-hal yang hampir hilang, tapi tanah ini menjaganya.', ar: 'واليوم عاد يعطي أنواع نبيذ فائزة بجوائز. بعض الأشياء تكاد تضيع، لكن الأرض تحفظها.'
      }
    }
  ]
});

// Nível 17 («Moscatel de Alcácer», o sal do Sado): as fotos das falas 1 e 3 (ambas JPG) estão em assets/ecras/; nenhuma fala leva som (as falas não têm volume).
dadosAcrescentar('historias', {
  id: 'historia_17',
  nivel: 17,
  falas: [
    {
      foto: 'assets/ecras/sado_por_do_sol.jpg',
      texto: {
        pt: 'Voltámos ao Sado, agora às salinas. Aqui o sol, o vento e a água fazem o sal.',
        en: "We're back on the Sado, now at the salt pans. Here the sun, the wind and the water make the salt.",
        es: 'Volvimos al Sado, ahora a las salinas. Aquí el sol, el viento y el agua hacen la sal.',
        fr: 'Nous voici de retour au Sado, cette fois aux salines. Ici, le soleil, le vent et l’eau font le sel.',
        de: 'Wir sind zum Sado zurückgekehrt, diesmal zu den Salinen. Hier machen Sonne, Wind und Wasser das Salz.', it: 'Siamo tornati al Sado, ora alle saline. Qui il sole, il vento e l’acqua fanno il sale.', uk: 'Ми знову на Sado, тепер на солеварнях. Тут сонце, вітер і вода роблять сіль.', ru: 'Мы вернулись на Саду, теперь к солеварням. Здесь соль делают солнце, ветер и вода.', hi: 'हम फिर सादु लौट आए, इस बार नमक के खेतों में। यहाँ धूप, हवा और पानी मिलकर नमक बनाते हैं।', ind: 'Kita kembali ke Sado, kali ini ke tambak garam. Di sini matahari, angin, dan air membuat garam.', ar: 'عدنا إلى سادو، إلى الملاحات هذه المرة. هنا تصنع الشمس والريح والماء الملح.'
      }
    },
    {
      texto: {
        pt: 'Foi com sal que Setúbal ganhou fama. Nos séculos XVI e XVII, era o maior centro de sal do país.',
        en: "Salt made Setúbal famous. In the 16th and 17th centuries, it was the country's biggest salt centre.",
        es: 'Con la sal Setúbal ganó fama. En los siglos XVI y XVII, era el mayor centro de sal del país.',
        fr: 'C’est grâce au sel que Setúbal s’est fait connaître. Aux XVIe et XVIIe siècles, c’était le plus grand centre de sel du pays.',
        de: 'Mit Salz wurde Setúbal berühmt. Im 16. und 17. Jahrhundert war es das größte Salzzentrum des Landes.', it: 'È con il sale che Setúbal è diventata famosa. Nel XVI e nel XVII secolo era il più grande centro del sale del paese.', uk: 'Саме завдяки солі Setúbal здобув славу. У XVI і XVII століттях він був найбільшим центром солі в країні.', ru: 'Именно солью прославился Сетубал. В XVI и XVII веках он был главным центром соли в стране.', hi: 'नमक से ही सेतुबाल का नाम हुआ। XVI और XVII सदी में यह देश का सबसे बड़ा नमक केंद्र था।', ind: 'Berkat garamlah Setúbal jadi terkenal. Pada abad XVI dan XVII, kota ini pusat garam terbesar di negara ini.', ar: 'بالملح اشتهرت سيتوبال. في القرنين XVI وXVII كانت أكبر مركز للملح في البلاد.'
      }
    },
    {
      foto: 'assets/ecras/sado_navio.jpg',
      texto: {
        pt: 'Navios do Norte da Europa vinham buscá-lo, e os salineiros colhiam-no na redura.',
        en: 'Ships from Northern Europe came to fetch it, and the salt workers gathered it at the redura.',
        es: 'Barcos del norte de Europa venían a buscarla, y los salineros la recogían en la redura.',
        fr: 'Des navires du nord de l’Europe venaient le chercher, et les sauniers le récoltaient dans la redura.',
        de: 'Schiffe aus Nordeuropa kamen, um es zu holen, und die Salzgärtner ernteten es bei der «redura».', it: 'Le navi del Nord Europa venivano a prenderlo, e i salinari lo raccoglievano nella redura.', uk: 'Кораблі з Північної Європи припливали по неї, а солевари збирали її під час redura.', ru: 'За ней приходили корабли с севера Европы, а солевары собирали её во время редуры.', hi: 'उत्तरी यूरोप से जहाज़ इसे लेने आते थे, और नमक बनाने वाले इसे रेदुरा में इकट्ठा करते थे।', ind: 'Kapal-kapal dari Eropa Utara datang menjemputnya, dan para petani garam memanennya saat redura.', ar: 'كانت سفن من شمال أوروبا تأتي لأخذه، وكان عمال الملاحات يجمعونه في موسم الريدورا.'
      }
    },
    {
      texto: {
        pt: 'Hoje há menos salinas, mas ainda se faz sal no estuário do Sado.',
        en: 'Today there are fewer salt pans, but salt is still made in the Sado estuary.',
        es: 'Hoy hay menos salinas, pero todavía se hace sal en el estuario del Sado.',
        fr: 'Aujourd’hui, il y a moins de salines, mais on fait encore du sel dans l’estuaire du Sado.',
        de: 'Heute gibt es weniger Salinen, aber in der Mündung des Sado wird noch immer Salz gemacht.', it: 'Oggi ci sono meno saline, ma nell’estuario del Sado si fa ancora il sale.', uk: 'Сьогодні солеварень менше, але сіль в естуарії Sado досі роблять.', ru: 'Сегодня солеварен меньше, но в эстуарии Саду соль ещё делают.', hi: 'आज नमक के खेत कम हैं, पर सादु के मुहाने में अब भी नमक बनता है।', ind: 'Sekarang tambak garam sudah lebih sedikit, tapi garam masih dibuat di muara Sado.', ar: 'الملاحات اليوم أقل، لكن الملح ما زال يصنع في مصب سادو.'
      }
    }
  ]
});

// Nível 18 («Moscatel da Comporta», o arroz do Sado): as fotos das falas 1 e 3 estão em assets/ecras/; nenhuma fala leva som (as falas não têm volume).
dadosAcrescentar('historias', {
  id: 'historia_18',
  nivel: 18,
  falas: [
    {
      foto: 'assets/ecras/yoshi_nos_arrozais.jpg',
      texto: {
        pt: 'Chegámos à Comporta, entre o mar e o Sado. Aqui a água desenha os campos de arroz.',
        en: "We've arrived in Comporta, between the sea and the Sado. Here the water draws the rice fields.",
        es: 'Hemos llegado a la Comporta, entre el mar y el Sado. Aquí el agua dibuja los campos de arroz.',
        fr: 'Nous voici à la Comporta, entre la mer et le Sado. Ici, l’eau dessine les champs de riz.',
        de: 'Wir sind in Comporta angekommen, zwischen Meer und Sado. Hier zeichnet das Wasser die Reisfelder.', it: 'Siamo arrivati alla Comporta, tra il mare e il Sado. Qui l’acqua disegna i campi di riso.', uk: 'Ми прибули до Comporta, між морем і Sado. Тут вода малює рисові поля.', ru: 'Мы приехали в Компорту, между морем и Саду. Здесь вода рисует рисовые поля.', hi: 'हम कोंपोर्ता पहुँच गए, समुद्र और सादु के बीच। यहाँ पानी धान के खेतों की रेखाएँ खींचता है।', ind: 'Kita sudah sampai di Comporta, di antara laut dan Sado. Di sini air menggambar sawah-sawah.', ar: 'وصلنا إلى كومبورتا، بين البحر ونهر سادو. هنا يرسم الماء حقول الأرز.'
      }
    },
    {
      texto: {
        pt: 'O arroz cultiva-se em terrenos planos, regados por alagamento. Em Portugal, sobretudo no Sado, no Tejo e no Mondego.',
        en: 'Rice grows on flat land, watered by flooding. In Portugal, mostly along the Sado, the Tagus and the Mondego.',
        es: 'El arroz se cultiva en terrenos llanos, regados por inundación. En Portugal, sobre todo en el Sado, el Tajo y el Mondego.',
        fr: 'Le riz se cultive sur des terrains plats, irrigués par inondation. Au Portugal, surtout dans le Sado, le Tage et le Mondego.',
        de: 'Reis wird auf ebenem Land angebaut und durch Überflutung bewässert. In Portugal vor allem am Sado, am Tejo und am Mondego.', it: 'Il riso si coltiva in terreni pianeggianti, irrigati per allagamento. In Portogallo, soprattutto nel Sado, nel Tago e nel Mondego.', uk: 'Рис вирощують на рівних ділянках, які зрошують затопленням. У Португалії — переважно на Sado, Tejo і Mondego.', ru: 'Рис выращивают на ровных полях, которые заливают водой. В Португалии больше всего на Саду, на Тежу и на Мондегу.', hi: 'धान समतल ज़मीन पर उगाया जाता है, जिसे पानी भरकर सींचा जाता है। पुर्तगाल में ख़ासकर सादु, तेज़ु और मोंदेगु नदियों के पास।', ind: 'Padi ditanam di lahan datar yang diairi dengan cara digenangi. Di Portugal, terutama di Sado, di Tejo, dan di Mondego.', ar: 'يزرع الأرز في أراض مستوية تسقى بالغمر. في البرتغال، خاصة في سادو وتيجو ومونديغو.'
      }
    },
    {
      foto: 'assets/ecras/yoshi_a_mesa.jpg',
      texto: {
        pt: 'Cuidados pelos produtores do vale do Sado, estes campos dão o arroz da nossa mesa. E nós comemos mais arroz do que qualquer outro país europeu.',
        en: 'Looked after by the growers of the Sado valley, these fields give us the rice on our table. And we eat more rice than any other European country.',
        es: 'Cuidados por los productores del valle del Sado, estos campos dan el arroz de nuestra mesa. Y comemos más arroz que cualquier otro país europeo.',
        fr: 'Entretenus par les producteurs de la vallée du Sado, ces champs donnent le riz de notre table. Et nous mangeons plus de riz que n’importe quel autre pays européen.',
        de: 'Diese Felder, von den Erzeugern im Sado-Tal gepflegt, liefern den Reis auf unserem Tisch. Und wir essen mehr Reis als jedes andere europäische Land.', it: 'Curati dai produttori della valle del Sado, questi campi danno il riso della nostra tavola. E noi mangiamo più riso di qualsiasi altro paese europeo.', uk: 'Ці поля, які доглядають виробники долини Sado, дають рис для нашого столу. А ми їмо більше рису, ніж будь-яка інша європейська країна.', ru: 'За этими полями ухаживают земледельцы долины Саду, и они дают рис для нашего стола. А мы едим больше риса, чем любая другая страна Европы.', hi: 'सादु घाटी के उत्पादकों की देखभाल में ये खेत हमारी मेज़ का चावल देते हैं। और हम यूरोप के किसी भी दूसरे देश से ज़्यादा चावल खाते हैं।', ind: 'Dirawat oleh para petani di lembah Sado, sawah-sawah ini memberi nasi untuk meja makan kita. Dan kita makan nasi lebih banyak daripada negara Eropa lain mana pun.', ar: 'هذه الحقول التي يعتني بها منتجو وادي سادو تعطي الأرز الذي على موائدنا. ونحن نأكل من الأرز أكثر من أي بلد أوروبي آخر.'
      }
    },
    {
      texto: {
        pt: 'Arroz de marisco, de tamboril ou malandro: cada prato pode guardar um bocadinho do Sado.',
        en: 'Seafood rice, monkfish rice or arroz malandro: every dish can hold a little bit of the Sado.',
        es: 'Arroz de marisco, de rape o malandro: cada plato puede guardar un poquito del Sado.',
        fr: 'Riz aux fruits de mer, à la lotte ou « malandro » : chaque plat peut garder un petit bout du Sado.',
        ptbr: 'Arroz de marisco, de tamboril ou malandro: cada prato pode guardar um pedacinho do Sado.',
        de: 'Meeresfrüchtereis, Seeteufelreis oder «malandro»: In jedem Gericht kann ein Stückchen vom Sado stecken.', it: 'Riso ai frutti di mare, di rana pescatrice o malandro: ogni piatto può custodire un pezzetto del Sado.', uk: 'Рис із морепродуктами, з вудильником чи «malandro»: кожна страва може зберігати шматочок Sado.', ru: 'Рис с морепродуктами, с морским чёртом или рис маландру: в каждом блюде может жить кусочек Саду.', hi: 'समुद्री भोजन वाला चावल, मंकफ़िश वाला चावल या रसेदार चावल: हर पकवान में सादु का ज़रा-सा हिस्सा हो सकता है।', ind: 'Nasi makanan laut, nasi ikan angler, atau arroz malandro: setiap hidangan bisa menyimpan sedikit rasa Sado.', ar: 'أرز بثمار البحر، أو بسمك الراهب، أو أرز مالاندرو: كل طبق قد يحفظ قليلا من سادو.'
      }
    }
  ]
});

// Nível 19 («Moscatel do Montado», o sobreiro e a cortiça): as fotos das falas 1 e 3 estão em assets/ecras/; nenhuma fala leva som (as falas não têm volume).
dadosAcrescentar('historias', {
  id: 'historia_19',
  nivel: 19,
  falas: [
    {
      foto: 'assets/ecras/yoshi_no_montado.jpg',
      texto: {
        pt: 'Entrámos no montado, a floresta de sobreiros do sul. Portugal é o maior produtor de cortiça do mundo.',
        en: "We've entered the montado, the cork oak forest of the south. Portugal is the world's biggest cork producer.",
        es: 'Hemos entrado en el montado, el bosque de alcornoques del sur. Portugal es el mayor productor de corcho del mundo.',
        fr: 'Nous voici dans le montado, la forêt de chênes-lièges du sud. Le Portugal est le plus grand producteur de liège du monde.',
        de: 'Wir sind in den «montado» gekommen, den Korkeichenwald des Südens. Portugal ist der größte Korkerzeuger der Welt.', it: 'Siamo entrati nel montado, la foresta di querce da sughero del sud. Il Portogallo è il più grande produttore di sughero del mondo.', uk: 'Ми ввійшли в Montado, ліс коркових дубів на півдні. Португалія — найбільший виробник корку у світі.', ru: 'Мы вошли в монтаду, лес пробковых дубов на юге. Португалия производит больше всех пробки в мире.', hi: 'हम मोंतादु में आ गए, दक्षिण का कॉर्क ओक का जंगल। पुर्तगाल दुनिया में सबसे ज़्यादा कॉर्क बनाता है।', ind: 'Kita masuk ke montado, hutan pohon ek gabus di selatan. Portugal adalah penghasil gabus terbesar di dunia.', ar: 'دخلنا المونتادو، غابة البلوط الفليني في الجنوب. البرتغال أكبر منتج للفلين في العالم.'
      }
    },
    {
      texto: {
        pt: 'O sobreiro é a árvore nacional. Tira-se-lhe a casca de nove em nove anos, e ele continua a crescer.',
        en: 'The cork oak is the national tree. Its bark is taken every nine years, and it keeps on growing.',
        es: 'El alcornoque es el árbol nacional. Se le quita la corteza cada nueve años, y sigue creciendo.',
        fr: 'Le chêne-liège est l’arbre national. On lui retire l’écorce tous les neuf ans, et il continue de grandir.',
        de: 'Die Korkeiche ist der Nationalbaum. Alle neun Jahre wird ihr die Rinde abgenommen, und sie wächst weiter.', it: 'La quercia da sughero è l’albero nazionale. Le si toglie la corteccia ogni nove anni, e lei continua a crescere.', uk: 'Корковий дуб — національне дерево. Кору з нього знімають раз на дев’ять років, а він і далі росте.', ru: 'Пробковый дуб считается национальным деревом. Кору с него снимают раз в девять лет, а он продолжает расти.', hi: 'कॉर्क ओक पुर्तगाल का राष्ट्रीय पेड़ है। हर नौ साल में इसकी छाल उतारी जाती है, और यह बढ़ता रहता है।', ind: 'Pohon ek gabus adalah pohon nasional. Kulitnya dikupas setiap sembilan tahun sekali, dan pohonnya terus tumbuh.', ar: 'البلوط الفليني هو الشجرة الوطنية. ينزع لحاؤه مرة كل تسع سنوات، ويواصل النمو.'
      }
    },
    {
      foto: 'assets/ecras/yoshi_sobreiro.jpg',
      texto: {
        pt: 'Em Águas de Moura vive o Assobiador, o sobreiro mais produtivo do mundo: numa colheita deu cortiça para 100 mil rolhas.',
        en: 'In Águas de Moura lives the Assobiador, the world\'s most productive cork oak: in one harvest it gave enough cork for 100,000 stoppers.',
        es: 'En Águas de Moura vive el Assobiador, el alcornoque más productivo del mundo: en una cosecha dio corcho para 100 000 tapones.',
        fr: 'À Águas de Moura vit l’Assobiador, le chêne-liège le plus productif du monde : en une seule récolte, il a donné du liège pour 100 000 bouchons.',
        de: 'In Águas de Moura lebt der «Assobiador», die ertragreichste Korkeiche der Welt: In einer Ernte gab sie Kork für 100 000 Korken.', it: 'Ad Águas de Moura vive l’Assobiador, la quercia da sughero più produttiva del mondo: in un solo raccolto ha dato sughero per 100 mila tappi.', uk: 'В Águas de Moura росте Assobiador, найврожайніший корковий дуб у світі: за одне знімання він дав корок на 100 тисяч корків для пляшок.', ru: 'В Агуаш-де-Моура живёт Ассобиадор, самый урожайный пробковый дуб в мире: за один съём он дал кору на 100 тысяч пробок.', hi: 'आगुआश दि मोरा में असुबियादोर रहता है, दुनिया का सबसे ज़्यादा उपज देने वाला कॉर्क ओक: एक बार की उतराई में इसने 100 हज़ार डाटों जितना कॉर्क दिया।', ind: 'Di Águas de Moura hidup Assobiador, pohon ek gabus paling produktif di dunia: dalam satu kali panen ia memberikan gabus untuk 100 ribu tutup botol.', ar: 'في أغواش دي مورا تعيش شجرة أسوبيادور، أكثر شجرة بلوط فليني إنتاجا في العالم: في حصاد واحد أعطت فلينا يكفي 100 ألف سدادة.'
      }
    },
    {
      texto: {
        pt: 'É dessas rolhas que vivem tantas garrafas de vinho. Até a rolha de um Moscatel pode ter nascido aqui.',
        en: "So many wine bottles depend on those stoppers. Even a Moscatel's stopper may have been born here.",
        es: 'De esos tapones dependen tantas botellas de vino. Hasta el tapón de un Moscatel puede haber nacido aquí.',
        fr: 'C’est de ces bouchons que vivent tant de bouteilles de vin. Même le bouchon d’un Moscatel peut être né ici.',
        de: 'Von solchen Korken leben so viele Weinflaschen. Sogar der Korken eines Moscatel kann hier entstanden sein.', it: 'Quei tappi chiudono tante bottiglie di vino. Anche il tappo di un Moscatel può essere nato qui.', uk: 'Саме цими корками живе стільки пляшок вина. Навіть корок від Moscatel міг народитися тут.', ru: 'Этими пробками закрыто столько винных бутылок. Даже пробка от муската могла родиться здесь.', hi: 'इन्हीं डाटों के सहारे वाइन की कितनी ही बोतलें जीती हैं। हो सकता है मुश्कातेल की डाट भी यहीं पैदा हुई हो।', ind: 'Dari tutup botol seperti itulah banyak botol anggur bergantung. Bahkan tutup botol sebuah Moscatel bisa saja lahir di sini.', ar: 'من هذه السدادات تعيش زجاجات نبيذ كثيرة. حتى سدادة زجاجة موسكاتيل قد تكون ولدت هنا.'
      }
    }
  ]
});

// Nível 20 («Moscatel do Poeta», Bocage): as fotos das falas 1 e 3 estão em assets/ecras/; nenhuma fala leva som (as falas não têm volume).
dadosAcrescentar('historias', {
  id: 'historia_20',
  nivel: 20,
  falas: [
    {
      foto: 'assets/ecras/casa_bocage.jpg',
      texto: {
        pt: 'Hoje o Chizo trouxe-me ao centro de Setúbal, à Casa Bocage. Tem uma biblioteca só sobre um poeta.',
        en: 'Today Chizo brought me to the centre of Setúbal, to Casa Bocage. It has a library about just one poet.',
        es: 'Hoy Chizo me ha traído al centro de Setúbal, a la Casa Bocage. Tiene una biblioteca solo sobre un poeta.',
        fr: 'Aujourd’hui, Chizo m’a emmené au centre de Setúbal, à la Casa Bocage. Elle a une bibliothèque entièrement consacrée à un poète.',
        de: 'Heute hat Chizo mich ins Zentrum von Setúbal gebracht, ins Casa Bocage. Es hat eine Bibliothek nur über einen einzigen Dichter.', it: 'Oggi Chizo mi ha portato nel centro di Setúbal, alla Casa Bocage. Ha una biblioteca dedicata a un solo poeta.', uk: 'Сьогодні Chizo привів мене в центр Setúbal, до Casa Bocage. Тут є бібліотека, присвячена одному-єдиному поетові.', ru: 'Сегодня Chizo привёл меня в центр Сетубала, в Дом Бокаже. Там целая библиотека об одном поэте.', hi: 'आज Chizo मुझे सेतुबाल के बीचोंबीच, कासा बुकाज़ ले आया। वहाँ एक पुस्तकालय है जो सिर्फ़ एक कवि के बारे में है।', ind: 'Hari ini Chizo mengajakku ke pusat kota Setúbal, ke Casa Bocage. Di sana ada perpustakaan yang khusus tentang seorang penyair.', ar: 'اليوم أخذني Chizo إلى وسط سيتوبال، إلى كازا بوكاج. فيها مكتبة كاملة عن شاعر واحد.'
      }
    },
    {
      texto: {
        pt: 'Chamava-se Manuel Maria Barbosa du Bocage e nasceu em Setúbal a 15 de setembro de 1765. Ainda hoje é feriado na cidade.',
        en: 'His name was Manuel Maria Barbosa du Bocage and he was born in Setúbal on 15 September 1765. It is still a holiday in the city.',
        es: 'Se llamaba Manuel Maria Barbosa du Bocage y nació en Setúbal el 15 de septiembre de 1765. Todavía hoy es fiesta en la ciudad.',
        fr: 'Il s’appelait Manuel Maria Barbosa du Bocage et il est né à Setúbal le 15 septembre 1765. Aujourd’hui encore, c’est un jour férié dans la ville.',
        de: 'Er hieß Manuel Maria Barbosa du Bocage und wurde am 15. September 1765 in Setúbal geboren. Noch heute ist dieser Tag in der Stadt ein Feiertag.', it: 'Si chiamava Manuel Maria Barbosa du Bocage ed è nato a Setúbal il 15 settembre 1765. Ancora oggi è festa in città.', uk: 'Його звали Manuel Maria Barbosa du Bocage, і він народився в Setúbal 15 вересня 1765 року. Цей день і досі свято в місті.', ru: 'Его звали Мануэл Мария Барбоза ду Бокаже, и он родился в Сетубале 15 сентября 1765 года. В городе этот день до сих пор праздничный.', hi: 'उनका नाम मानुएल मरीया बारबोज़ा दु बुकाज़ था, और वे 15 सितंबर 1765 को सेतुबाल में पैदा हुए। आज भी उस तारीख़ को शहर में छुट्टी होती है।', ind: 'Namanya Manuel Maria Barbosa du Bocage dan dia lahir di Setúbal pada 15 September 1765. Sampai sekarang hari itu menjadi hari libur di kota ini.', ar: 'اسمه مانويل ماريا باربوزا دو بوكاج، وولد في سيتوبال في 15 سبتمبر 1765. وما زال ذلك اليوم عطلة في المدينة.'
      }
    },
    {
      foto: 'assets/ecras/yoshicat_chizo_no_cais_de_setubal.jpg',
      texto: {
        pt: 'Aos 16 anos assentou praça no regimento de Setúbal; em 1783 foi para Lisboa, e a vida levou-o até à Índia e a Macau.',
        en: 'At 16 he joined the infantry regiment of Setúbal; in 1783 he went to Lisbon, and life took him as far as India and Macau.',
        es: 'A los 16 años se alistó en el regimiento de infantería de Setúbal; en 1783 se fue a Lisboa, y la vida lo llevó hasta la India y Macao.',
        fr: 'À 16 ans, il s’est engagé dans le régiment d’infanterie de Setúbal ; en 1783, il est parti pour Lisbonne, et la vie l’a mené jusqu’en Inde et à Macao.',
        de: 'Mit 16 Jahren trat er in das Infanterieregiment von Setúbal ein; 1783 ging er nach Lissabon, und das Leben führte ihn bis nach Indien und Macau.', it: 'A 16 anni si arruolò nel reggimento di fanteria di Setúbal; nel 1783 andò a Lisbona, e la vita lo portò fino in India e a Macao.', uk: 'У 16 років він вступив до піхотного полку Setúbal; 1783 року поїхав до Лісабона, а життя завело його аж до Індії та Макао.', ru: 'В 16 лет он поступил в пехотный полк Сетубала; в 1783 году уехал в Лиссабон, а жизнь занесла его до самой Индии и Макао.', hi: '16 साल की उम्र में वे सेतुबाल की पैदल सेना रेजिमेंट में भर्ती हुए; 1783 में वे लिस्बन गए, और ज़िंदगी उन्हें भारत और मकाऊ तक ले गई।', ind: 'Pada umur 16 tahun dia masuk resimen infanteri Setúbal; pada 1783 dia pergi ke Lisboa, dan hidup membawanya sampai ke India dan Makau.', ar: 'في سن 16 انضم إلى فوج المشاة في سيتوبال؛ وفي سنة 1783 ذهب إلى لشبونة، وأخذته الحياة حتى الهند وماكاو.'
      }
    },
    {
      texto: {
        pt: 'A Quinta fica cá, Chizo, mas o caminho sai de Setúbal. Vamos ver até onde vai?',
        en: 'The Quinta stays here, Chizo, but the road leaves Setúbal. Shall we see how far it goes?',
        es: 'La Quinta se queda aquí, Chizo, pero el camino sale de Setúbal. ¿Vemos hasta dónde llega?',
        fr: 'La Quinta reste ici, Chizo, mais le chemin part de Setúbal. On va voir jusqu’où il mène ?',
        de: 'Die Quinta bleibt hier, Chizo, aber der Weg führt aus Setúbal hinaus. Wollen wir sehen, wie weit er geht?', it: 'La Quinta resta qui, Chizo, ma il cammino esce da Setúbal. Andiamo a vedere fin dove arriva?', uk: 'Quinta лишається тут, Chizo, але дорога починається в Setúbal. Подивимося, куди вона веде?', ru: 'Усадьба остаётся здесь, Chizo, но дорога начинается в Сетубале. Посмотрим, куда она ведёт?', hi: 'फ़ार्म यहीं रहता है, Chizo, पर रास्ता सेतुबाल से निकलता है। चलें, देखें यह कहाँ तक जाता है?', ind: 'Quinta tetap di sini, Chizo, tapi jalannya berangkat dari Setúbal. Mau kita lihat sampai mana jalannya?', ar: 'المزرعة تبقى هنا يا Chizo، لكن الطريق يبدأ من سيتوبال. هل نرى إلى أين يصل؟'
      }
    }
  ]
});

dadosAcrescentar('historias', {
  id: 'historia_21',
  nivel: 21,
  falas: [
    {
      foto: 'assets/ecras/paisagem_de_favaios.jpg',
      texto: {
        pt: 'O poeta partiu de Setúbal e eu fiquei a olhar para o mapa. Muito longe daqui, no Douro, há outro Moscatel. Hoje fui com o Chizo ver as vinhas de Favaios.',
        en: 'The poet left Setúbal and I stayed looking at the map. Far from here, in the Douro, there is another Moscatel. Today Chizo and I went to see the vineyards of Favaios.',
        es: 'El poeta salió de Setúbal y yo me quedé mirando el mapa. Muy lejos de aquí, en el Duero, hay otro Moscatel. Hoy fui con Chizo a ver los viñedos de Favaios.',
        fr: 'Le poète a quitté Setúbal et je suis resté à regarder la carte. Très loin d’ici, dans le Douro, il y a un autre Moscatel. Aujourd’hui, je suis allé avec Chizo voir les vignes de Favaios.',
        de: 'Der Dichter hat Setúbal verlassen, und ich habe auf die Karte geschaut. Weit weg von hier, im Douro, gibt es einen anderen Moscatel. Heute bin ich mit Chizo losgezogen, um die Weinberge von Favaios zu sehen.', it: 'Il poeta è partito da Setúbal e io mi sono ritrovato a guardare la mappa. Molto lontano da qui, nel Douro, c’è un altro Moscatel. Oggi, insieme a Chizo, siamo andati a vedere le vigne di Favaios.', uk: 'Поет поїхав із Setúbal, а я задивився на мапу. Дуже далеко звідси, на Douro, є інший Moscatel. Сьогодні я ходив із Chizo подивитися на виноградники Favaios.', ru: 'Поэт уехал из Сетубала, а я остался смотреть на карту. Очень далеко отсюда, на Дору, есть другой мускат. Сегодня я ездил с Chizo посмотреть виноградники Фаваюша.', hi: 'कवि सेतुबाल से चले गए और मैं नक़्शे को देखता रह गया। यहाँ से बहुत दूर, दोरु में, एक और मुश्कातेल है। आज मैं Chizo के साथ फ़ावाइउश के अंगूर-बाग़ देखने गया।', ind: 'Sang penyair pergi dari Setúbal dan aku terus memandangi peta. Jauh sekali dari sini, di Douro, ada Moscatel lain. Hari ini aku pergi bersama Chizo melihat kebun-kebun anggur Favaios.', ar: 'رحل الشاعر من سيتوبال وبقيت أنظر إلى الخريطة. بعيدا جدا من هنا، في دورو، يوجد موسكاتيل آخر. اليوم ذهبت مع Chizo لرؤية كروم فافايوس.'
      }
    },
    {
      texto: {
        pt: 'Estas vinhas são de uma casta diferente da nossa. Em Setúbal, o nosso Moscatel faz-se com a casta Moscatel de Alexandria; aqui, no Douro, usam a casta Moscatel Galego Branco.',
        en: 'These vines are a different grape from ours. In Setúbal, our Moscatel is made with the Moscatel de Alexandria grape; here in the Douro they use the Moscatel Galego Branco grape.',
        es: 'Estas viñas son de una uva distinta de la nuestra. En Setúbal, nuestro Moscatel se hace con la uva Moscatel de Alexandria; aquí, en el Duero, usan la uva Moscatel Galego Branco.',
        fr: 'Ces vignes sont d’un cépage différent du nôtre. À Setúbal, notre Moscatel est fait avec le cépage Moscatel de Alexandria ; ici, dans le Douro, on utilise le cépage Moscatel Galego Branco.',
        de: 'Diese Reben sind eine andere Rebsorte als unsere. In Setúbal wird unser Moscatel aus der Rebsorte Moscatel de Alexandria gemacht; hier im Douro nimmt man die Rebsorte Moscatel Galego Branco.', it: 'Queste vigne sono di un’altra uva rispetto alla nostra. A Setúbal il nostro Moscatel si fa con l’uva Moscatel de Alexandria; qui, nel Douro, usano l’uva Moscatel Galego Branco.', uk: 'Ці виноградники іншого сорту, ніж наш. У Setúbal наш Moscatel роблять із сорту Moscatel de Alexandria; а тут, на Douro, використовують сорт Moscatel Galego Branco.', ru: 'Эти виноградники другого сорта, чем наш. В Сетубале наш мускат делают из сорта Мускат Александрийский; а здесь, на Дору, берут сорт Мускат Галегу Бранку.', hi: 'ये बेलें हमारी बेलों से अलग क़िस्म की हैं। सेतुबाल में हमारा मुश्कातेल मुश्कातेल दि अलेशांद्रिया क़िस्म से बनता है; यहाँ, दोरु में, मुश्कातेल गालेगु ब्रांकु क़िस्म इस्तेमाल होती है।', ind: 'Kebun-kebun anggur ini dari varietas yang berbeda dengan milik kita. Di Setúbal, Moscatel kita dibuat dari varietas Moscatel de Alexandria; di sini, di Douro, mereka memakai varietas Moscatel Galego Branco.', ar: 'هذه الكروم من صنف غير صنفنا. في سيتوبال يصنع موسكاتيلنا من صنف موسكاتيل الإسكندرية؛ وهنا في دورو يستعملون صنف موسكاتيل غاليغو برانكو.'
      }
    },
    {
      foto: 'assets/ecras/adega_de_favaios.jpg',
      texto: {
        pt: 'Depois seguimos para a adega de Favaios. O Chizo cheirou tudo à volta, mas desta vez ficou quieto.',
        en: 'Then we went on to the Favaios winery. Chizo sniffed everything around, but this time he stayed calm.',
        es: 'Después seguimos hasta la bodega de Favaios. Chizo olfateó todo a su alrededor, pero esta vez se quedó tranquilo.',
        fr: 'Ensuite, nous avons continué jusqu’au chai de Favaios. Chizo a tout reniflé autour de lui, mais cette fois, il est resté tranquille.',
        de: 'Danach gingen wir weiter zur Kellerei von Favaios. Chizo hat alles ringsum beschnuppert, aber diesmal blieb er ruhig.', it: 'Poi abbiamo proseguito verso la cantina di Favaios. Chizo ha annusato tutto intorno, ma stavolta è rimasto tranquillo.', uk: 'Потім ми пішли до винарні Favaios. Chizo обнюхав усе навколо, але цього разу поводився тихо.', ru: 'Потом мы пошли в винодельню Фаваюша. Chizo обнюхал всё вокруг, но на этот раз вёл себя тихо.', hi: 'फिर हम फ़ावाइउश की वाइनरी की ओर चले। Chizo ने आसपास सब कुछ सूँघा, पर इस बार वह शांत रहा।', ind: 'Setelah itu kami lanjut ke Adega de Favaios. Chizo mengendus semua yang ada di sekitarnya, tapi kali ini dia diam saja.', ar: 'ثم ذهبنا إلى دار نبيذ فافايوس. شم Chizo كل ما حوله، لكنه بقي هادئا هذه المرة.'
      }
    },
    {
      texto: {
        pt: 'É outro Moscatel, de outra casta e de outra terra, Chizo. Vamos descobrir mais sobre ele?',
        en: 'It is another Moscatel, from another grape and another land, Chizo. Shall we find out more about it?',
        es: 'Es otro Moscatel, de otra uva y de otra tierra, Chizo. ¿Descubrimos más sobre él?',
        fr: 'C’est un autre Moscatel, d’un autre cépage et d’une autre terre, Chizo. On en découvre davantage ?',
        de: 'Das ist ein anderer Moscatel, von einer anderen Rebsorte und aus einer anderen Gegend, Chizo. Wollen wir mehr darüber herausfinden?', it: 'È un altro Moscatel, di un’altra uva e di un’altra terra, Chizo. Scopriamo di più su di lui?', uk: 'Це інший Moscatel, з іншого сорту й з іншого краю, Chizo. Дізнаємося про нього більше?', ru: 'Это другой мускат, Chizo, другого сорта и с другой земли. Узнаем о нём больше?', hi: 'यह एक और मुश्कातेल है, दूसरी क़िस्म का और दूसरी धरती का, Chizo। चलें, इसके बारे में और जानें?', ind: 'Ini Moscatel lain, dari varietas lain dan daerah lain, Chizo. Mau kita cari tahu lebih banyak tentangnya?', ar: 'إنه موسكاتيل آخر يا Chizo، من صنف آخر ومن أرض أخرى. هل نكتشف المزيد عنه؟'
      }
    }
  ]
});

dadosAcrescentar('historias', {
  id: 'historia_22',
  nivel: 22,
  falas: [
    {
      foto: 'assets/ecras/vale_do_douro.jpg',
      texto: {
        pt: 'Seguimos viagem, eu e o Chizo, e chegámos a um miradouro. Lá em baixo estava o vale, com o rio Douro no fundo.',
        en: 'Chizo and I went on with our journey and reached a viewpoint. Down below was the valley, with the Douro River at the bottom.',
        es: 'Seguimos el viaje, Chizo y yo, y llegamos a un mirador. Allá abajo estaba el valle, con el río Duero en el fondo.',
        fr: 'Nous avons poursuivi notre route, Chizo et moi, et nous sommes arrivés à un belvédère. En bas, il y avait la vallée, avec le fleuve Douro au fond.',
        de: 'Chizo und ich sind weitergereist und haben einen Aussichtspunkt erreicht. Unten lag das Tal, und ganz unten floss der Fluss Douro.', it: 'Abbiamo proseguito il viaggio, io e Chizo, e siamo arrivati a un belvedere. Laggiù c’era la valle, con il fiume Douro sul fondo.', uk: 'Ми з Chizo вирушили далі й дісталися оглядового майданчика. Унизу була долина, а на дні — річка Douro.', ru: 'Мы с Chizo продолжили путь и добрались до смотровой площадки. Внизу была долина, а в самой глубине река Дору.', hi: 'हमारा सफ़र जारी रहा, मैं और Chizo, और हम एक व्यूपॉइंट पर पहुँचे। नीचे घाटी थी, और उसके तल में दोरु नदी।', ind: 'Kami melanjutkan perjalanan, aku dan Chizo, dan sampai di sebuah tempat pandang. Di bawah sana ada lembah, dengan sungai Douro di dasarnya.', ar: 'تابعنا الرحلة، أنا وChizo، ووصلنا إلى مطل. في الأسفل كان الوادي، ونهر دورو في قاعه.'
      }
    },
    {
      texto: {
        pt: 'As vinhas crescem nestas encostas, tão íngremes, num vale fundo. Nunca vi nada assim, Chizo.',
        en: 'The vines grow on these slopes, so steep, in a deep valley. I have never seen anything like it, Chizo.',
        es: 'Las viñas crecen en estas laderas, tan empinadas, en un valle profundo. Nunca vi nada igual, Chizo.',
        fr: 'Les vignes poussent sur ces pentes, si abruptes, dans une vallée profonde. Je n’ai jamais rien vu de pareil, Chizo.',
        de: 'Die Reben wachsen an diesen Hängen, so steil, in einem tiefen Tal. So etwas habe ich noch nie gesehen, Chizo.', it: 'Le vigne crescono su questi pendii, così ripidi, in una valle profonda. Non ho mai visto niente di simile, Chizo.', uk: 'Виноградники ростуть на цих схилах, таких крутих, у глибокій долині. Я ніколи не бачив нічого подібного, Chizo.', ru: 'Виноградники растут на этих склонах, таких крутых, в глубокой долине. Никогда такого не видел, Chizo.', hi: 'बेलें इन ढलानों पर उगती हैं, इतनी खड़ी, एक गहरी घाटी में। मैंने ऐसा कुछ कभी नहीं देखा, Chizo।', ind: 'Kebun-kebun anggur tumbuh di lereng-lereng ini, curam sekali, di lembah yang dalam. Aku belum pernah melihat yang seperti ini, Chizo.', ar: 'الكروم تنمو على هذه المنحدرات الشديدة، في واد عميق. لم أر شيئا كهذا من قبل يا Chizo.'
      }
    },
    {
      foto: 'assets/ecras/marco_do_douro.jpg',
      texto: {
        pt: 'Numa das vinhas encontrámos um marco de pedra muito antigo. O Chizo cheirou-o de alto a baixo. Eu fiquei a pensar: o que será que ele marca?',
        en: 'In one of the vineyards we found a very old stone marker. Chizo sniffed it from top to bottom. I wondered: what does it mark?',
        es: 'En una de las viñas encontramos un mojón de piedra muy antiguo. Chizo lo olfateó de arriba abajo. Yo me quedé pensando: ¿qué señalará?',
        fr: 'Dans l’une des vignes, nous avons trouvé une très vieille borne de pierre. Chizo l’a reniflée de haut en bas. Je me suis demandé : qu’est-ce qu’elle marque ?',
        de: 'In einem der Weinberge fanden wir einen sehr alten Markstein aus Stein. Chizo beschnupperte ihn von oben bis unten. Ich fragte mich: Was er wohl markiert?', it: 'In una delle vigne abbiamo trovato un cippo di pietra molto antico. Chizo l’ha annusato da cima a fondo. Io mi chiedevo: che cosa segnerà?', uk: 'На одному з виноградників ми знайшли дуже давній кам’яний межовий стовп. Chizo обнюхав його згори донизу. А я замислився: що ж він позначає?', ru: 'На одном из виноградников мы нашли очень старый каменный столб. Chizo обнюхал его сверху донизу. А я задумался: что же он отмечает?', hi: 'एक अंगूर-बाग़ में हमें पत्थर का एक बहुत पुराना सीमा-खंभा मिला। Chizo ने उसे ऊपर से नीचे तक सूँघा। मैं सोचता रह गया: यह किस चीज़ की सीमा बताता होगा?', ind: 'Di salah satu kebun anggur kami menemukan sebuah patok batu yang tua sekali. Chizo mengendusnya dari atas sampai bawah. Aku jadi berpikir: kira-kira apa yang ditandainya?', ar: 'في أحد الكروم وجدنا علامة حجرية قديمة جدا. شمها Chizo من أعلاها إلى أسفلها. وبقيت أفكر: ما الذي تعلمه يا ترى؟'
      }
    },
    {
      texto: {
        pt: 'Vamos descobrir mais sobre este lugar na Enciclopédia, Chizo?',
        en: 'Shall we find out more about this place in the Encyclopedia, Chizo?',
        es: '¿Descubrimos más sobre este lugar en la Enciclopedia, Chizo?',
        fr: 'On en découvre davantage sur cet endroit dans l’Encyclopédie, Chizo ?',
        de: 'Wollen wir in der Enzyklopädie mehr über diesen Ort herausfinden, Chizo?', it: 'Scopriamo di più su questo luogo nell’Enciclopedia, Chizo?', uk: 'Дізнаємося більше про це місце в Енциклопедії, Chizo?', ru: 'Узнаем больше об этом месте в Энциклопедии, Chizo?', hi: 'चलें, विश्वकोश में इस जगह के बारे में और जानें, Chizo?', ind: 'Mau kita cari tahu lebih banyak tentang tempat ini di Ensiklopedia, Chizo?', ar: 'هل نكتشف المزيد عن هذا المكان في الموسوعة يا Chizo؟'
      }
    }
  ]
});

dadosAcrescentar('historias', {
  id: 'historia_23',
  nivel: 23,
  falas: [
    {
      foto: 'assets/ecras/rio_douro_margem.jpg',
      texto: {
        pt: 'Deixámos o miradouro e descemos até ao rio, eu e o Chizo. Na margem do Douro havia barcos antigos, de vela quadrada, amarrados junto à água.',
        en: 'Chizo and I left the viewpoint and went down to the river. On the bank of the Douro there were old boats with square sails, moored beside the water.',
        es: 'Dejamos el mirador y bajamos hasta el río, Chizo y yo. En la orilla del Duero había barcos antiguos, de vela cuadrada, amarrados junto al agua.',
        fr: 'Nous avons quitté le belvédère et sommes descendus jusqu’au fleuve, Chizo et moi. Sur la rive du Douro, il y avait de vieux bateaux à voile carrée, amarrés au bord de l’eau.',
        de: 'Wir haben den Aussichtspunkt verlassen und sind zum Fluss hinuntergegangen, Chizo und ich. Am Ufer des Douro lagen alte Boote mit viereckigem Segel, die am Wasser festgemacht waren.', it: 'Abbiamo lasciato il belvedere e siamo scesi fino al fiume, io e Chizo. Sulla riva del Douro c’erano barche antiche, a vela quadra, ormeggiate vicino all’acqua.', uk: 'Ми з Chizo покинули оглядовий майданчик і спустилися до річки. На березі Douro стояли старі човни з прямими вітрилами, прив’язані біля води.', ru: 'Мы с Chizo ушли со смотровой площадки и спустились к реке. На берегу Дору стояли старинные лодки с прямым парусом, привязанные у самой воды.', hi: 'हम व्यूपॉइंट से निकलकर नदी तक उतरे, मैं और Chizo। दोरु के किनारे चौकोर पाल वाली पुरानी नावें पानी के पास बँधी थीं।', ind: 'Kami meninggalkan tempat pandang dan turun ke sungai, aku dan Chizo. Di tepi Douro ada perahu-perahu tua, berlayar segi empat, tertambat di dekat air.', ar: 'تركنا المطل ونزلنا إلى النهر، أنا وChizo. على ضفة دورو كانت قوارب قديمة بأشرعة مربعة، مربوطة قرب الماء.'
      }
    },
    {
      texto: {
        pt: 'São barcos rabelos, Chizo. Têm o fundo chato e levavam as pipas de vinho pelo rio, desde as vinhas até ao Porto.',
        en: 'These are rabelo boats, Chizo. They have a flat bottom and carried the wine barrels down the river, from the vineyards to Porto.',
        es: 'Son barcos rabelos, Chizo. Tienen el fondo plano y llevaban las pipas de vino por el río, desde las viñas hasta Oporto.',
        fr: 'Ce sont des bateaux rabelos, Chizo. Ils ont le fond plat et transportaient les pipes de vin sur le fleuve, des vignes jusqu’à Porto.',
        de: 'Das sind Rabelo-Boote, Chizo. Sie haben einen flachen Boden und brachten die Weinfässer den Fluss hinunter, von den Weinbergen bis nach Porto.', it: 'Sono barche rabelo, Chizo. Hanno il fondo piatto e portavano le botti di vino lungo il fiume, dalle vigne fino a Porto.', uk: 'Це човни rabelo, Chizo. У них пласке дно, і вони возили бочки вина річкою, від виноградників аж до Porto.', ru: 'Это лодки рабелу, Chizo. У них плоское дно, и они возили бочки с вином по реке, от виноградников до самого Порту.', hi: 'ये राबेलु नावें हैं, Chizo। इनका तला सपाट होता है और ये वाइन के पीपे नदी के रास्ते, अंगूर-बाग़ों से पोर्टो तक ले जाती थीं।', ind: 'Itu perahu rabelo, Chizo. Lunasnya datar dan dulu perahu itu membawa tong-tong anggur menyusuri sungai, dari kebun anggur sampai ke Porto.', ar: 'إنها قوارب رابيلو يا Chizo. قاعها مسطح، وكانت تنقل براميل النبيذ عبر النهر، من الكروم حتى بورتو.'
      }
    },
    {
      foto: 'assets/ecras/barco_rabelo_pipas.jpg',
      texto: {
        pt: 'Este rabelo tem pipas a bordo e, lá atrás, um remo muito comprido para o guiar. O Chizo quis logo saltar lá para dentro, mas eu segurei-o.',
        en: 'This rabelo has barrels on board and, at the back, a very long oar to steer it. Chizo wanted to jump straight in, but I held him back.',
        es: 'Este rabelo lleva pipas a bordo y, allá atrás, un remo muy largo para guiarlo. Chizo quiso saltar enseguida adentro, pero yo lo sujeté.',
        fr: 'Ce rabelo a des pipes à bord et, tout à l’arrière, une très longue rame pour le diriger. Chizo a voulu sauter dedans tout de suite, mais je l’ai retenu.',
        de: 'Dieses Rabelo hat Fässer an Bord und, ganz hinten, ein sehr langes Ruder zum Steuern. Chizo wollte sofort hineinspringen, aber ich habe ihn festgehalten.', it: 'Questo rabelo ha le botti a bordo e, là dietro, un remo lunghissimo per guidarlo. Chizo voleva subito saltarci dentro, ma l’ho trattenuto.', uk: 'Цей rabelo має бочки на борту, а позаду — дуже довге весло, щоб ним керувати. Chizo одразу хотів стрибнути досередини, але я його втримав.', ru: 'У этого рабелу на борту бочки, а сзади очень длинное весло, чтобы им править. Chizo сразу захотел туда запрыгнуть, но я его удержал.', hi: 'इस राबेलु पर पीपे लदे हैं और पीछे, इसे चलाने के लिए, एक बहुत लंबा चप्पू है। Chizo तुरंत अंदर कूदना चाहता था, पर मैंने उसे पकड़ लिया।', ind: 'Perahu rabelo ini membawa tong-tong anggur dan, di belakang sana, ada dayung yang panjang sekali untuk mengemudikannya. Chizo langsung ingin melompat ke dalam, tapi aku menahannya.', ar: 'قارب الرابيلو هذا يحمل براميل، وفي مؤخرته مجداف طويل جدا لتوجيهه. أراد Chizo القفز إلى داخله فورا، لكني أمسكته.'
      }
    },
    {
      texto: {
        pt: 'Imagino as pipas de vinho a descer o rio, Chizo. Vamos descobrir mais sobre estes barcos na Enciclopédia?',
        en: 'I can picture the wine barrels floating down the river, Chizo. Shall we find out more about these boats in the Encyclopedia?',
        es: 'Imagino las pipas de vino bajando por el río, Chizo. ¿Descubrimos más sobre estos barcos en la Enciclopedia?',
        fr: 'J’imagine les pipes de vin qui descendent le fleuve, Chizo. On en découvre davantage sur ces bateaux dans l’Encyclopédie ?',
        de: 'Ich stelle mir die Weinfässer vor, wie sie den Fluss hinunterfahren, Chizo. Wollen wir in der Enzyklopädie mehr über diese Boote herausfinden?', it: 'Immagino le botti di vino scendere lungo il fiume, Chizo. Scopriamo di più su queste barche nell’Enciclopedia?', uk: 'Уявляю, як бочки вина спускаються річкою, Chizo. Дізнаємося більше про ці човни в Енциклопедії?', ru: 'Представляю, как бочки с вином плывут вниз по реке, Chizo. Узнаем больше об этих лодках в Энциклопедии?', hi: 'मैं कल्पना करता हूँ कि वाइन के पीपे नदी में बहते हुए नीचे जा रहे हैं, Chizo। चलें, विश्वकोश में इन नावों के बारे में और जानें?', ind: 'Aku membayangkan tong-tong anggur menyusuri sungai, Chizo. Mau kita cari tahu lebih banyak tentang perahu-perahu ini di Ensiklopedia?', ar: 'أتخيل براميل النبيذ تنزل النهر يا Chizo. هل نكتشف المزيد عن هذه القوارب في الموسوعة؟'
      }
    }
  ]
});

dadosAcrescentar('historias', {
  id: 'historia_24',
  nivel: 24,
  falas: [
    {
      foto: 'assets/ecras/ribeira_do_porto.jpg',
      texto: {
        pt: 'Seguimos o rio com os rabelos e, de repente, o Douro abriu-se numa cidade inteira, a subir pela colina. Eu e o Chizo chegámos à Ribeira, no Porto, mesmo à beira da água.',
        en: 'We followed the river with the rabelos and, all of a sudden, the Douro opened onto a whole city climbing up the hill. Chizo and I reached the Ribeira, in Porto, right beside the water.',
        es: 'Seguimos el río con los rabelos y, de repente, el Duero se abrió a una ciudad entera, que sube por la colina. Chizo y yo llegamos a la Ribeira, en Oporto, justo a orillas del agua.',
        fr: 'Nous avons suivi le fleuve avec les rabelos et, tout à coup, le Douro s’est ouvert sur une ville entière, qui monte à flanc de colline. Chizo et moi sommes arrivés à la Ribeira, à Porto, tout au bord de l’eau.',
        de: 'Wir sind dem Fluss mit den Rabelos gefolgt, und plötzlich öffnete sich der Douro zu einer ganzen Stadt, die den Hügel hinaufsteigt. Chizo und ich kamen an der Ribeira in Porto an, direkt am Wasser.',
        it: 'Abbiamo seguito il fiume con i rabelo e, all’improvviso, il Douro si è aperto su una città intera, che sale lungo la collina. Io e Chizo siamo arrivati alla Ribeira, a Porto, proprio in riva all’acqua.',
        uk: 'Ми йшли за рікою разом із човнами rabelo, і раптом річка Douro розкрилася цілим містом, що здіймається схилом пагорба. Ми з Chizo дійшли до Ribeira, у Porto, просто біля води.',
        ru: 'Мы шли вдоль реки за лодками рабелу, и вдруг Дору раскрылась целым городом, который поднимается по холму. Мы с Chizo добрались до Рибейры, в Порту, у самой воды.',
        hi: 'हम नदी के साथ-साथ राबेलु नावों के पीछे चले और अचानक दोरु एक पूरे शहर में खुल गई, जो पहाड़ी पर ऊपर चढ़ता जाता है। मैं और Chizo रिबेइरा पहुँचे, पोर्टो में, ठीक पानी के किनारे।',
        ind: 'Kami mengikuti sungai bersama perahu-perahu rabelo dan tiba-tiba Douro terbuka menjadi sebuah kota utuh, yang naik menyusuri bukit. Aku dan Chizo sampai di Ribeira, di Porto, tepat di tepi air.',
        ar: 'تتبعنا النهر مع قوارب الرابيلو، وفجأة انفتح دورو على مدينة كاملة تصعد التل. وصلت أنا وChizo إلى ريبيرا في بورتو، عند حافة الماء مباشرة.'
      }
    },
    {
      texto: {
        pt: 'Chizo, foi aqui que o rio encontrou o mar, e foi daqui que o nome do Porto nasceu: os romanos chamavam-lhe Portus, que quer dizer porto.',
        en: 'Chizo, this is where the river met the sea, and this is where the name of Porto was born: the Romans called it Portus, which means port.',
        es: 'Chizo, aquí fue donde el río se encontró con el mar, y de aquí nació el nombre de Oporto: los romanos la llamaban Portus, que quiere decir puerto.',
        fr: 'Chizo, c’est ici que le fleuve a rencontré la mer , et c’est d’ici que le nom de Porto est né : les Romains l’appelaient Portus, ce qui veut dire port.',
        de: 'Chizo, hier hat der Fluss das Meer getroffen, und von hier stammt der Name Porto: Die Römer nannten den Ort Portus, das bedeutet Hafen.',
        it: 'Chizo, è qui che il fiume ha incontrato il mare, ed è da qui che è nato il nome di Porto: i Romani la chiamavano Portus, che vuol dire porto.',
        uk: 'Chizo, саме тут річка зустріла море, і саме звідси пішла назва Porto: римляни називали це місце Portus, що означає порт.',
        ru: 'Chizo, здесь река встретила море, и отсюда пошло название Порту: римляне называли это место Портус, что значит порт.',
        hi: 'Chizo, नदी यहीं समुद्र से मिली थी, और पोर्टो का नाम यहीं से पड़ा: रोमन लोग इसे पोर्तुस कहते थे, जिसका मतलब है बंदरगाह।',
        ind: 'Chizo, di sinilah sungai bertemu laut, dan dari sinilah nama Porto lahir: bangsa Romawi menyebutnya Portus, yang berarti pelabuhan.',
        ar: 'يا Chizo، هنا التقى النهر بالبحر، ومن هنا نشأ اسم بورتو: كان الرومان يسمونها بورتوس، أي ميناء.'
      }
    },
    {
      foto: 'assets/ecras/ponte_luis_porto.jpg',
      texto: {
        pt: 'Olha lá para cima, Chizo! Uma ponte de ferro com dois andares, um por cima do outro, a ligar o Porto a Gaia. O Chizo ladrou de contente e eu segurei o chapéu por causa do vento.',
        en: 'Look up there, Chizo! An iron bridge with two levels, one above the other, linking Porto to Gaia. Chizo barked happily and I held on to my hat because of the wind.',
        es: '¡Mira hacia arriba, Chizo! Un puente de hierro con dos pisos, uno encima del otro, que une Oporto con Gaia. Chizo ladró contento y yo sujeté el sombrero por el viento.',
        fr: 'Regarde là-haut, Chizo ! Un pont de fer à deux étages, l’un au-dessus de l’autre, qui relie Porto à Gaia. Chizo a aboyé de joie et j’ai tenu mon chapeau à cause du vent.',
        de: 'Schau da hinauf, Chizo! Eine Eisenbrücke mit zwei Ebenen, eine über der anderen, die Porto mit Gaia verbindet. Chizo hat fröhlich gebellt, und ich habe meinen Hut wegen des Windes festgehalten.',
        it: 'Guarda lassù, Chizo! Un ponte di ferro a due piani, uno sopra l’altro, che collega Porto a Gaia. Chizo ha abbaiato contento e io ho tenuto il cappello per il vento.',
        uk: 'Глянь угору, Chizo! Залізний міст на два поверхи, один над одним, що з’єднує Porto з Gaia. Chizo радісно загавкав, а я притримав капелюха через вітер.',
        ru: 'Посмотри вверх, Chizo! Железный мост в два этажа, один над другим, соединяет Порту и Гаю. Chizo радостно залаял, а я придержал шляпу из-за ветра.',
        hi: 'ऊपर देखो, Chizo! लोहे का एक पुल, दो मंज़िलों वाला, एक के ऊपर एक, जो पोर्टो को गाइया से जोड़ता है। Chizo ख़ुशी से भौंका और मैंने हवा की वजह से अपनी टोपी पकड़ ली।',
        ind: 'Lihat ke atas sana, Chizo! Jembatan besi dua tingkat, satu di atas yang lain, yang menghubungkan Porto dengan Gaia. Chizo menggonggong gembira dan aku memegangi topiku karena angin.',
        ar: 'انظر إلى الأعلى يا Chizo! جسر من حديد بطابقين، أحدهما فوق الآخر، يربط بورتو بغايا. نبح Chizo فرحا، وأمسكت قبعتي بسبب الريح.'
      }
    },
    {
      texto: {
        pt: 'Daqui já se vê o armazém do vinho do outro lado. Vamos à Enciclopédia descobrir o que o Porto tem a ver com o nosso Moscatel?',
        en: 'From here I can already see the wine warehouse on the other side. Shall we go to the Encyclopedia and find out what Porto has to do with our Moscatel?',
        es: 'Desde aquí ya se ve el almacén del vino al otro lado. ¿Vamos a la Enciclopedia a descubrir qué tiene que ver Oporto con nuestro Moscatel?',
        fr: 'D’ici, on voit déjà l’entrepôt du vin de l’autre côté. On va dans l’Encyclopédie découvrir ce que Porto a à voir avec notre Moscatel ?',
        de: 'Von hier sieht man schon das Weinlager auf der anderen Seite. Gehen wir in die Enzyklopädie und finden heraus, was Porto mit unserem Moscatel zu tun hat?',
        it: 'Da qui si vede già il magazzino del vino dall’altra parte. Andiamo nell’Enciclopedia a scoprire cosa c’entra Porto con il nostro Moscatel?',
        uk: 'Звідси вже видно винний склад по той бік. Ходімо в Енциклопедію дізнатися, що спільного має Porto з нашим Moscatel?',
        ru: 'Отсюда уже виден винный склад на другом берегу. Пойдём в Энциклопедию узнать, что общего у Порту с нашим мускатом?',
        hi: 'यहाँ से दूसरी तरफ़ वाइन का गोदाम दिख रहा है। चलें, विश्वकोश में जानें कि पोर्टो का हमारे मुश्कातेल से क्या संबंध है?',
        ind: 'Dari sini sudah kelihatan gudang anggur di seberang. Mau kita ke Ensiklopedia untuk mencari tahu apa hubungan Porto dengan Moscatel kita?',
        ar: 'من هنا نرى مخزن النبيذ على الضفة الأخرى. هل نذهب إلى الموسوعة لنكتشف ما علاقة بورتو بموسكاتيلنا؟'
      }
    }
  ]
});

dadosAcrescentar('historias', {
  id: 'historia_25',
  nivel: 25,
  falas: [
    {
      foto: 'assets/ecras/minho_vinhas_verdes.jpg',
      texto: {
        pt: 'Deixámos o Porto e seguimos para norte, eu e o Chizo. Aqui tudo é verde: campos pequeninos, muros de pedra e videiras a trepar pelas árvores.',
        en: 'We left Porto and headed north, Chizo and I. Everything here is green: tiny fields, stone walls and vines climbing up the trees.',
        es: 'Dejamos Oporto y seguimos hacia el norte, Chizo y yo. Aquí todo es verde: campos pequeñitos, muros de piedra y vides trepando por los árboles.',
        fr: 'Nous avons quitté Porto et nous sommes partis vers le nord, Chizo et moi. Ici, tout est vert : de minuscules champs, des murs de pierre et des vignes qui grimpent dans les arbres.',
        de: 'Wir haben Porto verlassen und sind nach Norden gezogen, Chizo und ich. Hier ist alles grün: winzige Felder, Steinmauern und Reben, die an den Bäumen hochklettern.',
        it: 'Abbiamo lasciato Porto e siamo andati verso nord, io e Chizo. Qui tutto è verde: campi piccolini, muri di pietra e viti che si arrampicano sugli alberi.',
        uk: 'Ми залишили Porto й рушили на північ, я і Chizo. Тут усе зелене: крихітні поля, кам’яні мури й лози, що в’ються по деревах.',
        ru: 'Мы оставили Порту и двинулись на север, я и Chizo. Здесь всё зелёное: крошечные поля, каменные стены и лозы, что вьются по деревьям.',
        hi: 'हम पोर्टो छोड़कर उत्तर की ओर चल पड़े, मैं और Chizo। यहाँ सब कुछ हरा है: छोटे-छोटे खेत, पत्थर की दीवारें और पेड़ों पर चढ़ती अंगूर की बेलें।',
        ind: 'Kami meninggalkan Porto dan berjalan ke utara, aku dan Chizo. Di sini semuanya hijau: ladang-ladang mungil, tembok batu, dan pohon anggur yang memanjat pepohonan.',
        ar: 'تركنا بورتو واتجهنا شمالا، أنا وChizo. كل شيء هنا أخضر: حقول صغيرة جدا، وأسوار من حجر، وكروم تتسلق الأشجار.'
      }
    },
    {
      texto: {
        pt: 'Chizo, aqui também há vinho, mas é diferente do nosso Moscatel: é o Vinho Verde, leve e fresco. Chove muito e o ar do mar entra pelos vales dos rios.',
        en: 'Chizo, there is wine here too, but it is different from our Moscatel: it is Vinho Verde, light and fresh. It rains a lot and the sea air comes in through the river valleys.',
        es: 'Chizo, aquí también hay vino, pero es distinto de nuestro Moscatel: es el Vinho Verde, ligero y fresco. Llueve mucho y el aire del mar entra por los valles de los ríos.',
        fr: 'Chizo, ici aussi il y a du vin, mais il est différent de notre Moscatel : c’est le Vinho Verde, léger et frais. Il pleut beaucoup et l’air de la mer entre par les vallées des fleuves.',
        de: 'Chizo, auch hier gibt es Wein, aber er ist anders als unser Moscatel: der Vinho Verde, leicht und frisch. Es regnet viel, und die Meeresluft zieht durch die Flusstäler herein.',
        it: 'Chizo, anche qui c’è il vino, ma è diverso dal nostro Moscatel: è il Vinho Verde, leggero e fresco. Piove molto e l’aria del mare entra dalle valli dei fiumi.',
        uk: 'Chizo, тут теж є вино, але воно не таке, як наш Moscatel: це Vinho Verde, легке й свіже. Тут багато дощів, і морське повітря заходить долинами річок.',
        ru: 'Chizo, здесь тоже есть вино, но оно не такое, как наш мускат: это Винью-Верде, лёгкое и свежее. Здесь много дождей, и морской воздух входит по долинам рек.',
        hi: 'Chizo, यहाँ भी वाइन है, पर वह हमारे मुश्कातेल से अलग है: यह विन्यु वेर्द है, हल्की और ताज़ा। यहाँ बहुत बारिश होती है और समुद्र की हवा नदियों की घाटियों से अंदर आती है।',
        ind: 'Chizo, di sini juga ada anggur, tapi beda dengan Moscatel kita: ini Vinho Verde, ringan dan segar. Di sini sering hujan dan udara laut masuk lewat lembah-lembah sungai.',
        ar: 'يا Chizo، هنا أيضا نبيذ، لكنه مختلف عن موسكاتيلنا: إنه فينيو فيردي، خفيف ومنعش. المطر هنا كثير، وهواء البحر يدخل من أودية الأنهار.'
      }
    },
    {
      foto: 'assets/ecras/ramada_vinho_verde.jpg',
      texto: {
        pt: 'Olha, Chizo! As videiras crescem lá no alto, numa ramada, apoiadas em pilares de granito, e as uvas ficam por cima do caminho. O Chizo passou por baixo a abanar o rabo e eu fiquei a espreitar as folhas, de chapéu na mão.',
        en: 'Look, Chizo! The vines grow way up high, on a ramada, resting on granite pillars, and the grapes hang above the path. Chizo walked underneath wagging his tail and I stood peeking at the leaves, hat in hand.',
        es: '¡Mira, Chizo! Las vides crecen allá arriba, en una ramada, apoyadas en pilares de granito, y las uvas quedan por encima del camino. Chizo pasó por debajo moviendo la cola y yo me quedé mirando las hojas, con el sombrero en la mano.',
        fr: 'Regarde, Chizo ! Les vignes poussent là-haut, sur une ramada, appuyées sur des piliers de granit, et les raisins pendent au-dessus du chemin. Chizo est passé dessous en remuant la queue et moi, je suis resté à guetter les feuilles, le chapeau à la main.',
        de: 'Schau, Chizo! Die Reben wachsen dort oben auf einer Ramada, gestützt von Granitpfeilern, und die Trauben hängen über dem Weg. Chizo lief mit wedelndem Schwanz darunter hindurch, und ich blieb stehen und spähte zu den Blättern hinauf, den Hut in der Hand.',
        it: 'Guarda, Chizo! Le viti crescono lassù, su una ramada, appoggiate a pilastri di granito, e l’uva resta sopra il sentiero. Chizo ci passò sotto scodinzolando e io rimasi a sbirciare le foglie, con il cappello in mano.',
        uk: 'Глянь, Chizo! Лози ростуть угорі, на ramada, спираючись на гранітні стовпи, а грона висять над стежкою. Chizo пройшов під ними, махаючи хвостом, а я лишився роздивлятися листя, з капелюхом у руці.',
        ru: 'Смотри, Chizo! Лозы растут наверху, на рамаде, опираясь на гранитные столбы, а гроздья висят над дорожкой. Chizo прошёл под ними, виляя хвостом, а я остался разглядывать листья, со шляпой в руке.',
        hi: 'देखो, Chizo! अंगूर की बेलें ऊपर ऊँचाई पर, एक रामादा पर, ग्रेनाइट के खंभों के सहारे बढ़ती हैं, और अंगूर रास्ते के ऊपर लटकते हैं। Chizo पूँछ हिलाता हुआ नीचे से निकल गया और मैं हाथ में टोपी लिए पत्तों को निहारता रहा।',
        ind: 'Lihat, Chizo! Pohon anggur tumbuh tinggi di atas sana, di sebuah ramada, bertumpu pada tiang-tiang granit, dan buah anggurnya menggantung di atas jalan setapak. Chizo lewat di bawahnya sambil mengibaskan ekor dan aku diam mengintip dedaunan, dengan topi di tangan.',
        ar: 'انظر يا Chizo! الكروم تنمو في الأعلى، على رامادا، مستندة إلى أعمدة من الغرانيت، والعنب معلق فوق الطريق. مر Chizo تحتها وهو يهز ذيله، وبقيت أتأمل الأوراق والقبعة في يدي.'
      }
    },
    {
      texto: {
        pt: 'Porque será que as vinhas subiram assim, para o alto? Vamos à Enciclopédia descobrir, Chizo?',
        en: 'Why do you think the vines climbed up so high? Shall we go to the Encyclopedia and find out, Chizo?',
        es: '¿Por qué habrán subido así las viñas, hacia lo alto? ¿Vamos a la Enciclopedia a descubrirlo, Chizo?',
        fr: 'Pourquoi les vignes sont-elles montées ainsi, tout en haut ? Allons à l’Encyclopédie le découvrir, Chizo ?',
        de: 'Warum sind die Reben wohl so hoch hinaufgeklettert? Wollen wir in der Enzyklopädie nachschauen, Chizo?',
        it: 'Chissà perché le vigne sono salite così, verso l’alto? Andiamo a scoprirlo nell’Enciclopedia, Chizo?',
        uk: 'Цікаво, чому виноградники так піднялися вгору? Ходімо в Енциклопедію дізнатися, Chizo?',
        ru: 'Интересно, почему виноградники так поднялись вверх? Пойдём в Энциклопедию узнать, Chizo?',
        hi: 'अंगूर-बाग़ इस तरह ऊपर की ओर क्यों चढ़ गए होंगे? चलें, विश्वकोश में जानें, Chizo?',
        ind: 'Kenapa ya kebun anggur naik ke atas seperti itu? Mau kita cari tahu di Ensiklopedia, Chizo?',
        ar: 'لماذا يا ترى صعدت الكروم هكذا إلى الأعلى؟ هل نذهب إلى الموسوعة لنكتشف يا Chizo؟'
      }
    }
  ]
});

dadosAcrescentar('historias', {
  id: 'historia_26',
  nivel: 26,
  falas: [
    {
      foto: 'assets/ecras/planicie_do_alentejo.jpg',
      texto: {
        pt: 'Deixámos o Minho verde e descemos para sul, eu e o Chizo, até ao Alentejo. Aqui a terra abre-se numa planície enorme, de céu muito azul e vinhas espalhadas até onde a vista alcança.',
        en: 'We left the green Minho and headed south, Chizo and I, all the way to the Alentejo. Here the land opens into an enormous plain, with a very blue sky and vines scattered as far as the eye can see.',
        es: 'Dejamos el Minho verde y bajamos hacia el sur, Chizo y yo, hasta el Alentejo. Aquí la tierra se abre en una llanura enorme, de cielo muy azul y viñas esparcidas hasta donde alcanza la vista.',
        fr: 'Nous avons quitté le Minho vert et nous sommes descendus vers le sud, Chizo et moi, jusqu’à l’Alentejo. Ici, la terre s’ouvre en une immense plaine, sous un ciel très bleu, avec des vignes éparpillées à perte de vue.',
        de: 'Wir haben das grüne Minho verlassen und sind nach Süden hinabgezogen, Chizo und ich, bis in den Alentejo. Hier öffnet sich das Land zu einer riesigen Ebene mit tiefblauem Himmel und Weinbergen, die verstreut liegen, so weit das Auge reicht.',
        it: 'Abbiamo lasciato il Minho verde e siamo scesi verso sud, io e Chizo, fino all’Alentejo. Qui la terra si apre in una pianura immensa, dal cielo azzurrissimo e con vigne sparse fin dove arriva lo sguardo.',
        uk: 'Ми залишили зелений Minho й спустилися на південь, я і Chizo, аж до Alentejo. Тут земля розкривається величезною рівниною з дуже блакитним небом і виноградниками, розкиданими, скільки сягає око.',
        ru: 'Мы оставили зелёный край Минью и спустились на юг, я и Chizo, до самого Алентежу. Здесь земля раскрывается огромной равниной с ярко-синим небом и виноградниками, разбросанными, сколько хватает глаз.',
        hi: 'हम हरा-भरा मिन्यु छोड़कर दक्षिण की ओर उतरे, मैं और Chizo, आलेंतेज़ु तक। यहाँ धरती एक विशाल मैदान में खुल जाती है, गहरे नीले आसमान के साथ, और अंगूर-बाग़ वहाँ तक बिखरे हैं जहाँ तक नज़र जाती है।',
        ind: 'Kami meninggalkan Minho yang hijau dan turun ke selatan, aku dan Chizo, sampai ke Alentejo. Di sini tanah terbuka menjadi dataran yang luas sekali, dengan langit biru terang dan kebun anggur yang tersebar sejauh mata memandang.',
        ar: 'تركنا مينيو الأخضر ونزلنا جنوبا، أنا وChizo، حتى ألنتيجو. هنا تنفتح الأرض على سهل هائل، بسماء شديدة الزرقة وكروم متناثرة إلى حيث يصل النظر.'
      }
    },
    {
      texto: {
        pt: 'Chizo, aqui o vinho faz-se à moda dos romanos: dentro de talhas de barro, enormes! Em vez de barris, como na nossa adega, é na mesma talha que o vinho se faz e fica a descansar. E o essencial quase não mudou em mais de dois mil anos.',
        en: 'Chizo, here wine is made the Roman way: inside huge clay jars! Instead of barrels, like in our winery, the wine is made and left to rest in the very same jar. And the essentials have barely changed in more than two thousand years.',
        es: 'Chizo, aquí el vino se hace a la manera de los romanos: ¡dentro de tinajas de barro, enormes! En vez de barriles, como en nuestra bodega, el vino se hace y reposa en la misma tinaja. Y lo esencial casi no ha cambiado en más de dos mil años.',
        fr: 'Chizo, ici, le vin se fait à la manière des Romains : dans d’énormes jarres de terre ! Au lieu de tonneaux, comme dans notre chai, c’est dans la même jarre que le vin se fait et se repose. Et l’essentiel n’a presque pas changé depuis plus de deux mille ans.',
        de: 'Chizo, hier wird der Wein nach Art der Römer gemacht: in riesigen Tongefäßen! Statt in Fässern, wie in unserer Kellerei, entsteht der Wein in demselben Gefäß und ruht auch darin. Und das Wesentliche hat sich seit mehr als zweitausend Jahren kaum verändert.',
        it: 'Chizo, qui il vino si fa alla maniera dei Romani: dentro grandi giare di terracotta, enormi! Invece delle botti, come nella nostra cantina, è nella stessa giara che il vino si fa e riposa. E l’essenziale non è quasi cambiato in più di duemila anni.',
        uk: 'Chizo, тут вино роблять по-римськи: у величезних глиняних посудинах! Замість бочок, як у нашій винарні, вино і робиться, і відпочиває в одній і тій самій посудині. А головне майже не змінилося за понад дві тисячі років.',
        ru: 'Chizo, здесь вино делают по-римски: в огромных глиняных сосудах! Вместо бочек, как в нашей винодельне, вино и делается, и отдыхает в одном и том же сосуде. А главное почти не изменилось больше чем за две тысячи лет.',
        hi: 'Chizo, यहाँ वाइन रोमन लोगों के ढंग से बनती है: मिट्टी के विशाल मटकों में! हमारी वाइनरी के बैरलों की जगह, वाइन उसी एक मटके में बनती भी है और आराम भी करती है। और ज़रूरी बात दो हज़ार साल से ज़्यादा में लगभग नहीं बदली।',
        ind: 'Chizo, di sini anggur dibuat ala bangsa Romawi: di dalam guci tanah liat raksasa! Alih-alih tong, seperti di kilang anggur kita, anggur dibuat dan diistirahatkan di guci yang sama. Dan hal pokoknya nyaris tidak berubah selama lebih dari dua ribu tahun.',
        ar: 'يا Chizo، هنا يصنع النبيذ على طريقة الرومان: داخل جرار طينية ضخمة! وبدل البراميل، كما في قبونا، يصنع النبيذ ويرتاح في الجرة نفسها. والأساس لم يتغير تقريبا منذ أكثر من ألفي عام.'
      }
    },
    {
      foto: 'assets/ecras/adega_de_talhas.jpg',
      texto: {
        pt: 'Olha, Chizo! Uma adega cheia de talhas de barro, alinhadas ao longo da parede. O Chizo cheirou uma talha de cima a baixo e eu espreitei lá para dentro, de chapéu na mão.',
        en: 'Look, Chizo! A winery full of clay jars, lined up along the wall. Chizo sniffed one jar from top to bottom and I peeked inside, hat in hand.',
        es: '¡Mira, Chizo! Una bodega llena de tinajas de barro, alineadas a lo largo de la pared. Chizo olfateó una tinaja de arriba abajo y yo me asomé al interior, con el sombrero en la mano.',
        fr: 'Regarde, Chizo ! Un chai plein de jarres de terre, alignées le long du mur. Chizo a reniflé une jarre de haut en bas et moi, j’ai jeté un coup d’œil à l’intérieur, le chapeau à la main.',
        de: 'Schau, Chizo! Eine Kellerei voller Tongefäße, aufgereiht an der Wand entlang. Chizo hat an einem Gefäß von oben bis unten geschnuppert, und ich habe hineingespäht, den Hut in der Hand.',
        it: 'Guarda, Chizo! Una cantina piena di giare di terracotta, allineate lungo la parete. Chizo ha annusato una giara da cima a fondo e io ho dato un’occhiata dentro, con il cappello in mano.',
        uk: 'Глянь, Chizo! Винарня, повна глиняних посудин, що стоять рядами вздовж стіни. Chizo обнюхав одну посудину зверху донизу, а я зазирнув досередини, з капелюхом у руці.',
        ru: 'Смотри, Chizo! Винодельня, полная глиняных сосудов, выстроенных в ряд вдоль стены. Chizo обнюхал один сосуд сверху донизу, а я заглянул внутрь, со шляпой в руке.',
        hi: 'देखो, Chizo! मिट्टी के मटकों से भरी एक वाइनरी, दीवार के साथ-साथ कतार में रखे हुए। Chizo ने एक मटके को ऊपर से नीचे तक सूँघा और मैंने हाथ में टोपी लिए अंदर झाँका।',
        ind: 'Lihat, Chizo! Sebuah kilang anggur penuh guci tanah liat, berjajar di sepanjang dinding. Chizo mengendus sebuah guci dari atas sampai bawah dan aku mengintip ke dalam, dengan topi di tangan.',
        ar: 'انظر يا Chizo! قبو مليء بالجرار الطينية، مصطفة على طول الجدار. شم Chizo جرة من أعلاها إلى أسفلها، وتطلعت أنا إلى داخلها والقبعة في يدي.'
      }
    },
    {
      texto: {
        pt: 'Como é que um vinho se faz e se guarda dentro de uma talha só? Vamos à Enciclopédia descobrir, Chizo?',
        en: 'How can a wine be made and kept inside one single jar? Shall we go to the Encyclopedia and find out, Chizo?',
        es: '¿Cómo se hace y se guarda un vino dentro de una sola tinaja? ¿Vamos a la Enciclopedia a descubrirlo, Chizo?',
        fr: 'Comment un vin peut-il se faire et se garder dans une seule jarre ? Allons à l’Encyclopédie le découvrir, Chizo ?',
        de: 'Wie kann ein Wein in nur einem Gefäß gemacht und aufbewahrt werden? Wollen wir in der Enzyklopädie nachschauen, Chizo?',
        it: 'Come può un vino farsi e conservarsi dentro una sola giara? Andiamo a scoprirlo nell’Enciclopedia, Chizo?',
        uk: 'Як вино може і виготовлятися, і зберігатися в одній-єдиній посудині? Ходімо в Енциклопедію дізнатися, Chizo?',
        ru: 'Как вино может и делаться, и храниться в одном-единственном сосуде? Пойдём в Энциклопедию узнать, Chizo?',
        hi: 'एक ही मटके में वाइन बनती भी है और रखी भी जाती है, यह कैसे होता है? चलें, विश्वकोश में जानें, Chizo?',
        ind: 'Bagaimana bisa anggur dibuat dan disimpan di dalam satu guci saja? Mau kita cari tahu di Ensiklopedia, Chizo?',
        ar: 'كيف يصنع النبيذ ويحفظ داخل جرة واحدة فقط؟ هل نذهب إلى الموسوعة لنكتشف يا Chizo؟'
      }
    }
  ]
});

dadosAcrescentar('historias', {
  id: 'historia_27',
  nivel: 27,
  falas: [
    {
      foto: 'assets/ecras/ilha_do_pico.jpg',
      texto: {
        pt: 'Deixámos o Alentejo e atravessámos o mar, eu e o Chizo, até à ilha do Pico, nos Açores. Ao fundo ergue-se uma montanha vulcânica e, à volta dela, a terra escura está cheia de pequenos muros de pedra.',
        en: 'We left the Alentejo and crossed the sea, Chizo and I, all the way to the island of Pico, in the Azores. In the distance a volcanic mountain rises, and all around it the dark land is full of little stone walls.',
        es: 'Dejamos el Alentejo y cruzamos el mar, Chizo y yo, hasta la isla del Pico, en las Azores. Al fondo se alza una montaña volcánica y, a su alrededor, la tierra oscura está llena de pequeños muros de piedra.',
        fr: 'Nous avons quitté l’Alentejo et traversé la mer, Chizo et moi, jusqu’à l’île de Pico, aux Açores. Au loin se dresse une montagne volcanique et, tout autour, la terre sombre est couverte de petits murs de pierre.',
        de: 'Wir haben den Alentejo verlassen und das Meer überquert, Chizo und ich, bis zur Insel Pico auf den Azoren. In der Ferne erhebt sich ein Vulkanberg, und rundherum ist die dunkle Erde voller kleiner Steinmauern.',
        it: 'Abbiamo lasciato l’Alentejo e attraversato il mare, io e Chizo, fino all’isola di Pico, nelle Azzorre. In fondo si erge una montagna vulcanica e, tutt’intorno, la terra scura è piena di piccoli muri di pietra.',
        uk: 'Ми залишили Alentejo і перетнули море, я і Chizo, аж до острова Pico на Азорських островах. Удалині здіймається вулканічна гора, а довкола неї темна земля вся вкрита маленькими кам’яними мурами.',
        ru: 'Мы оставили Алентежу и пересекли море, я и Chizo, до самого острова Пику на Азорских островах. Вдали поднимается вулканическая гора, а вокруг неё тёмная земля вся покрыта маленькими каменными стенами.',
        hi: 'हमने आलेंतेज़ु छोड़ा और समुद्र पार किया, मैं और Chizo, अज़ोरेस के पिकु द्वीप तक। दूर एक ज्वालामुखी पर्वत उठा हुआ है, और उसके चारों ओर की गहरे रंग की धरती पत्थर की छोटी-छोटी दीवारों से भरी है।',
        ind: 'Kami meninggalkan Alentejo dan menyeberangi laut, aku dan Chizo, sampai ke Pulau Pico di Kepulauan Azores. Di kejauhan menjulang gunung berapi, dan di sekelilingnya tanah yang gelap penuh dengan dinding batu kecil.',
        ar: 'تركنا ألنتيجو وعبرنا البحر، أنا وChizo، حتى جزيرة بيكو في جزر الأزور. وفي البعيد يرتفع جبل بركاني، وحوله الأرض الداكنة مليئة بجدران حجرية صغيرة.'
      }
    },
    {
      texto: {
        pt: 'O Chizo cheira as pedras pretas. São de basalto, a rocha do vulcão. Aqui quase não há terra para as vinhas, por isso juntaram pedra sobre pedra e fizeram pequenos currais.',
        en: 'Chizo sniffs the black stones. They are basalt, the volcano’s rock. There is hardly any soil here for vines, so people piled stone upon stone and built little walled plots called currais.',
        es: 'Chizo huele las piedras negras. Son de basalto, la roca del volcán. Aquí casi no hay tierra para las viñas, así que juntaron piedra sobre piedra e hicieron pequeños recintos llamados currais.',
        fr: 'Chizo renifle les pierres noires. Ce sont des pierres de basalte, la roche du volcan. Ici, il n’y a presque pas de terre pour les vignes, alors on a empilé pierre sur pierre et fait de petits enclos, les currais.',
        de: 'Chizo schnuppert an den schwarzen Steinen. Sie sind aus Basalt, dem Gestein des Vulkans. Hier gibt es kaum Erde für die Reben, deshalb haben die Menschen Stein auf Stein geschichtet und kleine Gehege aus Stein gebaut, die currais.',
        it: 'Chizo annusa le pietre nere. Sono di basalto, la roccia del vulcano. Qui non c’è quasi terra per le viti, così hanno messo pietra su pietra e hanno costruito piccoli recinti, i currais.',
        uk: 'Chizo обнюхує чорні камені. Це базальт, порода вулкана. Тут майже немає землі для виноградників, тому люди клали камінь на камінь і збудували маленькі загони, які називають currais.',
        ru: 'Chizo обнюхивает чёрные камни. Это базальт, порода вулкана. Земли для виноградников здесь почти нет, поэтому люди клали камень на камень и построили маленькие каменные загоны.',
        hi: 'Chizo काले पत्थर सूँघ रहा है। ये बेसाल्ट के हैं, ज्वालामुखी की चट्टान। यहाँ अंगूर-बाग़ों के लिए मिट्टी लगभग नहीं है, इसलिए लोगों ने पत्थर पर पत्थर जोड़कर छोटे-छोटे बाड़े बना दिए।',
        ind: 'Chizo mengendus batu-batu hitam. Itu basal, batuan gunung berapi. Di sini hampir tidak ada tanah untuk kebun anggur, jadi orang-orang menumpuk batu di atas batu dan membuat petak-petak kecil bernama currais.',
        ar: 'يشم Chizo الحجارة السوداء. إنها من البازلت، صخر البركان. لا تكاد توجد هنا تربة للكروم، فكدس الناس الحجر فوق الحجر وبنوا حظائر صغيرة.'
      }
    },
    {
      foto: 'assets/ecras/curral_de_pedra_pico.jpg',
      texto: {
        pt: 'Cada curral é um quadrado de muros baixos, com videiras lá dentro. Os muros guardam as uvas do vento e do sal do mar. É uma vinha feita à mão, pedra a pedra, ao longo de mais de quinhentos anos.',
        en: 'Each curral is a square of low walls with vines inside. The walls shield the grapes from the wind and the sea salt. It is a vineyard made by hand, stone by stone, over more than five hundred years.',
        es: 'Cada curral es un cuadrado de muros bajos, con vides dentro. Los muros protegen las uvas del viento y de la sal del mar. Es una viña hecha a mano, piedra a piedra, a lo largo de más de quinientos años.',
        fr: 'Chaque curral est un carré de murs bas, avec des vignes à l’intérieur. Les murs protègent les raisins du vent et du sel de la mer. C’est un vignoble fait à la main, pierre après pierre, depuis plus de cinq cents ans.',
        de: 'Jedes dieser Gehege ist ein Quadrat aus niedrigen Mauern, mit Reben darin. Die Mauern schützen die Trauben vor Wind und Meersalz. Es ist ein Weinberg, von Hand gebaut, Stein für Stein, über mehr als fünfhundert Jahre.',
        it: 'Ogni curral è un quadrato di muri bassi, con le viti all’interno. I muri proteggono l’uva dal vento e dal sale del mare. È una vigna fatta a mano, pietra dopo pietra, in più di cinquecento anni.',
        uk: 'Кожен curral є квадратом із низьких мурів, а всередині росте лоза. Мури захищають виноград від вітру і морської солі. Це виноградник, зроблений вручну, камінь за каменем, протягом понад п’ятисот років.',
        ru: 'Каждый загон представляет собой квадрат из низких стен, а внутри растёт лоза. Стены защищают виноград от ветра и морской соли. Это виноградник, сделанный вручную, камень за камнем, за пятьсот с лишним лет.',
        hi: 'हर बाड़ा नीची दीवारों का एक वर्ग है, जिसके अंदर बेलें लगी हैं। दीवारें अंगूरों को हवा और समुद्र के नमक से बचाती हैं। यह हाथ से बनाया गया अंगूर-बाग़ है, पत्थर-पत्थर करके, पाँच सौ से ज़्यादा सालों में।',
        ind: 'Setiap curral berupa persegi dinding rendah, dengan pohon anggur di dalamnya. Dinding itu melindungi buah anggur dari angin dan garam laut. Ini kebun anggur buatan tangan, batu demi batu, selama lebih dari lima ratus tahun.',
        ar: 'كل حظيرة مربع من جدران منخفضة، وفي داخلها كروم. تحمي الجدران العنب من الريح ومن ملح البحر. إنه كرم صنع باليد، حجرا بعد حجر، على مدى أكثر من خمسمئة عام.'
      }
    },
    {
      texto: {
        pt: 'Dizem que os frades trouxeram para cá a casta Verdelho e que o vinho viajou até ao norte da Europa. Vem à Enciclopédia ver as histórias das vinhas de pedra do Pico, enquanto eu e o Chizo seguimos viagem.',
        en: 'They say the friars brought the Verdelho grape variety here and that the wine travelled all the way to northern Europe. Come to the Encyclopedia to see the stories of the stone vineyards of Pico, while Chizo and I carry on with our journey.',
        es: 'Dicen que los frailes trajeron aquí la casta Verdelho y que el vino viajó hasta el norte de Europa. Ven a la Enciclopedia a ver las historias de las viñas de piedra del Pico, mientras Chizo y yo seguimos el viaje.',
        fr: 'On dit que les moines ont apporté ici le cépage Verdelho et que le vin a voyagé jusqu’au nord de l’Europe. Viens à l’Encyclopédie voir les histoires des vignes de pierre de Pico, pendant que Chizo et moi poursuivons notre route.',
        de: 'Man erzählt sich, die Mönche hätten die Rebsorte Verdelho hierher gebracht und der Wein sei bis nach Nordeuropa gereist. Komm in die Enzyklopädie und sieh dir die Geschichten der Steinweinberge von Pico an, während Chizo und ich weiterziehen.',
        it: 'Si dice che i frati abbiano portato qui il vitigno Verdelho e che il vino sia arrivato fino al nord dell’Europa. Vieni nell’Enciclopedia a scoprire le storie delle vigne di pietra di Pico, mentre io e Chizo proseguiamo il viaggio.',
        uk: 'Кажуть, що ченці привезли сюди сорт Verdelho і що вино доїхало аж до півночі Європи. Зазирни в Енциклопедію, щоб почути історії кам’яних виноградників Pico, а ми з Chizo рушимо далі.',
        ru: 'Говорят, что монахи привезли сюда сорт Верделью и что вино добралось до севера Европы. Загляни в Энциклопедию, чтобы узнать истории каменных виноградников Пику, а мы с Chizo отправимся дальше.',
        hi: 'कहते हैं कि भिक्षुओं ने यहाँ वेर्देल्यु क़िस्म लाई थी और वाइन उत्तरी यूरोप तक पहुँची। विश्वकोश में पिकु के पत्थर के अंगूर-बाग़ों की कहानियाँ देखिए, जबकि मैं और Chizo आगे का सफ़र जारी रखते हैं।',
        ind: 'Konon para biarawan membawa varietas anggur Verdelho ke sini dan anggurnya menempuh perjalanan sampai ke Eropa utara. Datanglah ke Ensiklopedia untuk melihat kisah-kisah kebun anggur batu di Pico, sementara aku dan Chizo melanjutkan perjalanan.',
        ar: 'يقال إن الرهبان جلبوا إلى هنا صنف الفيردليو، وإن النبيذ سافر حتى شمال أوروبا. وفي الموسوعة حكايات كروم الحجر في بيكو تنتظر من يقرؤها، بينما نتابع أنا وChizo رحلتنا.'
      }
    }
  ]
});

// Nível 28, «Moscatel da Madeira» (Parte 3, O País): do Pico, nos Açores, por mar até à ilha da Madeira, às levadas e ao vinho que viajou.
// Fontes: as das 3 entradas da Enciclopédia deste nível (madeira_levadas, madeira_roda, madeira_estufa, em dados/enciclopedia.js).
dadosAcrescentar('historias', {
  id: 'historia_28',
  nivel: 28,
  falas: [
    {
      foto: 'assets/ecras/ilha_da_madeira.jpg',
      texto: {
        pt: 'Deixámos os Açores e voltámos a atravessar o mar, eu e o Chizo, até à ilha da Madeira. As montanhas verdes descem a pique até ao Atlântico e há vinhas nas encostas, sobre a baía.',
        en: 'We left the Azores and crossed the sea once more, Chizo and I, all the way to the island of Madeira. Green mountains drop steeply down to the Atlantic, and there are vines on the slopes above the bay.',
        es: 'Dejamos las Azores y volvimos a cruzar el mar, Chizo y yo, hasta la isla de Madeira. Las montañas verdes caen en picado hasta el Atlántico y hay viñas en las laderas, sobre la bahía.',
        fr: 'Nous avons quitté les Açores et traversé de nouveau la mer, Chizo et moi, jusqu’à l’île de Madère. Les montagnes vertes plongent à pic dans l’Atlantique, et il y a des vignes sur les pentes, au-dessus de la baie.',
        de: 'Wir haben die Azoren verlassen und noch einmal das Meer überquert, Chizo und ich, bis zur Insel Madeira. Grüne Berge fallen steil zum Atlantik ab, und an den Hängen über der Bucht wachsen Reben.',
        it: 'Abbiamo lasciato le Azzorre e attraversato di nuovo il mare, io e Chizo, fino all’isola di Madeira. Le montagne verdi scendono a picco fino all’Atlantico e sui pendii, sopra la baia, ci sono vigne.',
        uk: 'Ми залишили Азорські острови і знову перетнули море, я і Chizo, аж до острова Madeira. Зелені гори стрімко спускаються до Атлантичного океану, а на схилах над затокою ростуть виноградники.',
        ru: 'Мы оставили Азорские острова и снова пересекли море, я и Chizo, до самого острова Мадейра. Зелёные горы круто спускаются к Атлантическому океану, а на склонах над бухтой растут виноградники.',
        hi: 'हमने अज़ोरेस छोड़ा और एक बार फिर समुद्र पार किया, मैं और Chizo, मदेइरा द्वीप तक। हरे पहाड़ तीखी ढलान के साथ अटलांटिक महासागर तक उतरते हैं, और खाड़ी के ऊपर ढलानों पर अंगूर-बाग़ फैले हैं।',
        ind: 'Kami meninggalkan Kepulauan Azores dan sekali lagi menyeberangi laut, aku dan Chizo, sampai ke Pulau Madeira. Pegunungan hijau menurun curam sampai ke Samudra Atlantik, dan ada kebun anggur di lereng-lerengnya, di atas teluk.',
        ar: 'تركنا جزر الأزور وعبرنا البحر من جديد، أنا وChizo، حتى جزيرة ماديرا. تنحدر الجبال الخضراء بشدة حتى المحيط الأطلسي، وتوجد كروم على السفوح فوق الخليج.'
      }
    },
    {
      texto: {
        pt: 'O Chizo fareja o ar do porto. Os navios que seguiam para as Índias e para o Novo Mundo paravam aqui e levavam vinho nos porões. Com o calor da viagem, o vinho ficava melhor, e o que regressava à ilha chamava-se «vinho da roda».',
        en: 'Chizo sniffs the harbour air. Ships bound for the Indies and the New World stopped here and carried wine in their holds. The heat of the voyage made the wine better, and the wine that came back to the island was called “vinho da roda”.',
        es: 'Chizo olfatea el aire del puerto. Los barcos que iban a las Indias y al Nuevo Mundo paraban aquí y llevaban vino en sus bodegas. Con el calor del viaje, el vino mejoraba, y el que volvía a la isla se llamaba «vinho da roda».',
        fr: 'Chizo renifle l’air du port. Les navires en route vers les Indes et le Nouveau Monde faisaient escale ici et chargeaient du vin dans leurs cales. Avec la chaleur du voyage, le vin devenait meilleur, et celui qui revenait sur l’île s’appelait « vinho da roda ».',
        de: 'Chizo schnuppert die Hafenluft. Die Schiffe, die nach Indien und in die Neue Welt fuhren, machten hier Halt und nahmen Wein im Laderaum mit. Durch die Hitze der Reise wurde der Wein besser, und der Wein, der auf die Insel zurückkehrte, hieß «vinho da roda».',
        it: 'Chizo annusa l’aria del porto. Le navi dirette alle Indie e al Nuovo Mondo si fermavano qui e portavano vino nelle stive. Con il caldo del viaggio, il vino diventava migliore, e quello che tornava all’isola si chiamava «vinho da roda».',
        uk: 'Chizo нюхає повітря в порту. Кораблі, що йшли до Індій і Нового Світу, зупинялися тут і брали вино в трюми. Від спеки в дорозі вино ставало кращим, а те, що поверталося на острів, називали «vinho da roda».',
        ru: 'Chizo принюхивается к воздуху порта. Корабли, шедшие в Индию и в Новый Свет, останавливались здесь и брали вино в трюмы. От жары в пути вино становилось лучше, а то, что возвращалось на остров, называли «винью да рода».',
        hi: 'Chizo बंदरगाह की हवा सूँघ रहा है। भारत और नई दुनिया की ओर जाने वाले जहाज़ यहाँ रुकते थे और अपने निचले हिस्से में वाइन भरकर ले जाते थे। यात्रा की गर्मी से वाइन और अच्छी हो जाती थी, और जो वाइन लौटकर द्वीप पर आती थी, उसे «विन्यु दा रोदा» कहा जाता था।',
        ind: 'Chizo mengendus udara pelabuhan. Kapal-kapal yang menuju Hindia dan Dunia Baru singgah di sini dan membawa anggur di ruang muatan. Panasnya perjalanan membuat anggur itu menjadi lebih baik, dan anggur yang kembali ke pulau disebut «vinho da roda».',
        ar: 'يشم Chizo هواء الميناء. كانت السفن المتجهة إلى الهند والعالم الجديد تتوقف هنا وتحمل النبيذ في عنابرها. وبفضل حرارة الرحلة كان النبيذ يصبح أفضل، وكان النبيذ العائد إلى الجزيرة يسمى «فينيو دا رودا».'
      }
    },
    {
      foto: 'assets/ecras/levada_da_madeira.jpg',
      texto: {
        pt: 'Chove mais no norte da ilha e menos no sul. Por isso, desde o século XVI, canais de pedra, as levadas, levam a água da montanha às terras secas. Têm mais de dois mil quilómetros, e ao lado de muitas há caminhos onde o Chizo e eu passeamos.',
        en: 'It rains more in the north of the island and less in the south. That is why, since the 16th century, stone channels called levadas have carried water from the mountain to the dry lands. They run for more than two thousand kilometres, and beside many of them there are paths where Chizo and I go for walks.',
        es: 'Llueve más en el norte de la isla y menos en el sur. Por eso, desde el siglo XVI, unos canales de piedra, las levadas, llevan el agua de la montaña a las tierras secas. Tienen más de dos mil kilómetros, y junto a muchas hay caminos por donde Chizo y yo paseamos.',
        fr: 'Il pleut davantage dans le nord de l’île et moins dans le sud. C’est pourquoi, depuis le XVIe siècle, des canaux de pierre, les levadas, amènent l’eau de la montagne jusqu’aux terres sèches. Ils font plus de deux mille kilomètres, et le long de beaucoup d’entre eux il y a des chemins où Chizo et moi nous promenons.',
        de: 'Im Norden der Insel regnet es mehr und im Süden weniger. Deshalb bringen seit dem 16. Jahrhundert Kanäle aus Stein, die levadas, das Wasser vom Berg in die trockenen Gebiete. Sie sind mehr als zweitausend Kilometer lang, und neben vielen von ihnen verlaufen Wege, auf denen Chizo und ich spazieren gehen.',
        it: 'Piove di più nel nord dell’isola e meno nel sud. Per questo, fin dal XVI secolo, canali di pietra, le levadas, portano l’acqua dalla montagna alle terre aride. Sono lunghe più di duemila chilometri e accanto a molte ci sono sentieri dove io e Chizo facciamo passeggiate.',
        uk: 'На півночі острова дощів більше, а на півдні менше. Тому з XVI століття кам’яні канали, які називають levadas, несуть воду з гори на сухі землі. Їхня довжина понад дві тисячі кілометрів, а поруч із багатьма є стежки, якими ми з Chizo гуляємо.',
        ru: 'На севере острова дождей больше, а на юге меньше. Поэтому с XVI века каменные каналы, левады, несут воду с гор на сухие земли. Их длина больше двух тысяч километров, а рядом со многими есть тропы, по которым мы с Chizo гуляем.',
        hi: 'द्वीप के उत्तर में ज़्यादा बारिश होती है और दक्षिण में कम। इसलिए XVI सदी से पत्थर की नहरें, जिन्हें लेवादाश कहते हैं, पहाड़ का पानी सूखी ज़मीनों तक पहुँचाती हैं। ये दो हज़ार किलोमीटर से भी लंबी हैं, और कई के किनारे ऐसे रास्ते हैं जहाँ Chizo और मैं सैर करते हैं।',
        ind: 'Hujan lebih banyak turun di utara pulau dan lebih sedikit di selatan. Karena itu, sejak abad XVI, saluran-saluran batu yang disebut levadas mengalirkan air dari gunung ke tanah-tanah yang kering. Panjangnya lebih dari dua ribu kilometer, dan di samping banyak di antaranya ada jalan setapak tempat Chizo dan aku berjalan-jalan.',
        ar: 'تمطر في شمال الجزيرة أكثر مما تمطر في جنوبها. ولهذا، منذ القرن XVI، تنقل قنوات حجرية تسمى ليفاداش الماء من الجبل إلى الأراضي الجافة. يزيد طولها على ألفي كيلومتر، وإلى جانب كثير منها ممرات نتنزه فيها أنا وChizo.'
      }
    },
    {
      texto: {
        pt: 'O vinho da Madeira é um vinho generoso, primo do nosso Moscatel, e envelhece ao calor, de um modo só dele. Vem à Enciclopédia ver as histórias da ilha, enquanto eu e o Chizo seguimos viagem.',
        en: 'Madeira wine is a fortified wine, a cousin of our Moscatel, and it ages in the heat, in a way all its own. Come to the Encyclopedia to see the stories of the island, while Chizo and I carry on with our journey.',
        es: 'El vino de Madeira es un vino generoso, primo de nuestro Moscatel, y envejece con el calor, de una manera solo suya. Ven a la Enciclopedia a ver las historias de la isla, mientras Chizo y yo seguimos el viaje.',
        fr: 'Le vin de Madère est un vin généreux, cousin de notre Moscatel, et il vieillit à la chaleur, d’une manière bien à lui. Viens à l’Encyclopédie voir les histoires de l’île, pendant que Chizo et moi poursuivons notre route.',
        de: 'Der Madeira-Wein ist ein Likörwein, ein Vetter unseres Moscatel, und er reift in der Wärme, auf eine ganz eigene Art. Komm in die Enzyklopädie und sieh dir die Geschichten der Insel an, während Chizo und ich weiterziehen.',
        it: 'Il vino di Madeira è un vino liquoroso, cugino del nostro Moscatel, e invecchia al caldo, in un modo tutto suo. Vieni nell’Enciclopedia a scoprire le storie dell’isola, mentre io e Chizo proseguiamo il viaggio.',
        uk: 'Вино Madeira є кріпленим, воно двоюрідний брат нашого Moscatel і старіє в теплі, у свій особливий спосіб. Зазирни в Енциклопедію, щоб почути історії острова, а ми з Chizo рушимо далі.',
        ru: 'Вино Мадейры крепкое, оно родственник нашего муската и выдерживается в тепле особым, только своим способом. Загляни в Энциклопедию, чтобы узнать истории острова, а мы с Chizo отправимся дальше.',
        hi: 'मदेइरा की वाइन एक फ़ोर्टिफ़ाइड वाइन है, हमारे मुश्कातेल की रिश्तेदार, और वह गर्मी में पुरानी होती है, अपने ही अनोखे ढंग से। विश्वकोश में द्वीप की कहानियाँ देखिए, जबकि मैं और Chizo आगे का सफ़र जारी रखते हैं।',
        ind: 'Anggur Madeira adalah anggur diperkuat, kerabat dekat Moscatel kita, dan menua dalam panas, dengan cara yang hanya dimiliki anggur ini. Datanglah ke Ensiklopedia untuk melihat kisah-kisah pulau ini, sementara aku dan Chizo melanjutkan perjalanan.',
        ar: 'نبيذ ماديرا نبيذ مدعم، وهو من أقارب الموسكاتيل عندنا، ويتعتق بالحرارة على طريقة خاصة به. وفي الموسوعة حكايات الجزيرة تنتظر من يقرؤها، بينما نتابع أنا وChizo رحلتنا.'
      }
    }
  ]
});
