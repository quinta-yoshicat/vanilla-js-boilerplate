// Ficheiro de dados — ver dados/LEIAME.md. Cada entrada acrescenta-se com dadosAcrescentar('capitulos', { ... }) (js/dados.js).
// Aqui vão os CAPÍTULOS novos: { id, nivel, criterio: [ ... ], titulo, objetivo, conclusao: { pt, en, es }, falante }.
// O critério lê um caminho que já existe no estado do jogo.

dadosAcrescentar('capitulos', {
  id: 'cap11',
  nivel: 11,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['arrabida_biosfera', 'arrabida_plantas', 'arrabida_mar'] }],
  titulo: { pt: 'A Serra e o Mar', en: 'The Mountains and the Sea', es: 'La Sierra y el Mar', fr: 'La Montagne et la Mer', de: 'Das Gebirge und das Meer', it: 'La Serra e il Mare', uk: 'Гори й Море', ru: 'Горы и море', hi: 'पर्वत और समुद्र', ind: 'Pegunungan dan Laut', ar: 'الجبل والبحر' },
  objetivo: {
    pt: 'Descobre as 3 histórias da Arrábida na Enciclopédia.',
    en: 'Discover the 3 stories about the Arrábida in the Encyclopedia.',
    es: 'Descubre las 3 historias de la Arrábida en la Enciclopedia.',
    fr: 'Découvre les 3 histoires de l’Arrábida dans l’Encyclopédie.', de: 'Entdecke die 3 Geschichten der Arrábida in der Enzyklopädie.', it: 'Scopri le 3 storie dell’Arrábida nell’Enciclopedia.', uk: 'Відкрий 3 історії про Arrábida в Енциклопедії.', ru: 'Открой 3 истории Аррабиды в Энциклопедии.', hi: 'विश्वकोश में अराबिदा की 3 कहानियाँ खोजिए।', ind: 'Temukan 3 kisah tentang Arrábida di Ensiklopedia.', ar: 'اكتشاف 3 قصص عن أرابيدا في الموسوعة.'
  },
  conclusao: {
    pt: 'Serra, mar e vinha na mesma paisagem. A Arrábida já faz parte da nossa história.',
    en: 'Mountains, sea and vineyard in the same landscape. The Arrábida is now part of our story.',
    es: 'Sierra, mar y viña en el mismo paisaje. La Arrábida ya forma parte de nuestra historia.',
    fr: 'Montagne, mer et vigne dans le même paysage. L’Arrábida fait déjà partie de notre histoire.', de: 'Gebirge, Meer und Weinberg in derselben Landschaft. Die Arrábida ist jetzt Teil unserer Geschichte.', it: 'Serra, mare e vigna nello stesso paesaggio. L’Arrábida fa già parte della nostra storia.', uk: 'Гори, море й виноградник в одному краєвиді. Arrábida вже стала частиною нашої історії.', ru: 'Горы, море и виноградник в одном пейзаже. Аррабида уже часть нашей истории.', hi: 'पर्वत, समुद्र और अंगूर-बाग़ एक ही दृश्य में। अराबिदा अब हमारी कहानी का हिस्सा है।', ind: 'Pegunungan, laut, dan kebun anggur dalam satu pemandangan. Arrábida kini sudah menjadi bagian dari kisah kita.', ar: 'جبل وبحر وكرم في منظر واحد. صارت أرابيدا جزءا من قصتنا.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap12',
  nivel: 12,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['sado_reserva', 'sado_golfinhos', 'sado_troia'] }],
  titulo: { pt: 'O Rio e os Golfinhos', en: 'The River and the Dolphins', es: 'El Río y los Delfines', fr: 'Le Fleuve et les Dauphins', de: 'Der Fluss und die Delfine', it: 'Il Fiume e i Delfini', uk: 'Річка й Дельфіни', ru: 'Река и дельфины', hi: 'नदी और डॉल्फ़िन', ind: 'Sungai dan Lumba-Lumba', ar: 'النهر والدلافين' },
  objetivo: {
    pt: 'Descobre as 3 histórias do Sado na Enciclopédia.',
    en: 'Discover the 3 stories about the Sado in the Encyclopedia.',
    es: 'Descubre las 3 historias del Sado en la Enciclopedia.',
    fr: 'Découvre les 3 histoires du Sado dans l’Encyclopédie.', de: 'Entdecke die 3 Geschichten des Sado in der Enzyklopädie.', it: 'Scopri le 3 storie del Sado nell’Enciclopedia.', uk: 'Відкрий 3 історії про Sado в Енциклопедії.', ru: 'Открой 3 истории Саду в Энциклопедии.', hi: 'विश्वकोश में सादु की 3 कहानियाँ खोजिए।', ind: 'Temukan 3 kisah tentang Sado di Ensiklopedia.', ar: 'اكتشاف 3 قصص عن سادو في الموسوعة.'
  },
  conclusao: {
    pt: 'O rio, o peixe e os golfinhos contam a mesma história. O Sado já faz parte da nossa.',
    en: 'The river, the fish and the dolphins tell the same story. The Sado is now part of ours.',
    es: 'El río, el pescado y los delfines cuentan la misma historia. El Sado ya forma parte de la nuestra.',
    fr: 'Le fleuve, le poisson et les dauphins racontent la même histoire. Le Sado fait déjà partie de la nôtre.', de: 'Der Fluss, der Fisch und die Delfine erzählen dieselbe Geschichte. Der Sado ist jetzt Teil unserer.', it: 'Il fiume, il pesce e i delfini raccontano la stessa storia. Il Sado fa già parte della nostra.', uk: 'Річка, риба й дельфіни розповідають одну історію. Sado вже став частиною нашої.', ru: 'Река, рыба и дельфины рассказывают одну историю. Саду уже часть нашей.', hi: 'नदी, मछली और डॉल्फ़िन एक ही कहानी कहते हैं। सादु अब हमारी कहानी का हिस्सा है।', ind: 'Sungai, ikan, dan lumba-lumba menceritakan kisah yang sama. Sado kini sudah menjadi bagian dari kisah kita.', ar: 'النهر والسمك والدلافين تحكي القصة نفسها. صار سادو جزءا من قصتنا.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap13',
  nivel: 13,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['palmela_castelo', 'palmela_capelo', 'palmela_castelao'] }],
  titulo: { pt: 'Do Castelo ao Mundo', en: 'From the Castle to the World', es: 'Del Castillo al Mundo', fr: 'Du Château au Monde', de: 'Von der Burg in die Welt', it: 'Dal Castello al Mondo', uk: 'Від Замку до Світу', ru: 'От замка к миру', hi: 'क़िले से दुनिया तक', ind: 'Dari Kastel ke Dunia', ar: 'من القلعة إلى العالم' },
  objetivo: {
    pt: 'Descobre as 3 histórias de Palmela na Enciclopédia.',
    en: 'Discover the 3 stories about Palmela in the Encyclopedia.',
    es: 'Descubre las 3 historias de Palmela en la Enciclopedia.',
    fr: 'Découvre les 3 histoires de Palmela dans l’Encyclopédie.', de: 'Entdecke die 3 Geschichten von Palmela in der Enzyklopädie.', it: 'Scopri le 3 storie di Palmela nell’Enciclopedia.', uk: 'Відкрий 3 історії про Palmela в Енциклопедії.', ru: 'Открой 3 истории Палмелы в Энциклопедии.', hi: 'विश्वकोश में पालमेला की 3 कहानियाँ खोजिए।', ind: 'Temukan 3 kisah tentang Palmela di Ensiklopedia.', ar: 'اكتشاف 3 قصص عن بالميلا في الموسوعة.'
  },
  conclusao: {
    pt: 'Castelo, exploradores e vinha: Palmela já faz parte da nossa história.',
    en: 'Castle, explorers and vineyards: Palmela is now part of our story.',
    es: 'Castillo, exploradores y viñedos: Palmela ya forma parte de nuestra historia.',
    fr: 'Château, explorateurs et vigne : Palmela fait déjà partie de notre histoire.', de: 'Burg, Entdecker und Weinberg: Palmela ist jetzt Teil unserer Geschichte.', it: 'Castello, esploratori e vigna: Palmela fa già parte della nostra storia.', uk: 'Замок, мореплавці й виноградник: Palmela вже стала частиною нашої історії.', ru: 'Замок, путешественники и виноградник: Палмела уже часть нашей истории.', hi: 'क़िला, खोजी यात्री और अंगूर-बाग़: पालमेला अब हमारी कहानी का हिस्सा है।', ind: 'Kastel, para penjelajah, dan kebun anggur: Palmela kini sudah menjadi bagian dari kisah kita.', ar: 'قلعة ومستكشفون وكرم: صارت بالميلا جزءا من قصتنا.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap14',
  nivel: 14,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['azeitao_queijo', 'azeitao_adega', 'azeitao_palacio'] }],
  titulo: { pt: 'Queijo, Vinho e Palácios', en: 'Cheese, Wine and Palaces', es: 'Queso, Vino y Palacios', fr: 'Fromage, Vin et Palais', de: 'Käse, Wein und Paläste', it: 'Formaggio, Vino e Palazzi', uk: 'Сир, Вино й Палаци', ru: 'Сыр, вино и дворцы', hi: 'पनीर, वाइन और महल', ind: 'Keju, Anggur, dan Istana', ar: 'جبن ونبيذ وقصور' },
  objetivo: {
    pt: 'Descobre as 3 histórias de Azeitão na Enciclopédia.',
    en: 'Discover the 3 stories about Azeitão in the Encyclopedia.',
    es: 'Descubre las 3 historias de Azeitão en la Enciclopedia.',
    fr: 'Découvre les 3 histoires d’Azeitão dans l’Encyclopédie.', de: 'Entdecke die 3 Geschichten von Azeitão in der Enzyklopädie.', it: 'Scopri le 3 storie di Azeitão nell’Enciclopedia.', uk: 'Відкрий 3 історії про Azeitão в Енциклопедії.', ru: 'Открой 3 истории Азейтана в Энциклопедии.', hi: 'विश्वकोश में अज़ेइताउँ की 3 कहानियाँ खोजिए।', ind: 'Temukan 3 kisah tentang Azeitão di Ensiklopedia.', ar: 'اكتشاف 3 قصص عن أزيتاو في الموسوعة.'
  },
  conclusao: {
    pt: 'Queijo, vinho e palácios: Azeitão tem sabor a história. E agora também faz parte da nossa.',
    en: 'Cheese, wine and palaces: Azeitão tastes of history. And now it is part of ours too.',
    es: 'Queso, vino y palacios: Azeitão sabe a historia. Y ahora también forma parte de la nuestra.',
    fr: 'Fromage, vin et palais : Azeitão a un goût d’histoire. Et maintenant, il fait aussi partie de la nôtre.', de: 'Käse, Wein und Paläste: Azeitão schmeckt nach Geschichte. Und jetzt ist es auch Teil unserer.', it: 'Formaggio, vino e palazzi: Azeitão sa di storia. E ora fa parte anche della nostra.', uk: 'Сир, вино й палаци: Azeitão смакує історією. А тепер він став і частиною нашої.', ru: 'Сыр, вино и дворцы: у Азейтана вкус истории. А теперь он и часть нашей.', hi: 'पनीर, वाइन और महल: अज़ेइताउँ में इतिहास का स्वाद है। और अब यह हमारी कहानी का भी हिस्सा है।', ind: 'Keju, anggur, dan istana: Azeitão punya rasa sejarah. Dan sekarang juga menjadi bagian dari kisah kita.', ar: 'جبن ونبيذ وقصور: لأزيتاو طعم التاريخ. والآن صارت أيضا جزءا من قصتنا.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap15',
  nivel: 15,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['sesimbra_castelo', 'sesimbra_vila', 'sesimbra_espichel'] }],
  titulo: { pt: 'Entre o Castelo e o Mar', en: 'Between the Castle and the Sea', es: 'Entre el Castillo y el Mar', fr: 'Entre le Château et la Mer', de: 'Zwischen Burg und Meer', it: 'Tra il Castello e il Mare', uk: 'Між Замком і Морем', ru: 'Между замком и морем', hi: 'क़िले और समुद्र के बीच', ind: 'Di Antara Kastel dan Laut', ar: 'بين القلعة والبحر' },
  objetivo: {
    pt: 'Descobre as 3 histórias de Sesimbra na Enciclopédia.',
    en: 'Discover the 3 stories about Sesimbra in the Encyclopedia.',
    es: 'Descubre las 3 historias de Sesimbra en la Enciclopedia.',
    fr: 'Découvre les 3 histoires de Sesimbra dans l’Encyclopédie.', de: 'Entdecke die 3 Geschichten von Sesimbra in der Enzyklopädie.', it: 'Scopri le 3 storie di Sesimbra nell’Enciclopedia.', uk: 'Відкрий 3 історії про Sesimbra в Енциклопедії.', ru: 'Открой 3 истории Сезимбры в Энциклопедии.', hi: 'विश्वकोश में सेज़िंब्रा की 3 कहानियाँ खोजिए।', ind: 'Temukan 3 kisah tentang Sesimbra di Ensiklopedia.', ar: 'اكتشاف 3 قصص عن سيزيمبرا في الموسوعة.'
  },
  conclusao: {
    pt: 'Do castelo à baía e do cabo ao horizonte: Sesimbra já é nossa, e o caminho continua.',
    en: 'From the castle to the bay and from the cape to the horizon: Sesimbra is ours now, and the road goes on.',
    es: 'Del castillo a la bahía y del cabo al horizonte: Sesimbra ya es nuestra, y el camino continúa.',
    fr: 'Du château à la baie et du cap à l’horizon : Sesimbra est déjà à nous, et le chemin continue.', de: 'Von der Burg zur Bucht und vom Kap zum Horizont: Sesimbra gehört jetzt zu uns, und der Weg geht weiter.', it: 'Dal castello alla baia e dal capo all’orizzonte: Sesimbra è già nostra, e il cammino continua.', uk: 'Від замку до затоки й від мису до обрію: Sesimbra вже наша, а дорога триває.', ru: 'От замка к бухте и от мыса к горизонту: Сезимбра уже наша, и путь продолжается.', hi: 'क़िले से खाड़ी तक और अंतरीप से क्षितिज तक: सेज़िंब्रा अब हमारा है, और रास्ता आगे जारी है।', ind: 'Dari kastel ke teluk dan dari tanjung ke cakrawala: Sesimbra sudah menjadi milik kita, dan perjalanan berlanjut.', ar: 'من القلعة إلى الخليج ومن الرأس إلى الأفق: صارت سيزيمبرا لنا، والطريق مستمر.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap16',
  nivel: 16,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['setubal_forte', 'setubal_roxo', 'setubal_familias'] }],
  titulo: { pt: 'A Uva que Voltou', en: 'The Grape That Came Back', es: 'La Uva que Volvió', fr: 'Le Retour du Raisin', de: 'Die Traube, die zurückkam', it: 'L’Uva che è Tornata', uk: 'Виноград, що Повернувся', ru: 'Виноград, который вернулся', hi: 'वह अंगूर जो लौट आया', ind: 'Buah Anggur yang Kembali', ar: 'العنب الذي عاد' },
  objetivo: {
    pt: 'Descobre as 3 histórias de Setúbal na Enciclopédia.',
    en: 'Discover the 3 stories about Setúbal in the Encyclopedia.',
    es: 'Descubre las 3 historias de Setúbal en la Enciclopedia.',
    fr: 'Découvre les 3 histoires de Setúbal dans l’Encyclopédie.', de: 'Entdecke die 3 Geschichten von Setúbal in der Enzyklopädie.', it: 'Scopri le 3 storie di Setúbal nell’Enciclopedia.', uk: 'Відкрий 3 історії про Setúbal в Енциклопедії.', ru: 'Открой 3 истории Сетубала в Энциклопедии.', hi: 'विश्वकोश में सेतुबाल की 3 कहानियाँ खोजिए।', ind: 'Temukan 3 kisah tentang Setúbal di Ensiklopedia.', ar: 'اكتشاف 3 قصص عن سيتوبال في الموسوعة.'
  },
  conclusao: {
    pt: 'Do forte à uva que voltou: Setúbal já é nossa, e há mais caminho pela frente.',
    en: 'From the fort to the grape that came back: Setúbal is ours now, and there is more road ahead.',
    es: 'Del fuerte a la uva que volvió: Setúbal ya es nuestra, y queda más camino por delante.',
    fr: 'Du fort au raisin de retour : Setúbal est déjà à nous, et il reste du chemin devant nous.', de: 'Vom Fort zur Traube, die zurückkam: Setúbal gehört jetzt zu uns, und vor uns liegt noch mehr Weg.', it: 'Dal forte all’uva tornata: Setúbal è già nostra, e c’è ancora strada davanti a noi.', uk: 'Від фортеці до винограду, що повернувся: Setúbal уже наш, а попереду ще довга дорога.', ru: 'От форта до вернувшегося винограда: Сетубал уже наш, и впереди ещё много пути.', hi: 'क़िले से लौट आए अंगूर तक: सेतुबाल अब हमारा है, और आगे और रास्ता है।', ind: 'Dari benteng sampai buah anggur yang kembali: Setúbal sudah menjadi milik kita, dan masih ada perjalanan di depan.', ar: 'من الحصن إلى العنب الذي عاد: صارت سيتوبال لنا، وأمامنا طريق أطول.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap17',
  nivel: 17,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['sal_alcacer', 'sal_setubal', 'sal_redura'] }],
  titulo: { pt: 'O Sal que Navegou', en: 'The Salt That Sailed', es: 'La Sal que Navegó', fr: 'Le Sel qui a Navigué', de: 'Das Salz, das in See stach', it: 'Il Sale che ha Navigato', uk: 'Сіль, що Плавала Морями', ru: 'Соль, которая плавала по морям', hi: 'वह नमक जो समुद्र पार गया', ind: 'Garam yang Berlayar', ar: 'الملح الذي أبحر' },
  objetivo: {
    pt: 'Descobre as 3 histórias do sal do Sado na Enciclopédia.',
    en: "Discover the 3 stories about the Sado's salt in the Encyclopedia.",
    es: 'Descubre las 3 historias de la sal del Sado en la Enciclopedia.',
    fr: 'Découvre les 3 histoires du sel du Sado dans l’Encyclopédie.', de: 'Entdecke die 3 Geschichten des Salzes vom Sado in der Enzyklopädie.', it: 'Scopri le 3 storie del sale del Sado nell’Enciclopedia.', uk: 'Відкрий 3 історії про сіль із Sado в Енциклопедії.', ru: 'Открой 3 истории о соли Саду в Энциклопедии.', hi: 'विश्वकोश में सादु के नमक की 3 कहानियाँ खोजिए।', ind: 'Temukan 3 kisah tentang garam dari Sado di Ensiklopedia.', ar: 'اكتشاف 3 قصص عن ملح سادو في الموسوعة.'
  },
  conclusao: {
    pt: 'Do sal ao navio e do navio à mesa: o Sado já é nosso, e a viagem continua.',
    en: 'From salt to ship and from ship to table: the Sado is ours now, and the voyage goes on.',
    es: 'De la sal al barco y del barco a la mesa: el Sado ya es nuestro, y el viaje continúa.',
    fr: 'Du sel au navire et du navire à la table : le Sado est déjà à nous, et le voyage continue.', de: 'Vom Salz zum Schiff und vom Schiff auf den Tisch: Der Sado gehört jetzt zu uns, und die Reise geht weiter.', it: 'Dal sale alla nave e dalla nave alla tavola: il Sado è già nostro, e il viaggio continua.', uk: 'Від солі до корабля й від корабля до столу: Sado вже наш, а подорож триває.', ru: 'От соли к кораблю и от корабля к столу: Саду уже наш, и путешествие продолжается.', hi: 'नमक से जहाज़ तक और जहाज़ से मेज़ तक: सादु अब हमारा है, और सफ़र जारी है।', ind: 'Dari garam ke kapal dan dari kapal ke meja makan: Sado sudah menjadi milik kita, dan perjalanan berlanjut.', ar: 'من الملح إلى السفينة ومن السفينة إلى المائدة: صار سادو لنا، والرحلة مستمرة.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap18',
  nivel: 18,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['arroz_arrozais', 'arroz_carolino', 'arroz_consumo'] }],
  titulo: { pt: 'O Arroz da Nossa Mesa', en: 'The Rice on Our Table', es: 'El Arroz de Nuestra Mesa', fr: 'Le Riz de Notre Table', de: 'Der Reis auf unserem Tisch', it: 'Il Riso della Nostra Tavola', uk: 'Рис на Нашому Столі', ru: 'Рис для нашего стола', hi: 'हमारी मेज़ का चावल', ind: 'Nasi di Meja Kita', ar: 'الأرز الذي على مائدتنا' },
  objetivo: {
    pt: 'Descobre as 3 histórias do arroz do Sado na Enciclopédia.',
    en: "Discover the 3 stories about the Sado's rice in the Encyclopedia.",
    es: 'Descubre las 3 historias del arroz del Sado en la Enciclopedia.',
    fr: 'Découvre les 3 histoires du riz du Sado dans l’Encyclopédie.', de: 'Entdecke die 3 Geschichten des Reises vom Sado in der Enzyklopädie.', it: 'Scopri le 3 storie del riso del Sado nell’Enciclopedia.', uk: 'Відкрий 3 історії про рис із Sado в Енциклопедії.', ru: 'Открой 3 истории о рисе Саду в Энциклопедии.', hi: 'विश्वकोश में सादु के चावल की 3 कहानियाँ खोजिए।', ind: 'Temukan 3 kisah tentang padi dari Sado di Ensiklopedia.', ar: 'اكتشاف 3 قصص عن أرز سادو في الموسوعة.'
  },
  conclusao: {
    pt: 'Dos arrozais à nossa mesa: a Comporta já é nossa, e o caminho continua.',
    en: 'From the paddies to our table: Comporta is ours now, and the road goes on.',
    es: 'De los arrozales a nuestra mesa: la Comporta ya es nuestra, y el camino continúa.',
    fr: 'Des rizières à notre table : la Comporta est déjà à nous, et le chemin continue.', de: 'Von den Reisfeldern auf unseren Tisch: Comporta gehört jetzt zu uns, und der Weg geht weiter.', it: 'Dalle risaie alla nostra tavola: la Comporta è già nostra, e il cammino continua.', uk: 'Від рисових полів до нашого столу: Comporta вже наша, а дорога триває.', ru: 'С рисовых полей на наш стол: Компорта уже наша, и путь продолжается.', hi: 'धान के खेतों से हमारी मेज़ तक: कोंपोर्ता अब हमारा है, और रास्ता आगे जारी है।', ind: 'Dari sawah ke meja makan kita: Comporta sudah menjadi milik kita, dan perjalanan berlanjut.', ar: 'من حقول الأرز إلى مائدتنا: صارت كومبورتا لنا، والطريق مستمر.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap19',
  nivel: 19,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['sobreiro_cortica', 'sobreiro_assobiador', 'sobreiro_rolha'] }],
  titulo: { pt: 'A Casca que Volta', en: 'The Bark That Grows Back', es: 'La Corteza que Vuelve', fr: 'L’Écorce qui Revient', de: 'Die Rinde, die wiederkommt', it: 'La Corteccia che Ritorna', uk: 'Кора, що Відростає', ru: 'Кора, которая возвращается', hi: 'छाल जो लौट आती है', ind: 'Kulit yang Tumbuh Kembali', ar: 'اللحاء الذي يعود' },
  objetivo: {
    pt: 'Descobre as 3 histórias do sobreiro e da cortiça na Enciclopédia.',
    en: 'Discover the 3 stories about the cork oak and cork in the Encyclopedia.',
    es: 'Descubre las 3 historias del alcornoque y el corcho en la Enciclopedia.',
    fr: 'Découvre les 3 histoires du chêne-liège et du liège dans l’Encyclopédie.', de: 'Entdecke die 3 Geschichten der Korkeiche und des Korks in der Enzyklopädie.', it: 'Scopri le 3 storie della quercia da sughero e del sughero nell’Enciclopedia.', uk: 'Відкрий 3 історії про корковий дуб і корок в Енциклопедії.', ru: 'Открой 3 истории о пробковом дубе и пробке в Энциклопедии.', hi: 'विश्वकोश में कॉर्क ओक और कॉर्क की 3 कहानियाँ खोजिए।', ind: 'Temukan 3 kisah tentang pohon ek gabus dan gabus di Ensiklopedia.', ar: 'اكتشاف 3 قصص عن البلوط الفليني والفلين في الموسوعة.'
  },
  conclusao: {
    pt: 'Do montado à rolha: o sobreiro já é nosso, e o caminho continua.',
    en: 'From the montado to the stopper: the cork oak is ours now, and the road goes on.',
    es: 'Del montado al tapón: el alcornoque ya es nuestro, y el camino continúa.',
    fr: 'Du montado au bouchon : le chêne-liège est déjà à nous, et le chemin continue.', de: 'Vom Montado zum Korken: Die Korkeiche gehört jetzt zu uns, und der Weg geht weiter.', it: 'Dal montado al tappo: la quercia da sughero è già nostra, e il cammino continua.', uk: 'Від Montado до корка: корковий дуб уже наш, а дорога триває.', ru: 'От монтаду до пробки: пробковый дуб уже наш, и путь продолжается.', hi: 'मोंतादु से डाट तक: कॉर्क ओक अब हमारा है, और रास्ता आगे जारी है।', ind: 'Dari montado ke tutup botol: pohon ek gabus sudah menjadi milik kita, dan perjalanan berlanjut.', ar: 'من المونتادو إلى السدادة: صار البلوط الفليني لنا، والطريق مستمر.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap20',
  nivel: 20,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['bocage_poeta', 'bocage_casa', 'bocage_dia'] }],
  titulo: { pt: 'O Poeta que Partiu', en: 'The Poet Who Set Out', es: 'El Poeta que Partió', fr: 'Le Poète qui est Parti', de: 'Der Dichter, der fortging', it: 'Il Poeta che è Partito', uk: 'Поет, що Поїхав', ru: 'Поэт, который уехал', hi: 'वह कवि जो चला गया', ind: 'Penyair yang Pergi', ar: 'الشاعر الذي رحل' },
  objetivo: {
    pt: 'Descobre as 3 histórias de Bocage na Enciclopédia.',
    en: 'Discover the 3 stories about Bocage in the Encyclopedia.',
    es: 'Descubre las 3 historias de Bocage en la Enciclopedia.',
    fr: 'Découvre les 3 histoires de Bocage dans l’Encyclopédie.', de: 'Entdecke die 3 Geschichten von Bocage in der Enzyklopädie.', it: 'Scopri le 3 storie di Bocage nell’Enciclopedia.', uk: 'Відкрий 3 історії про Bocage в Енциклопедії.', ru: 'Открой 3 истории о Бокаже в Энциклопедии.', hi: 'विश्वकोश में बुकाज़ की 3 कहानियाँ खोजिए।', ind: 'Temukan 3 kisah tentang Bocage di Ensiklopedia.', ar: 'اكتشاف 3 قصص عن بوكاج في الموسوعة.'
  },
  conclusao: {
    pt: 'De Setúbal para o mundo: o poeta partiu, e o nosso caminho também continua.',
    en: 'From Setúbal to the world: the poet set out, and our road goes on too.',
    es: 'De Setúbal al mundo: el poeta partió, y nuestro camino también continúa.',
    fr: 'De Setúbal vers le monde : le poète est parti, et notre chemin continue aussi.', de: 'Von Setúbal in die Welt: Der Dichter ist fortgegangen, und unser Weg geht auch weiter.', it: 'Da Setúbal verso il mondo: il poeta è partito, e anche il nostro cammino continua.', uk: 'Із Setúbal у світ: поет поїхав, і наша дорога теж триває.', ru: 'Из Сетубала в мир: поэт уехал, и наш путь тоже продолжается.', hi: 'सेतुबाल से दुनिया तक: कवि चले गए, और हमारा रास्ता भी आगे जारी है।', ind: 'Dari Setúbal ke seluruh dunia: sang penyair pergi, dan perjalanan kita juga berlanjut.', ar: 'من سيتوبال إلى العالم: رحل الشاعر، وطريقنا أيضا مستمر.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap21',
  nivel: 21,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['favaios_moscatel', 'favaios_adega', 'favaios_planalto'] }],
  titulo: { pt: 'O Moscatel do Douro', en: 'The Moscatel of the Douro', es: 'El Moscatel del Duero', fr: 'Le Moscatel du Douro', de: 'Der Moscatel vom Douro', it: 'Il Moscatel del Douro', uk: 'Moscatel із Douro', ru: 'Мускат с Дору', hi: 'दोरु का मुश्कातेल', ind: 'Moscatel dari Douro', ar: 'موسكاتيل دورو' },
  objetivo: {
    pt: 'Descobre as 3 histórias de Favaios na Enciclopédia.',
    en: 'Discover the 3 stories about Favaios in the Encyclopedia.',
    es: 'Descubre las 3 historias de Favaios en la Enciclopedia.',
    fr: 'Découvre les 3 histoires de Favaios dans l’Encyclopédie.', de: 'Entdecke die 3 Geschichten über Favaios in der Enzyklopädie.', it: 'Scopri le 3 storie di Favaios nell’Enciclopedia.', uk: 'Відкрий 3 історії про Favaios в Енциклопедії.', ru: 'Открой 3 истории Фаваюша в Энциклопедии.', hi: 'विश्वकोश में फ़ावाइउश की 3 कहानियाँ खोजिए।', ind: 'Temukan 3 kisah tentang Favaios di Ensiklopedia.', ar: 'اكتشاف 3 قصص عن فافايوس في الموسوعة.'
  },
  conclusao: {
    pt: 'De Setúbal ao Douro: há Moscatel em mais de uma terra, e o nosso caminho continua.',
    en: 'From Setúbal to the Douro: there is Moscatel in more than one land, and our road goes on.',
    es: 'De Setúbal al Duero: hay Moscatel en más de una tierra, y nuestro camino continúa.',
    fr: 'De Setúbal au Douro : il y a du Moscatel dans plus d’une terre, et notre chemin continue.', de: 'Von Setúbal zum Douro: Es gibt Moscatel in mehr als einer Gegend, und unser Weg geht weiter.', it: 'Da Setúbal al Douro: c’è Moscatel in più di una terra, e il nostro cammino continua.', uk: 'Від Setúbal до Douro: Moscatel є не в одному краї, а наша дорога триває.', ru: 'От Сетубала до Дору: мускат есть не в одном краю, и наш путь продолжается.', hi: 'सेतुबाल से दोरु तक: मुश्कातेल एक से ज़्यादा जगह बनता है, और हमारा रास्ता आगे जारी है।', ind: 'Dari Setúbal ke Douro: Moscatel ada di lebih dari satu daerah, dan perjalanan kita berlanjut.', ar: 'من سيتوبال إلى دورو: الموسكاتيل موجود في أكثر من أرض، وطريقنا مستمر.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap22',
  nivel: 22,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['douro_1756', 'douro_unesco', 'douro_vales'] }],
  titulo: { pt: 'O Alto Douro', en: 'The Alto Douro', es: 'El Alto Duero', fr: 'Le Haut-Douro', de: 'Der Alto Douro', it: 'L’Alto Douro', uk: 'Alto Douro', ru: 'Алту-Дору', hi: 'आल्तु दोरु', ind: 'Alto Douro', ar: 'ألتو دورو' },
  objetivo: {
    pt: 'Descobre as 3 histórias do Alto Douro na Enciclopédia.',
    en: 'Discover the 3 stories about the Alto Douro in the Encyclopedia.',
    es: 'Descubre las 3 historias del Alto Duero en la Enciclopedia.',
    fr: 'Découvre les 3 histoires du Haut-Douro dans l’Encyclopédie.', de: 'Entdecke die 3 Geschichten über den Alto Douro in der Enzyklopädie.', it: 'Scopri le 3 storie dell’Alto Douro nell’Enciclopedia.', uk: 'Відкрий 3 історії про Alto Douro в Енциклопедії.', ru: 'Открой 3 истории Алту-Дору в Энциклопедии.', hi: 'विश्वकोश में आल्तु दोरु की 3 कहानियाँ खोजिए।', ind: 'Temukan 3 kisah tentang Alto Douro di Ensiklopedia.', ar: 'اكتشاف 3 قصص عن ألتو دورو في الموسوعة.'
  },
  conclusao: {
    pt: 'O Douro guarda histórias antigas, e o nosso caminho continua.',
    en: 'The Douro keeps old stories, and our road goes on.',
    es: 'El Duero guarda historias antiguas, y nuestro camino continúa.',
    fr: 'Le Douro garde de vieilles histoires, et notre chemin continue.', de: 'Der Douro bewahrt alte Geschichten, und unser Weg geht weiter.', it: 'Il Douro custodisce storie antiche, e il nostro cammino continua.', uk: 'Douro береже давні історії, а наша дорога триває.', ru: 'Дору хранит старинные истории, и наш путь продолжается.', hi: 'दोरु पुरानी कहानियाँ सँभाले हुए है, और हमारा रास्ता आगे जारी है।', ind: 'Douro menyimpan kisah-kisah lama, dan perjalanan kita berlanjut.', ar: 'دورو يحفظ قصصا قديمة، وطريقنا مستمر.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap23',
  nivel: 23,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['rabelo_barco', 'rabelo_gaia', 'rabelo_regata'] }],
  titulo: { pt: 'O Rabelo do Douro', en: 'The Rabelo of the Douro', es: 'El Rabelo del Duero', fr: 'Le Rabelo du Douro', de: 'Das Rabelo vom Douro', it: 'Il Rabelo del Douro', uk: 'Човен rabelo з Douro', ru: 'Рабелу с Дору', hi: 'दोरु की राबेलु नाव', ind: 'Rabelo dari Douro', ar: 'رابيلو دورو' },
  objetivo: {
    pt: 'Descobre as 3 histórias do rabelo na Enciclopédia.',
    en: 'Discover the 3 stories about the rabelo in the Encyclopedia.',
    es: 'Descubre las 3 historias del rabelo en la Enciclopedia.',
    fr: 'Découvre les 3 histoires du rabelo dans l’Encyclopédie.',
    de: 'Entdecke die 3 Geschichten über das Rabelo in der Enzyklopädie.', it: 'Scopri le 3 storie del rabelo nell’Enciclopedia.', uk: 'Відкрий 3 історії про човен rabelo в Енциклопедії.', ru: 'Открой 3 истории о рабелу в Энциклопедии.', hi: 'विश्वकोश में राबेलु नाव की 3 कहानियाँ खोजिए।', ind: 'Temukan 3 kisah tentang rabelo di Ensiklopedia.', ar: 'اكتشاف 3 قصص عن الرابيلو في الموسوعة.'
  },
  conclusao: {
    pt: 'O rio ainda tem muito para contar, e o nosso caminho continua.',
    en: 'The river still has plenty to tell, and our road goes on.',
    es: 'El río aún tiene mucho que contar, y nuestro camino continúa.',
    fr: 'Le fleuve a encore beaucoup à raconter, et notre chemin continue.',
    de: 'Der Fluss hat noch viel zu erzählen, und unser Weg geht weiter.', it: 'Il fiume ha ancora molto da raccontare, e il nostro cammino continua.', uk: 'Річці ще є що розповісти, а наша дорога триває.', ru: 'Реке ещё есть что рассказать, и наш путь продолжается.', hi: 'नदी के पास अभी बहुत कुछ कहने को है, और हमारा रास्ता आगे जारी है।', ind: 'Sungai itu masih punya banyak cerita, dan perjalanan kita berlanjut.', ar: 'ما زال عند النهر الكثير ليحكيه، وطريقنا مستمر.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap24',
  nivel: 24,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['porto_centro', 'porto_ponte', 'porto_aguardente'] }],
  titulo: { pt: 'O Porto à beira-rio', en: 'Porto by the River', es: 'Oporto junto al río', fr: 'Porto au bord du fleuve', de: 'Porto am Fluss', it: 'Porto in riva al fiume', uk: 'Porto біля річки', ru: 'Порту у реки', hi: 'नदी किनारे पोर्टो', ind: 'Porto di Tepi Sungai', ar: 'بورتو على ضفة النهر' },
  objetivo: {
    pt: 'Descobre as 3 histórias do Porto na Enciclopédia.',
    en: 'Discover the 3 stories about Porto in the Encyclopedia.',
    es: 'Descubre las 3 historias de Oporto en la Enciclopedia.',
    fr: 'Découvre les 3 histoires de Porto dans l’Encyclopédie.',
    de: 'Entdecke die 3 Geschichten über Porto in der Enzyklopädie.',
    it: 'Scopri le 3 storie di Porto nell’Enciclopedia.',
    uk: 'Відкрий 3 історії про Porto в Енциклопедії.',
    ru: 'Открой 3 истории Порту в Энциклопедии.',
    hi: 'विश्वकोश में पोर्टो की 3 कहानियाँ खोजिए।',
    ind: 'Temukan 3 kisah tentang Porto di Ensiklopedia.',
    ar: 'اكتشاف 3 قصص عن بورتو في الموسوعة.'
  },
  conclusao: {
    pt: 'O Porto tem ruas e pontes para contar, e o nosso caminho continua.',
    en: 'Porto has streets and bridges with stories to tell, and our road goes on.',
    es: 'Oporto tiene calles y puentes que contar, y nuestro camino continúa.',
    fr: 'Porto a des rues et des ponts à raconter, et notre chemin continue.',
    de: 'Porto hat Straßen und Brücken, die viel zu erzählen haben, und unser Weg geht weiter.',
    it: 'Porto ha strade e ponti da raccontare, e il nostro cammino continua.',
    uk: 'Porto має вулиці та мости, про які є що розповісти, а наша дорога триває.',
    ru: 'У Порту есть улицы и мосты, о которых можно рассказать, и наш путь продолжается.',
    hi: 'पोर्टो के पास सुनाने को गलियाँ और पुल हैं, और हमारा रास्ता आगे जारी है।',
    ind: 'Porto punya jalan dan jembatan yang bisa bercerita, dan perjalanan kita berlanjut.',
    ar: 'في بورتو شوارع وجسور تحكي، وطريقنا مستمر.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap25',
  nivel: 25,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['verde_1908', 'verde_ramada', 'verde_alvarinho'] }],
  titulo: { pt: 'O Minho Verde', en: 'The Green Minho', es: 'El Minho verde', fr: 'Le Minho vert', de: 'Das grüne Minho', it: 'Il Minho verde', uk: 'Зелений Minho', ru: 'Зелёный край Минью', hi: 'हरा-भरा मिन्यु', ind: 'Minho yang Hijau', ar: 'مينيو الأخضر' },
  objetivo: {
    pt: 'Descobre as 3 histórias do Vinho Verde na Enciclopédia.',
    en: 'Discover the 3 stories about Vinho Verde in the Encyclopedia.',
    es: 'Descubre las 3 historias del Vinho Verde en la Enciclopedia.',
    fr: 'Découvre les 3 histoires du Vinho Verde dans l’Encyclopédie.',
    de: 'Entdecke die 3 Geschichten über den Vinho Verde in der Enzyklopädie.',
    it: 'Scopri le 3 storie del Vinho Verde nell’Enciclopedia.',
    uk: 'Відкрий 3 історії про Vinho Verde в Енциклопедії.',
    ru: 'Открой 3 истории о Винью-Верде в Энциклопедии.',
    hi: 'विश्वकोश में विन्यु वेर्द की 3 कहानियाँ खोजिए।',
    ind: 'Temukan 3 kisah tentang Vinho Verde di Ensiklopedia.',
    ar: 'اكتشاف 3 قصص عن فينيو فيردي في الموسوعة.'
  },
  conclusao: {
    pt: 'O verde do Minho ainda tem muito para contar, e o nosso caminho continua.',
    en: 'The green of the Minho still has a lot to tell, and our road goes on.',
    es: 'El verde del Minho todavía tiene mucho que contar, y nuestro camino continúa.',
    fr: 'Le vert du Minho a encore beaucoup à raconter, et notre chemin continue.',
    de: 'Das Grün des Minho hat noch viel zu erzählen, und unser Weg geht weiter.',
    it: 'Il verde del Minho ha ancora molto da raccontare, e il nostro cammino continua.',
    uk: 'Зелень Minho ще має багато що розповісти, а наша дорога триває.',
    ru: 'Зелени Минью ещё есть о чём рассказать, и наш путь продолжается.',
    hi: 'मिन्यु की हरियाली के पास अभी बहुत कुछ सुनाने को है, और हमारा रास्ता आगे जारी है।',
    ind: 'Hijaunya Minho masih punya banyak cerita, dan perjalanan kita berlanjut.',
    ar: 'ما زال لخضرة مينيو الكثير لتحكيه، وطريقنا مستمر.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap26',
  nivel: 26,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['talha_romana', 'talha_frades', 'talha_cucufate'] }],
  titulo: { pt: 'O Alentejo das Talhas', en: 'The Alentejo of the Clay Jars', es: 'El Alentejo de las tinajas', fr: 'L’Alentejo des jarres', de: 'Der Alentejo der Tonkrüge', it: 'L’Alentejo delle giare', uk: 'Alentejo і глиняні посудини', ru: 'Алентежу и глиняные сосуды', hi: 'आलेंतेज़ु के मटके', ind: 'Alentejo dan Guci Tanah Liat', ar: 'ألنتيجو والجرار الطينية' },
  objetivo: {
    pt: 'Descobre as 3 histórias do vinho de talha na Enciclopédia.',
    en: 'Discover the 3 stories about talha wine in the Encyclopedia.',
    es: 'Descubre las 3 historias del vino de tinaja en la Enciclopedia.',
    fr: 'Découvre les 3 histoires du vin de talha dans l’Encyclopédie.',
    de: 'Entdecke die 3 Geschichten über den Talha-Wein in der Enzyklopädie.',
    it: 'Scopri le 3 storie del vino di talha nell’Enciclopedia.',
    uk: 'Відкрий 3 історії про вино talha в Енциклопедії.',
    ru: 'Открой 3 истории о вине талья в Энциклопедии.',
    hi: 'विश्वकोश में ताल्या वाइन की 3 कहानियाँ खोजिए।',
    ind: 'Temukan 3 kisah tentang anggur talha di Ensiklopedia.',
    ar: 'اكتشاف 3 قصص عن نبيذ التاليا في الموسوعة.'
  },
  conclusao: {
    pt: 'Já sabes como as talhas de barro guardam o vinho no Alentejo. O YoshiCat e o Chizo seguem caminho, com a planície inteira por descobrir.',
    en: 'Now you know how the clay jars keep wine in the Alentejo. YoshiCat and Chizo go on their way, with the whole plain still to discover.',
    es: 'Ya sabes cómo las tinajas de barro guardan el vino en el Alentejo. El YoshiCat y Chizo siguen su camino, con toda la llanura por descubrir.',
    fr: 'Tu sais maintenant comment les jarres de terre gardent le vin dans l’Alentejo. YoshiCat et Chizo poursuivent leur route, avec toute la plaine encore à découvrir.',
    de: 'Jetzt weißt du, wie die Tonkrüge den Wein im Alentejo aufbewahren. YoshiCat und Chizo ziehen weiter, und die ganze Ebene wartet noch darauf, entdeckt zu werden.',
    it: 'Ora sai come le giare di terracotta custodiscono il vino nell’Alentejo. YoshiCat e Chizo proseguono il cammino, con tutta la pianura ancora da scoprire.',
    uk: 'Тепер ти знаєш, як глиняні посудини зберігають вино в Alentejo. YoshiCat і Chizo рушають далі, а вся рівнина ще чекає на відкриття.',
    ru: 'Теперь ты знаешь, как глиняные сосуды хранят вино в Алентежу. YoshiCat и Chizo идут дальше, а вся равнина ещё ждёт открытий.',
    hi: 'आलेंतेज़ु में मिट्टी के मटके वाइन को कैसे सँभालते हैं, यह अब आपको मालूम है। YoshiCat और Chizo आगे बढ़ते हैं, और पूरा मैदान अभी खोजना बाक़ी है।',
    ind: 'Sekarang kamu tahu bagaimana guci tanah liat menyimpan anggur di Alentejo. YoshiCat dan Chizo melanjutkan perjalanan, dengan seluruh dataran yang masih menunggu untuk ditemukan.',
    ar: 'صار معروفا لديك كيف تحفظ الجرار الطينية النبيذ في ألنتيجو. ويتابع YoshiCat وChizo طريقهما، وما زال السهل كله في انتظار الاكتشاف.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap27',
  nivel: 27,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['pico_currais', 'pico_verdelho', 'pico_museu'] }],
  titulo: { pt: 'A Ilha das Vinhas de Pedra', en: 'The Island of Stone Vineyards', es: 'La isla de las viñas de piedra', fr: 'L’île aux vignes de pierre', de: 'Die Insel der Steinweinberge', it: 'L’isola delle vigne di pietra', uk: 'Острів кам’яних виноградників', ru: 'Остров каменных виноградников', hi: 'पत्थर के अंगूर-बाग़ों का द्वीप', ind: 'Pulau Kebun Anggur Batu', ar: 'جزيرة كروم الحجر' },
  objetivo: {
    pt: 'Descobre as 3 histórias da vinha do Pico na Enciclopédia.',
    en: 'Discover the 3 stories about the Pico vineyard in the Encyclopedia.',
    es: 'Descubre las 3 historias de la viña del Pico en la Enciclopedia.',
    fr: 'Découvre les 3 histoires de la vigne de Pico dans l’Encyclopédie.',
    de: 'Entdecke die 3 Geschichten über den Weinberg von Pico in der Enzyklopädie.',
    it: 'Scopri le 3 storie della vigna di Pico nell’Enciclopedia.',
    uk: 'Відкрий 3 історії про виноградник Pico в Енциклопедії.',
    ru: 'Открой 3 истории о винограднике Пику в Энциклопедии.',
    hi: 'विश्वकोश में पिकु की बेलों की 3 कहानियाँ खोजिए।',
    ind: 'Temukan 3 kisah tentang kebun anggur Pico di Ensiklopedia.',
    ar: 'اكتشاف 3 قصص عن كرم بيكو في الموسوعة.'
  },
  conclusao: {
    pt: 'As vinhas de pedra do Pico já têm lugar na tua Enciclopédia. O YoshiCat e o Chizo seguem viagem, com o Moscatel no coração.',
    en: 'The stone vineyards of Pico now have a place in your Encyclopedia. YoshiCat and Chizo go on their journey, with Moscatel in their hearts.',
    es: 'Las viñas de piedra del Pico ya tienen su lugar en tu Enciclopedia. El YoshiCat y Chizo siguen viaje, con el Moscatel en el corazón.',
    fr: 'Les vignes de pierre de Pico ont maintenant leur place dans ton Encyclopédie. YoshiCat et Chizo poursuivent leur voyage, avec le Moscatel dans le cœur.',
    de: 'Die Steinweinberge von Pico haben jetzt einen Platz in deiner Enzyklopädie. YoshiCat und Chizo ziehen weiter, mit dem Moscatel im Herzen.',
    it: 'Le vigne di pietra di Pico hanno ormai un posto nella tua Enciclopedia. YoshiCat e Chizo proseguono il viaggio, con il Moscatel nel cuore.',
    uk: 'Кам’яні виноградники Pico вже мають місце у твоїй Енциклопедії. YoshiCat і Chizo рушають далі, а Moscatel лишається в їхніх серцях.',
    ru: 'Каменные виноградники Пику теперь заняли место в твоей Энциклопедии. YoshiCat и Chizo идут дальше, а мускат остаётся в их сердцах.',
    hi: 'पिकु के पत्थर के अंगूर-बाग़ों को अब आपके विश्वकोश में जगह मिल गई है। YoshiCat और Chizo आगे बढ़ते हैं, दिल में मुश्कातेल लिए।',
    ind: 'Kebun anggur batu di Pico kini punya tempat di Ensiklopediamu. YoshiCat dan Chizo melanjutkan perjalanan, dengan Moscatel di dalam hati.',
    ar: 'صار لكروم الحجر في بيكو مكان في موسوعتك. ويتابع YoshiCat وChizo رحلتهما، والموسكاتيل في القلب.'
  }
});

dadosAcrescentar('capitulos', {
  id: 'cap28',
  nivel: 28,
  criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['madeira_levadas', 'madeira_roda', 'madeira_estufa'] }],
  titulo: { pt: 'O Vinho que Viajou', en: 'The Wine That Travelled', es: 'El vino que viajó', fr: 'Le vin qui a voyagé', de: 'Der Wein, der reiste', it: 'Il vino che ha viaggiato', uk: 'Вино, що мандрувало', ru: 'Вино, которое путешествовало', hi: 'वह वाइन जिसने सफ़र किया', ind: 'Anggur yang Bepergian', ar: 'النبيذ الذي سافر' },
  objetivo: {
    pt: 'Descobre as 3 histórias da Madeira na Enciclopédia.',
    en: 'Discover the 3 stories of Madeira in the Encyclopedia.',
    es: 'Descubre las 3 historias de Madeira en la Enciclopedia.',
    fr: 'Découvre les 3 histoires de Madère dans l’Encyclopédie.',
    de: 'Entdecke die 3 Geschichten über Madeira in der Enzyklopädie.',
    it: 'Scopri le 3 storie di Madeira nell’Enciclopedia.',
    uk: 'Відкрий 3 історії про Madeira в Енциклопедії.',
    ru: 'Открой 3 истории о Мадейре в Энциклопедии.',
    hi: 'विश्वकोश में मदेइरा की 3 कहानियाँ खोजिए।',
    ind: 'Temukan 3 kisah tentang Madeira di Ensiklopedia.',
    ar: 'اكتشاف 3 قصص عن ماديرا في الموسوعة.'
  },
  conclusao: {
    pt: 'As histórias da Madeira já têm lugar na tua Enciclopédia. O YoshiCat e o Chizo seguem viagem, com o Moscatel no coração.',
    en: 'The stories of Madeira now have a place in your Encyclopedia. YoshiCat and Chizo go on their journey, with Moscatel in their hearts.',
    es: 'Las historias de Madeira ya tienen su lugar en tu Enciclopedia. El YoshiCat y Chizo siguen viaje, con el Moscatel en el corazón.',
    fr: 'Les histoires de Madère ont maintenant leur place dans ton Encyclopédie. YoshiCat et Chizo poursuivent leur voyage, avec le Moscatel dans le cœur.',
    de: 'Die Geschichten von Madeira haben jetzt einen Platz in deiner Enzyklopädie. YoshiCat und Chizo ziehen weiter, mit dem Moscatel im Herzen.',
    it: 'Le storie di Madeira hanno ormai un posto nella tua Enciclopedia. YoshiCat e Chizo proseguono il viaggio, con il Moscatel nel cuore.',
    uk: 'Історії Madeira вже мають місце у твоїй Енциклопедії. YoshiCat і Chizo рушають далі, а Moscatel лишається в їхніх серцях.',
    ru: 'Истории Мадейры теперь заняли место в твоей Энциклопедии. YoshiCat и Chizo идут дальше, а мускат остаётся в их сердцах.',
    hi: 'मदेइरा की कहानियों को अब आपके विश्वकोश में जगह मिल गई है। YoshiCat और Chizo आगे बढ़ते हैं, दिल में मुश्कातेल लिए।',
    ind: 'Kisah-kisah Madeira kini punya tempat di Ensiklopediamu. YoshiCat dan Chizo melanjutkan perjalanan, dengan Moscatel di dalam hati.',
    ar: 'صار لحكايات ماديرا مكان في موسوعتك. ويتابع YoshiCat وChizo رحلتهما، والموسكاتيل في القلب.'
  }
});
