// ---------------------------------------------------------------------
// EXPLORAR + ENCICLOPÉDIA DO MOSCATEL
//
// Cada clique em "Explorar" (a partir da Quinta) desbloqueia UMA
// entrada nova, escolhida ao acaso entre as que faltam. As entradas
// desbloqueadas ficam guardadas para sempre (por id, independente da
// língua) e visíveis na Enciclopédia, no idioma atual.
// ---------------------------------------------------------------------

const ENCYCLOPEDIA_ENTRIES = {
  pt: [
    { id: 'origem', titulo: 'As Origens do Moscatel', texto: 'Diz-se que a fama do Moscatel de Setúbal vem do século XIV, quando o rei Ricardo II de Inglaterra o importava com frequência, mas a origem exata deste vinho ainda está por desvendar.' },
    { id: 'terroir', titulo: 'A Terra da Arrábida', texto: 'Muitas vinhas de Moscatel de Setúbal crescem em colinas de argila e calcário, na Serra da Arrábida, perto de Azeitão.' },
    { id: 'secagem', titulo: 'O Moscatel que Regressava', texto: 'Antigamente, barris de Moscatel iam de navio até terras distantes e voltavam. A viagem, entre o sol e o balanço do mar, melhorava o vinho: nasceu o Torna-Viagem.' },
    { id: 'estagio', titulo: 'O Estágio em Cascos de Carvalho', texto: 'O segredo de um bom Moscatel está na paciência: o vinho repousa em cascos de carvalho durante anos, ganhando notas de mel, frutos secos e passas à medida que envelhece.' },
    { id: 'reconhecimento', titulo: 'Entre os Grandes Generosos de Portugal', texto: 'O Moscatel de Setúbal conta-se entre os grandes vinhos generosos de Portugal, ao lado do Porto, do Madeira e do Carcavelos.' },
    { id: 'protecao', titulo: 'Cuidar da Vinha Todos os Dias', texto: 'Aprendeste com os antigos vinhateiros que proteger a vinha é tão importante como colhê-la — sem cuidado diário, nem a melhor terra dá bom vinho.' },
    { id: 'vindima', meses: [9, 10], titulo: 'A Vindima', texto: 'Na vindima, apanham-se os cachos de Moscatel quando estão no ponto certo. Há quem ainda os corte um a um, à mão, e há quem use máquinas.' },
    { id: 'poda', imagem: 'assets/ecras/inverno_poda_2.jpg', meses: [11, 12, 1, 2, 3], titulo: 'A Poda da Vinha', texto: 'No inverno, com a videira em repouso, faz-se a poda: cortam-se os ramos em excesso para concentrar a força da planta nos cachos que vão nascer na próxima estação.' },
    { id: 'aguardente', titulo: 'A Aguardente Vínica', texto: 'A fortificação do Moscatel é feita juntando aguardente vínica ao mosto em fermentação. O álcool interrompe o processo e preserva o açúcar natural da uva, dando ao vinho a sua doçura característica.' },
    { id: 'regiao', titulo: 'A Região Demarcada de Setúbal', texto: 'A demarcação do Moscatel de Setúbal começou em 1907 e é uma das denominações de origem mais antigas de Portugal.' },
    { id: 'vindimasMaisCedo', titulo: 'Vindimas cada vez mais cedo', texto: 'Em Portugal, a vindima era tradicionalmente de setembro a meados de outubro. Nos últimos anos, em várias regiões, começa mais cedo, por vezes já em agosto, com o calor e a seca a acelerar a maturação das uvas. Em 2026, no Douro, a vindima antecipou-se cerca de uma semana em relação ao ano anterior.' },
    { id: 'repousoInverno', estacao: 'inverno', titulo: 'O Repouso da Videira', texto: 'No inverno a videira está sem folhas e descansa. É nesta fase de repouso que se faz a poda.' },
    { id: 'choroVideira', estacao: 'primavera', titulo: 'O Choro da Videira', texto: 'No fim do inverno ou início da primavera, depois da poda, a videira «chora»: pingam gotas de seiva dos cortes. É o sinal de que acordou do repouso.' },
    { id: 'floracao', estacao: 'primavera', titulo: 'A Floração', texto: 'Em maio e junho a videira floresce, durante cerca de dez dias. De cada flor que vinga nasce um bago de uva.' },
    { id: 'pintor', estacao: 'verao', titulo: 'O Pintor', texto: 'Em julho e agosto surge o «pintor»: as uvas começam a amadurecer. Nas castas brancas, como o Moscatel Graúdo, a película torna-se translúcida.' },
    { id: 'epocaVindima', estacao: 'outono', titulo: 'A Época da Vindima', texto: 'É a colheita das uvas, feita quando estão doces no ponto certo. Na Península de Setúbal, o Moscatel colhe-se sobretudo em setembro.' },
    { id: 'quedaFolha', estacao: 'outono', titulo: 'A Queda da Folha', texto: 'Em novembro as folhas amarelam e caem, e a videira prepara-se para descansar.' },
    { id: 'bagacoAlambique', manual: true, titulo: 'O Bagaço e o Alambique', texto: 'Depois de prensar as uvas, sobra o bagaço: as cascas e as grainhas. Numa quinta tradicional, o bagaço vai ao alambique e destila-se em aguardente bagaceira. Nada se desperdiça.' },
    { id: 'aguardenteAdega', manual: true, titulo: 'A Aguardente', texto: 'No Moscatel de Setúbal junta-se ao mosto aguardente vínica (de vinho, não de bagaço) no início da fermentação. O álcool pára-a: o vinho guarda parte do açúcar e fica doce e mais forte.' },
    { id: 'curtimenta', manual: true, titulo: 'A Curtimenta', texto: 'Depois de fortificado, o Moscatel fica em contacto com as cascas das uvas durante meses. É esta curtimenta que lhe dá o seu aroma intenso.' },
    { id: 'lendaSaoMartinho', manual: true, imagem: 'assets/ecras/sao_martinho_lenda.jpg', titulo: 'A Lenda de São Martinho', texto: 'Contam que Martinho, um soldado romano, viajava num dia de frio cortante quando encontrou um pobre a tremer à beira do caminho. Sem hesitar, cortou a sua capa ao meio com a espada e deu-lhe metade. Nessa noite, diz a lenda, o tempo mudou: o sol voltou e os dias aqueceram por uns tempos — é o chamado "verão de São Martinho". O YoshiCat gosta de pensar que, algures naquela capa cortada, ainda havia lugar para uma castanha assada.' },
    { id: 'jeropiga', manual: true, titulo: 'A Jeropiga', texto: 'A jeropiga é uma bebida doce: junta-se aguardente ao mosto de uva no início da fermentação, que assim pára. É típica do outono e acompanha as castanhas assadas no dia de São Martinho.' },
    { id: 'mildio', imagem: 'assets/ecras/doencas_e_pragas.jpg', manual: true, titulo: 'O Míldio', texto: 'O míldio é uma doença da vinha causada por um fungo. Gosta de humidade e deixa nas folhas manchas amarelas, «de óleo». Por isso é um bom hábito vigiar a vinha depois da chuva ou do nevoeiro, e arejá-la ajuda.' },
    { id: 'oidio', manual: true, titulo: 'O Oídio', texto: 'O oídio é outra doença da vinha causada por um fungo. Deixa um «pó» branco nas folhas e nos cachos e aparece com tempo seco e quente. Vigiar a vinha cedo ajuda a reconhecê-lo.' },
    { id: 'eutipiose', manual: true, titulo: 'A Eutipiose', texto: 'A eutipiose é uma doença do lenho: ataca os troncos e os braços da videira. Por isso, quem vigia a vinha olha para a videira toda, e não só para as folhas.' },
    { id: 'magusto', manual: true, imagem: 'assets/ecras/enciclopedia_magusto.jpg', titulo: 'O Magusto', texto: 'O magusto é a festa das castanhas assadas, celebrada por volta de São Martinho, a 11 de novembro. As famílias reúnem-se à volta da fogueira para assar castanhas e provar o vinho novo — e nem os porcos Fygmo e Fygmo II resistem ao cheiro.' },
    { id: 'consoada', manual: true, titulo: 'A Consoada', texto: 'A consoada é a ceia da noite de 24 de dezembro, em que a família se reúne à mesa. O nome vem do latim consolata, «consolada». O prato mais típico é o bacalhau cozido com batatas e couves (em algumas zonas do Norte, o polvo), e as sobremesas são as rabanadas, os filhós e a aletria. Depois, há quem vá à Missa do Galo. O Chizo instala-se debaixo da mesa, à espera do que cair.' },
    { id: 'boloRei', manual: true, titulo: 'O Bolo-Rei', texto: 'O bolo-rei é um bolo doce e redondo, cheio de frutas cristalizadas e frutos secos, que se come do Natal ao Dia de Reis, a 6 de janeiro. Chegou a Portugal no século XIX, vindo de França, e foi a Confeitaria Nacional, em Lisboa, que o introduziu. Tradicionalmente levava uma fava escondida: quem a encontrasse pagava o bolo seguinte. Um cálice de Moscatel de Setúbal, doce e com notas de mel e damasco seco, costuma acompanhar as sobremesas de Natal.' },
    { id: 'entrudo', manual: true, titulo: 'O Entrudo e o Carnaval', texto: 'O Carnaval é a festa que vem mesmo antes da Quaresma, por isso cai sempre numa terça-feira, 47 dias antes da Páscoa. Em Portugal chamava-se Entrudo, que quer dizer «entrada» na Quaresma, e já se falava dele no século XIII. Antigamente brincava-se com água, farinha e ovos. Na Península de Setúbal, em Sesimbra, o Carnaval fecha com o Enterro do Bacalhau. Quem não se fantasia é o Chizo, que só aceita um laço.' },
    { id: 'caretos', manual: true, titulo: 'Os Caretos de Podence', texto: 'Em Podence, em Trás-os-Montes, os caretos saem à rua no Entrudo com fatos de franjas de lã coloridas, máscaras de metal e chocalhos à cintura. Correm e saltam pela aldeia e «chocalham» quem apanham. É uma festa de despedida do inverno, e a UNESCO reconheceu-a como Património Cultural Imaterial da Humanidade em 2019. As máscaras do Fygmo e do Fygmo II são só de brincadeira, e nem sempre convencem.' },
    { id: 'folar', manual: true, titulo: 'O Folar', texto: 'O folar é o pão da Páscoa em Portugal e a oferta tradicional dos padrinhos aos afilhados. Marca a fartura depois do jejum da Quaresma e muda de terra para terra: em Trás-os-Montes é de carne, com porco, presunto e enchidos; em Olhão é doce, de folhas, com canela e limão; há quem lhe junte um ovo cozido. É um símbolo de amizade e de reconciliação. O Chizo espera sempre pela sua fatia.' },
    { id: 'ovosAmendoas', manual: true, titulo: 'O Ovo e as Amêndoas', texto: 'O ovo é o símbolo da Páscoa porque lembra a vida nova: a casca fechada que se abre. Na Europa medieval ofereciam-se ovos cozidos e pintados, e os de chocolate só surgiram no século XIX, em França e na Alemanha. As amêndoas de Páscoa, doces e cobertas de açúcar, são um dos costumes mais antigos da época e homenageiam esse ovo. Em Ponta Delgada, nos Açores, ainda se fazem à mão em tachos de cobre, durante cerca de dez horas. O Fygmo II jura que não provou nenhuma.' },
    { id: 'janeiras', manual: true, titulo: 'As Janeiras e o Dia de Reis', texto: 'As Janeiras cantam-se no início do ano: um grupo vai de porta em porta, canta aos vizinhos e deseja-lhes um bom ano novo, e quem abre a porta costuma oferecer-lhes alguma coisa. Cantam-se sobretudo entre o Ano Novo e o Dia de Reis, a 6 de janeiro, o dia que lembra a visita dos Reis Magos ao Menino Jesus. É também até ao Dia de Reis que se come o bolo-rei. O Chizo acompanha o canto à sua maneira.' },
    { id: 'santosPopulares', manual: true, titulo: 'Os Santos Populares', texto: 'Os Santos Populares são as festas de junho: Santo António a 13, São João a 24 e São Pedro a 29. Em Santo António há marchas, manjericos com quadra e sardinhas assadas; no São João acendem-se fogueiras e fazem-se arraiais. O Fygmo e o Fygmo II juram que só vão pelas sardinhas.' }
  ],
  en: [
    { id: 'origem', titulo: 'The Origins of Moscatel', texto: "It is said that Setúbal Moscatel's fame goes back to the 14th century, when King Richard II of England imported it frequently, but the exact origin of this wine is still unknown." },
    { id: 'terroir', titulo: 'The Land of Arrábida', texto: 'Many Setúbal Moscatel vineyards grow on clay and limestone hills in the Serra da Arrábida, near Azeitão.' },
    { id: 'secagem', titulo: 'The Moscatel That Came Back', texto: 'In the past, barrels of Moscatel sailed to distant lands and came back. The voyage, between the sun and the rocking of the sea, improved the wine: the Torna-Viagem was born.' },
    { id: 'estagio', titulo: 'Aging in Oak Casks', texto: 'The secret of a good Moscatel is patience: the wine rests in oak casks for years, gaining notes of honey, dried fruit and raisins as it ages.' },
    { id: 'reconhecimento', titulo: "Among Portugal's Great Fortified Wines", texto: "Setúbal Moscatel ranks among Portugal's great fortified wines, alongside Port, Madeira and Carcavelos." },
    { id: 'protecao', titulo: 'Caring for the Vineyard Every Day', texto: 'You learned from the old vine-growers that protecting the vineyard matters as much as harvesting it — without daily care, not even the best soil makes good wine.' },
    { id: 'vindima', meses: [9, 10], titulo: 'The Harvest', texto: 'At harvest, Moscatel bunches are picked when they are at the right point. Some still cut them one by one, by hand, and some use machines.' },
    { id: 'poda', imagem: 'assets/ecras/inverno_poda_2.jpg', meses: [11, 12, 1, 2, 3], titulo: 'Pruning the Vineyard', texto: 'In winter, while the vine rests, pruning takes place: excess branches are cut back so the plant channels its strength into the bunches that will grow next season.' },
    { id: 'aguardente', titulo: 'Wine Spirit Fortification', texto: "Moscatel is fortified by adding wine spirit (aguardente vínica) to the fermenting must. The alcohol halts the process and preserves the grape's natural sugar, giving the wine its characteristic sweetness." },
    { id: 'regiao', titulo: 'The Setúbal Demarcated Region', texto: 'The demarcation of Setúbal Moscatel began in 1907 and is one of the oldest denominations of origin in Portugal.' },
    { id: 'vindimasMaisCedo', titulo: 'Harvests Getting Earlier', texto: 'In Portugal, the harvest traditionally ran from September to mid-October. In recent years, in several regions, it starts earlier, sometimes as early as August, as heat and drought speed up the ripening of the grapes. In 2026, in the Douro, the harvest came about a week earlier than the year before.' },
    { id: 'repousoInverno', estacao: 'inverno', titulo: 'Vine Dormancy', texto: 'In winter the vine is bare of leaves and rests. It is in this resting phase that pruning is done.' },
    { id: 'choroVideira', estacao: 'primavera', titulo: "The Vine's Tears", texto: 'At the end of winter or the start of spring, after pruning, the vine "weeps": drops of sap drip from the cuts. It is the sign that it has woken from its rest.' },
    { id: 'floracao', estacao: 'primavera', titulo: 'Flowering', texto: 'In May and June the vine flowers, for about ten days. Each flower that sets becomes a grape berry.' },
    { id: 'pintor', estacao: 'verao', titulo: 'The Painter', texto: 'In July and August the "painter" (pintor) appears: the grapes begin to ripen. In white varieties, such as Moscatel Graúdo, the skin becomes translucent.' },
    { id: 'epocaVindima', estacao: 'outono', titulo: 'The Harvest Season', texto: "This is when the grapes are picked, once they're perfectly sweet. In the Setúbal Peninsula, Moscatel is mostly harvested in September." },
    { id: 'quedaFolha', estacao: 'outono', titulo: 'Leaf Fall', texto: 'In November the leaves turn yellow and fall, and the vine prepares to rest.' },
    { id: 'bagacoAlambique', manual: true, titulo: 'The Pomace and the Still', texto: 'After pressing, the pomace is left: the skins and seeds. On a traditional farm, the pomace goes to the still and is distilled into pomace spirit (aguardente bagaceira). Nothing goes to waste.' },
    { id: 'aguardenteAdega', manual: true, titulo: 'The Wine Spirit', texto: 'In Setúbal Moscatel, wine spirit (aguardente vínica, from wine, not pomace) is added to the must as fermentation starts. The alcohol stops it: the wine keeps some sugar, sweet and stronger.' },
    { id: 'curtimenta', manual: true, titulo: 'Skin Contact Ageing', texto: 'Once fortified, the Moscatel stays in contact with the grape skins for months. This skin contact is what gives it its intense aroma.' },
    { id: 'lendaSaoMartinho', manual: true, imagem: 'assets/ecras/sao_martinho_lenda.jpg', titulo: 'The Legend of St. Martin', texto: 'They say Martin, a Roman soldier, was travelling on a bitterly cold day when he found a poor man shivering by the roadside. Without hesitating, he cut his cloak in half with his sword and gave him one part. That night, legend says, the weather changed: the sun came back and the days warmed up for a while — the origin of "St. Martin\'s summer" (an Indian summer). YoshiCat likes to think that somewhere in that cut cloak, there was still room for a roasted chestnut.' },
    { id: 'jeropiga', manual: true, titulo: 'Jeropiga', texto: "Jeropiga is a sweet drink: grape spirit is added to the grape must at the start of fermentation, which stops it. It is typical of autumn and goes with roasted chestnuts on St. Martin's Day." },
    { id: 'mildio', imagem: 'assets/ecras/doencas_e_pragas.jpg', manual: true, titulo: 'Downy Mildew', texto: 'Downy mildew is a vine disease caused by a fungus. It likes moisture and leaves yellow "oil" spots on the leaves. That is why it is a good habit to watch the vineyard after rain or fog, and airing it out helps.' },
    { id: 'oidio', manual: true, titulo: 'Powdery Mildew', texto: 'Powdery mildew is another vine disease caused by a fungus. It leaves a white "powder" on the leaves and the bunches and shows up in dry, warm weather. Watching the vineyard early helps you recognise it.' },
    { id: 'eutipiose', manual: true, titulo: 'Eutypa Dieback', texto: 'Eutypa dieback is a disease of the wood: it attacks the trunks and arms of the vine. That is why whoever watches the vineyard looks at the whole vine, not only at the leaves.' },
    { id: 'magusto', manual: true, imagem: 'assets/ecras/enciclopedia_magusto.jpg', titulo: 'The Magusto', texto: "The magusto is the chestnut-roasting feast celebrated around St. Martin's Day, on 11 November. Families gather round the bonfire to roast chestnuts and taste the new wine — not even Fygmo and Fygmo II can resist the smell." },
    { id: 'consoada', manual: true, titulo: 'The Consoada', texto: 'The consoada is the family supper on the night of 24 December. The word comes from the Latin consolata, "consoled". The most traditional dish is boiled salt cod with potatoes and cabbage (in some parts of the north, octopus), and dessert means rabanadas (a Portuguese take on French toast), filhós (fried dough) and aletria (sweet vermicelli pudding). Afterwards, some go to the Missa do Galo, the midnight mass. Chizo settles under the table, waiting for whatever falls.' },
    { id: 'boloRei', manual: true, titulo: 'The Bolo-Rei (King Cake)', texto: 'The bolo-rei is a round, sweet cake full of candied fruit and dried nuts, eaten from Christmas to Epiphany on 6 January. It reached Portugal in the 19th century from France, introduced by Confeitaria Nacional in Lisbon. Traditionally it hid a dried fava bean: whoever found it paid for the next cake. A glass of Setúbal Moscatel, sweet with notes of honey and dried apricot, is a good match for Christmas desserts.' },
    { id: 'entrudo', manual: true, titulo: 'Carnival and the Entrudo', texto: 'Carnival is the feast that comes right before Lent, so it always falls on a Tuesday, 47 days before Easter. In Portugal it was called the Entrudo, meaning the "entry" into Lent, and it is mentioned as far back as the 13th century. In the old days, people played with water, flour and eggs. On the Setúbal Peninsula, in Sesimbra, Carnival ends with the Enterro do Bacalhau, the "Burial of the Cod". The one who never dresses up is Chizo, who only accepts a bow.' },
    { id: 'caretos', manual: true, titulo: 'The Caretos of Podence', texto: 'In Podence, in Trás-os-Montes, the caretos take to the streets at the Entrudo in suits with colourful wool fringes, metal masks and bells at the waist. They run and leap through the village and "shake their bells" at whoever they catch. It is a farewell to winter, and UNESCO recognised it as Intangible Cultural Heritage of Humanity in 2019. The masks of Fygmo and Fygmo II are only for fun, and they don\'t always fool anyone.' },
    { id: 'folar', manual: true, titulo: 'The Folar', texto: "The folar is Portugal's Easter bread and the traditional gift from godparents to their godchildren. It marks the plenty after the fast of Lent and changes from place to place: in Trás-os-Montes it is a meat bread, with pork, ham and smoked sausages; in Olhão it is sweet and flaky, with cinnamon and lemon; some add a boiled egg. It is a symbol of friendship and reconciliation. Chizo always waits for his slice." },
    { id: 'ovosAmendoas', manual: true, titulo: 'The Egg and the Easter Almonds', texto: "The egg is a symbol of Easter because it stands for new life: the closed shell that opens. In medieval Europe, people gave each other painted boiled eggs, and chocolate ones only appeared in the 19th century, in France and Germany. Easter almonds, sweet and sugar-coated, are one of the oldest customs of the season and pay tribute to that egg. In Ponta Delgada, in the Azores, they are still made by hand in copper pots, over about ten hours. Fygmo II swears he didn't taste a single one." },
    { id: 'janeiras', manual: true, titulo: 'The Janeiras and Three Kings Day', texto: 'The Janeiras are sung at the start of the year: a group goes from door to door, sings to the neighbours and wishes them a happy new year, and whoever opens the door usually offers them something. They are sung mainly between New Year and Three Kings Day (Epiphany), on 6 January, the day that remembers the visit of the Three Wise Men to the Baby Jesus. The bolo-rei is also eaten up to Three Kings Day. Chizo joins in the singing in his own way.' },
    { id: 'santosPopulares', manual: true, titulo: 'The Popular Saints', texto: "The Popular Saints are the June festivities: Saint Anthony on the 13th, Saint John on the 24th and Saint Peter on the 29th. At Saint Anthony's there are marchas (parades), manjericos (small potted basil plants) with a verse, and grilled sardines; at Saint John's bonfires are lit and arraiais (open-air village parties) are held. Fygmo and Fygmo II swear they only go for the sardines." }
  ],
  es: [
    { id: 'origem', titulo: 'Los Orígenes del Moscatel', texto: 'Se dice que la fama del Moscatel de Setúbal viene del siglo XIV, cuando el rey Ricardo II de Inglaterra lo importaba con frecuencia, pero el origen exacto de este vino aún está por descubrir.' },
    { id: 'terroir', titulo: 'La Tierra de Arrábida', texto: 'Muchos viñedos de Moscatel de Setúbal crecen en colinas de arcilla y caliza, en la Sierra de la Arrábida, cerca de Azeitão.' },
    { id: 'secagem', titulo: 'El Moscatel que Regresaba', texto: 'Antiguamente, barricas de Moscatel viajaban en barco hasta tierras lejanas y regresaban. El viaje, entre el sol y el vaivén del mar, mejoraba el vino: así nació el Torna-Viagem.' },
    { id: 'estagio', titulo: 'La Crianza en Toneles de Roble', texto: 'El secreto de un buen Moscatel está en la paciencia: el vino reposa en toneles de roble durante años, ganando notas de miel, frutos secos y pasas a medida que envejece.' },
    { id: 'reconhecimento', titulo: 'Entre los Grandes Generosos de Portugal', texto: 'El Moscatel de Setúbal se cuenta entre los grandes vinos generosos de Portugal, junto al Oporto, el Madeira y el Carcavelos.' },
    { id: 'protecao', titulo: 'Cuidar el Viñedo Todos los Días', texto: 'Aprendiste de los antiguos viticultores que proteger el viñedo es tan importante como cosecharlo — sin cuidado diario, ni la mejor tierra da buen vino.' },
    { id: 'vindima', meses: [9, 10], titulo: 'La Vendimia', texto: 'En la vendimia se recogen los racimos de Moscatel cuando están en su punto. Hay quien todavía los corta uno a uno, a mano, y hay quien usa máquinas.' },
    { id: 'poda', imagem: 'assets/ecras/inverno_poda_2.jpg', meses: [11, 12, 1, 2, 3], titulo: 'La Poda del Viñedo', texto: 'En invierno, con la vid en reposo, se hace la poda: se cortan las ramas en exceso para concentrar la fuerza de la planta en los racimos que nacerán en la próxima temporada.' },
    { id: 'aguardente', titulo: 'El Aguardiente Vínico', texto: 'La fortificación del Moscatel se hace añadiendo aguardiente vínico al mosto en fermentación. El alcohol detiene el proceso y preserva el azúcar natural de la uva, dando al vino su característico dulzor.' },
    { id: 'regiao', titulo: 'La Región Demarcada de Setúbal', texto: 'La demarcación del Moscatel de Setúbal comenzó en 1907 y es una de las denominaciones de origen más antiguas de Portugal.' },
    { id: 'vindimasMaisCedo', titulo: 'Vendimias cada vez más tempranas', texto: 'En Portugal, la vendimia solía ir de septiembre a mediados de octubre. En los últimos años, en varias regiones, empieza antes, a veces ya en agosto, con el calor y la sequía acelerando la maduración de la uva. En 2026, en el Douro, la vendimia se adelantó cerca de una semana respecto al año anterior.' },
    { id: 'repousoInverno', estacao: 'inverno', titulo: 'El Reposo de la Vid', texto: 'En invierno la vid está sin hojas y descansa. Es en esta fase de reposo cuando se hace la poda.' },
    { id: 'choroVideira', estacao: 'primavera', titulo: 'El Lloro de la Vid', texto: 'A finales del invierno o a principios de la primavera, después de la poda, la vid «llora»: gotean gotas de savia de los cortes. Es la señal de que ha despertado del reposo.' },
    { id: 'floracao', estacao: 'primavera', titulo: 'La Floración', texto: 'En mayo y junio la vid florece, durante unos diez días. De cada flor que cuaja nace una baya de uva.' },
    { id: 'pintor', estacao: 'verao', titulo: 'El Pintor', texto: 'En julio y agosto aparece el «pintor»: las uvas empiezan a madurar. En las castas blancas, como el Moscatel Graúdo, la película se vuelve translúcida.' },
    { id: 'epocaVindima', estacao: 'outono', titulo: 'La Época de la Vendimia', texto: 'Es la recogida de las uvas, hecha cuando están dulces en su punto justo. En la Península de Setúbal, el Moscatel se vendimia sobre todo en septiembre.' },
    { id: 'quedaFolha', estacao: 'outono', titulo: 'La Caída de la Hoja', texto: 'En noviembre las hojas amarillean y caen, y la vid se prepara para descansar.' },
    { id: 'bagacoAlambique', manual: true, titulo: 'El Orujo y el Alambique', texto: 'Después de prensar las uvas, sobra el orujo: las pieles y las pepitas. En una quinta tradicional, el orujo va al alambique y se destila en aguardiente de orujo. Nada se desperdicia.' },
    { id: 'aguardenteAdega', manual: true, titulo: 'El Aguardiente', texto: 'En el Moscatel de Setúbal se añade al mosto aguardiente vínico (de vino, no de orujo) al empezar la fermentación. El alcohol la detiene: el vino guarda parte del azúcar y queda dulce y más fuerte.' },
    { id: 'curtimenta', manual: true, titulo: 'La Crianza con Hollejos', texto: 'Después de fortificado, el Moscatel permanece en contacto con los hollejos de la uva durante meses. Es esta crianza la que le da su aroma intenso.' },
    { id: 'lendaSaoMartinho', manual: true, imagem: 'assets/ecras/sao_martinho_lenda.jpg', titulo: 'La Leyenda de San Martín', texto: 'Cuentan que Martín, un soldado romano, viajaba en un día de frío cortante cuando encontró a un pobre temblando junto al camino. Sin dudarlo, cortó su capa por la mitad con la espada y le dio una parte. Esa noche, dice la leyenda, el tiempo cambió: volvió el sol y los días se calentaron durante unos días — es el llamado "veranillo de San Martín". Al YoshiCat le gusta pensar que, en algún lugar de aquella capa cortada, todavía cabía una castaña asada.' },
    { id: 'jeropiga', manual: true, titulo: 'La Jeropiga', texto: 'La jeropiga es una bebida dulce: se añade aguardiente al mosto de uva al inicio de la fermentación, que así se detiene. Es típica del otoño y acompaña a las castañas asadas el día de San Martín.' },
    { id: 'mildio', imagem: 'assets/ecras/doencas_e_pragas.jpg', manual: true, titulo: 'El Mildiu', texto: 'El mildiu es una enfermedad de la vid causada por un hongo. Le gusta la humedad y deja en las hojas manchas amarillas, «de aceite». Por eso es un buen hábito vigilar el viñedo tras la lluvia o la niebla, y airearlo ayuda.' },
    { id: 'oidio', manual: true, titulo: 'El Oídio', texto: 'El oídio es otra enfermedad de la vid causada por un hongo. Deja un «polvo» blanco en las hojas y en los racimos y aparece con tiempo seco y caluroso. Vigilar el viñedo pronto ayuda a reconocerlo.' },
    { id: 'eutipiose', manual: true, titulo: 'La Eutipiosis', texto: 'La eutipiosis es una enfermedad de la madera: ataca los troncos y los brazos de la vid. Por eso, quien vigila el viñedo mira toda la vid, y no solo las hojas.' },
    { id: 'magusto', manual: true, imagem: 'assets/ecras/enciclopedia_magusto.jpg', titulo: 'El Magosto', texto: 'El magosto es la fiesta de las castañas asadas, celebrada en torno a San Martín, el 11 de noviembre. Las familias se reúnen alrededor de la hoguera para asar castañas y probar el vino nuevo — y ni los cerdos Fygmo y Fygmo II resisten el olor.' },
    { id: 'consoada', manual: true, titulo: 'La Consoada', texto: 'La consoada es la cena de la noche del 24 de diciembre, en la que la familia se reúne a la mesa. El nombre viene del latín consolata, «consolada». El plato más típico es el bacalao cocido con patatas y col (en algunas zonas del norte, el pulpo), y de postre hay rabanadas, filhós (masa frita) y aletria (pudin dulce de fideos). Después, algunos van a la Misa del Gallo. Chizo se acomoda debajo de la mesa, esperando lo que caiga.' },
    { id: 'boloRei', manual: true, titulo: 'El Bolo-Rei (roscón de Reyes portugués)', texto: 'El bolo-rei es un bizcocho dulce y redondo, lleno de fruta confitada y frutos secos, que se come desde Navidad hasta el Día de Reyes, el 6 de enero. Llegó a Portugal en el siglo XIX desde Francia, y fue la Confeitaria Nacional, en Lisboa, quien lo introdujo. Tradicionalmente llevaba un haba escondida: quien la encontraba pagaba el siguiente bolo. Una copa de Moscatel de Setúbal, dulce y con notas de miel y orejón, suele acompañar los postres navideños.' },
    { id: 'entrudo', manual: true, titulo: 'El Entrudo y el Carnaval', texto: 'El Carnaval es la fiesta que llega justo antes de la Cuaresma, por eso cae siempre en martes, 47 días antes de la Pascua. En Portugal se llamaba Entrudo, que significa «entrada» en la Cuaresma, y ya se hablaba de él en el siglo XIII. Antiguamente se jugaba con agua, harina y huevos. En la Península de Setúbal, en Sesimbra, el Carnaval se cierra con el Enterro do Bacalhau, el «Entierro del Bacalao». Quien no se disfraza es Chizo, que solo acepta un lazo.' },
    { id: 'caretos', manual: true, titulo: 'Los Caretos de Podence', texto: 'En Podence, en Trás-os-Montes, los caretos salen a la calle en el Entrudo con trajes de flecos de lana de colores, máscaras de metal y cascabeles en la cintura. Corren y saltan por el pueblo y «hacen sonar los cascabeles» a quien atrapan. Es una fiesta de despedida del invierno, y la UNESCO la reconoció como Patrimonio Cultural Inmaterial de la Humanidad en 2019. Las máscaras de Fygmo y Fygmo II son solo de broma, y no siempre convencen.' },
    { id: 'folar', manual: true, titulo: 'El Folar', texto: 'El folar es el pan de Pascua de Portugal y el regalo tradicional de los padrinos a sus ahijados. Marca la abundancia después del ayuno de la Cuaresma y cambia de un lugar a otro: en Trás-os-Montes es de carne, con cerdo, jamón y embutidos; en Olhão es dulce y de hojaldre, con canela y limón; hay quien le añade un huevo cocido. Es un símbolo de amistad y de reconciliación. Chizo siempre espera su porción.' },
    { id: 'ovosAmendoas', manual: true, titulo: 'El Huevo y las Almendras de Pascua', texto: 'El huevo es un símbolo de la Pascua porque representa la vida nueva: la cáscara cerrada que se abre. En la Europa medieval se regalaban huevos cocidos y pintados, y los de chocolate solo aparecieron en el siglo XIX, en Francia y Alemania. Las almendras de Pascua, dulces y cubiertas de azúcar, son una de las costumbres más antiguas de la época y rinden homenaje a ese huevo. En Ponta Delgada, en las Azores, todavía se hacen a mano en calderos de cobre, durante unas diez horas. Fygmo II jura que no probó ni una.' },
    { id: 'janeiras', manual: true, titulo: 'Las Janeiras y el Día de Reyes', texto: 'Las Janeiras se cantan al comienzo del año: un grupo va de puerta en puerta, canta a los vecinos y les desea un feliz año nuevo, y quien abre la puerta suele ofrecerles algo. Se cantan sobre todo entre el Año Nuevo y el Día de Reyes, el 6 de enero, el día que recuerda la visita de los Reyes Magos al Niño Jesús. También es hasta el Día de Reyes cuando se come el bolo-rei. El Chizo acompaña el canto a su manera.' },
    { id: 'santosPopulares', manual: true, titulo: 'Los Santos Populares', texto: 'Los Santos Populares son las fiestas de junio: San Antonio el 13, San Juan el 24 y San Pedro el 29. En San Antonio hay marchas (desfiles), manjericos (pequeñas macetas de albahaca) con cuarteta y sardinas asadas; en San Juan se encienden hogueras y se hacen arraiales (fiestas populares al aire libre). El Fygmo y el Fygmo II juran que solo van por las sardinas.' }
  ],
  fr: [
    { id: 'origem', titulo: 'Les Origines du Moscatel', texto: 'On dit que la renommée du Moscatel de Setúbal remonte au XIVe siècle, quand le roi Richard II d’Angleterre l’importait souvent, mais l’origine exacte de ce vin reste encore à éclaircir.' },
    { id: 'terroir', titulo: 'La Terre de l’Arrábida', texto: 'Beaucoup de vignobles de Moscatel de Setúbal poussent sur des collines d’argile et de calcaire, dans la Serra da Arrábida, près d’Azeitão.' },
    { id: 'secagem', titulo: 'Le Moscatel qui Revenait', texto: 'Autrefois, des barriques de Moscatel partaient en bateau vers des terres lointaines et revenaient. Le voyage, entre le soleil et le roulis de la mer, améliorait le vin : c’est ainsi qu’est né le Torna-Viagem.' },
    { id: 'estagio', titulo: 'L’Élevage en Fûts de Chêne', texto: 'Le secret d’un bon Moscatel, c’est la patience : le vin repose en fûts de chêne pendant des années, gagnant des notes de miel, de fruits secs et de raisins secs à mesure qu’il vieillit.' },
    { id: 'reconhecimento', titulo: 'Parmi les Grands Vins Généreux du Portugal', texto: 'Le Moscatel de Setúbal compte parmi les grands vins généreux du Portugal, aux côtés du Porto, du Madère et du Carcavelos.' },
    { id: 'protecao', titulo: 'Soigner le Vignoble Chaque Jour', texto: 'Tu as appris des anciens vignerons que protéger le vignoble est aussi important que le vendanger — sans soin quotidien, même la meilleure terre ne donne pas un bon vin.' },
    { id: 'vindima', meses: [9, 10], titulo: 'Les Vendanges', texto: 'Aux vendanges, on cueille les grappes de Moscatel quand elles sont à point. Certains les coupent encore une à une, à la main, et d’autres utilisent des machines.' },
    { id: 'poda', imagem: 'assets/ecras/inverno_poda_2.jpg', meses: [11, 12, 1, 2, 3], titulo: 'La Taille de la Vigne', texto: 'En hiver, quand la vigne est au repos, on fait la taille : on coupe les branches en trop pour concentrer la force de la plante sur les grappes qui naîtront à la saison suivante.' },
    { id: 'aguardente', titulo: 'L’Eau-de-vie Vinique', texto: 'Le mutage du Moscatel se fait en ajoutant de l’eau-de-vie vinique au moût en fermentation. L’alcool interrompt le processus et préserve le sucre naturel du raisin, ce qui donne au vin sa douceur caractéristique.' },
    { id: 'regiao', titulo: 'La Région Délimitée de Setúbal', texto: 'La délimitation du Moscatel de Setúbal a commencé en 1907 et c’est l’une des plus anciennes appellations d’origine du Portugal.' },
    { id: 'vindimasMaisCedo', titulo: 'Des vendanges de plus en plus tôt', texto: 'Au Portugal, les vendanges allaient traditionnellement de septembre à la mi-octobre. Ces dernières années, dans plusieurs régions, elles commencent plus tôt, parfois dès août, la chaleur et la sécheresse accélérant la maturation des raisins. En 2026, dans le Douro, les vendanges ont été avancées d’environ une semaine par rapport à l’année précédente.' },
    { id: 'repousoInverno', estacao: 'inverno', titulo: 'Le Repos de la Vigne', texto: 'En hiver, la vigne n’a plus de feuilles et se repose. C’est pendant cette phase de repos qu’on fait la taille.' },
    { id: 'choroVideira', estacao: 'primavera', titulo: 'Les Pleurs de la Vigne', texto: 'À la fin de l’hiver ou au début du printemps, après la taille, la vigne « pleure » : des gouttes de sève perlent des coupes. C’est le signe qu’elle s’est réveillée de son repos.' },
    { id: 'floracao', estacao: 'primavera', titulo: 'La Floraison', texto: 'En mai et juin, la vigne fleurit, pendant environ dix jours. De chaque fleur qui noue naît un grain de raisin.' },
    { id: 'pintor', estacao: 'verao', titulo: 'La Véraison', texto: 'En juillet et août arrive la « véraison » (le pintor) : les raisins commencent à mûrir. Chez les cépages blancs, comme le Moscatel Graúdo, la peau devient translucide.' },
    { id: 'epocaVindima', estacao: 'outono', titulo: 'La Saison des Vendanges', texto: 'C’est la récolte des raisins, faite quand ils sont doux à point. Dans la péninsule de Setúbal, le Moscatel se cueille surtout en septembre.' },
    { id: 'quedaFolha', estacao: 'outono', titulo: 'La Chute des Feuilles', texto: 'En novembre, les feuilles jaunissent et tombent, et la vigne se prépare à se reposer.' },
    { id: 'bagacoAlambique', manual: true, titulo: 'Le Marc et l’Alambic', texto: 'Après le pressage des raisins, il reste le marc : les peaux et les pépins. Dans une quinta traditionnelle, le marc va à l’alambic et se distille en eau-de-vie de marc, la bagaceira. Rien ne se perd.' },
    { id: 'aguardenteAdega', manual: true, titulo: 'L’Eau-de-vie', texto: 'Dans le Moscatel de Setúbal, on ajoute au moût de l’eau-de-vie vinique (de vin, pas de marc) au début de la fermentation. L’alcool l’arrête : le vin garde une partie du sucre et devient doux et plus fort.' },
    { id: 'curtimenta', manual: true, titulo: 'La Macération', texto: 'Une fois muté, le Moscatel reste en contact avec les peaux des raisins pendant des mois. C’est cette macération qui lui donne son arôme intense.' },
    { id: 'lendaSaoMartinho', manual: true, imagem: 'assets/ecras/sao_martinho_lenda.jpg', titulo: 'La Légende de la Saint-Martin', texto: 'On raconte que Martin, un soldat romain, voyageait par un jour de froid mordant quand il rencontra un pauvre qui tremblait au bord du chemin. Sans hésiter, il coupa sa cape en deux avec son épée et lui en donna la moitié. Cette nuit-là, dit la légende, le temps changea : le soleil revint et les jours se réchauffèrent pour un moment — c’est ce qu’on appelle l’« été de la Saint-Martin ». YoshiCat aime penser que, quelque part dans cette cape coupée, il y avait encore de la place pour une châtaigne grillée.' },
    { id: 'jeropiga', manual: true, titulo: 'La Jeropiga', texto: 'La jeropiga est une boisson douce : on ajoute de l’eau-de-vie au moût de raisin au début de la fermentation, qui s’arrête ainsi. Elle est typique de l’automne et accompagne les châtaignes grillées le jour de la Saint-Martin.' },
    { id: 'mildio', imagem: 'assets/ecras/doencas_e_pragas.jpg', manual: true, titulo: 'Le Mildiou', texto: 'Le mildiou est une maladie de la vigne causée par un champignon. Il aime l’humidité et laisse sur les feuilles des taches jaunes, « d’huile ». C’est pourquoi c’est une bonne habitude de surveiller la vigne après la pluie ou le brouillard, et l’aérer aide.' },
    { id: 'oidio', manual: true, titulo: 'L’Oïdium', texto: 'L’oïdium est une autre maladie de la vigne causée par un champignon. Il laisse une « poudre » blanche sur les feuilles et les grappes et apparaît par temps sec et chaud. Surveiller la vigne tôt aide à le reconnaître.' },
    { id: 'eutipiose', manual: true, titulo: 'L’Eutypiose', texto: 'L’eutypiose est une maladie du bois : elle attaque les troncs et les bras de la vigne. C’est pourquoi celui qui surveille le vignoble regarde toute la vigne, et pas seulement les feuilles.' },
    { id: 'magusto', manual: true, imagem: 'assets/ecras/enciclopedia_magusto.jpg', titulo: 'Le Magusto', texto: 'Le magusto est la fête des châtaignes grillées, célébrée vers la Saint-Martin, le 11 novembre. Les familles se réunissent autour du feu pour griller des châtaignes et goûter le vin nouveau — et même les cochons Fygmo et Fygmo II ne résistent pas à l’odeur.' },
    { id: 'consoada', manual: true, titulo: 'La Consoada', texto: 'La consoada est le dîner de la nuit du 24 décembre, où la famille se réunit à table. Le nom vient du latin consolata, « consolée ». Le plat le plus typique est la morue bouillie avec des pommes de terre et des choux (dans certaines zones du Nord, le poulpe), et les desserts sont les rabanadas, les filhós et l’aletria. Ensuite, certains vont à la Messe de minuit. Chizo s’installe sous la table, en attendant ce qui tombera.' },
    { id: 'boloRei', manual: true, titulo: 'Le Bolo-Rei', texto: 'Le bolo-rei est un gâteau sucré et rond, plein de fruits confits et de fruits secs, qui se mange de Noël au jour des Rois, le 6 janvier. Il est arrivé au Portugal au XIXe siècle, venu de France, et c’est la Confeitaria Nacional, à Lisbonne, qui l’a introduit. Traditionnellement, il cachait une fève : celui qui la trouvait payait le gâteau suivant. Un petit verre de Moscatel de Setúbal, doux et avec des notes de miel et d’abricot sec, accompagne d’habitude les desserts de Noël.' },
    { id: 'entrudo', manual: true, titulo: 'L’Entrudo et le Carnaval', texto: 'Le Carnaval est la fête qui vient juste avant le Carême, c’est pourquoi il tombe toujours un mardi, 47 jours avant Pâques. Au Portugal, on l’appelait Entrudo, ce qui veut dire « entrée » dans le Carême, et on en parlait déjà au XIIIe siècle. Autrefois, on jouait avec de l’eau, de la farine et des œufs. Dans la péninsule de Setúbal, à Sesimbra, le Carnaval se termine par l’Enterrement de la Morue. Celui qui ne se déguise pas, c’est Chizo, qui n’accepte qu’un nœud.' },
    { id: 'caretos', manual: true, titulo: 'Les Caretos de Podence', texto: 'À Podence, à Trás-os-Montes, les caretos sortent dans la rue à l’Entrudo avec des costumes de franges de laine colorées, des masques de métal et des grelots à la ceinture. Ils courent et sautent dans le village et « font sonner les grelots » contre ceux qu’ils attrapent. C’est une fête d’adieu à l’hiver, et l’UNESCO l’a reconnue comme Patrimoine culturel immatériel de l’humanité en 2019. Les masques de Fygmo et de Fygmo II sont juste pour rire, et ils ne convainquent pas toujours.' },
    { id: 'folar', manual: true, titulo: 'Le Folar', texto: 'Le folar est le pain de Pâques au Portugal et le cadeau traditionnel des parrains à leurs filleuls. Il marque l’abondance après le jeûne du Carême et change d’un endroit à l’autre : à Trás-os-Montes, il est salé, avec du porc, du jambon et de la charcuterie ; à Olhão, il est sucré, feuilleté, à la cannelle et au citron ; certains y ajoutent un œuf dur. C’est un symbole d’amitié et de réconciliation. Chizo attend toujours sa part.' },
    { id: 'ovosAmendoas', manual: true, titulo: 'L’Œuf et les Amandes', texto: 'L’œuf est le symbole de Pâques parce qu’il rappelle la vie nouvelle : la coquille fermée qui s’ouvre. Dans l’Europe médiévale, on offrait des œufs durs et peints, et ceux en chocolat ne sont apparus qu’au XIXe siècle, en France et en Allemagne. Les amandes de Pâques, douces et couvertes de sucre, sont l’une des coutumes les plus anciennes de l’époque et rendent hommage à cet œuf. À Ponta Delgada, aux Açores, on les fait encore à la main dans des bassines de cuivre, pendant environ dix heures. Fygmo II jure qu’il n’en a goûté aucune.' },
    { id: 'janeiras', manual: true, titulo: 'Les Janeiras et le Jour des Rois', texto: 'Les Janeiras se chantent au début de l’année : un groupe va de porte en porte, chante aux voisins et leur souhaite une bonne année nouvelle, et celui qui ouvre la porte leur offre d’habitude quelque chose. On les chante surtout entre le Nouvel An et le jour des Rois, le 6 janvier, le jour qui rappelle la visite des Rois mages à l’Enfant Jésus. C’est aussi jusqu’au jour des Rois qu’on mange le bolo-rei. Chizo accompagne le chant à sa façon.' },
    { id: 'santosPopulares', manual: true, titulo: 'Les Saints Populaires', texto: 'Les Saints Populaires sont les fêtes de juin : Saint Antoine le 13, Saint Jean le 24 et Saint Pierre le 29. À la Saint-Antoine, il y a des marches, des basilics avec un quatrain et des sardines grillées ; à la Saint-Jean, on allume des feux de joie et on fait des arraiais. Fygmo et Fygmo II jurent qu’ils n’y vont que pour les sardines.' }
  ],
  de: [
    { id: 'origem', titulo: 'Die Ursprünge des Moscatel', texto: 'Man sagt, der Ruhm des Moscatel de Setúbal reiche bis ins 14. Jahrhundert zurück, als König Richard II. von England ihn oft einführte, aber der genaue Ursprung dieses Weins ist noch nicht ganz geklärt.' },
    { id: 'terroir', titulo: 'Die Erde der Arrábida', texto: 'Viele Weinberge des Moscatel de Setúbal wachsen auf Hügeln aus Lehm und Kalk, in der Serra da Arrábida, nahe bei Azeitão.' },
    { id: 'secagem', titulo: 'Der Moscatel, der zurückkehrte', texto: 'Früher fuhren Fässer mit Moscatel auf Schiffen in ferne Länder und kamen zurück. Die Reise zwischen Sonne und Wellengang machte den Wein besser: So entstand der Torna-Viagem.' },
    { id: 'estagio', titulo: 'Die Reifung in Eichenfässern', texto: 'Das Geheimnis eines guten Moscatel ist Geduld: Der Wein ruht jahrelang in Eichenfässern und bekommt mit dem Alter Noten von Honig, Trockenfrüchten und Rosinen.' },
    { id: 'reconhecimento', titulo: 'Unter den großen Likörweinen Portugals', texto: 'Der Moscatel de Setúbal zählt zu den großen Likörweinen Portugals, neben dem Portwein, dem Madeira und dem Carcavelos.' },
    { id: 'protecao', titulo: 'Den Weinberg jeden Tag pflegen', texto: 'Du hast von den alten Winzern gelernt, dass es genauso wichtig ist, den Weinberg zu schützen, wie ihn zu ernten — ohne tägliche Pflege gibt selbst die beste Erde keinen guten Wein.' },
    { id: 'vindima', meses: [9, 10], titulo: 'Die Weinlese', texto: 'Bei der Weinlese pflückt man die Moscatel-Trauben, wenn sie genau reif sind. Manche schneiden sie noch einzeln von Hand ab, andere benutzen Maschinen.' },
    { id: 'poda', imagem: 'assets/ecras/inverno_poda_2.jpg', meses: [11, 12, 1, 2, 3], titulo: 'Der Rebschnitt', texto: 'Im Winter, wenn der Weinstock ruht, schneidet man ihn zurück: Man kürzt überflüssige Zweige, damit die Kraft der Pflanze in die Trauben fließt, die in der nächsten Jahreszeit wachsen.' },
    { id: 'aguardente', titulo: 'Der Weinbrand', texto: 'Beim Aufspriten des Moscatel gibt man dem gärenden Most Weinbrand zu. Der Alkohol stoppt die Gärung und bewahrt den natürlichen Zucker der Traube, und das gibt dem Wein seine typische Süße.' },
    { id: 'regiao', titulo: 'Das abgegrenzte Weinbaugebiet von Setúbal', texto: 'Die Abgrenzung des Moscatel de Setúbal begann 1907 und ist eine der ältesten Herkunftsbezeichnungen Portugals.' },
    { id: 'vindimasMaisCedo', titulo: 'Die Weinlese beginnt immer früher', texto: 'In Portugal dauerte die Weinlese traditionell von September bis Mitte Oktober. In den letzten Jahren beginnt sie in mehreren Regionen früher, manchmal schon im August, weil Hitze und Trockenheit die Reifung der Trauben beschleunigen. 2026 begann die Weinlese im Douro etwa eine Woche früher als im Jahr davor.' },
    { id: 'repousoInverno', estacao: 'inverno', titulo: 'Die Ruhe des Weinstocks', texto: 'Im Winter hat der Weinstock keine Blätter und ruht sich aus. In dieser Ruhezeit schneidet man ihn zurück.' },
    { id: 'choroVideira', estacao: 'primavera', titulo: 'Das Weinen des Weinstocks', texto: 'Am Ende des Winters oder zu Beginn des Frühlings, nach dem Rebschnitt, «weint» der Weinstock: Aus den Schnitten tropft Saft. Das ist das Zeichen, dass er aus der Ruhe erwacht ist.' },
    { id: 'floracao', estacao: 'primavera', titulo: 'Die Blüte', texto: 'Im Mai und Juni blüht der Weinstock, etwa zehn Tage lang. Aus jeder Blüte, die ansetzt, wird eine Beere.' },
    { id: 'pintor', estacao: 'verao', titulo: 'Der «Pintor»', texto: 'Im Juli und August kommt der «Pintor», der «Maler»: Die Trauben beginnen zu reifen. Bei weißen Sorten wie dem Moscatel Graúdo wird die Haut durchscheinend.' },
    { id: 'epocaVindima', estacao: 'outono', titulo: 'Die Zeit der Weinlese', texto: 'Das ist die Ernte der Trauben, wenn sie genau richtig süß sind. Auf der Halbinsel Setúbal wird der Moscatel vor allem im September gelesen.' },
    { id: 'quedaFolha', estacao: 'outono', titulo: 'Das Fallen der Blätter', texto: 'Im November werden die Blätter gelb und fallen ab, und der Weinstock bereitet sich auf die Ruhe vor.' },
    { id: 'bagacoAlambique', manual: true, titulo: 'Der Trester und die Brennblase', texto: 'Nach dem Pressen der Trauben bleibt der Trester übrig: die Schalen und die Kerne. Auf einer traditionellen Quinta kommt der Trester in die Brennblase und wird zu Tresterbrand destilliert. Nichts geht verloren.' },
    { id: 'aguardenteAdega', manual: true, titulo: 'Der Branntwein', texto: 'Beim Moscatel de Setúbal gibt man dem Most zu Beginn der Gärung Weinbrand zu (aus Wein, nicht aus Trester). Der Alkohol stoppt sie: Der Wein behält einen Teil des Zuckers und wird süß und stärker.' },
    { id: 'curtimenta', manual: true, titulo: 'Die Maischestandzeit', texto: 'Nach dem Aufspriten bleibt der Moscatel monatelang mit den Traubenschalen in Kontakt. Diese Maischestandzeit gibt ihm sein kräftiges Aroma.' },
    { id: 'lendaSaoMartinho', manual: true, imagem: 'assets/ecras/sao_martinho_lenda.jpg', titulo: 'Die Legende vom heiligen Martin', texto: 'Man erzählt, der Soldat Martin, ein Römer, sei an einem eiskalten Tag unterwegs gewesen und habe am Wegrand einen frierenden Armen gefunden. Ohne zu zögern, schnitt er seinen Mantel mit dem Schwert in der Mitte durch und gab ihm die Hälfte. In dieser Nacht, so sagt die Legende, änderte sich das Wetter: Die Sonne kam zurück und die Tage wurden eine Weile wärmer — das ist der sogenannte «Martinssommer». YoshiCat stellt sich gern vor, dass in diesem zerschnittenen Mantel irgendwo noch Platz für eine geröstete Kastanie war.' },
    { id: 'jeropiga', manual: true, titulo: 'Die Jeropiga', texto: 'Die Jeropiga ist ein süßes Getränk: Man gibt dem Traubenmost zu Beginn der Gärung Branntwein zu, und sie hört auf. Sie ist typisch für den Herbst und gehört am Martinstag zu den gerösteten Kastanien.' },
    { id: 'mildio', imagem: 'assets/ecras/doencas_e_pragas.jpg', manual: true, titulo: 'Der Falsche Mehltau', texto: 'Der Falsche Mehltau ist eine Krankheit des Weinbergs, die ein Pilz verursacht. Er mag Feuchtigkeit und hinterlässt auf den Blättern gelbe, «ölige» Flecken. Deshalb ist es eine gute Gewohnheit, den Weinberg nach Regen oder Nebel im Auge zu behalten, und Lüften hilft.' },
    { id: 'oidio', manual: true, titulo: 'Der Echte Mehltau', texto: 'Der Echte Mehltau ist eine weitere Krankheit des Weinstocks, die ein Pilz verursacht. Er hinterlässt einen weißen «Staub» auf Blättern und Trauben und tritt bei trockenem, warmem Wetter auf. Wer den Weinberg früh beobachtet, erkennt ihn leichter.' },
    { id: 'eutipiose', manual: true, titulo: 'Die Eutypiose', texto: 'Die Eutypiose ist eine Holzkrankheit: Sie befällt den Stamm und die Arme des Weinstocks. Deshalb schaut, wer den Weinberg beobachtet, auf den ganzen Weinstock und nicht nur auf die Blätter.' },
    { id: 'magusto', manual: true, imagem: 'assets/ecras/enciclopedia_magusto.jpg', titulo: 'Das Magusto', texto: 'Das Magusto ist das Fest der gerösteten Kastanien und wird um den Martinstag am 11. November gefeiert. Die Familien versammeln sich ums Feuer, rösten Kastanien und probieren den neuen Wein — und nicht einmal die Schweine Fygmo und Fygmo II können dem Duft widerstehen.' },
    { id: 'consoada', manual: true, titulo: 'Die Consoada', texto: 'Die Consoada ist das Festessen am Abend des 24. Dezember, bei dem sich die Familie am Tisch versammelt. Der Name kommt vom lateinischen «consolata», «getröstet». Das typischste Gericht ist gekochter Stockfisch mit Kartoffeln und Kohl (in manchen Gegenden des Nordens Krake), und als Nachtisch gibt es Rabanadas, Filhós und Aletria. Danach geht mancher in die Christmette. Chizo macht es sich unter dem Tisch gemütlich und wartet darauf, was herunterfällt.' },
    { id: 'boloRei', manual: true, titulo: 'Der Bolo-Rei', texto: 'Der Bolo-Rei ist ein süßer, runder Kuchen voller kandierter Früchte und Trockenfrüchte, den man von Weihnachten bis zum Dreikönigstag am 6. Januar isst. Er kam im 19. Jahrhundert aus Frankreich nach Portugal, und die Confeitaria Nacional in Lissabon hat ihn eingeführt. Traditionell war eine Bohne darin versteckt: Wer sie fand, bezahlte den nächsten Kuchen. Ein Gläschen Moscatel de Setúbal, süß und mit Noten von Honig und getrockneter Aprikose, begleitet oft die Weihnachtsnachspeisen.' },
    { id: 'entrudo', manual: true, titulo: 'Der Entrudo und der Karneval', texto: 'Der Karneval ist das Fest direkt vor der Fastenzeit, deshalb fällt er immer auf einen Dienstag, 47 Tage vor Ostern. In Portugal hieß er Entrudo, das bedeutet «Eintritt» in die Fastenzeit, und schon im 13. Jahrhundert sprach man von ihm. Früher spielte man mit Wasser, Mehl und Eiern. Auf der Halbinsel Setúbal, in Sesimbra, endet der Karneval mit dem «Enterro do Bacalhau», dem Begräbnis des Stockfischs. Wer sich nicht verkleidet, ist Chizo, der nur eine Schleife akzeptiert.' },
    { id: 'caretos', manual: true, titulo: 'Die Caretos von Podence', texto: 'In Podence in Trás-os-Montes ziehen die Caretos am Entrudo durch die Straßen, in Kostümen aus bunten Wollfransen, mit Metallmasken und Schellen am Gürtel. Sie rennen und springen durchs Dorf und «schellen» jeden an, den sie erwischen. Es ist ein Fest zum Abschied vom Winter, und die UNESCO hat es 2019 als immaterielles Kulturerbe der Menschheit anerkannt. Die Masken von Fygmo und Fygmo II sind nur zum Spaß, und sie überzeugen nicht immer.' },
    { id: 'folar', manual: true, titulo: 'Der Folar', texto: 'Der Folar ist das Osterbrot in Portugal und das traditionelle Geschenk der Paten an ihre Patenkinder. Er steht für die Fülle nach dem Fasten der Fastenzeit und ist von Ort zu Ort verschieden: In Trás-os-Montes ist er herzhaft, mit Schwein, Schinken und Wurst; in Olhão ist er süß, aus Blätterteig, mit Zimt und Zitrone; manche geben noch ein gekochtes Ei dazu. Er ist ein Zeichen von Freundschaft und Versöhnung. Chizo wartet immer auf sein Stück.' },
    { id: 'ovosAmendoas', manual: true, titulo: 'Das Ei und die Ostermandeln', texto: 'Das Ei ist das Symbol für Ostern, weil es an neues Leben erinnert: die geschlossene Schale, die sich öffnet. Im mittelalterlichen Europa schenkte man gekochte, bemalte Eier, und die aus Schokolade kamen erst im 19. Jahrhundert auf, in Frankreich und Deutschland. Die Ostermandeln, süß und mit Zucker überzogen, gehören zu den ältesten Bräuchen dieser Zeit und ehren dieses Ei. In Ponta Delgada auf den Azoren macht man sie noch von Hand in Kupferkesseln, etwa zehn Stunden lang. Fygmo II schwört, dass er keine probiert hat.' },
    { id: 'janeiras', manual: true, titulo: 'Die Janeiras und der Dreikönigstag', texto: 'Die Janeiras singt man zu Beginn des Jahres: Eine Gruppe zieht von Tür zu Tür, singt den Nachbarn etwas vor und wünscht ihnen ein gutes neues Jahr, und wer die Tür öffnet, schenkt ihnen meistens etwas. Man singt sie vor allem zwischen Neujahr und dem Dreikönigstag am 6. Januar, dem Tag, der an den Besuch der Heiligen Drei Könige beim Jesuskind erinnert. Bis zum Dreikönigstag isst man auch den Bolo-Rei. Chizo begleitet den Gesang auf seine Weise.' },
    { id: 'santosPopulares', manual: true, titulo: 'Die Volksheiligen', texto: 'Die Volksheiligen sind die Feste im Juni: der heilige Antonius am 13., der heilige Johannes am 24. und der heilige Petrus am 29. Am Antoniustag gibt es Umzüge, Basilikumtöpfchen mit Vierzeiler und gegrillte Sardinen; am Johannistag zündet man Feuer an und feiert Dorffeste. Fygmo und Fygmo II schwören, dass sie nur wegen der Sardinen hingehen.' },
  ],
  it: [
    { id: 'origem', titulo: 'Le Origini del Moscatel', texto: 'Si dice che la fama del Moscatel di Setúbal risalga al XIV secolo, quando il re Riccardo II d’Inghilterra lo importava spesso, ma l’origine esatta di questo vino è ancora da chiarire.' },
    { id: 'terroir', titulo: 'La Terra dell’Arrábida', texto: 'Molte vigne di Moscatel di Setúbal crescono su colline di argilla e calcare, nella Serra da Arrábida, vicino ad Azeitão.' },
    { id: 'secagem', titulo: 'Il Moscatel che Tornava', texto: 'Un tempo, le botti di Moscatel partivano in nave verso terre lontane e tornavano. Il viaggio, tra il sole e il rollio del mare, migliorava il vino: nacque il Torna-Viagem.' },
    { id: 'estagio', titulo: 'L’Affinamento nelle Botti di Rovere', texto: 'Il segreto di un buon Moscatel sta nella pazienza: il vino riposa nelle botti di rovere per anni, acquistando note di miele, frutta secca e uvetta man mano che invecchia.' },
    { id: 'reconhecimento', titulo: 'Tra i Grandi Vini Liquorosi del Portogallo', texto: 'Il Moscatel di Setúbal è annoverato tra i grandi vini liquorosi del Portogallo, accanto al Porto, al Madeira e al Carcavelos.' },
    { id: 'protecao', titulo: 'Prendersi Cura della Vigna Ogni Giorno', texto: 'Hai imparato dagli antichi viticoltori che proteggere la vigna è importante quanto raccoglierla: senza cura quotidiana, nemmeno la terra migliore dà un buon vino.' },
    { id: 'vindima', meses: [9, 10], titulo: 'La Vendemmia', texto: 'Durante la vendemmia si raccolgono i grappoli di Moscatel quando sono al punto giusto. C’è ancora chi li taglia uno a uno, a mano, e chi usa le macchine.' },
    { id: 'poda', imagem: 'assets/ecras/inverno_poda_2.jpg', meses: [11, 12, 1, 2, 3], titulo: 'La Potatura della Vigna', texto: 'In inverno, con la vite a riposo, si fa la potatura: si tagliano i rami in eccesso per concentrare la forza della pianta sui grappoli che nasceranno nella stagione successiva.' },
    { id: 'aguardente', titulo: 'L’Acquavite di Vino', texto: 'La fortificazione del Moscatel si fa aggiungendo acquavite di vino al mosto in fermentazione. L’alcol interrompe il processo e preserva lo zucchero naturale dell’uva, dando al vino la sua caratteristica dolcezza.' },
    { id: 'regiao', titulo: 'La Regione Delimitata di Setúbal', texto: 'La delimitazione del Moscatel di Setúbal cominciò nel 1907 ed è una delle denominazioni di origine più antiche del Portogallo.' },
    { id: 'vindimasMaisCedo', titulo: 'Vendemmie sempre più Precoci', texto: 'In Portogallo, la vendemmia durava tradizionalmente da settembre a metà ottobre. Negli ultimi anni, in diverse regioni, comincia prima, a volte già ad agosto, con il caldo e la siccità che accelerano la maturazione dell’uva. Nel 2026, nel Douro, la vendemmia è iniziata circa una settimana prima rispetto all’anno precedente.' },
    { id: 'repousoInverno', estacao: 'inverno', titulo: 'Il Riposo della Vite', texto: 'In inverno la vite è senza foglie e riposa. È in questa fase di riposo che si fa la potatura.' },
    { id: 'choroVideira', estacao: 'primavera', titulo: 'Il Pianto della Vite', texto: 'Alla fine dell’inverno o all’inizio della primavera, dopo la potatura, la vite «piange»: dai tagli gocciola la linfa. È il segno che si è svegliata dal riposo.' },
    { id: 'floracao', estacao: 'primavera', titulo: 'La Fioritura', texto: 'A maggio e a giugno la vite fiorisce, per circa dieci giorni. Da ogni fiore che allega nasce un acino d’uva.' },
    { id: 'pintor', estacao: 'verao', titulo: 'Il Pintor', texto: 'A luglio e ad agosto compare il «pintor»: l’uva comincia a maturare. Nelle uve bianche, come il Moscatel Graúdo, la buccia diventa traslucida.' },
    { id: 'epocaVindima', estacao: 'outono', titulo: 'La Stagione della Vendemmia', texto: 'È la raccolta dell’uva, fatta quando è dolce al punto giusto. Nella Penisola di Setúbal, il Moscatel si raccoglie soprattutto a settembre.' },
    { id: 'quedaFolha', estacao: 'outono', titulo: 'La Caduta delle Foglie', texto: 'A novembre le foglie ingialliscono e cadono, e la vite si prepara a riposare.' },
    { id: 'bagacoAlambique', manual: true, titulo: 'La Vinaccia e l’Alambicco', texto: 'Dopo la pressatura dell’uva resta la vinaccia: le bucce e i vinaccioli. In una quinta tradizionale, la vinaccia va all’alambicco e si distilla in acquavite di vinaccia. Niente si spreca.' },
    { id: 'aguardenteAdega', manual: true, titulo: 'L’Acquavite', texto: 'Nel Moscatel di Setúbal si aggiunge al mosto acquavite di vino (di vino, non di vinaccia) all’inizio della fermentazione. L’alcol la ferma: il vino conserva parte dello zucchero e diventa dolce e più forte.' },
    { id: 'curtimenta', manual: true, titulo: 'La Curtimenta', texto: 'Dopo la fortificazione, il Moscatel resta a contatto con le bucce dell’uva per mesi. È questa curtimenta a dargli il suo aroma intenso.' },
    { id: 'lendaSaoMartinho', manual: true, imagem: 'assets/ecras/sao_martinho_lenda.jpg', titulo: 'La Leggenda di San Martino', texto: 'Raccontano che Martino, un soldato romano, viaggiava in un giorno di freddo pungente quando trovò un povero che tremava sul bordo della strada. Senza esitare, tagliò il mantello a metà con la spada e gliene diede una metà. Quella notte, dice la leggenda, il tempo cambiò: il sole tornò e le giornate si scaldarono per un po’ — è la cosiddetta «estate di San Martino». A YoshiCat piace pensare che, da qualche parte in quel mantello tagliato, ci fosse ancora posto per una castagna arrostita.' },
    { id: 'jeropiga', manual: true, titulo: 'La Jeropiga', texto: 'La jeropiga è una bevanda dolce: si aggiunge acquavite al mosto d’uva all’inizio della fermentazione, che così si ferma. È tipica dell’autunno e accompagna le castagne arrostite il giorno di San Martino.' },
    { id: 'mildio', imagem: 'assets/ecras/doencas_e_pragas.jpg', manual: true, titulo: 'La Peronospora', texto: 'La peronospora è una malattia della vigna causata da un fungo. Ama l’umidità e lascia sulle foglie macchie gialle, «d’olio». Per questo è una buona abitudine controllare la vigna dopo la pioggia o la nebbia, e arieggiarla aiuta.' },
    { id: 'oidio', manual: true, titulo: 'L’Oidio', texto: 'L’oidio è un’altra malattia della vigna causata da un fungo. Lascia una «polvere» bianca sulle foglie e sui grappoli e compare con tempo secco e caldo. Controllare la vigna presto aiuta a riconoscerlo.' },
    { id: 'eutipiose', manual: true, titulo: 'L’Eutipiosi', texto: 'L’eutipiosi è una malattia del legno: attacca i tronchi e i bracci della vite. Per questo, chi sorveglia la vigna guarda tutta la vite, e non solo le foglie.' },
    { id: 'magusto', manual: true, imagem: 'assets/ecras/enciclopedia_magusto.jpg', titulo: 'Il Magusto', texto: 'Il magusto è la festa delle castagne arrostite, celebrata intorno a San Martino, l’11 novembre. Le famiglie si riuniscono intorno al falò per arrostire le castagne e assaggiare il vino nuovo — e nemmeno i maiali Fygmo e Fygmo II resistono al profumo.' },
    { id: 'consoada', manual: true, titulo: 'La Consoada', texto: 'La Consoada è la cena della sera del 24 dicembre, in cui la famiglia si riunisce a tavola. Il nome viene dal latino consolata, «consolata». Il piatto più tipico è il baccalà lessato con patate e cavoli (in alcune zone del Nord, il polpo), e i dolci sono le rabanadas, le filhós e l’aletria. Dopo, c’è chi va alla Messa di Mezzanotte. Chizo si sistema sotto il tavolo, in attesa di ciò che cade.' },
    { id: 'boloRei', manual: true, titulo: 'Il Bolo-Rei', texto: 'Il Bolo-Rei è un dolce rotondo, pieno di frutta candita e frutta secca, che si mangia dal Natale all’Epifania, il 6 gennaio. Arrivò in Portogallo nell’Ottocento, dalla Francia, e fu la Confeitaria Nacional, a Lisbona, a introdurlo. Tradizionalmente conteneva una fava nascosta: chi la trovava pagava il dolce successivo. Un calice di Moscatel di Setúbal, dolce e con note di miele e albicocca secca, accompagna di solito i dolci di Natale.' },
    { id: 'entrudo', manual: true, titulo: 'L’Entrudo e il Carnevale', texto: 'Il Carnevale è la festa che viene subito prima della Quaresima, per questo cade sempre di martedì, 47 giorni prima di Pasqua. In Portogallo si chiamava Entrudo, che significa «entrata» nella Quaresima, e se ne parlava già nel XIII secolo. Un tempo si giocava con acqua, farina e uova. Nella Penisola di Setúbal, a Sesimbra, il Carnevale si chiude con l’Enterro do Bacalhau. Chi non si traveste è Chizo, che accetta solo un fiocco.' },
    { id: 'caretos', manual: true, titulo: 'I Caretos di Podence', texto: 'A Podence, a Trás-os-Montes, i caretos escono per strada durante l’Entrudo con costumi di frange di lana colorate, maschere di metallo e sonagli alla cintura. Corrono e saltano per il villaggio e «scampanano» chi riescono a prendere. È una festa di addio all’inverno, e l’UNESCO l’ha riconosciuta come Patrimonio Culturale Immateriale dell’Umanità nel 2019. Le maschere di Fygmo e di Fygmo II sono solo per gioco, e non sempre convincono.' },
    { id: 'folar', manual: true, titulo: 'Il Folar', texto: 'Il folar è il pane di Pasqua in Portogallo e il dono tradizionale dei padrini ai figliocci. Segna l’abbondanza dopo il digiuno della Quaresima e cambia da luogo a luogo: a Trás-os-Montes è di carne, con maiale, prosciutto e insaccati; a Olhão è dolce, sfogliato, con cannella e limone; c’è chi vi aggiunge un uovo sodo. È un simbolo di amicizia e di riconciliazione. Chizo aspetta sempre la sua fetta.' },
    { id: 'ovosAmendoas', manual: true, titulo: 'L’Uovo e le Mandorle', texto: 'L’uovo è il simbolo della Pasqua perché ricorda la vita nuova: il guscio chiuso che si apre. Nell’Europa medievale si regalavano uova sode e dipinte, e quelle di cioccolato comparvero solo nell’Ottocento, in Francia e in Germania. Le mandorle di Pasqua, dolci e ricoperte di zucchero, sono una delle usanze più antiche della stagione e rendono omaggio a quell’uovo. A Ponta Delgada, alle Azzorre, si fanno ancora a mano in paioli di rame, per circa dieci ore. Fygmo II giura di non averne assaggiata nessuna.' },
    { id: 'janeiras', manual: true, titulo: 'Le Janeiras e l’Epifania', texto: 'Le Janeiras si cantano all’inizio dell’anno: un gruppo va di porta in porta, canta ai vicini e augura loro un buon anno nuovo, e chi apre la porta di solito offre loro qualcosa. Si cantano soprattutto tra Capodanno e l’Epifania, il 6 gennaio, il giorno che ricorda la visita dei Re Magi a Gesù Bambino. È anche fino all’Epifania che si mangia il Bolo-Rei. Chizo accompagna il canto a modo suo.' },
    { id: 'santosPopulares', manual: true, titulo: 'I Santos Populares', texto: 'I Santos Populares sono le feste di giugno: Sant’Antonio il 13, San Giovanni il 24 e San Pietro il 29. A Sant’Antonio ci sono marchas, vasetti di Manjerico con una quartina e sardine arrostite; a San Giovanni si accendono falò e si fanno arraial. Fygmo e Fygmo II giurano di andarci solo per le sardine.' }
  ],
  uk: [
    { id: 'origem', titulo: 'Походження Moscatel', texto: 'Кажуть, що слава Moscatel de Setúbal сягає XIV століття, коли англійський король Річард II часто його купував, але точне походження цього вина досі не розгадане.' },
    { id: 'terroir', titulo: 'Земля Arrábida', texto: 'Багато виноградників Moscatel de Setúbal ростуть на пагорбах із глини й вапняку, у Serra da Arrábida, біля Azeitão.' },
    { id: 'secagem', titulo: 'Moscatel, що повертався', texto: 'Колись бочки з Moscatel пливли кораблями до далеких країв і поверталися. Подорож між сонцем і хитавицею моря робила вино кращим: так народився Torna-Viagem.' },
    { id: 'estagio', titulo: 'Витримка в дубових бочках', texto: 'Секрет доброго Moscatel — терпіння: вино роками спочиває в дубових бочках і з віком набуває нот меду, сухофруктів і родзинок.' },
    { id: 'reconhecimento', titulo: 'Серед великих кріплених вин Португалії', texto: 'Moscatel de Setúbal належить до великих кріплених вин Португалії, поряд із Porto, Madeira та Carcavelos.' },
    { id: 'protecao', titulo: 'Дбати про виноградник щодня', texto: 'Старі виноградарі вчать: берегти виноградник так само важливо, як збирати врожай, — без щоденної турботи навіть найкраща земля не дасть доброго вина.' },
    { id: 'vindima', meses: [9, 10], titulo: 'Збір винограду', texto: 'Під час збору винограду грона Moscatel зрізають, коли вони саме дозріли. Дехто досі зрізає їх по одному, вручну, а дехто користується машинами.' },
    { id: 'poda', imagem: 'assets/ecras/inverno_poda_2.jpg', meses: [11, 12, 1, 2, 3], titulo: 'Обрізка виноградника', texto: 'Узимку, коли лоза спочиває, її обрізають: зайві пагони видаляють, щоб сила рослини пішла в грона, які народяться наступного сезону.' },
    { id: 'aguardente', titulo: 'Винний спирт', texto: 'Moscatel укріплюють, додаючи винний спирт до сусла, що бродить. Алкоголь зупиняє бродіння й зберігає природний цукор винограду, і вино має свою характерну солодкість.' },
    { id: 'regiao', titulo: 'Демаркований регіон Setúbal', texto: 'Демаркація Moscatel de Setúbal почалася 1907 року, і це одне з найстаріших найменувань за походженням у Португалії.' },
    { id: 'vindimasMaisCedo', titulo: 'Збір винограду дедалі раніше', texto: 'У Португалії збір винограду традиційно тривав із вересня до середини жовтня. Останніми роками в багатьох регіонах він починається раніше, іноді вже в серпні: спека й посуха пришвидшують дозрівання винограду. У 2026 році в Douro збір почався приблизно на тиждень раніше, ніж попереднього року.' },
    { id: 'repousoInverno', estacao: 'inverno', titulo: 'Спочинок лози', texto: 'Узимку лоза стоїть без листя й відпочиває. Саме в цей час спокою її обрізають.' },
    { id: 'choroVideira', estacao: 'primavera', titulo: 'Плач лози', texto: 'Наприкінці зими або на початку весни, після обрізки, лоза «плаче»: зі зрізів скрапує сік. Це знак, що вона прокинулася після спочинку.' },
    { id: 'floracao', estacao: 'primavera', titulo: 'Цвітіння', texto: 'У травні й червні лоза цвіте приблизно десять днів. З кожної квітки, що зав’язалася, виростає ягода винограду.' },
    { id: 'pintor', estacao: 'verao', titulo: 'Pintor', texto: 'У липні й серпні з’являється «pintor»: виноград починає дозрівати. У білих сортів, як-от Moscatel Graúdo, шкірка стає напівпрозорою.' },
    { id: 'epocaVindima', estacao: 'outono', titulo: 'Пора збору винограду', texto: 'Це збір винограду, коли ягоди саме набрали солодкості. На півострові Setúbal Moscatel збирають переважно у вересні.' },
    { id: 'quedaFolha', estacao: 'outono', titulo: 'Опадання листя', texto: 'У листопаді листя жовтіє й опадає, а лоза готується до спочинку.' },
    { id: 'bagacoAlambique', manual: true, titulo: 'Вичавки й Аламбік', texto: 'Після пресування винограду лишаються вичавки: шкірки й кісточки. У традиційній quinta вичавки йдуть в Аламбік, і з них переганяють виноградну горілку. Ніщо не марнується.' },
    { id: 'aguardenteAdega', manual: true, titulo: 'Спирт', texto: 'У Moscatel de Setúbal до сусла на початку бродіння додають винний спирт (із вина, а не з вичавок). Алкоголь зупиняє бродіння: вино зберігає частину цукру й стає солодким і міцнішим.' },
    { id: 'curtimenta', manual: true, titulo: 'Curtimenta', texto: 'Після укріплення Moscatel місяцями лишається в контакті зі шкірками винограду. Саме ця curtimenta дає йому насичений аромат.' },
    { id: 'lendaSaoMartinho', manual: true, imagem: 'assets/ecras/sao_martinho_lenda.jpg', titulo: 'Легенда про святого Мартина', texto: 'Розповідають, що Мартин, римський воїн, їхав у день лютого холоду й побачив при дорозі бідняка, який тремтів. Не вагаючись, він розрізав мечем свій плащ навпіл і віддав йому половину. Тієї ночі, каже легенда, погода змінилася: повернулося сонце, і на якийсь час потеплішало — це так зване «літо святого Мартина». YoshiCat любить думати, що десь у тому розрізаному плащі ще знайшлося місце для печеного каштана.' },
    { id: 'jeropiga', manual: true, titulo: 'Jeropiga', texto: 'Jeropiga — солодкий напій: до виноградного сусла на початку бродіння додають спирт, і бродіння зупиняється. Вона типова для осені й супроводжує печені каштани в День святого Мартина.' },
    { id: 'mildio', imagem: 'assets/ecras/doencas_e_pragas.jpg', manual: true, titulo: 'Мілдью', texto: 'Мілдью — хвороба виноградника, яку спричиняє гриб. Цей гриб любить вологу й лишає на листі жовті «олійні» плями. Тому добра звичка — оглядати виноградник після дощу чи туману, а провітрювання допомагає.' },
    { id: 'oidio', manual: true, titulo: 'Оїдіум', texto: 'Оїдіум — ще одна хвороба виноградника, яку спричиняє гриб. Він лишає білий «пил» на листі й гронах і з’являється в суху й теплу погоду. Ранній огляд виноградника допомагає його розпізнати.' },
    { id: 'eutipiose', manual: true, titulo: 'Евтипоз', texto: 'Евтипоз — хвороба деревини: він уражає стовбури й рукави лози. Тому той, хто стежить за виноградником, оглядає всю лозу, а не лише листя.' },
    { id: 'magusto', manual: true, imagem: 'assets/ecras/enciclopedia_magusto.jpg', titulo: 'Magusto', texto: 'Magusto — свято печених каштанів, яке відзначають близько Дня святого Мартина, 11 листопада. Родини збираються біля вогнища, печуть каштани й куштують молоде вино — і навіть свині Fygmo і Fygmo II не можуть устояти перед цим запахом.' },
    { id: 'consoada', manual: true, titulo: 'Consoada', texto: 'Consoada — вечеря 24 грудня, коли родина збирається за столом. Назва походить від латинського consolata, «утішена». Найтиповіша страва — варена тріска з картоплею й капустою (у деяких місцевостях Півночі — восьминіг), а на десерт — rabanadas, filhós і aletria. Потім дехто йде на Опівнічну месу. Chizo вмощується під столом і чекає, що впаде.' },
    { id: 'boloRei', manual: true, titulo: 'Bolo-Rei', texto: 'Bolo-Rei — солодкий круглий пиріг, повний зацукрованих фруктів і сухофруктів, який їдять від Різдва до Дня Трьох Царів, 6 січня. Він прийшов до Португалії в XIX столітті з Франції, а запровадила його Confeitaria Nacional у Лісабоні. За традицією в ньому ховали біб: хто його знаходив, платив за наступний пиріг. Келих Moscatel de Setúbal, солодкого, з нотами меду й сушеного абрикоса, зазвичай супроводжує різдвяні десерти.' },
    { id: 'entrudo', manual: true, titulo: 'Entrudo і Карнавал', texto: 'Карнавал — свято просто перед Великим постом, тому він завжди припадає на вівторок, за 47 днів до Великодня. У Португалії його називали Entrudo, що означає «вхід» у Великий піст, і згадки про нього є вже в XIII столітті. Колись гралися водою, борошном і яйцями. На півострові Setúbal, у Sesimbra, Карнавал закінчується «похороном тріски», Enterro do Bacalhau. Хто не перевдягається, то це Chizo: він погоджується лише на бантик.' },
    { id: 'caretos', manual: true, titulo: 'Caretos із Podence', texto: 'У Podence, у Trás-os-Montes, на Entrudo caretos виходять на вулиці в костюмах із різнобарвної вовняної бахроми, у металевих масках і з дзвіночками на поясі. Вони бігають і скачуть селом і «обдзвонюють» кожного, кого спіймають. Це свято прощання із зимою, і 2019 року ЮНЕСКО визнала його нематеріальною культурною спадщиною людства. Маски Fygmo і Fygmo II — лише для жарту, і не завжди переконують.' },
    { id: 'folar', manual: true, titulo: 'Folar', texto: 'Folar — великодній хліб у Португалії й традиційний подарунок хрещених батьків хрещеникам. Він позначає достаток після Великого посту й різниться від краю до краю: у Trás-os-Montes він м’ясний, зі свининою, шинкою й ковбасами; в Olhão — солодкий, листковий, із корицею та лимоном; дехто додає варене яйце. Це символ дружби й примирення. Chizo завжди чекає на свій шматок.' },
    { id: 'ovosAmendoas', manual: true, titulo: 'Яйце й великодній мигдаль', texto: 'Яйце — символ Великодня, бо нагадує про нове життя: закриту шкаралупу, що розкривається. У середньовічній Європі дарували варені розмальовані яйця, а шоколадні з’явилися лише в XIX столітті, у Франції та Німеччині. Великодній мигдаль, солодкий і вкритий цукром, — один із найдавніших звичаїв цієї пори, і він вшановує те яйце. У Ponta Delgada, на Азорських островах, його й досі роблять уручну в мідних казанах, близько десяти годин. Fygmo II присягається, що не скуштував жодного.' },
    { id: 'janeiras', manual: true, titulo: 'Janeiras і День Трьох Царів', texto: 'Janeiras співають на початку року: гурт ходить від дверей до дверей, співає сусідам і бажає їм доброго нового року, а той, хто відчиняє, зазвичай щось їм дарує. Співають їх переважно між Новим роком і Днем Трьох Царів, 6 січня, — днем, що нагадує, як царі-волхви прийшли до Немовляти Ісуса. Саме до Дня Трьох Царів їдять і Bolo-Rei. Chizo підспівує по-своєму.' },
    { id: 'santosPopulares', manual: true, titulo: 'Santos Populares', texto: 'Santos Populares — червневі свята: святий Антоній 13-го, святий Іван 24-го і святий Петро 29-го. На святого Антонія бувають ходи, manjericos із чотиривіршем і печені сардини; на святого Івана розпалюють вогнища й влаштовують arraiais. Fygmo і Fygmo II присягаються, що ходять лише заради сардин.' }
  ],
  ind: [
    { id: 'origem', titulo: 'Asal-Usul Moscatel', texto: 'Konon ketenaran Moscatel de Setúbal berasal dari abad XIV, ketika Raja Richard II dari Inggris sering mengimpornya, tetapi asal-usul pasti anggur ini masih menjadi teka-teki.' },
    { id: 'terroir', titulo: 'Tanah Arrábida', texto: 'Banyak kebun anggur Moscatel de Setúbal tumbuh di bukit-bukit tanah liat dan batu kapur, di Serra da Arrábida, dekat Azeitão.' },
    { id: 'secagem', titulo: 'Moscatel yang Pulang Kembali', texto: 'Dulu, tong-tong Moscatel dibawa kapal ke negeri-negeri jauh lalu kembali. Perjalanan itu, di antara terik matahari dan goyangan laut, membuat anggurnya lebih baik: dari situlah lahir Torna-Viagem.' },
    { id: 'estagio', titulo: 'Penyimpanan dalam Tong Kayu Ek', texto: 'Rahasia Moscatel yang baik ada pada kesabaran: anggurnya beristirahat di dalam tong kayu ek selama bertahun-tahun, dan seiring menua muncul rasa madu, buah kering, dan kismis.' },
    { id: 'reconhecimento', titulo: 'Di Antara Anggur Diperkuat Terbesar Portugal', texto: 'Moscatel de Setúbal termasuk anggur diperkuat terbesar di Portugal, bersama Porto, Madeira, dan Carcavelos.' },
    { id: 'protecao', titulo: 'Merawat Kebun Anggur Setiap Hari', texto: 'Kamu belajar dari para petani anggur zaman dulu bahwa melindungi kebun anggur sama pentingnya dengan memanennya — tanpa perawatan setiap hari, tanah terbaik pun tidak memberi anggur yang baik.' },
    { id: 'vindima', meses: [9, 10], titulo: 'Panen Anggur', texto: 'Saat panen anggur, tandan-tandan Moscatel dipetik ketika matangnya pas. Ada yang masih memotongnya satu per satu, dengan tangan, dan ada yang memakai mesin.' },
    { id: 'poda', imagem: 'assets/ecras/inverno_poda_2.jpg', meses: [11, 12, 1, 2, 3], titulo: 'Pemangkasan Kebun Anggur', texto: 'Di musim dingin, saat pohon anggur beristirahat, dilakukan pemangkasan: ranting yang berlebih dipotong supaya kekuatan tanaman terpusat pada tandan-tandan yang akan tumbuh di musim berikutnya.' },
    { id: 'aguardente', titulo: 'Brendi Anggur', texto: 'Moscatel diperkuat dengan menambahkan brendi anggur ke sari anggur yang sedang berfermentasi. Alkoholnya menghentikan proses itu dan menjaga gula alami buah anggur, sehingga anggurnya punya rasa manis yang khas.' },
    { id: 'regiao', titulo: 'Kawasan Bertanda Setúbal', texto: 'Penetapan batas kawasan Moscatel de Setúbal dimulai pada 1907 dan termasuk salah satu denominasi asal tertua di Portugal.' },
    { id: 'vindimasMaisCedo', titulo: 'Panen anggur makin awal', texto: 'Di Portugal, panen anggur dulunya berlangsung dari September sampai pertengahan Oktober. Dalam beberapa tahun terakhir, di berbagai daerah, panen mulai lebih awal, kadang sudah pada bulan Agustus, karena panas dan kekeringan mempercepat matangnya buah anggur. Pada 2026, di Douro, panen anggur maju sekitar seminggu dibandingkan tahun sebelumnya.' },
    { id: 'repousoInverno', estacao: 'inverno', titulo: 'Istirahat Pohon Anggur', texto: 'Di musim dingin pohon anggur tidak berdaun dan beristirahat. Pada masa istirahat inilah pemangkasan dilakukan.' },
    { id: 'choroVideira', estacao: 'primavera', titulo: 'Tangisan Pohon Anggur', texto: 'Di akhir musim dingin atau awal musim semi, setelah pemangkasan, pohon anggur «menangis»: tetes-tetes getah menetes dari bekas potongan. Itu tanda bahwa ia sudah bangun dari istirahatnya.' },
    { id: 'floracao', estacao: 'primavera', titulo: 'Musim Berbunga', texto: 'Pada Mei dan Juni pohon anggur berbunga, selama sekitar sepuluh hari. Dari setiap bunga yang jadi, tumbuh sebutir buah anggur.' },
    { id: 'pintor', estacao: 'verao', titulo: 'Pintor', texto: 'Pada Juli dan Agustus muncul «pintor»: buah anggur mulai matang. Pada varietas putih, seperti Moscatel Graúdo, kulit buahnya menjadi tembus cahaya.' },
    { id: 'epocaVindima', estacao: 'outono', titulo: 'Musim Panen Anggur', texto: 'Inilah saat buah anggur dipanen, ketika manisnya sudah pas. Di Semenanjung Setúbal, Moscatel terutama dipanen pada bulan September.' },
    { id: 'quedaFolha', estacao: 'outono', titulo: 'Daun Berguguran', texto: 'Pada November daun-daun menguning dan gugur, dan pohon anggur bersiap untuk beristirahat.' },
    { id: 'bagacoAlambique', manual: true, titulo: 'Ampas Anggur dan Alat Suling', texto: 'Setelah buah anggur dipres, yang tersisa adalah ampas anggur: kulit dan bijinya. Di sebuah quinta tradisional, ampas anggur dibawa ke alat suling dan disuling menjadi brendi ampas. Tidak ada yang terbuang.' },
    { id: 'aguardenteAdega', manual: true, titulo: 'Brendi', texto: 'Pada Moscatel de Setúbal, brendi anggur (dari anggur, bukan dari ampas) ditambahkan ke sari anggur di awal fermentasi. Alkoholnya menghentikan fermentasi: anggurnya menyimpan sebagian gula dan menjadi manis dan lebih kuat.' },
    { id: 'curtimenta', manual: true, titulo: 'Curtimenta', texto: 'Setelah diperkuat, Moscatel dibiarkan bersentuhan dengan kulit buah anggur selama berbulan-bulan. Curtimenta inilah yang memberinya aroma yang kuat.' },
    { id: 'lendaSaoMartinho', manual: true, imagem: 'assets/ecras/sao_martinho_lenda.jpg', titulo: 'Legenda Santo Martinus', texto: 'Konon Martinus, seorang prajurit Romawi, sedang bepergian pada hari yang dingin menusuk ketika ia bertemu seorang miskin yang menggigil di pinggir jalan. Tanpa ragu, ia memotong jubahnya menjadi dua dengan pedang dan memberikan separuhnya. Malam itu, kata legenda, cuacanya berubah: matahari kembali dan hari-hari menghangat untuk sementara — itulah yang disebut "musim panas Santo Martinus". YoshiCat suka membayangkan bahwa, di suatu tempat di jubah yang terpotong itu, masih ada ruang untuk sebutir kastanye panggang.' },
    { id: 'jeropiga', manual: true, titulo: 'Jeropiga', texto: 'Jeropiga adalah minuman manis: brendi ditambahkan ke sari anggur di awal fermentasi, sehingga fermentasinya berhenti. Minuman ini khas musim gugur dan menemani kastanye panggang pada Hari Santo Martinus.' },
    { id: 'mildio', imagem: 'assets/ecras/doencas_e_pragas.jpg', manual: true, titulo: 'Embun Tepung Palsu', texto: 'Embun tepung palsu adalah penyakit kebun anggur yang disebabkan oleh jamur. Penyakit ini suka lembap dan meninggalkan bercak kuning «berminyak» di daun. Karena itu, sebaiknya kebun anggur diawasi setelah hujan atau kabut, dan membiarkan udara mengalir di sela tanaman juga membantu.' },
    { id: 'oidio', manual: true, titulo: 'Embun Tepung', texto: 'Embun tepung adalah penyakit kebun anggur lain yang disebabkan oleh jamur. Penyakit ini meninggalkan «bubuk» putih di daun dan tandan, dan muncul saat cuaca kering dan panas. Mengawasi kebun anggur sejak dini membantu mengenalinya.' },
    { id: 'eutipiose', manual: true, titulo: 'Eutipiosis', texto: 'Eutipiosis adalah penyakit pada kayu: menyerang batang dan cabang-cabang pohon anggur. Karena itu, siapa pun yang mengawasi kebun anggur memeriksa seluruh pohon anggur, bukan hanya daunnya.' },
    { id: 'magusto', manual: true, imagem: 'assets/ecras/enciclopedia_magusto.jpg', titulo: 'Magusto', texto: 'Magusto adalah pesta kastanye panggang, yang dirayakan sekitar Hari Santo Martinus, pada 11 November. Keluarga-keluarga berkumpul di sekeliling api unggun untuk memanggang kastanye dan mencicipi anggur baru — dan babi-babi Fygmo dan Fygmo II pun tidak tahan dengan aromanya.' },
    { id: 'consoada', manual: true, titulo: 'Consoada', texto: 'Consoada adalah makan malam pada malam 24 Desember, saat keluarga berkumpul di meja. Namanya berasal dari bahasa Latin consolata, «yang dihibur». Hidangan yang paling khas adalah ikan kod asin rebus dengan kentang dan kubis (di beberapa daerah di Utara, gurita), dan hidangan penutupnya rabanadas, filhós, dan aletria. Setelah itu, ada yang pergi ke Misa Tengah Malam. Chizo bersiap di bawah meja, menunggu apa pun yang jatuh.' },
    { id: 'boloRei', manual: true, titulo: 'Bolo-Rei', texto: 'Bolo-Rei adalah kue manis yang bundar, penuh buah manisan dan kacang-kacangan, yang dimakan dari Natal sampai Hari Raya Tiga Raja, pada 6 Januari. Kue ini tiba di Portugal pada abad XIX, dari Prancis, dan Confeitaria Nacional, di Lisboa, yang memperkenalkannya. Dulu di dalamnya disembunyikan sebutir kacang fava: siapa yang menemukannya membayar kue berikutnya. Segelas kecil Moscatel de Setúbal, yang manis dengan rasa madu dan aprikot kering, biasanya menemani hidangan penutup Natal.' },
    { id: 'entrudo', manual: true, titulo: 'Entrudo dan Karnaval', texto: 'Karnaval adalah pesta yang datang tepat sebelum masa Prapaskah, sehingga selalu jatuh pada hari Selasa, 47 hari sebelum Paskah. Di Portugal namanya dulu Entrudo, yang berarti «masuk» ke masa Prapaskah, dan sudah disebut-sebut sejak abad XIII. Dulu orang bermain-main dengan air, tepung, dan telur. Di Semenanjung Setúbal, di Sesimbra, Karnaval ditutup dengan Enterro do Bacalhau. Yang tidak mau memakai kostum adalah Chizo, yang hanya mau memakai pita.' },
    { id: 'caretos', manual: true, titulo: 'Caretos dari Podence', texto: 'Di Podence, di Trás-os-Montes, para careto turun ke jalan saat Entrudo dengan pakaian berumbai wol warna-warni, topeng logam, dan lonceng sapi di pinggang. Mereka berlari dan melompat di seluruh desa dan «menggoyangkan lonceng» pada siapa pun yang mereka tangkap. Ini pesta perpisahan dengan musim dingin, dan UNESCO mengakuinya sebagai Warisan Budaya Takbenda Kemanusiaan pada 2019. Topeng Fygmo dan Fygmo II cuma main-main, dan tidak selalu meyakinkan.' },
    { id: 'folar', manual: true, titulo: 'Folar', texto: 'Folar adalah roti Paskah di Portugal dan hadiah tradisional dari para wali baptis kepada anak baptis mereka. Roti ini menandai kelimpahan setelah puasa Prapaskah dan berbeda dari satu daerah ke daerah lain: di Trás-os-Montes berisi daging, dengan babi, ham, dan sosis; di Olhão manis, berlapis-lapis, dengan kayu manis dan lemon; ada juga yang menambahkan telur rebus. Folar adalah lambang persahabatan dan perdamaian. Chizo selalu menunggu bagiannya.' },
    { id: 'ovosAmendoas', manual: true, titulo: 'Telur dan Almond', texto: 'Telur adalah lambang Paskah karena mengingatkan pada kehidupan baru: cangkang tertutup yang membuka. Di Eropa abad pertengahan orang saling memberi telur rebus yang dicat, dan telur cokelat baru muncul pada abad XIX, di Prancis dan Jerman. Almond Paskah, manis dan berlapis gula, adalah salah satu kebiasaan tertua di masa itu dan menghormati telur tersebut. Di Ponta Delgada, di Azores, almond ini masih dibuat dengan tangan di panci tembaga, selama sekitar sepuluh jam. Fygmo II bersumpah tidak mencicipi satu pun.' },
    { id: 'janeiras', manual: true, titulo: 'Janeiras dan Hari Raya Tiga Raja', texto: 'Janeiras dinyanyikan di awal tahun: sekelompok orang pergi dari pintu ke pintu, bernyanyi untuk para tetangga dan mengucapkan selamat tahun baru, dan yang membuka pintu biasanya memberi mereka sesuatu. Janeiras terutama dinyanyikan antara Tahun Baru dan Hari Raya Tiga Raja, pada 6 Januari, hari yang mengenang kunjungan Tiga Raja kepada Kanak-Kanak Yesus. Sampai Hari Raya Tiga Raja juga orang makan Bolo-Rei. Chizo ikut bernyanyi dengan caranya sendiri.' },
    { id: 'santosPopulares', manual: true, titulo: 'Santos Populares', texto: 'Santos Populares adalah pesta-pesta bulan Juni: Santo Antonius pada 13, Santo Yohanes pada 24, dan Santo Petrus pada 29. Pada hari Santo Antonius ada pawai marchas, pot manjerico dengan pantun, dan sarden panggang; pada hari Santo Yohanes api unggun dinyalakan dan Arraial diadakan. Fygmo dan Fygmo II bersumpah mereka datang cuma untuk sardennya.' }
  ],
  ar: [
    { id: 'origem', titulo: 'أصول الموسكاتيل', texto: 'يقال إن شهرة موسكاتيل سيتوبال تعود إلى القرن XIV، حين كان ملك إنجلترا ريتشارد الثاني يستورده كثيرا، لكن الأصل الدقيق لهذا النبيذ ما زال لغزا.' },
    { id: 'terroir', titulo: 'أرض أرابيدا', texto: 'كثير من كروم موسكاتيل سيتوبال تنمو على تلال من الطين والحجر الجيري، في جبل أرابيدا، قرب أزيتاو.' },
    { id: 'secagem', titulo: 'الموسكاتيل الذي كان يعود', texto: 'في الماضي كانت براميل الموسكاتيل تسافر بالسفينة إلى بلاد بعيدة ثم تعود. وكانت الرحلة، بين الشمس وتمايل البحر، تحسن النبيذ: هكذا ولد تورنا فياجيم.' },
    { id: 'estagio', titulo: 'التعتيق في براميل البلوط', texto: 'سر الموسكاتيل الجيد هو الصبر: يرتاح النبيذ في براميل البلوط سنوات، ومع تقدمه في العمر يكتسب نكهات العسل والمكسرات والزبيب.' },
    { id: 'reconhecimento', titulo: 'بين كبار النبيذ المدعم في البرتغال', texto: 'يعد موسكاتيل سيتوبال من كبار أنواع النبيذ المدعم في البرتغال، إلى جانب بورتو وماديرا وكاركافيلوش.' },
    { id: 'protecao', titulo: 'العناية بالكرم كل يوم', texto: 'تعلمت من مزارعي الكرم القدامى أن حماية الكرم مهمة مثل قطافه — فبلا عناية يومية لا تعطي حتى أفضل أرض نبيذا جيدا.' },
    { id: 'vindima', meses: [9, 10], titulo: 'القطاف', texto: 'في القطاف تقطف عناقيد الموسكاتيل حين تبلغ النضج المناسب. هناك من ما زال يقطعها واحدا واحدا باليد، وهناك من يستعمل الآلات.' },
    { id: 'poda', imagem: 'assets/ecras/inverno_poda_2.jpg', meses: [11, 12, 1, 2, 3], titulo: 'تقليم الكرم', texto: 'في الشتاء، والكرمة في راحة، يجري التقليم: تقطع الأغصان الزائدة لتتركز قوة النبتة في العناقيد التي ستولد في الموسم التالي.' },
    { id: 'aguardente', titulo: 'عرق النبيذ', texto: 'يدعم الموسكاتيل بإضافة عرق النبيذ إلى العصير وهو يتخمر. يوقف الكحول التخمر ويحفظ سكر العنب الطبيعي، فيعطي النبيذ حلاوته المميزة.' },
    { id: 'regiao', titulo: 'منطقة سيتوبال المحددة', texto: 'بدأ تحديد منطقة موسكاتيل سيتوبال سنة 1907، وهي من أقدم تسميات المنشأ في البرتغال.' },
    { id: 'vindimasMaisCedo', titulo: 'قطاف يبكر أكثر فأكثر', texto: 'في البرتغال كان القطاف تقليديا من سبتمبر إلى منتصف أكتوبر. وفي السنوات الأخيرة، وفي مناطق عدة، صار يبدأ أبكر، أحيانا منذ أغسطس، لأن الحر والجفاف يسرعان نضج العنب. وفي 2026، في دورو، تقدم القطاف نحو أسبوع عن السنة السابقة.' },
    { id: 'repousoInverno', estacao: 'inverno', titulo: 'راحة الكرمة', texto: 'في الشتاء تكون الكرمة بلا أوراق وترتاح. وفي مرحلة الراحة هذه يجري التقليم.' },
    { id: 'choroVideira', estacao: 'primavera', titulo: 'بكاء الكرمة', texto: 'في آخر الشتاء أو أول الربيع، بعد التقليم، «تبكي» الكرمة: تقطر قطرات من النسغ من أماكن القطع. إنها علامة على أنها استيقظت من راحتها.' },
    { id: 'floracao', estacao: 'primavera', titulo: 'الإزهار', texto: 'في مايو ويونيو تزهر الكرمة نحو عشرة أيام. ومن كل زهرة تعقد تولد حبة عنب.' },
    { id: 'pintor', estacao: 'verao', titulo: 'بينتور', texto: 'في يوليو وأغسطس يظهر «البينتور»: يبدأ العنب في النضج. وفي الأصناف البيضاء، مثل موسكاتيل غراودو، تصير القشرة شبه شفافة.' },
    { id: 'epocaVindima', estacao: 'outono', titulo: 'موسم القطاف', texto: 'إنه جني العنب حين تكتمل حلاوته. وفي شبه جزيرة سيتوبال يقطف الموسكاتيل غالبا في سبتمبر.' },
    { id: 'quedaFolha', estacao: 'outono', titulo: 'تساقط الأوراق', texto: 'في نوفمبر تصفر الأوراق وتسقط، وتستعد الكرمة للراحة.' },
    { id: 'bagacoAlambique', manual: true, titulo: 'التفل والإنبيق', texto: 'بعد عصر العنب يبقى التفل: القشور والبذور. وفي مزرعة تقليدية يذهب التفل إلى الإنبيق ويقطر عرق تفل. لا يضيع شيء.' },
    { id: 'aguardenteAdega', manual: true, titulo: 'العرق', texto: 'في موسكاتيل سيتوبال يضاف عرق النبيذ (من النبيذ لا من التفل) إلى العصير في بداية التخمر. فيوقفه الكحول: يحتفظ النبيذ بجزء من السكر ويصير حلوا وأقوى.' },
    { id: 'curtimenta', manual: true, titulo: 'كورتيمينتا', texto: 'بعد التدعيم يبقى الموسكاتيل ملامسا لقشور العنب شهورا. وهذه الكورتيمينتا هي التي تعطيه رائحته القوية.' },
    { id: 'lendaSaoMartinho', manual: true, imagem: 'assets/ecras/sao_martinho_lenda.jpg', titulo: 'أسطورة ساو مارتينيو', texto: 'يروى أن مارتينيو، وهو جندي روماني، كان مسافرا في يوم شديد البرد حين وجد فقيرا يرتجف على جانب الطريق. ودون تردد قطع عباءته نصفين بسيفه وأعطاه نصفها. وفي تلك الليلة، كما تقول الأسطورة، تغير الطقس: عادت الشمس ودفئت الأيام بعض الوقت — وهذا ما يسمى "صيف ساو مارتينيو". ويحب YoshiCat أن يتخيل أنه كان في مكان ما من تلك العباءة المقطوعة متسع لحبة كستناء مشوية.' },
    { id: 'jeropiga', manual: true, titulo: 'جيروبيغا', texto: 'الجيروبيغا مشروب حلو: يضاف العرق إلى عصير العنب في بداية التخمر، فيتوقف. وهي من مشروبات الخريف، وترافق الكستناء المشوية في عيد ساو مارتينيو.' },
    { id: 'mildio', imagem: 'assets/ecras/doencas_e_pragas.jpg', manual: true, titulo: 'البياض الزغبي', texto: 'البياض الزغبي مرض يصيب الكرم ويسببه فطر. يحب الرطوبة ويترك على الأوراق بقعا صفراء «زيتية». لذلك من العادات الجيدة مراقبة الكرم بعد المطر أو الضباب، والتهوية تساعد.' },
    { id: 'oidio', manual: true, titulo: 'البياض الدقيقي', texto: 'البياض الدقيقي مرض آخر يصيب الكرم ويسببه فطر. يترك «مسحوقا» أبيض على الأوراق والعناقيد، ويظهر في الطقس الجاف والحار. ومراقبة الكرم مبكرا تساعد على التعرف إليه.' },
    { id: 'eutipiose', manual: true, titulo: 'مرض الأوتيبيوز', texto: 'الأوتيبيوز مرض يصيب الخشب: يهاجم جذوع الكرمة وأذرعها. لذلك من يراقب الكرم ينظر إلى الكرمة كلها، لا إلى الأوراق فقط.' },
    { id: 'magusto', manual: true, imagem: 'assets/ecras/enciclopedia_magusto.jpg', titulo: 'ماغوشتو', texto: 'الماغوشتو عيد الكستناء المشوية، ويحتفل به قرابة ساو مارتينيو، في 11 نوفمبر. تجتمع العائلات حول النار لشي الكستناء وتذوق النبيذ الجديد — وحتى الخنزيران Fygmo وFygmo II لا يقاومان الرائحة.' },
    { id: 'consoada', manual: true, titulo: 'كونسوادا', texto: 'الكونسوادا هي عشاء ليلة 24 ديسمبر، حين تجتمع العائلة حول المائدة. والاسم من اللاتينية consolata، أي «المواساة». وأشهر طبق فيها البكالاو المسلوق مع البطاطا والكرنب (وفي بعض مناطق الشمال الأخطبوط)، والحلويات هي الرابانادا والفيليوش والأليتريا. وبعدها يذهب بعض الناس إلى قداس منتصف الليل. ويستقر Chizo تحت المائدة منتظرا ما يسقط.' },
    { id: 'boloRei', manual: true, titulo: 'بولو ري', texto: 'البولو ري كعكة حلوة مستديرة، مليئة بالفواكه المسكرة والمكسرات، تؤكل من عيد الميلاد إلى عيد الملوك، في 6 يناير. وصلت إلى البرتغال في القرن XIX قادمة من فرنسا، وأدخلتها حلوانية كونفيتاريا ناسيونال في لشبونة. وكانت تقليديا تخفي حبة فول: من يجدها يدفع ثمن الكعكة التالية. وكأس صغيرة من موسكاتيل سيتوبال، الحلو بنكهات العسل والمشمش المجفف، ترافق عادة حلويات عيد الميلاد.' },
    { id: 'entrudo', manual: true, titulo: 'إنترودو والكرنفال', texto: 'الكرنفال عيد يأتي قبل الصوم الكبير مباشرة، لذلك يقع دائما يوم ثلاثاء، 47 يوما قبل عيد الفصح. وكان اسمه في البرتغال إنترودو، أي «الدخول» في الصوم الكبير، وكان يذكر منذ القرن XIII. وفي الماضي كان الناس يلعبون بالماء والطحين والبيض. وفي شبه جزيرة سيتوبال، في سيزيمبرا، يختتم الكرنفال بإنتيرو دو باكالياو (دفن البكالاو). أما من لا يتنكر فهو Chizo، الذي لا يقبل إلا شريطة.' },
    { id: 'caretos', manual: true, titulo: 'كاريتوش بودينسي', texto: 'في بودينسي، في ترازوش مونتيش، يخرج الكاريتوش إلى الشوارع في إنترودو بأزياء من أهداب الصوف الملونة وأقنعة معدنية وأجراس معلقة على الخصر. يركضون ويقفزون في القرية و«يقرعون الأجراس» على من يمسكون به. إنه عيد لتوديع الشتاء، واعترفت به اليونسكو تراثا ثقافيا غير مادي للبشرية سنة 2019. أما أقنعة Fygmo وFygmo II فهي للمزاح فقط، ولا تقنع دائما.' },
    { id: 'folar', manual: true, titulo: 'فولار', texto: 'الفولار خبز عيد الفصح في البرتغال، والهدية التقليدية من العرابين إلى أبناء المعمودية. يرمز إلى الوفرة بعد صيام الصوم الكبير، ويختلف من منطقة إلى أخرى: في ترازوش مونتيش يكون باللحم، بلحم الخنزير واللحم المقدد والنقانق؛ وفي أولياو يكون حلوا، من طبقات، بالقرفة والليمون؛ وبعضهم يضيف إليه بيضة مسلوقة. وهو رمز للصداقة والمصالحة. وChizo ينتظر دائما شريحته.' },
    { id: 'ovosAmendoas', manual: true, titulo: 'البيضة وحلوى اللوز', texto: 'البيضة رمز عيد الفصح لأنها تذكر بالحياة الجديدة: القشرة المغلقة التي تنفتح. وفي أوروبا في القرون الوسطى كان الناس يتهادون البيض المسلوق والملون، ولم يظهر بيض الشوكولاتة إلا في القرن XIX، في فرنسا وألمانيا. وحلوى اللوز في عيد الفصح، المغطاة بالسكر، من أقدم عادات هذا الموسم وهي تكريم لتلك البيضة. وفي بونتا ديلغادا، في جزر الأزور، ما زالت تصنع باليد في قدور من النحاس نحو عشر ساعات. ويقسم Fygmo II أنه لم يتذوق منها شيئا.' },
    { id: 'janeiras', manual: true, titulo: 'جانيراس وعيد الملوك', texto: 'تغنى الجانيراس في بداية العام: تمضي مجموعة من باب إلى باب، تغني للجيران وتتمنى لهم عاما جديدا سعيدا، ومن يفتح الباب يقدم لهم عادة شيئا. وتغنى خصوصا بين رأس السنة وعيد الملوك، في 6 يناير، اليوم الذي يذكر بزيارة المجوس للطفل يسوع. وحتى عيد الملوك أيضا يؤكل البولو ري. ويرافق Chizo الغناء على طريقته.' },
    { id: 'santosPopulares', manual: true, titulo: 'أعياد القديسين الشعبية', texto: 'أعياد القديسين الشعبية هي أعياد يونيو: سانتو أنطونيو في 13، وساو جواو في 24، وساو بيدرو في 29. في عيد سانتو أنطونيو هناك المارشاش، والمانجيريكو مع الرباعية، والسردين المشوي؛ وفي عيد ساو جواو تشعل النيران وتقام الأرايال. ويقسم Fygmo وFygmo II أنهما لا يذهبان إلا من أجل السردين.' }
  ],
  ru: [
    { id: 'origem', titulo: 'Происхождение муската', texto: 'Говорят, что слава сетубальского муската восходит к XIV веку, когда английский король Ричард II часто его покупал, но точное происхождение этого вина до сих пор остаётся загадкой.' },
    { id: 'terroir', titulo: 'Земля Аррабиды', texto: 'Многие виноградники сетубальского муската растут на холмах из глины и известняка, в горах Аррабиды, недалеко от Азейтана.' },
    { id: 'secagem', titulo: 'Мускат, который возвращался', texto: 'Когда-то бочки с мускатом плыли на кораблях в далёкие страны и возвращались обратно. Путешествие под солнцем и на морских волнах делало вино лучше: так родилось вино, вернувшееся из плавания.' },
    { id: 'estagio', titulo: 'Выдержка в дубовых бочках', texto: 'Секрет хорошего муската в терпении: вино годами отдыхает в дубовых бочках и с возрастом приобретает ноты мёда, сухофруктов и изюма.' },
    { id: 'reconhecimento', titulo: 'Среди великих крепких вин Португалии', texto: 'Сетубальский мускат входит в число великих крепких вин Португалии, рядом с портвейном, мадерой и каркавелушем.' },
    { id: 'protecao', titulo: 'Заботиться о винограднике каждый день', texto: 'Старые виноградари учат: беречь виноградник так же важно, как собирать урожай — без ежедневной заботы даже лучшая земля не даст хорошего вина.' },
    { id: 'vindima', meses: [9, 10], titulo: 'Сбор винограда', texto: 'Во время сбора винограда грозди муската срезают, когда они созрели в самый раз. Кто-то до сих пор срезает их по одной, вручную, а кто-то пользуется машинами.' },
    { id: 'poda', imagem: 'assets/ecras/inverno_poda_2.jpg', meses: [11, 12, 1, 2, 3], titulo: 'Обрезка виноградника', texto: 'Зимой, когда лоза отдыхает, её обрезают: лишние побеги удаляют, чтобы сила растения ушла в грозди, которые родятся в следующем сезоне.' },
    { id: 'aguardente', titulo: 'Винный спирт', texto: 'Мускат крепят, добавляя винный спирт в бродящее сусло. Спирт останавливает брожение и сохраняет природный сахар винограда, и вино получает свою особую сладость.' },
    { id: 'regiao', titulo: 'Демаркированный регион Сетубал', texto: 'Демаркация сетубальского муската началась в 1907 году, и это одно из старейших наименований по происхождению в Португалии.' },
    { id: 'vindimasMaisCedo', titulo: 'Сбор винограда всё раньше', texto: 'В Португалии сбор винограда традиционно шёл с сентября до середины октября. В последние годы во многих регионах он начинается раньше, иногда уже в августе: жара и засуха ускоряют созревание винограда. В 2026 году в Дору сбор начался примерно на неделю раньше, чем в предыдущем году.' },
    { id: 'repousoInverno', estacao: 'inverno', titulo: 'Отдых лозы', texto: 'Зимой лоза стоит без листьев и отдыхает. Именно в это время покоя её обрезают.' },
    { id: 'choroVideira', estacao: 'primavera', titulo: 'Плач лозы', texto: 'В конце зимы или в начале весны, после обрезки, лоза «плачет»: из срезов капает сок. Это знак, что она проснулась после отдыха.' },
    { id: 'floracao', estacao: 'primavera', titulo: 'Цветение', texto: 'В мае и июне лоза цветёт примерно десять дней. Из каждого завязавшегося цветка вырастает ягода винограда.' },
    { id: 'pintor', estacao: 'verao', titulo: 'Пинтор', texto: 'В июле и августе наступает «пинтор»: виноград начинает созревать. У белых сортов, например у Муската Граудо, кожица становится полупрозрачной.' },
    { id: 'epocaVindima', estacao: 'outono', titulo: 'Пора сбора винограда', texto: 'Это сбор винограда, когда ягоды набрали нужную сладость. На полуострове Сетубал мускат собирают в основном в сентябре.' },
    { id: 'quedaFolha', estacao: 'outono', titulo: 'Листопад', texto: 'В ноябре листья желтеют и опадают, а лоза готовится к отдыху.' },
    { id: 'bagacoAlambique', manual: true, titulo: 'Выжимки и перегонный куб', texto: 'После отжима винограда остаются выжимки: кожица и косточки. В традиционной усадьбе выжимки отправляют в перегонный куб и перегоняют в виноградную водку. Ничего не пропадает.' },
    { id: 'aguardenteAdega', manual: true, titulo: 'Спирт', texto: 'В сетубальский мускат в начале брожения добавляют винный спирт (из вина, а не из выжимок). Спирт останавливает брожение: вино сохраняет часть сахара и становится сладким и более крепким.' },
    { id: 'curtimenta', manual: true, titulo: 'Куртимента', texto: 'После крепления мускат месяцами остаётся вместе с кожицей винограда. Именно эта куртимента даёт ему насыщенный аромат.' },
    { id: 'lendaSaoMartinho', manual: true, imagem: 'assets/ecras/sao_martinho_lenda.jpg', titulo: 'Легенда о святом Мартине', texto: 'Рассказывают, что Мартин, римский воин, ехал в день лютого холода и увидел у дороги дрожащего бедняка. Не раздумывая, он разрезал мечом свой плащ пополам и отдал ему половину. В ту ночь, говорит легенда, погода переменилась: вернулось солнце, и на какое-то время потеплело — это так называемое «лето святого Мартина». YoshiCat любит думать, что где-то в том разрезанном плаще нашлось место и для жареного каштана.' },
    { id: 'jeropiga', manual: true, titulo: 'Жеропига', texto: 'Жеропига: это сладкий напиток. В виноградное сусло в начале брожения добавляют спирт, и брожение останавливается. Жеропигу пьют осенью, с жареными каштанами, в День святого Мартина.' },
    { id: 'mildio', imagem: 'assets/ecras/doencas_e_pragas.jpg', manual: true, titulo: 'Милдью', texto: 'Милдью называют болезнь виноградника, которую вызывает гриб. Этот гриб любит влагу и оставляет на листьях жёлтые «масляные» пятна. Поэтому полезно осматривать виноградник после дождя или тумана, а проветривание помогает.' },
    { id: 'oidio', manual: true, titulo: 'Оидиум', texto: 'Оидиум: ещё одна болезнь виноградника, которую вызывает гриб. Он оставляет белую «пыль» на листьях и гроздьях и появляется в сухую и тёплую погоду. Ранний осмотр виноградника помогает его распознать.' },
    { id: 'eutipiose', manual: true, titulo: 'Эутипоз', texto: 'Эутипоз поражает древесину: штамбы и рукава лозы. Поэтому тот, кто следит за виноградником, осматривает всю лозу, а не только листья.' },
    { id: 'magusto', manual: true, imagem: 'assets/ecras/enciclopedia_magusto.jpg', titulo: 'Магушту', texto: 'Магушту называют праздник жареных каштанов, его отмечают около Дня святого Мартина, 11 ноября. Семьи собираются у костра, жарят каштаны и пробуют молодое вино — и даже свиньи Fygmo и Fygmo II не могут устоять перед этим запахом.' },
    { id: 'consoada', manual: true, titulo: 'Консоада', texto: 'Консоадой называют ужин вечером 24 декабря, когда вся семья собирается за столом. Название происходит от латинского consolata, «утешённая». Самое типичное блюдо: варёная треска с картофелем и капустой (в некоторых местах на Севере вместо неё осьминог), а на десерт рабанадаш, фильош и алетрия. Потом некоторые идут на Полуночную мессу. Chizo устраивается под столом и ждёт, что упадёт.' },
    { id: 'boloRei', manual: true, titulo: 'Болу-Рей', texto: 'Болу-Рей: сладкий круглый пирог, полный цукатов и орехов, который едят от Рождества до Дня волхвов, 6 января. Он пришёл в Португалию в XIX веке из Франции, а ввела его лиссабонская кондитерская Конфейтария Насьонал. По традиции в нём прятали боб: кто его находил, платил за следующий пирог. Бокал сетубальского муската, сладкого, с нотами мёда и сушёного абрикоса, обычно подают к рождественским десертам.' },
    { id: 'entrudo', manual: true, titulo: 'Энтруду и Карнавал', texto: 'Карнавал бывает прямо перед Великим постом, поэтому он всегда приходится на вторник, за 47 дней до Пасхи. В Португалии его называли Энтруду, что значит «вход» в Великий пост, и упоминания о нём есть уже в XIII веке. Когда-то играли с водой, мукой и яйцами. На полуострове Сетубал, в Сезимбре, Карнавал заканчивается Похоронами трески, Энтерру-ду-Бакальяу. Кто не наряжается, так это Chizo: он соглашается только на бантик.' },
    { id: 'caretos', manual: true, titulo: 'Каретуш из Поденсе', texto: 'В Поденсе, в Траз-уш-Монтеш, на Энтруду каретуш выходят на улицы в костюмах из разноцветной шерстяной бахромы, в металлических масках и с колокольчиками на поясе. Они бегают и скачут по деревне и «обзванивают» каждого, кого поймают. Это праздник прощания с зимой, и в 2019 году ЮНЕСКО признала его нематериальным культурным наследием человечества. Маски Fygmo и Fygmo II только для шутки и убеждают не всегда.' },
    { id: 'folar', manual: true, titulo: 'Фолар', texto: 'Фолар: пасхальный хлеб в Португалии и традиционный подарок крёстных крестникам. Он означает изобилие после Великого поста и в каждом краю свой: в Траз-уш-Монтеш он мясной, со свининой, ветчиной и колбасами; в Ольяне сладкий, слоёный, с корицей и лимоном; некоторые добавляют в него варёное яйцо. Это символ дружбы и примирения. Chizo всегда ждёт свой кусок.' },
    { id: 'ovosAmendoas', manual: true, titulo: 'Яйцо и пасхальный миндаль', texto: 'Яйцо стало символом Пасхи, потому что напоминает о новой жизни: о закрытой скорлупе, которая раскрывается. В средневековой Европе дарили варёные расписные яйца, а шоколадные появились только в XIX веке, во Франции и Германии. Пасхальный миндаль, сладкий и покрытый сахаром, один из старейших обычаев этой поры, и он чествует то самое яйцо. В Понта-Делгаде, на Азорских островах, его до сих пор делают вручную в медных котлах, около десяти часов. Fygmo II клянётся, что не попробовал ни одного.' },
    { id: 'janeiras', manual: true, titulo: 'Жанейраш и День волхвов', texto: 'Жанейраш поют в начале года: компания ходит от двери к двери, поёт соседям и желает им доброго нового года, а тот, кто открывает дверь, обычно что-нибудь им дарит. Поют их в основном между Новым годом и Днём волхвов, 6 января, днём, который напоминает, как волхвы пришли к Младенцу Иисусу. До Дня волхвов едят и болу-рей. Chizo подпевает по-своему.' },
    { id: 'santosPopulares', manual: true, titulo: 'Народные праздники святых', texto: 'Народные праздники святых бывают в июне: святой Антоний 13-го, святой Иоанн 24-го и святой Пётр 29-го. На святого Антония бывают шествия, манжерику с четверостишием и жареные сардины; на святого Иоанна разжигают костры и устраивают арраялы. Fygmo и Fygmo II клянутся, что ходят только ради сардин.' }
  ],
  hi: [
    { id: 'origem', titulo: 'मुश्कातेल की शुरुआत', texto: 'कहा जाता है कि सेतुबाल के मुश्कातेल की शोहरत XIV सदी से है, जब इंग्लैंड के राजा रिचर्ड द्वितीय इसे अक्सर मँगवाते थे, लेकिन इस वाइन की असली शुरुआत का रहस्य अभी खुलना बाक़ी है।' },
    { id: 'terroir', titulo: 'अराबिदा की धरती', texto: 'सेतुबाल के मुश्कातेल के कई अंगूर-बाग़ अराबिदा पर्वत में, अज़ेइताउँ के पास, चिकनी मिट्टी और चूना-पत्थर की पहाड़ियों पर उगते हैं।' },
    { id: 'secagem', titulo: 'वह मुश्कातेल जो लौट आता था', texto: 'पहले मुश्कातेल के पीपे जहाज़ से दूर देशों तक जाते और लौट आते थे। धूप और समुद्र की लहरों के बीच का सफ़र वाइन को बेहतर बना देता था: ऐसे जन्म हुआ तोर्ना-वियाज़ाइँ का, यानी लौटकर आई वाइन का।' },
    { id: 'estagio', titulo: 'ओक के पीपों में ठहराव', texto: 'अच्छे मुश्कातेल का राज़ धीरज में है: वाइन बरसों ओक के पीपों में आराम करती है, और पुरानी होते-होते उसमें शहद, सूखे मेवों और किशमिश की झलक आ जाती है।' },
    { id: 'reconhecimento', titulo: 'पुर्तगाल की बड़ी फ़ोर्टिफ़ाइड वाइनों में', texto: 'सेतुबाल का मुश्कातेल पुर्तगाल की बड़ी फ़ोर्टिफ़ाइड वाइनों में गिना जाता है, पोर्ट, मदेइरा और कारकावेलुश के साथ।' },
    { id: 'protecao', titulo: 'हर रोज़ अंगूर-बाग़ की देखभाल', texto: 'पुराने अंगूर-किसानों से आपने सीखा कि अंगूर-बाग़ की रखवाली उतनी ही ज़रूरी है जितनी उसकी फ़सल तोड़ना — रोज़ की देखभाल के बिना सबसे अच्छी ज़मीन भी अच्छी वाइन नहीं देती।' },
    { id: 'vindima', meses: [9, 10], titulo: 'अंगूर-तुड़ाई', texto: 'अंगूर-तुड़ाई में मुश्कातेल के गुच्छे तब तोड़े जाते हैं जब वे ठीक से पक चुके हों। कुछ लोग आज भी उन्हें एक-एक करके हाथ से काटते हैं, और कुछ मशीनें इस्तेमाल करते हैं।' },
    { id: 'poda', imagem: 'assets/ecras/inverno_poda_2.jpg', meses: [11, 12, 1, 2, 3], titulo: 'बेल की छँटाई', texto: 'सर्दी में, जब बेल आराम करती है, छँटाई की जाती है: फ़ालतू टहनियाँ काटी जाती हैं, ताकि पौधे की ताक़त उन गुच्छों में लगे जो अगली ऋतु में निकलेंगे।' },
    { id: 'aguardente', titulo: 'अंगूरी ब्रांडी', texto: 'मुश्कातेल को तेज़ बनाने के लिए किण्वन में चल रहे अंगूर-रस में अंगूरी ब्रांडी मिलाई जाती है। अल्कोहल यह प्रक्रिया रोक देता है और अंगूर की प्राकृतिक शक्कर बचा लेता है, जिससे वाइन को उसकी ख़ास मिठास मिलती है।' },
    { id: 'regiao', titulo: 'सेतुबाल का सीमांकित क्षेत्र', texto: 'सेतुबाल के मुश्कातेल का सीमांकन 1907 में शुरू हुआ, और यह पुर्तगाल के सबसे पुराने उत्पत्ति-पदनामों में से एक है।' },
    { id: 'vindimasMaisCedo', titulo: 'अंगूर-तुड़ाई और भी जल्दी', texto: 'पुर्तगाल में अंगूर-तुड़ाई परंपरा से सितंबर से अक्टूबर के बीच तक होती थी। पिछले कुछ सालों में कई इलाक़ों में यह जल्दी शुरू होने लगी है, कभी-कभी अगस्त में ही, क्योंकि गर्मी और सूखा अंगूरों को जल्दी पका देते हैं। 2026 में दोरु में अंगूर-तुड़ाई पिछले साल से लगभग एक हफ़्ता पहले हुई।' },
    { id: 'repousoInverno', estacao: 'inverno', titulo: 'बेल का आराम', texto: 'सर्दी में बेल पर पत्ते नहीं होते और वह आराम करती है। आराम के इसी दौर में छँटाई की जाती है।' },
    { id: 'choroVideira', estacao: 'primavera', titulo: 'बेल का रोना', texto: 'सर्दी के आख़िर में या वसंत की शुरुआत में, छँटाई के बाद, बेल «रोती» है: कटे हिस्सों से रस की बूँदें टपकती हैं। यह संकेत है कि वह आराम से जाग गई है।' },
    { id: 'floracao', estacao: 'primavera', titulo: 'फूल आना', texto: 'मई और जून में बेल पर लगभग दस दिन तक फूल आते हैं। जो फूल टिक जाता है, उससे अंगूर का एक दाना बनता है।' },
    { id: 'pintor', estacao: 'verao', titulo: 'पिंतोर', texto: 'जुलाई और अगस्त में «पिंतोर» आता है: अंगूर पकने लगते हैं। सफ़ेद क़िस्मों में, जैसे मुश्कातेल ग्राउदु में, छिलका पारभासी हो जाता है।' },
    { id: 'epocaVindima', estacao: 'outono', titulo: 'अंगूर-तुड़ाई का मौसम', texto: 'यह अंगूरों की फ़सल है, जो तब तोड़ी जाती है जब अंगूर ठीक जितने मीठे हो चुके हों। सेतुबाल प्रायद्वीप में मुश्कातेल ज़्यादातर सितंबर में तोड़ा जाता है।' },
    { id: 'quedaFolha', estacao: 'outono', titulo: 'पत्तों का झड़ना', texto: 'नवंबर में पत्ते पीले होकर झड़ जाते हैं, और बेल आराम की तैयारी करती है।' },
    { id: 'bagacoAlambique', manual: true, titulo: 'खोई और भभका', texto: 'अंगूर पेरने के बाद खोई बचती है: छिलके और बीज। पारंपरिक फ़ार्म में खोई भभके में जाती है और उससे बागासेइरा ब्रांडी बनती है। कुछ भी बर्बाद नहीं होता।' },
    { id: 'aguardenteAdega', manual: true, titulo: 'ब्रांडी', texto: 'सेतुबाल के मुश्कातेल में किण्वन की शुरुआत में अंगूर-रस में अंगूरी ब्रांडी (वाइन से बनी, खोई से नहीं) मिलाई जाती है। अल्कोहल किण्वन रोक देता है: वाइन में कुछ शक्कर बची रहती है और वह मीठी और ज़्यादा तेज़ बनती है।' },
    { id: 'curtimenta', manual: true, titulo: 'कुर्तिमेंता', texto: 'ब्रांडी मिलाने के बाद मुश्कातेल महीनों तक अंगूर के छिलकों के साथ रहता है। यही कुर्तिमेंता उसे गहरी ख़ुशबू देती है।' },
    { id: 'lendaSaoMartinho', manual: true, imagem: 'assets/ecras/sao_martinho_lenda.jpg', titulo: 'साउँ मार्तिन्यु की कथा', texto: 'कहते हैं कि मार्तिन्यु नाम का एक रोमन सैनिक कड़ाके की ठंड वाले एक दिन सफ़र कर रहा था, जब उसे रास्ते के किनारे काँपता हुआ एक ग़रीब आदमी मिला। बिना सोचे उसने अपनी तलवार से अपना लबादा बीच से काटा और आधा उसे दे दिया। कथा कहती है कि उसी रात मौसम बदल गया: सूरज लौट आया और कुछ समय के लिए दिन गर्म हो गए — इसे «साउँ मार्तिन्यु की गर्मी» कहते हैं। YoshiCat को यह सोचना अच्छा लगता है कि उस कटे लबादे में कहीं एक भुने शाहबलूत की जगह भी बची थी।' },
    { id: 'jeropiga', manual: true, titulo: 'ज़ेरुपिगा', texto: 'ज़ेरुपिगा एक मीठा पेय है: किण्वन की शुरुआत में अंगूर-रस में ब्रांडी मिलाई जाती है, और किण्वन रुक जाता है। यह पतझड़ का ख़ास पेय है और साउँ मार्तिन्यु के दिन भुने शाहबलूतों के साथ पिया जाता है।' },
    { id: 'mildio', imagem: 'assets/ecras/doencas_e_pragas.jpg', manual: true, titulo: 'डाउनी मिल्ड्यू', texto: 'डाउनी मिल्ड्यू अंगूर-बाग़ की एक बीमारी है, जो एक फफूँद से होती है। इसे नमी पसंद है और यह पत्तों पर पीले, «तेल जैसे» धब्बे छोड़ जाती है। इसलिए बारिश या कोहरे के बाद अंगूर-बाग़ पर नज़र रखना अच्छी आदत है, और उसमें हवा आने देना भी मदद करता है।' },
    { id: 'oidio', manual: true, titulo: 'पाउडरी मिल्ड्यू', texto: 'पाउडरी मिल्ड्यू अंगूर-बाग़ की एक और बीमारी है, जो फफूँद से होती है। यह पत्तों और गुच्छों पर सफ़ेद «पाउडर» छोड़ जाती है और सूखे, गर्म मौसम में आती है। अंगूर-बाग़ पर जल्दी नज़र रखने से इसे पहचानने में मदद मिलती है।' },
    { id: 'eutipiose', manual: true, titulo: 'यूटिपियोसिस', texto: 'यूटिपियोसिस लकड़ी की बीमारी है: यह बेल के तने और शाखाओं पर हमला करती है। इसलिए अंगूर-बाग़ की रखवाली करने वाला सिर्फ़ पत्तों को नहीं, पूरी बेल को देखता है।' },
    { id: 'magusto', manual: true, imagem: 'assets/ecras/enciclopedia_magusto.jpg', titulo: 'मागुश्तु', texto: 'मागुश्तु भुने शाहबलूतों का त्योहार है, जो साउँ मार्तिन्यु के आसपास, 11 नवंबर को मनाया जाता है। परिवार अलाव के चारों ओर जमा होकर शाहबलूत भूनते हैं और नई वाइन चखते हैं — और Fygmo और Fygmo II सूअर भी इस ख़ुशबू के आगे हार मान लेते हैं।' },
    { id: 'consoada', manual: true, titulo: 'कोंसुआदा', texto: 'कोंसुआदा 24 दिसंबर की रात का भोजन है, जब परिवार मेज़ पर इकट्ठा होता है। यह नाम लैटिन शब्द कोंसोलाता से आया है, जिसका अर्थ है «दिलासा पाया हुआ»। सबसे पारंपरिक पकवान है उबला बकाल्याउ (नमक में सुखाई कॉड मछली), आलू और गोभी के साथ (उत्तर के कुछ इलाक़ों में ऑक्टोपस), और मीठे में राबानादाश, फ़िल्योश और आलेत्रिया (मीठी सेवइयाँ) होते हैं। फिर कुछ लोग आधी रात की मिस्सा में जाते हैं। Chizo मेज़ के नीचे जम जाता है, इस इंतज़ार में कि कुछ गिरे।' },
    { id: 'boloRei', manual: true, titulo: 'बोलु-रेइ', texto: 'बोलु-रेइ एक मीठा, गोल केक है, चाशनी वाले फलों और सूखे मेवों से भरा, जो क्रिसमस से तीन राजाओं के दिन, 6 जनवरी तक खाया जाता है। यह XIX सदी में फ़्रांस से पुर्तगाल आया, और लिस्बन की कोंफ़ेइतारिया नासियोनाल ने इसे शुरू किया। परंपरा से इसमें एक फ़ावा छिपी होती थी: जिसे वह मिलती, वह अगला केक लाता। मीठे और शहद व सूखी ख़ुबानी की झलक वाले सेतुबाल के मुश्कातेल का एक छोटा गिलास अक्सर क्रिसमस की मिठाइयों के साथ परोसा जाता है।' },
    { id: 'entrudo', manual: true, titulo: 'एंत्रुदु और कार्निवल', texto: 'कार्निवल लेंट से ठीक पहले का त्योहार है, इसलिए यह हमेशा मंगलवार को, ईस्टर से 47 दिन पहले पड़ता है। पुर्तगाल में इसे एंत्रुदु कहते थे, यानी लेंट में «प्रवेश», और XIII सदी में भी इसकी चर्चा होती थी। पहले लोग पानी, आटे और अंडों से खेलते थे। सेतुबाल प्रायद्वीप में, सेज़िंब्रा में, कार्निवल बकाल्याउ की शव-यात्रा नाम की रस्म से ख़त्म होता है। जो पोशाक नहीं पहनता, वह है Chizo, जो सिर्फ़ एक रिबन मानता है।' },
    { id: 'caretos', manual: true, titulo: 'पुदेंस के कारेतुश', texto: 'त्राज़-उश-मोंतिश के पुदेंस में, एंत्रुदु के समय कारेतुश रंग-बिरंगी ऊनी झालरों वाली पोशाकें, धातु के मुखौटे और कमर पर घंटियाँ पहनकर सड़कों पर निकलते हैं। वे गाँव भर में दौड़ते-कूदते हैं और जिसे पकड़ लें, उसे «घंटियाँ बजाकर» छेड़ते हैं। यह सर्दी की विदाई का त्योहार है, और यूनेस्को ने 2019 में इसे मानवता की अमूर्त सांस्कृतिक विरासत माना। Fygmo और Fygmo II के मुखौटे बस मज़ाक़ के हैं, और हमेशा किसी को यक़ीन नहीं दिलाते।' },
    { id: 'folar', manual: true, titulo: 'फ़ुलार', texto: 'फ़ुलार पुर्तगाल में ईस्टर की रोटी है और धर्म-माता-पिता की ओर से धर्म-बच्चों को दी जाने वाली पारंपरिक भेंट। यह लेंट के उपवास के बाद की भरपूरी का प्रतीक है और जगह-जगह बदलता है: त्राज़-उश-मोंतिश में यह मांस वाला होता है, सूअर के मांस, हैम और सॉसेज के साथ; ओल्याउँ में यह मीठा और परतदार होता है, दालचीनी और नींबू के साथ; कुछ लोग इसमें एक उबला अंडा भी रखते हैं। यह दोस्ती और सुलह का प्रतीक है। Chizo हमेशा अपने टुकड़े का इंतज़ार करता है।' },
    { id: 'ovosAmendoas', manual: true, titulo: 'अंडा और मीठे बादाम', texto: 'अंडा ईस्टर का प्रतीक है क्योंकि यह नए जीवन की याद दिलाता है: बंद छिलका जो खुल जाता है। मध्यकालीन यूरोप में उबले और रंगे हुए अंडे भेंट किए जाते थे, और चॉकलेट के अंडे XIX सदी में ही, फ़्रांस और जर्मनी में, आए। ईस्टर के मीठे बादाम, चीनी से ढके, इस मौसम के सबसे पुराने रिवाज़ों में से हैं और उसी अंडे का सम्मान करते हैं। अज़ोरेस के पोंता देलगादा में ये आज भी हाथ से, ताँबे के बर्तनों में, लगभग दस घंटे में बनाए जाते हैं। Fygmo II क़सम खाता है कि उसने एक भी नहीं चखा।' },
    { id: 'janeiras', manual: true, titulo: 'ज़ानेइराश और तीन राजाओं का दिन', texto: 'ज़ानेइराश साल की शुरुआत में गाए जाते हैं: एक टोली घर-घर जाती है, पड़ोसियों के लिए गाती है और उन्हें नए साल की शुभकामनाएँ देती है, और जो दरवाज़ा खोलता है, वह अक्सर उन्हें कुछ भेंट देता है। ये ज़्यादातर नए साल से तीन राजाओं के दिन, 6 जनवरी तक गाए जाते हैं, वह दिन जो बाल यीशु से तीन ज्ञानी राजाओं की भेंट की याद दिलाता है। तीन राजाओं के दिन तक ही बोलु-रेइ भी खाया जाता है। Chizo भी अपने ढंग से गाने में साथ देता है।' },
    { id: 'santosPopulares', manual: true, titulo: 'संतों के लोक-त्योहार', texto: 'संतों के लोक-त्योहार जून में होते हैं: सांतु अंतोनियु 13 को, साउँ ज़ुआउँ 24 को और साउँ पेद्रु 29 को। सांतु अंतोनियु पर मार्शाश (लोक-जुलूस), कविता वाले मंज़ेरिकु और भुनी सार्डीन मछलियाँ होती हैं; साउँ ज़ुआउँ पर अलाव जलाए जाते हैं और अराइयाल लगते हैं। Fygmo और Fygmo II क़सम खाते हैं कि वे सिर्फ़ सार्डीन के लिए जाते हैं।' }
  ]
};

// Campo opcional "meses" (números 1 a 12): só a Ronda do Chizo o lê (ver
// rondaChizoCandidatas em js/ronda.js) para não contar a poda em outubro.
// Não afeta os desbloqueios nem a Enciclopédia. O Explorar usa EXPLORAR_EPOCA_POR_ID.

// As entradas são guardadas por id (independente da língua), para que
// o progresso desbloqueado se mantenha ao trocar de idioma.
//
// NÍVEL MÍNIMO (campo opcional "nivelMinimo", só nas entradas que vêm de dados/enciclopedia.js
// pelo dadosAcrescentar('enciclopedia', ...) em js/dados.js): até o jogador chegar a esse nível a entrada
// NÃO existe para o jogo — não entra no sorteio do Explorar, não se desbloqueia (nem por uma ação), não
// aparece na Enciclopédia (nem como cartão bloqueado), não conta nos totais, nem sai na curiosidade
// da Ronda do Chizo. O nível é o da Reputação (nivelPelaReputacao): um jogador antigo
// (state.acesso.jogadorAntigo) NÃO ultrapassa isto, porque o nível mínimo é conteúdo, não um ecrã trancado.
// PRIORIDADE NO SORTEIO: as entradas com nivelMinimo que já estão disponíveis e por abrir (e da época) saem primeiro no
// Explorar: sorteia-se só entre elas até estarem todas abertas; só depois entre as restantes (ver enterExplorar).
// As entradas de hoje não têm este campo e ficam exatamente como sempre.
function encyclopediaNivelDoJogador() {
  try { return nivelPelaReputacao(state.reputacao); } catch (e) { return 1; }
}

function encyclopediaDisponivelNoNivel(e, nivel) {
  return typeof e.nivelMinimo !== 'number' || e.nivelMinimo <= nivel;
}

// O título ou o texto de uma entrada, como se mostra: em árabe com os nomes latinos isolados (textoParaMostrar, js/i18n.js); nas outras
// línguas tal e qual. Só ao mostrar: as listas de ENCYCLOPEDIA_ENTRIES ficam sem FSI/PDI.
function encyclopediaMostrar(texto) {
  return typeof textoParaMostrar === 'function' ? textoParaMostrar(texto) : texto;
}

// Todas as entradas da língua pedida que o jogador já pode ter (as do nível dele ou abaixo).
function encyclopediaEntriesDe(lingua) {
  // ptbr (só o que muda), de, it, uk, ind, ar, ru e hi (se uma entrada ainda não tiver essa língua) juntam-se com pt, entrada a entrada: nunca desaparece uma entrada.
  const todas = (lingua === 'ptbr' || lingua === 'de' || lingua === 'it' || lingua === 'uk' || lingua === 'ind' || lingua === 'ar' || lingua === 'ru' || lingua === 'hi') ? juntarListaComReserva(ENCYCLOPEDIA_ENTRIES[lingua], ENCYCLOPEDIA_ENTRIES.pt) : (ENCYCLOPEDIA_ENTRIES[lingua] || ENCYCLOPEDIA_ENTRIES.pt);
  if (!todas.some(function (e) { return typeof e.nivelMinimo === 'number'; })) return todas; // só o conteúdo de hoje: a mesma lista
  const nivel = encyclopediaNivelDoJogador();
  return todas.filter(function (e) { return encyclopediaDisponivelNoNivel(e, nivel); });
}

function encyclopediaEntries() {
  return encyclopediaEntriesDe(currentLang);
}

// Quantas das entradas disponíveis já estão desbloqueadas (um id guardado de uma entrada que já não
// existe, ou que ainda não é do nível do jogador, não conta).
function encyclopediaContarDesbloqueadas() {
  const abertas = state.encyclopedia.unlocked;
  return encyclopediaEntries().filter(function (e) { return abertas.indexOf(e.id) !== -1; }).length;
}

// Entradas ainda por desbloquear E disponíveis AGORA pelo Explorar (uma
// entrada com estação própria só entra nesta lista durante a sua
// estação — ver Parte D das estações do ano; uma entrada "manual" nunca
// entra aqui, só se desbloqueia por uma ação específica — ver a Adega
// em js/garrafa.js).
// Entradas que o Explorar só oferece na sua época, pelas mesmas leituras do jogo que as
// Visitas usam: estacaoAtual() e faseRealAtual() (js/estacoes.js). A poda só no inverno; a
// vindima só nas fases de vindima. Fora da época a entrada continua na Enciclopédia ("???").
const EXPLORAR_EPOCA_POR_ID = {
  poda: { estacao: 'inverno' },
  vindima: { fases: ['vindima', 'fimVindima'] }
};

function exploravelNestaEpoca(e) {
  const r = Object.prototype.hasOwnProperty.call(EXPLORAR_EPOCA_POR_ID, e.id) ? EXPLORAR_EPOCA_POR_ID[e.id] : null;
  if (!r) return true;
  if (r.estacao) return estacaoAtual() === r.estacao;
  return r.fases.indexOf(faseRealAtual()) !== -1;
}

function entradasBloqueadas() {
  const estacao = estacaoAtual();
  return encyclopediaEntries().filter(function (e) {
    if (state.encyclopedia.unlocked.indexOf(e.id) !== -1) return false;
    if (e.manual) return false;
    if (e.estacao && e.estacao !== estacao) return false;
    return exploravelNestaEpoca(e);
  });
}

// A medalha «Guardião» do Perfil: cumprida agora (todas as entradas) ou já ganha antes
// (state.conquistasGanhas.guardiao, ver conquistasRegistarGanhas() em js/conquistas.js):
// acrescentar entradas novas não a tira a quem já a tinha.
function tituloEspecialCumprido() {
  return encyclopediaContarDesbloqueadas() >= encyclopediaEntries().length;
}

function tituloEspecialDesbloqueado() {
  const ganhas = state.conquistasGanhas;
  return (!!ganhas && typeof ganhas === 'object' && ganhas.guardiao === true) || tituloEspecialCumprido();
}

// Desbloqueia uma entrada por uma ação do jogo (não pelo Explorar), ex:
// usar o Alambique pela primeira vez. Não faz nada e devolve null se já
// estava desbloqueada; caso contrário devolve a entrada (já no idioma
// atual), para quem chamou poder mostrar uma pequena notícia.
// NOTA: quem chamar isto ainda tem de fazer saveState(state) a seguir.
function desbloquearEntradaEnciclopedia(id) {
  if (state.encyclopedia.unlocked.indexOf(id) !== -1) return null;
  // Uma entrada com nível mínimo que o jogador ainda não tem não se desbloqueia (um id que o jogo
  // nem conhece segue como sempre).
  const existente = (ENCYCLOPEDIA_ENTRIES[currentLang] || ENCYCLOPEDIA_ENTRIES.pt).filter(function (e) { return e.id === id; })[0];
  if (existente && !encyclopediaDisponivelNoNivel(existente, encyclopediaNivelDoJogador())) return null;
  state.encyclopedia.unlocked.push(id);
  state.conhecimento += 1;
  // É aqui que o «Sábio» e o «Guardião» passam a valer: fica registado já (ver js/conquistas.js).
  if (typeof conquistasRegistarGanhas === 'function') conquistasRegistarGanhas();
  return existente || null;
}

function explorarTopcardHtml() {
  return '<div class="topcard"><p class="mini-title" data-i18n="explorar.title"></p></div>';
}

// ---------------------------------------------------------------------
// CARTÕES DO EXPLORAR — por baixo do título: um cartão da Enciclopédia (sempre, com a Enciclopédia aberta) e um
// cartão com foto por sítio já desbloqueado, no estilo dos cartões dos vizinhos da Estrada (.explorar-cartao em
// index.html, com a foto mais alta). Só desenha: nada aqui grava, gasta uvas nem altera o estado; o botão de cada
// sítio só faz goTo. As fotos são pequenas (640x340, assets/explorar/); os originais ficam em assets/ecras.
// Os níveis de cada sítio são os de sempre (NIVEL_NECESSARIO_POR_ECRA em js/niveis.js, via ecraDesbloqueado).
// ---------------------------------------------------------------------
const EXPLORAR_SITIOS = [
  { id: 'estrada', ecra: 'estrada', foto: 'assets/explorar/estrada.jpg', nomeKey: 'estrada.title', fraseKey: 'explorar.sitio.estrada' },
  { id: 'loja', ecra: 'loja', foto: 'assets/explorar/loja.jpg', nomeKey: 'loja.title', fraseKey: 'explorar.sitio.loja' },
  { id: 'lagar', ecra: 'lagar', foto: 'assets/explorar/lagar.jpg', nomeKey: 'lagar.title', fraseKey: 'explorar.sitio.lagar' },
  { id: 'camara', ecra: 'camara', foto: 'assets/explorar/camara.jpg', nomeKey: 'camara.title', fraseKey: 'explorar.sitio.camara' },
  { id: 'roxo', ecra: 'roxo', foto: 'assets/explorar/roxo.jpg', nomeKey: 'roxo.title', fraseKey: 'explorar.sitio.roxo' },
  // A Rima do dia (js/rima.js): sem foto própria (não pede nenhuma imagem) e só existe com o nível 20+ e pelo menos 3 rimas em dados/rimas.js.
  { id: 'rima', ecra: 'rima', foto: null, nomeKey: 'rima.title', fraseKey: 'explorar.sitio.rima', aberto: function () { return typeof rimaDisponivel === 'function' && rimaDisponivel(state); } }
];
const EXPLORAR_FOTO_ENCICLOPEDIA = 'assets/explorar/enciclopedia.jpg';

// Os sítios que o jogador já tem abertos, pela ordem de EXPLORAR_SITIOS. Só lê.
function explorarSitiosVisiveis() {
  return EXPLORAR_SITIOS.filter(function (x) {
    if (typeof x.aberto === 'function' && !x.aberto()) return false;
    return typeof ecraDesbloqueado !== 'function' || ecraDesbloqueado(x.ecra);
  });
}

function explorarEscapar(texto) {
  return String(texto).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function explorarFotoHtml(src) {
  return '<img class="explorar-foto" src="' + src + '" width="640" height="340" alt="" decoding="async" loading="lazy">';
}

function explorarCartaoSitioHtml(x) {
  return '<div class="explorar-cartao" data-sitio="' + x.id + '">' +
    (x.foto ? explorarFotoHtml(x.foto) : '') +
    '<div class="explorar-texto">' +
      '<p class="explorar-nome">' + explorarEscapar(t(x.nomeKey)) + '</p>' +
      '<p class="explorar-frase">' + explorarEscapar(t(x.fraseKey)) + '</p>' +
      '<button type="button" class="btn-pill pill-main explorar-botao" onclick="goTo(\'' + x.ecra + '\')">' + explorarEscapar(t('explorar.btnIr')) + '</button>' +
    '</div>' +
  '</div>';
}

// O cartão do topo. Com entrada nova: "Nova entrada!", o título e o botão Ler; senão, quantas já descobriu, a mensagem
// (se houver) e o botão para abrir a Enciclopédia. nova = entrada acabada de desbloquear ou null.
function explorarCartaoEnciclopediaHtml(nova, mensagem) {
  const total = encyclopediaContarDesbloqueadas() + ' / ' + encyclopediaEntries().length;
  const corpo = nova
    ? '<p class="explorar-etiqueta">' + explorarEscapar(t('explorar.novaEntradaCurta')) + '</p>' +
      '<p class="explorar-frase explorar-novo">' + explorarEscapar(encyclopediaMostrar(nova.titulo)) + '</p>'
    : '<p class="explorar-frase">' + total + '</p>' +
      (mensagem ? '<p class="explorar-frase">' + explorarEscapar(mensagem) + '</p>' : '');
  return '<div class="explorar-cartao explorar-cartao-enciclopedia" data-sitio="enciclopedia">' +
    explorarFotoHtml(EXPLORAR_FOTO_ENCICLOPEDIA) +
    '<div class="explorar-texto">' +
      '<p class="explorar-nome">' + explorarEscapar(t('enciclopedia.title')) + '</p>' +
      corpo +
      '<button type="button" class="btn-pill pill-main explorar-botao" onclick="goTo(\'enciclopedia\')">' +
        explorarEscapar(t(nova ? 'explorar.btnLer' : 'explorar.btnVerEnciclopedia')) + '</button>' +
    '</div>' +
  '</div>';
}

// A lista por baixo do título: o cartão da Enciclopédia (só com a Enciclopédia aberta) e os sítios abertos.
function explorarListaHtml(nova, mensagem) {
  const enciclopediaAberta = typeof ecraDesbloqueado !== 'function' || ecraDesbloqueado('enciclopedia');
  return '<div class="scroll-panel explorar-lista">' +
    (enciclopediaAberta ? explorarCartaoEnciclopediaHtml(nova, mensagem) : '') +
    explorarSitiosVisiveis().map(explorarCartaoSitioHtml).join('') +
  '</div>';
}

function enterExplorar() {
  const container = document.getElementById('explorar-container');
  const bloqueadas = entradasBloqueadas();
  let nova = null;
  let mensagem = '';

  if (encyclopediaContarDesbloqueadas() >= encyclopediaEntries().length) {
    // Já sabe tudo o que existe, para sempre (mesmo contando as entradas
    // de estação que só aparecem 3 meses por ano).
    mensagem = t('explorar.tudoDesbloqueado');
  } else if (bloqueadas.length === 0) {
    // Ainda há entradas por descobrir, mas nenhuma disponível nesta
    // estação — voltam a aparecer quando a estação certa chegar.
    mensagem = t('explorar.nadaNestaEstacao');
  } else {
    // As entradas com nivelMinimo (vindas de dados/enciclopedia.js, já disponíveis para o nível do jogador, por abrir e
    // da época) têm prioridade: sorteia-se só entre elas até estarem todas abertas; só depois entre as restantes.
    // Sem nenhuma, a lista é a de sempre e o sorteio é o mesmo de sempre (um só randInt sobre "bloqueadas").
    const prioritarias = bloqueadas.filter(function (e) { return typeof e.nivelMinimo === 'number'; });
    const candidatas = prioritarias.length > 0 ? prioritarias : bloqueadas;
    nova = candidatas[randInt(0, candidatas.length - 1)];
    state.encyclopedia.unlocked.push(nova.id);
    state.conhecimento += 1;
    if (typeof marcarObjetivoCumprido === 'function') marcarObjetivoCumprido('explorar_descobrir');
    saveState(state);
    updateStatsDisplays();
  }

  container.innerHTML = explorarTopcardHtml() + explorarListaHtml(nova, mensagem);
  applyTranslations();
  // O aviso "Nova entrada!" está agora dentro do cartão da Enciclopédia (a lista): o cartão flutuante fica escondido aqui.
  mostrarNovaEntrada(null);
  if (nova && typeof cartaoNovaEntradaVisivel === 'function' && cartaoNovaEntradaVisivel(nova) && typeof tocarSom === 'function') tocarSom('novaEntrada');
  atualizarDialogo('', '');
}

function renderEnciclopedia() {
  const container = document.getElementById('enciclopedia-container');
  const entradas = encyclopediaEntries();

  // Desbloqueadas primeiro, bloqueadas ("???") no fim — dentro de cada
  // grupo mantém-se a ordem de sempre (sort é estável).
  const entradasOrdenadas = entradas.slice().sort(function (a, b) {
    const aDesbloqueada = state.encyclopedia.unlocked.indexOf(a.id) !== -1;
    const bDesbloqueada = state.encyclopedia.unlocked.indexOf(b.id) !== -1;
    if (aDesbloqueada === bDesbloqueada) return 0;
    return aDesbloqueada ? -1 : 1;
  });

  const cardsHtml = entradasOrdenadas.map(function (e) {
    const desbloqueada = state.encyclopedia.unlocked.indexOf(e.id) !== -1;
    if (desbloqueada) {
      // Título, texto e imagem podem vir de dados/: sempre escapados (escaparHtml, js/i18n.js), uma só vez.
      const imagemHtml = e.imagem ? '<img src="' + escaparHtml(e.imagem) + '" alt="">' : '';
      return '<div class="encyclopedia-card">' + imagemHtml + '<h3>' + escaparHtml(encyclopediaMostrar(e.titulo)) + '</h3><p>' + escaparHtml(encyclopediaMostrar(e.texto)) + '</p></div>';
    }
    // Uma entrada de estação mostra qual é, em vez de "???", para o
    // jogador saber que tem de voltar ao Explorar nessa altura do ano.
    const titulo = e.estacao ? t('estacao.' + e.estacao) : '???';
    return '<div class="encyclopedia-card locked"><h3>' + titulo + '</h3><p data-i18n="enciclopedia.bloqueado"></p></div>';
  }).join('');

  container.innerHTML =
    '<div class="topcard">' +
      '<p class="mini-title" data-i18n="enciclopedia.title"></p>' +
      '<p class="mini-sub">' + encyclopediaContarDesbloqueadas() + ' / ' + entradas.length + '</p>' +
    '</div>' +
    '<div class="scroll-panel encyclopedia-grid">' + cardsHtml + '</div>';

  atualizarDialogo('', '');
  applyTranslations();
}
