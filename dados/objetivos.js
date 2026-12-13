// Ficheiro de dados — ver dados/LEIAME.md («Objetivos do dia»). Cada entrada acrescenta-se com dadosAcrescentar('objetivos', { id, evento, alvo, texto: { pt, en, es } }) (js/dados.js).
// Um objetivo liga-se a um evento que o jogo já conta (ex.: vinha_regar) e tem um alvo de 1 a 10; o texto traz o número do alvo.
// O alvo e o texto de um id publicado nunca mudam (quem quiser outro alvo cria outro id).

// Grupo Ação, alvo 2: Explorar não tem espera nem limite por dia; só entra no sorteio se houver 2 entradas por descobrir.
dadosAcrescentar('objetivos', {
  id: 'dia_explorar_2',
  evento: 'explorar_descobrir',
  alvo: 2,
  texto: {
    pt: 'Descobre 2 entradas novas em Explorar: o YoshiCat quer ver quem as encontra primeiro.',
    en: 'Discover 2 new entries in Explore: YoshiCat wants to see who finds them first.',
    es: 'Descubre 2 entradas nuevas en Explorar: el YoshiCat quiere ver quién las encuentra primero.',
    fr: 'Découvre 2 nouvelles entrées dans Explorer : YoshiCat veut voir qui les trouvera en premier.', de: 'Entdecke 2 neue Einträge bei «Entdecken»: YoshiCat will sehen, wer sie zuerst findet.', it: 'Scopri 2 nuove voci in Esplora: YoshiCat vuole vedere chi le trova per primo.', uk: 'Відкрий 2 нові записи в «Досліджувати»: YoshiCat хоче побачити, хто знайде їх першим.', ru: 'Сделай 2 новых открытия в разделе Исследовать: YoshiCat хочет посмотреть, кто найдёт их первым.', hi: 'खोज में 2 नई प्रविष्टियाँ खोजिए: YoshiCat देखना चाहता है कि उन्हें सबसे पहले कौन ढूँढता है।', ind: 'Temukan 2 entri baru di Jelajahi: YoshiCat ingin melihat siapa yang menemukannya lebih dulu.', ar: 'اكتشاف 2 من المداخل الجديدة في استكشاف: YoshiCat يريد أن يرى من يجدها أولا.'
  }
});

dadosAcrescentar('objetivos', {
  id: 'inverno_compostagem_3',
  evento: 'vinha_compostagem',
  alvo: 3,
  texto: {
    pt: 'Faz 3 montes de compostagem na vinha: o YoshiCat quer ver a terra a dormir bem.',
    en: 'Make 3 compost heaps in the vineyard: YoshiCat wants to see the soil sleep well.',
    es: 'Haz 3 montones de compostaje en la viña: el YoshiCat quiere ver la tierra dormir bien.',
    fr: 'Fais 3 tas de compost dans la vigne : YoshiCat veut voir la terre bien dormir.', de: 'Mach 3 Komposthaufen im Weinberg: YoshiCat will die Erde gut schlafen sehen.', it: 'Fai 3 mucchi di compost nella vigna: YoshiCat vuole vedere la terra dormire bene.', uk: 'Зроби 3 купи компосту у винограднику: YoshiCat хоче, щоб земля добре спала.', ru: 'Сделай 3 компостные кучи на винограднике: YoshiCat хочет, чтобы земля хорошо спала.', hi: 'अंगूर-बाग़ में कंपोस्ट के 3 ढेर बनाइए: YoshiCat देखना चाहता है कि मिट्टी चैन से सोए।', ind: 'Buat 3 tumpukan kompos di kebun anggur: YoshiCat ingin melihat tanahnya tidur nyenyak.', ar: 'تحضير 3 أكوام من السماد في الكرم: YoshiCat يريد أن يرى الأرض تنام جيدا.'
  }
});
