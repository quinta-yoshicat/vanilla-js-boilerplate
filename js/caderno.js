// ---------------------------------------------------------------------
// CADERNO DOS FYGMOS — estrutura e dados (PR A) e ecrã só de leitura (PR B, no fim do ficheiro).
//
// O Caderno é o caderno de PLANOS dos porcos: depois de travar um assalto o
// YoshiCat encontra uma página rasgada escrita pelo Fygmo ou pelo Fygmo2. Cada
// página liga a um ALVO do dia (ver ASSALTOS_ALVOS em js/assaltos.js).
//
// Os dados e escolherPaginaCaderno() são puros; as páginas ganham-se na vitória do Proteger
// (cadernoDarPaginaDaVitoria(), chamada por finishProteger em js/proteger.js). O estado
// vive em state.caderno = { paginas: { idPagina: 'AAAA-MM-DD' (Lisboa) } } (ver
// js/state.js) e a nuvem junta-o por união (nuvemJuntarCaderno em js/nuvem.js).
//
// Os textos (título e corpo, PT/EN/ES) são os finais aprovados.
// `node scripts/verificar-caderno.js --final` falha se restar "[por escrever]".
// ---------------------------------------------------------------------

const CADERNO_ALVOS = ['vinha', 'adega', 'cave', 'nevoeiro', 'trovoada'];

// Por alvo: 2 comuns + 1 rara (15 páginas). Os ids são estáveis (é o que se
// grava no estado) e iguais nas 3 línguas. Autor: 'Fygmo' (o mais velho, de
// boina) ou 'Fygmo2' (o mais novo, de monóculo).
const CADERNO_PAGINAS = [
  { id: 'vinha_1', alvo: 'vinha', raridade: 'comum', autor: 'Fygmo',
    pt: { titulo: 'Plano da Vinha, versão 7',
      corpo: '1. Entrar pela fila das cepas mais velhas: dizem que dão as uvas mais doces. 2. Não pisar o arame. 3. Não acordar o cão. 4. Se o cão acordar, dizer que viemos só ver a paisagem.' },
    en: { titulo: 'Vineyard Plan, version 7',
      corpo: '1. Go in through the row of the oldest vines: they say the grapes are sweeter there. 2. Don\'t step on the wire. 3. Don\'t wake the dog. 4. If the dog wakes up, say we only came to see the view.' },
    es: { titulo: 'Plan del Viñedo, versión 7',
      corpo: '1. Entrar por la fila de las cepas más viejas: dicen que dan las uvas más dulces. 2. No pisar el alambre. 3. No despertar al perro. 4. Si el perro despierta, decir que solo veníamos a ver el paisaje.' },
    fr: { titulo: 'Plan du Vignoble, version 7',
      corpo: '1. Entrer par la rangée des ceps les plus vieux : on dit qu’ils donnent les raisins les plus doux. 2. Ne pas marcher sur le fil de fer. 3. Ne pas réveiller le chien. 4. Si le chien se réveille, dire qu’on est juste venus voir le paysage.' },
    de: { titulo: 'Plan des Weinbergs, Version 7',
      corpo: '1. Durch die Reihe der ältesten Reben hineingehen: Man sagt, dort seien die Trauben am süßesten. 2. Nicht auf den Draht treten. 3. Den Hund nicht wecken. 4. Wenn der Hund aufwacht, sagen, wir seien nur gekommen, um die Aussicht anzusehen.' },
    it: { titulo: 'Piano del Vigneto, versione 7',
      corpo: '1. Entrare dalla fila delle viti più vecchie: dicono che diano le uve più dolci. 2. Non calpestare il filo di ferro. 3. Non svegliare il cane. 4. Se il cane si sveglia, dire che eravamo venuti solo a vedere il paesaggio.' },
    uk: { titulo: 'План Виноградника, версія 7',
      corpo: '1. Заходити через ряд найстаріших лоз: кажуть, на них найсолодший виноград. 2. Не наступати на дріт. 3. Не будити пса. 4. Якщо пес прокинеться, сказати, що ми прийшли лише помилуватися краєвидом.' },
    ru: { titulo: 'План Виноградника, версия 7',
      corpo: '1. Заходить через ряд самых старых лоз: говорят, на них самый сладкий виноград. 2. Не наступать на проволоку. 3. Не будить пса. 4. Если пёс проснётся, сказать, что мы пришли только полюбоваться видом.' },
    hi: { titulo: 'अंगूर-बाग़ की योजना, संस्करण 7',
      corpo: '1. सबसे पुरानी बेलों वाली क़तार से घुसना: कहते हैं, उन पर सबसे मीठे अंगूर लगते हैं। 2. तार पर पैर न रखना। 3. कुत्ते को न जगाना। 4. अगर कुत्ता जाग जाए, तो कहना कि हम बस नज़ारा देखने आए थे।' },
    ind: { titulo: 'Rencana Kebun Anggur, versi 7',
      corpo: '1. Masuk lewat barisan pohon anggur paling tua: katanya buah anggurnya paling manis. 2. Jangan menginjak kawat. 3. Jangan membangunkan anjing. 4. Kalau anjingnya bangun, bilang kita cuma datang untuk melihat pemandangan.' },
    ar: { titulo: 'خطة الكرم، النسخة 7',
      corpo: '1. الدخول من صف أقدم الكرمات: يقال إنها تعطي أحلى العنب. 2. عدم الدوس على السلك. 3. عدم إيقاظ الكلب. 4. إن استيقظ الكلب، نقول إننا جئنا فقط لرؤية المنظر.' } },
  { id: 'vinha_2', alvo: 'vinha', raridade: 'comum', autor: 'Fygmo',
    pt: { titulo: 'Disfarce de monte de uvas',
      corpo: 'Problema: o gato olha sempre para o monte. Solução: ficar mais parado do que o monte. Nota: o monte não respira. Aprender com o monte.' },
    en: { titulo: 'Grape Pile Disguise',
      corpo: 'Problem: the cat always looks at the pile. Solution: stay stiller than the pile. Note: the pile doesn\'t breathe. Learn from the pile.' },
    es: { titulo: 'Disfraz de montón de uvas',
      corpo: 'Problema: el gato siempre mira el montón. Solución: quedarse más quieto que el montón. Nota: el montón no respira. Aprender del montón.' },
    fr: { titulo: 'Déguisement en tas de raisins',
      corpo: 'Problème : le chat regarde toujours le tas. Solution : rester plus immobile que le tas. Note : le tas ne respire pas. Apprendre du tas.' },
    de: { titulo: 'Verkleidung als Traubenhaufen',
      corpo: 'Problem: Der Kater schaut immer auf den Haufen. Lösung: stiller sein als der Haufen. Anmerkung: Der Haufen atmet nicht. Vom Haufen lernen.' },
    it: { titulo: 'Travestimento da mucchio d’uva',
      corpo: 'Problema: il gatto guarda sempre il mucchio. Soluzione: stare più fermi del mucchio. Nota: il mucchio non respira. Imparare dal mucchio.' },
    uk: { titulo: 'Маскування під купку винограду',
      corpo: 'Проблема: кіт завжди дивиться на купку. Рішення: стояти нерухоміше за купку. Примітка: купка не дихає. Вчитися в купки.' },
    ru: { titulo: 'Маскировка под кучу винограда',
      corpo: 'Проблема: кот всё время смотрит на кучу. Решение: стоять неподвижнее кучи. Примечание: куча не дышит. Учиться у кучи.' },
    hi: { titulo: 'अंगूरों के ढेर का भेस',
      corpo: 'समस्या: बिल्ली हमेशा ढेर को देखती है। हल: ढेर से भी ज़्यादा स्थिर रहना। नोट: ढेर साँस नहीं लेता। ढेर से सीखना।' },
    ind: { titulo: 'Menyamar jadi tumpukan buah anggur',
      corpo: 'Masalah: kucingnya selalu melihat ke tumpukan. Solusi: diam lebih kaku daripada tumpukan. Catatan: tumpukan tidak bernapas. Belajar dari tumpukan.' },
    ar: { titulo: 'التنكر في كومة عنب',
      corpo: 'المشكلة: القط ينظر دائما إلى الكومة. الحل: البقاء أكثر سكونا من الكومة. ملاحظة: الكومة لا تتنفس. نتعلم من الكومة.' } },
  { id: 'vinha_rara', alvo: 'vinha', raridade: 'rara', autor: 'Fygmo',
    pt: { titulo: 'Balanço do ano',
      corpo: 'Cachos roubados: 3. Cachos devolvidos por engano: 0. Vezes que o cão nos viu: todas. Conclusão: o plano está a correr bem.' },
    en: { titulo: 'Year in Review',
      corpo: 'Bunches stolen: 3. Bunches returned by mistake: 0. Times the dog saw us: all of them. Conclusion: the plan is going well.' },
    es: { titulo: 'Balance del año',
      corpo: 'Racimos robados: 3. Racimos devueltos por error: 0. Veces que el perro nos vio: todas. Conclusión: el plan va muy bien.' },
    fr: { titulo: 'Bilan de l’année',
      corpo: 'Grappes volées : 3. Grappes rendues par erreur : 0. Fois où le chien nous a vus : toutes. Conclusion : le plan se déroule bien.' },
    de: { titulo: 'Jahresbilanz',
      corpo: 'Gestohlene Trauben: 3. Versehentlich zurückgegebene Trauben: 0. Wie oft der Hund uns gesehen hat: jedes Mal. Fazit: Der Plan läuft gut.' },
    it: { titulo: 'Bilancio dell’anno',
      corpo: 'Grappoli rubati: 3. Grappoli restituiti per errore: 0. Volte in cui il cane ci ha visti: tutte. Conclusione: il piano procede bene.' },
    uk: { titulo: 'Підсумки року',
      corpo: 'Гронів украдено: 3. Гронів повернуто помилково: 0. Скільки разів пес нас бачив: щоразу. Висновок: план іде добре.' },
    ru: { titulo: 'Итоги года',
      corpo: 'Украдено гроздей: 3. Возвращено гроздей по ошибке: 0. Сколько раз нас видел пёс: каждый раз. Вывод: план идёт хорошо.' },
    hi: { titulo: 'साल का हिसाब',
      corpo: 'चुराए गए गुच्छे: 3। ग़लती से लौटाए गए गुच्छे: 0। कुत्ते ने हमें कितनी बार देखा: हर बार। नतीजा: योजना ठीक चल रही है।' },
    ind: { titulo: 'Ringkasan tahun ini',
      corpo: 'Tandan yang dicuri: 3. Tandan yang dikembalikan karena salah: 0. Berapa kali anjing melihat kami: setiap kali. Kesimpulan: rencananya berjalan lancar.' },
    ar: { titulo: 'حصيلة السنة',
      corpo: 'عناقيد مسروقة: 3. عناقيد أعيدت خطأ: 0. مرات رآنا فيها الكلب: كلها. الخلاصة: الخطة تسير جيدا.' } },
  { id: 'adega_1', alvo: 'adega', raridade: 'comum', autor: 'Fygmo',
    pt: { titulo: 'Plano da Adega',
      corpo: '1. Trocar os barris de sítio: o gato conta-os, mas não os conhece. 2. Ficar com o do cheiro mais forte. 3. Dizer que é inspeção. 4. Se perguntarem, a ideia foi do Fygmo II.' },
    en: { titulo: 'Winery Plan',
      corpo: '1. Move the barrels around: the cat counts them but doesn\'t know them. 2. Keep the one with the strongest smell. 3. Say it\'s an inspection. 4. If anyone asks, it was Fygmo II\'s idea.' },
    es: { titulo: 'Plan de la Bodega',
      corpo: '1. Cambiar los barriles de sitio: el gato los cuenta, pero no los conoce. 2. Quedarse con el del olor más fuerte. 3. Decir que es una inspección. 4. Si preguntan, la idea fue de Fygmo II.' },
    fr: { titulo: 'Plan du Chai',
      corpo: '1. Changer les tonneaux de place : le chat les compte, mais ne les connaît pas. 2. Garder celui à l’odeur la plus forte. 3. Dire que c’est une inspection. 4. Si on nous demande, l’idée était de Fygmo II.' },
    de: { titulo: 'Plan der Kellerei',
      corpo: '1. Die Fässer umstellen: Der Kater zählt sie, aber er kennt sie nicht. 2. Das mit dem stärksten Geruch behalten. 3. Sagen, es sei eine Inspektion. 4. Wenn jemand fragt, war es die Idee von Fygmo II.' },
    it: { titulo: 'Piano della Cantina',
      corpo: '1. Spostare le botti: il gatto le conta, ma non le conosce. 2. Tenere quella con l’odore più forte. 3. Dire che è un’ispezione. 4. Se chiedono, l’idea era di Fygmo II.' },
    uk: { titulo: 'План Винарні',
      corpo: '1. Переставити бочки: кіт їх рахує, але не знає в обличчя. 2. Забрати ту, що пахне найсильніше. 3. Сказати, що це перевірка. 4. Якщо спитають, ідея була Fygmo II.' },
    ru: { titulo: 'План Винодельни',
      corpo: '1. Переставить бочки: кот их считает, но в лицо не знает. 2. Забрать ту, что пахнет сильнее всех. 3. Сказать, что это проверка. 4. Если спросят, это была идея Fygmo II.' },
    hi: { titulo: 'वाइनरी की योजना',
      corpo: '1. पीपों की जगह बदलना: बिल्ली उन्हें गिनती है, पर पहचानती नहीं। 2. सबसे तेज़ गंध वाला पीपा ले लेना। 3. कहना कि यह जाँच है। 4. अगर कोई पूछे, तो यह Fygmo II का आइडिया था।' },
    ind: { titulo: 'Rencana Kilang Anggur',
      corpo: '1. Tukar letak tong-tongnya: kucingnya menghitung, tapi tidak mengenali mereka. 2. Ambil yang baunya paling kuat. 3. Bilang ini pemeriksaan. 4. Kalau ada yang bertanya, idenya dari Fygmo II.' },
    ar: { titulo: 'خطة دار النبيذ',
      corpo: '1. تبديل أماكن البراميل: القط يعدها لكنه لا يعرفها. 2. أخذ البرميل ذي الرائحة الأقوى. 3. القول إنه تفتيش. 4. إن سألوا، فالفكرة فكرة Fygmo II.' } },
  { id: 'adega_2', alvo: 'adega', raridade: 'comum', autor: 'Fygmo',
    pt: { titulo: 'Nota sobre a aguardente',
      corpo: 'A aguardente é a alma do Moscatel. A alma, repara. Não é do gato nem do cão. Ficou ali sem dono. Alguém tem de tomar conta dela.' },
    en: { titulo: 'A Note on the Brandy',
      corpo: 'Brandy is the soul of Moscatel. The soul, mind you. It belongs to neither the cat nor the dog. It was left there with no owner. Someone has to look after it.' },
    es: { titulo: 'Nota sobre el aguardiente',
      corpo: 'El aguardiente es el alma del Moscatel. El alma, ojo. No es del gato ni del perro. Quedó allí sin dueño. Alguien tiene que ocuparse de ella.' },
    fr: { titulo: 'Note sur l’eau-de-vie',
      corpo: 'L’eau-de-vie est l’âme du Moscatel. L’âme, remarque bien. Elle n’est ni au chat ni au chien. Elle est restée là, sans propriétaire. Quelqu’un doit s’en occuper.' },
    de: { titulo: 'Notiz über den Branntwein',
      corpo: 'Der Branntwein ist die Seele des Moscatel. Die Seele, wohlgemerkt. Sie gehört weder dem Kater noch dem Hund. Sie blieb dort ohne Besitzer zurück. Jemand muss auf sie aufpassen.' },
    it: { titulo: 'Nota sull’acquavite',
      corpo: 'L’acquavite è l’anima del Moscatel. L’anima, bada bene. Non è né del gatto né del cane. È rimasta lì, senza padrone. Qualcuno deve occuparsene.' },
    uk: { titulo: 'Нотатка про винний спирт',
      corpo: 'Винний спирт — душа Moscatel. Душа, зауваж. Вона не належить ні котові, ні псові. Лишилася там без господаря. Хтось має про неї подбати.' },
    ru: { titulo: 'Заметка о винном спирте',
      corpo: 'Винный спирт называют душой муската. Душой, заметь. Он не принадлежит ни коту, ни псу. Стоит там без хозяина. Кто-то должен о нём позаботиться.' },
    hi: { titulo: 'ब्रांडी पर एक नोट',
      corpo: 'ब्रांडी मुश्कातेल की आत्मा है। आत्मा, ध्यान दो। वह न बिल्ली की है, न कुत्ते की। वहाँ बिना मालिक के पड़ी है। किसी को उसकी देखभाल करनी ही होगी।' },
    ind: { titulo: 'Catatan soal brendi anggur',
      corpo: 'Brendi anggur adalah jiwa Moscatel. Jiwanya, perhatikan. Bukan milik kucing, bukan milik anjing. Tergeletak di sana tanpa pemilik. Harus ada yang menjaganya.' },
    ar: { titulo: 'ملاحظة عن العرق',
      corpo: 'العرق روح الموسكاتيل. الروح، بالضبط. ليس للقط ولا للكلب. بقي هناك بلا صاحب. لا بد أن يعتني به أحد.' } },
  { id: 'adega_rara', alvo: 'adega', raridade: 'rara', autor: 'Fygmo',
    pt: { titulo: 'Carta que não seguiu',
      corpo: 'Caro YoshiCat: o barril foi devolvido. Pesava menos do que quando o levámos. Não perguntes. Cumprimentos, F. e F. II. P.S.: a boina não tem nada a ver com isto.' },
    en: { titulo: 'A Letter That Never Went',
      corpo: 'Dear YoshiCat: the barrel has been returned. It weighed less than when we took it. Don\'t ask. Regards, F. and F. II. P.S.: the beret has nothing to do with this.' },
    es: { titulo: 'La carta que no salió',
      corpo: 'Querido YoshiCat: el barril ha sido devuelto. Pesaba menos que cuando nos lo llevamos. No preguntes. Saludos, F. y F. II. P.D.: la boina no tiene nada que ver con esto.' },
    fr: { titulo: 'Lettre jamais partie',
      corpo: 'Cher YoshiCat : le tonneau a été rendu. Il pesait moins que quand nous l’avons pris. Ne pose pas de questions. Cordialement, F. et F. II. P.S. : le béret n’a rien à voir là-dedans.' },
    de: { titulo: 'Brief, der nie abgeschickt wurde',
      corpo: 'Lieber YoshiCat: Das Fass wurde zurückgegeben. Es wog weniger als bei unserer Abholung. Frag nicht. Beste Grüße, F. und F. II. P.S.: Die Baskenmütze hat nichts damit zu tun.' },
    it: { titulo: 'Lettera mai partita',
      corpo: 'Caro YoshiCat: la botte è stata restituita. Pesava meno di quando l’abbiamo presa. Non fare domande. Cordiali saluti, F. e F. II. P.S.: il basco non c’entra niente.' },
    uk: { titulo: 'Лист, який так і не відправили',
      corpo: 'Дорогий YoshiCat: бочку повернуто. Вона важила менше, ніж тоді, коли ми її забрали. Не питай. З повагою, F. і F. II. P.S.: берет тут ні до чого.' },
    ru: { titulo: 'Письмо, которое не отправили',
      corpo: 'Дорогой YoshiCat: бочка возвращена. Она весила меньше, чем когда мы её забрали. Не спрашивай. С уважением, F. и F. II. P.S.: берет тут совершенно ни при чём.' },
    hi: { titulo: 'चिट्ठी जो भेजी नहीं गई',
      corpo: 'प्रिय YoshiCat: पीपा लौटा दिया गया है। वह उतना भारी नहीं था जितना तब, जब हम उसे ले गए थे। मत पूछना। शुभकामनाओं सहित, F. और F. II। पुनश्च: टोपी का इससे कोई लेना-देना नहीं।' },
    ind: { titulo: 'Surat yang tidak jadi dikirim',
      corpo: 'YoshiCat yang terhormat: tongnya sudah dikembalikan. Lebih ringan daripada waktu kami membawanya. Jangan tanya. Salam, F. dan F. II. N.B.: baret itu tidak ada hubungannya dengan ini.' },
    ar: { titulo: 'رسالة لم ترسل',
      corpo: 'عزيزي YoshiCat: أعيد البرميل. كان أخف مما كان حين أخذناه. لا داعي للسؤال. مع التحية، F. وF. II. ملاحظة: القبعة لا علاقة لها بهذا.' } },
  { id: 'cave_1', alvo: 'cave', raridade: 'comum', autor: 'Fygmo2',
    pt: { titulo: 'Nota da Cave',
      corpo: 'Já medi a fechadura com o monóculo. Dá-me três minutos e um palito. Se o gato aparecer, finge que és um barril.' },
    en: { titulo: 'Note from the Cave',
      corpo: 'I\'ve measured the lock with my monocle. Give me three minutes and a toothpick. If the cat shows up, pretend to be a barrel.' },
    es: { titulo: 'Nota de la Reserva',
      corpo: 'Ya medí la cerradura con el monóculo. Dame tres minutos y un palillo. Si aparece el gato, haz como que eres un barril.' },
    fr: { titulo: 'Note de la Cave',
      corpo: 'J’ai déjà mesuré la serrure au monocle. Donne-moi trois minutes et un cure-dent. Si le chat apparaît, fais semblant d’être un tonneau.' },
    de: { titulo: 'Notiz aus dem Keller',
      corpo: 'Ich habe das Schloss schon mit dem Monokel vermessen. Gib mir drei Minuten und einen Zahnstocher. Wenn der Kater auftaucht, tu so, als wärst Du ein Fass.' },
    it: { titulo: 'Nota dalla Cella',
      corpo: 'Ho già misurato la serratura con il monocolo. Dammi tre minuti e uno stuzzicadenti. Se compare il gatto, fai finta di essere una botte.' },
    uk: { titulo: 'Нотатка з Льоху',
      corpo: 'Я вже виміряв замок моноклем. Дай мені три хвилини й зубочистку. Якщо з’явиться кіт, удавай бочку.' },
    ru: { titulo: 'Заметка о Погребе',
      corpo: 'Я уже измерил замок моноклем. Дай мне три минуты и зубочистку. Если появится кот, притворись бочкой.' },
    hi: { titulo: 'तहख़ाने का नोट',
      corpo: 'मैंने मोनोकल से ताला नाप लिया है। मुझे तीन मिनट और एक दाँत-कुरेदनी दो। अगर बिल्ली आ जाए, तो पीपा होने का नाटक करना।' },
    ind: { titulo: 'Catatan Ruang Bawah Tanah',
      corpo: 'Aku sudah mengukur gemboknya dengan monokel. Beri aku tiga menit dan sebatang tusuk gigi. Kalau kucingnya muncul, pura-pura saja kamu sebuah tong.' },
    ar: { titulo: 'ملاحظة القبو',
      corpo: 'قست القفل بالمونوكل. أعطني ثلاث دقائق وعود أسنان. إن ظهر القط، تظاهر بأنك برميل.' } },
  { id: 'cave_2', alvo: 'cave', raridade: 'comum', autor: 'Fygmo2',
    pt: { titulo: 'Reserva Especial: observações',
      corpo: 'Trancas: três. Cães: um. Gatos: um. Probabilidade de sucesso: educadamente baixa. Avançamos mesmo assim, por princípio.' },
    en: { titulo: 'Special Reserve: observations',
      corpo: 'Locks: three. Dogs: one. Cats: one. Chance of success: politely low. We go ahead anyway, on principle.' },
    es: { titulo: 'Reserva Especial: observaciones',
      corpo: 'Cerrojos: tres. Perros: uno. Gatos: uno. Probabilidad de éxito: educadamente baja. Seguimos adelante igualmente, por principio.' },
    fr: { titulo: 'Réserve Spéciale : observations',
      corpo: 'Verrous : trois. Chiens : un. Chats : un. Probabilité de succès : poliment faible. On y va quand même, par principe.' },
    de: { titulo: 'Sonderreserve: Beobachtungen',
      corpo: 'Riegel: drei. Hunde: einer. Katzen: eine. Erfolgsaussicht: höflich gering. Wir machen trotzdem weiter, aus Prinzip.' },
    it: { titulo: 'Riserva Speciale: osservazioni',
      corpo: 'Chiavistelli: tre. Cani: uno. Gatti: uno. Probabilità di successo: cortesemente bassa. Andiamo avanti lo stesso, per principio.' },
    uk: { titulo: 'Особливий Резерв: спостереження',
      corpo: 'Засувів: три. Псів: один. Котів: один. Шанси на успіх: чемно низькі. Однаково йдемо далі, з принципу.' },
    ru: { titulo: 'Особый резерв: наблюдения',
      corpo: 'Засовов: три. Собак: одна. Котов: один. Вероятность успеха: вежливо низкая. Всё равно идём вперёд, из принципа.' },
    hi: { titulo: 'ख़ास रिज़र्व: अवलोकन',
      corpo: 'कुंडियाँ: तीन। कुत्ते: एक। बिल्लियाँ: एक। कामयाबी की संभावना: शालीनता से कम। फिर भी हम आगे बढ़ते हैं, उसूल के नाते।' },
    ind: { titulo: 'Simpanan Istimewa: pengamatan',
      corpo: 'Palang pintu: tiga. Anjing: satu. Kucing: satu. Peluang berhasil: rendah, dengan sopan. Kami tetap maju, demi prinsip.' },
    ar: { titulo: 'المخزون الخاص: ملاحظات',
      corpo: 'الأقفال: ثلاثة. الكلاب: واحد. القطط: واحد. احتمال النجاح: منخفض بأدب. نتقدم رغم ذلك، من باب المبدأ.' } },
  { id: 'cave_rara', alvo: 'cave', raridade: 'rara', autor: 'Fygmo2',
    pt: { titulo: 'Degustação por antecipação',
      corpo: 'Já decidi como vou provar a Reserva: devagar, dedo mindinho no ar, monóculo no sítio. O Fygmo diz que vai beber do gargalo. Discutimos. Nenhum de nós a provou.' },
    en: { titulo: 'Tasting in Advance',
      corpo: 'I\'ve already decided how I\'ll taste the Reserve: slowly, pinky raised, monocle in place. Fygmo says he\'ll drink from the neck. We argued. Neither of us has tasted it.' },
    es: { titulo: 'Cata anticipada',
      corpo: 'Ya he decidido cómo probaré la Reserva: despacio, con el meñique en alto y el monóculo en su sitio. Fygmo dice que beberá del gollete. Discutimos. Ninguno de los dos la ha probado.' },
    fr: { titulo: 'Dégustation par anticipation',
      corpo: 'J’ai déjà décidé comment je goûterai la Réserve : lentement, petit doigt en l’air, monocle en place. Fygmo dit qu’il boira au goulot. On a discuté. Aucun de nous ne l’a goûtée.' },
    de: { titulo: 'Verkostung im Voraus',
      corpo: 'Ich habe schon entschieden, wie ich die Reserve probieren werde: langsam, kleiner Finger in der Luft, Monokel an seinem Platz. Fygmo sagt, er trinke aus dem Flaschenhals. Wir haben gestritten. Keiner von uns hat sie probiert.' },
    it: { titulo: 'Degustazione in anticipo',
      corpo: 'Ho già deciso come assaggerò la Riserva: lentamente, mignolo in aria, monocolo a posto. Fygmo dice che berrà dal collo della bottiglia. Abbiamo discusso. Nessuno di noi l’ha assaggiata.' },
    uk: { titulo: 'Дегустація наперед',
      corpo: 'Я вже вирішив, як куштуватиму Резерв: повільно, мізинець догори, монокль на місці. Fygmo каже, що питиме з горлечка. Ми посперечалися. Жоден із нас його так і не скуштував.' },
    ru: { titulo: 'Дегустация заранее',
      corpo: 'Я уже решил, как буду пробовать Резерв: медленно, мизинец оттопырен, монокль на месте. Fygmo говорит, что будет пить из горлышка. Мы поспорили. Никто из нас его так и не попробовал.' },
    hi: { titulo: 'पहले से चखाई',
      corpo: 'मैंने तय कर लिया है कि रिज़र्व को कैसे चखूँगा: धीरे-धीरे, छोटी उँगली ऊपर, मोनोकल अपनी जगह। Fygmo कहता है कि वह बोतल की गर्दन से पिएगा। हमारी बहस हुई। हम में से किसी ने उसे नहीं चखा।' },
    ind: { titulo: 'Mencicipi lebih dulu',
      corpo: 'Aku sudah memutuskan cara mencicipi Simpanan itu: pelan-pelan, kelingking terangkat, monokel di tempatnya. Fygmo bilang dia akan minum langsung dari leher botol. Kami bertengkar. Tidak satu pun dari kami pernah mencicipinya.' },
    ar: { titulo: 'تذوق مسبق',
      corpo: 'قررت كيف سأتذوق المخزون: ببطء، والخنصر مرفوع، والمونوكل في مكانه. يقول Fygmo إنه سيشرب من عنق الزجاجة. تجادلنا. لم يتذوقه أي منا.' } },
  { id: 'nevoeiro_1', alvo: 'nevoeiro', raridade: 'comum', autor: 'Fygmo2',
    pt: { titulo: 'Plano do Nevoeiro',
      corpo: 'O nevoeiro é nosso aliado: ninguém vê ninguém, incluindo nós. Combinámos um assobio para nos reconhecermos. O Fygmo não sabe assobiar. Combinámos uma tosse.' },
    en: { titulo: 'Fog Plan',
      corpo: 'The fog is our ally: nobody sees anybody, ourselves included. We agreed on a whistle to recognise each other. Fygmo can\'t whistle. We agreed on a cough.' },
    es: { titulo: 'Plan de la Niebla',
      corpo: 'La niebla es nuestra aliada: nadie ve a nadie, nosotros incluidos. Acordamos un silbido para reconocernos. Fygmo no sabe silbar. Acordamos una tos.' },
    fr: { titulo: 'Plan du Brouillard',
      corpo: 'Le brouillard est notre allié : personne ne voit personne, nous compris. Nous avons convenu d’un sifflement pour nous reconnaître. Fygmo ne sait pas siffler. Nous avons convenu d’une toux.' },
    de: { titulo: 'Plan des Nebels',
      corpo: 'Der Nebel ist unser Verbündeter: Niemand sieht niemanden, uns eingeschlossen. Wir haben einen Pfiff verabredet, um uns zu erkennen. Fygmo kann nicht pfeifen. Wir haben einen Husten verabredet.' },
    it: { titulo: 'Piano della Nebbia',
      corpo: 'La nebbia è nostra alleata: nessuno vede nessuno, noi compresi. Abbiamo concordato un fischio per riconoscerci. Fygmo non sa fischiare. Abbiamo concordato un colpo di tosse.' },
    uk: { titulo: 'План Туману',
      corpo: 'Туман — наш союзник: ніхто нікого не бачить, і ми теж. Ми домовилися про свист, щоб упізнавати одне одного. Fygmo не вміє свистіти. Ми домовилися про кашель.' },
    ru: { titulo: 'План Тумана',
      corpo: 'Туман наш союзник: никто никого не видит, включая нас. Мы договорились о свисте, чтобы узнавать друг друга. Fygmo не умеет свистеть. Договорились о кашле.' },
    hi: { titulo: 'कोहरे की योजना',
      corpo: 'कोहरा हमारा साथी है: कोई किसी को नहीं देखता, हम भी नहीं। हमने एक-दूसरे को पहचानने के लिए एक सीटी तय की। Fygmo को सीटी बजाना नहीं आता। हमने एक खाँसी तय की।' },
    ind: { titulo: 'Rencana Kabut',
      corpo: 'Kabut adalah sekutu kami: tidak ada yang bisa melihat siapa pun, termasuk kami. Kami sepakat memakai siulan supaya saling mengenali. Fygmo tidak bisa bersiul. Kami sepakat memakai batuk.' },
    ar: { titulo: 'خطة الضباب',
      corpo: 'الضباب حليفنا: لا أحد يرى أحدا، ونحن منهم. اتفقنا على صفرة لنتعرف على بعضنا. Fygmo لا يعرف الصفير. اتفقنا على سعلة.' } },
  { id: 'nevoeiro_2', alvo: 'nevoeiro', raridade: 'comum', autor: 'Fygmo2',
    pt: { titulo: 'O cão',
      corpo: 'O cão dorme melhor no nevoeiro. Estudei o fenómeno. Não sei explicar, sei aproveitar. Passos de lã. Respirar menos.' },
    en: { titulo: 'The Dog',
      corpo: 'The dog sleeps better in the fog. I studied the phenomenon. I can\'t explain it, I can exploit it. Wool steps. Breathe less.' },
    es: { titulo: 'El perro',
      corpo: 'El perro duerme mejor con niebla. Estudié el fenómeno. No sé explicarlo, sé aprovecharlo. Pasos de lana. Respirar menos.' },
    fr: { titulo: 'Le chien',
      corpo: 'Le chien dort mieux dans le brouillard. J’ai étudié le phénomène. Je ne sais pas l’expliquer, je sais en profiter. Pas de laine. Respirer moins.' },
    de: { titulo: 'Der Hund',
      corpo: 'Der Hund schläft im Nebel besser. Ich habe das Phänomen studiert. Ich kann es nicht erklären, aber ich kann es nutzen. Wollschritte. Weniger atmen.' },
    it: { titulo: 'Il cane',
      corpo: 'Il cane dorme meglio nella nebbia. Ho studiato il fenomeno. Non so spiegarlo, so approfittarne. Passi di lana. Respirare meno.' },
    uk: { titulo: 'Пес',
      corpo: 'У тумані пес спить міцніше. Я вивчив це явище. Пояснити не можу, але скористатися вмію. Кроки, як вовна. Дихати менше.' },
    ru: { titulo: 'Пёс',
      corpo: 'В тумане пёс спит крепче. Я изучил это явление. Объяснить не могу, но пользоваться умею. Ступать мягко, как по шерсти. Дышать поменьше.' },
    hi: { titulo: 'कुत्ता',
      corpo: 'कोहरे में कुत्ता ज़्यादा गहरी नींद सोता है। मैंने इस बात का अध्ययन किया। समझा नहीं सकता, फ़ायदा उठा सकता हूँ। ऊन जैसे क़दम। कम साँस लेना।' },
    ind: { titulo: 'Anjingnya',
      corpo: 'Anjingnya tidur lebih nyenyak saat berkabut. Aku sudah meneliti gejala ini. Aku tidak bisa menjelaskannya, tapi aku bisa memanfaatkannya. Langkah selembut wol. Bernapas lebih sedikit.' },
    ar: { titulo: 'الكلب',
      corpo: 'الكلب ينام أفضل في الضباب. درست الظاهرة. لا أعرف تفسيرها، لكني أعرف استغلالها. خطوات من صوف. تنفس أقل.' } },
  { id: 'nevoeiro_rara', alvo: 'nevoeiro', raridade: 'rara', autor: 'Fygmo2',
    pt: { titulo: 'Mapa da Quinta (incompleto)',
      corpo: 'Ali há uma coisa. Acolá há outra. Ao centro há algo grande que pode ser a adega ou o cão. Em caso de dúvida, não pisar.' },
    en: { titulo: 'Map of the Quinta (incomplete)',
      corpo: 'Over there is a thing. Over here is another. In the middle is something big that could be the winery or the dog. When in doubt, don\'t step.' },
    es: { titulo: 'Mapa de la Quinta (incompleto)',
      corpo: 'Ahí hay una cosa. Allá hay otra. En el centro hay algo grande que puede ser la bodega o el perro. En caso de duda, no pisar.' },
    fr: { titulo: 'Carte de la Quinta (incomplète)',
      corpo: 'Là-bas, il y a quelque chose. Là-bas, il y a autre chose. Au centre, il y a un truc énorme qui peut être le chai ou le chien. En cas de doute, ne pas marcher dessus.' },
    de: { titulo: 'Karte der Quinta (unvollständig)',
      corpo: 'Dort ist etwas. Da drüben ist etwas anderes. In der Mitte ist etwas Großes, das die Kellerei oder der Hund sein könnte. Im Zweifel nicht betreten.' },
    it: { titulo: 'Mappa della Quinta (incompleta)',
      corpo: 'Lì c’è una cosa. Laggiù ce n’è un’altra. Al centro c’è qualcosa di grosso che può essere la cantina o il cane. In caso di dubbio, non calpestare.' },
    uk: { titulo: 'Мапа Quinta (неповна)',
      corpo: 'Ось тут щось є. А там — ще щось. Посередині щось велике: чи то винарня, чи то пес. Коли сумніваєшся, не наступай.' },
    ru: { titulo: 'Карта Усадьбы (неполная)',
      corpo: 'Тут одна вещь. Там другая. В центре что-то большое: может, винодельня, а может, пёс. В случае сомнений не наступать.' },
    hi: { titulo: 'फ़ार्म का नक़्शा (अधूरा)',
      corpo: 'वहाँ एक चीज़ है। उधर दूसरी है। बीच में कुछ बड़ा है, जो वाइनरी भी हो सकता है और कुत्ता भी। शक हो, तो पैर मत रखना।' },
    ind: { titulo: 'Peta Quinta (belum lengkap)',
      corpo: 'Di sana ada sesuatu. Di situ ada yang lain. Di tengah ada sesuatu yang besar, mungkin kilang anggur, mungkin anjingnya. Kalau ragu, jangan diinjak.' },
    ar: { titulo: 'خريطة المزرعة (غير مكتملة)',
      corpo: 'هنا شيء ما. وهناك شيء آخر. وفي الوسط شيء كبير قد يكون دار النبيذ أو الكلب. عند الشك، لا دوس.' } },
  { id: 'trovoada_1', alvo: 'trovoada', raridade: 'comum', autor: 'Fygmo',
    pt: { titulo: 'Plano da Trovoada',
      corpo: 'O cão tem medo de trovoada. Aproveitar. Entre o relâmpago e o trovão, contar até três. Se o gato aparecer com o relâmpago, ficar quieto como um cesto.' },
    en: { titulo: 'Thunderstorm Plan',
      corpo: 'The dog is afraid of thunderstorms. Take advantage. Between the lightning and the thunder, count to three. If the cat appears in the lightning, stay still as a basket.' },
    es: { titulo: 'Plan de la Tormenta',
      corpo: 'El perro le tiene miedo a las tormentas. Aprovechar. Entre el relámpago y el trueno, contar hasta tres. Si el gato aparece con el relámpago, quedarse quieto como un cesto.' },
    fr: { titulo: 'Plan de l’Orage',
      corpo: 'Le chien a peur de l’orage. En profiter. Entre l’éclair et le tonnerre, compter jusqu’à trois. Si le chat apparaît avec l’éclair, rester immobile comme un panier.' },
    de: { titulo: 'Plan des Gewitters',
      corpo: 'Der Hund hat Angst vor Gewitter. Ausnutzen. Zwischen Blitz und Donner bis drei zählen. Wenn der Kater mit dem Blitz auftaucht, still sein wie ein Korb.' },
    it: { titulo: 'Piano del Temporale',
      corpo: 'Il cane ha paura dei temporali. Approfittarne. Tra il lampo e il tuono, contare fino a tre. Se il gatto compare con il lampo, restare fermi come un cesto.' },
    uk: { titulo: 'План Грози',
      corpo: 'Пес боїться грози. Скористатися. Між блискавкою і громом рахувати до трьох. Якщо кіт з’явиться разом із блискавкою, завмерти, як кошик.' },
    ru: { titulo: 'План Грозы',
      corpo: 'Пёс боится грозы. Воспользоваться. Между молнией и громом считать до трёх. Если кот появится вместе с молнией, замереть, как корзина.' },
    hi: { titulo: 'गरज-तूफ़ान की योजना',
      corpo: 'कुत्ता गरज-तूफ़ान से डरता है। फ़ायदा उठाना। बिजली और गरज के बीच तीन तक गिनना। अगर बिजली के साथ बिल्ली दिखे, तो टोकरी की तरह स्थिर रहना।' },
    ind: { titulo: 'Rencana Badai Petir',
      corpo: 'Anjingnya takut badai petir. Manfaatkan. Di antara kilat dan guntur, hitung sampai tiga. Kalau kucingnya muncul bersama kilat, diam seperti keranjang.' },
    ar: { titulo: 'خطة العاصفة الرعدية',
      corpo: 'الكلب يخاف من الرعد. يجب الاستغلال. بين البرق والرعد نعد حتى ثلاثة. إن ظهر القط مع البرق، نبقى ساكنين كالسلة.' } },
  { id: 'trovoada_2', alvo: 'trovoada', raridade: 'comum', autor: 'Fygmo',
    pt: { titulo: 'Nota de campo',
      corpo: 'Chuva: muita. Cestos: vários. Cão: debaixo da cama, dizem. Gato: sozinho a vigiar. Conclusão: hoje é o nosso dia. Escrevo isto debaixo de uma lona.' },
    en: { titulo: 'Field Note',
      corpo: 'Rain: lots. Baskets: several. Dog: under the bed, they say. Cat: watching alone. Conclusion: today is our day. I\'m writing this under a tarp.' },
    es: { titulo: 'Nota de campo',
      corpo: 'Lluvia: mucha. Cestos: varios. Perro: debajo de la cama, dicen. Gato: vigilando solo. Conclusión: hoy es nuestro día. Escribo esto bajo una lona.' },
    fr: { titulo: 'Note de terrain',
      corpo: 'Pluie : beaucoup. Paniers : plusieurs. Chien : sous le lit, paraît-il. Chat : seul de garde. Conclusion : aujourd’hui, c’est notre jour. J’écris ceci sous une bâche.' },
    de: { titulo: 'Feldnotiz',
      corpo: 'Regen: viel. Körbe: mehrere. Hund: unter dem Bett, heißt es. Kater: wacht allein. Fazit: Heute ist unser Tag. Ich schreibe das unter einer Plane.' },
    it: { titulo: 'Nota di campo',
      corpo: 'Pioggia: tanta. Cesti: diversi. Cane: sotto il letto, pare. Gatto: di guardia da solo. Conclusione: oggi è il nostro giorno. Scrivo questo sotto un telo.' },
    uk: { titulo: 'Польова нотатка',
      corpo: 'Дощ: сильний. Кошики: кілька. Пес: під ліжком, кажуть. Кіт: вартує сам. Висновок: сьогодні наш день. Пишу це під брезентом.' },
    ru: { titulo: 'Полевая заметка',
      corpo: 'Дождь: сильный. Корзин: несколько. Пёс: под кроватью, говорят. Кот: сторожит один. Вывод: сегодня наш день. Пишу это под брезентом.' },
    hi: { titulo: 'मैदान का नोट',
      corpo: 'बारिश: बहुत। टोकरियाँ: कई। कुत्ता: पलंग के नीचे, कहते हैं। बिल्ली: अकेली पहरे पर। नतीजा: आज हमारा दिन है। यह मैं एक तिरपाल के नीचे लिख रहा हूँ।' },
    ind: { titulo: 'Catatan lapangan',
      corpo: 'Hujan: banyak. Keranjang: beberapa. Anjing: di bawah ranjang, katanya. Kucing: berjaga sendirian. Kesimpulan: hari ini hari kami. Aku menulis ini di bawah terpal.' },
    ar: { titulo: 'ملاحظة ميدانية',
      corpo: 'المطر: كثير. السلال: عدة. الكلب: تحت السرير، كما يقال. القط: وحده يحرس. الخلاصة: اليوم يومنا. أكتب هذا تحت مشمع.' } },
  { id: 'trovoada_rara', alvo: 'trovoada', raridade: 'rara', autor: 'Fygmo',
    pt: { titulo: 'Trovão, 3.ª tentativa',
      corpo: 'Hoje o trovão assustou-me a mim. Ninguém viu. Se perguntarem, foi um estalo da boina. Registo oficial: o Fygmo não tem medo de nada, exceto de trovões e de um certo cão.' },
    en: { titulo: 'Thunder, 3rd Attempt',
      corpo: 'Today the thunder scared me. Nobody saw. If anyone asks, it was a crack in my beret. Official record: Fygmo is afraid of nothing, except thunder and a certain dog.' },
    es: { titulo: 'Trueno, tercer intento',
      corpo: 'Hoy el trueno me asustó a mí. Nadie lo vio. Si preguntan, fue un chasquido de la boina. Registro oficial: Fygmo no le teme a nada, salvo a los truenos y a cierto perro.' },
    fr: { titulo: 'Tonnerre, 3e tentative',
      corpo: 'Aujourd’hui, le tonnerre m’a fait peur à moi. Personne n’a vu. Si on demande, c’était un craquement du béret. Registre officiel : Fygmo n’a peur de rien, sauf des tonnerres et d’un certain chien.' },
    de: { titulo: 'Donner, 3. Versuch',
      corpo: 'Heute hat mich der Donner erschreckt. Niemand hat es gesehen. Wenn jemand fragt, war es ein Knacken der Baskenmütze. Offizielles Protokoll: Fygmo hat vor nichts Angst, außer vor Donner und einem gewissen Hund.' },
    it: { titulo: 'Tuono, 3º tentativo',
      corpo: 'Oggi il tuono ha spaventato me. Nessuno ha visto. Se chiedono, è stato uno scricchiolio del basco. Registro ufficiale: Fygmo non ha paura di niente, tranne dei tuoni e di un certo cane.' },
    uk: { titulo: 'Грім, спроба 3',
      corpo: 'Сьогодні грім налякав мене самого. Ніхто не бачив. Якщо спитають, то це клацнув берет. Офіційний запис: Fygmo нічого не боїться, крім грому й одного певного пса.' },
    ru: { titulo: 'Гром, 3-я попытка',
      corpo: 'Сегодня гром напугал меня самого. Никто не видел. Если спросят, это хрустнул берет. Официальная запись: Fygmo не боится ничего, кроме грома и одного пса.' },
    hi: { titulo: 'गरज, 3री कोशिश',
      corpo: 'आज गरज ने मुझे ही डरा दिया। किसी ने नहीं देखा। अगर कोई पूछे, तो वह टोपी की चटक थी। आधिकारिक दर्ज: Fygmo किसी से नहीं डरता, सिवाय गरज और एक ख़ास कुत्ते के।' },
    ind: { titulo: 'Guntur, percobaan ke-3',
      corpo: 'Hari ini guntur menakutiku. Tidak ada yang melihat. Kalau ada yang bertanya, itu bunyi baret yang berderak. Catatan resmi: Fygmo tidak takut apa pun, kecuali guntur dan seekor anjing tertentu.' },
    ar: { titulo: 'الرعد، المحاولة 3',
      corpo: 'اليوم أخافني الرعد أنا. لم يرني أحد. إن سألوا، فقد كانت فرقعة من القبعة. السجل الرسمي: Fygmo لا يخاف من شيء، إلا من الرعد ومن كلب معين.' } }
];

// Chance (em %) de a página sorteada ser rara, sem e com isco na ronda.
const CADERNO_CHANCE_RARA = 15;
const CADERNO_CHANCE_RARA_COM_ISCO = 40;

// Mesmo tipo de hash do assaltosHash() (js/assaltos.js), mas com semente própria.
function cadernoHash(semente) {
  let h = 0;
  for (let i = 0; i < semente.length; i++) h = (h * 31 + semente.charCodeAt(i)) >>> 0;
  return h;
}

// Escolhe a página a dar numa vitória. Pura: o mesmo (hoje, indice, alvo) e os
// mesmos argumentos dão sempre a mesma resposta.
//   alvo       'vinha' | 'adega' | 'cave' | 'nevoeiro' | 'trovoada'
//   tenhoIds   ids que o jogador já tem: lista, ou o mapa state.caderno.paginas
//   hoje       'AAAA-MM-DD' (Lisboa); indice: índice da pista (0 ou 1)
//   houveIsco  true se a ronda teve isco (raras mais prováveis)
//   caveAberta true se tem a Cave de Reserva (as páginas da cave só então entram)
// Devolve { pagina, completo }:
//   pagina    a página nova, ou null se não há nenhuma para dar;
//   completo  true só se o alvo tem páginas disponíveis e o jogador já as tem
//             todas (alvo desconhecido ou cave fechada: pagina null, completo false).
function escolherPaginaCaderno(alvo, tenhoIds, hoje, indice, houveIsco, caveAberta) {
  const tenho = {};
  if (Array.isArray(tenhoIds)) tenhoIds.forEach(function (id) { tenho[id] = true; });
  else if (tenhoIds && typeof tenhoIds === 'object') Object.keys(tenhoIds).forEach(function (id) { tenho[id] = true; });

  const pool = CADERNO_PAGINAS.filter(function (p) {
    return p.alvo === alvo && (p.alvo !== 'cave' || !!caveAberta);
  });
  if (pool.length === 0) return { pagina: null, completo: false };

  const novas = pool.filter(function (p) { return tenho[p.id] !== true; });
  if (novas.length === 0) return { pagina: null, completo: true };

  const semente = hoje + '#caderno#' + indice;
  const limite = houveIsco ? CADERNO_CHANCE_RARA_COM_ISCO : CADERNO_CHANCE_RARA;
  const querRara = (cadernoHash(semente) % 100) < limite;
  const doTipo = function (raridade) { return novas.filter(function (p) { return p.raridade === raridade; }); };
  let candidatas = doTipo(querRara ? 'rara' : 'comum');
  if (candidatas.length === 0) candidatas = doTipo(querRara ? 'comum' : 'rara');

  const pagina = candidatas[cadernoHash(semente + '#pagina') % candidatas.length];
  return { pagina: pagina, completo: false };
}

// Dá a página de uma vitória (PR C): escolhe com escolherPaginaCaderno() e grava
// state.caderno.paginas[id] = hoje (dia de Lisboa), sem tocar em mais nada do
// estado; o saveState é de quem chama (o da vitória, em finishProteger). A chave é o
// id: nunca duplica nem muda a data de uma página que já existe.
// Devolve { pagina, completo } como escolherPaginaCaderno().
function cadernoDarPaginaDaVitoria(alvo, houveIsco, indice) {
  if (!state.caderno || typeof state.caderno.paginas !== 'object' || state.caderno.paginas === null) {
    state.caderno = { paginas: {} };
  }
  const hoje = diaLisboaDeHoje();
  const caveAberta = typeof caveReservaAberta === 'function' && caveReservaAberta();
  const r = escolherPaginaCaderno(alvo, state.caderno.paginas, hoje, indice, !!houveIsco, caveAberta);
  if (r.pagina && !Object.prototype.hasOwnProperty.call(state.caderno.paginas, r.pagina.id)) {
    state.caderno.paginas[r.pagina.id] = hoje;
  }
  return r;
}

// Prémio ÚNICO por completar as 15 páginas: +CADERNO_PREMIO_REPUTACAO de Reputação, uma só vez. state.caderno.premioCompleto
// (true quando já foi dado) só existe depois de dado: sem o campo conta como "ainda não dado" (saves antigos). A nuvem
// junta-o por união (nuvemJuntarCaderno em js/nuvem.js), por isso nunca se paga duas vezes.
const CADERNO_PREMIO_REPUTACAO = 10;

// Regra pura: se o estado tem as 15 páginas e o prémio ainda não foi dado, marca premioCompleto = true e soma a Reputação.
// Devolve { ok, motivo, reputacaoGanha }; motivo null | 'estado_invalido' | 'incompleto' | 'ja_dado'. Recusar nunca altera
// nada. Não grava (quem chama é que grava; ver protegerDarPaginaCaderno() em js/proteger.js, no saveState da vitória).
function cadernoPremioCompleto(estado) {
  const recusa = function (motivo) { return { ok: false, motivo: motivo, reputacaoGanha: 0 }; };
  if (!estado || typeof estado !== 'object') return recusa('estado_invalido');
  const c = estado.caderno;
  if (!c || typeof c !== 'object' || Array.isArray(c)) return recusa('incompleto');
  const paginas = c.paginas && typeof c.paginas === 'object' && !Array.isArray(c.paginas) ? c.paginas : null;
  if (!paginas || !CADERNO_PAGINAS.every(function (p) { return Object.prototype.hasOwnProperty.call(paginas, p.id); })) return recusa('incompleto');
  if (c.premioCompleto === true) return recusa('ja_dado');
  c.premioCompleto = true;
  estado.reputacao = (typeof estado.reputacao === 'number' && Number.isFinite(estado.reputacao) ? estado.reputacao : 0) + CADERNO_PREMIO_REPUTACAO;
  return { ok: true, motivo: null, reputacaoGanha: CADERNO_PREMIO_REPUTACAO };
}

// ---------------------------------------------------------------------
// ECRÃ DO CADERNO (PR B: só leitura). Aberto a partir do cartão "Caderno n / 15"
// do Perfil, no molde do Livro de Conquistas (renderConquistas em js/conquistas.js).
// Só LÊ state.caderno.paginas; quem escreve nele é o PR C.
// ---------------------------------------------------------------------

// Páginas ganhas = chaves de state.caderno.paginas que existem em CADERNO_PAGINAS
// (ids desconhecidos, p.ex. vindos de uma versão futura, não contam: sempre n / 15).
function cadernoPaginasGanhas() {
  const mapa = (state && state.caderno && state.caderno.paginas) || {};
  return CADERNO_PAGINAS.filter(function (p) {
    return Object.prototype.hasOwnProperty.call(mapa, p.id);
  });
}

// "n / 15" do mosaico do Perfil e do topcard.
function cadernoResumo() {
  return cadernoPaginasGanhas().length + ' / ' + CADERNO_PAGINAS.length;
}

function cadernoEscapar(texto) {
  return String(texto).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderCaderno() {
  const container = document.getElementById('caderno-container');
  const ganhas = cadernoPaginasGanhas();
  const ganhasIds = {};
  ganhas.forEach(function (p) { ganhasIds[p.id] = true; });
  // As da cave por ganhar (e enquanto não há Cave) mostram-se como as outras: "???".
  const porGanhar = CADERNO_PAGINAS.filter(function (p) { return !ganhasIds[p.id]; });

  const cartaoGanho = function (p) {
    // Em árabe, os nomes latinos (YoshiCat, Fygmo II...) isolados com FSI/PDI (ver textoParaMostrar em js/i18n.js).
    const mostrar = typeof textoParaMostrar === 'function' ? textoParaMostrar : function (x) { return x; };
    const texto = mostrar(p[currentLang] || p.pt);
    return '<div class="encyclopedia-card">' +
      '<h3>' + cadernoEscapar(texto.titulo) + '</h3>' +
      '<p><em>' + t('caderno.autorLabel') + ' ' + cadernoEscapar(mostrar(typeof nomeVisivelPersonagem === 'function' ? nomeVisivelPersonagem(p.autor) : p.autor)) + '</em></p>' +
      '<p>' + cadernoEscapar(texto.corpo) + '</p>' +
    '</div>';
  };
  const cartaoPorGanhar = function () {
    return '<div class="encyclopedia-card locked"><h3>' + t('caderno.porGanhar') + '</h3></div>';
  };

  const vazioHtml = ganhas.length === 0 ? '<p class="info-text" style="grid-column: 1 / -1">' + t('caderno.vazio') + '</p>' : '';

  container.innerHTML =
    '<div class="topcard">' +
      '<p class="mini-title" data-i18n="caderno.title"></p>' +
      '<p class="mini-sub">' + cadernoResumo() + ' · ' + t('caderno.subtitulo') + '</p>' +
    '</div>' +
    '<div class="scroll-panel encyclopedia-grid">' +
      vazioHtml +
      ganhas.map(cartaoGanho).join('') +
      porGanhar.map(cartaoPorGanhar).join('') +
    '</div>' +
    '<div class="action-panel">' +
      '<button type="button" class="btn-pill pill-main pill-grande" onclick="voltarEcraAnterior()" data-i18n="nav.voltar"></button>' +
    '</div>';

  atualizarDialogo('', '');
  applyTranslations();
}
