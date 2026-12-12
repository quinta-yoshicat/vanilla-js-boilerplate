# Glossário do árabe (العربية)

**Estado: esqueleto (parte 1 de 4).** Ainda não há tradução: este ficheiro fixa a estrutura, as regras e a lista de termos a decidir antes da parte 2. Quando um termo for decidido, escreve-se na coluna «Árabe» e passa a ser fixo: usa-se sempre, em todas as partes da tradução (ecrãs, dados, festas, Estrada, Caderno, Enciclopédia).

## O código da língua: `ar`
No jogo a língua chama-se **`ar`**: `state.lang = 'ar'`, `TRANSLATIONS.ar`, textos `{ pt, en, es, ..., ar }`, botão `btn-lingua-ar` («العربية», sem bandeira porque o árabe é de muitos países, e sem `data-i18n`). `<html lang="ar" dir="rtl">` (`HTML_LANG_DO_IDIOMA.ar`, `RTL_LINGUAS`). Datas e números em `ar-u-nu-latn` (`LOCALE_DO_IDIOMA.ar`): algarismos ocidentais e calendário gregoriano; nunca `ar-SA` (calendário hijri). A constante que liga e desliga a língua é `LINGUA_AR_ATIVA` (em `js/i18n.js`), hoje `false`.

## Regras
- **Árabe padrão moderno (فصحى معاصرة)**, simples e claro, para crianças e adultos. Sem dialeto (nem egípcio, nem levantino, nem do Golfo, nem magrebino) e sem palavras raras ou clássicas quando há uma comum.
- **Tratamento do jogador** *(a decidir na parte 2)*: «أنت» no singular. O árabe marca o género no verbo e no adjetivo dirigidos a «tu» (masculino «أنتَ تجمع», feminino «أنتِ تجمعين»). O jogo não sabe quem joga, por isso **evita-se a 2.ª pessoa com género**: preferir frases impessoais, a 1.ª pessoa do plural ou o nome de ação (مصدر) nos botões. Títulos e conquistas dizem a qualidade, não a pessoa (como no indonésio).
- **Plural e número**: o árabe tem singular, dual e plural, e o substantivo depois de um número muda (3 a 10 plural, 11 a 99 singular acusativo, 100 ou mais singular). Os textos do jogo usam `{n}`: evitar o substantivo concordado com o número, com formas que servem para qualquer `{n}` (o substantivo antes, o número depois: «زجاجات: {n}») ou chaves separadas quando for preciso. *(Lista das chaves com `{n}` a rever na parte 2.)*
- **Género gramatical**: concordar com o substantivo árabe escolhido (por exemplo «زجاجة», garrafa, é feminino), não com o português.
- **Algarismos ocidentais** (0 a 9) em todo o lado, também dentro do texto árabe e nos dados (datas, hectares, percentagens: os números do português). Nunca os árabes-índicos (٠١٢٣…).
- **Nomes latinos dentro de texto árabe** (YoshiCat, Fygmo II, Fygmos, Fygmo): ficam em letras latinas e isolam-se com `isolarNomesLatinos()` / `isolarBidi()` (FSI U+2068 … PDI U+2069, em `js/i18n.js`), para a pontuação e os números à volta não trocarem de lugar. O isolamento aplica-se na parte 2; nunca se escrevem os caracteres FSI/PDI à mão nos textos.
- **Pontuação árabe**: vírgula «،», ponto e vírgula «؛», interrogação «؟». Aspas «» (como em pt; espelham-se sozinhas em RTL). Ponto final e exclamação normais.
- **Sem tatweel (ـ)** para esticar palavras e **sem harakat** (vogais curtas), salvo onde a leitura fique ambígua.
- **Os {marcadores} são os do português**, sem acrescentar nem tirar. Nas chaves de `js/i18n.js` os símbolos «—», «·», «×», «…», «+», «%», «« »» e os emojis só aparecem onde o português os tem.
- **Aguardente**: *(a decidir na parte 2)*, mas **nunca «grappa»** (é italiana) nem uma palavra de outra língua europeia.
- **Vinho e aguardente**: o jogo fala deles sem rodeios, como nas outras línguas; usar o termo comum e neutro, sem eufemismos nem juízos.
- **Horas e datas**: os nomes de dias e meses vêm do locale `ar-u-nu-latn` (meses gregorianos: «يناير»…).
- **Provas às cegas**: sem números nem palavras de tempo (dia, hora, ano, mês, semana), nem «Fygmo»; a descrição nunca diz o nome da cor; só a linha que ensina diz a sua. *(As palavras de tempo e os nomes das cores em árabe decidem-se na parte 3.)*
- **Fonte**: Baloo Bhaijaan 2 (subconjunto árabe, `assets/fontes/`), com a Noto Sans Arabic do sistema como reserva; `letter-spacing: 0` em `:lang(ar)` (o espaçamento parte as ligações das letras).

## Nomes que não se traduzem
Proposta: os nomes inventados do jogo ficam **latinos e isolados**; os nomes portugueses de lugares e pessoas decidem-se na parte 2 (transcrição árabe ou latino isolado), sempre da mesma forma em todo o jogo.

| Português | Árabe | Como fica |
|---|---|---|
| YoshiCat | YoshiCat | **latino**, isolado com `isolarNomesLatinos()` |
| Fygmo, Fygmo II | Fygmo, Fygmo II | **latino**, isolado; nunca «Fygmo 2» |
| os Fygmos | Fygmos | **latino**, isolado |
| Chizo | *(a decidir)* | latino isolado ou transcrição |
| Quinta do Moscatel | *(a decidir)* | nome próprio; se ficar latino, isolado |
| Quinta | *(a decidir)* | |
| Setúbal, Sado, Arrábida, Azeitão, Palmela, Sesimbra, Alcácer, Montado, Mourisca, Livramento, Casa Bocage | *(a decidir)* | topónimos: transcrição árabe ou latino isolado |
| Moscatel (o vinho) | *(a decidir)* | «Moscatel Roxo», «Moscatel de Setúbal», «Moscatel Graúdo» |
| Rafeiro do Alentejo | *(a decidir)* | raça do Chizo |

## Lugares e recursos da Quinta
| Português | Árabe | Nota |
|---|---|---|
| Vinha | *(a decidir)* | |
| Adega | *(a decidir)* | |
| Cave | *(a decidir)* | |
| Cave de Reserva | *(a decidir)* | |
| Reserva | *(a decidir)* | |
| Reserva Especial | *(a decidir)* | |
| Despensa | *(a decidir)* | |
| Lagar | *(a decidir)* | |
| Alambique | *(a decidir)* | |
| Câmara (de provas) | *(a decidir)* | |
| Câmara de Provadores (nível 9) | *(a decidir)* | |
| Loja da Quinta | *(a decidir)* | |
| Estrada | *(a decidir)* | |
| Cepa Roxa | *(a decidir)* | |
| Gotas | *(a decidir)* | |
| Uvas (o recurso) | *(a decidir)* | |
| Reputação | *(a decidir)* | |
| Conhecimento | *(a decidir)* | |
| Nível | *(a decidir)* | |
| Capítulo | *(a decidir)* | |
| Coleção / Garrafas de Coleção | *(a decidir)* | |
| Enciclopédia do Moscatel | *(a decidir)* | |
| entrada (da Enciclopédia) | *(a decidir)* | |
| Explorar | *(a decidir)* | |
| Proteger (a Quinta) | *(a decidir)* | |
| Garrafa | *(a decidir)* | |
| Barril / barrica | *(a decidir)* | |
| Rolha / cortiça | *(a decidir)* | |
| Encomenda | *(a decidir)* | |
| Conquistas | *(a decidir)* | |
| Objetivos do dia / objetivo | *(a decidir)* | |
| selo (dos objetivos) | *(a decidir)* | |
| Prova às cegas | *(a decidir)* | |
| Rima do dia | *(a decidir)* | |
| Palavras da Quinta | *(a decidir)* | |
| Caderno dos Fygmos | *(a decidir)* | |
| Ronda do Chizo | *(a decidir)* | |
| Edição São Martinho | *(a decidir)* | |
| Mesa do Sado / de Azeitão … | *(a decidir)* | |
| Moinho de Maré | *(a decidir)* | |
| comporta | *(a decidir)* | |
| porcos | *(a decidir)* | |
| Perfil / Definições | *(a decidir)* | |
| nuvem (gravação) | *(a decidir)* | |

## Vinho e destilação
| Português | Árabe | Nota |
|---|---|---|
| uva (a fruta) | *(a decidir)* | |
| vinho | *(a decidir)* | |
| videira / cepa | *(a decidir)* | |
| bacelo | *(a decidir)* | |
| cacho | *(a decidir)* | |
| bago | *(a decidir)* | |
| bagaço | *(a decidir)* | |
| bagaceira | *(a decidir)* | |
| aguardente vínica | *(a decidir)* | |
| aguardente (no barril, em Proteger) | *(a decidir)* | |
| destilar | *(a decidir)* | |
| fortificar (o lote) | *(a decidir)* | |
| lote | *(a decidir)* | |
| prensar / prensa | *(a decidir)* | |
| pisar (no Lagar) | *(a decidir)* | |
| engarrafar | *(a decidir)* | |
| mosto | *(a decidir)* | |
| vindima | *(a decidir)* | |
| colher | *(a decidir)* | |
| poda / podar | *(a decidir)* | |
| casta | *(a decidir)* | |
| provar / provador | *(a decidir)* | |
| brindar | *(a decidir)* | |
| cores das garrafas: Jovem, Dourado, Âmbar, Cobre | *(a decidir)* | |
| míldio / oídio | *(a decidir)* | |
| estacas | *(a decidir)* | |
| adubo / compostagem | *(a decidir)* | |
| ervas daninhas | *(a decidir)* | |

## Pessoas
| Português | Árabe | Nota |
|---|---|---|
| Sr. Valentim | *(a decidir)* | |
| Marisa | *(a decidir)* | |
| Dr. Henrique | *(a decidir)* | |
| «ao Sr. Valentim», «à Marisa», «ao Dr. Henrique» (oferta.a.*) | *(a decidir)* | |
| enólogo / trabalhadora da vindima / provador | *(a decidir)* | |
| Sr. X (vizinhos) | *(a decidir)* | |
| Dona X (vizinhas) | *(a decidir)* | |
| vizinho / vizinhos | *(a decidir)* | |

## Festas
| Português | Árabe | Nota |
|---|---|---|
| São Martinho | *(a decidir)* | |
| Natal / Missa do Galo | *(a decidir)* | |
| Carnaval / Quarta-feira de Cinzas | *(a decidir)* | |
| Páscoa / amêndoas | *(a decidir)* | |
| Dia de Reis | *(a decidir)* | |
| Santos Populares (Santo António, São João, São Pedro) | *(a decidir)* | |
| Festa das Vindimas | *(a decidir)* | |
| castanhas | *(a decidir)* | |
| bacalhau | *(a decidir)* | |
| fogueira | *(a decidir)* | |
| Feira de Sant'Iago / feira / dia de São Tiago | *(a decidir)* | |
| Dona Lurdes, a vindimadora | *(a decidir)* | |
| cortejo / corso | *(a decidir)* | |
| carro enfeitado (alegórico) | *(a decidir)* | |
| fantasias / máscara / mascarado | *(a decidir)* | |
| fava (no Bolo-Rei) | *(a decidir)* | |
| quadra (do Manjerico) | *(a decidir)* | |
| bolota | *(a decidir)* | |
| mosto novo | *(a decidir)* | |
| banca (de feira) | *(a decidir)* | |
| os prémios contam a dobrar | *(a decidir)* | |
| já feita hoje | *(a decidir)* | |
| (Modo de teste: nada ficou gravado.) | *(a decidir)* | |

## Estrada e Caderno
| Português | Árabe | Nota |
|---|---|---|
| Dona Amélia, Dona Natália, Dona Fernanda, Dona Rosa, Dona Lurdes, Dona Maria | *(a decidir)* | |
| Sr. Joaquim, Sr. Armindo, Sr. Albano, Sr. Anselmo, Sr. Álvaro, Sr. Zeferino | *(a decidir)* | |
| Tomás | *(a decidir)* | |
| «Leva lá …, vizinho!» | *(a decidir)* | |
| choco | *(a decidir)* | |
| peixe-espada preto | *(a decidir)* | |
| pinhão / pinha | *(a decidir)* | |
| cortiça / tirar a cortiça | *(a decidir)* | |
| salinas | *(a decidir)* | |
| Mercado do Livramento, Museu do Arroz, montado, Comporta | *(a decidir)* | |
| Caderno do Fygmo | *(a decidir)* | |
| boina / monóculo | *(a decidir)* | |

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
*(A decidir na parte 2: em letras latinas e isoladas, ou transcritas em árabe, com uma explicação curta à volta quando a frase o pedir.)*

Consoada, Bolo-Rei, Folar, Manjerico, Sardinhada, Arraial, Janeiras, Jeropiga, rabanadas, filhós, água-pé; as castas e vinhos Moscatel Graúdo, Moscatel Roxo, Castelão; arroz carolino; e na Enciclopédia Curtimenta, Pintor, Torna-Viagem, Magusto, marchas, aletria, Enterro do Bacalhau, careto.

## Termos a decidir (resumo)
- Tratamento do jogador e forma neutra dos botões (frase impessoal, nome de ação ou 1.ª pessoa do plural).
- Forma dos textos com `{n}` (plural e dual).
- Nomes portugueses: transcrição árabe ou latino isolado (Chizo, Quinta, Quinta do Moscatel, topónimos, festas, castas).
- Aguardente e bagaceira (nunca «grappa»), jeropiga, água-pé.
- Cores das provas às cegas e palavras de tempo proibidas nelas.
- Todos os termos das tabelas acima marcados *(a decidir)*.
