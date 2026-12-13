# Glossário do russo (русский)

**Estado: parte 1 de 4 (textos base, língua DESLIGADA).** Esta parte traduz `TRANSLATIONS.ru` (todas as chaves de `js/i18n.js`, pela ordem do português), o Proteger, os capítulos, as visitas de `js/visitas.js` e as falas das encomendas. Festas, Estrada, Caderno e `dados/` chegam nas partes 2 e 3; a Enciclopédia e a língua ligada na parte 4. Os termos abaixo estão decididos e são fixos: usam-se sempre, em todas as partes (ecrãs, dados, festas, Estrada, Caderno, Enciclopédia). Um termo novo de uma parte seguinte decide-se aqui primeiro, respeitando estas regras.

## O código da língua: `ru`
No jogo a língua chama-se **`ru`**: `state.lang = 'ru'`, `TRANSLATIONS.ru`, textos `{ pt, en, es, ..., ru }`, botão `btn-lingua-ru` («🇷🇺 Русский», com `data-i18n="lingua.ru"`, como os outros). `<html lang="ru">` (`HTML_LANG_DO_IDIOMA.ru`), datas em `ru-RU` (`LOCALE_DO_IDIOMA.ru`: «суббота, 12.10»). Escreve-se da esquerda para a direita (não está em `RTL_LINGUAS`). A constante que liga e desliga a língua é `LINGUA_RU_ATIVA` (em `js/i18n.js`), hoje `false`: o botão está escondido, o jogo não aceita `ru` e um save com `ru` lê-se como português. Só se liga na parte 4.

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

## Festas (só o que já aparece nesta parte; o resto decide-se na parte 2)
| Português | Russo |
|---|---|
| São Martinho | День святого Мартина |
| castanhas | каштаны |
| jeropiga | жеропига |

## Provas às cegas: cores e palavras proibidas (para a parte 3)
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

## Termos decididos nesta parte (resumo)
Усадьба, мускат, Мускат Рошу, Мускат Граудо, сетубальский мускат, Виноградник, Винодельня, Погреб, Резервный погреб, Резерв, Особый резерв, Кладовая, Давильня, перегонный куб, Дегустационный зал, Зал дегустаторов, Лавка Усадьбы, Дорога, Фиолетовая лоза, Капли, Виноград, Репутация, Знания, Уровень, Глава, Коллекция, Исследовать, Защита, Тетрадь Fygmo, Обход Chizo, Слепая дегустация, Рифма дня, Слова Усадьбы, Книга достижений, Выпуск святого Мартина, Стол Саду (e as outras mesas), Приливная мельница, шлюз, печать, задание, выжимки, виноградная водка, винный спирт, спирт, крепить, партия, разлить по бутылкам, сусло, сбор винограда, обрезка, Молодое / Золотистое / Янтарное / Медное, сеньор Валентин, Мариза, доктор Энрике.
