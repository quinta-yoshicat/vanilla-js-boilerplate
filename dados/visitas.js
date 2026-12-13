// Ficheiro de dados — ver dados/LEIAME.md. Cada entrada acrescenta-se com dadosAcrescentar('visitas', { ... }) (js/dados.js).
// Aqui vão as VISITAS novas: { id, personagem, reputacao (1 a 3), condicao (ou null), texto: { pt, en, es } }.
// A personagem tem de existir em VISITAS_PERSONAGENS (js/visitas.js).

dadosAcrescentar('visitas', {
  id: 'marisa_5',
  personagem: 'marisa',
  reputacao: 1,
  condicao: { tipo: 'fase', valores: ['quedaFolha'] },
  texto: {
    pt: 'Depois da vindima, a vinha parece uma sala depois da festa: folhas por todo o lado e ninguém com vontade de arrumar. Eu arrumo.',
    en: 'After the harvest, the vineyard looks like a room after a party: leaves everywhere and nobody feeling like tidying up. I tidy up.',
    es: 'Después de la vendimia, la viña parece una sala después de la fiesta: hojas por todas partes y nadie con ganas de recoger. Yo recojo.',
    fr: 'Après les vendanges, le vignoble ressemble à une salle après la fête : des feuilles partout et personne n’a envie de ranger. Moi, je range.', de: 'Nach der Weinlese sieht der Weinberg aus wie ein Saal nach dem Fest: überall Blätter, und niemand hat Lust aufzuräumen. Ich räume auf.', it: 'Dopo la vendemmia, la vigna sembra una sala dopo la festa: foglie dappertutto e nessuno con voglia di mettere in ordine. Io metto in ordine.', uk: 'Після збору винограду виноградник схожий на залу після свята: листя всюди, і ніхто не хоче прибирати. Прибираю я.', ru: 'После сбора винограда виноградник похож на зал после праздника: листья повсюду, и никому не хочется убирать. Я убираю.', hi: 'अंगूर-तुड़ाई के बाद अंगूर-बाग़ दावत के बाद वाले कमरे जैसा लगता है: हर तरफ़ पत्ते, और समेटने का मन किसी का नहीं। मैं समेटती हूँ।', ind: 'Setelah panen anggur, kebun anggur seperti ruangan setelah pesta: daun di mana-mana dan tidak ada yang mau membereskan. Aku yang membereskan.', ar: 'بعد القطاف يبدو الكرم كقاعة بعد الحفلة: أوراق في كل مكان ولا أحد يرغب في الترتيب. أنا من يرتب.'
  }
});

// Fontes: Diário da República, Portaria 118/2014 alterada em 2015 (https://informador.pt/?p=80327); Bacalhôa, Moscatel de Setúbal 5 anos (https://media.bacalhoa.pt/1/documentos/993/bacalhoa-moscatel-de-setubal-5-anosptpdf.pdf).
dadosAcrescentar('visitas', {
  id: 'henrique_5',
  personagem: 'henrique',
  reputacao: 2,
  condicao: { tipo: 'cave' },
  texto: {
    pt: 'Sabias que um Moscatel só pode dizer «10 anos» no rótulo se tiver mesmo, no mínimo, 10 anos? Era bom que tudo na vida fosse assim honesto.',
    en: 'Did you know a Moscatel can only say "10 years" on its label if it is really at least 10 years old? It would be nice if everything in life were that honest.',
    es: '¿Sabías que un Moscatel solo puede decir «10 años» en la etiqueta si tiene de verdad, como mínimo, 10 años? Ojalá todo en la vida fuera así de honesto.',
    fr: 'Tu savais qu’un Moscatel ne peut afficher « 10 ans » sur l’étiquette que s’il a vraiment au moins 10 ans ? Ce serait bien que tout, dans la vie, soit aussi honnête.', de: 'Wusstest Du, dass ein Moscatel nur «10 Jahre» auf dem Etikett stehen haben darf, wenn er wirklich mindestens 10 Jahre alt ist? Es wäre schön, wenn alles im Leben so ehrlich wäre.', it: 'Lo sapevi che un Moscatel può scrivere «10 anni» sull’etichetta solo se ha davvero almeno 10 anni? Sarebbe bello se tutto nella vita fosse così onesto.', uk: 'Чи знаєш ти, що на етикетці Moscatel може стояти «10 років», лише якщо йому справді щонайменше 10 років? От якби все в житті було таким чесним.', ru: 'Знаешь, что мускат может написать на этикетке «10 лет», только если ему действительно не меньше 10 лет? Хорошо бы всё в жизни было так же честно.', hi: 'क्या आपको पता था कि मुश्कातेल के लेबल पर «10 साल» तभी लिखा जा सकता है जब वह सचमुच कम से कम 10 साल पुराना हो? काश ज़िंदगी में सब कुछ इतना ईमानदार होता।', ind: 'Tahukah kamu bahwa sebuah Moscatel hanya diizinkan menulis «10 tahun» di labelnya kalau umurnya benar-benar paling sedikit 10 tahun? Alangkah baiknya kalau semua hal dalam hidup sejujur itu.', ar: 'معلومة لك: لا يحق للموسكاتيل أن يكتب «10 سنوات» على الملصق إلا إذا كان عمره فعلا 10 سنوات على الأقل. ليت كل شيء في الحياة بهذا الصدق.'
  }
});

// Factos que o jogo já diz: a tirada (tiradia) da cortiça é de maio a agosto, de nove em nove anos, e a cortiça fecha as garrafas (Enciclopédia e glossário).
dadosAcrescentar('visitas', {
  id: 'valentim_5',
  personagem: 'valentim',
  reputacao: 1,
  condicao: { tipo: 'estacao', valor: 'verao' },
  texto: {
    pt: 'A tirada da cortiça vai de maio a agosto, e cada sobreiro só a dá de nove em nove anos. Depois essa casca vem fechar-me as garrafas: tanta paciência para uma rolha.',
    en: 'The cork stripping runs from May to August, and each cork oak only gives its bark every nine years. Then that bark comes to seal my bottles: so much patience for one stopper.',
    es: 'La saca del corcho va de mayo a agosto, y cada alcornoque solo lo da cada nueve años. Luego esa corteza viene a cerrarme las botellas: tanta paciencia para un tapón.',
    fr: 'La levée du liège va de mai à août, et chaque chêne-liège ne la donne que tous les neuf ans. Ensuite, cette écorce vient fermer mes bouteilles : tant de patience pour un bouchon.', de: 'Das Korkschälen dauert von Mai bis August, und jede Korkeiche gibt ihre Rinde nur alle neun Jahre. Dann kommt diese Rinde und verschließt mir die Flaschen: so viel Geduld für einen Korken.', it: 'La decortica del sughero va da maggio ad agosto, e ogni quercia da sughero dà la sua corteccia solo ogni nove anni. Poi quella corteccia viene a chiudermi le bottiglie: tanta pazienza per un tappo.', uk: 'Корок знімають з травня по серпень, і кожен корковий дуб віддає його лише раз на дев’ять років. А потім ця кора закорковує мої пляшки: стільки терпіння заради одного корка.', ru: 'Пробку снимают с мая по август, и каждый пробковый дуб даёт её только раз в девять лет. Потом эта кора закрывает мои бутылки: столько терпения ради одной пробки.', hi: 'कॉर्क की उतराई मई से अगस्त तक चलती है, और हर कॉर्क ओक नौ-नौ साल में एक बार ही अपनी छाल देता है। फिर वही छाल मेरी बोतलें बंद करने आती है: एक डाट के लिए इतना धीरज।', ind: 'Pengupasan gabus berlangsung dari Mei sampai Agustus, dan setiap pohon ek gabus hanya memberikannya setiap sembilan tahun sekali. Lalu kulit itu datang menutup botol-botolku: kesabaran sebanyak itu untuk sebuah tutup botol.', ar: 'نزع الفلين يمتد من مايو إلى أغسطس، وكل شجرة بلوط فليني لا تعطيه إلا مرة كل تسع سنوات. ثم يأتي هذا اللحاء ليسد زجاجاتي: كل هذا الصبر من أجل سدادة.'
  }
});

// Factos que o jogo já diz: no lagar de azeite pagava-se em azeite, a maquia (Enciclopédia e glossário).
dadosAcrescentar('visitas', {
  id: 'henrique_6',
  personagem: 'henrique',
  reputacao: 1,
  condicao: { tipo: 'estacao', valor: 'inverno' },
  texto: {
    pt: 'Antigamente pagava-se ao lagar com azeite: era a maquia. A minha é em copos, e não aceito vales.',
    en: 'In the old days you paid the oil mill in olive oil: that was the maquia. Mine is in glasses, and I don\'t accept vouchers.',
    es: 'Antiguamente se pagaba a la almazara con aceite: era la maquia. La mía es en copas, y no acepto vales.',
    fr: 'Autrefois, on payait le Lagar en huile d’olive : c’était la maquia. La mienne se paie en verres, et je n’accepte pas les bons.', de: 'Früher bezahlte man die Ölmühle mit Olivenöl: Das war die Maquia. Meine wird in Gläsern bezahlt, und Gutscheine nehme ich nicht an.', it: 'Un tempo il Lagar si pagava con l’olio d’oliva: era la maquia. La mia si paga in bicchieri, e i buoni non li accetto.', uk: 'Колись олійні платили оливковою олією: це була maquia. Моя maquia — у келихах, і розписок я не приймаю.', ru: 'Раньше маслодавильне платили оливковым маслом: это и была макия. Я беру плату бокалами, и расписок не принимаю.', hi: 'पहले तेल-घानी का मेहनताना जैतून के तेल में दिया जाता था: उसे माकिया कहते थे। मेरी माकिया गिलासों में है, और मैं उधार की पर्चियाँ नहीं लेता।', ind: 'Dulu orang membayar penggilingan zaitun dengan minyak zaitun: itulah maquia. Maquia-ku dalam bentuk gelas, dan aku tidak menerima voucer.', ar: 'في الماضي كانت المعصرة تدفع أجرتها زيتا: تلك هي الماكيا. أما ماكيتي فبالكؤوس، ولا أقبل القسائم.'
  }
});

dadosAcrescentar('visitas', {
  id: 'valentim_6',
  personagem: 'valentim',
  reputacao: 1,
  condicao: { tipo: 'estacao', valor: 'inverno' },
  texto: {
    pt: 'No inverno a videira dorme e eu aproveito para limpar os barris. Quem tem paciência tem sempre trabalho à espera.',
    en: 'In winter the vine sleeps and I use the time to clean the barrels. Anyone with patience always has work waiting.',
    es: 'En invierno la viña duerme y yo aprovecho para limpiar las barricas. Quien tiene paciencia siempre tiene trabajo esperando.',
    fr: 'En hiver, la vigne dort et j’en profite pour nettoyer les barriques. Qui a de la patience trouve toujours du travail qui l’attend.', de: 'Im Winter schläft der Weinstock, und ich nutze die Zeit, um die Fässer zu reinigen. Wer Geduld hat, hat immer Arbeit, die auf ihn wartet.', it: 'In inverno la vite dorme e io approfitto per pulire le botti. Chi ha pazienza trova sempre lavoro ad aspettarlo.', uk: 'Узимку лоза спить, а я тим часом чищу бочки. Хто має терпіння, на того завжди чекає робота.', ru: 'Зимой лоза спит, а я пользуюсь этим, чтобы почистить бочки. У терпеливого работа всегда найдётся.', hi: 'सर्दी में बेल सोती है और मैं इस मौक़े पर पीपे साफ़ करता हूँ। धीरज वाले के लिए हमेशा कोई काम इंतज़ार में रहता है।', ind: 'Di musim dingin pohon anggur tidur dan aku memakai waktu itu untuk membersihkan tong-tong. Siapa yang sabar selalu punya pekerjaan yang menunggu.', ar: 'في الشتاء تنام الكرمة، وأستغل الوقت لتنظيف البراميل. من عنده صبر يجد دائما عملا ينتظره.'
  }
});
