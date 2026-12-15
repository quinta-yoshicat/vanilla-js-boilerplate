# Glossário do russo (русский)

**Estado: partes 1 a 4 de 4 (língua LIGADA, `LINGUA_RU_ATIVA = true`, à espera de revisão por uma pessoa que fale russo).** A parte 1 traduziu `TRANSLATIONS.ru` (todas as chaves de `js/i18n.js`, pela ordem do português), o Proteger, os capítulos, as visitas de `js/visitas.js` e as falas das encomendas. A parte 2 traduziu as 8 festas (`js/festas.js`), a Estrada (`js/estrada-dados.js`) e o Caderno (`js/caderno.js`), com o bloco `ru` logo a seguir ao `uk`. A parte 3 traduziu `dados/` (visitas, níveis, histórias, capítulos, objetivos, palavras e provas; o campo `ru` logo a seguir ao `uk`). A parte 4 traduziu a Enciclopédia (`ENCYCLOPEDIA_ENTRIES.ru` em `js/explorar.js` e o `ru` das 60 entradas de `dados/enciclopedia.js`), escreveu de raiz as 12 rimas em russo, pôs a Prova às cegas em russo no ecrã (`js/prova.js`) e ligou a língua. Os termos abaixo estão decididos e são fixos: usam-se sempre, em todas as partes (ecrãs, dados, festas, Estrada, Caderno, Enciclopédia). Um termo novo decide-se aqui primeiro, respeitando estas regras.

## O código da língua: `ru`
No jogo a língua chama-se **`ru`**: `state.lang = 'ru'`, `TRANSLATIONS.ru`, textos `{ pt, en, es, ..., ru }`, botão `btn-lingua-ru` («🇷🇺 Русский», com `data-i18n="lingua.ru"`, como os outros). `<html lang="ru">` (`HTML_LANG_DO_IDIOMA.ru`), datas em `ru-RU` (`LOCALE_DO_IDIOMA.ru`: «суббота, 12.10»). Escreve-se da esquerda para a direita (não está em `RTL_LINGUAS`). A constante que liga e desliga a língua é `LINGUA_RU_ATIVA` (em `js/i18n.js`), hoje `true` (parte 4): o botão aparece na escolha da língua, o jogo aceita `ru` e um save com `ru` lê-se em russo. Com a constante a `false` a língua volta a esconder-se (sem botão, e um save com `ru` lê-se como português).

**Fonte**: a Nunito do subconjunto cirílico que já existe (`assets/fontes/nunito-cyrillic-wght-normal.woff2`, `unicode-range` U+0400-045F). Confirmado na tabela `cmap` do ficheiro: tem as 66 letras russas, maiúsculas e minúsculas (ы э ё ъ щ ю я Ё ь й incluídas). As aspas «», o travessão — e as reticências … vêm do subconjunto latino. Sem fonte nova e sem pré-carregamento.

## Regras
- **Russo moderno, simples e claro**, para crianças e adultos. Sem calão, sem palavras raras quando há uma comum, sem anglicismos desnecessários.
- **Tratamento do jogador: «ты»** (como o ucraniano usou «ти»): imperativo e presente da 2.ª pessoa do singular («Сделай», «Возвращайся», «у тебя»).
- **Sem género dirigido ao jogador.** O russo marca o género no passado («ты сделал/сделала») e nos adjetivos curtos («готов/готова», «рад/рада», «должен/должна», «уверен/уверена», «сам/сама»). Nas frases para quem joga nunca se usam. Em vez disso:
  - presente ou futuro («Сегодня виноград уже растоптан», «получишь бонус»);
  - particípio passivo que concorda com a coisa, não com a pessoa («Продана 1 бутылка», «Бутылки повёрнуты», «Получено: …», «Подарено …»);
  - impessoal («Ничего не тратится», «Нужно …», «Сегодняшняя дегустация уже была»);
  - infinitivo nos botões («Отжать», «Накрыть Стол Саду»), imperativo nos objetivos («Вскопай землю…»);
  - nome de ação nos títulos e conquistas, que dizem a qualidade e não a pessoa: «Любознательность» (Curioso), «Мудрость» (Sábio), «На страже истории муската» (Guardião), «Надёжные поставки» (Fornecedor de confiança).
  - Ninguém chama o jogador por uma palavra com género («сосед», «друг», «дорогой/дорогая»). O «anfitrião» do Dr. Henrique é «щедрое гостеприимство».
- **As personagens têm género**: YoshiCat, Chizo, Fygmo, Fygmo II, o Sr. Valentim e o Dr. Henrique são masculinos, a Marisa feminina. Nas falas delas o passado usa-se normalmente («Я обнюхал всю Усадьбу», «Слышал, две свиньи…»).
- **Plurais com {n}.** O russo tem 3 formas depois de um número (1, 21, 31… «бутылка»; 2 a 4, 22 a 24… «бутылки»; 5 a 20, 25 a 30… «бутылок»; e 11 a 14 sempre «бутылок»). Nunca se escreve o substantivo concordado com `{n}`. Usam-se construções que servem para qualquer número:
  - rótulo com o genitivo plural e dois pontos: «Бутылок: {n}», «Дней дегустации: {n}», «Вручено заказов: {n}»;
  - «nome: {n}» quando é uma quantidade a pagar ou a ter: «Нужно винограда: {n}», «Не хватает винограда: {faltam} (у тебя: {tem})», «Обменять на виноград: {n}»;
  - Reputação: sempre **«+{n} к репутации»** (a forma das interfaces de jogo, igual para qualquer número);
  - Uvas e Gotas como prémio: **«Виноград: +{n}», «Капли: +{n}»** (minúscula a meio de uma lista: «виноград: +{n}», «капли: +{n}»);
  - «{n} из 3», «Раунд {n} из 3», «Стих {n} из 3»: servem para qualquer número.
  - Números escritos no texto (1, 3, 5, 6, 10, 30, 100) concordam à mão, porque são fixos: «1 бутылку», «3 единицы», «5 бутылок», «6 часов», «100 капель».
  - Se um dia um texto precisar mesmo da concordância, faz-se com chaves separadas (uma por forma), nunca com o substantivo colado a `{n}`.
- **Os {marcadores} são os do português**, sem acrescentar nem tirar. Nas chaves de `js/i18n.js` os símbolos «—», «·», «×», «…», «+», «%», as aspas «» e os emojis só aparecem onde o português os tem (o teste compara-os chave a chave). Em russo a frase «X — Y» pede muitas vezes um travessão: onde o português não o tem, reescreve-se («Обрезку я считаю разговором с лозой», «Медного в Погребе меньше всего»).
- **Aspas «ёлочки»**: sempre «», nunca "…" nem „…“. Onde o português usa "…" direitas (Proteger: «кто там?») passa a «».
- **Algarismos ocidentais** (0 a 9); os números (datas, hectares, percentagens, quantidades) são os do português.
- **«ё» sempre** (decidido): escreve-se «ё» em todas as palavras que o têm, em todo o jogo, também nos dados e na Enciclopédia: «ещё», «её», «всё» (tudo), «мёд», «пчёлы», «жёлтый», «тёплый», «чёрный», «лёгкий», «вперёд», «даёт», «идёт», «пёс», «повёрнуты», «вручён», «Ждёт». O teste recusa «еще», «ее», «мед», «пчел», «желт», «тепл», «черн», «вперед». Graças a isso, «мёд» (mel) nunca se confunde com «медь» (cobre) nas provas às cegas.
- **Vinho e aguardente**: o jogo fala deles sem rodeios, como nas outras línguas, com o termo comum e neutro.
- **Aguardente (decidido)**: «винный спирт» (aguardente vínica), «спирт» (a aguardente dos barris do Proteger e da Adega), «выжимки» (bagaço), «виноградная водка» (bagaceira). **Nunca «граппа»/«grappa»** (é um nome protegido italiano) e nunca «чача» (é georgiana). A bagaceira conta-se em «бутылка виноградной водки» e serve-se em «рюмка».
- **Letras**: cirílico russo, mais as letras latinas dos nomes que ficam em latim (YoshiCat, Fygmo, Fygmo II, Chizo, Telegram, state.js…). Nunca uma palavra com letras latinas e cirílicas misturadas (por exemplo um «с» latino dentro de uma palavra russa) e nunca letras só ucranianas (і ї є ґ).

## Nomes que não se traduzem (em letras latinas)
A mesma regra do ucraniano: as personagens inventadas do jogo ficam **em letras latinas e não se declinam**.

| Português | Russo | Nota |
|---|---|---|
| YoshiCat | YoshiCat | latino, sem declinação, sem «_» |
| Fygmo, Fygmo II | Fygmo, Fygmo II | latino, sem declinação; sempre «II» romano, **nunca «Fygmo 2»** |
| os Fygmos | Fygmo | «Тетрадь Fygmo» (Caderno dos Fygmos) |
| Chizo | Chizo | latino, sem declinação («Разбуди Chizo») |

## Nomes portugueses: transcrição cirílica (regra única)
Lugares, pessoas, castas e palavras portuguesas mantidas **transcrevem-se em cirílico**, sempre com o mesmo esquema (pronúncia de Portugal), e declinam-se como palavras russas quando a terminação o permite («в Сетубале», «из Азейтана», «Стол Палмелы»); as que acabam em -у, -и, -е ou -о ficam invariáveis («Стол Саду», «из Ливраменту»).

Esquema: s/z antes de consoante ou no fim → ш/ж («Sesimbra» é exceção: s entre vogais → з); j e g antes de e/i → ж; lh → ль; nh → нь; ão → ан; ei → ей; ç e c antes de e/i → с; qu → к; x → ш; o final átono → у; e final átono → е (ou desaparece onde o russo já o usa assim); h inicial não se escreve.

| Português | Russo |
|---|---|
| Setúbal | Сетубал |
| Sado | Саду |
| Arrábida | Аррабида |
| Azeitão | Азейтан |
| Palmela | Палмела |
| Sesimbra | Сезимбра |
| Alcácer | Алкасер |
| Montado | Монтаду |
| Mourisca | Моуришка |
| Livramento | Ливраменту |
| Alentejo (Rafeiro do Alentejo) | Алентежу (пёс породы рафейру ду Алентежу) |
| Casa Bocage | Дом Бокаже |
| Moscatel Roxo (casta) | Мускат Рошу (decl.: «бокал Муската Рошу») |
| Moscatel Graúdo (casta) | Мускат Граудо |
| Castelão | Каштелан |
| arroz carolino | рис каролину |
| Consoada | Консоада |
| Bolo-Rei | Болу-Рей |
| Folar | Фолар |
| Manjerico | Манжерику |
| Sardinhada | Сардиньяда |
| Arraial | Арраял |
| Janeiras | Жанейраш |
| Jeropiga / jeropiga | Жеропига / жеропига (minúscula a meio da frase, como em pt) |
| rabanadas | рабанадаш |
| filhós | фильош |
| água-pé | агуа-пе |
| marnoto | марноту |
| redura | редура |
| desbóia | дежбойя |
| entrecasco | энтрекашку |
| maquia | макия |

Maiúsculas como em português (Consoada, Bolo-Rei, Folar… com maiúscula; jeropiga, rabanadas, filhós, água-pé com minúscula a meio da frase).

## Lugares e recursos da Quinta
| Português | Russo |
|---|---|
| Quinta (a quinta do jogo) | Усадьба (com maiúscula quando o pt diz «a Quinta»; «усадьба» nos nomes de nível) |
| Quinta do Moscatel / YoshiCat e a Quinta do Moscatel | Мускатная усадьба / YoshiCat и Мускатная усадьба |
| Moscatel (o vinho) | мускат (minúscula, como os vinhos em russo) |
| Moscatel de Setúbal | сетубальский мускат |
| Enciclopédia do Moscatel | Энциклопедия муската |
| Casa do Moscatel (nível 6) | Дом муската |
| Vinha | Виноградник / виноградник |
| Adega | Винодельня |
| Cave | Погреб |
| Cave de Reserva / Reserva | Резервный погреб / Резерв |
| Reserva Especial | Особый резерв |
| Despensa | Кладовая |
| Lagar | Давильня (com maiúscula onde o pt tem «Lagar»; «в давильне» onde tem «no lagar») |
| pisar as uvas | топтать виноград |
| Alambique | перегонный куб |
| Câmara (de provas) | Дегустационный зал |
| Câmara de Provadores (nível 9) | Зал дегустаторов |
| Loja da Quinta | Лавка Усадьбы |
| Estrada | Дорога |
| Cepa Roxa | Фиолетовая лоза |
| Gotas | Капли |
| Uvas | Виноград |
| Reputação | Репутация («+{n} к репутации») |
| Conhecimento | Знания |
| Nível | Уровень |
| Capítulo | Глава |
| Coleção | Коллекция |
| Garrafas de Coleção | Коллекционные бутылки |
| Explorar | Исследовать |
| Proteger / Proteger a Quinta | Защита / Защитить Усадьбу |
| Perfil | Профиль |
| Definições | Настройки |
| garrafa | бутылка |
| barril / barrica | бочка |
| rolha / cortiça | пробка |
| encomenda | заказ («Вручи заказ») |
| visita | гость |
| oferta | подарок |
| Conquistas / Livro de Conquistas | Достижения / Книга достижений |
| Prova às cegas | Слепая дегустация |
| Rima do dia | Рифма дня |
| Palavras da Quinta | Слова Усадьбы |
| Caderno dos Fygmos | Тетрадь Fygmo |
| Ronda do Chizo | Обход Chizo |
| Edição São Martinho | Выпуск святого Мартина |
| Mesa do Sado, de Azeitão, de Sesimbra, de Palmela, de Alcácer, do Montado | Стол Саду, Стол Азейтана, Стол Сезимбры, Стол Палмелы, Стол Алкасера, Стол Монтаду |
| Moinho de Maré (da Mourisca) | Приливная мельница (Моуришка) |
| comporta | шлюз |
| selo (dos objetivos do dia) | печать |
| objetivo (do dia) | задание |
| porcos | свиньи (o focinho: «пятачок») |
| estacas | подпорки |
| bacelos | саженцы |

## Vinho e destilação
| Português | Russo |
|---|---|
| bagaço | выжимки («1 порция выжимок») |
| bagaceira | виноградная водка («бутылка/рюмка виноградной водки») |
| aguardente vínica | винный спирт |
| aguardente (barril do Proteger) | спирт («бочка со спиртом») |
| destilar | перегнать |
| fortificar | крепить (o botão «Крепить», o objetivo «Крепи партию вина») |
| lote | партия |
| engarrafar | разлить по бутылкам (botão curto: «Разлить сейчас») |
| prensar | отжать |
| rodar as garrafas | повернуть бутылки |
| mosto | сусло |
| maceração pelicular | мацерация на кожице |
| vindima | сбор винограда |
| poda / podar | обрезка / обрезать |
| casta | сорт винограда |
| videira / cepa | лоза |
| cacho | гроздь |
| copo (de bagaceira) / copo (de prova) | рюмка / бокал |
| cores das garrafas: Jovem, Dourado, Âmbar, Cobre | Молодое, Золотистое, Янтарное, Медное (neutro: o vinho; «Твоё Янтарное из Резерва») |
| míldio / oídio | милдью / оидиум |

## Pessoas
| Português | Russo |
|---|---|
| Sr. Valentim | сеньор Валентин (como nome isolado e no início da frase: «Сеньор Валентин») |
| Marisa | Мариза |
| Dr. Henrique | доктор Энрике (como nome isolado: «Доктор Энрике») |
| «ao Sr. Valentim», «à Marisa», «ao Dr. Henrique» (`oferta.a.*`) | сеньору Валентину, Маризе, доктору Энрике (dativo: «Подарено {nome}: {bem}», «Заказ вручён {nome}!») |
| enólogo / trabalhadora da vindima / provador | винодел / сборщица винограда / дегустатор |
| Sr. X / Dona X (vizinhos) | сеньор X / сеньора X (nome transcrito: Sr. Joaquim → сеньор Жоакин) |
| `{nome}` no nominativo (`visita.nome.*`) | nunca depois de uma preposição que pede outro caso: «Заказ ({nome})», «Сегодня в Усадьбе: {nome}» |
| `{dia}` (data `ru-RU`, «суббота, 12.10») | nunca depois de «до»: «Срок: {dia}» |

## Festas (parte 2)
Nas festas a opção certa de cada cena é a mesma do português (o mesmo índice); os {marcadores}, os números, os emojis, o travessão e as reticências são os do pt (as aspas direitas do pt passam a «»). As frases que dizem o que quem joga já fez ficam sem género: particípio que concorda com a coisa («Сегодня жеропига уже сделана», «Сегодня сардины уже пожарены», «Сувенир на сегодня уже куплен»), «уже позади» («Сегодняшнее шествие уже позади»), ou impessoal («На этот раз ошибка…», «Ночь прошла не так, как хотелось»). O fim de uma derrota é sempre «Ничего не потеряно.»; o da Fava (Reis) «Это ничего не стоило». Os Fygmos no plural são «оба Fygmo» (sem declinar).

| Português | Russo |
|---|---|
| É … na Quinta! (faixa) | В Усадьбе … ! («В Усадьбе Рождество!») |
| os prémios contam a dobrar | Награды удваиваются |
| já feita hoje | сегодня уже сделано |
| (Modo de teste: nada ficou gravado.) | (Тестовый режим: ничего не сохранено.) |
| Voltar | Назад |
| São Martinho / dia de São Martinho | День святого Мартина |
| verão de São Martinho | лето святого Мартина |
| castanhas / assador | каштаны / жаровня (o tabuleiro: противень) |
| vinho novo | молодое вино (minúscula; não é a cor «Молодое») |
| Natal | Рождество |
| Consoada (ceia) / Missa do Galo | Консоада / Полуночная месса |
| bacalhau | треска (сушёная треска) |
| presépio | рождественский вертеп |
| Bolo-Rei / bolo-rei | Болу-Рей / болу-рей (não se declina: «к болу-рей») |
| fava (do bolo-rei) | боб |
| frutas cristalizadas | цукаты |
| Doces da Quinta | Сладости Усадьбы |
| Carnaval / terça-feira de Carnaval / Quarta-feira de Cinzas | Карнавал / карнавальный вторник / Пепельная среда |
| Corso | Шествие |
| Fantasias | Костюмы |
| mascarado / Quem Está Mascarado? | ряженый / Кто под маской? |
| Páscoa / domingo de Páscoa | Пасха / пасхальное воскресенье |
| Folar | Фолар (declina-se: «рядом с фоларом») |
| Amêndoas | Миндаль (засахаренный миндаль) |
| Os Ovos | Яйца |
| Dia de Reis / Reis | День волхвов |
| Ano Novo | Новый год |
| Janeiras / Cantar as Janeiras | Жанейраш / Петь Жанейраш (plural, não se declina) |
| Bolo-Rei de Reis | Болу-Рей ко Дню волхвов |
| Santos Populares | Народные праздники святых |
| Santo António, São João, São Pedro | святой Антоний, святой Иоанн, святой Пётр |
| Manjerico | Манжерику (não se declina) |
| quadra (do manjerico) | четверостишие |
| bolota | жёлудь |
| Sardinhada | Сардиньяда (declina-se: «для сардиньяды») |
| Arraial / arraial | Арраял / арраял (declina-se: «на арраяле») |
| fogueira | костёр |
| Feira de Sant'Iago / Parque Sant'Iago | Ярмарка Сантьягу / парк Сантьягу (sem apóstrofo) |
| dia de São Tiago | день святого Иакова |
| banca / artesanato / artesão | прилавок / изделие мастера / мастер |
| Festa das Vindimas de Palmela | Праздник сбора винограда в Палмеле |
| cortejo / carro (do cortejo) | шествие / повозка |
| mosto novo | свежее сусло |
| Rainha das Vindimas | Королева сбора винограда |
| Dona Lurdes, a vindimadora | сеньора Лурдеш, сборщица винограда |
| jeropiga | жеропига |

## Estrada (parte 2)
Os vizinhos chamam-se **«Сеньор X» / «Сеньора X»** (com maiúscula, porque o nome aparece sozinho no cartão; a meio da frase «сеньор Жоакин»), com o nome transcrito pelo esquema acima; o Tomás é só «Томаш». O papel começa com minúscula, como em pt. Ninguém chama o jogador «vizinho»: o «vizinho» do pt cai («Leva lá uma torta, vizinho!» → «Бери торт!»). Os séculos ficam em numeração romana («в конце XIX века»), como em pt; os anos são os do pt («с 1999», «в 1876»).

| Português | Russo |
|---|---|
| Dona Amélia, queijeira de Azeitão | Сеньора Амелия, сыровар из Азейтана |
| Sr. Joaquim, salineiro do Sado | Сеньор Жоакин, солевар с Саду |
| Tomás, apicultor de Sesimbra | Томаш, пчеловод из Сезимбры |
| Sr. Armindo, pescador do Sado | Сеньор Арминду, рыбак с Саду |
| Dona Natália, pasteleira de Azeitão | Сеньора Наталия, кондитер из Азейтана |
| Sr. Albano, apanhador de pinha de Alcácer | Сеньор Албану, сборщик шишек из Алкасера |
| Dona Fernanda, arrozeira da Comporta | Сеньора Фернанда, рисовод из Компорты |
| Sr. Anselmo, tirador de cortiça do montado | Сеньор Анселму, сборщик пробки из монтаду |
| Dona Rosa, apanhadora de ervas da Arrábida | Сеньора Роза, собирательница трав из Аррабиды |
| Sr. Álvaro, criador de ostras do Sado | Сеньор Алвару, устричник с Саду |
| Dona Lurdes, vindimadora de Palmela | Сеньора Лурдеш, сборщица винограда из Палмелы |
| Sr. Zeferino, pescador de Sesimbra | Сеньор Зеферину, рыбак из Сезимбры |
| Dona Maria, peixeira do Mercado do Livramento | Сеньора Мария, торговка рыбой на рынке Ливраменту |

Bens (os mesmos nomes dos pedidos das Mesas, decididos na parte 1):

| Português | Russo |
|---|---|
| Queijo de Azeitão | Сыр из Азейтана |
| Sal do Sado | Соль с Саду |
| Mel de Sesimbra | Мёд из Сезимбры |
| Choco do Sado (choco frito) | Каракатица с Саду (жареная каракатица) |
| Torta de Azeitão | Торт из Азейтана |
| Pinhão de Alcácer | Орешки пинии из Алкасера (pinheiro-manso: итальянская сосна; pinha: шишка) |
| Arroz Carolino do Sado | Рис каролину с Саду |
| Cortiça do Montado | Пробка из Монтаду (sobreiro: пробковый дуб) |
| Ervas da Arrábida | Травы из Аррабиды |
| Ostras do Sado | Устрицы с Саду |
| Castelão de Palmela | Каштелан из Палмелы |
| Peixe-espada preto de Sesimbra | Чёрная рыба-сабля из Сезимбры |
| Peixe do Livramento | Рыба из Ливраменту |

Lugares (transcrição): Beira → Бейра, Mitrena → Митрена, Pontal → Понтал, Alcácer do Sal → Алкасер-ду-Сал, Possanco → Посанку, Tróia → Троя, Zimbramel → Зимбрамел, Comporta → Компорта, Museu do Arroz → Музей риса, Parque Natural da Arrábida → природный парк Аррабида, Convento da Arrábida → монастырь Аррабиды, Tejo → Тежу, Mercado do Livramento → рынок Ливраменту, Península de Setúbal → полуостров Сетубал; estuário → эстуарий, salinas → солеварни, azulejos → изразцы азулежу.

## Caderno dos Fygmos (parte 2)
As páginas são escritas pelos Fygmos (masculinos): o passado de quem escreve usa-se normalmente («Я уже измерил», «Я изучил»). A carta da Adega começa «Дорогой YoshiCat:» (o YoshiCat é masculino e é chamado pelo nome) e assina «F. и F2.»; «P.S.» fica em latim. «3.ª tentativa» → «3-я попытка». A aguardente do Caderno é a da fortificação: «винный спирт».

## Dados (parte 3)
Os textos de `dados/` levam o campo `ru` logo a seguir ao `uk`. O jogo aceita-o (texto não vazio, sem < > &) e guarda-o, mas nunca o exige; o texto publicado (pt, en, es) não muda. Os números são os do pt, com os séculos em numeração romana como em pt («в XII веке», «в XVI и XVII веках»); os anos dizem «году» («в 1980 году»). A sigla DOP fica em latim, como no ecrã das Palavras.

- **Histórias:** quem fala é o YoshiCat (masculino: «я остался», «я его удержал»); com o Chizo, «Мы с Chizo…». «Abriu: …» é «Открыто: …», como na parte 1.
- **Capítulos:** o objetivo é sempre «Открой 3 истории … в Энциклопедии.».
- **Objetivos:** o ru traz o número do alvo em algarismos, e só esse («Сделай 3 компостные кучи…»); concorda à mão porque é fixo.
- **Níveis:** «Мускат» + o lugar no genitivo (ou invariável): Мускат Аррабиды, Мускат Саду, Мускат Палмелы, Мускат Азейтана, Мускат Сезимбры, Мускат Сетубала, Мускат Алкасера, Мускат Компорты, Мускат Монтаду, Мускат Поэта, Мускат Фаваюша, Мускат Алту-Дору, Мускат Рабелу.
- **Palavras da Quinta:** o ecrã já mostra a palavra portuguesa; a explicação não a repete, nem em latim nem transcrita (salvo onde o pt a repete: «алвара режиу»). A primeira letra segue o pt (maiúscula ou minúscula).

| Português | Russo |
|---|---|
| Serra da Arrábida | горы Аррабиды |
| Reserva da Biosfera / UNESCO | биосферный заповедник / ЮНЕСКО |
| Reserva Natural; Zona Húmida de Importância Internacional (Ramsar) | природный заповедник; водно-болотное угодье международного значения (Рамсарская конвенция) |
| golfinhos / roaz | дельфины (a palavra «roaz»: крупный дельфин) |
| castelo / mouros / Ordem de Santiago | замок / мавры / Орден Сантьягу |
| D. Sancho I / D. Afonso Henriques | король Саншу I / король Афонсу Энрикеш |
| Hermenegildo Capelo, Roberto Ivens | Эрменежилду Капелу, Роберту Ивенс |
| pousada | поузада (declina-se: «стал поузадой») |
| Forte de São Filipe / Filipe II de Espanha | форт Сан-Филипе / Филипп II Испанский |
| Tróia / Comporta / Mondego / Tejo | Троя / Компорта / Мондегу / Тежу |
| salinas / salineiro / redura / marnoto | солеварни / солевар / редура / марноту |
| montado / sobreiro / tiragem (tirada) | монтаду / пробковый дуб / съём (снятие коры) |
| Assobiador (sobreiro de Águas de Moura) | Ассобиадор (Агуаш-де-Моура) |
| Casa Bocage / Manuel Maria Barbosa du Bocage | Дом Бокаже / Мануэл Мария Барбоза ду Бокаже |
| Lisboa / Macau / Porto | Лиссабон / Макао / Порту |
| Douro / Alto Douro / Favaios | Дору / Алту-Дору / Фаваюш (decl.: «Фаваюша») |
| Moscatel de Alexandria / Moscatel Galego Branco (castas) | Мускат Александрийский / Мускат Галегу Бранку |
| miradouro / marco de pedra | смотровая площадка / каменный столб |
| barco rabelo / pipas / vela quadrada | лодка рабелу / бочки / прямой парус |
| arroz malandro / arroz de marisco / de tamboril | рис маландру / рис с морепродуктами / с морским чёртом |
| lagar de azeite (maquia, galga, seira) | маслодавильня (a «Давильня» é só a do vinho) |
| maquia | макия (a paga em azeite) |
| alvará régio | алвара режиу |
| azeite / azeitona | оливковое масло / оливки |
| coalho / soro / cardo | закваска / сыворотка / чертополох |
| colmeia / néctar / apicultor | улей / нектар / пчеловод |
| colhereiro | колпица |
| flor de sal / cristalizador | цветок соли / кристаллизационный бассейн |
| bacelo / pousio / souto / pinhal / regadio | саженец / пар / каштановая роща / сосновый лес / орошаемая земля |
| vinho generoso / torna-viagem | крепкое вино / вино, вернувшееся из плавания |

### Nível 25 (Minho, Vinho Verde)
Os termos do nível 25 («Moscatel do Minho»: `dados/niveis.js`, a `historia_25`, o `cap25` e as entradas `verde_1908`, `verde_ramada` e `verde_alvarinho`), tal como lá estão escritos.

| Português | Russo | Nota |
|---|---|---|
| Minho | Минью | invariável («Зелёный край Минью», «Зелени Минью») |
| Vinho Verde / Vinhos Verdes | Винью-Верде | o vinho e a região, invariável («о Винью-Верде», «Регион Винью-Верде») |
| Monção e Melgaço | Монсан-и-Мелгасу | masculino («Его окружают горы») |
| Alvarinho | Алваринью | «родина сорта Алваринью» |
| ramada / ramadas | рамада / рамады | declina-se: «на рамаде», «на рамады» |
| Moscatel do Minho (nível 25) | Мускат Минью | como «Мускат Порту» (nível 24) |

## Enciclopédia (parte 4)
As 94 entradas (34 de `js/explorar.js`, em `ENCYCLOPEDIA_ENTRIES.ru`, pela ordem e com os campos de `pt`; 60 de `dados/enciclopedia.js`, com o `ru` logo a seguir ao `uk` no título e no texto). Imagens, meses, estações e níveis iguais ao `pt` (entradas sem imagem continuam sem imagem). Texto informativo na 3.ª pessoa; onde o `pt` fala ao jogador no passado («Aprendeste com os antigos vinhateiros…») o russo diz-o no presente («Старые виноградари учат: …»). Os números são os do `pt` («13-й», «40-я» para 13.ª e 40.ª; «60-х годов» para «anos 60»; os séculos em romano). Os símbolos (— « » %) só onde o `pt` os tem: onde o russo pediria «X — Y», escreve-se «X: …», «X называют …» ou «Это …». Em latim só YoshiCat, Fygmo, Chizo, as siglas DOP e DOC (como no ecrã das Palavras) e o latim «consolata» citado na Consoada.

| Português | Russo |
|---|---|
| Alambique | перегонный куб (minúscula a meio da frase) |
| Torna-Viagem | вино, вернувшееся из плавания |
| vinhos generosos / Porto, Madeira, Carcavelos | крепкие вина / портвейн, мадера, каркавелуш |
| Região Demarcada de Setúbal / demarcação | демаркированный регион Сетубал / демаркация |
| pintor (o pintor da uva) | пинтор (entre aspas, como em pt) |
| Moscatel Graúdo | Мускат Граудо |
| curtimenta | куртимента (Куртимента no título) |
| eutipiose | эутипоз (Эутипоз no título) |
| magusto | магушту (Магушту no título) |
| aletria | алетрия |
| Missa do Galo | Полуночная месса |
| Dia de Reis / Reis Magos | День волхвов / волхвы |
| Entrudo / Enterro do Bacalhau | Энтруду / Похороны трески, Энтерру-ду-Бакальяу |
| caretos / Podence / Trás-os-Montes | каретуш (Каретуш no título) / Поденсе / Траз-уш-Монтеш |
| Olhão / Ponta Delgada / Açores | Ольян / Понта-Делгада / Азорские острова |
| Confeitaria Nacional | кондитерская Конфейтария Насьонал |
| Santos Populares / marchas / arraiais | Народные праздники святых / шествия / арраялы |
| estufa (armazém do Moscatel) | эштуфа (entre aspas, como em pt) |
| galga / seiras | галга / сейры |
| golfinho-roaz | крупный дельфин |
| covos | ловушки, которые называют кову |
| íbis-preta / colhereiro | каравайка / колпица |
| sugador das pinhas | сосновый клоп |
| DOP / DOC Palmela | DOP / DOC Палмела (siglas em latim) |
| ICNF | Институт охраны природы и лесов (sem a sigla) |
| Herdade da Mourisca | поместье Эрдаде-да-Моуришка |
| Tróia / garum | Троя / гарум |
| Salacia | Салация |
| Lurdes (Dona Lurdes, vindimadora) | Сеньора Лурдеш, сборщица винограда |
| José Maria da Fonseca / Venâncio da Costa Lima | Жозе Мария да Фонсека / Венансиу да Кошта Лима |
| Vila Nogueira de Azeitão / Palácio dos Duques de Aveiro | Вила-Ногейра-де-Азейтан / Дворец герцогов Авейру |
| Torta de Azeitão / O Cego | Торта из Азейтана / О Сегу («Слепой») |
| Cabo Espichel / Senhora do Cabo | мыс Эшпишел / Богоматерь Мыса |
| peixe-espada preto / espinhel, «aparelho» | чёрная рыба-сабля / ярусная снасть, «апарелью» |
| Alcácer do Sal | Алкасер-ду-Сал |
| Alijó / Baixo Corgo / Cima Corgo / Douro Superior | Алижо / Байшу-Коргу / Сима-Коргу / Верхнее Дору |
| Carta Régia / Companhia Geral da Agricultura das Vinhas do Alto Douro | королевская грамота / Генеральная компания сельского хозяйства виноградников Алту-Дору |
| Vila Nova de Gaia / Porto (cidade) / São João do Porto | Вила-Нова-ди-Гая / Порту / праздник святого Иоанна в Порту |
| Moscatel Clássico | классический мускат |
| Terra Fria, Padrela, Soutos da Lapa, Marvão-Portalegre, Viseu, Guarda, Alto Alentejo | Терра-Фрия, Падрела, Соутуш-да-Лапа, Марван-Порталегре, Визеу, Гуарда, Алту-Алентежу |
| Longal, Martaínha, Judia, Colarinha | Лонгал, Мартаинья, Жудия, Коларинья |
| Universidade do Algarve, Castro Marim | Университет Алгарве, Каштру-Марим |
| Serra da Estrela | Серра-да-Эштрела |
| Possanco | Посанку |
| Tomar / Cortes / Manteigadas | Томар / Кортесы / Мантейгадаш |

## Rimas em russo
As 12 rimas de `dados/rimas.js` têm `ru` (logo a seguir ao `uk`), **escritas de raiz em russo**, não traduzidas: o tema de cada uma é o do `pt` (o Chizo de ronda, os Fygmo de noite, o Moscatel no Погреб…), mas o verso e a rima são outros. A certa rima ao ouvido com a última palavra da linha1, com o acento na mesma sílaba («рассвéте / свéте», «кустóв / готóв», «вокрýг / звук», «рáно / фонтáна»); a errada do Fygmo faz graça para crianças («огурце», «авокадо», «бутерброд», «бегемота», «космонавт») e a normal faz sentido na frase mas não rima. Cada palavra é uma só palavra, com «ё» sempre («шлёпнулся», «поёт»). O teste confere a rima de forma aproximada (os 2 últimos sons, com o ensurdecimento final); o acento confere-o quem escreve.

## Provas às cegas: cores e palavras proibidas
A descrição de uma prova **nunca diz o nome da cor**, não tem **números**, não fala em **Fygmo** e não usa **palavras de tempo**. Só a linha que ensina uma cor diz a sua.

Nomes das cores (raízes recusadas na descrição):
| Cor | Russo | Raiz recusada |
|---|---|---|
| 1 Jovem | Молодое | `молод-` (молодой, молодость…) |
| 2 Dourado | Золотистое | `золот-` (золото, золотистый, позолота…) |
| 3 Âmbar | Янтарное | `янтар-` (янтарь, янтарный…) |
| 4 Cobre | Медное | `медн-` e «медь», «меди», «медью» (palavra inteira). «мёд» (mel), «медовый», «медленно» não contam: o mel escreve-se sempre com «ё» |

Palavras de tempo recusadas (palavra inteira, em todos os casos, singular e plural), com os prefixos comuns «пол-», «полу-» e «еже-» (полдня, полчаса, полгода, полмесяца, ежедневно, ежечасно, ежегодно, ежемесячно, еженедельно):
- **день**: день, дня, дню, днём, дне, дни, дней, дням, днями, днях — atenção: «на дне» (no fundo do copo) também é recusado; escreve-se «в глубине бокала»;
- **час**: час, часа, часу, часом, часе, часы, часов, часам, часами, часах — «часы» (relógio) também é recusado, por ser igual;
- **год / лет**: год, года, году, годом, годе, годы, годов, годам, годами, годах, лет, e «годов-» (годовой, годовалый);
- **месяц**: месяц, месяца, месяцу, месяцем, месяце, месяцы, месяцев, месяцам, месяцами, месяцах;
- **неделя**: неделя, недели, неделе, неделю, неделей, недель, неделям, неделями, неделях;
- e as palavras compostas com estas raízes depois de um número ou «много-/несколько-» (двухдневный, трёхлетний, многолетний, шестимесячный, двухнедельный, двухчасовой), e «сутки/суток».
- Palavras parecidas que **não** contam: «сейчас», «летний» (de verão), «годный», «полёт».

## Termos decididos na parte 1 (resumo)
Усадьба, мускат, Мускат Рошу, Мускат Граудо, сетубальский мускат, Виноградник, Винодельня, Погреб, Резервный погреб, Резерв, Особый резерв, Кладовая, Давильня, перегонный куб, Дегустационный зал, Зал дегустаторов, Лавка Усадьбы, Дорога, Фиолетовая лоза, Капли, Виноград, Репутация, Знания, Уровень, Глава, Коллекция, Исследовать, Защита, Тетрадь Fygmo, Обход Chizo, Слепая дегустация, Рифма дня, Слова Усадьбы, Книга достижений, Выпуск святого Мартина, Стол Саду (e as outras mesas), Приливная мельница, шлюз, печать, задание, выжимки, виноградная водка, винный спирт, спирт, крепить, партия, разлить по бутылкам, сусло, сбор винограда, обрезка, Молодое / Золотистое / Янтарное / Медное, сеньор Валентин, Мариза, доктор Энрике.

## Termos decididos na parte 2 (resumo)
Рождество, Консоада, Полуночная месса, Болу-Рей (não se declina), боб, цукаты, Сладости Усадьбы, Карнавал, Шествие, Костюмы, ряженый, Пепельная среда, Пасха, Фолар, засахаренный миндаль, День волхвов, Жанейраш, Народные праздники святых, святой Антоний / Иоанн / Пётр, Манжерику, четверостишие, жёлудь, Сардиньяда, Арраял, костёр, Ярмарка Сантьягу, день святого Иакова, прилавок, изделие мастера, Праздник сбора винограда в Палмеле, повозка, свежее сусло, Королева сбора винограда, «Сеньор X / Сеньора X» para os vizinhos, os 13 bens da Estrada, «Награды удваиваются», «Ничего не потеряно».

## Termos decididos na parte 3 (resumo)
Мускат + lugar nos níveis (Мускат Аррабиды … Мускат Рабелу), горы Аррабиды, биосферный заповедник, поузада, Ассобиадор, алвара режиу, маслодавильня, Фаваюш, Алту-Дору, рабелу, Мускат Александрийский, Мускат Галегу Бранку, «Открой 3 истории … в Энциклопедии», «Открыто: …», as provas às cegas (Молодое / Золотистое / Янтарное / Медное na linha que ensina; sem palavras de tempo, números nem Fygmo).

## Termos decididos na parte 4 (resumo)
перегонный куб, вино, вернувшееся из плавания, пинтор, куртимента, эутипоз, магушту, алетрия, Полуночная месса, День волхвов, Энтруду, Похороны трески, каретуш, Траз-уш-Монтеш, Народные праздники святых, эштуфа, галга, сейры, крупный дельфин, кову, сосновый клоп, DOP / DOC (siglas em latim), Институт охраны природы и лесов (ICNF), Сеньора Лурдеш, Торта из Азейтана, чёрная рыба-сабля, «апарелью», классический мускат, as 12 rimas escritas de raiz.
