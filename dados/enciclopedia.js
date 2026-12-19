// Ficheiro de dados — ver dados/LEIAME.md. Cada entrada acrescenta-se com dadosAcrescentar('enciclopedia', { ... }) (js/dados.js).
// Aqui vão as HISTÓRIAS NOVAS DA ENCICLOPÉDIA: { id, titulo: { pt, en, es }, texto: { pt, en, es }, nivelMinimo (inteiro >= 1),
// imagem (opcional, caminho que exista em assets/), meses (opcional), estacao (opcional), manual (opcional, true) }.
// A entrada só existe para o jogador a partir do nível "nivelMinimo" e, depois, sai primeiro no Explorar (prioridade). O id não pode repetir nenhum id da Enciclopédia.

// Níveis 5 e 6 («Cave de Reserva» e «A Coleção»), sobre a idade e o envelhecimento do Moscatel de Setúbal: 3 histórias de cada nível. Sem imagem.
// Vêm primeiro (por ordem de nível). As fontes de cada uma vão no comentário que a antecede.

// Nível 5.
// Fontes: Diário da República, Portaria 118/2014 alterada em 2015 (https://informador.pt/?p=80327); Bacalhôa, Moscatel de Setúbal 5 anos (https://media.bacalhoa.pt/1/documentos/993/bacalhoa-moscatel-de-setubal-5-anosptpdf.pdf).
dadosAcrescentar('enciclopedia', {
  id: 'cave_idade_rotulo',
  nivelMinimo: 5,
  titulo: { pt: 'Quantos anos tem o Moscatel?', en: 'How old is the Moscatel?', es: '¿Cuántos años tiene el Moscatel?', fr: 'Quel âge a le Moscatel ?', de: 'Wie alt ist der Moscatel?', it: 'Quanti anni ha il Moscatel?', uk: 'Скільки років Moscatel?', ru: 'Сколько лет мускату?', hi: 'मुश्कातेल कितने साल का है?', ind: 'Berapa umur Moscatel ini?', ar: 'كم عمر الموسكاتيل؟' },
  texto: {
    pt: 'Num Moscatel de Setúbal, o rótulo pode dizer «5 anos», «10 anos», «20 anos», de 5 em 5 anos até «40 anos». Só se pode escrever esse número se os vinhos da garrafa tiverem, no mínimo, essa idade.',
    en: 'On a Moscatel de Setúbal, the label may say "5 years", "10 years", "20 years", in steps of 5 up to "40 years". The number can only be written if the wines in the bottle are at least that old.',
    es: 'En un Moscatel de Setúbal, la etiqueta puede decir «5 años», «10 años», «20 años», de 5 en 5 hasta «40 años». Solo se puede escribir ese número si los vinos de la botella tienen, como mínimo, esa edad.',
    fr: 'Sur un Moscatel de Setúbal, l’étiquette peut indiquer « 5 ans », « 10 ans », « 20 ans », de 5 en 5 ans jusqu’à « 40 ans ». On ne peut écrire ce nombre que si les vins de la bouteille ont, au minimum, cet âge.',
    de: 'Auf einem Moscatel de Setúbal kann auf dem Etikett «5 Jahre», «10 Jahre», «20 Jahre» stehen, in Fünferschritten bis «40 Jahre». Diese Zahl darf nur draufstehen, wenn die Weine in der Flasche mindestens so alt sind.', it: 'In un Moscatel di Setúbal l’etichetta può riportare «5 anni», «10 anni», «20 anni», di 5 in 5 anni fino a «40 anni». Quel numero si può scrivere solo se i vini della bottiglia hanno, come minimo, quell’età.', uk: 'На етикетці Moscatel de Setúbal може стояти «5 років», «10 років», «20 років» і так далі через кожні 5 років аж до «40 років». Писати це число можна, лише якщо винам у пляшці щонайменше стільки років.', ru: 'На этикетке сетубальского муската может стоять «5 лет», «10 лет», «20 лет» и так далее: от 5 до «40 лет», с шагом в 5 лет. Это число можно написать, только если винам в бутылке не меньше этого возраста.', hi: 'सेतुबाल के मुश्कातेल के लेबल पर «5 साल», «10 साल», «20 साल» लिखा हो सकता है, 5-5 साल के अंतर पर «40 साल» तक। यह संख्या तभी लिखी जा सकती है जब बोतल की वाइनें कम से कम उतनी पुरानी हों।', ind: 'Pada Moscatel de Setúbal, labelnya bisa bertuliskan «5 tahun», «10 tahun», «20 tahun», naik setiap 5 tahun sampai «40 tahun». Angka itu hanya bisa ditulis kalau anggur di dalam botol paling sedikit berumur sepanjang itu.', ar: 'في موسكاتيل سيتوبال قد يكتب على الملصق «5 سنوات» أو «10 سنوات» أو «20 سنة»، كل 5 سنوات حتى «40 سنة». ولا يجوز كتابة هذا الرقم إلا إذا كان عمر أنواع النبيذ في الزجاجة هذا العمر على الأقل.'
  }
});

// Fontes: Bacalhôa (o mesmo pdf de 5 anos: lote de várias colheitas); Cavelusa, Moscatel Alambre 20 Anos (https://www.cavelusa.pt/en/product-category/fortified/moscatel/page/3/); José Maria da Fonseca, Moscatel 10 anos (https://jmf.pt/pdf/pt/ABD_10P.pdf).
dadosAcrescentar('enciclopedia', {
  id: 'cave_varias_colheitas',
  nivelMinimo: 5,
  titulo: { pt: 'Muitas colheitas na mesma garrafa', en: 'Many harvests in the same bottle', es: 'Muchas cosechas en la misma botella', fr: 'Beaucoup de récoltes dans la même bouteille', de: 'Viele Ernten in einer Flasche', it: 'Molte vendemmie nella stessa bottiglia', uk: 'Багато врожаїв в одній пляшці', ru: 'Много урожаев в одной бутылке', hi: 'एक बोतल में कई फ़सलें', ind: 'Banyak panen dalam satu botol', ar: 'محاصيل كثيرة في زجاجة واحدة' },
  texto: {
    pt: 'Um Moscatel «de 20 anos» pode juntar vinhos de muitas colheitas. Um lote conhecido reúne 19, e a mais nova tem pelo menos 20 anos.',
    en: 'A "20-year-old" Moscatel can blend wines from many harvests. One well-known blend brings together 19, and the youngest is at least 20 years old.',
    es: 'Un Moscatel «de 20 años» puede juntar vinos de muchas cosechas. Un lote conocido reúne 19, y la más joven tiene al menos 20 años.',
    fr: 'Un Moscatel « de 20 ans » peut assembler des vins de nombreuses récoltes. Un lot connu en réunit 19, et la plus récente a au moins 20 ans.',
    de: 'Ein Moscatel «mit 20 Jahren» kann Weine aus vielen Ernten mischen. Eine bekannte Charge vereint 19 davon, und die jüngste ist mindestens 20 Jahre alt.', it: 'Un Moscatel «di 20 anni» può unire vini di molte vendemmie. Un blend conosciuto ne riunisce 19, e la più giovane ha almeno 20 anni.', uk: 'Moscatel «20 років» може поєднувати вина багатьох урожаїв. Одна відома партія об’єднує 19 урожаїв, і наймолодшому з них щонайменше 20 років.', ru: 'Мускат «20 лет» может соединять вина многих урожаев. В одной известной партии их 19, и самому молодому не меньше 20 лет.', hi: '«20 साल» का एक मुश्कातेल कई फ़सलों की वाइनें मिला सकता है। एक जानी-मानी खेप में 19 फ़सलें हैं, और उनमें सबसे नई भी कम से कम 20 साल पुरानी है।', ind: 'Moscatel «20 tahun» bisa menggabungkan anggur dari banyak panen. Satu batch yang terkenal menyatukan 19 panen, dan yang termuda pun berumur paling sedikit 20 tahun.', ar: 'قد يجمع موسكاتيل «عمره 20 سنة» أنواعا من النبيذ من محاصيل كثيرة. ودفعة معروفة تجمع 19 محصولا، وأحدثها عمره 20 سنة على الأقل.'
  }
});

// Fontes: Bacalhôa, Moscatel de Setúbal Superior 10 anos (https://media.bacalhoa.pt/1/documentos/1304/moscatel-de-setubal-sup-10-y-2010enpdf.pdf); Universidade de Lisboa, estudo sobre as condições de envelhecimento do Moscatel de Setúbal (https://repositorio.ulisboa.pt/entities/publication/1f44521f-c6c8-4c7f-b835-19c03b6ce20a).
dadosAcrescentar('enciclopedia', {
  id: 'cave_estufa',
  nivelMinimo: 5,
  titulo: { pt: 'A «estufa» dos Moscatéis', en: 'The Moscatel "greenhouse"', es: 'La «estufa» de los Moscateles', fr: 'L’« étuve » des Moscatels', de: 'Das «Treibhaus» der Moscatels', it: 'La «stufa» dei Moscatel', uk: '«Теплиця» для Moscatel', ru: '«Эштуфа» для муската', hi: 'मुश्कातेल की «एश्तूफ़ा»', ind: '«Estufa» para Moscatel', ar: '«دفيئة» الموسكاتيل' },
  texto: {
    pt: 'Alguns produtores guardam o Moscatel em armazéns a que chamam «estufas», onde a temperatura varia muito ao longo do ano. Um estudo concluiu que essas variações fazem o vinho envelhecer mais depressa.',
    en: 'Some producers keep the Moscatel in warehouses they call "greenhouses", where the temperature varies a lot through the year. A study concluded that these variations make the wine age faster.',
    es: 'Algunos productores guardan el Moscatel en almacenes a los que llaman «estufas», donde la temperatura varía mucho a lo largo del año. Un estudio concluyó que esas variaciones hacen que el vino envejezca más deprisa.',
    fr: 'Certains producteurs gardent le Moscatel dans des entrepôts qu’ils appellent « estufas » (étuves), où la température varie beaucoup au fil de l’année. Une étude a conclu que ces variations font vieillir le vin plus vite.',
    de: 'Manche Winzer lagern den Moscatel in Lagerhäusern, die sie «Treibhäuser» nennen, wo die Temperatur im Lauf des Jahres stark schwankt. Eine Studie kam zu dem Ergebnis, dass der Wein durch diese Schwankungen schneller altert.', it: 'Alcuni produttori conservano il Moscatel in magazzini che chiamano «stufe», dove la temperatura varia molto nel corso dell’anno. Uno studio ha concluso che queste variazioni fanno invecchiare il vino più in fretta.', uk: 'Деякі виробники зберігають Moscatel на складах, які називають «теплицями»: там температура дуже змінюється впродовж року. Одне дослідження показало, що ці перепади змушують вино старіти швидше.', ru: 'Некоторые виноделы хранят мускат на складах, которые называют «эштуфами»: там температура сильно меняется в течение года. Одно исследование показало, что из-за этих перемен вино стареет быстрее.', hi: 'कुछ उत्पादक मुश्कातेल को ऐसे गोदामों में रखते हैं जिन्हें वे «एश्तूफ़ा» कहते हैं, जहाँ तापमान साल भर में बहुत बदलता है। एक अध्ययन में पाया गया कि ये बदलाव वाइन को जल्दी पुराना करते हैं।', ind: 'Beberapa produsen menyimpan Moscatel di gudang yang mereka sebut «estufa», tempat suhunya naik turun dengan tajam sepanjang tahun. Sebuah penelitian menyimpulkan bahwa perubahan suhu itu membuat anggurnya menua lebih cepat.', ar: 'يحفظ بعض المنتجين الموسكاتيل في مخازن يسمونها «دفيئات»، تتغير فيها الحرارة كثيرا على مدار السنة. وقد خلصت دراسة إلى أن هذه التغيرات تجعل النبيذ يتعتق أسرع.'
  }
});

// Nível 6.
// Fontes: José Maria da Fonseca, Moscatel de Setúbal 10 anos (https://jmf.pt/pdf/pt/ABD_10P.pdf); Cavelusa, Moscatel Bacalhôa Superior 10 anos e Alambre 40 anos (https://www.cavelusa.pt/en/product-category/fortified/moscatel/page/3/).
dadosAcrescentar('enciclopedia', {
  id: 'colecao_cores_do_tempo',
  nivelMinimo: 6,
  titulo: { pt: 'As cores do tempo', en: 'The colours of time', es: 'Los colores del tiempo', fr: 'Les couleurs du temps', de: 'Die Farben der Zeit', it: 'I colori del tempo', uk: 'Кольори часу', ru: 'Цвета времени', hi: 'समय के रंग', ind: 'Warna-warna waktu', ar: 'ألوان الزمن' },
  texto: {
    pt: 'Com os anos, o Moscatel muda de cor: um de 10 anos é dourado carregado ou cor de topázio, e um de 40 anos já é âmbar, com laivos avermelhados.',
    en: 'With the years, Moscatel changes colour: a 10-year-old is deep gold or topaz, and a 40-year-old is already amber, with reddish tinges.',
    es: 'Con los años, el Moscatel cambia de color: uno de 10 años es dorado intenso o color topacio, y uno de 40 años ya es ámbar, con matices rojizos.',
    fr: 'Avec les années, le Moscatel change de couleur : un de 10 ans est d’un doré soutenu ou couleur topaze, et un de 40 ans est déjà ambré, avec des nuances rougeâtres.',
    de: 'Mit den Jahren verändert der Moscatel seine Farbe: Einer mit 10 Jahren ist dunkles Gold oder topasfarben, und einer mit 40 Jahren ist schon bernsteinfarben, mit rötlichen Schimmern.', it: 'Con gli anni il Moscatel cambia colore: uno di 10 anni è dorato intenso o color topazio, e uno di 40 anni è già ambra, con sfumature rossastre.', uk: 'З роками Moscatel змінює колір: вино 10 років має насичений золотистий або топазовий колір, а вино 40 років уже бурштинове, з червонуватими відблисками.', ru: 'С годами мускат меняет цвет: в 10 лет он насыщенно-золотой или цвета топаза, а в 40 лет уже янтарный, с красноватыми отблесками.', hi: 'सालों के साथ मुश्कातेल का रंग बदलता है: 10 साल वाला गहरा सुनहरा या पुखराज जैसा होता है, और 40 साल वाला एंबर हो जाता है, लाल धारियों के साथ।', ind: 'Seiring tahun, warna Moscatel berubah: yang berumur 10 tahun berwarna keemasan pekat atau seperti batu topaz, dan yang berumur 40 tahun sudah ambar, dengan semburat kemerahan.', ar: 'مع السنين يتغير لون الموسكاتيل: الذي عمره 10 سنوات ذهبي غامق أو بلون التوباز، والذي عمره 40 سنة صار كهرمانيا، بخطوط مائلة إلى الحمرة.'
  }
});

// Fontes: Agroportal, leilão de Moscatel de Setúbal (https://bo.agroportal.pt/?p=1125811); José Maria da Fonseca, Moscatel 10 anos (https://jmf.pt/pdf/pt/ABD_10P.pdf).
dadosAcrescentar('enciclopedia', {
  id: 'colecao_colheitas_antigas',
  nivelMinimo: 6,
  titulo: { pt: 'A coleção de colheitas', en: 'The collection of vintages', es: 'La colección de cosechas', fr: 'La collection de millésimes', de: 'Die Sammlung der Jahrgänge', it: 'La collezione di vendemmie', uk: 'Колекція врожаїв', ru: 'Коллекция урожаев', hi: 'फ़सलों का संग्रह', ind: 'Koleksi panen', ar: 'مجموعة المحاصيل' },
  texto: {
    pt: 'Uma casa de Azeitão guarda uma coleção de colheitas antigas de Moscatel de Setúbal, que envelhecem numa adega chamada «dos Teares Velhos».',
    en: 'A house in Azeitão keeps a collection of old Moscatel de Setúbal vintages, which age in a cellar called "dos Teares Velhos".',
    es: 'Una casa de Azeitão guarda una colección de cosechas antiguas de Moscatel de Setúbal, que envejecen en una bodega llamada «dos Teares Velhos».',
    fr: 'Une maison d’Azeitão garde une collection de vieux millésimes de Moscatel de Setúbal, qui vieillissent dans un chai appelé « dos Teares Velhos ».',
    de: 'Ein Weinhaus in Azeitão bewahrt eine Sammlung alter Moscatel-de-Setúbal-Jahrgänge auf, die in einer Kellerei mit dem Namen «dos Teares Velhos» reifen.', it: 'Una casa di Azeitão conserva una collezione di vendemmie antiche di Moscatel di Setúbal, che invecchiano in una cantina chiamata «dos Teares Velhos».', uk: 'Один дім в Azeitão береже колекцію давніх урожаїв Moscatel de Setúbal, які старіють у винарні, що зветься «Старих ткацьких верстатів».', ru: 'Одна винодельня в Азейтане хранит коллекцию старых урожаев сетубальского муската, которые стареют в погребе под названием «Старые ткацкие станки».', hi: 'अज़ेइताउँ का एक वाइन-घर सेतुबाल के मुश्कातेल की पुरानी फ़सलों का एक संग्रह रखता है, जो «तेआरिश वेल्युश» नाम के तहख़ाने में पुराना होता है।', ind: 'Sebuah rumah anggur di Azeitão menyimpan koleksi panen lama Moscatel de Setúbal, yang menua di sebuah kilang anggur bernama «dos Teares Velhos».', ar: 'يحفظ بيت نبيذ في أزيتاو مجموعة من المحاصيل القديمة لموسكاتيل سيتوبال، تتعتق في قبو يسمى «قبو الأنوال القديمة».'
  }
});

// Fontes: Agroportal (o mesmo endereço); Garrafeira Nacional, 1900 Moscatel de Setúbal José Maria da Fonseca (https://www.garrafeiranacional.com/en/1900-moscatel-de-setubal-jose-maria-da-fonseca.html).
dadosAcrescentar('enciclopedia', {
  id: 'colecao_cem_anos',
  nivelMinimo: 6,
  titulo: { pt: 'Garrafas com mais de cem anos', en: 'Bottles over a hundred years old', es: 'Botellas de más de cien años', fr: 'Des bouteilles de plus de cent ans', de: 'Flaschen, die über hundert Jahre alt sind', it: 'Bottiglie con più di cent’anni', uk: 'Пляшки, яким понад сто років', ru: 'Бутылки старше ста лет', hi: 'सौ साल से पुरानी बोतलें', ind: 'Botol berumur lebih dari seratus tahun', ar: 'زجاجات عمرها أكثر من مئة سنة' },
  texto: {
    pt: 'Há Moscatéis de Setúbal de colheitas muito antigas, como as de 1911 e de 1924. Uma casa de Azeitão foi lançando estas edições especiais: a de 1911 em 2014 e a de 1924 em 2024.',
    en: 'There are Moscatel de Setúbal wines from very old vintages, such as 1911 and 1924. A house in Azeitão has been releasing these special editions: 1911 in 2014 and 1924 in 2024.',
    es: 'Hay Moscateles de Setúbal de cosechas muy antiguas, como las de 1911 y 1924. Una casa de Azeitão fue lanzando estas ediciones especiales: la de 1911 en 2014 y la de 1924 en 2024.',
    fr: 'Il existe des Moscatels de Setúbal de très anciens millésimes, comme ceux de 1911 et de 1924. Une maison d’Azeitão a lancé ces éditions spéciales : celle de 1911 en 2014 et celle de 1924 en 2024.',
    de: 'Es gibt Moscatels de Setúbal aus sehr alten Jahrgängen, zum Beispiel aus den Jahren 1911 und 1924. Ein Weinhaus in Azeitão hat diese Sonderausgaben nach und nach herausgebracht: die von 1911 im Jahr 2014 und die von 1924 im Jahr 2024.', it: 'Ci sono Moscatel di Setúbal di vendemmie molto antiche, come quelle del 1911 e del 1924. Una casa di Azeitão ha lanciato via via queste edizioni speciali: quella del 1911 nel 2014 e quella del 1924 nel 2024.', uk: 'Є Moscatel de Setúbal дуже давніх урожаїв, як-от 1911 і 1924 років. Один дім в Azeitão поступово випускав ці особливі видання: урожай 1911 року — у 2014-му, а 1924 року — у 2024-му.', ru: 'Есть сетубальские мускаты очень старых урожаев, например 1911 и 1924 годов. Одна винодельня в Азейтане выпускает эти особые издания: урожай 1911 года вышел в 2014 году, а урожай 1924 года в 2024 году.', hi: 'सेतुबाल के कुछ मुश्कातेल बहुत पुरानी फ़सलों के हैं, जैसे 1911 और 1924 की। अज़ेइताउँ के एक वाइन-घर ने ये ख़ास संस्करण बारी-बारी से निकाले: 1911 वाला 2014 में और 1924 वाला 2024 में।', ind: 'Ada Moscatel de Setúbal dari panen yang tua sekali, seperti panen 1911 dan 1924. Sebuah rumah anggur di Azeitão merilis edisi-edisi istimewa ini: panen 1911 pada 2014 dan panen 1924 pada 2024.', ar: 'هناك أنواع من موسكاتيل سيتوبال من محاصيل قديمة جدا، مثل محصولي 1911 و1924. وقد أصدر بيت نبيذ في أزيتاو هذه الإصدارات الخاصة تباعا: إصدار 1911 سنة 2014، وإصدار 1924 سنة 2024.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'azeite_do_olival_ao_lagar',
  imagem: 'assets/ecras/azeite_do_olival_ao_lagar.jpg',
  nivelMinimo: 8,
  titulo: { pt: 'Do olival ao lagar', en: 'From the grove to the mill', es: 'Del olivar a la almazara', fr: 'De l’oliveraie au Lagar', de: 'Vom Olivenhain zum Lagar', it: 'Dall’oliveto al frantoio', uk: 'Від оливкового гаю до олійні', ru: 'Из оливковой рощи в маслодавильню', hi: 'जैतून के बाग़ से तेल-घानी तक', ind: 'Dari kebun zaitun ke penggilingan zaitun', ar: 'من بستان الزيتون إلى المعصرة' },
  texto: {
    pt: 'A oliveira chegou à Península Ibérica com os fenícios e os gregos, e os romanos deram força ao azeite. No lagar, mós de pedra, a galga, esmagavam a azeitona. A pasta ia para as seiras e era prensada com varas; depois juntava-se água quente, prensava-se outra vez e deixava-se o azeite separar-se da água. Muitos lagares eram de família ou da aldeia, e o dono da azeitona pagava com parte do azeite: a maquia. Clima: uma onda de calor pode estragar a floração, a gordura do fruto ou a maturação, conforme a altura em que chega.',
    en: 'The olive tree reached the Iberian Peninsula with the Phoenicians and the Greeks, and the Romans gave olive oil a strong boost. In the mill, stone wheels, the galga, crushed the olives. The paste went into seiras and was pressed with a lever press; then hot water was added, it was pressed again, and the oil was left to separate from the water. Many mills belonged to a family or a village, and the owner of the olives paid with part of the oil: the maquia. Climate: a heat wave can harm flowering, the fat in the fruit or ripening, depending on when it arrives.',
    es: 'El olivo llegó a la Península Ibérica con los fenicios y los griegos, y los romanos dieron un gran impulso al aceite. En la almazara, ruedas de piedra, la galga, machacaban la aceituna. La pasta se ponía en seiras y se prensaba con varas; luego se añadía agua caliente, se prensaba otra vez y se dejaba que el aceite se separara del agua. Muchas almazaras eran de una familia o de una aldea, y el dueño de la aceituna pagaba con parte del aceite: la maquia. Clima: una ola de calor puede dañar la floración, la grasa del fruto o la maduración, según el momento en que llegue.',
    fr: 'L’olivier est arrivé dans la péninsule Ibérique avec les Phéniciens et les Grecs, et les Romains ont donné de l’élan à l’huile d’olive. Au Lagar, des meules de pierre, la galga, écrasaient l’olive. La pâte allait dans les seiras et était pressée avec des perches ; ensuite, on ajoutait de l’eau chaude, on pressait à nouveau et on laissait l’huile se séparer de l’eau. Beaucoup de Lagars appartenaient à une famille ou au village, et le propriétaire des olives payait avec une partie de l’huile : la maquia. Climat : une vague de chaleur peut abîmer la floraison, la matière grasse du fruit ou la maturation, selon le moment où elle arrive.',
    de: 'Der Olivenbaum kam mit den Phöniziern und den Griechen auf die Iberische Halbinsel, und die Römer machten das Olivenöl groß. Im Lagar, der Ölmühle, zerquetschten Mühlsteine aus Stein, die «galga», die Oliven. Die Paste kam in die Presskörbe, die «seiras», und wurde mit Stangen gepresst; danach gab man heißes Wasser dazu, presste noch einmal und ließ das Öl sich vom Wasser trennen. Viele Lagares gehörten einer Familie oder dem Dorf, und wer die Oliven brachte, zahlte mit einem Teil des Öls: der «maquia». Klima: Eine Hitzewelle kann die Blüte, das Fett der Frucht oder die Reife verderben, je nachdem, wann sie kommt.', it: 'L’olivo arrivò nella Penisola Iberica con i fenici e i greci, e i romani diedero forza all’olio. Nel frantoio, macine di pietra, la galga, schiacciavano l’oliva. La pasta andava nelle seiras e veniva pressata con le aste; poi si aggiungeva acqua calda, si pressava ancora una volta e si lasciava che l’olio si separasse dall’acqua. Molti frantoi erano di famiglia o del villaggio, e il proprietario delle olive pagava con parte dell’olio: la maquia. Clima: un’ondata di caldo può rovinare la fioritura, la polpa del frutto o la maturazione, a seconda del momento in cui arriva.', uk: 'Олива прийшла на Піренейський півострів разом із фінікійцями й греками, а римляни зробили оливкову олію важливою. В олійні кам’яні жорна, galga, розчавлювали оливки. Масу клали в seiras і пресували жердинами; потім додавали гарячу воду, пресували ще раз і чекали, поки олія відокремиться від води. Багато олійень належали родині чи селу, а власник оливок платив частиною олії: maquia. Клімат: хвиля спеки може зіпсувати цвітіння, жирність плодів або дозрівання, залежно від того, коли вона настає.', ru: 'Олива пришла на Пиренейский полуостров с финикийцами и греками, а римляне сделали оливковое масло важным. В маслодавильне каменные жернова, галга, давили оливки. Массу клали в сейры и прессовали шестами; потом добавляли горячую воду, прессовали ещё раз и ждали, пока масло отделится от воды. Многие маслодавильни принадлежали семье или деревне, а хозяин оливок платил частью масла: это была макия. Климат: волна жары может испортить цветение, жирность плодов или созревание, смотря когда она придёт.', hi: 'जैतून का पेड़ फ़ोनीशियनों और यूनानियों के साथ इबेरियाई प्रायद्वीप पहुँचा, और रोमनों ने जैतून के तेल को बढ़ावा दिया। तेल-घानी में पत्थर की चक्कियाँ, यानी गाल्गा, जैतून कुचलती थीं। गूदा एस्पार्टो की टोकरियों (सेइराश) में जाता और लट्ठों से दबाया जाता था; फिर गरम पानी मिलाया जाता, दोबारा दबाया जाता और तेल को पानी से अलग होने दिया जाता था। कई तेल-घानियाँ परिवार या गाँव की होती थीं, और जैतून का मालिक तेल के एक हिस्से से भुगतान करता था: माकिया। जलवायु: लू की लहर, अपने आने के समय के हिसाब से, फूलों, फल की चिकनाई या पकने को बिगाड़ सकती है।', ind: 'Pohon zaitun tiba di Semenanjung Iberia bersama orang Fenisia dan Yunani, dan orang Romawi memajukan minyak zaitun. Di penggilingan zaitun, batu-batu gilingan, yang disebut galga, melumatkan buah zaitun. Pastanya dimasukkan ke keranjang seira dan dipres dengan tuas kayu; lalu ditambah air panas, dipres sekali lagi, dan minyaknya dibiarkan terpisah dari air. Banyak penggilingan zaitun milik keluarga atau milik desa, dan pemilik buah zaitun membayar dengan sebagian minyaknya: itulah maquia. Iklim: gelombang panas bisa merusak pembungaan, kadar lemak buah, atau pematangannya, tergantung kapan datangnya.', ar: 'وصلت شجرة الزيتون إلى شبه الجزيرة الإيبيرية مع الفينيقيين والإغريق، وأعطى الرومان الزيت مكانة كبيرة. وفي معصرة الزيت كانت رحى حجرية، تسمى غالغا، تسحق الزيتون. وكانت العجينة توضع في سلال الحلفاء وتعصر بالعصي؛ ثم يضاف ماء ساخن، وتعصر مرة أخرى، ويترك الزيت لينفصل عن الماء. وكانت معاصر كثيرة ملكا لعائلة أو للقرية، وكان صاحب الزيتون يدفع بجزء من الزيت: الماكيا. المناخ: قد تفسد موجة حر الإزهار أو دهن الثمرة أو نضجها، بحسب وقت وصولها.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'tirada_da_cortica',
  imagem: 'assets/ecras/tirada_da_cortica.jpg',
  nivelMinimo: 10,
  titulo: { pt: 'A tirada da cortiça', en: 'Stripping the cork', es: 'El descorche', fr: 'La levée du liège', de: 'Das Schälen des Korks', it: 'La levata del sughero', uk: 'Знімання корку', ru: 'Снятие пробковой коры', hi: 'कॉर्क की उतराई', ind: 'Pengupasan gabus', ar: 'نزع الفلين' },
  texto: {
    pt: 'De nove em nove anos, entre o fim de maio e agosto, os tiradores sobem ao sobreiro com o machado e tiram a cortiça, sem cortar a árvore. O machado só pode ir até ao ponto em que não fere o entrecasco; por baixo, a casca volta a crescer. O primeiro descortiçamento, chama-se desbóia. Depois a cortiça repousa nos estaleiros pelo menos seis meses. Clima: em anos de seca o anel de crescimento da cortiça fica mais fino, e em alguns anos a tirada só pode começar em junho, em vez de meados de maio.',
    en: 'Every nine years, between the end of May and August, the cork strippers climb the cork oak with an axe and take the bark without cutting down the tree. The axe may only go as deep as the point where it does not hurt the inner bark, so the cork can grow back. The first stripping, is called the desbóia. Then the cork rests in yards for at least six months. Climate: in drought years the growth ring of the cork is thinner, and in some years stripping can start only in June instead of mid-May.',
    es: 'Cada nueve años, entre finales de mayo y agosto, los sacadores de corcho suben al alcornoque con el hacha y le quitan la corteza sin talar el árbol. El hacha solo puede llegar hasta donde no daña la capa interna, y así el corcho vuelve a crecer. El primer descorche, se llama desbóia. Después el corcho reposa en patios al menos seis meses. Clima: en años de sequía el anillo de crecimiento del corcho es más fino, y en algunos años el descorche solo puede empezar en junio y no a mediados de mayo.',
    fr: 'Tous les neuf ans, entre la fin mai et août, les leveurs montent au chêne-liège avec la hache et retirent le liège, sans abattre l’arbre. La hache ne doit pas aller plus loin que le point où elle blesse la couche interne ; en dessous, l’écorce repousse. Le premier démasclage s’appelle la desbóia. Ensuite, le liège repose dans les chantiers au moins six mois. Climat : les années de sécheresse, le cerne de croissance du liège est plus fin, et certaines années la levée ne peut commencer qu’en juin, au lieu de la mi-mai.',
    de: 'Alle neun Jahre, zwischen Ende Mai und August, steigen die Korkschäler mit der Axt auf die Korkeiche und schälen den Kork, ohne den Baum zu fällen. Die Axt darf nur so tief gehen, dass sie die Innenrinde nicht verletzt; darunter wächst die Rinde nach. Das erste Schälen heißt «desbóia». Danach ruht der Kork mindestens sechs Monate auf den Lagerplätzen. Klima: In Dürrejahren wird der Wachstumsring des Korks dünner, und in manchen Jahren kann das Schälen erst im Juni beginnen statt Mitte Mai.', it: 'Ogni nove anni, tra la fine di maggio e agosto, gli scortecciatori salgono sulla quercia da sughero con l’ascia e tolgono il sughero, senza tagliare l’albero. L’ascia può arrivare solo fino al punto in cui non ferisce l’entrecasco; sotto, la corteccia ricresce. La prima scortecciatura si chiama desbóia. Poi il sughero riposa nei piazzali per almeno sei mesi. Clima: negli anni di siccità l’anello di crescita del sughero si assottiglia, e in alcuni anni la levata può cominciare solo a giugno, invece che a metà maggio.', uk: 'Раз на дев’ять років, з кінця травня до серпня, знімачі вилазять на корковий дуб із сокирою й знімають корок, не ранячи дерева. Сокира може заходити лише так глибоко, щоб не зачепити entrecasco; під ним кора знову відростає. Перше знімання корку називається desbóia. Потім корок щонайменше шість місяців лежить на складах. Клімат: у посушливі роки річне кільце корку тоншає, а деколи знімання може початися лише в червні, а не в середині травня.', ru: 'Раз в девять лет, с конца мая до августа, съёмщики коры поднимаются на пробковый дуб с топором и снимают кору, не раня дерево. Топор может заходить только так глубоко, чтобы не задеть энтрекашку; под ним кора отрастает снова. Первое снятие коры называется дежбойя. Потом кора лежит на складах не меньше шести месяцев. Климат: в засушливые годы годовое кольцо коры становится тоньше, а в некоторые годы снимать кору можно начать только в июне, а не в середине мая.', hi: 'हर नौ साल में, मई के आख़िर से अगस्त तक, उतारने वाले कुल्हाड़ी लेकर कॉर्क ओक पर चढ़ते हैं और पेड़ को काटे बिना कॉर्क उतारते हैं। कुल्हाड़ी सिर्फ़ वहीं तक जा सकती है जहाँ वह एंत्रेकाश्कु को चोट न पहुँचाए; उसके नीचे छाल फिर से उग आती है। पहली उतराई को देज़बोया कहते हैं। फिर कॉर्क कम से कम छह महीने अहातों में आराम करता है। जलवायु: सूखे सालों में कॉर्क का वृद्धि-वलय पतला रहता है, और कुछ सालों में उतराई मई के बीच की जगह जून में ही शुरू हो पाती है।', ind: 'Setiap sembilan tahun sekali, antara akhir Mei dan Agustus, para pengupas gabus memanjat pohon ek gabus dengan kapak dan mengupas gabusnya, tanpa memotong pohonnya. Kapak hanya bisa masuk sampai batas yang tidak melukai entrecasco; di bawahnya, kulit pohon tumbuh kembali. Pengupasan pertama disebut desbóia. Setelah itu gabus diistirahatkan di tempat penumpukan paling sedikit enam bulan. Iklim: pada tahun-tahun kering, lingkaran pertumbuhan gabus menjadi lebih tipis, dan pada beberapa tahun pengupasan baru bisa dimulai pada bulan Juni, bukan pertengahan Mei.', ar: 'كل تسع سنوات، بين أواخر مايو وأغسطس، يصعد عمال نزع الفلين إلى شجرة البلوط الفليني بالفأس وينزعون الفلين دون أن يقطعوا الشجرة. ولا يجوز أن تتجاوز الفأس الحد الذي لا تجرح فيه الإنتريكاشكو؛ وتحته يعود اللحاء إلى النمو. وأول نزع يسمى ديشبويا. ثم يرتاح الفلين في الساحات ستة أشهر على الأقل. المناخ: في سنوات الجفاف تصير حلقة نمو الفلين أرق، وفي بعض السنوات لا يمكن أن يبدأ النزع إلا في يونيو، بدل منتصف مايو.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'salina_marnoto',
  imagem: 'assets/ecras/salina_marnoto.jpg',
  nivelMinimo: 7,
  titulo: { pt: 'O marnoto e a salina', en: 'The marnoto and the salina', es: 'El marnoto y la salina', fr: 'Le marnoto et la saline', de: 'Der Marnoto und die Saline', it: 'Il marnoto e la salina', uk: 'Marnoto і солеварня', ru: 'Марноту и солеварня', hi: 'मार्नोतु और नमक का खेत', ind: 'Marnoto dan tambak garam', ar: 'المارنوتو والملاحة' },
  texto: {
    pt: 'Numa salina, a água do mar corre por tanques rasos até ao cristalizador. O sol e o vento evaporam a água e o sal fica. Quem manda em tudo é o marnoto: regula a água, vigia a salinidade e escolhe o momento da colheita. À superfície aparece por vezes a flor de sal, uma película fina de cristais que se apanha e que é muito mais valorizada (e cara) do que o sal comum. Clima: o sal depende do sol e do vento; um projeto da Universidade do Algarve, em Castro Marim, mostrou que as salinas tradicionais também podem ajudar a combater as alterações climáticas.',
    en: 'In a salina, sea water flows through shallow ponds to the crystallizer. The sun and the wind evaporate the water and the salt is left behind. The marnoto runs it all: he controls the water, watches the salinity and picks the moment to harvest. Sometimes the flor de sal appears on the surface, a thin film of crystals that is skimmed off and is much more valued (and more expensive) than ordinary salt. Climate: salt depends on sun and wind; a University of the Algarve project in Castro Marim showed that traditional salinas can also help fight climate change.',
    es: 'En una salina, el agua del mar corre por estanques poco profundos hasta el cristalizador. El sol y el viento evaporan el agua y queda la sal. Quien lo gobierna todo es el marnoto: regula el agua, vigila la salinidad y elige el momento de la cosecha. En la superficie aparece a veces la flor de sal, una fina película de cristales que se recoge y que está mucho más valorada (y es más cara) que la sal común. Clima: la sal depende del sol y del viento; un proyecto de la Universidad del Algarve, en Castro Marim, mostró que las salinas tradicionales también pueden ayudar a combatir el cambio climático.',
    fr: 'Dans une saline, l’eau de mer coule par des bassins peu profonds jusqu’au cristallisoir. Le soleil et le vent font évaporer l’eau et le sel reste. Celui qui commande tout, c’est le marnoto : il règle l’eau, surveille la salinité et choisit le moment de la récolte. À la surface apparaît parfois la fleur de sel, une fine pellicule de cristaux qu’on ramasse et qui est bien plus valorisée (et chère) que le sel ordinaire. Climat : le sel dépend du soleil et du vent ; un projet de l’Université de l’Algarve, à Castro Marim, a montré que les salines traditionnelles peuvent aussi aider à lutter contre le changement climatique.',
    de: 'In einer Saline fließt das Meerwasser durch flache Becken bis zum Kristallisierbecken. Sonne und Wind lassen das Wasser verdunsten, und das Salz bleibt zurück. Wer alles lenkt, ist der Marnoto: Er regelt das Wasser, achtet auf den Salzgehalt und wählt den Moment der Ernte. An der Oberfläche zeigt sich manchmal die Fleur de Sel, ein dünner Film aus Kristallen, den man abschöpft und der viel wertvoller (und teurer) ist als gewöhnliches Salz. Klima: Das Salz hängt von Sonne und Wind ab; ein Projekt der Universität der Algarve in Castro Marim hat gezeigt, dass traditionelle Salinen auch helfen können, den Klimawandel zu bekämpfen.', it: 'In una salina, l’acqua del mare scorre per vasche basse fino al cristallizzatore. Il sole e il vento fanno evaporare l’acqua e il sale resta. Chi comanda su tutto è il marnoto: regola l’acqua, sorveglia la salinità e sceglie il momento della raccolta. In superficie compare a volte il fior di sale, una sottile pellicola di cristalli che si raccoglie ed è molto più apprezzata (e cara) del sale comune. Clima: il sale dipende dal sole e dal vento; un progetto dell’Università dell’Algarve, a Castro Marim, ha mostrato che le saline tradizionali possono anche aiutare a combattere i cambiamenti climatici.', uk: 'У солеварні морська вода тече мілкими басейнами аж до кристалізатора. Сонце й вітер випаровують воду, і лишається сіль. Усім керує marnoto: регулює воду, стежить за солоністю й обирає час для збору. Іноді на поверхні з’являється сольовий цвіт, тонка плівка кристалів, яку збирають і яка цінується (і коштує) значно більше, ніж звичайна сіль. Клімат: сіль залежить від сонця й вітру; проєкт Університету Algarve у Castro Marim показав, що традиційні солеварні також можуть допомагати боротися зі змінами клімату.', ru: 'В солеварне морская вода течёт по мелким бассейнам до кристаллизационного бассейна. Солнце и ветер испаряют воду, и остаётся соль. Всем управляет марноту: он регулирует воду, следит за солёностью и выбирает время сбора. Иногда на поверхности появляется цветок соли, тонкая плёнка кристаллов, которую собирают и которая ценится (и стоит) гораздо дороже обычной соли. Климат: соль зависит от солнца и ветра; проект Университета Алгарве в Каштру-Мариме показал, что традиционные солеварни тоже могут помогать бороться с изменением климата.', hi: 'नमक के खेत में समुद्र का पानी उथले हौज़ों से होकर क्रिस्टल बनाने वाले आख़िरी हौज़ तक बहता है। धूप और हवा पानी को भाप बना देते हैं और नमक रह जाता है। सब कुछ मार्नोतु सँभालता है: वह पानी नियंत्रित करता है, खारेपन पर नज़र रखता है और फ़सल का समय चुनता है। सतह पर कभी-कभी फ़्लोर दि साल दिखता है, क्रिस्टलों की एक पतली परत जो इकट्ठा की जाती है और आम नमक से कहीं ज़्यादा क़ीमती (और महँगी) होती है। जलवायु: नमक धूप और हवा पर निर्भर है; काश्त्रु मारीं में आलगार्व विश्वविद्यालय की एक परियोजना ने दिखाया कि पारंपरिक नमक के खेत जलवायु परिवर्तन से लड़ने में भी मदद कर सकते हैं।', ind: 'Di tambak garam, air laut mengalir melewati kolam-kolam dangkal sampai ke kolam kristalisasi. Matahari dan angin menguapkan airnya dan garamnya tertinggal. Yang memegang kendali adalah marnoto: dia mengatur air, mengawasi kadar garam, dan memilih saat panen. Di permukaan kadang muncul flor de sal, lapisan tipis kristal yang dipanen dan jauh lebih dihargai (dan lebih mahal) daripada garam biasa. Iklim: garam bergantung pada matahari dan angin; sebuah proyek Universitas Algarve, di Castro Marim, menunjukkan bahwa tambak garam tradisional juga bisa membantu melawan perubahan iklim.', ar: 'في الملاحة يجري ماء البحر في أحواض ضحلة حتى حوض التبلور. تبخر الشمس والريح الماء ويبقى الملح. والآمر في كل شيء هو المارنوتو: ينظم الماء، ويراقب الملوحة، ويختار وقت الحصاد. وعلى السطح تظهر أحيانا زهرة الملح، وهي غشاء رقيق من البلورات يجمع، وقيمته (وثمنه) أعلى بكثير من الملح العادي. المناخ: الملح يعتمد على الشمس والريح؛ وقد بين مشروع لجامعة ألغارفي، في كاشترو ماريم، أن الملاحات التقليدية قد تساعد أيضا في مكافحة تغير المناخ.'
  }
});

// Pacote «Cultura do Mel (Arrábida)»: leva a imagem mel_arrabida.jpg (feita, ver dados/pacotes/cultura_mel.json).
dadosAcrescentar('enciclopedia', {
  id: 'mel_arrabida',
  imagem: 'assets/ecras/mel_arrabida.jpg',
  nivelMinimo: 7,
  titulo: { pt: 'O mel da Arrábida', en: 'Arrábida honey', es: 'La miel de la Arrábida', fr: 'Le miel de l’Arrábida', de: 'Der Honig der Arrábida', it: 'Il miele dell’Arrábida', uk: 'Мед з Arrábida', ru: 'Мёд Аррабиды', hi: 'अराबिदा का शहद', ind: 'Madu dari Arrábida', ar: 'عسل أرابيدا' },
  texto: {
    pt: 'Na serra da Arrábida há colmeias, até nos jardins do Convento da Arrábida. O apicultor cuida delas e as abelhas fazem mel com o néctar de flores como o alecrim e o rosmaninho. Mas, quando a primavera é seca, as flores secam cedo, há menos néctar e há menos mel. Em 2023, as estimativas apontavam para quebras de mais de 60% na produção de mel em Portugal.',
    en: 'In the Arrábida mountains there are beehives, even in the gardens of the Arrábida Convent. The beekeeper looks after them and the bees make honey from the nectar of flowers such as rosemary and rosmaninho (French lavender). But when spring is dry, the flowers wither early, there is less nectar and there is less honey. In 2023, estimates pointed to drops of more than 60% in honey production in Portugal.',
    es: 'En la sierra de la Arrábida hay colmenas, incluso en los jardines del Convento de la Arrábida. El apicultor las cuida y las abejas hacen miel con el néctar de flores como el romero y el rosmaninho (cantueso). Pero, cuando la primavera es seca, las flores se secan pronto, hay menos néctar y hay menos miel. En 2023, las estimaciones apuntaban a caídas de más de un 60 % en la producción de miel en Portugal.',
    fr: 'Dans la Serra da Arrábida, il y a des ruches, jusque dans les jardins du Couvent de l’Arrábida. L’apiculteur s’en occupe et les abeilles font du miel avec le nectar de fleurs comme le romarin et la lavande. Mais, quand le printemps est sec, les fleurs sèchent tôt, il y a moins de nectar et moins de miel. En 2023, les estimations indiquaient des baisses de plus de 60 % de la production de miel au Portugal.',
    de: 'In der Serra da Arrábida gibt es Bienenstöcke, sogar in den Gärten des Klosters der Arrábida. Der Imker kümmert sich um sie, und die Bienen machen Honig aus dem Nektar von Blumen wie Rosmarin und Lavendel. Aber wenn der Frühling trocken ist, verdorren die Blumen früh, es gibt weniger Nektar und weniger Honig. Für 2023 rechneten Schätzungen mit Einbußen von über 60 % bei der Honigproduktion in Portugal.', it: 'Nella serra dell’Arrábida ci sono arnie, perfino nei giardini del Convento dell’Arrábida. L’apicoltore se ne prende cura e le api fanno il miele con il nettare di fiori come il rosmarino e il rosmaninho. Ma quando la primavera è secca, i fiori seccano presto, c’è meno nettare e c’è meno miele. Nel 2023, le stime indicavano cali di oltre il 60% nella produzione di miele in Portogallo.', uk: 'У горах Arrábida є вулики, навіть у садах монастиря Arrábida. Пасічник доглядає їх, а бджоли роблять мед із нектару таких квітів, як розмарин і лаванда. Але коли весна посушлива, квіти рано всихають, нектару менше, і меду теж менше. У 2023 році за оцінками виробництво меду в Португалії мало впасти більш ніж на 60%.', ru: 'В горах Аррабиды есть ульи, даже в садах монастыря Аррабиды. Пчеловод ухаживает за ними, а пчёлы делают мёд из нектара таких цветов, как розмарин и лаванда. Но когда весна засушливая, цветы рано засыхают, нектара меньше, и мёда тоже меньше. В 2023 году, по оценкам, производство мёда в Португалии могло упасть больше чем на 60%.', hi: 'अराबिदा पर्वत में छत्ते हैं, अराबिदा के मठ के बग़ीचों में भी। मधुमक्खी पालक उनकी देखभाल करता है और मधुमक्खियाँ रोज़मेरी और रुज़्मानिन्यु जैसे फूलों के रस से शहद बनाती हैं। लेकिन जब वसंत सूखा होता है, फूल जल्दी सूख जाते हैं, रस कम होता है और शहद भी कम। 2023 में अनुमान था कि पुर्तगाल में शहद का उत्पादन 60% से ज़्यादा घटेगा।', ind: 'Di pegunungan Arrábida ada sarang-sarang lebah, bahkan di taman Biara Arrábida. Peternak lebah merawatnya, dan lebah membuat madu dari nektar bunga seperti rosemary dan lavender liar. Tapi kalau musim semi kering, bunga cepat layu, nektarnya lebih sedikit, dan madunya pun lebih sedikit. Pada 2023, perkiraan menunjukkan produksi madu di Portugal turun lebih dari 60%.', ar: 'في جبل أرابيدا خلايا نحل، حتى في حدائق دير أرابيدا. يعتني بها النحال، ويصنع النحل العسل من رحيق أزهار مثل إكليل الجبل والخزامى البرية. لكن حين يكون الربيع جافا تذبل الأزهار مبكرا، فيقل الرحيق ويقل العسل. وفي 2023 كانت التقديرات تشير إلى تراجع يزيد على 60% في إنتاج العسل في البرتغال.'
  }
});

// Pacote «Pesca do choco e golfinhos»: sem imagem por agora (a imagem prevista, para sado_golfinhos, está «por_criar» em dados/pacotes/cultura_choco.json).
dadosAcrescentar('enciclopedia', {
  id: 'pesca_choco_sado',
  nivelMinimo: 9,
  titulo: { pt: 'O choco do Sado', en: 'The Sado cuttlefish', es: 'El choco del Sado', fr: 'La seiche du Sado', ptbr: 'O choco do Sado', de: 'Der Tintenfisch des Sado', it: 'La seppia del Sado', uk: 'Каракатиця з Sado', ru: 'Каракатица из Саду', hi: 'सादु की कटलफ़िश', ind: 'Sotong dari Sado', ar: 'حبار سادو' },
  texto: {
    pt: 'No estuário do Sado apanha-se choco com covos, que são armadilhas, e com redes. O choco também é uma das comidas preferidas dos golfinhos-roazes que vivem no estuário. Em 2023 nasceram seis crias, o maior número desde que esta comunidade começou a ser acompanhada, há cerca de 40 anos. Cientistas estudam como a água do estuário mudou nas últimas décadas, por causa do clima e de outros fatores.',
    en: 'In the Sado estuary, cuttlefish are caught with covos, which are traps, and with nets. Cuttlefish are also one of the favorite foods of the bottlenose dolphins that live in the estuary. In 2023, six calves were born, the highest number since this community began to be monitored about 40 years ago. Scientists are studying how the water of the estuary has changed over recent decades, because of climate and other factors.',
    es: 'En el estuario del Sado se pesca choco con covos, que son trampas, y con redes. El choco también es una de las comidas preferidas de los delfines mulares que viven en el estuario. En 2023 nacieron seis crías, el mayor número desde que se empezó a seguir a esta comunidad, hace unos 40 años. Los científicos estudian cómo ha cambiado el agua del estuario en las últimas décadas, por el clima y por otros factores.',
    fr: 'Dans l’estuaire du Sado, on pêche la seiche avec des casiers, qui sont des pièges, et avec des filets. La seiche est aussi l’un des plats préférés des grands dauphins qui vivent dans l’estuaire. En 2023, six petits sont nés, le plus grand nombre depuis que cette communauté est suivie, il y a environ 40 ans. Des scientifiques étudient comment l’eau de l’estuaire a changé ces dernières décennies, à cause du climat et d’autres facteurs.',
    ptbr: 'No estuário do Sado pesca-se choco com covos, que são armadilhas, e com redes. O choco também é uma das comidas preferidas dos golfinhos-roazes que vivem no estuário. Em 2023 nasceram seis crias, o maior número desde que esta comunidade começou a ser acompanhada, há cerca de 40 anos. Cientistas estudam como a água do estuário mudou nas últimas décadas, por causa do clima e de outros fatores.',
    de: 'In der Sado-Mündung fängt man Tintenfisch mit Reusen, das sind Fallen, und mit Netzen. Der Tintenfisch ist auch eines der Lieblingsgerichte der Großen Tümmler, die in der Mündung leben. 2023 kamen sechs Jungtiere zur Welt, so viele wie noch nie, seit diese Gemeinschaft vor etwa 40 Jahren begann, begleitet zu werden. Forscher untersuchen, wie sich das Wasser der Mündung in den letzten Jahrzehnten verändert hat, wegen des Klimas und anderer Faktoren.', it: 'Nell’estuario del Sado si pesca la seppia con le nasse, che sono trappole, e con le reti. La seppia è anche uno dei cibi preferiti dei tursiopi che vivono nell’estuario. Nel 2023 sono nati sei cuccioli, il numero più alto da quando questa comunità viene seguita, cioè da circa 40 anni. Gli scienziati studiano come è cambiata l’acqua dell’estuario negli ultimi decenni, a causa del clima e di altri fattori.', uk: 'В естуарії Sado каракатицю ловлять пастками, що звуться covos, і сітками. Каракатиця — також одна з улюблених страв дельфінів-афалін, які живуть в естуарії. У 2023 році народилося шість дитинчат, найбільше відтоді, як цю спільноту почали спостерігати близько 40 років тому. Науковці вивчають, як змінилася вода естуарію за останні десятиліття через клімат та інші чинники.', ru: 'В эстуарии Саду каракатиц ловят сетями и ловушками, которые называют кову. Каракатица ещё и одно из любимых лакомств крупных дельфинов, которые живут в эстуарии. В 2023 году родились шесть детёнышей, больше всего с тех пор, как за этой группой начали наблюдать, около 40 лет назад. Учёные изучают, как вода в эстуарии изменилась за последние десятилетия из-за климата и других причин.', hi: 'सादु के मुहाने में कटलफ़िश कोवुश (जाल वाले पिंजरों) और जालों से पकड़ी जाती है। कटलफ़िश मुहाने में रहने वाली बॉटलनोज़ डॉल्फ़िनों का भी पसंदीदा भोजन है। 2023 में छह बच्चे पैदा हुए, जो लगभग 40 साल पहले इस समुदाय पर नज़र रखना शुरू होने के बाद से सबसे बड़ी संख्या है। वैज्ञानिक अध्ययन कर रहे हैं कि पिछले दशकों में जलवायु और दूसरे कारणों से मुहाने का पानी कैसे बदला है।', ind: 'Di muara Sado, sotong ditangkap dengan covo, yaitu perangkap, dan dengan jaring. Sotong juga salah satu makanan kesukaan lumba-lumba hidung botol yang tinggal di muara itu. Pada 2023 lahir enam anak lumba-lumba, jumlah terbanyak sejak kelompok ini mulai diamati, sekitar 40 tahun lalu. Para ilmuwan meneliti bagaimana air muara berubah dalam beberapa dekade terakhir, karena iklim dan faktor lain.', ar: 'في مصب سادو يصاد الحبار بالأقفاص، وهي فخاخ، وبالشباك. والحبار أيضا من الأطعمة المفضلة لدى الدلافين قارورية الأنف التي تعيش في المصب. وفي 2023 ولدت ستة صغار، وهو أكبر عدد منذ بدأت متابعة هذه الجماعة قبل نحو 40 سنة. ويدرس العلماء كيف تغير ماء المصب في العقود الأخيرة، بسبب المناخ وعوامل أخرى.'
  }
});

// Pacote «Cultura do Arroz»: arroz_agua leva uma imagem que já existia (yoshi_nos_arrozais, com linha no CREDITOS.md); arroz_aves fica sem imagem (a imagem está «por_criar» em dados/pacotes/cultura_arroz.json).
dadosAcrescentar('enciclopedia', {
  id: 'arroz_agua',
  imagem: 'assets/ecras/yoshi_nos_arrozais.jpg',
  nivelMinimo: 9,
  titulo: { pt: 'Sem água não há arroz', en: 'No water, no rice', es: 'Sin agua no hay arroz', fr: 'Sans eau, pas de riz', de: 'Ohne Wasser kein Reis', it: 'Senz’acqua non c’è riso', uk: 'Без води немає рису', ru: 'Без воды нет риса', hi: 'पानी नहीं तो चावल नहीं', ind: 'Tanpa air tidak ada padi', ar: 'لا أرز بلا ماء' },
  texto: {
    pt: 'O arroz precisa de muita água. No Vale do Sado, os campos são regados a partir de albufeiras. Em 2022, a seca fez os produtores estimar que cerca de 2500 hectares não se poderiam cultivar. Hoje há formas de poupar: a sementeira enterrada gasta cerca de 20% menos água de rega.',
    en: 'Rice needs a lot of water. In the Sado Valley, the fields are irrigated from reservoirs. In 2022, the drought led producers to estimate that about 2,500 hectares could not be cultivated. Today there are ways to save water: buried seeding uses about 20% less irrigation water.',
    es: 'El arroz necesita mucha agua. En el Valle del Sado, los campos se riegan a partir de embalses. En 2022, la sequía hizo que los productores estimaran que unas 2500 hectáreas no se podrían cultivar. Hoy hay formas de ahorrar: la siembra enterrada gasta cerca de un 20 % menos de agua de riego.',
    fr: 'Le riz a besoin de beaucoup d’eau. Dans la vallée du Sado, les champs sont irrigués à partir de retenues. En 2022, la sécheresse a conduit les producteurs à estimer qu’environ 2500 hectares ne pourraient pas être cultivés. Aujourd’hui, il existe des moyens d’économiser : le semis enterré consomme environ 20 % d’eau d’irrigation en moins.',
    de: 'Reis braucht viel Wasser. Im Sado-Tal werden die Felder aus Stauseen bewässert. 2022 schätzten die Erzeuger wegen der Dürre, dass etwa 2500 Hektar nicht bestellt werden konnten. Heute gibt es Wege, Wasser zu sparen: Die vergrabene Aussaat braucht etwa 20 % weniger Bewässerungswasser.', it: 'Il riso ha bisogno di molta acqua. Nella Valle del Sado, i campi sono irrigati dai bacini. Nel 2022, la siccità ha portato i produttori a stimare che circa 2500 ettari non si sarebbero potuti coltivare. Oggi ci sono modi per risparmiare: la semina interrata consuma circa il 20% in meno di acqua d’irrigazione.', uk: 'Рису потрібно багато води. У долині Sado поля зрошують із водосховищ. У 2022 році через посуху виробники підрахували, що близько 2500 гектарів не вдасться засіяти. Сьогодні є способи заощадити: заглиблений посів потребує приблизно на 20% менше поливної води.', ru: 'Рису нужно много воды. В долине Саду поля поливают из водохранилищ. В 2022 году из-за засухи рисоводы подсчитали, что около 2500 гектаров засеять не получится. Сегодня есть способы сберечь воду: при заглублённом посеве на полив уходит примерно на 20% меньше воды.', hi: 'धान को बहुत पानी चाहिए। सादु घाटी में खेतों को जलाशयों से सींचा जाता है। 2022 में सूखे के कारण उत्पादकों का अनुमान था कि लगभग 2500 हेक्टेयर में खेती नहीं हो पाएगी। आज पानी बचाने के तरीक़े हैं: ज़मीन में दबाकर बुआई करने से सिंचाई का लगभग 20% कम पानी लगता है।', ind: 'Padi butuh banyak air. Di Lembah Sado, sawah diairi dari waduk. Pada 2022, kekeringan membuat para petani memperkirakan sekitar 2500 hektare tidak bisa ditanami. Sekarang ada cara untuk berhemat: menanam benih langsung di dalam tanah memakai air irigasi sekitar 20% lebih sedikit.', ar: 'يحتاج الأرز إلى ماء كثير. وفي وادي سادو تسقى الحقول من بحيرات السدود. وفي 2022 جعل الجفاف المنتجين يقدرون أن نحو 2500 هكتار لن يمكن زرعها. واليوم هناك طرق للتوفير: البذر المدفون يستهلك من ماء الري أقل بنحو 20%.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'arroz_aves',
  imagem: 'assets/ecras/aves_arrozais_sado.jpg',
  nivelMinimo: 9,
  titulo: { pt: 'As aves dos arrozais', en: 'The birds of the rice paddies', es: 'Las aves de los arrozales', fr: 'Les oiseaux des rizières', de: 'Die Vögel der Reisfelder', it: 'Gli uccelli delle risaie', uk: 'Птахи рисових полів', ru: 'Птицы рисовых полей', hi: 'धान के खेतों के पक्षी', ind: 'Burung-burung di sawah', ar: 'طيور حقول الأرز' },
  texto: {
    pt: 'Um arrozal é uma zona húmida feita pelo homem. Muitas aves aquáticas usam os arrozais como casa, porque as zonas húmidas naturais têm diminuído. Perto de Possanco, no estuário do Sado, veem-se no inverno bandos de centenas de aves, como íbis-pretas e colhereiros.',
    en: 'A rice paddy is a wetland made by people. Many waterbirds use rice paddies as a home, because natural wetlands have been shrinking. Near Possanco, in the Sado estuary, flocks of hundreds of birds can be seen in winter, such as glossy ibises and spoonbills.',
    es: 'Un arrozal es una zona húmeda creada por el ser humano. Muchas aves acuáticas usan los arrozales como casa, porque las zonas húmedas naturales han disminuido. Cerca de Possanco, en el estuario del Sado, se ven en invierno bandadas de cientos de aves, como moritos y espátulas.',
    fr: 'Une rizière est une zone humide créée par l’être humain. Beaucoup d’oiseaux aquatiques utilisent les rizières comme maison, parce que les zones humides naturelles ont diminué. Près de Possanco, dans l’estuaire du Sado, on voit en hiver des bandes de centaines d’oiseaux, comme des ibis falcinelles et des spatules.',
    de: 'Ein Reisfeld ist ein von Menschen gemachtes Feuchtgebiet. Viele Wasservögel nutzen die Reisfelder als Zuhause, weil die natürlichen Feuchtgebiete weniger geworden sind. In der Nähe von Possanco, in der Sado-Mündung, sieht man im Winter Schwärme von Hunderten Vögeln, zum Beispiel Sichler und Löffler.', it: 'Una risaia è una zona umida fatta dall’uomo. Molti uccelli acquatici usano le risaie come casa, perché le zone umide naturali sono diminuite. Vicino a Possanco, nell’estuario del Sado, d’inverno si vedono stormi di centinaia di uccelli, come i mignattai e le spatole.', uk: 'Рисове поле — це водно-болотне угіддя, створене людиною. Багато водоплавних птахів живуть на рисових полях, бо природних водно-болотних угідь стає менше. Біля Possanco, в естуарії Sado, узимку можна побачити зграї із сотень птахів, як-от коровайок і косаринів.', ru: 'Рисовое поле: это водно-болотное угодье, созданное человеком. Многие водоплавающие птицы живут на рисовых полях, потому что природных водно-болотных угодий становится меньше. Около Посанку, в эстуарии Саду, зимой можно увидеть стаи из сотен птиц, например каравайки и колпицы.', hi: 'धान का खेत इंसान की बनाई आर्द्रभूमि है। कई जलपक्षी धान के खेतों को अपना घर बनाते हैं, क्योंकि प्राकृतिक आर्द्रभूमियाँ घटती जा रही हैं। सादु के मुहाने में पुसांकु के पास सर्दियों में सैकड़ों पक्षियों के झुंड दिखते हैं, जैसे काले आइबिस और चम्मच-चोंच।', ind: 'Sawah adalah lahan basah buatan manusia. Banyak burung air menjadikan sawah sebagai rumah, karena lahan basah alami makin berkurang. Di dekat Possanco, di muara Sado, pada musim dingin terlihat kawanan ratusan burung, seperti ibis hitam dan burung paruh sendok.', ar: 'حقل الأرز أرض رطبة صنعها الإنسان. وكثير من الطيور المائية يتخذ حقول الأرز بيتا، لأن الأراضي الرطبة الطبيعية تتناقص. وقرب بوسانكو، في مصب سادو، ترى في الشتاء أسراب من مئات الطيور، مثل أبي منجل الأسود وطيور أبي ملعقة.'
  }
});

// Pacote «Cultura do Queijo de Azeitão»: azeitao_coalho leva uma imagem que já existia (estrada_amelia, com linha no CREDITOS.md). Não mexe em azeitao_queijo (nível 14).
dadosAcrescentar('enciclopedia', {
  id: 'azeitao_coalho',
  imagem: 'assets/ecras/estrada_amelia.jpg',
  nivelMinimo: 7,
  titulo: { pt: 'Como se faz o queijo de Azeitão', en: 'How Azeitão cheese is made', es: 'Cómo se hace el queso de Azeitão', fr: 'Comment on fait le fromage d’Azeitão', ptbr: 'Como se faz o queijo de Azeitão', de: 'Wie der Käse von Azeitão gemacht wird', it: 'Come si fa il formaggio di Azeitão', uk: 'Як роблять сир з Azeitão', ru: 'Как делают сыр из Азейтана', hi: 'अज़ेइताउँ का पनीर कैसे बनता है', ind: 'Cara membuat keju dari Azeitão', ar: 'كيف يصنع جبن أزيتاو' },
  texto: {
    pt: 'O queijo de Azeitão coalha com a flor de cardo, que nasce sozinha no monte. O leite é filtrado, juntam-se o cardo e o sal, e a massa é espremida para tirar o soro. Depois descansa cerca de 20 dias numa casa fresca. O queijo da Serra da Estrela também coalha com a flor deste cardo, que cresce sobretudo nas terras secas e quentes do sul do país.',
    en: 'Azeitão cheese is curdled with cardoon flower, which grows wild in the countryside. The milk is filtered, the cardoon and salt are added, and the curd is pressed to remove the whey. Then it rests for about 20 days in a cool room. Serra da Estrela cheese is also curdled with the flower of this cardoon, which grows mostly in the dry, hot lands of the south of the country.',
    es: 'El queso de Azeitão cuaja con la flor de cardo, que nace sola en el monte. La leche se filtra, se añaden el cardo y la sal, y la masa se prensa para sacar el suero. Después reposa unos 20 días en un lugar fresco. El queso de la Serra da Estrela también cuaja con la flor de este cardo, que crece sobre todo en las tierras secas y cálidas del sur del país.',
    fr: 'Le fromage d’Azeitão caille avec la fleur de chardon, qui pousse toute seule sur la colline. Le lait est filtré, on ajoute le chardon et le sel, et la pâte est pressée pour en retirer le petit-lait. Ensuite, elle repose environ 20 jours dans une pièce fraîche. Le fromage de la Serra da Estrela caille lui aussi avec la fleur de ce chardon, qui pousse surtout dans les terres sèches et chaudes du sud du pays.',
    ptbr: 'O queijo de Azeitão coalha com a flor de cardo, que nasce sozinha no monte. O leite é filtrado, juntam-se o cardo e o sal, e a massa é espremida para tirar o soro. Depois descansa cerca de 20 dias numa casa fresca. O queijo da Serra da Estrela também coalha com a flor deste cardo, que cresce sobretudo nas terras secas e quentes do sul do país.',
    de: 'Der Käse von Azeitão gerinnt mit der Distelblüte, die von allein auf dem Hügel wächst. Die Milch wird gefiltert, Distel und Salz werden dazugegeben, und die Masse wird ausgepresst, um die Molke abzulassen. Danach ruht sie etwa 20 Tage in einem kühlen Raum. Auch der Käse der Serra da Estrela gerinnt mit der Blüte dieser Distel, die vor allem in den trockenen, heißen Gegenden im Süden des Landes wächst.', it: 'Il formaggio di Azeitão si fa cagliare con il fiore di cardo, che nasce da solo sul monte. Il latte viene filtrato, si aggiungono il cardo e il sale, e la massa viene spremuta per togliere il siero. Poi riposa circa 20 giorni in un locale fresco. Anche il formaggio della Serra da Estrela si fa cagliare con il fiore di questo cardo, che cresce soprattutto nelle terre secche e calde del sud del paese.', uk: 'Сир з Azeitão згортається завдяки квітці будяка, що сама росте на пагорбах. Молоко проціджують, додають будяк і сіль, а масу віджимають, щоб вийшла сироватка. Потім сир близько 20 днів відпочиває в прохолодному приміщенні. Сир із Serra da Estrela теж згортають квіткою цього будяка, що росте здебільшого на сухих і спекотних землях півдня країни.', ru: 'Сыр из Азейтана створаживают цветком чертополоха, который сам растёт на холмах. Молоко процеживают, добавляют чертополох и соль, а массу отжимают, чтобы ушла сыворотка. Потом сыр около 20 дней отдыхает в прохладном помещении. Сыр из Серра-да-Эштрела тоже створаживают цветком этого чертополоха, который растёт в основном на сухих и жарких землях юга страны.', hi: 'अज़ेइताउँ का पनीर कार्दु के फूल से जमता है, जो पहाड़ी पर अपने-आप उगता है। दूध छाना जाता है, कार्दु और नमक मिलाए जाते हैं, और गूदे को दबाकर उसका पानी (सोरु) निकाला जाता है। फिर यह लगभग 20 दिन एक ठंडे कमरे में आराम करता है। सेरा दा एश्त्रेला का पनीर भी इसी कार्दु के फूल से जमता है, जो ज़्यादातर देश के दक्षिण की सूखी और गर्म ज़मीनों में उगता है।', ind: 'Keju dari Azeitão dikentalkan dengan bunga thistle, yang tumbuh sendiri di bukit. Susunya disaring, ditambah bunga thistle dan garam, lalu adonannya diperas untuk mengeluarkan cairannya. Setelah itu keju beristirahat sekitar 20 hari di ruangan yang sejuk. Keju dari Serra da Estrela juga dikentalkan dengan bunga thistle ini, yang tumbuh terutama di tanah kering dan panas di selatan negara ini.', ar: 'يتخثر جبن أزيتاو بمنفحة من زهرة الشوك، التي تنبت وحدها في التلال. يصفى الحليب، ويضاف الشوك والملح، وتعصر العجينة لإخراج المصل. ثم ترتاح نحو 20 يوما في مكان بارد. وجبن سيرا دا إشتريلا يتخثر أيضا بزهرة هذا الشوك، الذي ينبت غالبا في الأراضي الجافة والحارة في جنوب البلاد.'
  }
});

// Pacote «Cultura das Pinhas e do Pinhão»: pinha_tres_anos leva uma imagem que já existia (estrada_sr_albano, com linha no CREDITOS.md). Não mexe na Estrada (sr_albano).
dadosAcrescentar('enciclopedia', {
  id: 'pinha_tres_anos',
  imagem: 'assets/ecras/estrada_sr_albano.jpg',
  nivelMinimo: 8,
  titulo: { pt: 'A pinha que demora três anos', en: 'The cone that takes three years', es: 'La piña que tarda tres años', fr: 'La pomme de pin qui met trois ans', ptbr: 'A pinha que demora três anos', de: 'Der Zapfen, der drei Jahre braucht', it: 'La pigna che ci mette tre anni', uk: 'Шишка, що дозріває три роки', ru: 'Шишка, которая зреет три года', hi: 'तीन साल लेने वाला शंकु', ind: 'Buah pinus yang butuh tiga tahun', ar: 'كوز الصنوبر الذي يحتاج ثلاث سنوات' },
  texto: {
    pt: 'A pinha do pinheiro-manso demora cerca de três anos a ficar pronta e apanha-se no inverno, entre dezembro e março. Durante esse tempo pode ser atacada por pragas, como o sugador das pinhas, um inseto que surgiu em Portugal em 2010. Na campanha de 2022/23, as pinhas foram poucas, depois de vários anos quentes e secos.',
    en: 'The stone pine cone takes about three years to be ready and is harvested in winter, between December and March. During that time it can be attacked by pests, such as the western conifer seed bug, an insect that appeared in Portugal in 2010. In the 2022/23 season, there were few cones, after several hot and dry years.',
    es: 'La piña del pino piñonero tarda unos tres años en estar lista y se recoge en invierno, entre diciembre y marzo. Durante ese tiempo puede ser atacada por plagas, como la chinche de las piñas, un insecto que apareció en Portugal en 2010. En la campaña de 2022/23 hubo pocas piñas, tras varios años cálidos y secos.',
    fr: 'La pomme de pin du pin parasol met environ trois ans à être prête et se ramasse en hiver, entre décembre et mars. Pendant ce temps, elle peut être attaquée par des ravageurs, comme la punaise des pommes de pin, un insecte apparu au Portugal en 2010. Lors de la campagne 2022/23, les pommes de pin ont été peu nombreuses, après plusieurs années chaudes et sèches.',
    ptbr: 'A pinha do pinheiro-manso demora cerca de três anos para ficar pronta e se colhe no inverno, entre dezembro e março. Durante esse tempo pode ser atacada por pragas, como o sugador das pinhas, um inseto que surgiu em Portugal em 2010. Na campanha de 2022/23, as pinhas foram poucas, depois de vários anos quentes e secos.',
    de: 'Der Zapfen der Pinie braucht etwa drei Jahre, bis er reif ist, und wird im Winter zwischen Dezember und März gesammelt. In dieser Zeit können ihn Schädlinge befallen, zum Beispiel die Amerikanische Kiefernwanze, ein Insekt, das 2010 in Portugal aufgetaucht ist. In der Saison 2022/23 gab es nur wenige Zapfen, nach mehreren heißen und trockenen Jahren.', it: 'La pigna del pino domestico ci mette circa tre anni a essere pronta e si raccoglie in inverno, tra dicembre e marzo. In quel periodo può essere attaccata da parassiti, come la cimice delle pigne, un insetto comparso in Portogallo nel 2010. Nella campagna 2022/23 le pigne sono state poche, dopo diversi anni caldi e secchi.', uk: 'Шишка пінії дозріває близько трьох років, а збирають її взимку, з грудня по березень. За цей час на неї можуть напасти шкідники, як-от соснова клопиця, комаха, що з’явилася в Португалії 2010 року. У сезон 2022/23 шишок було мало після кількох спекотних і посушливих років.', ru: 'Шишка пинии созревает около трёх лет, а собирают её зимой, с декабря по март. За это время на неё могут напасть вредители, например сосновый клоп, насекомое, которое появилось в Португалии в 2010 году. В сезон 2022/23 шишек было мало после нескольких жарких и засушливых лет.', hi: 'स्टोन पाइन (चिलगोज़े वाला चीड़) का शंकु तैयार होने में लगभग तीन साल लेता है और सर्दी में, दिसंबर से मार्च के बीच, तोड़ा जाता है। इस दौरान उस पर कीड़े हमला कर सकते हैं, जैसे शंकु का रस चूसने वाला एक कीड़ा, जो 2010 में पुर्तगाल में दिखा। 2022/23 के मौसम में, कई गर्म और सूखे सालों के बाद, शंकु कम हुए।', ind: 'Buah pinus payung butuh sekitar tiga tahun sampai siap dan dipetik di musim dingin, antara Desember dan Maret. Selama waktu itu buahnya bisa diserang hama, seperti kepik pengisap buah pinus, serangga yang muncul di Portugal pada 2010. Pada musim 2022/23, buah pinusnya sedikit, setelah beberapa tahun yang panas dan kering.', ar: 'يحتاج كوز الصنوبر الثمري نحو ثلاث سنوات لينضج، ويجمع في الشتاء، بين ديسمبر ومارس. وفي تلك المدة قد تهاجمه الآفات، مثل حشرة ماصة الأكواز، التي ظهرت في البرتغال سنة 2010. وفي موسم 2022/23 كانت الأكواز قليلة، بعد سنوات عدة حارة وجافة.'
  }
});

// Pacote «Castanhas»: souto leva a imagem souto_castanheiros.jpg (feita, ver dados/pacotes/castanhas.json).
dadosAcrescentar('enciclopedia', {
  id: 'souto',
  imagem: 'assets/ecras/souto_castanheiros.jpg',
  nivelMinimo: 8,
  titulo: { pt: 'O souto', en: 'The souto', es: 'El souto', fr: 'Le souto', de: 'Der Souto', it: 'Il souto', uk: 'Каштановий гай', ru: 'Каштановая роща', hi: 'सोतु', ind: 'Souto', ar: 'السوتو' },
  texto: {
    pt: 'Souto é um pomar de castanheiros, alguns com mais de cem anos. O castanheiro floresce em junho e julho; no outono, os ouriços (as cápsulas espinhosas onde crescem as castanhas) abrem-se e caem. A apanha vai de outubro a novembro, mesmo a tempo do São Martinho. Antes de a batata chegar, a castanha era a base da alimentação de muita gente, sobretudo no Norte. Hoje há quatro castanhas com Denominação de Origem Protegida: Terra Fria e Padrela, em Trás-os-Montes; Soutos da Lapa, entre Viseu e a Guarda; e Marvão-Portalegre, no Alto Alentejo. As variedades têm nomes bonitos: Longal, Martaínha, Judia, Colarinha. O YoshiCat jura que o Fygmo II não distingue uma Longal de uma Martaínha. Para ele, todas têm o mesmo destino: o assador.',
    en: "A souto is a chestnut orchard, with some trees more than a hundred years old. The chestnut tree flowers in June and July; in autumn, the burrs (the spiny husks where chestnuts grow) open and fall. The harvest runs from October to November, just in time for St. Martin's Day. Before the potato arrived, the chestnut was the staple food of many people, especially in the north. Today there are four chestnuts with Protected Designation of Origin: Terra Fria and Padrela, in Trás-os-Montes; Soutos da Lapa, between Viseu and Guarda; and Marvão-Portalegre, in the Alto Alentejo. The varieties have beautiful names: Longal, Martaínha, Judia, Colarinha. YoshiCat swears that Fygmo II cannot tell a Longal from a Martaínha. To him, they all have the same destiny: the roaster.",
    es: 'El souto es un castañar, un huerto de castaños, algunos con más de cien años. El castaño florece en junio y julio; en otoño, los erizos (las cápsulas espinosas donde crecen las castañas) se abren y caen. La recogida va de octubre a noviembre, justo a tiempo para San Martín. Antes de que llegara la patata, la castaña era la base de la alimentación de mucha gente, sobre todo en el norte. Hoy hay cuatro castañas con Denominación de Origen Protegida: Terra Fria y Padrela, en Trás-os-Montes; Soutos da Lapa, entre Viseu y Guarda; y Marvão-Portalegre, en el Alto Alentejo. Las variedades tienen nombres bonitos: Longal, Martaínha, Judia, Colarinha. El YoshiCat jura que el Fygmo II no distingue una Longal de una Martaínha. Para él, todas tienen el mismo destino: el asador.',
    fr: 'Un souto est un verger de châtaigniers, dont certains ont plus de cent ans. Le châtaignier fleurit en juin et juillet ; en automne, les bogues (les enveloppes épineuses où poussent les châtaignes) s’ouvrent et tombent. La cueillette va d’octobre à novembre, juste à temps pour la Saint-Martin. Avant l’arrivée de la pomme de terre, la châtaigne était la base de l’alimentation de beaucoup de gens, surtout dans le Nord. Aujourd’hui, il y a quatre châtaignes avec Appellation d’Origine Protégée : Terra Fria et Padrela, à Trás-os-Montes ; Soutos da Lapa, entre Viseu et Guarda ; et Marvão-Portalegre, dans le Haut-Alentejo. Les variétés ont de jolis noms : Longal, Martaínha, Judia, Colarinha. YoshiCat jure que Fygmo II ne distingue pas une Longal d’une Martaínha. Pour lui, toutes ont le même destin : le gril.',
    de: 'Ein Souto ist ein Hain aus Kastanienbäumen, manche über hundert Jahre alt. Die Kastanie blüht im Juni und Juli; im Herbst öffnen sich die Igel (die stacheligen Hüllen, in denen die Kastanien wachsen) und fallen ab. Die Ernte dauert von Oktober bis November, genau rechtzeitig zum Martinstag. Bevor die Kartoffel kam, waren Kastanien die Grundnahrung vieler Menschen, vor allem im Norden. Heute gibt es vier Kastanien mit geschützter Ursprungsbezeichnung: Terra Fria und Padrela in Trás-os-Montes, Soutos da Lapa zwischen Viseu und Guarda und Marvão-Portalegre im Alto Alentejo. Die Sorten haben schöne Namen: Longal, Martaínha, Judia, Colarinha. YoshiCat schwört, dass Fygmo II eine Longal nicht von einer Martaínha unterscheiden kann. Für ihn haben alle dasselbe Schicksal: den Röster.', it: 'Il souto è un frutteto di castagni, alcuni con più di cent’anni. Il castagno fiorisce a giugno e luglio; in autunno i ricci (gli involucri spinosi dove crescono le castagne) si aprono e cadono. La raccolta va da ottobre a novembre, proprio in tempo per San Martino. Prima che arrivasse la patata, la castagna era la base dell’alimentazione di molta gente, soprattutto al Nord. Oggi ci sono quattro castagne con Denominazione di Origine Protetta: Terra Fria e Padrela, a Trás-os-Montes; Soutos da Lapa, tra Viseu e Guarda; e Marvão-Portalegre, nell’Alto Alentejo. Le varietà hanno nomi bellissimi: Longal, Martaínha, Judia, Colarinha. YoshiCat giura che Fygmo II non distingue una Longal da una Martaínha. Per lui, tutte hanno lo stesso destino: il fuoco delle caldarroste.', uk: 'Souto — це каштановий гай, де деяким деревам понад сто років. Каштан цвіте в червні й липні; восени колючі оболонки, у яких ростуть каштани, розкриваються й падають. Збір триває з жовтня до листопада, якраз до Дня святого Мартина. Доки не прийшла картопля, каштани були основою харчування багатьох людей, особливо на Півночі. Сьогодні є чотири каштани із Захищеним найменуванням за походженням: Terra Fria і Padrela в Trás-os-Montes; Soutos da Lapa, між Viseu і Guarda; і Marvão-Portalegre в Alto Alentejo. Сорти мають гарні назви: Longal, Martaínha, Judia, Colarinha. YoshiCat клянеться, що Fygmo II не відрізнить Longal від Martaínha. Для нього в усіх одна доля: жаровня.', ru: 'Это каштановый сад, где некоторым деревьям больше ста лет. Каштан цветёт в июне и июле; осенью колючие оболочки, в которых растут каштаны, раскрываются и падают. Сбор идёт с октября до ноября, как раз ко Дню святого Мартина. Пока не пришёл картофель, каштаны были основой питания многих людей, особенно на Севере. Сегодня есть четыре каштана с защищённым наименованием по происхождению: Терра-Фрия и Падрела в Траз-уш-Монтеш; Соутуш-да-Лапа, между Визеу и Гуардой; и Марван-Порталегре в Алту-Алентежу. У сортов красивые названия: Лонгал, Мартаинья, Жудия, Коларинья. YoshiCat клянётся, что Fygmo II не отличит Лонгал от Мартаиньи. Для него у всех одна судьба: жаровня.', hi: 'सोतु शाहबलूत के पेड़ों का बाग़ है, जिनमें से कुछ सौ साल से ज़्यादा पुराने हैं। शाहबलूत का पेड़ जून और जुलाई में फूलता है; पतझड़ में ओरीसुश (काँटेदार खोल, जिनमें शाहबलूत बढ़ते हैं) खुलकर गिर जाते हैं। तुड़ाई अक्टूबर से नवंबर तक चलती है, ठीक साउँ मार्तिन्यु के समय पर। आलू आने से पहले शाहबलूत बहुत से लोगों का, ख़ासकर उत्तर में, मुख्य भोजन था। आज चार शाहबलूत संरक्षित उत्पत्ति पदनाम वाले हैं: त्राज़-उश-मोंतिश में तेर्रा फ़्रिया और पाद्रेला; वीज़ेउ और गुआर्दा के बीच सोतुश दा लापा; और आल्तु आलेंतेज़ु में मार्वाउँ-पोर्तालेग्र। क़िस्मों के नाम सुंदर हैं: लोंगाल, मार्ताइन्या, ज़ुदिया, कोलारिन्या। YoshiCat क़सम खाता है कि Fygmo II लोंगाल और मार्ताइन्या में फ़र्क़ नहीं कर पाता। उसके लिए सबकी एक ही मंज़िल है: अँगीठी।', ind: 'Souto adalah kebun pohon kastanye, sebagian berumur lebih dari seratus tahun. Pohon kastanye berbunga pada Juni dan Juli; di musim gugur, kulit berduri (kapsul berduri tempat kastanye tumbuh) membuka dan jatuh. Panennya dari Oktober sampai November, tepat pada waktunya untuk Hari Santo Martinus. Sebelum kentang datang, kastanye adalah makanan pokok banyak orang, terutama di Utara. Sekarang ada empat kastanye dengan Denominasi Asal yang Dilindungi: Terra Fria dan Padrela, di Trás-os-Montes; Soutos da Lapa, antara Viseu dan Guarda; dan Marvão-Portalegre, di Alto Alentejo. Varietasnya punya nama yang indah: Longal, Martaínha, Judia, Colarinha. YoshiCat bersumpah Fygmo II tidak bisa membedakan Longal dari Martaínha. Baginya, semuanya bernasib sama: masuk ke pemanggang.', ar: 'السوتو بستان من أشجار الكستناء، بعضها عمره أكثر من مئة سنة. تزهر شجرة الكستناء في يونيو ويوليو؛ وفي الخريف تنفتح الأغلفة الشائكة (التي تنمو فيها الكستناء) وتسقط. ويمتد الجمع من أكتوبر إلى نوفمبر، في الوقت المناسب تماما لعيد ساو مارتينيو. وقبل وصول البطاطا كانت الكستناء أساس غذاء كثير من الناس، خصوصا في الشمال. واليوم هناك أربعة أنواع من الكستناء بتسمية منشأ محمية: تيرا فريا وبادريلا، في ترازوش مونتيش؛ وسوتوش دا لابا، بين فيزيو وغواردا؛ وماراو-بورتاليغري، في ألتو ألينتيجو. وللأصناف أسماء جميلة: لونغال، مارتاينيا، جوديا، كولارينيا. ويقسم YoshiCat أن Fygmo II لا يفرق بين لونغال ومارتاينيا. فكلها عنده لها المصير نفسه: المشواة.'
  }
});

// Pacote «feira_santiago» (parte 2 de 2: a festa «santiago», em js/festas.js, abre esta entrada ao entrar); a imagem é a santiago_festa.jpg, a mesma do menu da festa.
dadosAcrescentar('enciclopedia', {
  id: 'feira_santiago',
  imagem: 'assets/ecras/santiago_festa.jpg',
  nivelMinimo: 7,
  titulo: { pt: "A Feira de Sant'Iago", en: "The Sant'Iago Fair", es: "La Feria de Sant'Iago", fr: "La Foire de Sant’Iago", de: 'Der Jahrmarkt von Sant’Iago', it: 'La Fiera di Sant’Iago', uk: 'Ярмарок Sant’Iago', ru: 'Ярмарка Сантьягу', hi: 'सांतियागु मेला', ind: 'Pekan Raya Sant’Iago', ar: 'سوق سانتياغو' },
  texto: {
    pt: "A Feira de Sant'Iago nasceu por alvará régio de 9 de julho de 1582, depois de os procuradores de Setúbal a pedirem às Cortes, reunidas em Tomar. Repete-se de verão em verão e hoje faz-se no Parque Sant'Iago, nas Manteigadas, com feirantes, artesanato, produtores da região, diversões e concertos. Em 2026 durou 11 dias, de 23 de julho a 2 de agosto, e as datas mudam de ano para ano. Tem mais de 400 anos e é uma das maiores feiras do Sul do país. O YoshiCat diz que o Fygmo II já a conhece de cor: sabe onde ficam todas as bancas de comida.",
    en: "The Sant'Iago Fair was created by a royal alvará of 9 July 1582, after the representatives of Setúbal asked the Cortes, meeting in Tomar, for it. It comes back every summer and today it is held in Parque Sant'Iago, in Manteigadas, with stallholders, crafts, local producers, rides and concerts. In 2026 it lasted 11 days, from 23 July to 2 August, and the dates change from year to year. It is more than 400 years old and is one of the biggest fairs in the south of the country. YoshiCat says that Fygmo II already knows it by heart: he knows where all the food stalls are.",
    es: "La Feria de Sant'Iago nació por un alvará real de 9 de julio de 1582, después de que los procuradores de Setúbal la pidieran a las Cortes, reunidas en Tomar. Se repite de verano en verano y hoy se celebra en el Parque Sant'Iago, en Manteigadas, con feriantes, artesanía, productores de la región, atracciones y conciertos. En 2026 duró 11 días, del 23 de julio al 2 de agosto, y las fechas cambian de un año a otro. Tiene más de 400 años y es una de las mayores ferias del sur del país. El YoshiCat dice que el Fygmo II ya la conoce de memoria: sabe dónde están todos los puestos de comida.",
    fr: "La Foire de Sant’Iago est née d’un alvará royal du 9 juillet 1582, après que les procureurs de Setúbal l’ont demandée aux Cortes, réunies à Tomar. Elle revient d’été en été et se tient aujourd’hui au Parc Sant’Iago, aux Manteigadas, avec des forains, de l’artisanat, des producteurs de la région, des attractions et des concerts. En 2026, elle a duré 11 jours, du 23 juillet au 2 août, et les dates changent d’une année à l’autre. Elle a plus de 400 ans et c’est l’une des plus grandes foires du Sud du pays. YoshiCat dit que Fygmo II la connaît déjà par cœur : il sait où se trouvent tous les stands de nourriture.",
    de: 'Der Jahrmarkt von Sant’Iago entstand durch einen königlichen Erlass vom 9. Juli 1582, nachdem die Abgesandten von Setúbal ihn bei den Cortes erbeten hatten, die in Tomar tagten. Er kehrt jeden Sommer wieder und findet heute im Parque Sant’Iago in den Manteigadas statt, mit Schaustellern, Kunsthandwerk, Erzeugern aus der Region, Fahrgeschäften und Konzerten. 2026 dauerte er 11 Tage, vom 23. Juli bis zum 2. August, und die Termine ändern sich von Jahr zu Jahr. Er ist über 400 Jahre alt und einer der größten Jahrmärkte im Süden des Landes. YoshiCat sagt, Fygmo II kenne ihn schon auswendig: Er weiß, wo alle Essensstände sind.', it: 'La Fiera di Sant’Iago nacque per alvará regio del 9 luglio 1582, dopo che i procuratori di Setúbal la chiesero alle Cortes, riunite a Tomar. Si ripete di estate in estate e oggi si tiene nel Parco Sant’Iago, alle Manteigadas, con ambulanti, artigianato, produttori della regione, giostre e concerti. Nel 2026 è durata 11 giorni, dal 23 luglio al 2 agosto, e le date cambiano di anno in anno. Ha più di 400 anni ed è una delle più grandi fiere del Sud del paese. YoshiCat dice che Fygmo II la conosce già a memoria: sa dove sono tutti i banchi del cibo.', uk: 'Ярмарок Sant’Iago з’явився завдяки alvará régio від 9 липня 1582 року, після того як представники Setúbal попросили про нього Кортеси, що зібралися в Tomar. Він повторюється щоліта, а сьогодні відбувається в парку Sant’Iago, у районі Manteigadas, із торговцями, ремеслами, місцевими виробниками, розвагами й концертами. У 2026 році він тривав 11 днів, з 23 липня до 2 серпня, а дати щороку змінюються. Йому понад 400 років, і це один із найбільших ярмарків Півдня країни. YoshiCat каже, що Fygmo II знає його напам’ять: знає, де стоять усі ятки з їжею.', ru: 'Ярмарка Сантьягу появилась по алвара режиу от 9 июля 1582 года, после того как представители Сетубала попросили о ней Кортесы, собравшиеся в Томаре. Она повторяется каждое лето, а сегодня проходит в парке Сантьягу, в районе Мантейгадаш, с торговцами, ремёслами, местными производителями, развлечениями и концертами. В 2026 году она длилась 11 дней, с 23 июля по 2 августа, а даты меняются из года в год. Ей больше 400 лет, и это одна из самых больших ярмарок Юга страны. YoshiCat говорит, что Fygmo II знает её наизусть: знает, где стоят все прилавки с едой.', hi: 'सांतियागु मेला 9 जुलाई 1582 के आलवारा रेज़िउ (राजा के आदेश) से शुरू हुआ, जब सेतुबाल के प्रतिनिधियों ने तोमार में जुटी राज-सभा से इसकी माँग की। यह हर गर्मी में लगता है और आज मंतेइगादाश में सांतियागु पार्क में होता है, जिसमें मेले वाले दुकानदार, हस्तशिल्प, इलाक़े के उत्पादक, झूले और संगीत-कार्यक्रम होते हैं। 2026 में यह 11 दिन चला, 23 जुलाई से 2 अगस्त तक, और तारीख़ें हर साल बदलती हैं। यह 400 साल से ज़्यादा पुराना है और देश के दक्षिण के सबसे बड़े मेलों में से एक है। YoshiCat कहता है कि Fygmo II इसे ज़ुबानी जानता है: खाने के सारे स्टॉल कहाँ हैं, उसे सब पता है।', ind: 'Pekan Raya Sant’Iago lahir lewat alvará régio tertanggal 9 Juli 1582, setelah para wakil Setúbal memintanya kepada Cortes, yang bersidang di Tomar. Pekan raya ini diulang dari musim panas ke musim panas dan sekarang diadakan di Parque Sant’Iago, di Manteigadas, dengan para pedagang, kerajinan tangan, produsen dari daerah itu, wahana permainan, dan konser. Pada 2026 berlangsung 11 hari, dari 23 Juli sampai 2 Agustus, dan tanggalnya berubah dari tahun ke tahun. Umurnya lebih dari 400 tahun dan termasuk pekan raya terbesar di Selatan negara ini. YoshiCat bilang Fygmo II sudah hafal di luar kepala: dia tahu letak semua lapak makanan.', ar: 'نشأ سوق سانتياغو بألفارا ريجيو مؤرخ في 9 يوليو 1582، بعد أن طلبه وكلاء سيتوبال من مجلس الكورتيش المجتمع في تومار. ويتكرر من صيف إلى صيف، ويقام اليوم في منتزه سانتياغو، في حي مانتيغاداش، مع الباعة والحرف اليدوية ومنتجي المنطقة والألعاب والحفلات الموسيقية. وفي 2026 دام 11 يوما، من 23 يوليو إلى 2 أغسطس، والتواريخ تتغير من سنة إلى أخرى. وعمره أكثر من 400 سنة، وهو من أكبر الأسواق في جنوب البلاد. ويقول YoshiCat إن Fygmo II يعرفه عن ظهر قلب: يعرف أين كل أكشاك الطعام.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'moinho_mare_mourisca',
  imagem: 'assets/ecras/moinho_mare_a.jpg',
  nivelMinimo: 10,
  titulo: { pt: 'O Moinho de Maré da Mourisca', en: 'The Mourisca Tide Mill', es: 'El Molino de Mareas de la Mourisca', fr: 'Le Moulin à marée de la Mourisca', de: 'Die Gezeitenmühle von Mourisca', it: 'Il Mulino a Marea della Mourisca', uk: 'Припливний млин Mourisca', ru: 'Приливная мельница Моуришка', hi: 'मोरिश्का की ज्वार-चक्की', ind: 'Kincir Pasang Mourisca', ar: 'طاحونة المد في موريسكا' },
  texto: {
    pt: 'O Moinho de Maré da Mourisca é um dos quatro moinhos de maré conhecidos no estuário do Sado, na Herdade da Mourisca, no concelho de Setúbal. Possivelmente data do século XVII e tem cerca de 280 m²: ali funcionavam ao mesmo tempo 8 mós, que moíam cereal para fazer farinha. Está ao lado de um grande tanque que enche com a maré. Com a maré cheia, fecha-se a comporta e, depois, solta-se a água represada, que move as mós. Trabalhou até aos anos 60, foi recuperado em 1995 pelo Instituto da Conservação da Natureza (hoje ICNF) e hoje é gerido pela Câmara Municipal de Setúbal.',
    en: 'The Mourisca Tide Mill is one of the four tide mills known on the Sado estuary, at the Herdade da Mourisca, in the municipality of Setúbal. It possibly dates from the 17th century and has an area of about 280 m²: 8 millstones worked there at the same time, grinding grain to make flour. It stands beside a large tank that fills with the tide. At high tide the sluice gate is closed and, later, the water that was held back is released, and it turns the millstones. It worked until the 1960s, was restored in 1995 by the Nature Conservation Institute (today the ICNF) and is now run by the Setúbal Municipal Council.',
    es: 'El Molino de Mareas de la Mourisca es uno de los cuatro molinos de mareas conocidos en el estuario del Sado, en la Herdade da Mourisca, en el municipio de Setúbal. Posiblemente data del siglo XVII y tiene unos 280 m²: allí funcionaban a la vez 8 piedras de molino, que molían cereal para hacer harina. Está junto a un gran tanque que se llena con la marea. Con la marea alta se cierra la compuerta y, después, se suelta el agua represada, que mueve las piedras de molino. Trabajó hasta los años 60, fue recuperado en 1995 por el Instituto de Conservación de la Naturaleza (hoy el ICNF) y hoy lo gestiona el Ayuntamiento de Setúbal.',
    fr: 'Le Moulin à marée de la Mourisca est l’un des quatre moulins à marée connus dans l’estuaire du Sado, dans la Herdade da Mourisca, dans la commune de Setúbal. Il date possiblement du XVIIe siècle et fait environ 280 m² : 8 meules y fonctionnaient en même temps, et moulaient des céréales pour faire de la farine. Il se trouve à côté d’un grand bassin que la marée remplit. À marée haute, on ferme la vanne puis on lâche l’eau retenue, qui fait tourner les meules. Il a fonctionné jusqu’aux années 60, a été restauré en 1995 par l’Institut de conservation de la nature (aujourd’hui l’ICNF) et est aujourd’hui géré par la mairie de Setúbal.',
    de: 'Die Gezeitenmühle von Mourisca ist eine von vier bekannten Gezeitenmühlen in der Sado-Mündung, auf dem Landgut Herdade da Mourisca im Landkreis Setúbal. Sie stammt wahrscheinlich aus dem 17. Jahrhundert und hat etwa 280 m²: Dort arbeiteten gleichzeitig 8 Mühlsteine, die Getreide zu Mehl mahlten. Sie liegt neben einem großen Becken, das sich mit der Flut füllt. Bei Flut wird das Schleusentor geschlossen, und später lässt man das aufgestaute Wasser los, das die Mühlsteine antreibt. Sie war bis in die 1960er Jahre in Betrieb, wurde 1995 vom Institut für Naturschutz (heute ICNF) wiederhergestellt und wird heute von der Stadtverwaltung von Setúbal betrieben.', it: 'Il Mulino a Marea della Mourisca è uno dei quattro mulini a marea conosciuti nell’estuario del Sado, nella Herdade da Mourisca, nel comune di Setúbal. Risale forse al XVII secolo e misura circa 280 m²: lì lavoravano contemporaneamente 8 macine, che macinavano il cereale per fare la farina. Si trova accanto a un grande bacino che si riempie con la marea. Con la marea alta si chiude la chiusa e, dopo, si lascia andare l’acqua trattenuta, che muove le macine. Ha lavorato fino agli anni 60, è stato recuperato nel 1995 dall’Istituto per la Conservazione della Natura (oggi ICNF) e oggi è gestito dal Comune di Setúbal.', uk: 'Припливний млин Mourisca — один із чотирьох відомих припливних млинів в естуарії Sado, у маєтку Herdade da Mourisca, в окрузі Setúbal. Імовірно, він походить із XVII століття й має близько 280 м²: там одночасно працювали 8 жорен, що мололи зерно на борошно. Він стоїть поруч із великим ставком, який наповнюється під час припливу. Коли приплив найвищий, шлюз закривають, а потім випускають затриману воду, і вона крутить жорна. Млин працював до 60-х років, у 1995 році його відновив Інститут охорони природи (нині ICNF), а сьогодні ним опікується муніципалітет Setúbal.', ru: 'Приливная мельница Моуришка: одна из четырёх известных приливных мельниц в эстуарии Саду, в поместье Эрдаде-да-Моуришка, в муниципалитете Сетубал. Вероятно, она построена в XVII веке, и её площадь около 280 м²: там одновременно работали 8 жерновов, которые мололи зерно в муку. Она стоит рядом с большим прудом, который наполняется во время прилива. В самый высокий прилив закрывают шлюз, а потом выпускают задержанную воду, и она вращает жернова. Мельница работала до 60-х годов, в 1995 году её восстановил Институт охраны природы (сегодня это Институт охраны природы и лесов), а сегодня ею управляет муниципалитет Сетубала.', hi: 'मोरिश्का की ज्वार-चक्की सादु के मुहाने में जानी-मानी चार ज्वार-चक्कियों में से एक है, सेतुबाल नगरपालिका के इलाक़े में, मोरिश्का एस्टेट पर। शायद यह XVII सदी की है और लगभग 280 वर्ग मीटर की है: वहाँ एक साथ 8 चक्कियाँ चलती थीं, जो आटे के लिए अनाज पीसती थीं। यह एक बड़े हौज़ के बगल में है जो ज्वार से भर जाता है। ज्वार पूरा होने पर जल-फाटक बंद किया जाता है, और फिर रुका हुआ पानी छोड़ा जाता है, जो चक्कियाँ घुमाता है। यह 60 के दशक तक चली, 1995 में पुर्तगाल के प्रकृति संरक्षण संस्थान (आज का प्रकृति और वन संरक्षण संस्थान) ने इसे फिर से ठीक किया, और आज सेतुबाल नगरपालिका इसे चलाती है।', ind: 'Kincir Pasang Mourisca adalah salah satu dari empat kincir pasang yang dikenal di muara Sado, di Herdade da Mourisca, di wilayah Setúbal. Kemungkinan berasal dari abad XVII dan luasnya sekitar 280 m²: di sana 8 batu gilingan bekerja bersamaan, menggiling biji-bijian menjadi tepung. Letaknya di samping kolam besar yang terisi saat air pasang. Saat pasang naik, pintu air ditutup, lalu air yang tertahan dilepas dan menggerakkan batu-batu gilingan. Kincir ini bekerja sampai tahun 60-an, dipulihkan pada 1995 oleh Institut Konservasi Alam (sekarang ICNF), dan sekarang dikelola oleh Câmara Municipal de Setúbal.', ar: 'طاحونة المد في موريسكا واحدة من أربع طواحين مد معروفة في مصب سادو، في ضيعة موريسكا، في بلدية سيتوبال. وربما تعود إلى القرن XVII، ومساحتها نحو 280 م²: كانت تعمل فيها في وقت واحد 8 أحجار رحى تطحن الحبوب لصنع الطحين. وهي بجانب حوض كبير يمتلئ مع المد. وحين يكون المد عاليا تغلق البوابة، ثم يطلق الماء المحجوز فيحرك أحجار الرحى. وعملت حتى سنوات 60 من القرن الماضي، ورممها سنة 1995 معهد حماية الطبيعة (معهد ICNF اليوم)، وتديرها اليوم بلدية سيتوبال.'
  }
});

// Nível 11, "Moscatel da Arrábida": as 3 histórias que o capítulo 11 (dados/capitulos.js) pede. Só a arrabida_biosfera leva imagem (arrabida_colina.jpg, que já existia como foto da história do nível 11); as outras duas, sem imagem.
dadosAcrescentar('enciclopedia', {
  id: 'arrabida_biosfera',
  imagem: 'assets/ecras/arrabida_colina.jpg',
  nivelMinimo: 11,
  titulo: { pt: 'A Arrábida, Reserva da Biosfera', en: 'The Arrábida, a Biosphere Reserve', es: 'La Arrábida, Reserva de la Biosfera', fr: 'L’Arrábida, Réserve de biosphère', de: 'Die Arrábida, Biosphärenreservat', it: 'L’Arrábida, Riserva della Biosfera', uk: 'Arrábida, біосферний заповідник', ru: 'Аррабида, биосферный заповедник', hi: 'अराबिदा, जैवमंडल संरक्षित क्षेत्र', ind: 'Arrábida, Cagar Biosfer', ar: 'أرابيدا، محمية للمحيط الحيوي' },
  texto: {
    pt: 'A 27 de setembro de 2025, a UNESCO reconheceu a Arrábida como Reserva da Biosfera, a 13.ª de Portugal. O pedido foi feito pelos municípios de Setúbal, Palmela e Sesimbra, com o ICNF.',
    en: "On 27 September 2025, UNESCO recognised the Arrábida as a Biosphere Reserve, the 13th in Portugal. The application was made by the municipalities of Setúbal, Palmela and Sesimbra, together with the ICNF (Portugal's nature conservation institute).",
    es: 'El 27 de septiembre de 2025, la UNESCO reconoció la Arrábida como Reserva de la Biosfera, la 13.ª de Portugal. La candidatura la presentaron los municipios de Setúbal, Palmela y Sesimbra, junto con el ICNF (el instituto de conservación de la naturaleza de Portugal).',
    fr: 'Le 27 septembre 2025, l’UNESCO a reconnu l’Arrábida comme Réserve de biosphère, la 13e du Portugal. La demande a été faite par les communes de Setúbal, Palmela et Sesimbra, avec l’ICNF.',
    de: 'Am 27. September 2025 hat die UNESCO die Arrábida als Biosphärenreservat anerkannt, das 13. in Portugal. Den Antrag stellten die Gemeinden Setúbal, Palmela und Sesimbra zusammen mit dem ICNF.', it: 'Il 27 settembre 2025, l’UNESCO ha riconosciuto l’Arrábida come Riserva della Biosfera, la 13.ª del Portogallo. La richiesta è stata fatta dai comuni di Setúbal, Palmela e Sesimbra, con l’ICNF.', uk: '27 вересня 2025 року ЮНЕСКО визнало Arrábida біосферним заповідником, 13-м у Португалії. Заявку подали муніципалітети Setúbal, Palmela і Sesimbra разом з ICNF.', ru: '27 сентября 2025 года ЮНЕСКО признала Аррабиду биосферным заповедником, 13-м в Португалии. Заявку подали муниципалитеты Сетубал, Палмела и Сезимбра вместе с Институтом охраны природы и лесов.', hi: '27 सितंबर 2025 को यूनेस्को ने अराबिदा को जैवमंडल संरक्षित क्षेत्र माना, पुर्तगाल का 13वाँ। यह माँग सेतुबाल, पालमेला और सेज़िंब्रा नगरपालिकाओं ने, प्रकृति और वन संरक्षण संस्थान के साथ, की थी।', ind: 'Pada 27 September 2025, UNESCO mengakui Arrábida sebagai Cagar Biosfer, yang ke-13 di Portugal. Permohonannya diajukan oleh kota Setúbal, Palmela, dan Sesimbra, bersama ICNF.', ar: 'في 27 سبتمبر 2025 اعترفت اليونسكو بأرابيدا محمية للمحيط الحيوي، وهي المحمية رقم 13 في البرتغال. وقد قدمت الطلب بلديات سيتوبال وبالميلا وسيزيمبرا، مع معهد ICNF.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'arrabida_plantas',
  nivelMinimo: 11,
  titulo: { pt: 'Um Jardim de 1400 Plantas', en: 'A Garden of 1,400 Plants', es: 'Un Jardín de 1400 Plantas', fr: 'Un Jardin de 1400 Plantes', de: 'Ein Garten mit 1400 Pflanzen', it: 'Un Giardino di 1400 Piante', uk: 'Сад із 1400 Рослин', ru: 'Сад из 1400 растений', hi: '1400 पौधों का बग़ीचा', ind: 'Taman dengan 1400 Tanaman', ar: 'حديقة من 1400 نبتة' },
  texto: {
    pt: 'Na Arrábida vivem mais de 1400 espécies de plantas, cerca de 40% da flora de Portugal. Setenta delas são raras ou endémicas.',
    en: "Over 1,400 plant species live in the Arrábida, about 40% of Portugal's flora. Seventy of them are rare or endemic.",
    es: 'En la Arrábida viven más de 1400 especies de plantas, cerca del 40% de la flora de Portugal. Setenta de ellas son raras o endémicas.',
    fr: 'Dans l’Arrábida vivent plus de 1400 espèces de plantes, environ 40 % de la flore du Portugal. Soixante-dix d’entre elles sont rares ou endémiques.',
    de: 'In der Arrábida leben über 1400 Pflanzenarten, etwa 40 % der Flora Portugals. Siebzig davon sind selten oder nur hier zu Hause.', it: 'Nell’Arrábida vivono più di 1400 specie di piante, circa il 40% della flora del Portogallo. Settanta di esse sono rare o endemiche.', uk: 'В Arrábida росте понад 1400 видів рослин, близько 40% флори Португалії. Сімдесят із них рідкісні або ендемічні.', ru: 'В Аррабиде растут больше 1400 видов растений, около 40% флоры Португалии. Семьдесят из них редкие или эндемичные.', hi: 'अराबिदा में पौधों की 1400 से ज़्यादा प्रजातियाँ हैं, पुर्तगाल की वनस्पतियों का लगभग 40%। इनमें से सत्तर दुर्लभ हैं या सिर्फ़ यहीं पाई जाती हैं।', ind: 'Di Arrábida hidup lebih dari 1400 spesies tanaman, sekitar 40% flora Portugal. Tujuh puluh di antaranya langka atau endemik.', ar: 'في أرابيدا يعيش أكثر من 1400 نوع من النباتات، أي نحو 40% من نباتات البرتغال. وسبعون منها نادرة أو مستوطنة.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'arrabida_mar',
  nivelMinimo: 11,
  titulo: { pt: 'Da Serra ao Mar', en: 'From the Mountains to the Sea', es: 'De la Sierra al Mar', fr: 'De la Montagne à la Mer', de: 'Von den Bergen zum Meer', it: 'Dalla Serra al Mare', uk: 'Від Гір до Моря', ru: 'От гор до моря', hi: 'पर्वत से समुद्र तक', ind: 'Dari Pegunungan ke Laut', ar: 'من الجبل إلى البحر' },
  texto: {
    pt: 'A Reserva da Biosfera da Arrábida junta a serra e o mar: cerca de 200 espécies de vertebrados e mais de 2000 espécies marinhas. A pesca artesanal, a oliveira e o Moscatel de Setúbal fazem parte desta paisagem.',
    en: 'The Arrábida Biosphere Reserve brings together mountains and sea: about 200 vertebrate species and over 2,000 marine species. Artisanal fishing, the olive tree and Moscatel de Setúbal are part of this landscape.',
    es: 'La Reserva de la Biosfera de la Arrábida une sierra y mar: unas 200 especies de vertebrados y más de 2000 especies marinas. La pesca artesanal, el olivo y el Moscatel de Setúbal forman parte de este paisaje.',
    fr: 'La réserve de biosphère de l’Arrábida réunit la montagne et la mer : environ 200 espèces de vertébrés et plus de 2000 espèces marines. La pêche artisanale, l’olivier et le Moscatel de Setúbal font partie de ce paysage.',
    de: 'Das Biosphärenreservat Arrábida verbindet Gebirge und Meer: etwa 200 Wirbeltierarten und über 2000 Meeresarten. Die Fischerei von Hand, der Olivenbaum und der Moscatel de Setúbal gehören zu dieser Landschaft.', it: 'La Riserva della Biosfera dell’Arrábida unisce la serra e il mare: circa 200 specie di vertebrati e più di 2000 specie marine. La pesca artigianale, l’olivo e il Moscatel di Setúbal fanno parte di questo paesaggio.', uk: 'Біосферний заповідник Arrábida поєднує гори й море: близько 200 видів хребетних і понад 2000 морських видів. Кустарне рибальство, оливкові дерева й Moscatel de Setúbal — частина цього краєвиду.', ru: 'Биосферный заповедник Аррабида объединяет горы и море: здесь около 200 видов позвоночных и больше 2000 морских видов. Ремесленное рыболовство, олива и сетубальский мускат тоже часть этого пейзажа.', hi: 'अराबिदा का जैवमंडल संरक्षित क्षेत्र पर्वत और समुद्र को जोड़ता है: रीढ़धारी जीवों की लगभग 200 प्रजातियाँ और समुद्री जीवों की 2000 से ज़्यादा प्रजातियाँ। पारंपरिक मछली पकड़ना, जैतून का पेड़ और सेतुबाल का मुश्कातेल इस दृश्य का हिस्सा हैं।', ind: 'Cagar Biosfer Arrábida menyatukan pegunungan dan laut: sekitar 200 spesies hewan bertulang belakang dan lebih dari 2000 spesies laut. Perikanan tradisional, pohon zaitun, dan Moscatel de Setúbal adalah bagian dari pemandangan ini.', ar: 'تجمع محمية المحيط الحيوي في أرابيدا الجبل والبحر: نحو 200 نوع من الفقاريات وأكثر من 2000 نوع بحري. والصيد الحرفي وشجرة الزيتون وموسكاتيل سيتوبال جزء من هذا المنظر.'
  }
});

// Nível 12, «Moscatel do Sado»: as 3 histórias que o capítulo 12 (dados/capitulos.js) pede. Sem imagem.
dadosAcrescentar('enciclopedia', {
  id: 'sado_reserva',
  imagem: 'assets/ecras/sado_estuario.jpg',
  nivelMinimo: 12,
  titulo: { pt: 'Uma Reserva Entre o Rio e o Mar', en: 'A Reserve Between River and Sea', es: 'Una Reserva Entre el Río y el Mar', fr: 'Une Réserve entre le Fleuve et la Mer', de: 'Ein Reservat zwischen Fluss und Meer', it: 'Una Riserva tra il Fiume e il Mare', uk: 'Заповідник між Річкою й Морем', ru: 'Заповедник между рекой и морем', hi: 'नदी और समुद्र के बीच एक संरक्षित क्षेत्र', ind: 'Cagar Alam di Antara Sungai dan Laut', ar: 'محمية بين النهر والبحر' },
  texto: {
    pt: 'A Reserva Natural do Estuário do Sado foi criada em 1980. A 8 de maio de 1996, foi reconhecida como zona húmida de importância internacional (Ramsar).',
    en: 'The Sado Estuary Nature Reserve was created in 1980. On 8 May 1996, it was recognised as a wetland of international importance (Ramsar).',
    es: 'La Reserva Natural del Estuario del Sado se creó en 1980. El 8 de mayo de 1996 fue reconocida como humedal de importancia internacional (Ramsar).',
    fr: 'La Réserve naturelle de l’estuaire du Sado a été créée en 1980. Le 8 mai 1996, elle a été reconnue comme zone humide d’importance internationale (Ramsar).',
    de: 'Das Naturreservat der Sado-Mündung wurde 1980 geschaffen. Am 8. Mai 1996 wurde es als Feuchtgebiet von internationaler Bedeutung (Ramsar) anerkannt.', it: 'La Riserva Naturale dell’Estuario del Sado fu creata nel 1980. L’8 maggio 1996 è stata riconosciuta come zona umida di importanza internazionale (Ramsar).', uk: 'Природний заповідник естуарію Sado створено 1980 року. 8 травня 1996 року його визнано водно-болотним угіддям міжнародного значення (Ramsar).', ru: 'Природный заповедник эстуария Саду создали в 1980 году. 8 мая 1996 года его признали водно-болотным угодьем международного значения (Рамсарская конвенция).', hi: 'सादु मुहाना प्राकृतिक संरक्षित क्षेत्र 1980 में बना। 8 मई 1996 को इसे अंतरराष्ट्रीय महत्व की आर्द्रभूमि (रामसर) माना गया।', ind: 'Cagar Alam Muara Sado dibentuk pada 1980. Pada 8 Mei 1996, kawasan ini diakui sebagai lahan basah yang penting secara internasional (Ramsar).', ar: 'أنشئت محمية مصب سادو الطبيعية سنة 1980. وفي 8 مايو 1996 اعترف بها أرضا رطبة ذات أهمية دولية (رامسار).'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'sado_golfinhos',
  imagem: 'assets/ecras/golfinhos_sado.jpg',
  nivelMinimo: 12,
  titulo: { pt: 'Os Golfinhos do Sado', en: 'The Dolphins of the Sado', es: 'Los Delfines del Sado', fr: 'Les Dauphins du Sado', de: 'Die Delfine des Sado', it: 'I Delfini del Sado', uk: 'Дельфіни Sado', ru: 'Дельфины Саду', hi: 'सादु की डॉल्फ़िनें', ind: 'Lumba-Lumba di Sado', ar: 'دلافين سادو' },
  texto: {
    pt: 'No estuário vive uma comunidade residente de golfinhos-roazes, que ali fica todo o ano. É acompanhada por cientistas desde pelo menos 1981.',
    en: 'A resident community of bottlenose dolphins lives in the estuary all year round. Scientists have followed it since at least 1981.',
    es: 'En el estuario vive una comunidad residente de delfines mulares, que permanece allí todo el año. Los científicos la siguen desde al menos 1981.',
    fr: 'Dans l’estuaire vit une communauté résidente de grands dauphins, qui y reste toute l’année. Elle est suivie par des scientifiques depuis au moins 1981.',
    de: 'In der Mündung lebt eine Gemeinschaft von Großen Tümmlern, die das ganze Jahr dort bleibt. Sie wird seit mindestens 1981 von Forschern begleitet.', it: 'Nell’estuario vive una comunità residente di tursiopi, che ci resta tutto l’anno. È seguita dagli scienziati da almeno il 1981.', uk: 'В естуарії живе осіла спільнота дельфінів-афалін, що лишається там цілий рік. Науковці спостерігають за нею щонайменше з 1981 року.', ru: 'В эстуарии живёт постоянная группа крупных дельфинов, которая остаётся здесь круглый год. Учёные наблюдают за ней по крайней мере с 1981 года.', hi: 'मुहाने में बॉटलनोज़ डॉल्फ़िनों का एक स्थायी समुदाय रहता है, जो साल भर वहीं रहता है। कम से कम 1981 से वैज्ञानिक इस पर नज़र रख रहे हैं।', ind: 'Di muara ini tinggal sekelompok lumba-lumba hidung botol yang menetap di sana sepanjang tahun. Mereka diamati para ilmuwan paling tidak sejak 1981.', ar: 'في المصب تعيش جماعة مقيمة من الدلافين قارورية الأنف، تبقى هناك طوال السنة. ويتابعها العلماء منذ 1981 على الأقل.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'sado_troia',
  nivelMinimo: 12,
  titulo: { pt: 'O Peixe Salgado de Tróia', en: 'The Salted Fish of Tróia', es: 'El Pescado Salado de Tróia', fr: 'Le Poisson Salé de Tróia', de: 'Der gesalzene Fisch von Tróia', it: 'Il Pesce Salato di Tróia', uk: 'Солона Риба з Tróia', ru: 'Солёная рыба Трои', hi: 'त्रोया की नमकीन मछली', ind: 'Ikan Asin dari Tróia', ar: 'السمك المملح في ترويا' },
  texto: {
    pt: 'Em Tróia, mesmo em frente a Setúbal, os romanos preparavam peixe salgado e garum, um molho de peixe. O local foi ocupado até ao século VI.',
    en: 'At Tróia, right across from Setúbal, the Romans prepared salted fish and garum, a fish sauce. The site was occupied until the 6th century.',
    es: 'En Tróia, justo frente a Setúbal, los romanos preparaban pescado salado y garum, una salsa de pescado. El lugar estuvo ocupado hasta el siglo VI.',
    fr: 'À Tróia, juste en face de Setúbal, les Romains préparaient du poisson salé et du garum, une sauce de poisson. Le site a été occupé jusqu’au VIe siècle.',
    de: 'In Tróia, direkt gegenüber von Setúbal, stellten die Römer gesalzenen Fisch und Garum her, eine Fischsauce. Der Ort war bis ins 6. Jahrhundert besiedelt.', it: 'A Tróia, proprio di fronte a Setúbal, i romani preparavano pesce salato e garum, una salsa di pesce. Il luogo fu occupato fino al VI secolo.', uk: 'У Tróia, просто навпроти Setúbal, римляни готували солону рибу й garum, рибний соус. Люди жили там аж до VI століття.', ru: 'В Трое, прямо напротив Сетубала, римляне солили рыбу и готовили гарум, рыбный соус. Здесь жили до VI века.', hi: 'सेतुबाल के ठीक सामने त्रोया में रोमन नमकीन मछली और गारुम, यानी मछली की चटनी, बनाते थे। यह जगह VI सदी तक बसी रही।', ind: 'Di Tróia, tepat di seberang Setúbal, orang Romawi mengolah ikan asin dan garum, sejenis saus ikan. Tempat itu dihuni sampai abad VI.', ar: 'في ترويا، قبالة سيتوبال تماما، كان الرومان يعدون السمك المملح والغاروم، وهو صلصة سمك. وظل المكان مأهولا حتى القرن VI.'
  }
});

// Nível 13, «Moscatel de Palmela»: as 3 histórias que o capítulo 13 (dados/capitulos.js) pede. Sem imagem.
dadosAcrescentar('enciclopedia', {
  id: 'palmela_castelo',
  imagem: 'assets/ecras/palmela_castelo.jpg',
  nivelMinimo: 13,
  titulo: { pt: 'O Castelo de Palmela', en: 'Palmela Castle', es: 'El Castillo de Palmela', fr: 'Le Château de Palmela', de: 'Die Burg von Palmela', it: 'Il Castello di Palmela', uk: 'Замок Palmela', ru: 'Замок Палмелы', hi: 'पालमेला का क़िला', ind: 'Kastel Palmela', ar: 'قلعة بالميلا' },
  texto: {
    pt: 'O castelo de Palmela foi tomado aos mouros no século XII e entregue depois à Ordem de Santiago. O antigo convento é hoje uma pousada.',
    en: 'Palmela castle was taken from the Moors in the 12th century and later given to the Order of Santiago. The old convent is now an inn.',
    es: 'El castillo de Palmela fue tomado a los moros en el siglo XII y entregado después a la Orden de Santiago. El antiguo convento es hoy una posada.',
    fr: 'Le château de Palmela a été pris aux Maures au XIIe siècle puis confié à l’ordre de Santiago. L’ancien couvent est aujourd’hui une pousada.',
    de: 'Die Burg von Palmela wurde im 12. Jahrhundert den Mauren abgenommen und danach dem Santiago-Orden übergeben. Das alte Kloster ist heute eine Pousada.', it: 'Il castello di Palmela fu strappato ai mori nel XII secolo e affidato poi all’Ordine di Sant’Iago. L’antico convento è oggi una pousada.', uk: 'Замок Palmela відвоювали в маврів у XII столітті, а потім передали Ордену Сантьяго. Колишній монастир сьогодні — pousada.', ru: 'Замок Палмелы отвоевали у мавров в XII веке, а потом передали Ордену Сантьягу. Бывший монастырь сегодня стал поузадой.', hi: 'पालमेला का क़िला XII सदी में मूरों से जीता गया और बाद में सांतियागु के धर्मसंघ को सौंप दिया गया। पुराना मठ आज एक पोज़ादा है।', ind: 'Kastel Palmela direbut dari bangsa Moor pada abad XII lalu diserahkan kepada Ordo Santiago. Bekas biaranya sekarang menjadi pousada.', ar: 'استعيدت قلعة بالميلا من المور في القرن XII، ثم سلمت إلى رهبنة سانتياغو. والدير القديم صار اليوم بوزادا.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'palmela_capelo',
  nivelMinimo: 13,
  titulo: { pt: 'Hermenegildo Capelo', en: 'Hermenegildo Capelo', es: 'Hermenegildo Capelo', fr: 'Hermenegildo Capelo', de: 'Hermenegildo Capelo', it: 'Hermenegildo Capelo', uk: 'Hermenegildo Capelo', ru: 'Эрменежилду Капелу', hi: 'एरमेनेज़िल्दु कापेलु', ind: 'Hermenegildo Capelo', ar: 'هيرمينيجيلدو كابيلو' },
  texto: {
    pt: 'Hermenegildo Capelo nasceu em Palmela, em 1841. Foi explorador e, com Roberto Ivens, atravessou África de Angola a Moçambique.',
    en: 'Hermenegildo Capelo was born in Palmela in 1841. He was an explorer and, with Roberto Ivens, crossed Africa from Angola to Mozambique.',
    es: 'Hermenegildo Capelo nació en Palmela en 1841. Fue explorador y, con Roberto Ivens, atravesó África de Angola a Mozambique.',
    fr: 'Hermenegildo Capelo est né à Palmela, en 1841. Il fut explorateur et, avec Roberto Ivens, il a traversé l’Afrique de l’Angola au Mozambique.',
    de: 'Hermenegildo Capelo wurde 1841 in Palmela geboren. Er war Entdecker und durchquerte mit Roberto Ivens Afrika von Angola bis Mosambik.', it: 'Hermenegildo Capelo nacque a Palmela, nel 1841. Fu esploratore e, con Roberto Ivens, attraversò l’Africa dall’Angola al Mozambico.', uk: 'Hermenegildo Capelo народився в Palmela 1841 року. Він був мандрівником-дослідником і разом із Roberto Ivens перетнув Африку від Анголи до Мозамбіку.', ru: 'Эрменежилду Капелу родился в Палмеле в 1841 году. Он был исследователем и вместе с Роберту Ивенсом пересёк Африку от Анголы до Мозамбика.', hi: 'एरमेनेज़िल्दु कापेलु 1841 में पालमेला में पैदा हुए। वे खोजी यात्री थे और रोबर्तु ईवेंश के साथ उन्होंने अंगोला से मोज़ांबिक तक अफ़्रीका पार किया।', ind: 'Hermenegildo Capelo lahir di Palmela pada 1841. Dia seorang penjelajah dan, bersama Roberto Ivens, menyeberangi Afrika dari Angola sampai Mozambik.', ar: 'ولد هيرمينيجيلدو كابيلو في بالميلا سنة 1841. كان مستكشفا، وعبر مع روبرتو إيفنش أفريقيا من أنغولا إلى موزمبيق.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'palmela_castelao',
  nivelMinimo: 13,
  titulo: { pt: 'O Castelão de Palmela', en: 'The Castelão of Palmela', es: 'El Castelão de Palmela', fr: 'Le Castelão de Palmela', de: 'Der Castelão von Palmela', it: 'Il Castelão di Palmela', uk: 'Castelão з Palmela', ru: 'Каштелан из Палмелы', hi: 'पालमेला की काश्तेलाउँ', ind: 'Castelão dari Palmela', ar: 'كاستيلاو بالميلا' },
  texto: {
    pt: 'Os vinhos tintos da DOC Palmela, reconhecida em 2009, levam pelo menos 67% de uva Castelão.',
    en: 'Red wines of the Palmela DOC, recognised in 2009, contain at least 67% Castelão grapes.',
    es: 'Los vinos tintos de la DOC Palmela, reconocida en 2009, llevan al menos un 67% de uva Castelão.',
    fr: 'Les vins rouges de l’AOC Palmela, reconnue en 2009, contiennent au moins 67 % de raisin Castelão.',
    de: 'Die Rotweine der DOC Palmela, die 2009 anerkannt wurde, enthalten mindestens 67 % Castelão-Trauben.', it: 'I vini rossi della DOC Palmela, riconosciuta nel 2009, contengono almeno il 67% di uva Castelão.', uk: 'Червоні вина DOC Palmela, визнаної 2009 року, містять щонайменше 67% винограду Castelão.', ru: 'Красные вина с наименованием DOC Палмела, признанным в 2009 году, содержат не меньше 67% винограда Каштелан.', hi: 'पालमेला DOC की लाल वाइनों में, जिसे 2009 में मान्यता मिली, कम से कम 67% काश्तेलाउँ अंगूर होता है।', ind: 'Anggur merah DOC Palmela, yang diakui pada 2009, paling sedikit mengandung 67% buah anggur Castelão.', ar: 'أنواع النبيذ الأحمر من تسمية DOC بالميلا، المعترف بها سنة 2009، فيها 67% على الأقل من عنب كاستيلاو.'
  }
});

// Nível 13, 4.ª entrada: Festa das Vindimas de Palmela (fora do capítulo 13, que continua a pedir só as 3 de Palmela): abre ao entrar na festa «vindimas» (js/festas.js); a imagem é a vindimas_palmela_festa.jpg, a mesma do menu da festa.
dadosAcrescentar('enciclopedia', {
  id: 'festa_vindimas_palmela',
  imagem: 'assets/ecras/vindimas_palmela_festa.jpg',
  nivelMinimo: 13,
  titulo: { pt: 'A Festa das Vindimas de Palmela', en: 'The Palmela Harvest Festival', es: 'La Fiesta de las Vendimias de Palmela', fr: 'La Fête des Vendanges de Palmela', de: 'Das Weinlesefest von Palmela', it: 'La Festa della Vendemmia di Palmela', uk: 'Свято збору винограду в Palmela', ru: 'Праздник сбора винограда в Палмеле', hi: 'पालमेला का अंगूर-तुड़ाई त्योहार', ind: 'Pesta Panen Anggur Palmela', ar: 'عيد القطاف في بالميلا' },
  texto: {
    pt: 'A Festa das Vindimas de Palmela realiza-se no início de setembro e inclui cortejos, espetáculos e arraial. Fazem parte da tradição a bênção do primeiro mosto e a eleição da Rainha das Vindimas. A Dona Lurdes, vindimadora de Palmela, diz que o primeiro copo de mosto novo sabe sempre melhor.',
    en: 'The Palmela Harvest Festival takes place in early September and includes parades, shows and a street party. The blessing of the first must and the election of the Harvest Queen are part of the tradition. Dona Lurdes, a grape picker from Palmela, says the first glass of new must always tastes the best.',
    es: 'La Fiesta de las Vendimias de Palmela se celebra a principios de septiembre e incluye desfiles, espectáculos y arraial. Forman parte de la tradición la bendición del primer mosto y la elección de la Reina de las Vendimias. Dona Lurdes, vendimiadora de Palmela, dice que el primer vaso de mosto nuevo siempre sabe mejor.',
    fr: 'La Fête des Vendanges de Palmela a lieu début septembre et comprend des cortèges, des spectacles et un arraial. La bénédiction du premier moût et l’élection de la Reine des Vendanges font partie de la tradition. Mme Lurdes, vendangeuse de Palmela, dit que le premier verre de moût nouveau a toujours meilleur goût.',
    de: 'Das Weinlesefest von Palmela findet Anfang September statt und umfasst Umzüge, Aufführungen und ein Dorffest. Zur Tradition gehören der Segen für den ersten Most und die Wahl der Weinkönigin. Dona Lurdes, eine Weinleserin aus Palmela, sagt, das erste Glas frischer Most schmecke immer am besten.', it: 'La Festa della Vendemmia di Palmela si tiene all’inizio di settembre e comprende cortei, spettacoli e arraial. Fanno parte della tradizione la benedizione del primo mosto e l’elezione della Regina della Vendemmia. Dona Lurdes, vendemmiatrice di Palmela, dice che il primo bicchiere di mosto nuovo ha sempre un sapore migliore.', uk: 'Свято збору винограду в Palmela відбувається на початку вересня і включає ходи, вистави й Arraial. До традиції належать благословення першого сусла й обрання Королеви збору винограду. Пані Лурдеш, збирачка винограду з Palmela, каже, що перша склянка молодого сусла завжди найсмачніша.', ru: 'Праздник сбора винограда в Палмеле проходит в начале сентября: здесь шествия, представления и арраял. По традиции благословляют первое сусло и выбирают Королеву сбора винограда. Сеньора Лурдеш, сборщица винограда из Палмелы, говорит, что первый бокал свежего сусла всегда вкуснее всех.', hi: 'पालमेला का अंगूर-तुड़ाई त्योहार सितंबर की शुरुआत में होता है और इसमें शोभायात्राएँ, कार्यक्रम और अराइयाल होते हैं। पहले अंगूर-रस को आशीर्वाद देना और अंगूर-तुड़ाई की रानी का चुनाव इसकी परंपरा का हिस्सा हैं। पालमेला की अंगूर तोड़ने वाली दोना लूर्दिश कहती हैं कि नए अंगूर-रस का पहला गिलास हमेशा सबसे अच्छा लगता है।', ind: 'Pesta Panen Anggur Palmela diadakan pada awal September dan berisi arak-arakan, pertunjukan, dan Arraial. Yang termasuk tradisinya adalah pemberkatan sari anggur pertama dan pemilihan Ratu Panen Anggur. Bu Lurdes, pemetik anggur dari Palmela, bilang gelas pertama sari anggur baru selalu terasa paling nikmat.', ar: 'يقام عيد القطاف في بالميلا في بداية سبتمبر، وفيه مواكب وعروض وأرايال. ومن التقاليد مباركة أول عصير وانتخاب ملكة القطاف. وتقول السيدة لورديش، قاطفة العنب من بالميلا، إن أول كأس من العصير الجديد ألذ دائما.'
  }
});

// Nível 14, «Moscatel de Azeitão»: as 3 histórias que o capítulo 14 (dados/capitulos.js) pede. Sem imagem.
dadosAcrescentar('enciclopedia', {
  id: 'azeitao_queijo',
  imagem: 'assets/ecras/azeitao_vila.jpg',
  nivelMinimo: 14,
  titulo: { pt: 'O Queijo de Azeitão', en: 'Azeitão Cheese', es: 'El Queso de Azeitão', fr: 'Le Fromage d’Azeitão', de: 'Der Käse von Azeitão', it: 'Il Formaggio di Azeitão', uk: 'Сир з Azeitão', ru: 'Сыр из Азейтана', hi: 'अज़ेइताउँ का पनीर', ind: 'Keju dari Azeitão', ar: 'جبن أزيتاو' },
  texto: {
    pt: 'O Queijo de Azeitão é feito com leite de ovelha em Palmela, Sesimbra e Setúbal. Tem pasta mole e amanteigada e é DOP, ou seja, tem nome protegido.',
    en: "Azeitão Cheese is made with sheep's milk in Palmela, Sesimbra and Setúbal. It has a soft, buttery paste and is a PDO, which means its name is protected.",
    es: 'El Queso de Azeitão se hace con leche de oveja en Palmela, Sesimbra y Setúbal. Tiene pasta blanda y mantecosa y es DOP, es decir, su nombre está protegido.',
    fr: 'Le Fromage d’Azeitão est fait avec du lait de brebis à Palmela, Sesimbra et Setúbal. Sa pâte est molle et onctueuse et il est AOP, c’est-à-dire que son nom est protégé.',
    de: 'Der Käse von Azeitão wird aus Schafsmilch in Palmela, Sesimbra und Setúbal gemacht. Er hat einen weichen, butterigen Teig und ist DOP, das heißt, sein Name ist geschützt.', it: 'Il Formaggio di Azeitão si fa con latte di pecora a Palmela, Sesimbra e Setúbal. Ha la pasta molle e burrosa ed è DOP, cioè ha un nome protetto.', uk: 'Сир з Azeitão роблять з овечого молока в Palmela, Sesimbra і Setúbal. У нього м’яка масляниста текстура, і він має статус DOP, тобто захищену назву.', ru: 'Сыр из Азейтана делают из овечьего молока в Палмеле, Сезимбре и Сетубале. Он мягкий и маслянистый, и у него есть DOP, то есть защищённое название.', hi: 'अज़ेइताउँ का पनीर पालमेला, सेज़िंब्रा और सेतुबाल में भेड़ के दूध से बनता है। यह नरम और मक्खन जैसा होता है और DOP है, यानी इसका नाम सुरक्षित है।', ind: 'Keju dari Azeitão dibuat dari susu domba di Palmela, Sesimbra, dan Setúbal. Teksturnya lunak dan lembut seperti mentega, dan berstatus DOP, artinya namanya dilindungi.', ar: 'يصنع جبن أزيتاو من حليب النعاج في بالميلا وسيزيمبرا وسيتوبال. عجينته طرية زبدية، وهو DOP، أي أن اسمه محمي.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'azeitao_adega',
  nivelMinimo: 14,
  titulo: { pt: 'Uma Adega de 1834', en: 'A Cellar from 1834', es: 'Una Bodega de 1834', fr: 'Un Chai de 1834', de: 'Eine Kellerei von 1834', it: 'Una Cantina del 1834', uk: 'Винарня 1834 року', ru: 'Винодельня 1834 года', hi: '1834 का एक वाइन-घर', ind: 'Kilang Anggur dari 1834', ar: 'بيت نبيذ من سنة 1834' },
  texto: {
    pt: 'Em Vila Nogueira de Azeitão, a casa José Maria da Fonseca foi fundada em 1834. Nas suas adegas ainda descansam moscatéis com mais de cem anos.',
    en: 'In Vila Nogueira de Azeitão, the house of José Maria da Fonseca was founded in 1834. In its cellars, Moscatel wines over a hundred years old still rest.',
    es: 'En Vila Nogueira de Azeitão, la casa José Maria da Fonseca se fundó en 1834. En sus bodegas todavía reposan moscateles de más de cien años.',
    fr: 'À Vila Nogueira de Azeitão, la maison José Maria da Fonseca a été fondée en 1834. Dans ses chais reposent encore des moscatels de plus de cent ans.',
    de: 'In Vila Nogueira de Azeitão wurde das Haus José Maria da Fonseca 1834 gegründet. In seinen Kellereien ruhen noch immer Moscatels, die über hundert Jahre alt sind.', it: 'A Vila Nogueira de Azeitão, la casa José Maria da Fonseca fu fondata nel 1834. Nelle sue cantine riposano ancora moscatel con più di cent’anni.', uk: 'У Vila Nogueira de Azeitão дім José Maria da Fonseca засновано 1834 року. У його винарнях досі відпочивають Moscatel, яким понад сто років.', ru: 'В Вила-Ногейра-де-Азейтан винодельню Жозе Мария да Фонсека основали в 1834 году. В её погребах до сих пор отдыхают мускаты, которым больше ста лет.', hi: 'वीला नोगेइरा दि अज़ेइताउँ में ज़ुज़े मरीया दा फ़ोंसेका वाइन-घर 1834 में बना। उसके तहख़ानों में आज भी सौ साल से पुराने मुश्कातेल आराम करते हैं।', ind: 'Di Vila Nogueira de Azeitão, rumah anggur José Maria da Fonseca didirikan pada 1834. Di kilang-kilang anggurnya masih beristirahat Moscatel yang berumur lebih dari seratus tahun.', ar: 'في فيلا نوغيرا دي أزيتاو تأسس بيت جوزيه ماريا دا فونسيكا سنة 1834. وفي أقبيته ما زالت ترتاح أنواع من الموسكاتيل عمرها أكثر من مئة سنة.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'azeitao_palacio',
  nivelMinimo: 14,
  titulo: { pt: 'O Palácio dos Duques de Aveiro', en: 'The Palace of the Dukes of Aveiro', es: 'El Palacio de los Duques de Aveiro', fr: 'Le Palais des Ducs d’Aveiro', de: 'Der Palast der Herzöge von Aveiro', it: 'Il Palazzo dei Duchi di Aveiro', uk: 'Палац герцогів Aveiro', ru: 'Дворец герцогов Авейру', hi: 'आवेइरु के ड्यूकों का महल', ind: 'Istana Para Adipati Aveiro', ar: 'قصر دوقات أفيرو' },
  texto: {
    pt: 'Em Vila Nogueira de Azeitão fica o Palácio dos Duques de Aveiro. É um palácio renascentista, no chamado estilo chão português.',
    en: 'In Vila Nogueira de Azeitão stands the Palace of the Dukes of Aveiro. It is a Renaissance palace, in the so-called "plain Portuguese" style.',
    es: 'En Vila Nogueira de Azeitão se encuentra el Palacio de los Duques de Aveiro. Es un palacio renacentista, en el llamado estilo llano portugués («estilo chão»).',
    fr: 'À Vila Nogueira de Azeitão se trouve le Palais des Ducs d’Aveiro. C’est un palais de la Renaissance, dans le style appelé chão português.',
    de: 'In Vila Nogueira de Azeitão steht der Palast der Herzöge von Aveiro. Es ist ein Renaissancepalast im sogenannten «estilo chão», dem schlichten portugiesischen Stil.', it: 'A Vila Nogueira de Azeitão si trova il Palazzo dei Duchi di Aveiro. È un palazzo rinascimentale, nel cosiddetto stile chão português.', uk: 'У Vila Nogueira de Azeitão стоїть палац герцогів Aveiro. Це ренесансний палац у так званому простому португальському стилі.', ru: 'В Вила-Ногейра-де-Азейтан стоит Дворец герцогов Авейру. Это дворец эпохи Возрождения, в так называемом простом португальском стиле.', hi: 'वीला नोगेइरा दि अज़ेइताउँ में आवेइरु के ड्यूकों का महल है। यह पुनर्जागरण काल का महल है, उस शैली में जिसे सादी पुर्तगाली शैली कहते हैं।', ind: 'Di Vila Nogueira de Azeitão berdiri Istana Para Adipati Aveiro. Istana ini bergaya Renaisans, dalam gaya yang disebut gaya polos Portugis.', ar: 'في فيلا نوغيرا دي أزيتاو يقع قصر دوقات أفيرو. إنه قصر من عصر النهضة، على ما يسمى الطراز البرتغالي البسيط.'
  }
});

// Pacote «Torta de Azeitão» (nível 14): a 4.ª entrada do nível 14, com imagem (a mesma da ação «Mesa de Azeitão», na Estrada). Fora do capítulo 14, que continua a pedir as 3 de Azeitão.
dadosAcrescentar('enciclopedia', {
  id: 'torta_azeitao_doce',
  imagem: 'assets/ecras/mesa_azeitao.jpg',
  nivelMinimo: 14,
  titulo: { pt: 'A Torta de Azeitão', en: 'The Azeitão Roll Cake', es: 'La Torta de Azeitão', fr: 'La Torta d’Azeitão', de: 'Die Torta de Azeitão', it: 'La Torta di Azeitão', uk: 'Торт з Azeitão', ru: 'Торта из Азейтана', hi: 'अज़ेइताउँ का रोल केक', ind: 'Torta dari Azeitão', ar: 'تورتا أزيتاو' },
  texto: {
    pt: 'A Torta de Azeitão é um bolo enrolado de massa fina de ovos, recheado com doce de ovos, e sabe a limão e a canela. A sua origem remonta ao fim do século XIX e deve-se a Manuel Rodrigues, o «Cego». A pastelaria O Cego, em Azeitão, vende as tortas originais desde 1901.',
    en: 'The Torta de Azeitão is a rolled cake made of thin egg batter, filled with doce de ovos (a sweet egg filling), and it tastes of lemon and cinnamon. Its origin goes back to the end of the 19th century, at the hands of Manuel Rodrigues, known as "O Cego". The pastry shop O Cego, in Azeitão, has sold the original tortas since 1901.',
    es: 'La Torta de Azeitão es un bizcocho enrollado de masa fina de huevos, relleno de dulce de huevos, y sabe a limón y a canela. Su origen se remonta a finales del siglo XIX y se debe a Manuel Rodrigues, el «Cego». La pastelería O Cego, en Azeitão, vende las tortas originales desde 1901.',
    fr: 'La Torta d’Azeitão est un gâteau roulé en fine pâte d’œufs, garni de doce de ovos (une crème sucrée aux œufs), et elle a un goût de citron et de cannelle. Son origine remonte à la fin du XIXe siècle et on la doit à Manuel Rodrigues, le « Cego ». La pâtisserie O Cego, à Azeitão, vend les tortas originales depuis 1901.',
    de: 'Die Torta de Azeitão ist ein aufgerollter Kuchen aus dünnem Eierteig, mit süßer Eiercreme gefüllt, und schmeckt nach Zitrone und Zimt. Ihr Ursprung reicht bis ans Ende des 19. Jahrhunderts zurück und geht auf Manuel Rodrigues zurück, den «Blinden». Die Konditorei O Cego in Azeitão verkauft die Original-Tortas seit 1901.', it: 'La Torta di Azeitão è un rotolo di sottile pasta all’uovo, farcito con crema d’uovo, che sa di limone e di cannella. Le sue origini risalgono alla fine del XIX secolo e si devono a Manuel Rodrigues, detto «il Cieco». La pasticceria O Cego, ad Azeitão, vende le torte originali dal 1901.', uk: 'Торт з Azeitão — це рулет із тонкого яєчного тіста з начинкою з яєчного крему, зі смаком лимона й кориці. Його походження сягає кінця XIX століття, і завдячує він Manuel Rodrigues, на прізвисько «Сліпий». Кондитерська O Cego в Azeitão продає оригінальні торти з 1901 року.', ru: 'Торта из Азейтана: рулет из тонкого яичного теста с яичным кремом, со вкусом лимона и корицы. Она появилась в конце XIX века благодаря Мануэлу Родригешу по прозвищу «Слепой». Кондитерская О Сегу в Азейтане продаёт настоящие торты с 1901 года.', hi: 'अज़ेइताउँ का रोल केक अंडों की पतली परत से बना लपेटा हुआ केक है, जिसमें अंडे की मीठी भरावन होती है, और इसमें नींबू और दालचीनी का स्वाद आता है। इसकी शुरुआत XIX सदी के आख़िर में हुई और इसका श्रेय मानुएल रोद्रीगिश को जाता है, जिन्हें «सेगु» कहते थे। अज़ेइताउँ की पेस्ट्री-दुकान उ सेगु 1901 से असली रोल केक बेचती है।', ind: 'Torta dari Azeitão adalah bolu gulung dari adonan telur yang tipis, berisi selai telur, dengan rasa lemon dan kayu manis. Asal-usulnya dari akhir abad XIX dan berkat Manuel Rodrigues, si «Cego». Toko kue O Cego, di Azeitão, menjual torta aslinya sejak 1901.', ar: 'تورتا أزيتاو كعكة ملفوفة من عجينة رقيقة بالبيض، محشوة بحلوى البيض، بطعم الليمون والقرفة. يعود أصلها إلى أواخر القرن XIX، وتنسب إلى مانويل رودريغيش، «الأعمى». ويبيع محل الحلويات أو سيغو في أزيتاو التورتا الأصلية منذ 1901.'
  }
});

// Nível 15, «Moscatel de Sesimbra»: as 3 histórias que o capítulo 15 (dados/capitulos.js) pede. Sem imagem.
dadosAcrescentar('enciclopedia', {
  id: 'sesimbra_castelo',
  nivelMinimo: 15,
  titulo: { pt: 'Castelo de Sesimbra', en: 'Sesimbra Castle', es: 'Castillo de Sesimbra', fr: 'Château de Sesimbra', de: 'Burg von Sesimbra', it: 'Castello di Sesimbra', uk: 'Замок Sesimbra', ru: 'Замок Сезимбры', hi: 'सेज़िंब्रा का क़िला', ind: 'Kastel Sesimbra', ar: 'قلعة سيزيمبرا' },
  texto: {
    pt: 'O Castelo de Sesimbra é uma fortificação de origem islâmica, conquistada em 1165 por D. Afonso Henriques e entregue mais tarde à Ordem de Santiago.',
    en: 'Sesimbra Castle is a fortress of Islamic origin, taken in 1165 by Afonso Henriques and later handed over to the Order of Santiago.',
    es: 'El Castillo de Sesimbra es una fortaleza de origen islámico, conquistada en 1165 por Afonso Henriques y entregada más tarde a la Orden de Santiago.',
    fr: 'Le château de Sesimbra est une fortification d’origine islamique, conquise en 1165 par D. Afonso Henriques et confiée plus tard à l’ordre de Santiago.',
    de: 'Die Burg von Sesimbra ist eine Festung islamischen Ursprungs, 1165 von D. Afonso Henriques erobert und später dem Santiago-Orden übergeben.', it: 'Il Castello di Sesimbra è una fortificazione di origine islamica, conquistata nel 1165 da re Afonso Henriques e affidata più tardi all’Ordine di Sant’Iago.', uk: 'Замок Sesimbra є фортецею ісламського походження, яку 1165 року завоював король Afonso Henriques і згодом передав Ордену Сантьяго.', ru: 'Замок Сезимбры является крепостью исламского происхождения, которую в 1165 году завоевал король Афонсу Энрикеш, а позже передали Ордену Сантьягу.', hi: 'सेज़िंब्रा का क़िला इस्लामी मूल का है, जिसे 1165 में राजा अफ़ोंसु एनरीकिश ने जीता और बाद में सांतियागु के धर्मसंघ को सौंपा।', ind: 'Kastel Sesimbra adalah benteng yang berasal dari masa Islam, direbut pada 1165 oleh D. Afonso Henriques dan kemudian diserahkan kepada Ordo Santiago.', ar: 'قلعة سيزيمبرا حصن من أصل إسلامي، استولى عليه الملك أفونسو هنريكيش سنة 1165، ثم سلم لاحقا إلى رهبنة سانتياغو.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'sesimbra_vila',
  imagem: 'assets/ecras/sesimbra_vila.jpg',
  nivelMinimo: 15,
  titulo: { pt: 'A vila desce ao mar', en: 'The town comes down to the sea', es: 'La villa baja al mar', fr: 'La ville descend vers la mer', de: 'Der Ort zieht ans Meer', it: 'Il paese scende al mare', uk: 'Містечко спускається до моря', ru: 'Городок спускается к морю', hi: 'क़स्बा समुद्र तक उतरता है', ind: 'Kota yang turun ke laut', ar: 'البلدة تنزل إلى البحر' },
  texto: {
    pt: 'A partir do século XV, a pesca e a construção naval levaram os habitantes do castelo para a baía, onde nasceu a vila de hoje.',
    en: "From the 15th century on, fishing and shipbuilding drew the people of the castle down to the bay, where today's town was born.",
    es: 'A partir del siglo XV, la pesca y la construcción naval llevaron a los habitantes del castillo hasta la bahía, donde nació la villa de hoy.',
    fr: 'À partir du XVe siècle, la pêche et la construction navale ont fait descendre les habitants du château vers la baie, où est née la ville d’aujourd’hui.',
    de: 'Ab dem 15. Jahrhundert brachten Fischerei und Schiffbau die Bewohner von der Burg hinunter in die Bucht, wo der heutige Ort entstand.', it: 'Dal XV secolo, la pesca e la costruzione navale portarono gli abitanti dal castello alla baia, dove nacque il paese di oggi.', uk: 'Від XV століття рибальство й суднобудування повели мешканців замку до затоки, де й виникло нинішнє містечко.', ru: 'С XV века рыболовство и постройка лодок привели жителей замка к бухте, где и вырос сегодняшний городок.', hi: 'XV सदी से मछली पकड़ना और नावें बनाना क़िले के लोगों को खाड़ी तक ले आया, जहाँ आज का क़स्बा बसा।', ind: 'Sejak abad XV, perikanan dan pembuatan kapal membawa penduduk kastel turun ke teluk, tempat kota yang sekarang lahir.', ar: 'منذ القرن XV قاد الصيد وبناء السفن سكان القلعة إلى الخليج، حيث نشأت البلدة الحالية.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'sesimbra_espichel',
  nivelMinimo: 15,
  titulo: { pt: 'Cabo Espichel', en: 'Cape Espichel', es: 'Cabo Espichel', fr: 'Cabo Espichel', de: 'Kap Espichel', it: 'Capo Espichel', uk: 'Мис Espichel', ru: 'Мыс Эшпишел', hi: 'काबु एशपिशेल', ind: 'Tanjung Espichel', ar: 'رأس إشبيشيل' },
  texto: {
    pt: 'O culto à Senhora do Cabo remonta a 1410. A igreja atual foi construída entre 1701 e 1707.',
    en: 'Worship of Our Lady of the Cape dates back to 1410. The present church was built between 1701 and 1707.',
    es: 'El culto a Nuestra Señora del Cabo se remonta a 1410. La iglesia actual se construyó entre 1701 y 1707.',
    fr: 'Le culte de Notre-Dame du Cap remonte à 1410. L’église actuelle a été construite entre 1701 et 1707.',
    de: 'Die Verehrung der Senhora do Cabo reicht bis 1410 zurück. Die heutige Kirche wurde zwischen 1701 und 1707 gebaut.', it: 'Il culto della Senhora do Cabo risale al 1410. La chiesa attuale fu costruita tra il 1701 e il 1707.', uk: 'Культ Богородиці Мису сягає 1410 року. Нинішню церкву збудовано між 1701 і 1707 роками.', ru: 'Почитание Богоматери Мыса началось в 1410 году. Нынешнюю церковь построили между 1701 и 1707 годом.', hi: 'अंतरीप की माता की पूजा 1410 से होती आई है। आज का गिरजाघर 1701 और 1707 के बीच बना।', ind: 'Pemujaan kepada Bunda Maria dari Tanjung sudah ada sejak 1410. Gereja yang sekarang dibangun antara 1701 dan 1707.', ar: 'يعود تكريم سيدة الرأس إلى سنة 1410. وبنيت الكنيسة الحالية بين 1701 و1707.'
  }
});

// Pacote «Peixe-espada preto» (nível 15): a 4.ª entrada do nível 15 (o máximo), com imagem (a mesma da ação «Mesa de Sesimbra», na Estrada). Fora do capítulo 15, que continua a pedir as 3 de Sesimbra.
dadosAcrescentar('enciclopedia', {
  id: 'peixe_espada_preto',
  imagem: 'assets/ecras/mesa_sesimbra.jpg',
  nivelMinimo: 15,
  titulo: { pt: 'O Peixe-espada Preto', en: 'The Black Scabbardfish', es: 'El Pez Sable Negro', fr: 'Le Sabre Noir', de: 'Der Schwarze Degenfisch', it: 'Il Pesce Sciabola Nero', uk: 'Чорна Риба-шабля', ru: 'Чёрная рыба-сабля', hi: 'काली तलवार-मछली', ind: 'Ikan Layur Hitam', ar: 'سمك السيف الأسود' },
  texto: {
    pt: 'O peixe-espada preto é uma das espécies mais importantes da pesca local e uma referência da gastronomia de Sesimbra. O espinhel (palangre), a que os pescadores chamam «aparelho», é uma das artes de pesca mais tradicionais de Sesimbra. A Câmara Municipal de Sesimbra tem organizado semanas gastronómicas dedicadas ao peixe-espada preto, para dar a conhecer a espécie capturada pelos barcos sesimbrenses.',
    en: 'The black scabbardfish is one of the most important species in local fishing and a reference in Sesimbra\'s gastronomy. The longline (espinhel, or palangre), which the fishermen call the "aparelho", is one of the most traditional fishing methods in Sesimbra. The Sesimbra Municipal Council has organised gastronomic weeks dedicated to the black scabbardfish, to make known the species caught by the boats of Sesimbra.',
    es: 'El pez sable negro es una de las especies más importantes de la pesca local y una referencia de la gastronomía de Sesimbra. El palangre (espinhel), al que los pescadores llaman «aparelho», es una de las artes de pesca más tradicionales de Sesimbra. El Ayuntamiento de Sesimbra ha organizado semanas gastronómicas dedicadas al pez sable negro, para dar a conocer la especie capturada por los barcos de Sesimbra.',
    fr: 'Le sabre noir est l’une des espèces les plus importantes de la pêche locale et une référence de la gastronomie de Sesimbra. Le espinhel (palangre), que les pêcheurs appellent « aparelho », est l’une des techniques de pêche les plus traditionnelles de Sesimbra. La mairie de Sesimbra a organisé des semaines gastronomiques consacrées au sabre noir, pour faire connaître l’espèce capturée par les bateaux de Sesimbra.',
    de: 'Der Schwarze Degenfisch ist eine der wichtigsten Arten der örtlichen Fischerei und ein Wahrzeichen der Küche von Sesimbra. Die Langleine, von den Fischern «aparelho» genannt, ist eine der traditionellsten Fangarten von Sesimbra. Die Stadtverwaltung von Sesimbra hat Gastronomiewochen zum Schwarzen Degenfisch veranstaltet, um die Art bekannt zu machen, die von den Booten aus Sesimbra gefangen wird.', it: 'Il pesce sciabola nero è una delle specie più importanti della pesca locale e un riferimento della gastronomia di Sesimbra. Il palangaro, che i pescatori chiamano «aparelho», è una delle arti di pesca più tradizionali di Sesimbra. Il Comune di Sesimbra ha organizzato settimane gastronomiche dedicate al pesce sciabola nero, per far conoscere la specie catturata dalle barche di Sesimbra.', uk: 'Чорна риба-шабля — один із найважливіших видів місцевого рибальства і символ кухні Sesimbra. Ярус (палангр), який рибалки звуть «снастю», — одне з найтрадиційніших знарядь лову в Sesimbra. Муніципалітет Sesimbra влаштовує гастрономічні тижні, присвячені чорній рибі-шаблі, щоб познайомити людей із видом, який ловлять човни з Sesimbra.', ru: 'Чёрная рыба-сабля один из самых важных видов местного рыболовства и гордость кухни Сезимбры. Ярусная снасть, которую рыбаки называют «апарелью», одна из самых традиционных снастей Сезимбры. Муниципалитет Сезимбры устраивает гастрономические фестивали, посвящённые чёрной рыбе-сабле, чтобы рассказать об этой рыбе, которую ловят лодки Сезимбры.', hi: 'काली तलवार-मछली स्थानीय मछली-पकड़ की सबसे अहम प्रजातियों में से एक है और सेज़िंब्रा के खान-पान की पहचान। लंबी डोरी में लगे काँटों वाला जाल, जिसे मछुआरे «आपारेल्यु» कहते हैं, सेज़िंब्रा में मछली पकड़ने के सबसे पारंपरिक तरीक़ों में से एक है। सेज़िंब्रा नगरपालिका काली तलवार-मछली को समर्पित खान-पान सप्ताह आयोजित करती रही है, ताकि सेज़िंब्रा की नावों से पकड़ी जाने वाली इस प्रजाति को लोग जानें।', ind: 'Ikan layur hitam adalah salah satu spesies terpenting dalam perikanan setempat dan menjadi ciri khas kuliner Sesimbra. Rawai (palangre), yang oleh para nelayan disebut «aparelho», adalah salah satu cara menangkap ikan yang paling tradisional di Sesimbra. Câmara Municipal de Sesimbra beberapa kali menyelenggarakan pekan kuliner khusus ikan layur hitam, untuk memperkenalkan spesies yang ditangkap kapal-kapal Sesimbra.', ar: 'سمك السيف الأسود من أهم أنواع الصيد المحلي، ومرجع في مطبخ سيزيمبرا. وخيط الصيد الطويل (بالانغري)، الذي يسميه الصيادون «الجهاز»، من أكثر فنون الصيد تقليدية في سيزيمبرا. وقد نظمت بلدية سيزيمبرا مواسم طعام مخصصة لسمك السيف الأسود، للتعريف بهذا النوع الذي تصطاده قوارب سيزيمبرا.'
  }
});

// Nível 16, «Moscatel de Setúbal»: as 3 histórias que o capítulo 16 (dados/capitulos.js) pede. Sem imagem.
dadosAcrescentar('enciclopedia', {
  id: 'setubal_forte',
  nivelMinimo: 16,
  titulo: { pt: 'Forte de São Filipe', en: 'São Filipe Fort', es: 'Fuerte de São Filipe', fr: 'Fort de São Filipe', de: 'Fort São Filipe', it: 'Forte di São Filipe', uk: 'Форт São Filipe', ru: 'Форт Сан-Филипе', hi: 'साउँ फ़िलिप का क़िला', ind: 'Benteng São Filipe', ar: 'حصن ساو فيليبي' },
  texto: {
    pt: 'O Forte de São Filipe é uma fortaleza do século XVI, construída no tempo de Filipe II de Espanha, que também foi rei de Portugal, para defender Setúbal dos piratas. Domina o estuário do Sado.',
    en: 'São Filipe Fort is a 16th-century fortress, built in the time of Philip II of Spain, who was also king of Portugal, to defend Setúbal from pirates. It overlooks the Sado estuary.',
    es: 'El Fuerte de São Filipe es una fortaleza del siglo XVI, construida en tiempos de Felipe II de España, que también fue rey de Portugal, para defender Setúbal de los piratas. Domina el estuario del Sado.',
    fr: 'Le fort de São Filipe est une forteresse du XVIe siècle, construite au temps de Philippe II d’Espagne, qui fut aussi roi du Portugal, pour défendre Setúbal des pirates. Elle domine l’estuaire du Sado.',
    de: 'Das Fort São Filipe ist eine Festung aus dem 16. Jahrhundert, erbaut zur Zeit von Philipp II. von Spanien, der auch König von Portugal war, um Setúbal vor Piraten zu schützen. Sie überragt die Sado-Mündung.', it: 'Il Forte di São Filipe è una fortezza del XVI secolo, costruita ai tempi di Filippo II di Spagna, che fu anche re del Portogallo, per difendere Setúbal dai pirati. Domina l’estuario del Sado.', uk: 'Форт São Filipe є фортецею XVI століття, збудованою за часів Філіпа II Іспанського, який був і королем Португалії, щоб захищати Setúbal від піратів. Вона панує над естуарієм Sado.', ru: 'Форт Сан-Филипе является крепостью XVI века, построенной во времена Филиппа II Испанского, который был и королём Португалии, чтобы защищать Сетубал от пиратов. С неё виден весь эстуарий Саду.', hi: 'साउँ फ़िलिप का क़िला XVI सदी का है, जो स्पेन के राजा फ़िलिप द्वितीय के समय बना, जो पुर्तगाल के भी राजा थे, ताकि सेतुबाल को समुद्री डाकुओं से बचाया जाए। यह सादु के मुहाने पर नज़र रखता है।', ind: 'Benteng São Filipe adalah benteng dari abad XVI, dibangun pada masa Felipe II dari Spanyol, yang juga menjadi raja Portugal, untuk melindungi Setúbal dari bajak laut. Benteng ini menghadap ke seluruh muara Sado.', ar: 'حصن ساو فيليبي قلعة من القرن XVI، بنيت في عهد فيليبي الثاني ملك إسبانيا، الذي كان أيضا ملكا على البرتغال، لحماية سيتوبال من القراصنة. وهي تطل على مصب سادو.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'setubal_roxo',
  imagem: 'assets/ecras/moscatel_roxo_com_uvas.jpg',
  nivelMinimo: 16,
  titulo: { pt: 'A uva que quase se perdeu', en: 'The Grape That Was Almost Lost', es: 'La uva que casi se perdió', fr: 'Le raisin qui a failli se perdre', de: 'Die Traube, die fast verloren ging', it: 'L’uva che si è quasi persa', uk: 'Виноград, що мало не зник', ru: 'Виноград, который чуть не исчез', hi: 'वह अंगूर जो लगभग खो गया था', ind: 'Buah anggur yang nyaris hilang', ar: 'العنب الذي كاد يضيع' },
  texto: {
    pt: 'O Moscatel Roxo é uma casta rara, de uvas rosadas, usada há muito nos vinhos de Setúbal. Chegou a estar perto da extinção, mas foi replantada e volta a dar moscatéis premiados.',
    en: "Moscatel Roxo is a rare grape with pink berries, used for a long time in Setúbal's wines. It came close to extinction, but it was replanted and is again making award-winning moscatels.",
    es: 'La Moscatel Roxo es una variedad rara, de uvas rosadas, usada desde hace mucho en los vinos de Setúbal. Estuvo cerca de la extinción, pero se replantó y vuelve a dar moscateles premiados.',
    fr: 'Le Moscatel Roxo est un cépage rare, aux raisins rosés, utilisé depuis longtemps dans les vins de Setúbal. Il a frôlé l’extinction, mais il a été replanté et donne de nouveau des moscatels primés.',
    de: 'Der Moscatel Roxo ist eine seltene Rebsorte mit rosafarbenen Trauben, die schon lange in den Weinen von Setúbal verwendet wird. Sie war einmal fast ausgestorben, wurde aber neu gepflanzt und bringt wieder preisgekrönte Moscatels hervor.', it: 'Il Moscatel Roxo è un’uva rara, dagli acini rosati, usata da tempo nei vini di Setúbal. Era arrivato a un passo dall’estinzione, ma è stato ripiantato e torna a dare moscatel premiati.', uk: 'Moscatel Roxo — рідкісний сорт із рожевими ягодами, який здавна використовують у винах Setúbal. Він був на межі зникнення, але його знову посадили, і тепер він знову дає відзначені нагородами вина Moscatel.', ru: 'Мускат Рошу: редкий сорт с розоватыми ягодами, который давно используют в винах Сетубала. Он был близок к исчезновению, но его снова посадили, и он опять даёт мускаты с наградами.', hi: 'मुश्कातेल रोशु एक दुर्लभ क़िस्म है, गुलाबी अंगूरों वाली, जो लंबे समय से सेतुबाल की वाइनों में इस्तेमाल होती है। यह लुप्त होने के क़रीब पहुँच गई थी, पर फिर से लगाई गई और अब फिर इनाम जीतने वाले मुश्कातेल देती है।', ind: 'Moscatel Roxo adalah varietas langka, dengan buah anggur berwarna merah muda, yang sudah lama dipakai dalam anggur Setúbal. Varietas ini pernah hampir punah, tetapi ditanam kembali dan kini lagi-lagi menghasilkan Moscatel yang meraih penghargaan.', ar: 'موسكاتيل روشو صنف نادر، بعنب وردي، يستعمل منذ زمن طويل في أنواع نبيذ سيتوبال. كاد ينقرض، لكنه أعيد غرسه وعاد يعطي أنواعا من الموسكاتيل حائزة على جوائز.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'setubal_familias',
  nivelMinimo: 16,
  titulo: { pt: 'Famílias do Moscatel', en: 'Moscatel Families', es: 'Familias del Moscatel', fr: 'Familles du Moscatel', de: 'Familien des Moscatel', it: 'Famiglie del Moscatel', uk: 'Родини Moscatel', ru: 'Семьи муската', hi: 'मुश्कातेल के परिवार', ind: 'Keluarga-Keluarga Moscatel', ar: 'عائلات الموسكاتيل' },
  texto: {
    pt: 'Na Península de Setúbal há produtores familiares que fazem moscatéis há mais de cem anos. A Venâncio da Costa Lima, por exemplo, produz-os desde 1914.',
    en: 'On the Setúbal Peninsula there are family producers who have been making moscatel for over a hundred years. Venâncio da Costa Lima, for example, has produced it since 1914.',
    es: 'En la Península de Setúbal hay productores familiares que elaboran moscatel desde hace más de cien años. Venâncio da Costa Lima, por ejemplo, lo produce desde 1914.',
    fr: 'Dans la péninsule de Setúbal, il y a des producteurs familiaux qui font des moscatels depuis plus de cent ans. Venâncio da Costa Lima, par exemple, les produit depuis 1914.',
    de: 'Auf der Halbinsel Setúbal gibt es Familienbetriebe, die seit über hundert Jahren Moscatels machen. Venâncio da Costa Lima zum Beispiel stellt sie seit 1914 her.', it: 'Nella Penisola di Setúbal ci sono produttori familiari che fanno moscatel da più di cent’anni. La Venâncio da Costa Lima, per esempio, li produce dal 1914.', uk: 'На півострові Setúbal є родинні виробники, що роблять Moscatel понад сто років. Наприклад, Venâncio da Costa Lima виробляє його з 1914 року.', ru: 'На полуострове Сетубал есть семейные винодельни, которые делают мускат больше ста лет. Например, Венансиу да Кошта Лима делает его с 1914 года.', hi: 'सेतुबाल प्रायद्वीप में ऐसे पारिवारिक उत्पादक हैं जो सौ साल से ज़्यादा से मुश्कातेल बना रहे हैं। उदाहरण के लिए, वेनांसियु दा कोश्ता लीमा 1914 से इन्हें बनाते हैं।', ind: 'Di Semenanjung Setúbal ada produsen keluarga yang sudah membuat Moscatel selama lebih dari seratus tahun. Venâncio da Costa Lima, misalnya, membuatnya sejak 1914.', ar: 'في شبه جزيرة سيتوبال منتجون عائليون يصنعون الموسكاتيل منذ أكثر من مئة سنة. فبيت فينانسيو دا كوشتا ليما، مثلا، ينتجه منذ 1914.'
  }
});

// Nível 17, «Moscatel de Alcácer» (o sal do Sado): as 3 histórias que o capítulo 17 (dados/capitulos.js) pede, cada uma com a sua imagem.
dadosAcrescentar('enciclopedia', {
  id: 'sal_alcacer',
  imagem: 'assets/ecras/sal_alcacer.jpg',
  nivelMinimo: 17,
  titulo: { pt: 'Alcácer do Sal', en: 'Alcácer do Sal', es: 'Alcácer do Sal', fr: 'Alcácer do Sal', de: 'Alcácer do Sal', it: 'Alcácer do Sal', uk: 'Alcácer do Sal', ru: 'Алкасер-ду-Сал', hi: 'आलकासेर दु साल', ind: 'Alcácer do Sal', ar: 'ألكاسر دو سال' },
  texto: {
    pt: 'Os romanos chamavam Salacia a Alcácer do Sal. Com os árabes passou a Alcácer e, mais tarde, a Alcácer do Sal, por ter sido um grande centro de produção de sal.',
    en: 'The Romans called Alcácer do Sal by the name Salacia. Under the Arabs it became Alcácer and, later, Alcácer do Sal, because it was a great salt-producing centre.',
    es: 'Los romanos llamaban Salacia a Alcácer do Sal. Con los árabes pasó a Alcácer y, más tarde, a Alcácer do Sal, por haber sido un gran centro de producción de sal.',
    fr: 'Les Romains donnaient à Alcácer do Sal le nom de Salacia. Avec les Arabes, elle est devenue Alcácer et, plus tard, Alcácer do Sal, pour avoir été un grand centre de production de sel.',
    de: 'Bei den Römern hieß Alcácer do Sal Salacia. Mit den Arabern wurde daraus Alcácer und später Alcácer do Sal, weil es ein großes Zentrum der Salzgewinnung war.', it: 'I romani chiamavano Alcácer do Sal con il nome di Salacia. Con gli arabi diventò Alcácer e, più tardi, Alcácer do Sal, per essere stata un grande centro di produzione del sale.', uk: 'Alcácer do Sal римляни називали Salacia. За арабів він став Alcácer, а згодом Alcácer do Sal, бо був великим центром виробництва солі.', ru: 'Римляне называли Алкасер-ду-Сал Салацией. При арабах он стал Алкасером, а позже Алкасер-ду-Салом, потому что здесь был большой центр добычи соли.', hi: 'रोमन आलकासेर दु साल को सालासिया कहते थे। अरबों के समय यह आलकासेर बना और बाद में आलकासेर दु साल, क्योंकि यह नमक बनाने का एक बड़ा केंद्र था।', ind: 'Orang Romawi menyebut Alcácer do Sal dengan nama Salacia. Di masa bangsa Arab namanya menjadi Alcácer dan, kemudian, Alcácer do Sal, karena pernah menjadi pusat besar produksi garam.', ar: 'كان الرومان يسمون ألكاسر دو سال سالاسيا. ومع العرب صارت ألكاسر، ثم ألكاسر دو سال، لأنها كانت مركزا كبيرا لإنتاج الملح.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'sal_setubal',
  imagem: 'assets/ecras/sal_setubal.jpg',
  nivelMinimo: 17,
  titulo: { pt: 'O sal de Setúbal', en: "Setúbal's Salt", es: 'La sal de Setúbal', fr: 'Le sel de Setúbal', de: 'Das Salz von Setúbal', it: 'Il sale di Setúbal', uk: 'Сіль із Setúbal', ru: 'Соль Сетубала', hi: 'सेतुबाल का नमक', ind: 'Garam dari Setúbal', ar: 'ملح سيتوبال' },
  texto: {
    pt: 'Nos séculos XVI e XVII, Setúbal foi o principal centro de produção e exportação de sal do país, sobretudo para o Norte da Europa. No fim do século XVII havia navios holandeses a carregar sal no seu porto.',
    en: 'In the 16th and 17th centuries, Setúbal was the country\'s main salt-producing and exporting centre, mainly to Northern Europe. At the end of the 17th century, Dutch ships were loading salt in its port.',
    es: 'En los siglos XVI y XVII, Setúbal fue el principal centro de producción y exportación de sal del país, sobre todo hacia el norte de Europa. A finales del siglo XVII había barcos holandeses cargando sal en su puerto.',
    fr: 'Aux XVIe et XVIIe siècles, Setúbal a été le principal centre de production et d’exportation de sel du pays, surtout vers le nord de l’Europe. À la fin du XVIIe siècle, des navires hollandais chargeaient du sel dans son port.',
    de: 'Im 16. und 17. Jahrhundert war Setúbal das wichtigste Zentrum für Salzgewinnung und Salzausfuhr des Landes, vor allem nach Nordeuropa. Ende des 17. Jahrhunderts luden holländische Schiffe in seinem Hafen Salz.', it: 'Nel XVI e nel XVII secolo, Setúbal fu il principale centro di produzione ed esportazione di sale del paese, soprattutto verso il Nord Europa. Alla fine del XVII secolo c’erano navi olandesi che caricavano sale nel suo porto.', uk: 'У XVI і XVII століттях Setúbal був головним центром виробництва й вивезення солі в країні, передусім до Північної Європи. Наприкінці XVII століття в його порту сіль вантажили голландські кораблі.', ru: 'В XVI и XVII веках Сетубал был главным центром добычи и вывоза соли в стране, прежде всего в Северную Европу. В конце XVII века в его порту соль грузили голландские корабли.', hi: 'XVI और XVII सदी में सेतुबाल देश में नमक बनाने और बाहर भेजने का मुख्य केंद्र था, ख़ासकर उत्तरी यूरोप के लिए। XVII सदी के आख़िर में उसके बंदरगाह पर डच जहाज़ नमक लादते थे।', ind: 'Pada abad XVI dan XVII, Setúbal adalah pusat utama produksi dan ekspor garam di negara ini, terutama ke Eropa Utara. Pada akhir abad XVII ada kapal-kapal Belanda yang memuat garam di pelabuhannya.', ar: 'في القرنين XVI وXVII كانت سيتوبال المركز الرئيسي لإنتاج الملح وتصديره في البلاد، خصوصا إلى شمال أوروبا. وفي أواخر القرن XVII كانت سفن هولندية تحمل الملح في مينائها.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'sal_redura',
  imagem: 'assets/ecras/sal_redura.jpg',
  nivelMinimo: 17,
  titulo: { pt: 'A redura', en: 'The Redura', es: 'La redura', fr: 'La redura', de: 'Die «redura»', it: 'La redura', uk: 'Redura', ru: 'Редура', hi: 'रेदुरा', ind: 'Redura', ar: 'الريدورا' },
  texto: {
    pt: 'A colheita do sal chama-se redura. No século XIX, as salinas do Sado foram perdendo para as do Tejo, mas ainda hoje se faz sal tradicional no estuário do Sado.',
    en: 'The salt harvest is called the redura. In the 19th century, the Sado salt pans lost ground to those of the Tagus, but traditional salt is still made in the Sado estuary today.',
    es: 'La cosecha de la sal se llama redura. En el siglo XIX, las salinas del Sado fueron perdiendo frente a las del Tajo, pero todavía hoy se hace sal tradicional en el estuario del Sado.',
    fr: 'La récolte du sel s’appelle la redura. Au XIXe siècle, les salines du Sado ont perdu du terrain face à celles du Tage, mais aujourd’hui encore on fait du sel traditionnel dans l’estuaire du Sado.',
    de: 'Die Salzernte heißt «redura». Im 19. Jahrhundert verloren die Salinen des Sado gegen die des Tejo, aber noch heute wird in der Sado-Mündung traditionelles Salz gemacht.', it: 'La raccolta del sale si chiama redura. Nel XIX secolo, le saline del Sado persero terreno rispetto a quelle del Tago, ma ancora oggi nell’estuario del Sado si fa sale tradizionale.', uk: 'Збір солі називається redura. У XIX столітті солеварні Sado поступово програвали солеварням Tejo, але й сьогодні в естуарії Sado роблять традиційну сіль.', ru: 'Сбор соли называется редура. В XIX веке солеварни Саду стали уступать солеварням Тежу, но и сегодня в эстуарии Саду делают традиционную соль.', hi: 'नमक की फ़सल को रेदुरा कहते हैं। XIX सदी में सादु के नमक के खेत तेज़ु के खेतों से पिछड़ते गए, पर आज भी सादु के मुहाने में पारंपरिक नमक बनता है।', ind: 'Panen garam disebut redura. Pada abad XIX, tambak garam di Sado mulai kalah dari tambak garam di Tejo, tetapi sampai sekarang garam tradisional masih dibuat di muara Sado.', ar: 'جني الملح يسمى ريدورا. وفي القرن XIX أخذت ملاحات سادو تخسر أمام ملاحات تيجو، لكن الملح التقليدي ما زال يصنع حتى اليوم في مصب سادو.'
  }
});

// Nível 18, «Moscatel da Comporta» (o arroz do Sado): as 3 histórias que o capítulo 18 (dados/capitulos.js) pede. Sem imagem.
dadosAcrescentar('enciclopedia', {
  id: 'arroz_arrozais',
  imagem: 'assets/ecras/arrozal_personagens.jpg',
  nivelMinimo: 18,
  titulo: { pt: 'Os arrozais do Sado', en: "The Sado's Rice Paddies", es: 'Los arrozales del Sado', fr: 'Les rizières du Sado', de: 'Die Reisfelder des Sado', it: 'Le risaie del Sado', uk: 'Рисові поля Sado', ru: 'Рисовые поля Саду', hi: 'सादु के धान के खेत', ind: 'Sawah di Sado', ar: 'حقول أرز سادو' },
  texto: {
    pt: 'O arroz cultiva-se em campos planos, regados por alagamento. Em Portugal há três grandes zonas: os estuários do Sado, do Tejo e do Mondego.',
    en: 'Rice grows on flat fields, watered by flooding. In Portugal there are three main areas: the Sado, Tagus and Mondego estuaries.',
    es: 'El arroz se cultiva en campos llanos, regados por inundación. En Portugal hay tres grandes zonas: los estuarios del Sado, del Tajo y del Mondego.',
    fr: 'Le riz se cultive dans des champs plats, irrigués par inondation. Au Portugal, il y a trois grandes zones : les estuaires du Sado, du Tage et du Mondego.',
    de: 'Reis wird auf ebenen Feldern angebaut, die durch Überflutung bewässert werden. In Portugal gibt es drei große Gebiete: die Mündungen des Sado, des Tejo und des Mondego.', it: 'Il riso si coltiva in campi pianeggianti, irrigati per allagamento. In Portogallo ci sono tre grandi zone: gli estuari del Sado, del Tago e del Mondego.', uk: 'Рис вирощують на рівних полях, які зрошують затопленням. У Португалії є три великі зони: естуарії Sado, Tejo і Mondego.', ru: 'Рис выращивают на ровных полях, которые заливают водой. В Португалии три больших района: эстуарии Саду, Тежу и Мондегу.', hi: 'धान समतल खेतों में उगाया जाता है, जिन्हें पानी भरकर सींचा जाता है। पुर्तगाल में तीन बड़े इलाक़े हैं: सादु, तेज़ु और मोंदेगु के मुहाने।', ind: 'Padi ditanam di lahan datar yang diairi dengan cara digenangi. Di Portugal ada tiga kawasan besar: muara Sado, Tejo, dan Mondego.', ar: 'يزرع الأرز في حقول مستوية تسقى بالغمر. وفي البرتغال ثلاث مناطق كبرى: مصبات سادو وتيجو ومونديغو.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'arroz_carolino',
  imagem: 'assets/ecras/arrozal_2.jpg',
  nivelMinimo: 18,
  titulo: { pt: 'O arroz carolino', en: 'Carolino Rice', es: 'El arroz carolino', fr: 'Le riz carolino', de: 'Der Carolino-Reis', it: 'Il riso carolino', uk: 'Рис carolino', ru: 'Рис каролину', hi: 'कारोलिनु चावल', ind: 'Beras carolino', ar: 'أرز كارولينو' },
  texto: {
    pt: 'O carolino é um arroz português de grão redondo, muito usado na cozinha tradicional porque absorve bem os sabores. Faz o arroz de marisco, o de tamboril e o malandro.',
    en: 'Carolino is a Portuguese round-grain rice, widely used in traditional cooking because it absorbs flavours well. It makes seafood rice, monkfish rice and arroz malandro.',
    es: 'El carolino es un arroz portugués de grano redondo, muy usado en la cocina tradicional porque absorbe bien los sabores. Con él se hacen el arroz de marisco, el de rape y el malandro.',
    fr: 'Le carolino est un riz portugais à grain rond, très utilisé dans la cuisine traditionnelle parce qu’il absorbe bien les saveurs. On en fait le riz aux fruits de mer, celui à la lotte et le malandro.',
    de: 'Der Carolino ist ein portugiesischer Rundkornreis, der in der traditionellen Küche viel verwendet wird, weil er Geschmack gut aufnimmt. Aus ihm macht man den Meeresfrüchtereis, den Seeteufelreis und den «malandro».', it: 'Il carolino è un riso portoghese a chicco tondo, molto usato nella cucina tradizionale perché assorbe bene i sapori. Con esso si fanno il riso ai frutti di mare, quello di rana pescatrice e il malandro.', uk: 'Carolino — португальський круглозернистий рис, який часто використовують у традиційній кухні, бо він добре вбирає смаки. З нього роблять рис із морепродуктами, рис із вудильником і розсипчастий «malandro».', ru: 'Каролину: португальский круглозёрный рис, который часто используют в традиционной кухне, потому что он хорошо впитывает вкусы. Из него делают рис с морепродуктами, рис с морским чёртом и рис маландру.', hi: 'कारोलिनु गोल दाने वाला पुर्तगाली चावल है, जो पारंपरिक रसोई में ख़ूब इस्तेमाल होता है क्योंकि यह स्वाद अच्छी तरह सोख लेता है। इससे समुद्री भोजन वाला चावल, मंकफ़िश वाला चावल और रसेदार चावल बनते हैं।', ind: 'Carolino adalah beras Portugis berbutir bulat, yang banyak dipakai dalam masakan tradisional karena menyerap rasa dengan baik. Beras ini dipakai untuk nasi makanan laut, nasi ikan angler, dan arroz malandro.', ar: 'الكارولينو أرز برتغالي مستدير الحبة، يستعمل كثيرا في المطبخ التقليدي لأنه يمتص النكهات جيدا. يصنع منه أرز ثمار البحر، وأرز سمك الراهب، والأرز مالاندرو.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'arroz_consumo',
  nivelMinimo: 18,
  titulo: { pt: 'Maiores comedores de arroz', en: "Europe's Biggest Rice Eaters", es: 'Los mayores comedores de arroz de Europa', fr: 'Les plus grands mangeurs de riz', de: 'Die größten Reisesser', it: 'I più grandi mangiatori di riso', uk: 'Найбільші любителі рису', ru: 'Больше всех едят рис', hi: 'चावल के सबसे बड़े शौक़ीन', ind: 'Pemakan nasi terbanyak', ar: 'أكثر الناس أكلا للأرز' },
  texto: {
    pt: 'Portugal é o país europeu que mais arroz come por pessoa, muito acima de qualquer outro.',
    en: 'Portugal is the European country that eats the most rice per person, far more than any other.',
    es: 'Portugal es el país europeo que más arroz come por persona, muy por encima de cualquier otro.',
    fr: 'Le Portugal est le pays européen qui mange le plus de riz par personne, bien au-dessus de tout autre.',
    de: 'Portugal ist das europäische Land, das pro Person am meisten Reis isst, weit mehr als jedes andere.', it: 'Il Portogallo è il paese europeo che mangia più riso a persona, molto al di sopra di qualsiasi altro.', uk: 'Португалія — європейська країна, де їдять найбільше рису на людину, значно більше, ніж будь-де.', ru: 'Португалия: европейская страна, где едят больше всего риса на человека, гораздо больше, чем в любой другой.', hi: 'पुर्तगाल यूरोप का वह देश है जहाँ प्रति व्यक्ति सबसे ज़्यादा चावल खाया जाता है, किसी भी दूसरे देश से कहीं ज़्यादा।', ind: 'Portugal adalah negara Eropa yang paling banyak makan nasi per orang, jauh di atas negara lain mana pun.', ar: 'البرتغال هي البلد الأوروبي الذي يأكل فيه الفرد أكبر كمية من الأرز، وبفارق كبير عن أي بلد آخر.'
  }
});

// Nível 19, «Moscatel do Montado» (o sobreiro e a cortiça): as 3 histórias que o capítulo 19 (dados/capitulos.js) pede. Levam imagem sobreiro_assobiador (sobreiro_assobiador.jpg) e sobreiro_rolha (cortica.jpg); sobreiro_cortica, sem imagem.
dadosAcrescentar('enciclopedia', {
  id: 'sobreiro_cortica',
  nivelMinimo: 19,
  titulo: { pt: 'O sobreiro e a cortiça', en: 'The Cork Oak and Cork', es: 'El alcornoque y el corcho', fr: 'Le chêne-liège et le liège', de: 'Die Korkeiche und der Kork', it: 'La quercia da sughero e il sughero', uk: 'Корковий дуб і корок', ru: 'Пробковый дуб и пробка', hi: 'कॉर्क ओक और कॉर्क', ind: 'Pohon ek gabus dan gabus', ar: 'البلوط الفليني والفلين' },
  texto: {
    pt: 'O sobreiro é a Árvore Nacional de Portugal desde 2011 e é protegido por lei. A cortiça só se tira pela primeira vez aos 25 anos e depois de nove em nove anos, sem matar a árvore.',
    en: "The cork oak has been Portugal's National Tree since 2011 and is protected by law. Cork can only be taken for the first time at 25 years old and then every nine years, without killing the tree.",
    es: 'El alcornoque es el Árbol Nacional de Portugal desde 2011 y está protegido por ley. El corcho solo se extrae por primera vez a los 25 años y después cada nueve años, sin matar al árbol.',
    fr: 'Le chêne-liège est l’Arbre national du Portugal depuis 2011 et il est protégé par la loi. Le liège ne se lève pour la première fois qu’à 25 ans, puis tous les neuf ans, sans tuer l’arbre.',
    de: 'Die Korkeiche ist seit 2011 der Nationalbaum Portugals und gesetzlich geschützt. Der Kork wird zum ersten Mal mit 25 Jahren geschält und danach alle neun Jahre, ohne den Baum zu töten.', it: 'La quercia da sughero è l’Albero Nazionale del Portogallo dal 2011 ed è protetta dalla legge. Il sughero si toglie per la prima volta a 25 anni e poi ogni nove anni, senza uccidere l’albero.', uk: 'Корковий дуб — Національне дерево Португалії з 2011 року, і його охороняє закон. Корок уперше знімають, коли дереву 25 років, а потім раз на дев’ять років, не вбиваючи дерева.', ru: 'Пробковый дуб стал Национальным деревом Португалии в 2011 году, и его охраняет закон. Пробку снимают в первый раз, когда дереву 25 лет, а потом раз в девять лет, не губя дерево.', hi: 'कॉर्क ओक 2011 से पुर्तगाल का राष्ट्रीय पेड़ है और क़ानून से सुरक्षित है। कॉर्क पहली बार 25 साल की उम्र में उतारा जाता है और फिर हर नौ साल में, पेड़ को मारे बिना।', ind: 'Pohon ek gabus adalah Pohon Nasional Portugal sejak 2011 dan dilindungi undang-undang. Gabus pertama kali dikupas saat pohonnya berumur 25 tahun, lalu setiap sembilan tahun sekali, tanpa membunuh pohonnya.', ar: 'البلوط الفليني هو الشجرة الوطنية للبرتغال منذ 2011، ويحميه القانون. ولا ينزع الفلين أول مرة إلا حين يبلغ عمر الشجرة 25 سنة، ثم كل تسع سنوات، دون قتلها.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'sobreiro_assobiador',
  imagem: 'assets/ecras/sobreiro_assobiador.jpg',
  nivelMinimo: 19,
  titulo: { pt: 'O Assobiador', en: 'The Assobiador', es: 'El Assobiador', fr: 'L’Assobiador', de: 'Der Pfeifer', it: 'L’Assobiador', uk: 'Assobiador', ru: 'Ассобиадор', hi: 'असुबियादोर', ind: 'Assobiador', ar: 'أسوبيادور' },
  texto: {
    pt: 'Em Águas de Moura, em Palmela, vive o Assobiador, o sobreiro mais produtivo do mundo. Numa só colheita deu cortiça para 100 mil rolhas.',
    en: "In Águas de Moura, in Palmela, lives the Assobiador, the world's most productive cork oak. In a single harvest it gave enough cork for 100,000 stoppers.",
    es: 'En Águas de Moura, en Palmela, vive el Assobiador, el alcornoque más productivo del mundo. En una sola cosecha dio corcho para 100 000 tapones.',
    fr: 'À Águas de Moura, à Palmela, vit l’Assobiador, le chêne-liège le plus productif du monde. En une seule récolte, il a donné du liège pour 100 000 bouchons.',
    de: 'In Águas de Moura, in Palmela, steht der «Assobiador», der Pfeifer, die ertragreichste Korkeiche der Welt. In einer einzigen Ernte gab sie Kork für 100 000 Korken.', it: 'Ad Águas de Moura, a Palmela, vive l’Assobiador, la quercia da sughero più produttiva del mondo. In un solo raccolto ha dato sughero per 100 mila tappi.', uk: 'В Águas de Moura, у Palmela, росте Assobiador, найврожайніший корковий дуб у світі. За одне знімання він дав корок на 100 тисяч корків для пляшок.', ru: 'В Агуаш-де-Моура, в Палмеле, живёт Ассобиадор, самый урожайный пробковый дуб в мире. За один съём он дал кору на 100 тысяч пробок.', hi: 'पालमेला के आगुआश दि मोरा में असुबियादोर रहता है, दुनिया का सबसे ज़्यादा उपज देने वाला कॉर्क ओक। एक ही उतराई में इसने 100 हज़ार डाटों जितना कॉर्क दिया।', ind: 'Di Águas de Moura, di Palmela, hidup Assobiador, pohon ek gabus paling produktif di dunia. Dalam satu kali panen saja ia memberikan gabus untuk 100 ribu tutup botol.', ar: 'في أغواش دي مورا، في بالميلا، تعيش شجرة أسوبيادور، أكثر شجرة بلوط فليني إنتاجا في العالم. وفي حصاد واحد أعطت فلينا يكفي 100 ألف سدادة.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'sobreiro_rolha',
  imagem: 'assets/ecras/cortica.jpg',
  nivelMinimo: 19,
  titulo: { pt: 'A rolha', en: 'The Stopper', es: 'El tapón', fr: 'Le bouchon', de: 'Der Korken', it: 'Il tappo', uk: 'Корок для пляшок', ru: 'Пробка', hi: 'डाट', ind: 'Tutup botol', ar: 'السدادة' },
  texto: {
    pt: 'A cortiça fecha a maioria das garrafas de vinho do mundo, e as rolhas são mais de 70% do que Portugal exporta em cortiça.',
    en: "Cork seals most of the world's wine bottles, and stoppers make up over 70% of what Portugal exports in cork.",
    es: 'El corcho cierra la mayoría de las botellas de vino del mundo, y los tapones son más del 70 % de lo que Portugal exporta en corcho.',
    fr: 'Le liège ferme la plupart des bouteilles de vin du monde, et les bouchons représentent plus de 70 % de ce que le Portugal exporte en liège.',
    de: 'Kork verschließt die meisten Weinflaschen der Welt, und Korken machen über 70 % dessen aus, was Portugal an Kork ausführt.', it: 'Il sughero chiude la maggior parte delle bottiglie di vino del mondo, e i tappi sono più del 70% di ciò che il Portogallo esporta in sughero.', uk: 'Корок закриває більшість пляшок вина у світі, а корки становлять понад 70% усього корку, який вивозить Португалія.', ru: 'Пробка закрывает большинство винных бутылок в мире, а пробки составляют больше 70% того, что Португалия вывозит из пробковой коры.', hi: 'दुनिया की ज़्यादातर वाइन की बोतलें कॉर्क से बंद होती हैं, और पुर्तगाल जितना कॉर्क बाहर भेजता है, उसका 70% से ज़्यादा हिस्सा डाटें होती हैं।', ind: 'Gabus menutup sebagian besar botol anggur di dunia, dan tutup botol mencakup lebih dari 70% ekspor gabus Portugal.', ar: 'الفلين يسد معظم زجاجات النبيذ في العالم، والسدادات أكثر من 70% مما تصدره البرتغال من الفلين.'
  }
});

// Nível 20, «Moscatel do Poeta» (Bocage): as 3 histórias que o capítulo 20 (dados/capitulos.js) pede. Sem imagem.
dadosAcrescentar('enciclopedia', {
  id: 'bocage_poeta',
  nivelMinimo: 20,
  titulo: { pt: 'Bocage, o poeta de Setúbal', en: 'Bocage, the Poet of Setúbal', es: 'Bocage, el poeta de Setúbal', fr: 'Bocage, le poète de Setúbal', de: 'Bocage, der Dichter von Setúbal', it: 'Bocage, il poeta di Setúbal', uk: 'Bocage, поет із Setúbal', ru: 'Бокаже, поэт из Сетубала', hi: 'बुकाज़, सेतुबाल के कवि', ind: 'Bocage, penyair dari Setúbal', ar: 'بوكاج، شاعر سيتوبال' },
  texto: {
    pt: 'Manuel Maria Barbosa du Bocage nasceu em Setúbal em 1765. Aos 16 anos assentou praça no Regimento de Infantaria de Setúbal e, em 1783, foi para Lisboa, para a Academia Real da Marinha. Viveu na Índia e em Macau e tornou-se um dos grandes sonetistas da língua portuguesa. Morreu em Lisboa em 1805.',
    en: 'Manuel Maria Barbosa du Bocage was born in Setúbal in 1765. At 16 he enlisted in the Setúbal Infantry Regiment and, in 1783, went to Lisbon to the Royal Naval Academy. He lived in India and Macau and became one of the great sonnet writers of the Portuguese language. He died in Lisbon in 1805.',
    es: 'Manuel Maria Barbosa du Bocage nació en Setúbal en 1765. A los 16 años se alistó en el Regimiento de Infantería de Setúbal y, en 1783, se fue a Lisboa, a la Academia Real de Marina. Vivió en la India y en Macao y se convirtió en uno de los grandes sonetistas de la lengua portuguesa. Murió en Lisboa en 1805.',
    fr: 'Manuel Maria Barbosa du Bocage est né à Setúbal en 1765. À 16 ans, il s’est engagé dans le régiment d’infanterie de Setúbal et, en 1783, il est parti pour Lisbonne, à l’Académie royale de marine. Il a vécu en Inde et à Macao et il est devenu l’un des grands sonnettistes de la langue portugaise. Il est mort à Lisbonne en 1805.',
    de: 'Manuel Maria Barbosa du Bocage wurde 1765 in Setúbal geboren. Mit 16 Jahren trat er in das Infanterieregiment von Setúbal ein, und 1783 ging er nach Lissabon an die Königliche Marineakademie. Er lebte in Indien und Macau und wurde einer der großen Sonettdichter der portugiesischen Sprache. Er starb 1805 in Lissabon.', it: 'Manuel Maria Barbosa du Bocage nacque a Setúbal nel 1765. A 16 anni si arruolò nel reggimento di fanteria di Setúbal e, nel 1783, andò a Lisbona, all’Accademia Reale di Marina. Visse in India e a Macao e divenne uno dei grandi sonettisti della lingua portoghese. Morì a Lisbona nel 1805.', uk: 'Manuel Maria Barbosa du Bocage народився в Setúbal 1765 року. У 16 років вступив до піхотного полку Setúbal, а 1783 року поїхав до Лісабона, до Королівської морської академії. Жив в Індії та Макао й став одним із найбільших майстрів сонета португальською мовою. Помер у Лісабоні 1805 року.', ru: 'Мануэл Мария Барбоза ду Бокаже родился в Сетубале в 1765 году. В 16 лет он поступил в пехотный полк Сетубала, а в 1783 году уехал в Лиссабон, в Королевскую морскую академию. Он жил в Индии и Макао и стал одним из великих мастеров сонета на португальском языке. Он умер в Лиссабоне в 1805 году.', hi: 'मानुएल मरीया बारबोज़ा दु बुकाज़ 1765 में सेतुबाल में पैदा हुए। 16 साल की उम्र में वे सेतुबाल की पैदल सेना रेजिमेंट में भर्ती हुए, और 1783 में लिस्बन की शाही नौसेना अकादमी में गए। वे भारत और मकाऊ में रहे और पुर्तगाली भाषा के बड़े सॉनेट-कवियों में से एक बने। 1805 में लिस्बन में उनकी मृत्यु हुई।', ind: 'Manuel Maria Barbosa du Bocage lahir di Setúbal pada 1765. Pada umur 16 tahun dia masuk Resimen Infanteri Setúbal, dan pada 1783 dia pergi ke Lisboa untuk masuk Akademi Angkatan Laut Kerajaan. Dia tinggal di India dan Makau dan menjadi salah satu penulis soneta terbesar dalam bahasa Portugis. Dia meninggal di Lisboa pada 1805.', ar: 'ولد مانويل ماريا باربوزا دو بوكاج في سيتوبال سنة 1765. في سن 16 انضم إلى فوج المشاة في سيتوبال، وفي سنة 1783 ذهب إلى لشبونة، إلى الأكاديمية الملكية البحرية. عاش في الهند وماكاو، وصار من كبار شعراء السوناتة في اللغة البرتغالية. وتوفي في لشبونة سنة 1805.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'bocage_casa',
  imagem: 'assets/ecras/casa_bocage.jpg',
  nivelMinimo: 20,
  titulo: { pt: 'A Casa Bocage', en: 'Casa Bocage', es: 'La Casa Bocage', fr: 'La Casa Bocage', de: 'Das Casa Bocage', it: 'La Casa Bocage', uk: 'Casa Bocage', ru: 'Дом Бокаже', hi: 'कासा बुकाज़', ind: 'Casa Bocage', ar: 'كازا بوكاج' },
  texto: {
    pt: 'Em Setúbal, a Casa Bocage é uma casa-museu com uma biblioteca sobre a vida e a obra do poeta e com o arquivo fotográfico da cidade.',
    en: "In Setúbal, Casa Bocage is a house-museum with a library on the poet's life and work and the city's photographic archive.",
    es: 'En Setúbal, la Casa Bocage es una casa-museo con una biblioteca sobre la vida y la obra del poeta y el archivo fotográfico de la ciudad.',
    fr: 'À Setúbal, la Casa Bocage est une maison-musée avec une bibliothèque sur la vie et l’œuvre du poète et avec les archives photographiques de la ville.',
    de: 'In Setúbal ist das Casa Bocage ein Museumshaus mit einer Bibliothek über Leben und Werk des Dichters und mit dem Fotoarchiv der Stadt.', it: 'A Setúbal, la Casa Bocage è una casa-museo con una biblioteca sulla vita e sull’opera del poeta e con l’archivio fotografico della città.', uk: 'У Setúbal Casa Bocage — це будинок-музей із бібліотекою про життя й творчість поета та з фотоархівом міста.', ru: 'В Сетубале Дом Бокаже: это дом-музей с библиотекой о жизни и творчестве поэта и с фотоархивом города.', hi: 'सेतुबाल में कासा बुकाज़ एक घर-संग्रहालय है, जिसमें कवि के जीवन और काम पर एक पुस्तकालय है और शहर का फ़ोटो-संग्रह भी।', ind: 'Di Setúbal, Casa Bocage adalah rumah-museum dengan perpustakaan tentang kehidupan dan karya sang penyair, serta arsip foto kota itu.', ar: 'في سيتوبال، كازا بوكاج بيت متحف فيه مكتبة عن حياة الشاعر وأعماله، والأرشيف الفوتوغرافي للمدينة.'
  }
});

dadosAcrescentar('enciclopedia', {
  id: 'bocage_dia',
  nivelMinimo: 20,
  titulo: { pt: '15 de setembro', en: '15 September', es: '15 de septiembre', fr: '15 septembre', de: 'Der 15. September', it: '15 settembre', uk: '15 вересня', ru: '15 сентября', hi: '15 सितंबर', ind: '15 September', ar: '15 سبتمبر' },
  texto: {
    pt: '15 de setembro é o dia do nascimento de Bocage e feriado municipal em Setúbal.',
    en: '15 September is the day Bocage was born and a municipal holiday in Setúbal.',
    es: 'El 15 de septiembre es el día del nacimiento de Bocage y fiesta municipal en Setúbal.',
    fr: 'Le 15 septembre est le jour de naissance de Bocage et un jour férié municipal à Setúbal.',
    de: 'Der 15. September ist Bocages Geburtstag und ein städtischer Feiertag in Setúbal.', it: 'Il 15 settembre è il giorno della nascita di Bocage ed è festa comunale a Setúbal.', uk: '15 вересня — день народження Bocage і муніципальне свято в Setúbal.', ru: '15 сентября: день рождения Бокаже и городской праздник в Сетубале.', hi: '15 सितंबर बुकाज़ का जन्मदिन है और सेतुबाल में नगरपालिका की छुट्टी।', ind: '15 September adalah hari lahir Bocage dan hari libur kota di Setúbal.', ar: '15 سبتمبر هو يوم ميلاد بوكاج، وعطلة بلدية في سيتوبال.'
  }
});

// Nível 21, «Moscatel de Favaios» (o Douro): as 3 histórias que o capítulo 21 (dados/capitulos.js) pede. Só a adega leva imagem.
// Fontes: Wines of Portugal, Vinho Moscatel (https://winesofportugal.com/en/portuguese-wines/wine-styles/vinho-moscatel/).
dadosAcrescentar('enciclopedia', {
  id: 'favaios_moscatel',
  nivelMinimo: 21,
  titulo: { pt: 'O Moscatel de Favaios', en: 'The Moscatel of Favaios', es: 'El Moscatel de Favaios', fr: 'Le Moscatel de Favaios', de: 'Der Moscatel von Favaios', it: 'Il Moscatel di Favaios', uk: 'Moscatel з Favaios', ru: 'Мускат из Фаваюша', hi: 'फ़ावाइउश का मुश्कातेल', ind: 'Moscatel de Favaios', ar: 'موسكاتيل فافايوس' },
  texto: {
    pt: 'O Moscatel de Favaios é um Moscatel fortificado do Douro, feito com a casta Moscatel Galego Branco. O Moscatel de Setúbal usa outra casta, a Moscatel de Alexandria.',
    en: 'Moscatel de Favaios is a fortified Moscatel from the Douro, made with the Moscatel Galego Branco grape. Setúbal Moscatel uses another grape, Moscatel de Alexandria.',
    es: 'El Moscatel de Favaios es un Moscatel fortificado del Duero, hecho con la uva Moscatel Galego Branco. El Moscatel de Setúbal usa otra uva, la Moscatel de Alexandria.',
    fr: 'Le Moscatel de Favaios est un Moscatel fortifié du Douro, élaboré avec le cépage Moscatel Galego Branco. Le Moscatel de Setúbal utilise un autre cépage, le Moscatel de Alexandria.',
    de: 'Der Moscatel de Favaios ist ein aufgespriteter Moscatel aus dem Douro, hergestellt aus der Rebsorte Moscatel Galego Branco. Der Moscatel de Setúbal verwendet eine andere Rebsorte, die Moscatel de Alexandria.', it: 'Il Moscatel di Favaios è un Moscatel fortificato del Douro, fatto con l’uva Moscatel Galego Branco. Il Moscatel di Setúbal usa un’altra uva, la Moscatel de Alexandria.', uk: 'Moscatel з Favaios — укріплене вино Moscatel із Douro, зроблене із сорту Moscatel Galego Branco. Moscatel de Setúbal використовує інший сорт, Moscatel de Alexandria.', ru: 'Мускат из Фаваюша: крепкий мускат из Дору, который делают из сорта Мускат Галегу Бранку. Для сетубальского муската берут другой сорт, Мускат Александрийский.', hi: 'फ़ावाइउश का मुश्कातेल दोरु का फ़ोर्टिफ़ाइड मुश्कातेल है, जो मुश्कातेल गालेगु ब्रांकु क़िस्म से बनता है। सेतुबाल का मुश्कातेल दूसरी क़िस्म, मुश्कातेल दि अलेशांद्रिया, इस्तेमाल करता है।', ind: 'Moscatel de Favaios adalah Moscatel yang diperkuat dari Douro, dibuat dari varietas Moscatel Galego Branco. Moscatel de Setúbal memakai varietas lain, Moscatel de Alexandria.', ar: 'موسكاتيل فافايوس موسكاتيل مدعم من دورو، يصنع من صنف موسكاتيل غاليغو برانكو. أما موسكاتيل سيتوبال فيستعمل صنفا آخر، هو موسكاتيل الإسكندرية.'
  }
});

// Fontes: Agroportal, «Adega de Favaios conquista seis medalhas de ouro no concurso internacional Mundus Vini» (https://www.agroportal.pt/adega-de-favaios-conquista-seis-medalhas-de-ouro-no-concurso-internacional-mundus-vini/);
// WineTourism, Adega Cooperativa de Favaios (https://www.winetourism.com/es/bodega/adega-cooperativa-de-favaios/).
dadosAcrescentar('enciclopedia', {
  id: 'favaios_adega',
  imagem: 'assets/ecras/adega_de_favaios.jpg',
  nivelMinimo: 21,
  titulo: { pt: 'A Adega de Favaios', en: 'The Adega de Favaios', es: 'La Adega de Favaios', fr: 'L’Adega de Favaios', de: 'Die Adega de Favaios', it: 'La Cantina di Favaios', uk: 'Винарня Favaios', ru: 'Винодельня Фаваюша', hi: 'फ़ावाइउश की वाइनरी', ind: 'Adega de Favaios', ar: 'أديغا دي فافايوس' },
  texto: {
    pt: 'A Adega de Favaios é uma cooperativa com cerca de 550 associados. Produz desde 1952 e faz cerca de dois milhões de garrafas por ano de Moscatel Clássico.',
    en: 'The Adega de Favaios is a cooperative with about 550 members. It has been producing since 1952 and makes about two million bottles a year of Moscatel Clássico.',
    es: 'La Adega de Favaios es una cooperativa con unos 550 socios. Produce desde 1952 y elabora unos dos millones de botellas al año de Moscatel Clássico.',
    fr: 'L’Adega de Favaios est une coopérative d’environ 550 associés. Elle produit depuis 1952 et fait environ deux millions de bouteilles par an de Moscatel Clássico.',
    de: 'Die Adega de Favaios ist eine Genossenschaft mit etwa 550 Mitgliedern. Sie produziert seit 1952 und stellt etwa zwei Millionen Flaschen Moscatel Clássico pro Jahr her.', it: 'La Cantina di Favaios è una cooperativa con circa 550 soci. Produce dal 1952 e fa circa due milioni di bottiglie all’anno di Moscatel Clássico.', uk: 'Винарня Favaios — кооператив, що має близько 550 членів. Вона працює з 1952 року й щороку випускає близько двох мільйонів пляшок Moscatel Clássico.', ru: 'Винодельня Фаваюша: кооператив, в котором около 550 членов. Она работает с 1952 года и делает около двух миллионов бутылок классического муската в год.', hi: 'फ़ावाइउश की वाइनरी लगभग 550 सदस्यों वाली एक सहकारी संस्था है। यह 1952 से उत्पादन करती है और हर साल मुश्कातेल क्लासिकु की लगभग बीस लाख बोतलें बनाती है।', ind: 'Adega de Favaios adalah koperasi dengan sekitar 550 anggota. Koperasi ini berproduksi sejak 1952 dan membuat sekitar dua juta botol Moscatel Clássico setiap tahun.', ar: 'أديغا دي فافايوس تعاونية فيها نحو 550 عضوا. تنتج منذ 1952، وتصنع نحو مليوني زجاجة في السنة من موسكاتيل كلاسيكو.'
  }
});

// Fontes: Wines of Portugal, Vinho Moscatel (https://winesofportugal.com/en/portuguese-wines/wine-styles/vinho-moscatel/);
// Agroportal (https://www.agroportal.pt/adega-de-favaios-conquista-seis-medalhas-de-ouro-no-concurso-internacional-mundus-vini/).
dadosAcrescentar('enciclopedia', {
  id: 'favaios_planalto',
  nivelMinimo: 21,
  titulo: { pt: 'O planalto e os três anos', en: 'The Plateau and the Three Years', es: 'La meseta y los tres años', fr: 'Le plateau et les trois ans', de: 'Das Hochplateau und die drei Jahre', it: 'L’altopiano e i tre anni', uk: 'Плато й три роки', ru: 'Плато и три года', hi: 'पठार और तीन साल', ind: 'Dataran tinggi dan tiga tahun', ar: 'الهضبة والسنوات الثلاث' },
  texto: {
    pt: 'O Moscatel Clássico tem um estágio mínimo de 3 anos. A casta cresce sobretudo à volta de Alijó e de Favaios, a grande altitude.',
    en: 'Moscatel Clássico has a minimum ageing period of 3 years. The grape grows mostly around Alijó and Favaios, at high altitude.',
    es: 'El Moscatel Clássico tiene un mínimo de 3 años de crianza. La uva crece sobre todo alrededor de Alijó y de Favaios, a gran altitud.',
    fr: 'Le Moscatel Clássico a un vieillissement minimum de 3 ans. Le cépage pousse surtout autour d’Alijó et de Favaios, à haute altitude.',
    de: 'Der Moscatel Clássico hat eine Mindestreifezeit von 3 Jahren. Die Rebsorte wächst vor allem rund um Alijó und Favaios in großer Höhe.', it: 'Il Moscatel Clássico ha un affinamento minimo di 3 anni. L’uva cresce soprattutto intorno ad Alijó e a Favaios, ad alta quota.', uk: 'Moscatel Clássico витримують щонайменше 3 роки. Сорт росте переважно довкола Alijó і Favaios, високо над рівнем моря.', ru: 'Классический мускат выдерживают не меньше 3 лет. Этот сорт растёт в основном вокруг Алижо и Фаваюша, высоко над морем.', hi: 'मुश्कातेल क्लासिकु को कम से कम 3 साल ठहराया जाता है। यह क़िस्म ज़्यादातर आलिज़ो और फ़ावाइउश के आसपास, बहुत ऊँचाई पर उगती है।', ind: 'Moscatel Clássico disimpan paling sedikit 3 tahun sebelum dijual. Varietasnya terutama tumbuh di sekitar Alijó dan Favaios, di dataran yang tinggi sekali.', ar: 'يتعتق موسكاتيل كلاسيكو 3 سنوات على الأقل. وينمو الصنف خصوصا حول أليجو وفافايوس، على ارتفاع كبير.'
  }
});

// Nível 22, «Moscatel do Alto Douro» (o Douro, a seguir ao 21): as 3 histórias que o capítulo 22 (dados/capitulos.js) pede. Só a primeira leva imagem.
// Fontes: UNESCO, Alto Douro Wine Region (https://whc.unesco.org/document/151610);
// Renascença, «Despovoamento do Douro: património mundial preocupa coordenador da candidatura» (https://rr.pt/noticia/pais/2021/12/08/despovoamento-do-douro-patrimonio-mundial-preocupa-coordenador-da-candidatura/263797/).
dadosAcrescentar('enciclopedia', {
  id: 'douro_1756',
  imagem: 'assets/ecras/marco_do_douro.jpg',
  nivelMinimo: 22,
  titulo: { pt: 'A região mais antiga', en: 'The Oldest Region', es: 'La región más antigua', fr: 'La plus ancienne région', de: 'Die älteste Region', it: 'La regione più antica', uk: 'Найдавніший край', ru: 'Самый старый регион', hi: 'सबसे पुराना क्षेत्र', ind: 'Kawasan tertua', ar: 'أقدم منطقة' },
  texto: {
    pt: 'A 10 de setembro de 1756, uma Carta Régia criou a Companhia Geral da Agricultura das Vinhas do Alto Douro e marcou a região. É a mais antiga região vitícola demarcada e regulamentada.',
    en: 'On 10 September 1756, a Royal Charter created the General Company for the Agriculture of the Vineyards of the Alto Douro and demarcated the region. It is the oldest demarcated and regulated wine region.',
    es: 'El 10 de septiembre de 1756, una Carta Regia creó la Compañía General de la Agricultura de las Viñas del Alto Duero y delimitó la región. Es la región vitícola delimitada y regulada más antigua.',
    fr: 'Le 10 septembre 1756, une Charte royale a créé la Compagnie générale de l’agriculture des vignobles du Haut-Douro et a délimité la région. C’est la plus ancienne région viticole délimitée et réglementée.',
    de: 'Am 10. September 1756 gründete ein königlicher Erlass die Allgemeine Gesellschaft für den Weinbau im Alto Douro und grenzte die Region ab. Sie ist die älteste abgegrenzte und geregelte Weinbauregion.', it: 'Il 10 settembre 1756, una Carta Régia creò la Compagnia Generale dell’Agricoltura delle Vigne dell’Alto Douro e delimitò la regione. È la più antica regione vitivinicola delimitata e regolamentata.', uk: '10 вересня 1756 року королівська грамота створила Загальну компанію виноградарства Alto Douro й окреслила межі краю. Це найдавніший виноробний край із визначеними межами й правилами.', ru: '10 сентября 1756 года королевская грамота создала Генеральную компанию сельского хозяйства виноградников Алту-Дору и обозначила границы региона. Это самый старый демаркированный и регулируемый винодельческий регион.', hi: '10 सितंबर 1756 को एक राजकीय आदेश-पत्र ने आल्तु दोरु अंगूर-बाग़ कृषि महा-कंपनी बनाई और क्षेत्र की सीमा तय की। यह सबसे पुराना सीमांकित और नियमों से बँधा अंगूर-उत्पादक क्षेत्र है।', ind: 'Pada 10 September 1756, sebuah Carta Régia mendirikan Companhia Geral da Agricultura das Vinhas do Alto Douro dan menandai batas kawasan itu. Inilah kawasan anggur tertua yang batasnya ditetapkan dan diatur.', ar: 'في 10 سبتمبر 1756 أنشأ مرسوم ملكي الشركة العامة لزراعة كروم ألتو دورو، وحدد المنطقة. وهي أقدم منطقة كروم محددة ومنظمة.'
  }
});

// Fontes: UNESCO, Alto Douro Wine Region, documento da classificação (https://whc.unesco.org/document/217598);
// Renascença (https://rr.pt/noticia/pais/2021/12/08/despovoamento-do-douro-patrimonio-mundial-preocupa-coordenador-da-candidatura/263797/).
dadosAcrescentar('enciclopedia', {
  id: 'douro_unesco',
  nivelMinimo: 22,
  titulo: { pt: 'Património Mundial', en: 'World Heritage', es: 'Patrimonio Mundial', fr: 'Patrimoine mondial', de: 'Welterbe', it: 'Patrimonio dell’Umanità', uk: 'Світова спадщина', ru: 'Всемирное наследие', hi: 'विश्व धरोहर', ind: 'Warisan Dunia', ar: 'التراث العالمي' },
  texto: {
    pt: 'Em 2001, a UNESCO classificou 24 600 hectares do Alto Douro como Património Mundial. A classificação foi confirmada a 14 de dezembro de 2001.',
    en: 'In 2001, UNESCO listed 24,600 hectares of the Alto Douro as a World Heritage Site. The listing was confirmed on 14 December 2001.',
    es: 'En 2001, la UNESCO declaró 24 600 hectáreas del Alto Duero como Patrimonio Mundial. La declaración se confirmó el 14 de diciembre de 2001.',
    fr: 'En 2001, l’UNESCO a classé 24 600 hectares du Haut-Douro au patrimoine mondial. Le classement a été confirmé le 14 décembre 2001.',
    de: '2001 hat die UNESCO 24 600 Hektar des Alto Douro zum Welterbe erklärt. Die Eintragung wurde am 14. Dezember 2001 bestätigt.', it: 'Nel 2001, l’UNESCO ha classificato 24 600 ettari dell’Alto Douro come Patrimonio dell’Umanità. La classificazione è stata confermata il 14 dicembre 2001.', uk: 'У 2001 році ЮНЕСКО внесло 24 600 гектарів Alto Douro до Світової спадщини. Це рішення підтвердили 14 грудня 2001 року.', ru: 'В 2001 году ЮНЕСКО внесла 24 600 гектаров Алту-Дору в список Всемирного наследия. Решение утвердили 14 декабря 2001 года.', hi: '2001 में यूनेस्को ने आल्तु दोरु के 24 600 हेक्टेयर को विश्व धरोहर घोषित किया। यह घोषणा 14 दिसंबर 2001 को पक्की हुई।', ind: 'Pada 2001, UNESCO menetapkan 24 600 hektare Alto Douro sebagai Warisan Dunia. Penetapan itu dikukuhkan pada 14 Desember 2001.', ar: 'في 2001 أدرجت اليونسكو 24 600 هكتار من ألتو دورو في التراث العالمي. وتأكد التصنيف في 14 ديسمبر 2001.'
  }
});

// Fontes: Alma Tourism, Università di Bologna (https://almatourism.unibo.it/article/download/4647/5044);
// Letras da Universidade do Porto (https://ler.letras.up.pt/uploads/ficheiros/16118.pdf);
// WineTourism, Adega Cooperativa de Favaios (https://www.winetourism.com/es/bodega/adega-cooperativa-de-favaios/).
dadosAcrescentar('enciclopedia', {
  id: 'douro_vales',
  nivelMinimo: 22,
  titulo: { pt: 'Vales fundos e três zonas', en: 'Deep Valleys and Three Zones', es: 'Valles profundos y tres zonas', fr: 'Vallées profondes et trois zones', de: 'Tiefe Täler und drei Zonen', it: 'Valli profonde e tre zone', uk: 'Глибокі долини й три зони', ru: 'Глубокие долины и три зоны', hi: 'गहरी घाटियाँ और तीन इलाक़े', ind: 'Lembah dalam dan tiga zona', ar: 'وديان عميقة وثلاث مناطق' },
  texto: {
    pt: 'A vinha do Douro cresce em vales fundos e encostas íngremes, ao longo do rio Douro e dos seus afluentes. A região tem três zonas: Baixo Corgo, Cima Corgo e Douro Superior. Favaios fica no Cima Corgo.',
    en: 'The Douro vineyards grow in deep valleys and steep slopes along the Douro River and its tributaries. The region has three zones: Baixo Corgo, Cima Corgo and Douro Superior. Favaios is in the Cima Corgo.',
    es: 'La viña del Duero crece en valles profundos y laderas empinadas, a lo largo del río Duero y de sus afluentes. La región tiene tres zonas: Baixo Corgo, Cima Corgo y Douro Superior. Favaios está en el Cima Corgo.',
    fr: 'La vigne du Douro pousse dans des vallées profondes et sur des pentes abruptes, le long du fleuve Douro et de ses affluents. La région compte trois zones : Baixo Corgo, Cima Corgo et Douro Superior. Favaios se trouve dans le Cima Corgo.',
    de: 'Der Wein im Douro wächst in tiefen Tälern und an steilen Hängen, entlang des Flusses Douro und seiner Nebenflüsse. Die Region hat drei Zonen: Baixo Corgo, Cima Corgo und Douro Superior. Favaios liegt im Cima Corgo.', it: 'La vigna del Douro cresce in valli profonde e su pendii ripidi, lungo il fiume Douro e i suoi affluenti. La regione ha tre zone: Baixo Corgo, Cima Corgo e Douro Superior. Favaios si trova nel Cima Corgo.', uk: 'Виноградники Douro ростуть у глибоких долинах і на крутих схилах уздовж річки Douro та її приток. Край має три зони: Baixo Corgo, Cima Corgo і Douro Superior. Favaios лежить у Cima Corgo.', ru: 'Виноградники Дору растут в глубоких долинах и на крутых склонах, вдоль реки Дору и её притоков. В регионе три зоны: Байшу-Коргу, Сима-Коргу и Верхнее Дору. Фаваюш находится в Сима-Коргу.', hi: 'दोरु के अंगूर-बाग़ गहरी घाटियों और खड़ी ढलानों पर, दोरु नदी और उसकी सहायक नदियों के किनारे उगते हैं। क्षेत्र के तीन इलाक़े हैं: बाइशु कोर्गु, सीमा कोर्गु और दोरु सुपेरियोर। फ़ावाइउश सीमा कोर्गु में है।', ind: 'Kebun anggur Douro tumbuh di lembah-lembah dalam dan lereng-lereng curam, di sepanjang sungai Douro dan anak-anak sungainya. Kawasan ini punya tiga zona: Baixo Corgo, Cima Corgo, dan Douro Superior. Favaios terletak di Cima Corgo.', ar: 'ينمو كرم دورو في وديان عميقة ومنحدرات شديدة، على طول نهر دورو وروافده. وفي المنطقة ثلاث مناطق: بايشو كورغو، وسيما كورغو، ودورو سوبيريور. وفافايوس في سيما كورغو.'
  }
});

// Fontes: Wikipédia, Barco Rabelo (https://pt.wikipedia.org/wiki/Barco_Rabelo);
// Wikipedia, Rabelo boat (https://en.wikipedia.org/wiki/Rabelo_boat);
// IVDP, XL Regata dos Barcos Rabelos 2024 (https://www.ivdp.pt/pt/comunicacao/noticias/xl-regata-dos-barcos-rabelos-2024/).
dadosAcrescentar('enciclopedia', {
  id: 'rabelo_barco',
  imagem: 'assets/ecras/barco_rabelo_pipas.jpg',
  nivelMinimo: 23,
  titulo: { pt: 'O barco rabelo', en: 'The Rabelo Boat', es: 'El barco rabelo', fr: 'Le bateau rabelo', de: 'Das Rabelo-Boot', it: 'La barca rabelo', uk: 'Човен rabelo', ru: 'Лодка рабелу', hi: 'राबेलु नाव', ind: 'Perahu rabelo', ar: 'قارب الرابيلو' },
  texto: {
    pt: 'O rabelo é um barco típico do Douro, de fundo chato e vela quadrada. Levava as pipas de vinho rio abaixo e governava-se com um remo muito comprido, na popa.',
    en: 'The rabelo is a typical Douro boat, with a flat bottom and a square sail. It carried the wine barrels down the river and was steered with a very long oar at the stern.',
    es: 'El rabelo es un barco típico del Duero, de fondo plano y vela cuadrada. Llevaba las pipas de vino río abajo y se gobernaba con un remo muy largo, en la popa.',
    fr: 'Le rabelo est un bateau typique du Douro, à fond plat et à voile carrée. Il transportait les pipes de vin en descendant le fleuve et se manœuvrait avec une très longue rame, à la poupe.',
    de: 'Das Rabelo ist ein typisches Boot des Douro, mit flachem Boden und viereckigem Segel. Es brachte die Weinfässer den Fluss hinunter und wurde mit einem sehr langen Ruder am Heck gesteuert.', it: 'Il rabelo è una barca tipica del Douro, a fondo piatto e vela quadra. Portava le botti di vino lungo il fiume e si governava con un remo molto lungo, a poppa.', uk: 'Rabelo — типовий човен Douro з пласким дном і прямим вітрилом. Він возив бочки вина вниз по річці, а керували ним дуже довгим веслом на кормі.', ru: 'Рабелу: типичная лодка Дору, с плоским дном и прямым парусом. Она возила бочки с вином вниз по реке, а правили ею очень длинным веслом на корме.', hi: 'राबेलु दोरु की एक ख़ास नाव है, सपाट तले और चौकोर पाल वाली। यह वाइन के पीपे नदी में नीचे की ओर ले जाती थी और पीछे लगे बहुत लंबे चप्पू से चलाई जाती थी।', ind: 'Rabelo adalah perahu khas Douro, berlunas datar dan berlayar segi empat. Perahu ini membawa tong-tong anggur menyusuri sungai ke hilir dan dikemudikan dengan dayung yang panjang sekali, di buritan.', ar: 'الرابيلو قارب نموذجي من دورو، مسطح القاع بشراع مربع. كان ينقل براميل النبيذ نزولا في النهر، ويوجه بمجداف طويل جدا في المؤخرة.'
  }
});

// Fontes: Visit Portugal (https://www.visitportugal.com/en/node/329677);
// IVDP, XL Regata dos Barcos Rabelos 2024 (https://www.ivdp.pt/pt/comunicacao/noticias/xl-regata-dos-barcos-rabelos-2024/).
dadosAcrescentar('enciclopedia', {
  id: 'rabelo_gaia',
  nivelMinimo: 23,
  titulo: { pt: 'Do Douro às caves de Gaia', en: 'From the Douro to the Gaia Cellars', es: 'Del Duero a las bodegas de Gaia', fr: 'Du Douro aux caves de Gaia', de: 'Vom Douro zu den Kellern von Gaia', it: 'Dal Douro alle cantine di Gaia', uk: 'Від Douro до винних погребів Gaia', ru: 'От Дору до погребов Гаи', hi: 'दोरु से गाइया के तहख़ानों तक', ind: 'Dari Douro ke gudang anggur Gaia', ar: 'من دورو إلى أقبية غايا' },
  texto: {
    pt: 'Os rabelos levavam as pipas de vinho das vinhas do Alto Douro até às caves de Vila Nova de Gaia, em frente ao Porto. É lá que o vinho do Porto envelhece, antes de seguir para o mundo.',
    en: 'The rabelos carried the wine barrels from the Alto Douro vineyards to the cellars of Vila Nova de Gaia, across from Porto. That is where Port wine ages, before travelling on to the world.',
    es: 'Los rabelos llevaban las pipas de vino desde las viñas del Alto Duero hasta las bodegas de Vila Nova de Gaia, frente a Oporto. Allí envejece el vino de Oporto, antes de seguir hacia el mundo.',
    fr: 'Les rabelos transportaient les pipes de vin des vignes du Haut-Douro jusqu’aux caves de Vila Nova de Gaia, en face de Porto. C’est là que le vin de Porto vieillit, avant de partir vers le monde.',
    de: 'Die Rabelos brachten die Weinfässer von den Weinbergen des Alto Douro zu den Kellern von Vila Nova de Gaia, gegenüber von Porto. Dort reift der Portwein, bevor er in die Welt hinausfährt.', it: 'I rabelo portavano le botti di vino dalle vigne dell’Alto Douro fino alle cantine di Vila Nova de Gaia, di fronte a Porto. È lì che il vino di Porto invecchia, prima di partire per il mondo.', uk: 'Човни rabelo возили бочки вина з виноградників Alto Douro до винних погребів Vila Nova de Gaia, навпроти Porto. Саме там старіє портвейн, перш ніж вирушити у світ.', ru: 'Лодки рабелу возили бочки с вином от виноградников Алту-Дору до погребов Вила-Нова-ди-Гаи, напротив Порту. Именно там стареет портвейн, прежде чем отправиться в мир.', hi: 'राबेलु नावें आल्तु दोरु के अंगूर-बाग़ों से वाइन के पीपे पोर्टो के सामने, वीला नोवा दि गाइया के तहख़ानों तक ले जाती थीं। वहीं पोर्ट वाइन पुरानी होती है, फिर दुनिया भर में जाती है।', ind: 'Perahu rabelo membawa tong-tong anggur dari kebun-kebun anggur Alto Douro ke gudang-gudang anggur di Vila Nova de Gaia, di seberang Porto. Di sanalah anggur Porto menua, sebelum dikirim ke seluruh dunia.', ar: 'كانت قوارب الرابيلو تنقل براميل النبيذ من كروم ألتو دورو إلى أقبية فيلا نوفا دي غايا، قبالة بورتو. وهناك يتعتق نبيذ بورتو قبل أن يسافر إلى العالم.'
  }
});

// Fontes: Wikipedia, Rabelo boat (https://en.wikipedia.org/wiki/Rabelo_boat);
// IVDP, XL Regata dos Barcos Rabelos 2024 (https://www.ivdp.pt/pt/comunicacao/noticias/xl-regata-dos-barcos-rabelos-2024/).
dadosAcrescentar('enciclopedia', {
  id: 'rabelo_regata',
  nivelMinimo: 23,
  titulo: { pt: 'A regata dos rabelos', en: 'The Rabelo Regatta', es: 'La regata de los rabelos', fr: 'La régate des rabelos', de: 'Die Rabelo-Regatta', it: 'La regata dei rabelo', uk: 'Регата човнів rabelo', ru: 'Регата рабелу', hi: 'राबेलु नावों की दौड़', ind: 'Lomba rabelo', ar: 'سباق الرابيلو' },
  texto: {
    pt: 'Todos os anos, a 24 de junho, os rabelos fazem uma regata nas festas de São João do Porto. Em 2024 foi a 40.ª, com as velas erguidas e o nome de cada marca de vinho.',
    en: 'Every year, on 24 June, the rabelos hold a regatta during the São João festivities in Porto. In 2024 it was the 40th, with sails raised and the name of each wine brand.',
    es: 'Todos los años, el 24 de junio, los rabelos hacen una regata en las fiestas de San Juan de Oporto. En 2024 fue la 40.ª, con las velas izadas y el nombre de cada marca de vino.',
    fr: 'Chaque année, le 24 juin, les rabelos font une régate pendant les fêtes de la Saint-Jean à Porto. En 2024, c’était la 40ᵉ, avec les voiles hissées et le nom de chaque marque de vin.',
    de: 'Jedes Jahr am 24. Juni veranstalten die Rabelos eine Regatta beim Johannisfest in Porto. 2024 war es die 40., mit gesetzten Segeln und dem Namen jeder Weinmarke.', it: 'Ogni anno, il 24 giugno, i rabelo fanno una regata durante le feste di San Giovanni di Porto. Nel 2024 è stata la 40.ª, con le vele spiegate e il nome di ogni marchio di vino.', uk: 'Щороку 24 червня човни rabelo влаштовують регату на святі São João у Porto. У 2024 році вона була 40-ю, з піднятими вітрилами й назвою кожної винної марки.', ru: 'Каждый год, 24 июня, лодки рабелу устраивают регату на празднике святого Иоанна в Порту. В 2024 году прошла 40-я регата, с поднятыми парусами и названием каждой винной марки.', hi: 'हर साल 24 जून को, पोर्टो के साउँ ज़ुआउँ त्योहार में राबेलु नावों की दौड़ होती है। 2024 में यह 40वीं दौड़ थी, पाल ऊपर उठाए और हर वाइन-ब्रांड के नाम के साथ।', ind: 'Setiap tahun, pada 24 Juni, perahu-perahu rabelo mengadakan lomba layar dalam pesta Santo Yohanes di Porto. Pada 2024 lomba itu yang ke-40, dengan layar terkembang bertuliskan nama setiap merek anggur.', ar: 'كل سنة، في 24 يونيو، تقيم قوارب الرابيلو سباقا في أعياد ساو جواو في بورتو. وفي 2024 كان السباق رقم 40، بالأشرعة المرفوعة واسم كل علامة نبيذ.'
  }
});

// Nível 24, «Moscatel do Porto» (o Douro chega ao Porto, a seguir ao 23): as 3 histórias que o capítulo 24 (dados/capitulos.js) pede. Só a segunda leva imagem.
// Fontes: UNESCO, Historic Centre of Oporto, Luiz I Bridge and Monastery of Serra do Pilar (https://whc.unesco.org/en/list/755).
dadosAcrescentar('enciclopedia', {
  id: 'porto_centro',
  nivelMinimo: 24,
  titulo: { pt: 'O centro histórico do Porto', en: 'The Historic Centre of Porto', es: 'El centro histórico de Oporto', fr: 'Le centre historique de Porto', de: 'Das historische Zentrum von Porto', it: 'Il centro storico di Porto', uk: 'Історичний центр Porto', ru: 'Исторический центр Порту', hi: 'पोर्टो का ऐतिहासिक केंद्र', ind: 'Pusat Bersejarah Porto', ar: 'مركز بورتو التاريخي' },
  texto: {
    pt: 'O centro histórico do Porto é Património Mundial da UNESCO desde 1996. Fica nas colinas sobre a foz do Douro e tem 2000 anos: os romanos chamaram-lhe Portus, o nome do «porto».',
    en: 'The historic centre of Porto has been a UNESCO World Heritage Site since 1996. It stands on the hills above the mouth of the Douro and is 2000 years old: the Romans called it Portus, the name for a “port”.',
    es: 'El centro histórico de Oporto es Patrimonio Mundial de la UNESCO desde 1996. Está en las colinas sobre la desembocadura del Duero y tiene 2000 años: los romanos lo llamaron Portus, el nombre del «puerto».',
    fr: 'Le centre historique de Porto est classé au patrimoine mondial de l’UNESCO depuis 1996. Il s’étend sur les collines au-dessus de l’embouchure du Douro et a 2000 ans : les Romains l’ont appelé Portus, le nom du « port ».',
    de: 'Das historische Zentrum von Porto gehört seit 1996 zum UNESCO-Welterbe. Es liegt auf den Hügeln über der Mündung des Douro und ist 2000 Jahre alt: Die Römer nannten es Portus, den Namen für «Hafen».',
    it: 'Il centro storico di Porto è Patrimonio dell’Umanità dell’UNESCO dal 1996. Sorge sulle colline sopra la foce del Douro e ha 2000 anni: i Romani lo chiamarono Portus, il nome del «porto».',
    uk: 'Історичний центр Porto — Світова спадщина ЮНЕСКО з 1996 року. Він розкинувся на пагорбах над гирлом Douro і має 2000 років: римляни назвали його Portus, тобто «порт».',
    ru: 'Исторический центр Порту входит в список Всемирного наследия ЮНЕСКО с 1996 года. Он стоит на холмах над устьем Дору, ему 2000 лет: римляне назвали его Портус, то есть «порт».',
    hi: 'पोर्टो का ऐतिहासिक केंद्र 1996 से यूनेस्को की विश्व धरोहर है। यह दोरु के मुहाने के ऊपर पहाड़ियों पर बसा है और 2000 साल पुराना है: रोमनों ने इसे पोर्तुस कहा, यानी «बंदरगाह»।',
    ind: 'Pusat bersejarah Porto adalah Warisan Dunia UNESCO sejak 1996. Letaknya di perbukitan di atas muara Douro dan umurnya 2000 tahun: bangsa Romawi menamainya Portus, nama untuk «pelabuhan».',
    ar: 'مركز بورتو التاريخي من التراث العالمي لليونسكو منذ 1996. يقع على التلال المطلة على مصب دورو، وعمره 2000 سنة: سماه الرومان بورتوس، أي «الميناء».'
  }
});

// Fontes: Wikipédia, Ponte de D. Luís (Porto) (https://pt.wikipedia.org/wiki/Ponte_de_D._Lu%C3%ADs_(Porto));
// UNESCO, Historic Centre of Oporto, Luiz I Bridge and Monastery of Serra do Pilar (https://whc.unesco.org/en/list/755).
dadosAcrescentar('enciclopedia', {
  id: 'porto_ponte',
  imagem: 'assets/ecras/ponte_luis_porto.jpg',
  nivelMinimo: 24,
  titulo: { pt: 'A ponte de dois andares', en: 'The Two-Level Bridge', es: 'El puente de dos pisos', fr: 'Le pont à deux étages', de: 'Die Brücke mit zwei Ebenen', it: 'Il ponte a due piani', uk: 'Міст на два яруси', ru: 'Мост в два яруса', hi: 'दो मंज़िलों वाला पुल', ind: 'Jembatan Dua Tingkat', ar: 'الجسر ذو الطابقين' },
  texto: {
    pt: 'A Ponte Luís I liga o Porto a Vila Nova de Gaia por cima do Douro. É de ferro, tem dois tabuleiros, um por cima do outro, e foi construída entre 1881 e 1886.',
    en: 'The Luís I Bridge links Porto to Vila Nova de Gaia above the Douro. It is made of iron, has two decks, one above the other, and was built between 1881 and 1886.',
    es: 'El Puente Luís I une Oporto con Vila Nova de Gaia por encima del Duero. Es de hierro, tiene dos tableros, uno encima del otro, y se construyó entre 1881 y 1886.',
    fr: 'Le pont Luís I relie Porto à Vila Nova de Gaia au-dessus du Douro. Il est en fer, a deux tabliers, l’un au-dessus de l’autre, et a été construit entre 1881 et 1886.',
    de: 'Die Luís-I.-Brücke verbindet Porto über den Douro hinweg mit Vila Nova de Gaia. Sie ist aus Eisen, hat zwei Ebenen, eine über der anderen, und wurde zwischen 1881 und 1886 gebaut.',
    it: 'Il Ponte Luís I collega Porto a Vila Nova de Gaia sopra il Douro. È di ferro, ha due impalcati, uno sopra l’altro, ed è stato costruito tra il 1881 e il 1886.',
    uk: 'Міст Luís I з’єднує Porto з Vila Nova de Gaia над Douro. Він залізний, має два настили, один над одним, і його збудували між 1881 і 1886 роками.',
    ru: 'Мост Луиша I соединяет Порту с Вила-Нова-ди-Гаей над Дору. Он железный, у него два настила, один над другим, и построили его между 1881 и 1886 годами.',
    hi: 'लुइश प्रथम पुल पोर्टो को वीला नोवा दि गाइया से दोरु के ऊपर जोड़ता है। यह लोहे का है, इसके दो तल हैं, एक के ऊपर एक, और यह 1881 से 1886 के बीच बना।',
    ind: 'Jembatan Luís I menghubungkan Porto dengan Vila Nova de Gaia di atas Douro. Jembatan ini terbuat dari besi, punya dua dek, satu di atas yang lain, dan dibangun antara 1881 dan 1886.',
    ar: 'يربط جسر لويش الأول بورتو بفيلا نوفا دي غايا فوق دورو. وهو من حديد وله طابقان، أحدهما فوق الآخر، وقد بني بين 1881 و1886.'
  }
});

// Fontes: IVDP, Vinhos do Porto, Introdução (https://www.ivdp.pt/pt/vinhos/vinhos-do-porto/introducao/);
// IVDP, As aguardentes destinadas à elaboração de vinho do Porto (https://www.ivdp.pt/pt/comunicacao/noticias/as-aguardentes-destinadas-a-elaboracao-de-vinho-do-porto/).
dadosAcrescentar('enciclopedia', {
  id: 'porto_aguardente',
  nivelMinimo: 24,
  titulo: { pt: 'O Porto e o Moscatel do Douro', en: 'Port and the Douro Moscatel', es: 'El Oporto y el Moscatel del Duero', fr: 'Le Porto et le Moscatel du Douro', de: 'Der Portwein und der Moscatel vom Douro', it: 'Porto e il Moscatel del Douro', uk: 'Porto і Moscatel з Douro', ru: 'Порту и мускат из Дору', hi: 'पोर्ट वाइन और दोरु का मुश्कातेल', ind: 'Porto dan Moscatel Douro', ar: 'بورتو وموسكاتيل دورو' },
  texto: {
    pt: 'O vinho do Porto faz-se parando a fermentação do mosto com aguardente de uva. A aguardente do Porto e a do Moscatel do Douro são certificadas pelo mesmo instituto, o IVDP.',
    en: 'Port wine is made by stopping the fermentation of the must with grape spirit. The spirit for Port and for the Douro Moscatel is certified by the same institute, the IVDP.',
    es: 'El vino de Oporto se hace parando la fermentación del mosto con aguardiente de uva. El aguardiente del Oporto y el del Moscatel del Duero los certifica el mismo instituto, el IVDP.',
    fr: 'Le vin de Porto se fait en arrêtant la fermentation du moût avec de l’eau-de-vie de raisin. L’eau-de-vie du Porto et celle du Moscatel du Douro sont certifiées par le même institut, l’IVDP.',
    de: 'Portwein entsteht, indem man die Gärung des Mostes mit Traubenbranntwein stoppt. Der Branntwein für den Portwein und für den Moscatel vom Douro wird vom selben Institut zertifiziert, dem IVDP.',
    it: 'Il vino di Porto si fa fermando la fermentazione del mosto con acquavite di vino. L’acquavite del Porto e quella del Moscatel del Douro sono certificate dallo stesso istituto, l’IVDP.',
    uk: 'Портвейн роблять, зупиняючи бродіння сусла винним спиртом. Спирт для портвейну й для Moscatel з Douro сертифікує той самий інститут, IVDP.',
    ru: 'Портвейн делают, останавливая брожение сусла винным спиртом. Спирт для портвейна и для муската из Дору сертифицирует один и тот же институт, ИВДП.',
    hi: 'पोर्ट वाइन तब बनती है जब अंगूर-रस के किण्वन को अंगूरी ब्रांडी से रोक दिया जाता है। पोर्ट की ब्रांडी और दोरु के मुश्कातेल की ब्रांडी, दोनों को एक ही संस्थान, आईवीडीपी, प्रमाणित करता है।',
    ind: 'Anggur Porto dibuat dengan menghentikan fermentasi sari anggur memakai brendi anggur. Brendi untuk Porto dan untuk Moscatel Douro disertifikasi oleh lembaga yang sama, IVDP.',
    ar: 'يصنع نبيذ بورتو بإيقاف تخمر العصير بعرق النبيذ. وعرق بورتو وعرق موسكاتيل دورو يصدق عليهما المعهد نفسه، IVDP.'
  }
});

// Nível 25, «Moscatel do Minho» (Parte 3, O País, o Minho, a seguir ao Porto do 24): as 3 histórias que o capítulo 25 (dados/capitulos.js) pede. Só a segunda leva imagem.
// Fontes: CVRVV, História da Região (https://www.cvrvv.pt/pt/regiao/historia-da-regiao/);
// CVRVV, Perfis do Vinho Verde (https://www.cvrvv.pt/pt/vinhos/);
// CVRVV, Denominação de Origem Vinho Verde (https://www.cvrvv.pt/pt/regiao/denominacao-de-origem-vinho-verde/).
dadosAcrescentar('enciclopedia', {
  id: 'verde_1908',
  nivelMinimo: 25,
  titulo: { pt: 'Verde desde 1908', en: 'Green Since 1908', es: 'Verde desde 1908', fr: 'Vert depuis 1908', de: 'Grün seit 1908', it: 'Verde dal 1908', uk: 'Зелене з 1908 року', ru: 'Зелёное с 1908 года', hi: '1908 से हरा', ind: 'Hijau sejak 1908', ar: 'أخضر منذ 1908' },
  texto: {
    pt: 'A região dos Vinhos Verdes foi demarcada a 18 de setembro de 1908, no noroeste de Portugal. Tem nove sub-regiões e é a maior denominação de origem do país.',
    en: 'The Vinho Verde region was demarcated on 18 September 1908, in the northwest of Portugal. It has nine sub-regions and is the largest appellation of origin in the country.',
    es: 'La región de los Vinhos Verdes se delimitó el 18 de septiembre de 1908, en el noroeste de Portugal. Tiene nueve subregiones y es la mayor denominación de origen del país.',
    fr: 'La région des Vinhos Verdes a été délimitée le 18 septembre 1908, dans le nord-ouest du Portugal. Elle compte neuf sous-régions et c’est la plus grande appellation d’origine du pays.',
    de: 'Die Region der Vinhos Verdes wurde am 18. September 1908 im Nordwesten Portugals abgegrenzt. Sie hat neun Unterregionen und ist das größte Herkunftsgebiet des Landes.',
    it: 'La regione dei Vinhos Verdes è stata delimitata il 18 settembre 1908, nel nord-ovest del Portogallo. Ha nove sottoregioni ed è la più grande denominazione di origine del Paese.',
    uk: 'Регіон Vinhos Verdes демаркували 18 вересня 1908 року, на північному заході Португалії. Він має дев’ять субрегіонів і є найбільшим найменуванням за походженням у країні.',
    ru: 'Регион Винью-Верде демаркировали 18 сентября 1908 года, на северо-западе Португалии. В нём девять субрегионов, и это самое большое наименование по происхождению в стране.',
    hi: 'विन्यु वेर्द का क्षेत्र 18 सितंबर 1908 को पुर्तगाल के उत्तर-पश्चिम में सीमांकित किया गया। इसके नौ उप-क्षेत्र हैं और यह देश का सबसे बड़ा उत्पत्ति पदनाम है।',
    ind: 'Wilayah Vinhos Verdes ditetapkan batasnya pada 18 September 1908, di barat laut Portugal. Wilayah ini punya sembilan subwilayah dan merupakan denominasi asal terbesar di negara itu.',
    ar: 'رسمت حدود منطقة فينيو فيردي في 18 سبتمبر 1908، في شمال غرب البرتغال. ولها تسع مناطق فرعية، وهي أكبر تسمية منشأ في البلاد.'
  }
});

// Fontes: CVRVV, A Vinha (https://www.cvrvv.pt/pt/os-vinhos/vinha/).
dadosAcrescentar('enciclopedia', {
  id: 'verde_ramada',
  imagem: 'assets/ecras/ramada_vinho_verde.jpg',
  nivelMinimo: 25,
  titulo: { pt: 'A vinha lá no alto', en: 'The Vineyard Up High', es: 'La viña allá arriba', fr: 'La vigne là-haut', de: 'Der Weinberg ganz oben', it: 'La vigna lassù', uk: 'Виноградник угорі', ru: 'Виноградник наверху', hi: 'ऊँचाई पर अंगूर-बाग़', ind: 'Kebun Anggur di Atas Sana', ar: 'الكرم في الأعلى' },
  texto: {
    pt: 'Nos Vinhos Verdes, no século XVII chegou o milho e as videiras foram para a beira dos campos. Subiram às árvores e às ramadas, sobre pilares de granito, para não roubarem terra à comida.',
    en: 'In the Vinho Verde region, in the 17th century maize arrived and the vines were moved to the edges of the fields. They climbed up trees and onto ramadas, on granite pillars, so as not to take land from food crops.',
    es: 'En los Vinhos Verdes, en el siglo XVII llegó el maíz y las vides pasaron al borde de los campos. Subieron a los árboles y a las ramadas, sobre pilares de granito, para no quitarle tierra a la comida.',
    fr: 'Dans la région des Vinhos Verdes, au XVIIe siècle, le maïs est arrivé et les vignes ont été reléguées au bord des champs. Elles sont montées dans les arbres et sur des ramadas, sur des piliers de granit, pour ne pas prendre la place des cultures qui nourrissent.',
    de: 'In der Region der Vinhos Verdes kam im 17. Jahrhundert der Mais, und die Reben zogen an den Rand der Felder. Sie kletterten auf Bäume und auf Ramadas, gestützt auf Granitpfeiler, um den Nahrungspflanzen kein Ackerland wegzunehmen.',
    it: 'Nei Vinhos Verdes, nel XVII secolo arrivò il mais e le viti furono spostate ai margini dei campi. Salirono sugli alberi e sulle ramadas, su pilastri di granito, per non rubare terra al cibo.',
    uk: 'У Vinhos Verdes у XVII столітті прийшла кукурудза, і лози перенесли на край полів. Вони піднялися на дерева й на ramadas, на гранітних стовпах, щоб не забирати землю в їжі.',
    ru: 'В Винью-Верде в XVII веке пришла кукуруза, и лозы перенесли на край полей. Они поднялись на деревья и на рамады, на гранитных столбах, чтобы не отнимать землю у еды.',
    hi: 'विन्यु वेर्द में XVII सदी में मक्का आया और अंगूर की बेलें खेतों के किनारे चली गईं। वे पेड़ों पर और रामादाओं पर चढ़ गईं, ग्रेनाइट के खंभों के ऊपर, ताकि खाने की फ़सलों से ज़मीन न छीनें।',
    ind: 'Di Vinhos Verdes, pada abad XVII jagung datang dan pohon anggur dipindahkan ke tepi ladang. Tanaman itu memanjat pohon dan ramada, di atas tiang granit, supaya tidak merebut tanah dari bahan pangan.',
    ar: 'في فينيو فيردي، في القرن XVII وصلت الذرة، فانتقلت الكروم إلى حواف الحقول. وتسلقت الأشجار والرامادات، فوق أعمدة من الغرانيت، كي لا تأخذ الأرض من الطعام.'
  }
});

// Fontes: CVRVV, Solos e Climas (https://www.cvrvv.pt/pt/os-vinhos/solos-e-climas/);
// CVRVV, Denominação de Origem Vinho Verde (https://www.cvrvv.pt/pt/regiao/denominacao-de-origem-vinho-verde/);
// Wikipédia, Alvarinho (https://pt.wikipedia.org/wiki/Alvarinho).
dadosAcrescentar('enciclopedia', {
  id: 'verde_alvarinho',
  nivelMinimo: 25,
  titulo: { pt: 'Monção e Melgaço', en: 'Monção e Melgaço', es: 'Monção e Melgaço', fr: 'Monção e Melgaço', de: 'Monção e Melgaço', it: 'Monção e Melgaço', uk: 'Monção e Melgaço', ru: 'Монсан-и-Мелгасу', hi: 'मोंसाउँ इ मेलगासु', ind: 'Monção e Melgaço', ar: 'مونساو إي ميلغاسو' },
  texto: {
    pt: 'Monção e Melgaço é uma das nove sub-regiões dos Vinhos Verdes. Rodeada de montanhas, que a protegem dos ventos do mar, tem invernos mais frios e verões mais quentes, e é a terra do Alvarinho.',
    en: 'Monção e Melgaço is one of the nine sub-regions of Vinho Verde. Surrounded by mountains that shield it from the sea winds, it has colder winters and hotter summers, and it is the home of Alvarinho.',
    es: 'Monção e Melgaço es una de las nueve subregiones de los Vinhos Verdes. Rodeada de montañas que la protegen de los vientos del mar, tiene inviernos más fríos y veranos más cálidos, y es la tierra del Alvarinho.',
    fr: 'Monção e Melgaço est l’une des neuf sous-régions des Vinhos Verdes. Entourée de montagnes qui la protègent des vents de la mer, elle a des hivers plus froids et des étés plus chauds, et c’est la terre de l’Alvarinho.',
    de: 'Monção e Melgaço ist eine der neun Unterregionen der Vinhos Verdes. Von Bergen umgeben, die sie vor den Meerwinden schützen, hat sie kältere Winter und heißere Sommer und ist die Heimat des Alvarinho.',
    it: 'Monção e Melgaço è una delle nove sottoregioni dei Vinhos Verdes. Circondata da montagne che la proteggono dai venti del mare, ha inverni più freddi ed estati più calde, ed è la terra dell’Alvarinho.',
    uk: 'Monção e Melgaço є одним із дев’яти субрегіонів Vinhos Verdes. Оточений горами, які захищають його від морських вітрів, він має холодніші зими й спекотніші літа, і це батьківщина Alvarinho.',
    ru: 'Монсан-и-Мелгасу входит в число девяти субрегионов Винью-Верде. Его окружают горы, которые защищают его от морских ветров; зимы здесь холоднее, лето жарче, и это родина сорта Алваринью.',
    hi: 'मोंसाउँ इ मेलगासु विन्यु वेर्द के नौ उप-क्षेत्रों में से एक है। यह पहाड़ों से घिरा है, जो इसे समुद्री हवाओं से बचाते हैं; यहाँ सर्दियाँ ज़्यादा ठंडी और गर्मियाँ ज़्यादा गरम होती हैं, और यह आल्वारिन्यु की धरती है।',
    ind: 'Monção e Melgaço adalah salah satu dari sembilan subwilayah Vinhos Verdes. Dikelilingi pegunungan yang melindunginya dari angin laut, wilayah ini punya musim dingin yang lebih dingin dan musim panas yang lebih panas, dan merupakan tanah asal Alvarinho.',
    ar: 'مونساو إي ميلغاسو واحدة من المناطق الفرعية التسع لفينيو فيردي. تحيط بها الجبال التي تحميها من رياح البحر، وشتاؤها أبرد وصيفها أحر، وهي أرض الألفارينيو.'
  }
});

// Nível 26, «Moscatel do Alentejo» (Parte 3, O País, o Alentejo, a seguir ao Minho do 25): as 3 histórias que o capítulo 26 (dados/capitulos.js) pede. Só a primeira leva imagem.
// Fontes: Wikipédia, Vinho de talha (https://pt.wikipedia.org/wiki/Vinho_de_talha);
// Wikipédia, Vinho do Alentejo (https://pt.wikipedia.org/wiki/Vinho_do_Alentejo).
dadosAcrescentar('enciclopedia', {
  id: 'talha_romana',
  imagem: 'assets/ecras/adega_de_talhas.jpg',
  nivelMinimo: 26,
  titulo: { pt: 'O vinho de talha', en: 'Talha Wine', es: 'El vino de tinaja', fr: 'Le vin de talha', de: 'Der Talha-Wein', it: 'Il vino di talha', uk: 'Вино talha', ru: 'Вино талья', hi: 'ताल्या वाइन', ind: 'Anggur Talha', ar: 'نبيذ التاليا' },
  texto: {
    pt: 'O vinho de talha é uma maneira romana de fazer vinho, ainda viva no Alentejo. As uvas fermentam sozinhas dentro de uma grande talha de barro, e o vinho fica a descansar na mesma talha.',
    en: 'Talha wine is a Roman way of making wine, still alive in the Alentejo. The grapes ferment on their own inside a large clay jar, and the wine is left to rest in the same jar.',
    es: 'El vino de tinaja es una manera romana de hacer vino, aún viva en el Alentejo. Las uvas fermentan solas dentro de una gran tinaja de barro, y el vino queda reposando en la misma tinaja.',
    fr: 'Le vin de talha est une manière romaine de faire le vin, encore vivante dans l’Alentejo. Les raisins fermentent tout seuls dans une grande jarre de terre, et le vin reste à reposer dans la même jarre.',
    de: 'Der Talha-Wein ist eine römische Art, Wein zu machen, die im Alentejo noch lebendig ist. Die Trauben gären von allein in einem großen Tongefäß, und der Wein ruht in demselben Gefäß.',
    it: 'Il vino di talha è un modo romano di fare il vino, ancora vivo nell’Alentejo. Le uve fermentano da sole dentro una grande giara di terracotta, e il vino riposa nella stessa giara.',
    uk: 'Вино talha є римським способом робити вино, який ще живий в Alentejo. Виноград бродить сам у великій глиняній посудині, а вино залишається відпочивати в тій самій посудині.',
    ru: 'Вино талья делают по римскому способу, который ещё жив в Алентежу. Виноград бродит сам в большом глиняном сосуде, а вино остаётся отдыхать в том же сосуде.',
    hi: 'वाइन बनाने का एक रोमन तरीक़ा है ताल्या वाइन, जो आलेंतेज़ु में आज भी जीवित है। अंगूर मिट्टी के एक बड़े मटके के अंदर अपने आप किण्वित होते हैं, और वाइन उसी मटके में आराम करती रहती है।',
    ind: 'Anggur talha adalah cara Romawi membuat anggur, yang masih hidup di Alentejo. Buah anggur berfermentasi sendiri di dalam guci tanah liat yang besar, dan anggur dibiarkan beristirahat di guci yang sama.',
    ar: 'نبيذ التاليا طريقة رومانية لصنع النبيذ، ما زالت حية في ألنتيجو. يتخمر العنب من تلقاء نفسه داخل جرة طينية كبيرة، ثم يبقى النبيذ يرتاح في الجرة نفسها.'
  }
});

// Fontes: Wikipédia, Vila de Frades (https://pt.wikipedia.org/wiki/Vila_de_Frades);
// Wikipédia, Vitifrades (https://pt.wikipedia.org/wiki/Vitifrades);
// Wikipédia, Vinho de talha (https://pt.wikipedia.org/wiki/Vinho_de_talha).
dadosAcrescentar('enciclopedia', {
  id: 'talha_frades',
  nivelMinimo: 26,
  titulo: { pt: 'Vila de Frades', en: 'Vila de Frades', es: 'Vila de Frades', fr: 'Vila de Frades', de: 'Vila de Frades', it: 'Vila de Frades', uk: 'Vila de Frades', ru: 'Вила-ди-Фрадеш', hi: 'विला दि फ़्रादेश', ind: 'Vila de Frades', ar: 'فيلا دي فرادش' },
  texto: {
    pt: 'Vila de Frades, no Alentejo, é considerada a capital do vinho de talha. Em regra no segundo fim de semana de dezembro, as adegas da vila abrem as portas na Vitifrades, a festa do vinho novo.',
    en: 'Vila de Frades, in the Alentejo, is considered the capital of talha wine. As a rule on the second weekend of December, the village’s wineries open their doors at Vitifrades, the new-wine festival.',
    es: 'Vila de Frades, en el Alentejo, está considerada la capital del vino de tinaja. Por lo general, el segundo fin de semana de diciembre, las bodegas de la villa abren sus puertas en la Vitifrades, la fiesta del vino nuevo.',
    fr: 'Vila de Frades, dans l’Alentejo, est considérée comme la capitale du vin de talha. En règle générale, le deuxième week-end de décembre, les chais de la ville ouvrent leurs portes à la Vitifrades, la fête du vin nouveau.',
    de: 'Vila de Frades im Alentejo gilt als die Hauptstadt des Talha-Weins. In der Regel am zweiten Dezemberwochenende öffnen die Kellereien des Ortes bei der Vitifrades, dem Fest des neuen Weins, ihre Türen.',
    it: 'Vila de Frades, nell’Alentejo, è considerata la capitale del vino di talha. Di regola nel secondo fine settimana di dicembre, le cantine del paese aprono le porte alla Vitifrades, la festa del vino novello.',
    uk: 'Vila de Frades в Alentejo вважають столицею вина talha. Зазвичай на другі вихідні грудня винарні містечка відчиняють двері на Vitifrades, святі нового вина.',
    ru: 'Вила-ди-Фрадеш в Алентежу считают столицей вина талья. Как правило, во вторые выходные декабря винодельни городка открывают двери на Витифрадеш, празднике нового вина.',
    hi: 'आलेंतेज़ु का विला दि फ़्रादेश ताल्या वाइन की राजधानी माना जाता है। आम तौर पर दिसंबर के दूसरे सप्ताहांत में क़स्बे की वाइनरियाँ वितिफ़्रादेश, यानी नई वाइन के उत्सव, में अपने दरवाज़े खोल देती हैं।',
    ind: 'Vila de Frades, di Alentejo, dianggap sebagai ibu kota anggur talha. Biasanya pada akhir pekan kedua bulan Desember, kilang anggur di kota kecil itu membuka pintunya pada Vitifrades, pesta anggur baru.',
    ar: 'تعد فيلا دي فرادش في ألنتيجو عاصمة نبيذ التاليا. وفي العادة، في عطلة نهاية الأسبوع الثانية من ديسمبر، تفتح أقبية البلدة أبوابها في فيتيفرادش، عيد النبيذ الجديد.'
  }
});

// Fontes: Wikipédia, Villa romana de São Cucufate (https://pt.wikipedia.org/wiki/Villa_romana_de_S%C3%A3o_Cucufate);
// Wikipédia, Vila de Frades (https://pt.wikipedia.org/wiki/Vila_de_Frades).
dadosAcrescentar('enciclopedia', {
  id: 'talha_cucufate',
  nivelMinimo: 26,
  titulo: { pt: 'A villa de São Cucufate', en: 'The Villa of São Cucufate', es: 'La villa de São Cucufate', fr: 'La villa de São Cucufate', de: 'Die Villa von São Cucufate', it: 'La villa di São Cucufate', uk: 'Вілла São Cucufate', ru: 'Вилла Сан-Кукуфате', hi: 'साउँ कुकुफ़ाते का विला', ind: 'Vila São Cucufate', ar: 'فيلا ساو كوكوفاتي' },
  texto: {
    pt: 'Em Vila de Frades ficam as ruínas romanas de São Cucufate, provavelmente a maior villa de Portugal. Tinha uma olaria e um lagar de vinho, e ali foram achados vestígios de vinho de talha.',
    en: 'In Vila de Frades lie the Roman ruins of São Cucufate, probably the largest villa in Portugal. It had a pottery workshop and a wine press, and traces of talha wine were found there.',
    es: 'En Vila de Frades están las ruinas romanas de São Cucufate, probablemente la mayor villa de Portugal. Tenía una alfarería y un lagar de vino, y allí se hallaron vestigios de vino de tinaja.',
    fr: 'À Vila de Frades se trouvent les ruines romaines de São Cucufate, probablement la plus grande villa du Portugal. Elle avait une poterie et un pressoir à vin, et on y a trouvé des vestiges de vin de talha.',
    de: 'In Vila de Frades liegen die römischen Ruinen von São Cucufate, wahrscheinlich die größte Villa Portugals. Sie hatte eine Töpferei und eine Weinkelter, und dort wurden Spuren von Talha-Wein gefunden.',
    it: 'A Vila de Frades si trovano le rovine romane di São Cucufate, probabilmente la più grande villa del Portogallo. Aveva una fornace per ceramiche e un torchio per il vino, e lì sono state trovate tracce di vino di talha.',
    uk: 'У Vila de Frades є римські руїни São Cucufate, ймовірно, найбільшої вілли в Португалії. У ній були гончарня й давильня для вина, і там знайшли сліди вина talha.',
    ru: 'В Вила-ди-Фрадеш находятся римские руины Сан-Кукуфате, вероятно, самой большой виллы Португалии. Там были гончарная мастерская и давильня для вина, и там нашли следы вина талья.',
    hi: 'विला दि फ़्रादेश में साउँ कुकुफ़ाते के रोमन खंडहर हैं, जो शायद पुर्तगाल का सबसे बड़ा विला है। वहाँ मिट्टी के बर्तन बनाने की एक कार्यशाला और वाइन के लिए एक लागार था, और वहीं ताल्या वाइन के निशान मिले।',
    ind: 'Di Vila de Frades terdapat reruntuhan Romawi São Cucufate, kemungkinan vila terbesar di Portugal. Tempat itu punya bengkel tembikar dan sebuah Lagar untuk anggur, dan di sana ditemukan jejak anggur talha.',
    ar: 'في فيلا دي فرادش توجد أطلال ساو كوكوفاتي الرومانية، وهي على الأرجح أكبر فيلا في البرتغال. كان فيها مشغل فخار ومعصرة نبيذ، وعثر هناك على آثار نبيذ التاليا.'
  }
});

// Nível 27, «Verdelho do Pico» (Parte 3, O País, os Açores, a seguir ao Alentejo do 26): as 3 histórias que o capítulo 27 (dados/capitulos.js) pede. Só a primeira leva imagem.
// Fontes: UNESCO, Paisagem da Cultura da Vinha da Ilha do Pico (https://whc.unesco.org/en/list/1117/);
// Wikipédia, Landscape of the Pico Island Vineyard Culture (https://en.wikipedia.org/wiki/Landscape_of_the_Pico_Island_Vineyard_Culture).
dadosAcrescentar('enciclopedia', {
  id: 'pico_currais',
  imagem: 'assets/ecras/curral_de_pedra_pico.jpg',
  nivelMinimo: 27,
  titulo: { pt: 'Os currais de pedra do Pico', en: 'The Stone Currais of Pico', es: 'Los currais de piedra del Pico', fr: 'Les currais de pierre de Pico', de: 'Die Stein-currais von Pico', it: 'I currais di pietra di Pico', uk: 'Кам’яні currais Pico', ru: 'Каменные загоны Пику', hi: 'पिकु के पत्थर के बाड़े', ind: 'Currais Batu di Pico', ar: 'حظائر الحجر في بيكو' },
  texto: {
    pt: 'Na ilha do Pico, nos Açores, as vinhas crescem em milhares de pequenos currais de pedra negra de basalto. Os muros protegem as videiras do vento e do sal do mar.',
    en: 'On the island of Pico, in the Azores, vines grow in thousands of small currais made of black basalt stone. The walls protect the vines from the wind and the sea salt.',
    es: 'En la isla del Pico, en las Azores, las viñas crecen en miles de pequeños currais de piedra negra de basalto. Los muros protegen las vides del viento y de la sal del mar.',
    fr: 'Sur l’île de Pico, aux Açores, les vignes poussent dans des milliers de petits currais de pierre de basalte noire. Les murs protègent les ceps du vent et du sel de la mer.',
    de: 'Auf der Insel Pico auf den Azoren wachsen die Reben in Tausenden kleiner currais aus schwarzem Basaltstein. Die Mauern schützen die Reben vor Wind und Meersalz.',
    it: 'Sull’isola di Pico, nelle Azzorre, le viti crescono in migliaia di piccoli currais di pietra nera di basalto. I muri proteggono le viti dal vento e dal sale del mare.',
    uk: 'На острові Pico на Азорських островах виноград росте в тисячах маленьких currais із чорного базальту. Мури захищають лозу від вітру і морської солі.',
    ru: 'На острове Пику, на Азорских островах, виноград растёт в тысячах маленьких каменных загонов из чёрного базальта. Стены защищают лозу от ветра и морской соли.',
    hi: 'अज़ोरेस के पिकु द्वीप पर अंगूर की बेलें काले बेसाल्ट पत्थर के हज़ारों छोटे बाड़ों में उगती हैं। दीवारें बेलों को हवा और समुद्र के नमक से बचाती हैं।',
    ind: 'Di Pulau Pico, Kepulauan Azores, pohon anggur tumbuh di ribuan currais kecil dari batu basal hitam. Dinding-dindingnya melindungi pohon anggur dari angin dan garam laut.',
    ar: 'في جزيرة بيكو في جزر الأزور، تنمو الكروم في آلاف الحظائر الصغيرة من حجر البازلت الأسود. وتحمي الجدران الكروم من الريح ومن ملح البحر.'
  }
});

// Fontes: UNESCO, Paisagem da Cultura da Vinha da Ilha do Pico (https://whc.unesco.org/en/list/1117/);
// Wikipédia, Pico IPR (https://en.wikipedia.org/wiki/Pico_IPR);
// Wikipédia, Açores VR (https://en.wikipedia.org/wiki/A%C3%A7ores_VR).
dadosAcrescentar('enciclopedia', {
  id: 'pico_verdelho',
  nivelMinimo: 27,
  titulo: { pt: 'O Verdelho do Pico', en: 'The Verdelho of Pico', es: 'El Verdelho del Pico', fr: 'Le Verdelho de Pico', de: 'Der Verdelho von Pico', it: 'Il Verdelho di Pico', uk: 'Verdelho з Pico', ru: 'Верделью с Пику', hi: 'पिकु का वेर्देल्यु', ind: 'Verdelho dari Pico', ar: 'فيردليو بيكو' },
  texto: {
    pt: 'No Pico faz-se vinho desde o século XV. Julga-se que os frades trouxeram a casta Verdelho, e o vinho branco e licoroso, como o Moscatel, foi vendido para o norte da Europa e para a Rússia.',
    en: 'Wine has been made on Pico since the 15th century. The Verdelho grape variety is thought to have been brought by friars, and the white, liqueur-style wine, like Moscatel, was sold to northern Europe and to Russia.',
    es: 'En el Pico se hace vino desde el siglo XV. Se cree que los frailes trajeron la casta Verdelho, y el vino blanco y licoroso, como el Moscatel, se vendió al norte de Europa y a Rusia.',
    fr: 'On fait du vin à Pico depuis le XVe siècle. On pense que les moines ont apporté le cépage Verdelho, et ce vin blanc et liquoreux, comme le Moscatel, a été vendu dans le nord de l’Europe et en Russie.',
    de: 'Auf Pico wird seit dem 15. Jahrhundert Wein gemacht. Man vermutet, dass Mönche die Rebsorte Verdelho brachten, und der weiße Likörwein, so wie Moscatel, wurde nach Nordeuropa und nach Russland verkauft.',
    it: 'A Pico si fa vino dal XV secolo. Si ritiene che i frati abbiano portato il vitigno Verdelho, e il vino bianco e liquoroso, come il Moscatel, veniva venduto nel nord dell’Europa e in Russia.',
    uk: 'На Pico виробляють вино з XV століття. Вважається, що ченці привезли сорт Verdelho, а біле лікерне вино, як і Moscatel, продавали на північ Європи та в Росію.',
    ru: 'На Пику вино делают с XV века. Считается, что монахи привезли сорт Верделью, а белое ликёрное вино, как и мускат, продавали в Северную Европу и в Россию.',
    hi: 'पिकु में XV सदी से वाइन बनती आ रही है। माना जाता है कि भिक्षु वेर्देल्यु क़िस्म लाए थे, और मुश्कातेल की तरह यह सफ़ेद, लिकर जैसी मीठी वाइन उत्तरी यूरोप और रूस को बेची गई।',
    ind: 'Di Pico anggur dibuat sejak abad XV. Diperkirakan para biarawan membawa varietas Verdelho, dan anggur putih yang manis dan kuat, seperti Moscatel, dijual ke Eropa utara dan ke Rusia.',
    ar: 'يصنع النبيذ في بيكو منذ القرن XV. ويعتقد أن الرهبان جلبوا صنف الفيردليو، وبيع النبيذ الأبيض الحلو، مثل الموسكاتيل، إلى شمال أوروبا وإلى روسيا.'
  }
});

// Fontes: Wikipédia, Museu do Vinho (Madalena) (https://pt.wikipedia.org/wiki/Museu_do_Vinho_(Madalena));
// Wikipédia, Madalena (Açores) (https://pt.wikipedia.org/wiki/Madalena_(A%C3%A7ores)).
dadosAcrescentar('enciclopedia', {
  id: 'pico_museu',
  nivelMinimo: 27,
  titulo: { pt: 'O Museu do Vinho da Madalena', en: 'The Wine Museum of Madalena', es: 'El Museo del Vino de Madalena', fr: 'Le musée du vin de Madalena', de: 'Das Weinmuseum von Madalena', it: 'Il Museo del Vino di Madalena', uk: 'Музей вина в Madalena', ru: 'Музей вина в Мадалене', hi: 'मादालेना का वाइन संग्रहालय', ind: 'Museum Anggur Madalena', ar: 'متحف النبيذ في مادالينا' },
  texto: {
    pt: 'Na Madalena, o Museu do Vinho, criado em 1999, ocupa um antigo convento carmelita. Tem um lagar de três bicas, alambiques e dragoeiros com cerca de 500 a 1000 anos.',
    en: 'In Madalena, the Wine Museum, created in 1999, occupies a former Carmelite convent. It has a wine press with three spouts, stills and dragon trees about 500 to 1000 years old.',
    es: 'En Madalena, el Museo del Vino, creado en 1999, ocupa un antiguo convento carmelita. Tiene un lagar de tres caños, alambiques y dragos de unos 500 a 1000 años.',
    fr: 'À Madalena, le musée du vin, créé en 1999, occupe un ancien couvent carmélite. Il possède un pressoir à trois becs, des alambics et des dragonniers âgés d’environ 500 à 1000 ans.',
    de: 'In Madalena belegt das Weinmuseum, 1999 gegründet, ein ehemaliges Karmeliterkloster. Es besitzt eine Weinkelter mit drei Ausläufen, Brennblasen und Drachenbäume, die etwa 500 bis 1000 Jahre alt sind.',
    it: 'A Madalena, il Museo del Vino, creato nel 1999, occupa un antico convento carmelitano. Ha un torchio a tre beccucci, alambicchi e alberi del drago che hanno da 500 a 1000 anni circa.',
    uk: 'У Madalena Музей вина, створений 1999 року, займає колишній кармелітський монастир. Там є давильня з трьома жолобами, аламбіки та драконові дерева віком приблизно від 500 до 1000 років.',
    ru: 'В Мадалене Музей вина, созданный в 1999 году, занимает бывший кармелитский монастырь. Там есть давильня с тремя желобами, перегонные кубы и драконовы деревья возрастом примерно от 500 до 1000 лет.',
    hi: 'मादालेना में 1999 में बना वाइन संग्रहालय एक पुराने कार्मेलाइट मठ में है। वहाँ तीन टोंटियों वाला लागार, भभके और लगभग 500 से 1000 साल पुराने ड्रैगन ट्री हैं।',
    ind: 'Di Madalena, Museum Anggur, yang didirikan pada 1999, menempati bekas biara Karmelit. Museum ini memiliki Lagar bercerat tiga, alat suling, dan pohon darah naga berusia sekitar 500 sampai 1000 tahun.',
    ar: 'في مادالينا يشغل متحف النبيذ، الذي أنشئ عام 1999، ديرا كرمليا قديما. وفيه معصرة بثلاثة مصبات وأنابيق وأشجار تنين يقدر عمرها بنحو 500 إلى 1000 عام.'
  }
});

// Nível 28, «Moscatel da Madeira» (Parte 3, O País, a ilha da Madeira, a seguir aos Açores do 27): as 3 histórias que o capítulo 28 (dados/capitulos.js) pede. Só a primeira leva imagem.
// Fontes: UNESCO, Laurisilva da Madeira (https://whc.unesco.org/en/list/934/);
// Wikipédia, Levada (Madeira) (https://en.wikipedia.org/wiki/Levada_(Madeira)).
dadosAcrescentar('enciclopedia', {
  id: 'madeira_levadas',
  imagem: 'assets/ecras/levada_da_madeira.jpg',
  nivelMinimo: 28,
  titulo: { pt: 'As levadas da Madeira', en: 'The Levadas of Madeira', es: 'Las levadas de Madeira', fr: 'Les levadas de Madère', de: 'Die levadas von Madeira', it: 'Le levadas di Madeira', uk: 'Levadas острова Madeira', ru: 'Левады Мадейры', hi: 'मदेइरा की लेवादाश', ind: 'Levadas di Madeira', ar: 'ليفاداش ماديرا' },
  texto: {
    pt: 'Na Madeira chove mais a norte e menos a sul. Desde o século XVI, canais de pedra chamados levadas levam a água da montanha às terras do sul. Têm mais de 2000 km e hoje são também caminhos de passeio.',
    en: 'In Madeira it rains more in the north and less in the south. Since the 16th century, stone channels called levadas have carried water from the mountain to the lands of the south. They run for more than 2000 km and today are also walking paths.',
    es: 'En Madeira llueve más en el norte y menos en el sur. Desde el siglo XVI, unos canales de piedra llamados levadas llevan el agua de la montaña a las tierras del sur. Tienen más de 2000 km y hoy son también caminos para pasear.',
    fr: 'À Madère, il pleut davantage au nord et moins au sud. Depuis le XVIe siècle, des canaux de pierre appelés levadas amènent l’eau de la montagne jusqu’aux terres du sud. Ils mesurent plus de 2000 km et sont aujourd’hui aussi des chemins de promenade.',
    de: 'Auf Madeira regnet es im Norden mehr und im Süden weniger. Seit dem 16. Jahrhundert bringen Kanäle aus Stein, die levadas heißen, das Wasser vom Berg in die Gebiete im Süden. Sie sind mehr als 2000 km lang und heute auch Spazierwege.',
    it: 'A Madeira piove di più a nord e meno a sud. Dal XVI secolo, canali di pietra chiamati levadas portano l’acqua dalla montagna alle terre del sud. Sono lunghi più di 2000 km e oggi sono anche sentieri per passeggiare.',
    uk: 'На Madeira на півночі дощів більше, а на півдні менше. З XVI століття кам’яні канали levadas несуть воду з гори на землі півдня. Їхня довжина понад 2000 км, а сьогодні вони є ще й прогулянковими стежками.',
    ru: 'На Мадейре на севере дождей больше, а на юге меньше. С XVI века каменные каналы, которые называют левадами, несут воду с гор на земли юга. Их длина больше 2000 км, а сегодня это ещё и прогулочные тропы.',
    hi: 'मदेइरा में उत्तर में ज़्यादा बारिश होती है और दक्षिण में कम। XVI सदी से लेवादाश नाम की पत्थर की नहरें पहाड़ का पानी दक्षिण की ज़मीनों तक पहुँचाती हैं। इनकी लंबाई 2000 किमी से ज़्यादा है और आज ये सैर के रास्ते भी हैं।',
    ind: 'Di Madeira hujan lebih banyak turun di utara dan lebih sedikit di selatan. Sejak abad XVI, saluran batu bernama levadas mengalirkan air dari gunung ke tanah-tanah di selatan. Panjangnya lebih dari 2000 km, dan kini juga menjadi jalan setapak untuk berjalan-jalan.',
    ar: 'في ماديرا تمطر شمالا أكثر مما تمطر جنوبا. ومنذ القرن XVI تنقل قنوات حجرية تسمى ليفاداش الماء من الجبل إلى أراضي الجنوب. يزيد طولها على 2000 كم، وهي اليوم أيضا ممرات للتنزه.'
  }
});

// Fontes: Wikipédia, Madeira wine (https://en.wikipedia.org/wiki/Madeira_wine);
// Wikipédia, Vinho da Madeira (https://pt.wikipedia.org/wiki/Vinho_da_Madeira).
dadosAcrescentar('enciclopedia', {
  id: 'madeira_roda',
  nivelMinimo: 28,
  titulo: { pt: 'O vinho da roda', en: 'The “Vinho da Roda”', es: 'El «vinho da roda»', fr: 'Le « vinho da roda »', de: 'Der «vinho da roda»', it: 'Il «vinho da roda»', uk: '«Vinho da roda»', ru: 'Винью да рода', hi: 'विन्यु दा रोदा', ind: '«Vinho da roda»', ar: 'فينيو دا رودا' },
  texto: {
    pt: 'Os navios rumo às Índias e ao Novo Mundo paravam na Madeira e levavam vinho nos porões. O calor da viagem melhorava-o, e o vinho que voltava à ilha ficou conhecido como «vinho da roda».',
    en: 'Ships bound for the Indies and the New World stopped at Madeira and carried wine in their holds. The heat of the voyage improved it, and the wine that came back to the island became known as “vinho da roda”.',
    es: 'Los barcos rumbo a las Indias y al Nuevo Mundo paraban en Madeira y llevaban vino en sus bodegas. El calor del viaje lo mejoraba, y el vino que volvía a la isla pasó a conocerse como «vinho da roda».',
    fr: 'Les navires en route vers les Indes et le Nouveau Monde faisaient escale à Madère et chargeaient du vin dans leurs cales. La chaleur du voyage l’améliorait, et le vin qui revenait sur l’île fut connu sous le nom de « vinho da roda ».',
    de: 'Die Schiffe nach Indien und in die Neue Welt legten auf Madeira an und nahmen Wein im Laderaum mit. Die Hitze der Reise verbesserte ihn, und der Wein, der auf die Insel zurückkehrte, wurde als «vinho da roda» bekannt.',
    it: 'Le navi dirette alle Indie e al Nuovo Mondo si fermavano a Madeira e portavano vino nelle stive. Il caldo del viaggio lo migliorava, e il vino che tornava all’isola divenne noto come «vinho da roda».',
    uk: 'Кораблі, що йшли до Індій і Нового Світу, зупинялися на Madeira і брали вино в трюми. Спека в дорозі покращувала його, а вино, що поверталося на острів, стало відоме як «vinho da roda».',
    ru: 'Корабли, шедшие в Индию и в Новый Свет, останавливались на Мадейре и брали вино в трюмы. Жара в пути улучшала его, а вино, вернувшееся на остров, стало известно как «винью да рода».',
    hi: 'भारत और नई दुनिया की ओर जाने वाले जहाज़ मदेइरा में रुकते थे और अपने निचले हिस्से में वाइन भरकर ले जाते थे। यात्रा की गर्मी उसे बेहतर बना देती थी, और जो वाइन लौटकर द्वीप पर आई, वह «विन्यु दा रोदा» के नाम से जानी गई।',
    ind: 'Kapal-kapal yang menuju Hindia dan Dunia Baru singgah di Madeira dan membawa anggur di ruang muatan. Panas perjalanan membuat anggur itu lebih baik, dan anggur yang kembali ke pulau dikenal sebagai «vinho da roda».',
    ar: 'كانت السفن المتجهة إلى الهند والعالم الجديد تتوقف في ماديرا وتحمل النبيذ في عنابرها. وكانت حرارة الرحلة تحسنه، وصار النبيذ العائد إلى الجزيرة معروفا باسم «فينيو دا رودا».'
  }
});

// Fontes: Wikipédia, Vinho da Madeira (https://pt.wikipedia.org/wiki/Vinho_da_Madeira);
// Wikipédia, Madeira wine (https://en.wikipedia.org/wiki/Madeira_wine).
dadosAcrescentar('enciclopedia', {
  id: 'madeira_estufa',
  nivelMinimo: 28,
  titulo: { pt: 'A estufa e o canteiro', en: 'The Estufa and the Canteiro', es: 'La estufa y el canteiro', fr: 'L’« étuve » et le canteiro', de: 'Das «Treibhaus» und der canteiro', it: 'La «stufa» e il canteiro', uk: '«Теплиця» і canteiro', ru: 'Эштуфа и кантейру', hi: 'एश्तूफ़ा और कांतेइरु', ind: '«Estufa» dan canteiro', ar: 'الدفيئة والكانتيرو' },
  texto: {
    pt: 'O vinho da Madeira é fortificado e envelhece ao calor. Na estufa é aquecido com suavidade, cerca de 90 dias a 50 °C. No canteiro envelhece devagar nos cascos, só com o calor natural da adega, durante anos.',
    en: 'Madeira wine is fortified and ages in the heat. In the estufa it is gently warmed, for about 90 days at 50 °C. In the canteiro it ages slowly in casks, with only the natural warmth of the winery, for years.',
    es: 'El vino de Madeira es fortificado y envejece con el calor. En la estufa se calienta con suavidad, unos 90 días a 50 °C. En el canteiro envejece despacio en toneles, solo con el calor natural de la bodega, durante años.',
    fr: 'Le vin de Madère est fortifié et vieillit à la chaleur. Dans l’« étuve », il est chauffé en douceur, environ 90 jours à 50 °C. Dans le canteiro, il vieillit lentement en fûts, avec la seule chaleur naturelle du chai, pendant des années.',
    de: 'Der Madeira-Wein ist ein Likörwein und reift in der Wärme. Im «Treibhaus» wird er sanft erwärmt, etwa 90 Tage lang auf 50 °C. Im canteiro reift er langsam in Fässern, nur mit der natürlichen Wärme des Weinkellers, über Jahre.',
    it: 'Il vino di Madeira è liquoroso e invecchia al caldo. Nella «stufa» viene scaldato dolcemente, per circa 90 giorni a 50 °C. Nel canteiro invecchia lentamente nelle botti, solo con il calore naturale della cantina, per anni.',
    uk: 'Вино Madeira є кріпленим і старіє в теплі. У «теплиці» його м’яко нагрівають приблизно 90 днів при 50 °C. У canteiro воно повільно визріває в бочках, лише за природного тепла винарні, протягом років.',
    ru: 'Вино Мадейры крепкое и выдерживается в тепле. В эштуфе его мягко нагревают около 90 дней при 50 °C. В кантейру оно медленно выдерживается в бочках, только при естественном тепле винодельни, годами.',
    hi: 'मदेइरा की वाइन फ़ोर्टिफ़ाइड होती है और गर्मी में पुरानी होती है। एश्तूफ़ा में उसे नरमी से गरम किया जाता है, लगभग 90 दिन तक 50 डिग्री सेल्सियस पर। कांतेइरु में वह पीपों में धीरे-धीरे पुरानी होती है, सिर्फ़ वाइनरी की प्राकृतिक गर्मी में, कई सालों तक।',
    ind: 'Anggur Madeira adalah anggur diperkuat dan menua dalam panas. Di «estufa» anggur dipanaskan dengan lembut, sekitar 90 hari pada suhu 50 °C. Di canteiro anggur menua perlahan di dalam tong, hanya dengan panas alami dari kilang anggur, selama bertahun-tahun.',
    ar: 'نبيذ ماديرا نبيذ مدعم ويتعتق بالحرارة. في الدفيئة يسخن برفق نحو 90 يوما عند 50 درجة مئوية. وفي الكانتيرو يتعتق ببطء في البراميل، بحرارة بيت النبيذ الطبيعية وحدها، على مدى سنوات.'
  }
});
