# Glossário do árabe (العربية)

**Estado: parte 3 de 5 (textos base da parte 2; festas, Estrada e Caderno da parte 3).** O árabe continua desligado. Os termos destas partes estão decididos abaixo; os que só aparecem nos dados e na Enciclopédia ficam *(a decidir)* para as partes 4 e 5, respeitando as regras e os termos já fixos. Quando um termo for decidido, escreve-se na coluna «Árabe» e passa a ser fixo: usa-se sempre, em todas as partes da tradução (ecrãs, dados, festas, Estrada, Caderno, Enciclopédia).

## O código da língua: `ar`
No jogo a língua chama-se **`ar`**: `state.lang = 'ar'`, `TRANSLATIONS.ar`, textos `{ pt, en, es, ..., ar }`, botão `btn-lingua-ar` («العربية», sem bandeira porque o árabe é de muitos países, e sem `data-i18n`). `<html lang="ar" dir="rtl">` (`HTML_LANG_DO_IDIOMA.ar`, `RTL_LINGUAS`). Datas e números em `ar-u-nu-latn` (`LOCALE_DO_IDIOMA.ar`): algarismos ocidentais e calendário gregoriano; nunca `ar-SA` (calendário hijri). A constante que liga e desliga a língua é `LINGUA_AR_ATIVA` (em `js/i18n.js`), hoje `false`.

## Regras
- **Árabe padrão moderno (فصحى معاصرة)**, simples e claro, para crianças e adultos. Sem dialeto (nem egípcio, nem levantino, nem do Golfo, nem magrebino) e sem palavras raras ou clássicas quando há uma comum.
- **Tratamento do jogador (decidido)**: «tu» no singular, **sem marcar o género**. O jogo não sabe quem joga, por isso:
  - **pode-se**: o passado da 2.ª pessoa escrito sem vogais («دافعت»، «صنعت»: igual para os dois géneros) e os possessivos/complementos «ـك» («لديك»، «زجاجاتك»);
  - **evita-se**: o presente, o imperativo e o jussivo da 2.ª pessoa («تجمع/تجمعين»، «اجمع/اجمعي»، «لم تصنع»), e adjetivos dirigidos ao jogador;
  - **em vez disso**: o nome de ação (مصدر) nos botões e objetivos («جمع العنب»، «إعداد مائدة سادو»), frases impessoais ou passivas («يلزم …»، «يمكن صنع …»، «تغرس الشتلات»), e fórmulas curtas («إلى الغد.»، «المحاولة لاحقا.»);
  - títulos e conquistas dizem a qualidade, não a pessoa (como no indonésio).
- **Plural e número (decidido)**: o árabe tem singular, dual e plural, e o substantivo depois de um número muda (3 a 10 plural, 11 a 99 singular acusativo, 100 ou mais singular). Com `{n}` nunca se concorda o substantivo com o número; usam-se formas que servem para qualquer `{n}`:
  - nas frases, «{n} من …» com o substantivo no plural definido ou no coletivo: «{n} من العنب»، «{n} من الزجاجات»، «يلزم {n} من التفل»;
  - nos rótulos, o substantivo antes e o número depois: «الزجاجات: {n}»، «أيام النخب: {n}»;
  - nos prémios, o estilo curto de interface «+{n} سمعة»، «+{rep} سمعة» (sem «من»), como num contador;
  - números escritos (1 قطعة، 1 زجاجة) só onde o português tem o algarismo fixo.
- **Género gramatical**: concordar com o substantivo árabe escolhido (por exemplo «زجاجة», garrafa, é feminino), não com o português.
- **Algarismos ocidentais** (0 a 9) em todo o lado, também dentro do texto árabe e nos dados (datas, hectares, percentagens: os números do português). Nunca os árabes-índicos (٠١٢٣…).
- **Nomes latinos dentro de texto árabe** (YoshiCat, Fygmo II, Fygmos, Fygmo, Chizo): ficam em letras latinas e isolam-se com `isolarNomesLatinos()` / `isolarBidi()` (FSI U+2068 … PDI U+2069, em `js/i18n.js`), para a pontuação e os números à volta não trocarem de lugar. O isolamento faz-se **ao mostrar**: `t()`, `textoNaLingua()`, `juntarComReserva()` (Proteger, capítulos) e as falas das visitas e encomendas passam por `textoParaMostrar()`, só em árabe. Os textos-fonte ficam sem FSI/PDI: **nunca se escrevem à mão**. Antes de um nome latino, a conjunção e as preposições coladas escrevem-se juntas sem tatweel («وFygmo II»، «كي يأتي Chizo»).
- **Nomes portugueses (decidido)**: uma regra única: **transcrição em letras árabes**, sempre igual (tabelas abaixo), para lugares, pessoas, castas e palavras portuguesas mantidas (Consoada, Bolo-Rei…). Só os nomes inventados do jogo ficam latinos.
- **Pontuação árabe**: vírgula «،», ponto e vírgula «؛», interrogação «؟». Aspas «» (como em pt; espelham-se sozinhas em RTL). Ponto final e exclamação normais.
- **Sem tatweel (ـ)** para esticar palavras e **sem harakat** (vogais curtas), salvo onde a leitura fique ambígua.
- **Os {marcadores} são os do português**, sem acrescentar nem tirar. Nas chaves de `js/i18n.js` os símbolos «—», «·», «×», «…», «+», «%», «« »» e os emojis só aparecem onde o português os tem.
- **Aguardente (decidido)**: «العرق» (aguardente), «عرق النبيذ» (aguardente vínica), «التفل» (bagaço), «عرق التفل» (bagaceira). **Nunca «grappa»** (é italiana) nem uma palavra de outra língua europeia.
- **Vinho e aguardente**: o jogo fala deles sem rodeios, como nas outras línguas; usar o termo comum e neutro, sem eufemismos nem juízos.
- **Horas e datas**: os nomes de dias e meses vêm do locale `ar-u-nu-latn` (meses gregorianos: «يناير»…).
- **Provas às cegas**: sem números nem palavras de tempo (dia, hora, ano, mês, semana), nem «Fygmo»; a descrição nunca diz o nome da cor; só a linha que ensina diz a sua. *(As palavras de tempo e os nomes das cores em árabe decidem-se na parte 3.)*
- **Fonte**: Baloo Bhaijaan 2 (subconjunto árabe, `assets/fontes/`), com a Noto Sans Arabic do sistema como reserva; `letter-spacing: 0` em `:lang(ar)` (o espaçamento parte as ligações das letras).

## Nomes que não se traduzem
Os nomes inventados do jogo ficam **latinos e isolados**; os nomes portugueses de lugares, pessoas e castas **transcrevem-se em letras árabes**, sempre da mesma forma em todo o jogo.

| Português | Árabe | Como fica |
|---|---|---|
| YoshiCat | YoshiCat | **latino**, isolado com `isolarNomesLatinos()` |
| Fygmo, Fygmo II | Fygmo, Fygmo II | **latino**, isolado; nunca «Fygmo 2» |
| os Fygmos | Fygmos | **latino**, isolado |
| Chizo | Chizo | **latino**, isolado (está em `NOMES_LATINOS_ISOLAR`) |
| Quinta do Moscatel | كينتا دو موسكاتيل | transcrição (no título e no nome próprio) |
| Quinta (no texto corrido) | المزرعة | «a Quinta» = «المزرعة» |
| Setúbal, Sado, Arrábida, Azeitão, Palmela, Sesimbra, Alcácer, Montado, Mourisca, Livramento, Casa Bocage | سيتوبال، سادو، أرابيدا، أزيتاو، بالميلا، سيزيمبرا، ألكاسر، مونتادو، موريسكا، ليفرامينتو، كازا بوكاج | transcrição; «Mesa do Sado» = «مائدة سادو» (sem artigo) |
| Moscatel (o vinho); Moscatel de Setúbal, Moscatel Roxo, Moscatel Graúdo, Castelão | الموسكاتيل؛ موسكاتيل سيتوبال، موسكاتيل روشو، موسكاتيل غراودو، كاستيلاو | transcrição; casta = «الصنف» |
| Rafeiro do Alentejo | كلب رافيرو دو ألنتيجو | raça do Chizo, transcrita |

## Lugares e recursos da Quinta
| Português | Árabe | Nota |
|---|---|---|
| Vinha | الكرم | |
| Adega | دار النبيذ | |
| Cave | القبو | |
| Cave de Reserva | قبو المخزون | |
| Reserva | المخزون | |
| Reserva Especial | المخزون الخاص | |
| Despensa | المؤونة | |
| Lagar | المعصرة | |
| Alambique | الإنبيق | |
| Câmara (de provas) | قاعة التذوق | |
| Câmara de Provadores (nível 9) | قاعة المتذوقين | |
| Loja da Quinta | متجر المزرعة | |
| Estrada | الطريق | |
| Cepa Roxa | الكرمة البنفسجية | |
| Gotas | قطرات (قطرات الموسكاتيل) | |
| Uvas (o recurso) | العنب | |
| Reputação | السمعة | |
| Conhecimento | المعرفة | |
| Nível | المستوى | |
| Capítulo | الفصل | |
| Coleção / Garrafas de Coleção | المجموعة / زجاجات المجموعة | |
| Enciclopédia do Moscatel | موسوعة الموسكاتيل | |
| entrada (da Enciclopédia) | مدخل | |
| Explorar | استكشاف | |
| Proteger (a Quinta) | حماية المزرعة | |
| Garrafa | زجاجة (feminino) | |
| Barril / barrica | برميل | |
| Rolha / cortiça | سدادة فلين / الفلين | |
| Encomenda | طلبية | |
| Conquistas | الإنجازات | |
| Objetivos do dia / objetivo | أهداف اليوم / هدف | |
| selo (dos objetivos) | ختم (أختام) | |
| Prova às cegas | التذوق الأعمى | |
| Rima do dia | قافية اليوم | |
| Palavras da Quinta | كلمات المزرعة | |
| Caderno dos Fygmos | دفتر Fygmos | |
| Ronda do Chizo | جولة Chizo | |
| Edição São Martinho | إصدار ساو مارتينيو | |
| Mesa do Sado / de Azeitão … | مائدة سادو / مائدة أزيتاو … | |
| Moinho de Maré | طاحونة المد | |
| comporta | البوابة | |
| porcos | الخنزيران (são dois: dual) | |
| Perfil / Definições | الملف الشخصي / الإعدادات | |
| nuvem (gravação) | السحابة | |

## Vinho e destilação
| Português | Árabe | Nota |
|---|---|---|
| uva (a fruta) | العنب (حبة عنب) | |
| vinho | النبيذ | |
| videira / cepa | الكرمة (كرمات) | |
| bacelo | شتلة (شتلات) | |
| cacho | عنقود (عناقيد) | |
| bago | حبة (حبات) | |
| bagaço | التفل | |
| bagaceira | عرق التفل | |
| aguardente vínica | عرق النبيذ | |
| aguardente (no barril, em Proteger) | العرق | |
| destilar | تقطير | |
| fortificar (o lote) | تدعيم | |
| lote | دفعة | |
| prensar / prensa | عصر / المكبس | |
| pisar (no Lagar) | دوس | |
| engarrafar | تعبئة | |
| mosto | العصير (عصير العنب) | |
| vindima | القطاف | |
| colher | قطف / الحصاد (colheita: المحصول) | |
| poda / podar | تقليم | |
| casta | الصنف | |
| provar / provador | تذوق / متذوق | |
| brindar | رفع النخب | |
| cores das garrafas: Jovem, Dourado, Âmbar, Cobre | فتي، ذهبي، كهرماني، نحاسي | |
| míldio / oídio | البياض الزغبي / البياض الدقيقي | |
| estacas | الدعامات | |
| adubo / compostagem | سماد / تحضير السماد | |
| ervas daninhas | الأعشاب الضارة | |

## Pessoas
| Português | Árabe | Nota |
|---|---|---|
| Sr. Valentim | السيد فالنتين | |
| Marisa | ماريزا | |
| Dr. Henrique | الدكتور هنريكي | |
| «ao Sr. Valentim», «à Marisa», «ao Dr. Henrique» (oferta.a.*) | للسيد فالنتين، لماريزا، للدكتور هنريكي | |
| enólogo / trabalhadora da vindima / provador | خبير النبيذ / عاملة القطاف / متذوق النبيذ | |
| Sr. X (vizinhos) | السيد X (السيد جواكين…) | |
| Dona X (vizinhas) | السيدة X (السيدة أميليا…) | «Dona» = «السيدة», como «Sr.» = «السيد» |
| vizinho / vizinhos | جار / الجيران | |

## Festas
| Português | Árabe | Nota |
|---|---|---|
| São Martinho | ساو مارتينيو | |
| Natal / Missa do Galo | عيد الميلاد / قداس منتصف الليل | |
| Carnaval / Quarta-feira de Cinzas | الكرنفال / أربعاء الرماد | |
| Páscoa / amêndoas | عيد الفصح (أحد الفصح) / حلوى اللوز | |
| Dia de Reis | عيد الملوك | Bolo-Rei de Reis: «بولو ري عيد الملوك» |
| Santos Populares (Santo António, São João, São Pedro) | أعياد القديسين الشعبية (سانتو أنطونيو، ساو جواو، ساو بيدرو) | nomes dos santos transcritos, como São Martinho |
| Festa das Vindimas | عيد القطاف (عيد القطاف في بالميلا) | Rainha das Vindimas: «ملكة القطاف» |
| castanhas | الكستناء | assador: «مشواة الكستناء» |
| bacalhau | البكالاو | transcrito; «البكالاو المجفف» quando é preciso explicar |
| fogueira | النار (نار الاحتفال no título) | |
| Feira de Sant'Iago / feira / dia de São Tiago | سوق سانتياغو / السوق / عيد ساو تياغو | Parque Sant'Iago: «منتزه سانتياغو» |
| Dona Lurdes, a vindimadora | السيدة لورديش، قاطفة العنب | |
| cortejo / corso | الموكب | os dois |
| carro enfeitado (alegórico) | عربة مزينة | |
| fantasias / máscara / mascarado | الأزياء التنكرية / قناع / متنكر | |
| fava (no Bolo-Rei) | حبة الفول | |
| quadra (do Manjerico) | الرباعية | |
| bolota | بلوطة (البلوط) | |
| mosto novo | العصير الجديد | mosto = «العصير» (glossário da parte 2) |
| banca (de feira) | كشك | |
| os prémios contam a dobrar | الجوائز مضاعفة. | |
| já feita hoje | تمت اليوم | |
| (Modo de teste: nada ficou gravado.) | (وضع التجربة: لم يحفظ شيء.) | |

## Estrada e Caderno
| Português | Árabe | Nota |
|---|---|---|
| Dona Amélia, Dona Natália, Dona Fernanda, Dona Rosa, Dona Lurdes, Dona Maria | السيدة أميليا، السيدة ناتاليا، السيدة فرناندا، السيدة روزا، السيدة لورديش، السيدة ماريا | |
| Sr. Joaquim, Sr. Armindo, Sr. Albano, Sr. Anselmo, Sr. Álvaro, Sr. Zeferino | السيد جواكين، السيد أرميندو، السيد ألبانو، السيد أنسيلمو، السيد ألفارو، السيد زيفيرينو | |
| Tomás | توماس | só o nome, como em pt |
| «Leva lá …, vizinho!» | «هذه … لك، من جار إلى جار!» | sem «يا جار» (masculino) nem imperativo; «Bom dia, vizinho» = «صباح الخير.» |
| choco | حبار | choco frito: «الحبار المقلي» |
| peixe-espada preto | سمك السيف الأسود | |
| pinhão / pinha | حب الصنوبر / كوز الصنوبر | pinheiro-manso: «الصنوبر الثمري» |
| cortiça / tirar a cortiça | الفلين / نزع الفلين | sobreiro: «البلوط الفليني» |
| salinas | الملاحات | salineiro: «عامل ملاحة» |
| Mercado do Livramento, Museu do Arroz, montado, Comporta | سوق ليفرامينتو، متحف الأرز، المونتادو، كومبورتا | |
| Caderno do Fygmo | دفتر Fygmos | como «Caderno dos Fygmos» (parte 2) |
| boina / monóculo | القبعة / المونوكل | |

## Dados (níveis, capítulos, palavras, Enciclopédia, histórias)
| Português | Árabe | Nota |
|---|---|---|
| Moscatel de X / do X (nomes dos níveis) | *(a decidir)* | |
| Enciclopédia / Descobre as 3 histórias de X na Enciclopédia. | *(a decidir)* | |
| sobreiro / cortiça / tirada da cortiça | *(a decidir)* | |
| lagar de azeite / azeitona / azeite | *(a decidir)* | |
| salina / salineiro | *(a decidir)* | |
| colmeia / apicultor | *(a decidir)* | |
| golfinho-roaz | *(a decidir)* | |
| estuário | *(a decidir)* | |
| arrozal / arroz | *(a decidir)* | |
| pinha / pinhão / pinheiro-manso | *(a decidir)* | |
| castanheiro / ouriço | *(a decidir)* | |
| coalho / soro / flor de cardo | *(a decidir)* | |
| feira / feirante | *(a decidir)* | |
| alvará régio, marnoto, redura, desbóia, entrecasco, maquia, pousada, Assobiador | *(a decidir)* | |
| peixe-espada preto / espinhel | *(a decidir)* | |
| castelo / forte / convento | *(a decidir)* | |
| Ordem de Santiago / mouros | *(a decidir)* | |
| Reserva da Biosfera / Reserva Natural / zona húmida | *(a decidir)* | |
| Património Mundial | *(a decidir)* | |
| barco rabelo / pipa (de vinho) / caves de Gaia | *(a decidir)* | |
| miradouro | *(a decidir)* | |
| casa (de vinhos) | *(a decidir)* | |
| século XVII | *(a decidir)* | |
| Provas: figo / noz / frutos secos / laranja cristalizada / passas | *(a decidir)* | |
| Provas: linhas que ensinam | *(a decidir)* | |

## Ficam em português (sem tradução)
**Decidido:** transcritas em letras árabes (a mesma regra dos topónimos), sempre iguais, com uma explicação curta à volta quando a frase o pedir («كعكة بولو ري»). A grafia fixa para as partes seguintes:

| Português | Árabe |
|---|---|
| Consoada | كونسوادا |
| Bolo-Rei | بولو ري |
| Folar | فولار |
| Manjerico | مانجيريكو |
| Sardinhada | ساردينيادا |
| Arraial | أرايال |
| Janeiras | جانيراس |
| Jeropiga | جيروبيغا |
| rabanadas | رابانادا |
| filhós | فيليوش |
| água-pé | أغوا بي |
| Magusto | ماغوشتو |
| Torna-Viagem | تورنا فياجيم |


Consoada, Bolo-Rei, Folar, Manjerico, Sardinhada, Arraial, Janeiras, Jeropiga, rabanadas, filhós, água-pé; as castas e vinhos Moscatel Graúdo, Moscatel Roxo, Castelão; arroz carolino; e na Enciclopédia Curtimenta, Pintor, Torna-Viagem, Magusto, marchas, aletria, Enterro do Bacalhau, careto.

## Regras da parte 3 (festas, Estrada, Caderno)
- **Setas de «Voltar»**: em árabe (RTL) voltar é para a direita: os textos `ar` usam **➡**, nunca ⬅ (`hub.btnSair`, `nav.voltarQuinta`, `nav.voltar`). A seta do balão de fala («há mais») espelha-se em RTL (`[dir="rtl"] .dialogue-next`).
- **Opções das cenas** (festas): nome de ação (مصدر), como os botões: «تغطية المشواة…»، «الطلب منه…».
- **«Já fizeste… Volta amanhã»**: passado neutro e sem imperativo: «صنعت الجيروبيغا اليوم. المزيد غدا.» ou «… تبقى للغد.»
- **Falta de recursos**: «ما زالت تنقص القطرات… يلزم جمع المزيد ثم العودة.»
- **«Vizinho» a falar com o jogador**: sem vocativo com género; «من جار إلى جار».
- **Entre personagens** (Fygmo a falar com o Fygmo II no Caderno) o imperativo masculino é correto: o género é conhecido.
- **Os dois porcos** (Fygmo e Fygmo II): dual («الخنزيران»، «يريدان»).
- **Séculos**: algarismos ocidentais, «القرن 19» (sem numeração romana).

## Termos a decidir (resumo)
Decidido na parte 2: tratamento do jogador, forma dos textos com `{n}`, regra dos nomes portugueses (transcrição), aguardente e bagaceira, lugares, recursos, pessoas das visitas e os termos de vinho e destilação usados nos ecrãs. Fica para as partes 3 a 5:
- (parte 3: festas, Estrada e Caderno decididos acima)
- cores das provas às cegas e palavras de tempo proibidas nelas (partes 4 e 5);
- os termos da tabela «Dados» ainda marcados *(a decidir)*, sempre com a regra da transcrição para nomes portugueses.
