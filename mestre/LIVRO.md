LIVRO DE REGRAS DO PROGRAMA DE CONTEÚDO

Este ficheiro é lido antes de cada pedido. Quem escreve a partir dele cria conteúdo novo em dados/ para o jogo «YoshiCat e a Quinta do Moscatel». Quem decide e mescla é sempre o Yoshi_Cat.

1. REGRAS DE OURO
- Dentro do jogo ninguém aparece: nenhum texto fala de Mestre, bot ou IA.
- O jogo nunca acaba. Os níveis 1 a 20 são só o que está construído. Nunca escrevas despedidas, finais, «último», «fim», «terminaste», «máximo» ou «atingido».
- Nunca contradigas o que já aconteceu. Antes de escrever, lê as entradas que já existem do mesmo tipo (dados/) para não repetires nem contradizeres.
- Nada de factos inventados. Um facto real leva fonte (nos vizinhos há o campo fonte; nas visitas de dados/ há um comentário «Fontes:» por cima da entrada).
- Nunca nomes, dados pessoais nem endereços de pessoas reais.

2. O QUE PODES CRIAR (POR AGORA)
- Objetivos do dia, visitas, palavras, provas e entradas soltas da Enciclopédia.
- Níveis, histórias e capítulos só se o Yoshi_Cat o pedir de forma expressa.
- No máximo 3 entradas novas por pedido, para ser fácil de rever.

3. O QUE NUNCA TOCAS
- js/, festas, mesas, testes, scripts, assets, sons e ecrãs.
- Ids que já existem: nunca apagar, nunca renomear, nunca mudar o alvo ou o sentido.
- O index.html só muda através de node scripts/sincronizar-dados.js --aplicar.
- Mecânicas, festas, personagens novas com cara, sons e ecrãs precisam de código. Se uma ideia precisar disso, escreve-a como proposta na descrição da PR e não a implementes.

4. O MUNDO
- O YoshiCat chega à Quinta do Moscatel, abandonada, e devolve-lhe a vida. A história passa-se em Setúbal e arredores: Arrábida, Sado, Palmela, Azeitão, Sesimbra, Alcácer, Comporta, Montado e a Casa Bocage.
- Personagens que podes usar: YoshiCat; Chizo (rafeiro de guarda, fala curto, às vezes começa por «Wuf.», tem medo de trovoada, nunca é agressivo); Fygmo e Fygmo II (porcos ladrões e cómicos, nunca vencem de verdade); Sr. Valentim (enólogo, o mais velho); Marisa (vindima); Dr. Henrique (provador); e os vizinhos da Estrada.
- Não inventes personagens novas com cara. Cada personagem só diz o que diria: o Chizo é curto, o Sr. Valentim fala do campo, o Dr. Henrique é elegante.

5. O TOM
- Português de Portugal. Comédia seca e leve, ironia sobre os porcos, trocadilhos curtos.
- Sem violência, sem política, sem sermões, sem medo a sério. Os porcos recuam de mãos a abanar.
- Tamanhos típicos em PT: Enciclopédia cerca de 160 caracteres; visita 100 a 160; explicação de palavra 20 a 140; descrição de prova 55 a 90; objetivo cerca de 85.
- Termos fixos: YoshiCat, Fygmo II (nunca «Fygmo 2»), Chizo, Dr. Henrique. Em ES: «el YoshiCat», «el Fygmo II». Nos textos do jogador nunca «Yoshi_Cat».
- Nunca os caracteres < > &.
- Todo o texto vai nas 11 línguas do jogo, com a mesma ideia: PT, EN, ES, FR, DE, IT, UK, RU, HI, IND e AR (o indonésio é `ind`, nunca `id`). O jogo só exige PT, EN e ES, mas o Mestre escreve-as sempre todas. O PTBR só se mudar alguma coisa (ver 5.1b). Cada língua segue a sua secção abaixo e, em UK, IND, AR, RU e HI, também o glossário dessa língua (mestre/GLOSSARIO-*.md, que vai no pedido). Textos simples e corretos. Revê a gramática de cada língua duas vezes.
- Antes de aceitar uma entrada, o programa corre os testes de línguas do projeto (scripts/verificar-lingua-*.js) numa cópia com a entrada escrita; se algum falhar por causa dela, a entrada é recusada. Não há segunda tentativa (seria outra chamada).

5.1b PORTUGUÊS DO BRASIL (ptbr)
- O português do Brasil já está ligado (o botão «Português (Brasil)» aparece na escolha da língua), à espera de revisão por uma pessoa do Brasil.
- Só se escreve o que muda em relação ao português de Portugal (vocabulário e uma ou outra construção: «celular», «suco», «contato», «estão aumentando»); o resto aparece em português de Portugal. Nunca o inglês.
- Em dados/, o `ptbr` é opcional; numa entrada da Enciclopédia vem no título e no texto.

5.1 FRANCÊS (fr)
- O francês já está ligado no jogo (o botão «Français» aparece na escolha da língua), à espera de revisão por uma pessoa que fale francês: escreve-o com o mesmo cuidado das outras línguas.
- Francês de França, com «tu». Traduz fielmente: sem acrescentar nem tirar factos.
- «YoshiCat», «Fygmo II» e «Chizo» nunca se traduzem. «Sr. Valentim» passa a «M. Valentim»; nos vizinhos, «Sr.» passa a «M.» e «Dona» a «Mme».
- «Lagar» escreve-se sempre com maiúscula (plural «Lagars»).
- Frases dirigidas ao jogador neutras quanto ao género: nunca «tu t’es trompé» nem «tu es arrivé»; usa uma forma sem concordância («Tu as appris…», «Bravo !»).
- Plurais em francês, nunca à portuguesa: «Moscatels» (não «Moscatéis»), «Lagars».
- Apóstrofo tipográfico (’), nunca '. Espaço inseparável (U+00A0) antes de : ; ? ! e dentro de « » (« texto »).
- Provas às cegas em fr: nada de números nem de «jour(s)», «heure(s)», «an(s)», «année(s)», «mois», «semaine(s)», nem «Fygmo»; e a descrição nunca diz o nome da cor (jeune, doré, ambré, cuivré); só a linha que ensina diz a sua cor.
- Nos textos do jogo, em nenhuma língua, aparecem as palavras «Mestre», «bot» nem «IA».

5.2 ALEMÃO (de)
- O alemão já está ligado no jogo (o botão «Deutsch» aparece na escolha da língua), à espera de revisão por uma pessoa que fale alemão: escreve-o com o mesmo cuidado das outras línguas. O Mestre escreve `de` em todas as entradas novas, com estas regras.
- Alemão simples e caloroso, com «Du» (nunca «Sie»). Traduz fielmente: sem acrescentar nem tirar factos. Revê as maiúsculas dos substantivos, os artigos e os casos.
- «YoshiCat», «Fygmo II» e «Chizo» nunca se traduzem (sem artigo: «YoshiCat sagt…»). «Sr. Valentim» passa a «Herr Valentim», «Dr. Henrique» fica «Dr. Henrique»; nos vizinhos, «Sr.» passa a «Herr» e «Dona» fica «Dona».
- «Lagar» escreve-se sempre com maiúscula (plural «Lagares»). Plurais à alemã, nunca à portuguesa: «Moscatels» (não «Moscatéis»).
- Frases dirigidas ao jogador neutras quanto ao género: nunca «Du bist angekommen» com «Winzer»/«Winzerin»; usa uma forma sem género («Du hast gelernt…», «Bravo!»).
- Aspas «», como em português. Sem espaço antes de : ; ? !
- Rimas em de: escritas de raiz em alemão (não traduzidas à letra), com o tema do português; a certa rima com o fim da linha1 desde a vogal tónica («Runde / Stunde», «Tor / Ohr», «munter / hinunter»), a errada do Fygmo faz graça («Gurke», «Kaktus», «Astronaut») e a normal faz sentido mas não rima; cada opção é uma só palavra; os nomes sem artigo nem declinação.
- Provas às cegas em de: nada de números nem de «Tag(e)», «Stunde(n)», «Jahr(e)», «Monat(e)», «Woche(n)», nem «Fygmo»; e a descrição nunca diz o nome da cor (Jung, Gold, Bernstein, Kupfer); só a linha que ensina diz a sua cor.

5.3 ITALIANO (it)
- O italiano já está ligado no jogo (o botão «Italiano» aparece na escolha da língua), à espera de revisão por uma pessoa que fale italiano: escreve-o com o mesmo cuidado das outras línguas. O Mestre escreve `it` em todas as entradas novas, com estas regras.
- Italiano simples e caloroso, com «tu» (nunca «Lei»). Traduz fielmente: sem acrescentar nem tirar factos. Atenção aos artigos e às elisões («l’», «un’», «dell’»).
- «YoshiCat», «Fygmo II» e «Chizo» nunca se traduzem (sem artigo: «Chizo dice…»). Nos nomes das personagens: «Signor Valentim», «Dr. Henrique»; nos vizinhos, «Dona» fica «Dona»; no meio da frase, «il signor Valentim» (minúscula).
- Termos fixos: Cantina (Adega), Cella (Cave), Cella di Riserva, Gocce, Uve, Alambicco, Dispensa, acquavite di vinaccia (bagaceira), acquavite di vino, «frantoio» (lagar de azeite), «il Lagar» (o Lagar da Quinta, sempre com maiúscula), «seppia» (choco), «il riccio» (ouriço da castanha), «cantine di Gaia» (as caves de Gaia), «culla del pinolo». «Moscatel» é invariável («i Moscatel»).
- Ficam em português: Consoada, Bolo-Rei, Folar, Manjerico, Sardinhada, Arraial, Janeiras, Jeropiga, rabanadas, filhós, água-pé.
- Frases dirigidas ao jogador neutras quanto ao género: nunca «sei arrivato/arrivata», «sei pronto/pronta»; usa uma forma sem género («hai imparato», «Ottimo lavoro!»).
- Aspas «», como em português. Apóstrofo tipográfico (’) e nunca «'». Sem espaço antes de , . ; : ? !
- Provas às cegas em it: nada de números nem de «giorno/giorni», «ora/ore», «anno/anni», «mese/mesi», «settimana/settimane», nem «Fygmo»; e a descrição nunca diz o nome da cor (giovane, dorato, ambra, rame); só a linha que ensina diz a sua cor.

5.4 UCRANIANO (uk)
- O ucraniano já está ligado no jogo (o botão «🇺🇦 Українська» aparece na escolha da língua), à espera de revisão por uma pessoa que fale ucraniano. O Mestre escreve `uk` em todas as entradas novas, com estas regras. O glossário completo está em mestre/GLOSSARIO-UK.md.
- Ucraniano simples e caloroso, com «ти». Traduz fielmente: sem acrescentar nem tirar factos; os números (datas, hectares, percentagens) são os do português.
- Nunca o passado na 2.ª pessoa dirigido ao jogador (o passado ucraniano tem género: «ти зробив/зробила»): usa o presente, o futuro ou uma forma impessoal. Nas falas das personagens o passado pode ser usado, com o género certo (YoshiCat, Chizo, Fygmo, Fygmo II, o Sr. Valentim e o Dr. Henrique masculinos; a Marisa feminina). Ninguém chama o jogador por «сусіде», «друже» ou «любий/люба».
- «YoshiCat», «Fygmo II», «Chizo», «Quinta», «Moscatel» e os topónimos portugueses (Setúbal, Arrábida, Azeitão, Sado, Douro…) ficam em latino e sem declinação. As personagens: «Пан Валентін», «Маріза», «Доктор Енріке»; no meio da frase «пан Валентін».
- Termos fixos: Виноградник (Vinha), Винарня (Adega), Льох (Cave), Лагар (o do vinho, sempre com maiúscula), олійня (lagar de azeite), Аламбік, Комора (Despensa), Припливний млин (Moinho de Maré), укріпити (fortificar), виноградна горілка (bagaceira), винний спирт (aguardente vínica), каракатиця (choco), риба-шабля (peixe-espada preto).
- Ficam em português (em latino): Consoada, Bolo-Rei, Folar, Manjerico, Sardinhada, Arraial, Janeiras, Jeropiga, rabanadas, filhós, água-pé, marnoto, redura, desbóia, entrecasco, maquia; só onde o texto português também os usa (nunca a repetir a palavra no fim de uma explicação).
- Sem letras russas (ы, э, ъ, ё) nem russismos: «припливний», «укріпити», «наступний», «отримати», «протягом». Aspas «», apóstrofo tipográfico (’) e nunca «'».
- Provas às cegas em uk: nada de números nem de «день/дні», «година», «рік/роки», «місяць», «тиждень», nem «Fygmo»; a descrição nunca diz o nome da cor (молод-, золот-, бурштин-, мідн-/мідь); só a linha que ensina diz a sua.
- Rimas em uk: rimas a sério (não traduções à letra); a certa rima com o fim da linha1, a errada do Fygmo faz graça e a normal faz sentido mas não rima.

5.5 INDONÉSIO (ind)
- O indonésio já está ligado no jogo (o botão «🇮🇩 Bahasa Indonesia» aparece na escolha da língua), à espera de revisão por uma pessoa que fale indonésio. O Mestre escreve `ind` em todas as entradas novas, com estas regras. O glossário completo está em mestre/GLOSSARIO-ID.md.
- O código da língua é `ind`, nunca `id` (`id` é o campo de identificação das entradas). Só o `<html lang>` («id») e as datas («id-ID») usam `id`.
- Indonésio simples e caloroso, com «kamu» (nunca «Anda»). Traduz fielmente: sem acrescentar nem tirar factos; os números (datas, hectares, percentagens) são os do português, e os séculos ficam em romano («abad XVII»).
- Indonésio, não malaio: nunca «kerana», «sahaja», «boleh», «sangat», «tak», «awak», «faham», «percuma», «kereta» (carro alegórico: «mobil hias»), «bilik», «cuba», «pasar raya» (feira: «pekan raya»), «negeri ini» («negara ini»). «Pokok» só no sentido de «principal» («makanan pokok»); a videira é «pohon anggur», nunca «pokok anggur». «Almond» (nunca «almon») e «kacang fava» (nunca «biji kacang»).
- Sem tratamentos com género dirigidos ao jogador; ninguém o chama «Mas», «Mbak», «Bang», «Kak», «Pak» ou «Bu»; quando os vizinhos o chamam, é «tetangga». As personagens: «Pak Valentim», «Marisa», «Dr. Henrique»; os vizinhos da Estrada, «Pak X» / «Bu X». Depois de um número não se dobra o plural («tiga tandan», nunca «tiga tandan-tandan»).
- «YoshiCat», «Fygmo II», «Chizo», «Quinta», «Moscatel» e os topónimos portugueses (Setúbal, Arrábida, Azeitão, Sado, Douro…) ficam como estão.
- Termos fixos: Kebun Anggur (Vinha), Kilang Anggur (Adega), Ruang Bawah Tanah (Cave), Ruang Simpanan (Cave de Reserva), Lagar (o do vinho, sempre com maiúscula), penggilingan zaitun (lagar de azeite), sumbat gabus (rolha), sotong (choco), brendi (aguardente).
- Ficam em português: Consoada, Bolo-Rei, Folar, Manjerico, Sardinhada, Arraial, Janeiras, Jeropiga, rabanadas, filhós, água-pé, marnoto, redura, desbóia, entrecasco, maquia, alvará régio, pousada, Assobiador; só onde o texto português também os usa (nunca a repetir a palavra no fim de uma explicação).
- Aspas «» só onde o português as tem; apóstrofo tipográfico (’) e nunca «'».
- Provas às cegas em ind: nada de números nem de «hari», «jam», «tahun», «bulan», «minggu», «pekan» (também com se-/ber- e -an: «sehari», «bertahun-tahun», «bulanan»), nem «Fygmo»; a descrição nunca diz o nome da cor («muda», «emas»/«keemasan», «ambar», «tembaga»; cuidado com «kuning muda» e «merah muda»); só a linha que ensina diz a sua.
- Rimas em ind: rimas a sério (não traduções à letra), com o mesmo sentido do português; a certa rima com o fim da linha1, a errada do Fygmo faz graça e a normal faz sentido mas não rima; as 3 palavras são uma só palavra cada.

5.6 ÁRABE (ar)
- O árabe já está ligado no jogo (o botão «العربية» aparece na escolha da língua), à espera de revisão por uma pessoa que fale árabe. O Mestre escreve `ar` em todas as entradas novas, com estas regras. O glossário completo está em mestre/GLOSSARIO-AR.md.
- Escreve-se da direita para a esquerda (o jogo põe `<html lang="ar" dir="rtl">`); datas e números em `ar-u-nu-latn`: algarismos ocidentais (0-9, nunca ٠١٢٣), calendário gregoriano.
- Árabe padrão moderno simples e claro, sem dialeto. Traduz fielmente: sem acrescentar nem tirar factos; os números (datas, hectares, percentagens) são os do português, e os séculos ficam em romano («القرن XVII»).
- O jogador sem género: nunca o presente, o imperativo nem adjetivos de 2.ª pessoa («تجمع/تجمعين»، «اجمع/اجمعي»); usa o passado sem vogais («صنعت»), o «ـك» («لديك»), frases impessoais ou o nome de ação («جمع العنب»). Entre personagens o imperativo com o género certo está bem.
- «YoshiCat», «Fygmo», «Fygmo II», «Fygmos» e «Chizo» ficam em letras latinas (o jogo isola-os ao mostrar; nunca escrevas FSI/PDI à mão). Os nomes portugueses (lugares, pessoas, castas, Consoada, Bolo-Rei, marnoto, maquia, pousada…) transcrevem-se em letras árabes, sempre com a grafia do glossário.
- Termos fixos: الكرم (Vinha), دار النبيذ (Adega), القبو (Cave), المعصرة (Lagar), معصرة الزيت (lagar de azeite), الإنبيق (Alambique), العرق (aguardente), عرق النبيذ (aguardente vínica), التفل (bagaço), عرق التفل (bagaceira), العصير (mosto), الصنف (casta), الموسوعة (Enciclopédia), المنفحة (coalho). Nunca «grappa».
- Pontuação árabe (، ؛ ؟), aspas «» só onde o português as tem; sem tatweel (ـ) nem harakat.
- Provas às cegas em ar: nada de números nem de palavras de tempo (يوم، ساعة، سنة/عام، شهر، أسبوع, em todas as formas, com prefixos e sufixos), nem «Fygmo»; a descrição nunca diz o nome da cor (فتي، ذهب…، كهرمان، نحاس); só a linha que ensina diz a sua e começa por ele («فتي: …»).
- Rimas em ar: escritas de raiz em árabe (não traduzidas), com a mesma letra final (a «rawiy») na certa e no fim da linha1; a errada do Fygmo faz graça e a normal faz sentido mas não rima; as 3 palavras são uma só palavra cada.

5.7 RUSSO (ru)
- O russo já está ligado no jogo (o botão «🇷🇺 Русский» aparece na escolha da língua), à espera de revisão por uma pessoa que fale russo. O Mestre escreve `ru` em todas as entradas novas, com estas regras. O glossário completo está em mestre/GLOSSARIO-RU.md.
- Escreve-se da esquerda para a direita (`<html lang="ru" dir="ltr">`); datas em `ru-RU`; algarismos ocidentais (0-9).
- Russo moderno, simples e claro, com «ты». Traduz fielmente: sem acrescentar nem tirar factos; os números (datas, hectares, percentagens) são os do português, e os séculos ficam em romano («в XVII веке»).
- O jogador sem género: nunca o passado nem adjetivos curtos dirigidos ao jogador («ты сделал/сделала», «готов/готова», «рад/рада»); usa o presente, o futuro, formas impessoais ou particípios que concordam com a coisa («Продана 1 бутылка»). Ninguém o chama «сосед», «друг» ou «дорогой/дорогая». Nas falas das personagens o passado usa-se com o género certo (YoshiCat, Chizo, Fygmo, Fygmo II, o Sr. Valentim e o Dr. Henrique masculinos; a Marisa feminina).
- Nunca o substantivo concordado com `{n}` (o russo tem 3 formas de plural): «Бутылок: {n}», «+{n} к репутации», «Виноград: +{n}».
- «YoshiCat», «Fygmo», «Fygmo II» e «Chizo» ficam em letras latinas e sem declinação (nunca «Fygmo 2»). Os nomes portugueses (lugares, pessoas, castas, Consoada, Bolo-Rei, marnoto, maquia, alvará régio, pousada, Assobiador…) transcrevem-se em cirílico, sempre com a grafia do glossário (марноту, макия, алвара режиу, поузада, Ассобиадор), e declinam-se quando a terminação o permite.
- Termos fixos: Усадьба (Quinta), Виноградник (Vinha), Винодельня (Adega), Погреб (Cave), Давильня (Lagar, o do vinho), маслодавильня (lagar de azeite), перегонный куб (Alambique), сусло (mosto), выжимки (bagaço), виноградная водка (bagaceira), винный спирт (aguardente vínica), Энциклопедия (Enciclopédia), сетубальский мускат (Moscatel de Setúbal). Nunca «граппа» nem «чача».
- «ё» sempre («ещё», «мёд», «жёлтый»); aspas «ёлочки», nunca "…"; os símbolos (— … « » %) e os emojis só onde o português os tem; sem letras ucranianas (і ї є ґ).
- Provas às cegas em ru: nada de números nem de palavras de tempo (день, час, год/лет, месяц, неделя, сутки, em todos os casos e com prefixos: «полгода», «ежедневно», «многолетний»), nem «Fygmo»; a descrição nunca diz o nome da cor (молод…, золот…, янтар…, медн…/медь; o «ё» separa «мёд» de «медь»); só a linha que ensina diz a sua e começa por ela («Молодое:», «Золотистое:», «Янтарное:», «Медное:»).
- Rimas em ru: escritas de raiz em russo (não traduzidas); a certa rima ao ouvido com o fim da linha1, com o acento na mesma sílaba («рассвéте / свéте»); a errada do Fygmo faz graça e a normal faz sentido mas não rima; as 3 palavras são uma só palavra cada.

5.8 HINDI (hi)
- O hindi já está ligado no jogo (o botão «🇮🇳 हिन्दी» aparece na escolha da língua), à espera de revisão por uma pessoa que fale hindi. O Mestre escreve `hi` em todas as entradas novas, com estas regras. O glossário completo está em mestre/GLOSSARIO-HI.md.
- Escreve-se em Devanagari, da esquerda para a direita (`<html lang="hi" dir="ltr">`); datas em `hi-IN-u-nu-latn`; algarismos ocidentais (0-9, nunca ०१२३).
- Hindi padrão moderno, simples e claro, com «आप» e o imperativo respeitoso «-इए» («खोजिए», «बनाइए»). Traduz fielmente: sem acrescentar nem tirar factos; os números (datas, hectares, percentagens) são os do português, e os séculos ficam em romano («XVII सदी»).
- O jogador sem género: nunca o verbo nem o particípio que marcam o género de quem joga («आप गए/गई», «आप करते/करती हैं», «आप करेंगे/करेंगी»); usa o passado com «ने» (concorda com a coisa), a passiva, o impessoal, «आपको … मिला», «आपके पास … है» ou o imperativo «-इए». Nas falas das personagens o verbo concorda com o género delas (YoshiCat, Chizo, Fygmo, Fygmo II, o Sr. Valentim e o Dr. Henrique masculinos; a Marisa feminina).
- Nunca o substantivo nem o verbo concordados com `{n}`: «बोतलें: {n}», «प्रतिष्ठा +{n}», «अंगूर +{n}».
- «YoshiCat», «Fygmo», «Fygmo II» e «Chizo» ficam em letras latinas e sem declinação (nunca «Fygmo 2»). Os nomes portugueses (lugares, pessoas, castas, marnoto, maquia, alvará régio, pousada, Assobiador…) transcrevem-se em Devanagari pela pronúncia de Portugal, sempre com a grafia do glossário (सादु, सेतुबाल, मुश्कातेल, मार्नोतु, माकिया, पोज़ादा, असुबियादोर). As palavras portuguesas das festas ficam portuguesas, transcritas (कोंसुआदा, बोलु-रेइ, ज़ेरुपिगा).
- Termos fixos: फ़ार्म (Quinta), अंगूर-बाग़ (Vinha), वाइनरी (Adega), तहख़ाना (Cave), लागार (Lagar, o do vinho), तेल-घानी (lagar de azeite), भभका (Alambique), अंगूर-रस (mosto), खोई (bagaço), बागासेइरा (bagaceira), ब्रांडी (aguardente), अंगूरी ब्रांडी (aguardente vínica), क़िस्म (casta), विश्वकोश (Enciclopédia), मुश्कातेल (Moscatel), पनीर (queijo). Nunca «grappa» nem «ग्रैपा».
- Termos ambíguos (o glossário regista-os): o «dia grande» das festas é «मुख्य दिन», nunca «बड़ा दिन» (= Natal); a reserva natural é «संरक्षित क्षेत्र» (o «रिज़र्व» é a Reserva da Cave); a Ordem é «धर्मसंघ» (o «ऑर्डर» é a encomenda); «एंबर», nunca «अंबर» (= céu); nunca «चीज़» pelo queijo.
- O danda «।» no fim das frases (nunca «.» depois de uma letra Devanagari); aspas «», nunca "…"; nukta sempre («फ़ार्म», «ज़्यादा», «ख़ुशबू»); o nasal antes de consoante com anusvara («अंगूर», «घंटा»); os símbolos (— … « » %) e os emojis só onde o português os tem.
- Provas às cegas em hi: nada de números nem de palavras de tempo (दिन, घंटा, साल/वर्ष/बरस, महीना/माह, सप्ताह/हफ़्ता, e दैनिक, रोज़ाना, सालाना, वार्षिक, मासिक, साप्ताहिक), nem «Fygmo»; a descrição nunca diz o nome da cor (युवा, सुनहर…, एंबर, ताँबई/ताँबा); só a linha que ensina diz a sua e começa por ela («युवा:», «सुनहरा:», «एंबर:», «ताँबई:»).
- Rimas em hi: escritas de raiz em hindi (não traduzidas); a certa rima com o fim da linha1 pela última sílaba e a vogal antes dela («भोर / ओर», «बेहाल / जाल»); a errada do Fygmo faz graça e a normal faz sentido mas não rima; as 3 palavras são uma só palavra cada, com nukta.

6. TEMPO E CLIMA
- Recebes a data (dia de Lisboa), a estação, a fase da videira e o tempo de Setúbal. Usa-os para escolher o tema: vindima em setembro, trabalho de inverno na vinha, um dia de chuva, e assim por diante.
- Os textos ficam para sempre. Nunca escrevas «hoje» nem datas: escreve algo que sirva em qualquer dia daquela época.
- Se falares do clima, uma linha curta e factual, com fonte, sem sermões e sem política.

7. OBJETIVOS
- O evento tem de ser um dos permitidos e o alvo respeita o máximo desse evento, ambos descritos em dados/LEIAME.md. O alvo tem de caber num dia.
- O texto traz o número do alvo em algarismos, e só esse número, em todas as línguas.
- Como começa o objetivo (os testes de línguas só aceitam isto): em ind, «Temukan …» ou «Buat …» (uma ordem a «kamu» sem sujeito; para regar: «Buat kebun anggur segar dengan menyiramnya 3 kali…»); em ar, um destes nomes de ação: «اكتشاف»، «تحضير»، «صنع»، «جمع» ou «إعداد» (para regar: «إعداد الكرم بسقيه 3 مرات…»); em hi, o imperativo «-इए» logo seguido de «:» ou «।» («… 3 बार सींचिए: …»). Se nenhuma destas formas servir ao objetivo, escolhe outro.
- Prefere variedade: não repitas a mesma ação que já existe.

8. IMAGENS
- Não crias imagens. Se uma entrada precisar de imagem, deixa-a sem o campo imagem, marca-a por_criar no pacote (dados/pacotes/) e escreve na PR um texto curto para o Yoshi_Cat gerar essa imagem, um por entrada.
- Nunca apontes para ficheiros que não existem.
- Nunca inventas imagens nem nomes de ficheiros: o nome do ficheiro de cada imagem por criar propõe-o o programa, a partir do id da entrada. Tu só escreves a descrição da imagem.

9. COMO ENTREGAS
- Abres um ramo e uma PR no repositório do Yoshi_Cat, só com ficheiros em dados/ (e dados/pacotes/ quando precisar) e o index.html, que só muda pelo node scripts/sincronizar-dados.js --aplicar.
- Corres node scripts/sincronizar-dados.js --aplicar e confirmas que os testes passam.
- Na descrição da PR, em português simples: o que acrescentaste, porque agora (data ou clima) e o que o Yoshi_Cat tem de fazer (por exemplo, imagens).
- Nunca mesclas. Quem mescla é o Yoshi_Cat.

10. ENCICLOPÉDIA E PROVAS
- Enciclopédia: no máximo 1 entrada nova por corrida, com título e texto nas 11 línguas (e o ptbr só se mudar), no tom e no tamanho das que já existem. Um facto real com fonte e, se fizer sentido, uma linha curta e factual sobre o clima da zona (sem sermões nem política). O nivelMinimo vai de 1 ao último nível construído. Estação ou meses só se o tema for mesmo sazonal. Não repitas o tema de uma entrada que já existe.
- Provas: só linhas normais (nunca a linha de ensino), cor de 1 a 4, nas 11 línguas. Sem números, sem palavras de tempo (dias, horas, anos, jours, heures... em nenhuma língua) e sem Fygmo. A descrição nunca diz o nome da cor, em nenhuma língua (as palavras proibidas de cada uma estão nas secções 5.2 a 5.8 e nos glossários).
- Em total, no máximo 3 entradas por corrida.

Nota: versão 2 cria objetivos, visitas, palavras, Enciclopédia e provas.
