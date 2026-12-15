# Glossário do hindi (हिन्दी)

**Estado: partes 1 a 4 de 4 (língua LIGADA, `LINGUA_HI_ATIVA = true`, à espera de revisão por uma pessoa que fale hindi).** A parte 4 traduziu a Enciclopédia (as 34 entradas de `js/explorar.js` e as 60 de `dados/enciclopedia.js`), escreveu de raiz as 12 rimas em hindi, pôs o `hi` nas provas do ecrã (`js/prova.js`) e ligou a língua; os termos novos estão nas secções «Enciclopédia (parte 4)» e «Rimas em hindi». A parte 3 traduziu os textos de `dados/` (visitas, níveis, histórias, capítulos, objetivos, Palavras da Quinta e Prova às cegas); os termos novos e o registo dos termos ambíguos estão na secção «Dados (parte 3)». A parte 2 traduziu as 8 festas (`js/festas.js`), os textos da Estrada (`js/estrada-dados.js`) e as 15 páginas do Caderno (`js/caderno.js`); os termos novos estão na secção «Festas, Estrada e Caderno (parte 2)». A parte 1 traduziu `TRANSLATIONS.hi` (todas as chaves de `js/i18n.js`, pela ordem do português, e `lingua.hi` em todos os blocos), o Proteger (`js/proteger.js`), os capítulos (`js/capitulos.js`), as visitas de `js/visitas.js` (personagens, textos e falas da bagaceira) e as falas das encomendas (`js/encomendas.js`). Os termos abaixo foram escritos de raiz para o hindi (não são adaptados de outra língua), estão decididos e são fixos: usam-se sempre, em todas as partes. Um termo novo decide-se aqui primeiro, respeitando estas regras.

## O código da língua: `hi`
No jogo a língua chama-se **`hi`**: `state.lang = 'hi'`, `TRANSLATIONS.hi`, textos `{ pt, en, es, ..., hi }`, botão `btn-lingua-hi` («🇮🇳 हिन्दी», com `data-i18n="lingua.hi"`, como os outros; o nome da língua escreve-se «हिन्दी», a grafia pedida para o botão, mesmo sendo exceção à regra do anusvara abaixo). `<html lang="hi">` (`HTML_LANG_DO_IDIOMA.hi`), datas em **`hi-IN-u-nu-latn`** (`LOCALE_DO_IDIOMA.hi`): algarismos ocidentais e calendário gregoriano, com os meses e os dias em hindi («शनिवार, 10 अक्टूबर 2026»; nas encomendas «शनिवार, 10/10»; meses जनवरी फ़रवरी मार्च अप्रैल मई जून जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर). Escreve-se da esquerda para a direita (não está em `RTL_LINGUAS`), e os nomes em letras latinas não se isolam (isso é só do árabe). A constante que liga e desliga a língua é `LINGUA_HI_ATIVA` (em `js/i18n.js`), hoje `true`: o botão aparece na escolha da língua (12 botões). Com ela a `false` o botão esconde-se, o jogo recusa `hi` e um save com `hi` lê-se como português, sem ser reposto.

**Fonte**: Noto Sans Devanagari (`assets/fontes/noto-sans-devanagari-wght-normal.woff2`, só o subconjunto Devanagari, licença OFL em `assets/fontes/LICENSE-NotoSansDevanagari-OFL.txt`), com `@font-face` no `index.html`. O `:lang(hi)` do `index.html` usa a Nunito para as letras latinas (YoshiCat, Fygmo II, números) e depois a 'Noto Sans Devanagari'; 'Nirmala UI' e 'Mangal' (Windows), sans-serif, ficam como reserva. `letter-spacing: 0` (as letras ligam-se pela linha de cima, a shirorekha) e entrelinha 1.6 nos textos, porque as matras (sinais por cima e por baixo das letras) ficam cortadas com entrelinha curta. O teste exige o woff2 e a licença (`FONTE_HI_OBRIGATORIA = true`): falha se faltarem.

## Regras
- **Hindi padrão moderno, simples e claro**, para crianças e adultos. Sem urdu pesado nem sânscrito pesado: as palavras que os falantes usam no dia a dia («पानी», «ख़ुशबू», «इंतज़ार», «शुक्रिया», «कोशिश»). Palavras inglesas já correntes em hindi servem quando são a palavra comum: «बोतल», «वाइन», «ब्रांडी», «ऑर्डर», «प्रोफ़ाइल», «सेटिंग्स», «क्लाउड», «टेस्ट मोड», «बोनस», «कार्ड», «केक».
- **Tratamento do jogador: «आप»** (respeitoso): imperativo em «-इए» («कीजिए», «दीजिए», «बनाइए», «आइए»), «आपका/आपकी», «आपके पास», «आपको … चाहिए».
- **Sem género dirigido ao jogador.** O hindi marca o género no verbo e no particípio que concordam com o sujeito: «आप गए/गई», «आप करते/करती हैं», «आप कर रहे/रही हैं», «आप करेंगे/करेंगी», «आप कर सकते/सकती हैं». Nas frases para quem joga nunca se usam. Em vez disso:
  - passado com «ने», que concorda com a coisa e não com a pessoa: «आपने अपनी एक वाइन चखी», «आपने बोतलें घुमाईं», «आपने 1 नमक दिया»;
  - passiva ou impessoal: «आज अंगूर कुचले जा चुके हैं», «आज मेज़ सजाई जा चुकी है», «अब पानी छोड़ा जा सकता है», «कुछ ख़र्च नहीं होता»;
  - «आपको … मिला/चाहिए» e «आपके पास … है»: «आपको विश्वकोश में एक नया कार्ड मिला», «{n} अंगूर चाहिए»;
  - imperativo respeitoso nos botões e objetivos: «मिट्टी खोदिए», «बोतल बनाइए»; nome de ação nos botões curtos: «वाइन का आसवन», «खोई का आसवन»; conjuntivo neutro: «अभी बोतल में भरें, तो …»;
  - títulos e conquistas dizem a qualidade, não a pessoa: «जिज्ञासा» (Curioso), «समझदारी» (Sábio), «मुश्कातेल के इतिहास की रखवाली» (Guardião), «भरोसेमंद सप्लाई» (Fornecedor de confiança). O «anfitrião generoso» do Dr. Henrique é «दिलदार मेज़बानी». «Ganhaste» diz-se «जीत आपकी»; «subiste ao nível» diz-se «नया स्तर».
- **As personagens têm género**: YoshiCat, Chizo, Fygmo, Fygmo II, o Sr. Valentim e o Dr. Henrique são masculinos, a Marisa feminina; nas falas delas o verbo concorda normalmente («मैं थका हुआ हूँ», «मैं कहती हूँ»). Quem fala numa fala «geral» (sem personagem) não tem género: «मुझे इंतज़ार रहेगा». O YoshiCat trata o Chizo por «तुम» (são amigos; só em `ronda.pedido` e `ronda.saiu`); o jogador é sempre «आप». Os mais velhos e o Dr. Henrique, na 3.ª pessoa, levam o plural de respeito («डॉक्टर एनरीक कहते हैं»).
- **Plurais com {n}.** O substantivo hindi não muda com o número no singular/plural direto de muitos nomes (अंगूर), mas muda noutros e no oblíquo («बोतल/बोतलें/बोतलों», «बूँद/बूँदें», «मुहर/मुहरें»), e o verbo também concorda. Nunca se escreve um substantivo variável nem um verbo concordado colado a `{n}`. Usam-se construções que servem para qualquer número:
  - rótulo com dois pontos: «बोतलें: {n}», «ले जाने के लिए बोतलें: {n}», «पहुँचाए गए ऑर्डर: {n}», «आज की बिक्री: {n}»;
  - prémios: **«प्रतिष्ठा +{n}», «अंगूर +{n}», «बूँदें +{n}»** (o nome primeiro, o número depois);
  - «अंगूर» é invariável no caso direto: «{n} अंगूर चाहिए», «{n} अंगूर देकर बदलिए» servem para qualquer número (nunca «{n} अंगूरों»);
  - «3 में से {n} सही», «राउंड {n} (3 में से)», «पंक्ति {n} (3 में से)».
  - Números fixos escritos no texto (1, 3, 5, 6, 10, 30, 100) concordam à mão: «5 बोतलें», «100 बूँदें», «6 घंटे».
- **Os {marcadores} são os do português**, sem acrescentar nem tirar. Nas chaves de `js/i18n.js` os símbolos «—», «·», «×», «…», «+», «%», as aspas «» e os emojis só aparecem onde o português os tem, pela mesma ordem (o teste compara-os chave a chave). «1.ª vez» escreve-se «1ली बार» (com o algarismo do português).
- **Pontuação**: o fim de frase é o **danda «।»** (nunca «.» depois de uma letra Devanagari), sem espaço antes; «?» e «!» normais; vírgula «,»; dois pontos «:»; «...» e «…» onde o português os tem. Sem abreviaturas com ponto: «डॉक्टर», nunca «डॉ.».
- **Aspas (decidido): «»**, como o português (o teste compara-as com o português chave a chave). Onde o português usa aspas direitas (Proteger: "quem está aí?") passam a «» («कौन है?»). Nunca " “ ” nem ' ’.
- **Algarismos ocidentais (0 a 9), nunca os devanagari (०१२३४५६७८९)**; os números (datas, hectares, percentagens, quantidades) são os do português.
- **Ortografia (decidida, uma forma só)**:
  - **nukta sempre** nos sons de origem persa ou inglesa: ज़ (ज़रूर, ज़्यादा, इंतज़ार, दरवाज़ा), फ़ (फ़ार्म, फ़सल), ख़ (ख़ास, ख़ाली, ख़र्च), ग़ (बाग़, ग़लत), क़ (क़दम, क़िला). E ड़/ढ़ (पड़ोसी, बढ़त) são sempre letras com ponto, diferentes de ड/ढ;
  - **anusvara «ं»** para o nasal antes de consoante (अंगूर, घंटा, ठंड, संग्रह, अंदर), nunca a meia letra (ङ्, ञ्, ण्, न्, म्) nesses casos; a única exceção é o nome da língua no botão, «हिन्दी»;
  - **chandrabindu «ँ»** na vogal nasal sem sinal por cima da linha (हाँ, पहुँच, बूँद, ताँबई, सूँघ, यहाँ); com sinal por cima passa a ponto (में, हैं, नहीं, बोतलें);
  - «ए/ये»: verbos em «-ए» (गए, लिए, चाहिए, आइए), nunca «गये/लिये».
- **Vinho e aguardente** falam-se sem rodeios, como nas outras línguas: «वाइन», «ब्रांडी», «जाम उठाना» (brindar). **Aguardente: nunca «grappa»/«ग्रैपा»** (nome protegido italiano).
- **Porcos e vacas**: o jogo tem porcos (Fygmo e Fygmo II, «सूअर») e vinho; trata-se tudo com naturalidade. Nada de piadas sobre vacas («गाय»); o queijo é «पनीर» (nunca «चीज़», que se confunde com «coisa»).
- **Letras**: Devanagari, mais as letras latinas dos nomes que ficam em latim (YoshiCat, Fygmo, Fygmo II, Chizo, Telegram, state.js, yc_state_*, /apagar). Nunca uma palavra com letras latinas e Devanagari misturadas: o nome latino separa-se da palavra hindi por um espaço («Fygmo II ने», «Chizo को», «YoshiCat।»), e assim a frase não se parte (o hindi é LTR como o latim; o teste confirma que nenhum nome fica colado a uma letra Devanagari).

## Nomes que não se traduzem (em letras latinas)
As personagens inventadas do jogo ficam **em letras latinas e não se declinam**: a pospositiva hindi vem a seguir, separada por espaço.

| Português | Hindi | Nota |
|---|---|---|
| YoshiCat | YoshiCat | «YoshiCat और मुश्कातेल फ़ार्म» |
| Fygmo | Fygmo | «Fygmo गुच्छों को नाप रहा है» |
| Fygmo II | Fygmo II | **nunca «Fygmo 2»** nem «Fygmo दूसरा» |
| Chizo | Chizo | «Chizo को भेजिए», «Chizo की गश्त» |
| os Fygmos | Fygmo | «Fygmo की कॉपी» (Caderno dos Fygmos) |

## Nomes portugueses: transcrição Devanagari (regra única)
As palavras portuguesas que ficam (nomes de lugar, pessoas, comidas e bebidas típicas) escrevem-se em Devanagari **pela pronúncia de Portugal**, sempre da mesma maneira:
- «o» átono e final → **उ** (Sado → सादु, marnoto → मार्नोतु); «e» átono final cai (Henrique → एनरीक, Bocage → बुकाज़);
- «s/z» no fim da sílaba ou da palavra → **श** (Janeiras → ज़ानेइराश, Mourisca → मोरिश्का, filhós → फ़िल्योश); «s» entre vogais → **ज़** (Marisa → मारीज़ा);
- «j» e «g» antes de e/i (som de «já») → **ज़** (Jeropiga → ज़ेरुपिगा, Janeiras → ज़ानेइराश, Bocage → बुकाज़);
- «ch» e «x» → **श**; «lh» → **ल्य** (filhós → फ़िल्योश); «nh» → **न्य** (São Martinho → साउँ मार्तिन्यु, Sardinhada → सार्दिन्यादा);
- «ão» → **आउँ** (Azeitão → अज़ेइताउँ, Castelão → काश्तेलाउँ, São → साउँ); «im» final → **ईं** (Valentim → वालेंतीं, Joaquim → ज़ुआकीं); «ei» → **एइ** (Bolo-Rei → बोलु-रेइ);
- «r» e «rr» → **र** (sem distinção); «u» → **उ**; o acento não se marca.

| Português | Hindi |
|---|---|
| Consoada | कोंसुआदा |
| Bolo-Rei | बोलु-रेइ |
| Folar | फ़ुलार |
| Manjerico | मंज़ेरिकु |
| Sardinhada | सार्दिन्यादा |
| Arraial | अराइयाल |
| Janeiras | ज़ानेइराश |
| Jeropiga | ज़ेरुपिगा |
| rabanadas | राबानादाश |
| filhós | फ़िल्योश |
| água-pé | आगुआ-पे |
| marnoto | मार्नोतु |
| redura | रेदुरा |
| desbóia | देज़बोया |
| entrecasco | एंत्रेकाश्कु |
| maquia | माकिया |
| Setúbal | सेतुबाल |
| Sado | सादु |
| Arrábida | अराबिदा |
| Azeitão | अज़ेइताउँ |
| Sesimbra | सेज़िंब्रा |
| Palmela | पालमेला |
| Alcácer | आलकासेर |
| Montado | मोंतादु |
| Mourisca (Moinho de Maré da) | मोरिश्का (की ज्वार-चक्की) |
| Livramento | लिव्रामेंतु |
| Casa Bocage | कासा बुकाज़ |
| São Martinho | साउँ मार्तिन्यु |
| Alentejo / Rafeiro do Alentejo | आलेंतेज़ु / रफ़ेइरु दु आलेंतेज़ु (नस्ल का कुत्ता) |
| Castelão (casta) | काश्तेलाउँ |
| arroz carolino | कारोलिनु चावल |
| Moscatel | मुश्कातेल |
| Moscatel Roxo | मुश्कातेल रोशु |
| Moscatel Graúdo | मुश्कातेल ग्राउदु |

## Lugares e recursos da Quinta
| Português | Hindi | Nota |
|---|---|---|
| Quinta | फ़ार्म | «मुश्कातेल फ़ार्म» (A Quinta do Moscatel) |
| Vinha | अंगूर-बाग़ | sempre com hífen |
| Adega | वाइनरी | |
| Cave | तहख़ाना | |
| Cave de Reserva | रिज़र्व तहख़ाना | |
| Reserva / Reserva Especial | रिज़र्व / ख़ास रिज़र्व | masculino («आपका {cor} रिज़र्व») |
| Lagar | लागार | o tanque de pedra onde se pisam as uvas |
| Câmara (de Provadores) | चखने का कमरा / चखने वालों का कमरा | |
| Cepa Roxa | बैंगनी बेल | |
| Loja da Quinta | फ़ार्म की दुकान | |
| Despensa | भंडार | |
| Estrada | सड़क | |
| Explorar | खोज | |
| Proteger (a Quinta) | (फ़ार्म की) रखवाली | |
| Enciclopédia do Moscatel | मुश्कातेल विश्वकोश | entrada = प्रविष्टि; ficha = कार्ड |
| Caderno dos Fygmos | Fygmo की कॉपी | página = पन्ना |
| Rima do dia | आज की तुकबंदी | verso = पंक्ति; rimar = तुक मिलना |
| Palavras da Quinta | फ़ार्म के शब्द | |
| Prova às cegas | बिन देखे चखना | prova (com o Dr. Henrique) = चखाई |
| Uvas | अंगूर | invariável no caso direto |
| Gotas | बूँदें | «बूँदें +{n}» |
| Reputação | प्रतिष्ठा | **«प्रतिष्ठा +{n}»** sempre |
| Garrafas | बोतलें | «बोतलें: {n}» |
| Conhecimento | ज्ञान | |
| Resíduos (orgânicos) | (जैविक) कचरा | |
| Adubo (orgânico) | (जैविक) खाद | |
| Compostagem | कंपोस्ट | |
| Selos | मुहरें | |
| Nível | स्तर | |
| Capítulo | अध्याय | |
| Conquistas | उपलब्धियाँ | Livro de Conquistas = उपलब्धियों की किताब |
| Coleção | संग्रह | |
| Encomenda | ऑर्डर | entregar = पहुँचाना |
| Visita (personagem) | मेहमान | |
| Oferta / oferecer | भेंट / भेंट करना | «{nome} भेंट दी: {bem}» |
| Festa | त्योहार | |
| Vindima | अंगूर-तुड़ाई | colher = तोड़ना |
| Videira, cepa | बेल | |
| Cacho | गुच्छा | bago = दाना |
| Bacelos | नई क़लमें | |
| Poda | छँटाई | |
| Estacas | खूँटे | |
| Estação do ano | ऋतु | inverno सर्दी, primavera वसंत, verão गर्मी, outono पतझड़ |
| Tempo (meteorologia) | मौसम | nevoeiro कोहरा, trovoada गरज-तूफ़ान, granizo ओले |
| Míldio / oídio | डाउनी मिल्ड्यू / पाउडरी मिल्ड्यू | os nomes que os viticultores usam |
| Moinho de maré / comporta | ज्वार-चक्की / जल-फाटक | tanque = हौज़ |
| Mesa (pôr a mesa) | मेज़ (मेज़ सजाना) | «सादु की मेज़» |
| queijo | पनीर | nunca «चीज़» |
| sal / mel | नमक / शहद | |
| choco / ostra | कटलफ़िश / सीप | |
| peixe-espada preto | काली तलवार-मछली | |
| pinhão / pinhas | चिलगोज़े / चीड़ के शंकु | |
| cortiça / rolha | कॉर्क / कॉर्क की डाट | sobreiros = कॉर्क ओक के पेड़ |
| torta de Azeitão | अज़ेइताउँ का रोल केक | |
| ervas da Arrábida | अराबिदा की जड़ी-बूटियाँ | molho = गुच्छा |

## Vinho e destilação
| Português | Hindi | Nota |
|---|---|---|
| vinho | वाइन | feminino («वाइन चखी») |
| Moscatel (o vinho) | मुश्कातेल | masculino |
| aguardente (vínica) | (अंगूरी) ब्रांडी | o recurso curto «Vínica» = «ब्रांडी»; nunca «grappa» |
| bagaço | खोई | o que fica depois de pisar e prensar (como a खोई da cana) |
| bagaceira | बागासेइरा | feminino; a aguardente do bagaço, nome português mantido; conta-se em «गिलास» |
| alambique | भभका | destilar = आसवन («वाइन का आसवन», «खोई का आसवन») |
| prensa / prensar | कोल्हू / पेरना | |
| pisar as uvas | अंगूर (पैरों से) कुचलना | |
| fortificar | ब्रांडी मिलाना | |
| lote | खेप | |
| engarrafar | बोतल में भरना | |
| rodar as garrafas | बोतलें घुमाना | |
| barril, barrica | पीपा | |
| brindar / brinde | जाम उठाना / जाम | «चियर्स!» |
| provar / provador | चखना / चखने वाले | |
| copo | गिलास | |

## Pessoas
| Português | Hindi | Nota |
|---|---|---|
| Sr. Valentim | सेन्योर वालेंतीं | enólogo = वाइन-विशेषज्ञ; «सेन्योर वालेंतीं को» (a quem) |
| Marisa | मारीज़ा | trabalhadora da vindima = अंगूर तोड़ने वाली |
| Dr. Henrique | डॉक्टर एनरीक | provador = वाइन चखने वाले; na prova, sem artigo: «डॉक्टर एनरीक» |
| Sr. Joaquim | सेन्योर ज़ुआकीं | |
| vizinhos | पड़ोसी | |

## Provas às cegas: cores e palavras proibidas
Para a parte 3 (as descrições das provas em `dados/`), já fixas aqui. As 4 cores do vinho na Cave são **nomes fixos**, iguais em todo o jogo; usam-se como rótulo («रंग: सुनहरा», ««{cor}» या उससे गहरा») e com «रिज़र्व» (masculino), por isso nunca mudam de forma:

| Cor | Hindi |
|---|---|
| Jovem | युवा |
| Dourado | सुनहरा |
| Âmbar | एंबर |
| Cobre | ताँबई |

Numa descrição de prova:
- **nunca o nome da cor** (युवा, सुनहरा/सुनहरी/सुनहरे, एंबर, ताँबई/ताँबा), nem algarismos, nem Fygmo;
- **nunca palavras de tempo**, em nenhuma forma (singular, plural, oblíquo, com ou sem nukta, com prefixos e sufixos comuns): **दिन** (दिनों, दिनभर, दैनिक), **घंटा/घण्टा** (घंटे, घंटों), **साल/वर्ष** (सालों, बरस, बरसों, वर्षों, सालाना, वार्षिक), **महीना/माह** (महीने, महीनों, मासिक), **सप्ताह/हफ़्ता/हफ्ता** (हफ़्ते, हफ़्तों, साप्ताहिक).
- Ortografia fixa nas provas como no resto: «हफ़्ता» com nukta, «घंटा» com anusvara; o teste da parte 3 procura as duas grafias (हफ़्ता/हफ्ता, घंटा/घण्टा) para que nenhuma escape.

## Termos decididos na parte 1 (resumo)
फ़ार्म (Quinta) · अंगूर-बाग़ (Vinha) · वाइनरी (Adega) · तहख़ाना (Cave) · रिज़र्व (Reserva) · लागार (Lagar) · चखने का कमरा (Câmara) · बैंगनी बेल (Cepa Roxa) · भंडार (Despensa) · सड़क (Estrada) · खोज (Explorar) · रखवाली (Proteger) · प्रतिष्ठा (Reputação) · बूँदें (Gotas) · अंगूर (Uvas) · बोतलें (Garrafas) · ज्ञान (Conhecimento) · मुहरें (Selos) · स्तर (Nível) · ऑर्डर (Encomenda) · मेहमान (Visita) · त्योहार (Festa) · अंगूर-तुड़ाई (Vindima) · खोई (Bagaço) · बागासेइरा (Bagaceira) · ब्रांडी (Aguardente) · भभका (Alambique) · पनीर (Queijo) · मुश्कातेल / मुश्कातेल रोशु (Moscatel / Moscatel Roxo) · युवा, सुनहरा, एंबर, ताँबई (as 4 cores) · «आप» e imperativo «-इए» · danda «।» · aspas «» · algarismos 0 a 9.

## Festas, Estrada e Caderno (parte 2)
Regras de sempre (as de cima), mais estas:
- **Opções das cenas** (o que o jogador pode fazer) escrevem-se com o **infinitivo em «-ना»** («अँगीठी को ढक्कन से ढकना», «Chizo को बुलाना»), que não marca o género de quem joga; os botões com o imperativo «-इए» («शाहबलूत भूनिए», «ज़ानेइराश गाइए»). «Já fizeste…» diz-se na passiva («आज ज़ेरुपिगा बन चुकी है।», «आज मेज़ सजाई जा चुकी है।»), «Volta amanhã» é «कल फिर आइए», «Junta mais» é «और जमा कीजिए».
- **Os vizinhos da Estrada** tratam o jogador por «आप» e chamam-lhe «पड़ोसी जी» («लीजिए एक रोल केक, पड़ोसी जी!»); falam de si no masculino ou no feminino conforme quem fala («मैं … पकड़ता हूँ», a Marisa «लगाऊँगी»). Pedir alguma coisa ao jogador: conjuntivo sem «आप» («अगर सेन्योर ज़ुआकीं का नमक ला सकें, तो मेहरबानी होगी।»).
- **Os séculos ficam em romano, como no português**: «XIX सदी», «XVI सदी», «XX सदी» (nunca «19वीं सदी», que traria algarismos que o pt não tem).
- **O Caderno** é escrito pelo Fygmo e pelo Fygmo II (masculino, 1.ª pessoa) e fala entre os dois com o imperativo familiar («ध्यान दो», «मुझे तीन मिनट … दो»); o gato é «बिल्ली», o cão «कुत्ता». A carta assina «F. और F2।» (as iniciais em latim, como no pt) e «P.S.» é «पुनश्च:».
- **No presépio** há um «बैल» e um «गधा» (o pt diz «um boi, uma vaca»): nada de vacas nos textos.
- «3.ª tentativa» escreve-se «3री कोशिश», como «1ली बार».
- **Transcrição** (a mesma regra de cima): «-es» átono final → «-इश» (Lurdes → लूर्दिश); «Maria» → मरीया; «Sant'Iago» → सांतियागु (sem apóstrofo).

### Títulos e nomes
| Português | Hindi | Nota |
|---|---|---|
| Dona | दोना | «दोना अमेलिया», «दोना लूर्दिश» |
| Sr. | सेन्योर | «सेन्योर ज़ुआकीं», «सेन्योर आर्मिंदु» |
| Amélia | अमेलिया | |
| Joaquim | ज़ुआकीं | |
| Tomás | तुमाश | sem título, como no pt |
| Armindo | आर्मिंदु | |
| Natália | नातालिया | |
| Albano | आलबानु | |
| Fernanda | फ़र्नांदा | |
| Anselmo | आंसेलमु | |
| Rosa | रोज़ा | |
| Álvaro | आलवारु | |
| Lurdes | लूर्दिश | |
| Zeferino | ज़ेफ़रीनु | |
| Maria | मरीया | |
| Santo António / São João / São Pedro / São Tiago | सांतु अंतोनियु / साउँ ज़ुआउँ / साउँ पेद्रु / साउँ तियागु | |

### Lugares da Estrada
| Português | Hindi |
|---|---|
| Beira | बेइरा |
| Mitrena / Pontal | मित्रेना / पोंताल |
| Alcácer do Sal | आलकासेर दु साल |
| Zimbramel | ज़िंब्रामेल |
| Possanco | पुसांकु |
| Tróia | त्रोया |
| Comporta | कोंपोर्ता |
| Tejo | तेज़ु |
| Mercado do Livramento | लिव्रामेंतु बाज़ार |
| Museu do Arroz | चावल संग्रहालय |
| Parque Natural da Arrábida | अराबिदा प्राकृतिक उद्यान |
| Convento da Arrábida | अराबिदा का मठ |
| azulejos | अज़ुलेज़ुश |
| séculos | XIX सदी, XVI सदी, XX सदी |

### Os 13 bens da Estrada
| Português | Hindi |
|---|---|
| Queijo de Azeitão | अज़ेइताउँ का पनीर |
| Sal do Sado | सादु का नमक |
| Mel de Sesimbra | सेज़िंब्रा का शहद |
| Choco do Sado | सादु की कटलफ़िश |
| Torta de Azeitão | अज़ेइताउँ का रोल केक |
| Pinhão de Alcácer | आलकासेर के चिलगोज़े |
| Arroz Carolino do Sado | सादु का कारोलिनु चावल |
| Cortiça do Montado | मोंतादु का कॉर्क |
| Ervas da Arrábida | अराबिदा की जड़ी-बूटियाँ |
| Ostras do Sado | सादु की सीपें |
| Castelão de Palmela | पालमेला की काश्तेलाउँ वाइन |
| Peixe-espada preto de Sesimbra | सेज़िंब्रा की काली तलवार-मछली |
| Peixe do Livramento | लिव्रामेंतु की मछली |

### Festas
| Português | Hindi | Nota |
|---|---|---|
| São Martinho | साउँ मार्तिन्यु | verão de São Martinho = साउँ मार्तिन्यु की गर्मी |
| Natal | क्रिसमस | |
| dia grande (das festas) | मुख्य दिन | dia grande = मुख्य दिन (nunca बड़ा दिन: significa Natal); «três dias grandes» = तीन मुख्य दिन |
| Missa do Galo | आधी रात की मिस्सा | |
| Carnaval | कार्निवल | terça-feira de Carnaval = कार्निवल का मंगलवार; Quarta-feira de Cinzas = राख बुधवार |
| corso | झाँकियों की परेड | |
| fantasias / mascarado | पोशाकें / नक़ाबपोश | |
| Páscoa | ईस्टर | amêndoas = मीठे बादाम |
| Dia de Reis | तीन राजाओं का दिन | «Reis e Janeiras» = तीन राजा और ज़ानेइराश |
| fava (do bolo-rei) | फ़ावा | quem a encontra paga o próximo bolo-rei |
| Santos Populares | संतों के लोक-त्योहार | quadra = कविता; fogueira = अलाव |
| Feira de Sant'Iago | सांतियागु मेला | banca = स्टॉल; artesanato = हस्तशिल्प |
| Festa das Vindimas | अंगूर-तुड़ाई त्योहार | cortejo = शोभायात्रा; Rainha das Vindimas = अंगूर-तुड़ाई की रानी |
| mosto | अंगूर-रस | mosto novo = नया अंगूर-रस |
| castanhas / assador | शाहबलूत / अँगीठी | |
| bacalhau | बकाल्याउ | na 1.ª vez com a explicação «नमक में सुखाई कॉड मछली» |
| bolotas | बलूत | |
| fruta cristalizada | चाशनी वाले फल | |
| Edição São Martinho | साउँ मार्तिन्यु संस्करण | |

### Caderno
| Português | Hindi |
|---|---|
| plano | योजना |
| nota | नोट |
| barril | पीपा |
| monóculo | मोनोकल |
| boina | टोपी |
| nevoeiro / trovoada / trovão / relâmpago | कोहरा / गरज-तूफ़ान / गरज / बिजली |
| P.S. | पुनश्च |


## Dados (parte 3)
Os textos de `dados/` (visitas, níveis, histórias, capítulos, objetivos, Palavras da Quinta e Prova às cegas) com as regras de sempre, mais estas:
- **Exónimos**: os lugares fora de Portugal e os países usam o nome hindi corrente: पुर्तगाल, स्पेन, यूरोप, अफ़्रीका, अंगोला, मोज़ांबिक, लिस्बन, पोर्टो, मकाऊ; यूनेस्को (UNESCO), रामसर संधि (Convenção de Ramsar). Os nomes portugueses que não têm nome hindi transcrevem-se (a regra da transcrição, acima).
- **Os reis** dizem-se «राजा» + nome transcrito, e o número ordinal em palavra hindi, como nos livros de história: D. Sancho I = **राजा सांशु प्रथम**, D. Afonso Henriques = **राजा अफ़ोंसु एनरीकिश**, Filipe II de Espanha = **स्पेन के राजा फ़िलिप द्वितीय**. Os séculos ficam em romano, como no pt: «XII सदी», «XV सदी», «XVI और XVII सदी».
- **Níveis**: «X का मुश्कातेल» (Moscatel da Arrábida = अराबिदा का मुश्कातेल; do Poeta = कवि का मुश्कातेल; do Rabelo = राबेलु का मुश्कातेल).
- **Capítulos**: o objetivo é sempre «विश्वकोश में X की 3 कहानियाँ खोजिए।»; a fala que abre as histórias é «खुल गईं: विश्वकोश में X की नई कहानियाँ।».
- **As personagens falam com o Chizo** nas histórias sem «तुम» (que no jogo só existe na ronda): «चलें, … और जानें?» (vamos descobrir?), «मैं और Chizo».
- **Provas às cegas**: a cor do ouro diz-se «सोने जैसा रंग» (como o ouro: «सोना» é o metal e não o nome da cor «सुनहरा»); os frutos de cada cor: laranja cristalizada = **चाशनी वाला संतरा** e frutos secos = **सूखे मेवे** (só no एंबर), figo = **अंजीर** e noz = **अखरोट** (só no ताँबई). «O final comprido» é «स्वाद बहुत देर तक टिकता है» («देर» não é palavra de tempo proibida). Também se recusam «रोज़ाना», «दैनिक», «सालाना», «वार्षिक», «मासिक», «साप्ताहिक», «दिनभर» e «सालभर».

### Termos ambíguos (regista-se aqui cada um)
Palavras hindis que, ditas de certa maneira, querem dizer outra coisa. Usa-se sempre a coluna «Hindi» e nunca a da direita.

| Português | Hindi | Nunca | Porquê |
|---|---|---|---|
| dia grande (das festas) | मुख्य दिन | बड़ा दिन | «बड़ा दिन» é o Natal |
| Reserva Natural / Reserva da Biosfera | प्राकृतिक संरक्षित क्षेत्र / जैवमंडल संरक्षित क्षेत्र | रिज़र्व | «रिज़र्व» é a Reserva da Cave |
| Ordem de Santiago | सांतियागु का धर्मसंघ | ऑर्डर | «ऑर्डर» é a encomenda |
| miradouro | व्यूपॉइंट | दर्शन-स्थल | «दर्शन» é ver uma divindade ou um santo |
| lagar de azeite | तेल-घानी | लागार | «लागार» é o lagar do vinho |
| âmbar (cor) | एंबर | अंबर | «अंबर» quer dizer «céu» |
| queijo | पनीर | चीज़ | «चीज़» é «coisa» (como «coisa», usa-se: «कुछ चीज़ें», «किस चीज़ की») |
| ouro (o metal, nas provas) | सोना | — | «सोना» também é «dormir»: só «सोने जैसा» (como o ouro), sempre ao lado de «रंग»/«चमक» |
| casta | क़िस्म (अंगूर की क़िस्म) | जाति | «जाति» é a casta social |
| ouriço (da castanha) | काँटेदार खोल | — | o animal (ouriço-cacheiro) é «झाऊ चूहा», e a explicação diz que não é ele |

### Lugares, pessoas e coisas dos dados
| Português | Hindi | Nota |
|---|---|---|
| Serra da Arrábida | अराबिदा पर्वत | a serra = पर्वत; colina = पहाड़ी |
| Douro / Alto Douro | दोरु / आल्तु दोरु | |
| Favaios | फ़ावाइउश | |
| barco rabelo | राबेलु नाव | pipas = पीपे; vela quadrada = चौकोर पाल; remo = चप्पू |
| Águas de Moura | आगुआश दि मोरा | |
| Assobiador (o sobreiro) | असुबियादोर | |
| Forte de São Filipe | साउँ फ़िलिप का क़िला | |
| Tróia / Comporta | त्रोया / कोंपोर्ता | |
| Tejo / Mondego | तेज़ु / मोंदेगु | «… नदियों के पास» |
| Bocage / Casa Bocage | बुकाज़ / कासा बुकाज़ | Manuel Maria Barbosa du Bocage = मानुएल मरीया बारबोज़ा दु बुकाज़ |
| Hermenegildo Capelo / Roberto Ivens | एरमेनेज़िल्दु कापेलु / रोबर्तु ईवेंश | |
| mouros | मूर | |
| pousada | पोज़ादा | com a explicação «यानी ऐतिहासिक होटल» |
| alvará régio | आलवारा रेज़िउ | |
| Moscatel de Alexandria / Moscatel Galego Branco | मुश्कातेल दि अलेशांद्रिया / मुश्कातेल गालेगु ब्रांकु | |
| DOP | DOP | em latim, como no pt; por extenso «संरक्षित उत्पत्ति पदनाम» |
| estuário | मुहाना | |
| salina / salineiro | नमक का खेत / नमक बनाने वाला | |
| arrozal / arroz | धान का खेत / चावल (o grão), धान (a planta no campo) | |
| montado | मोंतादु | (o nome do bem «मोंतादु का कॉर्क») |
| sobreiro | कॉर्क ओक | tirada/tiragem da cortiça = कॉर्क की उतराई |
| golfinho / roaz | डॉल्फ़िन | |
| flamingos | फ़्लेमिंगो | |
| colmeia | छत्ता | apicultor = मधुमक्खी पालक |
| maquia | माकिया | |
| vales (de pagamento) | उधार की पर्चियाँ | |

### Nível 25 (Minho, Vinho Verde)
Os termos do nível 25 («Moscatel do Minho»: `dados/niveis.js`, a `historia_25`, o `cap25` e as entradas `verde_1908`, `verde_ramada` e `verde_alvarinho`), tal como lá estão escritos.

| Português | Hindi | Nota |
|---|---|---|
| Minho | मिन्यु | «हरा-भरा मिन्यु», «मिन्यु की हरियाली» |
| Vinho Verde / Vinhos Verdes | विन्यु वेर्द | o vinho e a região («विन्यु वेर्द का क्षेत्र», «विन्यु वेर्द की 3 कहानियाँ») |
| Monção e Melgaço | मोंसाउँ इ मेलगासु | |
| Alvarinho | आल्वारिन्यु | «आल्वारिन्यु की धरती» |
| ramada / ramadas | रामादा / रामादाओं | «एक रामादा पर», «रामादाओं पर» |
| Moscatel do Minho (nível 25) | मिन्यु का मुश्कातेल | como «पोर्टो का मुश्कातेल» (nível 24) |

## Enciclopédia (parte 4)
As 94 entradas: 34 de `js/explorar.js` (em `ENCYCLOPEDIA_ENTRIES.hi`, pela ordem e com os campos de `pt`) e 60 de `dados/enciclopedia.js` (com o `hi` logo a seguir ao `ru` no título e no texto). Imagens, meses, estações e níveis iguais ao `pt`. Texto informativo na 3.ª pessoa, com as regras de sempre (danda, nukta, «», algarismos e números do `pt`, séculos em romano: «XVII सदी»). Os ordinais com algarismo: «13वाँ», «40वीं». Em latim só YoshiCat, Fygmo, Chizo, as siglas DOP e DOC e os séculos em romano; o latim «consolata» da Consoada transcreve-se (कोंसोलाता).

| Português | Hindi | Nota |
|---|---|---|
| Torna-Viagem | तोर्ना-वियाज़ाइँ | com a explicação «यानी लौटकर आई वाइन» |
| vinhos generosos / Porto, Madeira, Carcavelos | फ़ोर्टिफ़ाइड वाइन / पोर्ट, मदेइरा, कारकावेलुश | vinho do Porto = पोर्ट वाइन |
| aguardente vínica | अंगूरी ब्रांडी | nunca «grappa»/«ग्रैपा» |
| Região Demarcada / demarcação | सीमांकित क्षेत्र / सीमांकन | |
| pintor (o pintor da uva) | पिंतोर | entre aspas, como no pt |
| curtimenta | कुर्तिमेंता | |
| eutipiose | यूटिपियोसिस | |
| magusto | मागुश्तु | |
| estufa (armazém do Moscatel) | एश्तूफ़ा | entre aspas, como no pt |
| Entrudo / caretos / Podence / Trás-os-Montes | एंत्रुदु / कारेतुश / पुदेंस / त्राज़-उश-मोंतिश | |
| Quaresma / Páscoa | लेंट / ईस्टर | os nomes correntes em hindi |
| Reis Magos / Menino Jesus | तीन ज्ञानी राजा / बाल यीशु | |
| Missa do Galo | आधी रात की मिस्सा | (já na parte 2) |
| consolata / aletria | कोंसोलाता / आलेत्रिया (मीठी सेवइयाँ) | |
| Confeitaria Nacional | कोंफ़ेइतारिया नासियोनाल | |
| Olhão / Açores / Ponta Delgada | ओल्याउँ / अज़ोरेस / पोंता देलगादा | |
| Ricardo II de Inglaterra | इंग्लैंड के राजा रिचर्ड द्वितीय | os reis como na parte 3 |
| ICNF | पुर्तगाल का प्रकृति और वन संरक्षण संस्थान | sem a sigla |
| m² | वर्ग मीटर | |
| Teares Velhos / O Cego | तेआरिश वेल्युश / सेगु | |
| Manteigadas | मंतेइगादाश | |
| Herdade da Mourisca / Câmara Municipal | मोरिश्का एस्टेट / नगरपालिका | |
| José Maria da Fonseca / Venâncio da Costa Lima | ज़ुज़े मरीया दा फ़ोंसेका / वेनांसियु दा कोश्ता लीमा | |
| Salacia / garum | सालासिया / गारुम | |
| Alijó / Baixo Corgo / Cima Corgo / Douro Superior | आलिज़ो / बाइशु कोर्गु / सीमा कोर्गु / दोरु सुपेरियोर | |
| Vila Nova de Gaia | वीला नोवा दि गाइया | |
| Moscatel Clássico | मुश्कातेल क्लासिकु | |
| Cabo Espichel / Senhora do Cabo | काबु एशपिशेल / अंतरीप की माता | |
| souto / ouriços | सोतु / ओरीसुश (काँटेदार खोल) | |
| Terra Fria | तेर्रा फ़्रिया | com «र्र» (ver «Termos ambíguos») |
| Longal, Martaínha, Judia, Colarinha | लोंगाल, मार्ताइन्या, ज़ुदिया, कोलारिन्या | |
| rosmaninho | रुज़्मानिन्यु | |
| covos | कोवुश | |
| golfinho-roaz | बॉटलनोज़ डॉल्फ़िन | |
| flor de sal | फ़्लोर दि साल | |
| seiras / galga | सेइराश / गाल्गा | |
| Carta Régia | राजकीय आदेश-पत्र | |
| arroz carolino | कारोलिनु | |
| marchas (Santos Populares) | मार्शाश (लोक-जुलूस) | |

### Termos ambíguos da Enciclopédia
Acrescentam-se aos da secção «Dados (parte 3)», que valem também aqui (Reserva Natural, Ordem, miradouro, lagar de azeite, «बड़ा दिन»).

| Português | Hindi | Nunca | Porquê |
|---|---|---|---|
| Terra Fria (DOP da castanha) | तेर्रा फ़्रिया | तेरा फ़्रिया | «तेरा» é «teu» (o «तू» que o jogo nunca usa) |
| Quaresma | लेंट | उपवास (sozinho) | «उपवास» é qualquer jejum (também hindu): só «लेंट के उपवास» (o jejum da Quaresma) |
| Reis Magos | तीन ज्ञानी राजा | — | «मागी» não se entende em hindi |
| consolata (latim) | कोंसोलाता | — | transcreve-se; nada em latim além dos nomes e das siglas |
| vinho generoso | फ़ोर्टिफ़ाइड वाइन | उदार वाइन | «उदार» é a generosidade de uma pessoa |

## Rimas em hindi
As 12 rimas de `dados/rimas.js` têm `hi` (logo a seguir ao `ru`), **escritas de raiz em hindi**, não traduzidas: o tema de cada uma é o do `pt` (o Chizo de ronda, os Fygmo de noite, o Moscatel no तहख़ाना, os golfinhos do Sado…), mas o verso e a rima são outros. A certa rima com a última palavra da linha1 pelo fim (a última sílaba e a vogal antes dela): «लगाया / उठाया», «आते / पाते», «बोले / खोले», «ज़ोर / शोर», «भोर / ओर», «बेहाल / जाल», «किसान / ज्ञान». A errada do Fygmo faz graça para crianças («समोसा», «पकौड़ा», «सैंडविच», «तरबूज़», «रॉकेट») e a normal faz sentido na frase mas não rima. Cada palavra é uma só palavra, com nukta. Na linha2 não há «तुम»: os versos falam das personagens na 3.ª pessoa. O teste confere a rima de forma aproximada (os 2 últimos sinais, sem nukta, com «ँ» = «ं» e as vogais iniciais = as matras: «ओर» rima com «भोर»); o ouvido confere-o quem escreve.
