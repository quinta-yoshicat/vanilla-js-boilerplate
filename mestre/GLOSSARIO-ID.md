# Glossário do indonésio (bahasa Indonesia)

Termos fixos do jogo em indonésio. Usa-os sempre, em todas as partes da tradução (ecrãs, dados, festas, Estrada, Caderno, Enciclopédia).
Tratamento do jogador por «kamu» (e «-mu»: «botolmu», «Simpananmu»), tom simples e próximo, sem «Anda». Aspas «» (como em pt). Nada de «'» (o indonésio quase não precisa de apóstrofo; se for preciso, «’»).

## O código da língua: `ind`, nunca `id`
No jogo a língua chama-se **`ind`** (ISO 639-3): `state.lang = 'ind'`, `TRANSLATIONS.ind`, textos `{ pt, en, es, ..., ind }`, botão `btn-lingua-ind`, chave `lingua.ind`.
Não se usa `id` porque `id` já é o nome do campo de identificação de muitas entradas (rimas, páginas do Caderno, visitas, vizinhos da Estrada): com `currentLang = 'id'`, `entrada[currentLang]` devolvia o identificador (por exemplo `'rima_ronda_vinha'`) em vez do texto. Só fora do jogo se escreve `id`: `<html lang="id">` (`HTML_LANG_DO_IDIOMA.ind`) e as datas em `id-ID` (`LOCALE_DO_IDIOMA.ind`). A constante que liga e desliga a língua é `LINGUA_ID_ATIVA` (em `js/i18n.js`).

## Nomes que não se traduzem
| Português | Indonésio | Nota |
|---|---|---|
| YoshiCat | YoshiCat | sem «_» |
| Fygmo, Fygmo II | Fygmo, Fygmo II | nunca «Fygmo 2» |
| os Fygmos | Fygmo («para Fygmo» se for preciso o plural) | «Buku Catatan Fygmo» |
| Chizo | Chizo | |
| Quinta do Moscatel | Quinta do Moscatel | nome próprio, sem artigo («YoshiCat dan Quinta do Moscatel») |
| Quinta | Quinta | com maiúscula, sem artigo («di Quinta», «ke Quinta») |
| Setúbal, Sado, Arrábida, Azeitão, Palmela, Sesimbra, Alcácer, Montado, Mourisca, Livramento, Casa Bocage | iguais | topónimos com os acentos portugueses |
| Moscatel (o vinho) | Moscatel | «Moscatel Roxo», «Moscatel de Setúbal», «Moscatel Graúdo» |
| Rafeiro do Alentejo | Rafeiro do Alentejo | raça do Chizo |

## Lugares e recursos da Quinta
| Português | Indonésio |
|---|---|
| Vinha | Kebun Anggur |
| Adega | Kilang Anggur |
| Cave | Ruang Bawah Tanah |
| Cave de Reserva | Ruang Simpanan |
| Reserva | Simpanan («Simpananmu», «Simpanan Ambar») |
| Reserva Especial | Simpanan Istimewa |
| Despensa | Pantri |
| Lagar | Lagar (sempre com maiúscula) |
| Alambique | Alat Suling |
| Câmara (de provas) | Ruang Cicip |
| Câmara de Provadores (nível 9) | Ruang Para Pencicip |
| Loja da Quinta | Toko Quinta |
| Estrada | Jalan Desa |
| Cepa Roxa | Pohon Anggur Ungu |
| Gotas | Tetes («Tetes Moscatel») |
| Uvas (o recurso) | Buah Anggur («{n} buah anggur») |
| Reputação | Reputasi |
| Conhecimento | Pengetahuan |
| Nível | Level |
| Capítulo | Bab |
| Coleção / Garrafas de Coleção | Koleksi / Botol Koleksi |
| Enciclopédia do Moscatel | Ensiklopedia Moscatel |
| entrada (da Enciclopédia) | entri |
| Explorar | Jelajahi |
| Proteger (a Quinta) | Lindungi (Quinta) |
| Garrafa | botol |
| Barril / barrica | tong |
| Rolha / cortiça | sumbat gabus / gabus |
| Encomenda | pesanan |
| Conquistas | Pencapaian («Buku Pencapaian») |
| Objetivos do dia / objetivo | target hari ini / target |
| selo (dos objetivos) | cap |
| Prova às cegas | Cicip Buta |
| Rima do dia | Rima Hari Ini |
| Palavras da Quinta | Kata-Kata Quinta |
| Caderno dos Fygmos | Buku Catatan Fygmo |
| Ronda do Chizo | Patroli Chizo |
| Edição São Martinho | Edisi Santo Martinus |
| Mesa do Sado / de Azeitão … | Meja Sado / Meja Azeitão … |
| Moinho de Maré | Kincir Pasang («Kincir Pasang Mourisca») |
| comporta | pintu air |
| porcos | babi («para babi») |
| Perfil / Definições | Profil / Pengaturan |
| nuvem (gravação) | cloud |

## Vinho e destilação
| Português | Indonésio |
|---|---|
| uva (a fruta) | buah anggur (nunca só «anggur», que também quer dizer vinho) |
| vinho | anggur («anggur merah» = tinto) |
| videira / cepa | pohon anggur |
| bacelo | bibit (anggur) |
| cacho | tandan |
| bago | butir anggur |
| bagaço | ampas anggur |
| bagaceira | brendi ampas |
| aguardente vínica | brendi anggur |
| aguardente (no barril, em Proteger) | brendi («tong brendi») |
| destilar | menyuling |
| fortificar (o lote) | memperkuat |
| lote | batch |
| prensar / prensa | memeras / alat peras |
| pisar (no Lagar) | menginjak |
| engarrafar | membotolkan |
| mosto | sari anggur |
| vindima | panen anggur |
| colher | memetik |
| poda / podar | pemangkasan / memangkas |
| casta | varietas anggur |
| provar / provador | mencicipi / pencicip |
| brindar | bersulang |
| cores das garrafas: Jovem, Dourado, Âmbar, Cobre | Muda, Keemasan, Ambar, Tembaga |
| míldio / oídio | embun bulu / embun tepung |
| estacas | tiang penyangga |
| adubo / compostagem | pupuk / pengomposan, kompos |
| ervas daninhas | gulma |

## Pessoas
| Português | Indonésio |
|---|---|
| Sr. Valentim | Pak Valentim |
| Marisa | Marisa |
| Dr. Henrique | Dr. Henrique |
| «ao Sr. Valentim», «à Marisa», «ao Dr. Henrique» (oferta.a.*) | kepada Pak Valentim, kepada Marisa, kepada Dr. Henrique («Kamu memberikan {bem} {nome}») |
| enólogo / trabalhadora da vindima / provador | pembuat anggur / pemetik anggur / pencicip anggur |
| Sr. X (vizinhos) | Pak X |
| Dona X (vizinhas) | Bu X |
| vizinho / vizinhos | tetangga / para tetangga |

## Festas
| Português | Indonésio |
|---|---|
| São Martinho | Hari Santo Martinus |
| Natal / Missa do Galo | Natal / Misa Tengah Malam |
| Carnaval / Quarta-feira de Cinzas | Karnaval / Rabu Abu |
| Páscoa / amêndoas | Paskah / almond (almond bergula; nunca «almon») |
| Dia de Reis | Hari Raya Tiga Raja |
| Santos Populares (Santo António, São João, São Pedro) | Santos Populares (Santo Antonius, Santo Yohanes, Santo Petrus) |
| Festa das Vindimas | Pesta Panen Anggur |
| castanhas | kastanye |
| bacalhau | ikan kod asin |
| fogueira | api unggun |
| Feira de Sant'Iago / feira / dia de São Tiago | Pekan Raya Sant’Iago / pekan raya / hari Santo Yakobus (com ’, nunca '; «pasar raya» é supermercado) |
| Dona Lurdes, a vindimadora | Bu Lurdes, si pemetik anggur |
| cortejo / corso | arak-arakan / pawai |
| carro enfeitado (alegórico) | mobil hias (nunca «kereta hias», que soa a malaio) |
| fantasias / máscara / mascarado | kostum / topeng / yang bertopeng |
| fava (no Bolo-Rei) | kacang fava («Kacang Fava» no botão e no título; nunca «biji kacang») |
| quadra (do Manjerico) | pantun |
| bolota | biji ek |
| mosto novo | sari anggur baru |
| banca (de feira) | lapak |
| os prémios contam a dobrar | Hadiahnya dihitung dua kali lipat |
| já feita hoje | sudah dilakukan hari ini |
| (Modo de teste: nada ficou gravado.) | (Mode uji: tidak ada yang tersimpan.) |

## Estrada e Caderno
| Português | Indonésio |
|---|---|
| Dona Amélia, Dona Natália, Dona Fernanda, Dona Rosa, Dona Lurdes, Dona Maria | Bu Amélia, Bu Natália, Bu Fernanda, Bu Rosa, Bu Lurdes, Bu Maria |
| Sr. Joaquim, Sr. Armindo, Sr. Albano, Sr. Anselmo, Sr. Álvaro, Sr. Zeferino | Pak Joaquim, Pak Armindo, Pak Albano, Pak Anselmo, Pak Álvaro, Pak Zeferino |
| Tomás | Tomás (só o nome, como em pt) |
| «Leva lá …, vizinho!» | «Bawalah …, tetangga!» |
| choco | sotong |
| peixe-espada preto | ikan layur hitam |
| pinhão / pinha | kacang pinus / buah pinus |
| cortiça / tirar a cortiça | gabus / mengupas gabus |
| salinas | tambak garam |
| Mercado do Livramento, Museu do Arroz, montado, Comporta | ficam em português |
| Caderno do Fygmo | Buku Catatan Fygmo |
| boina / monóculo | baret / monokel |

Os papéis dos vizinhos começam por minúscula, como em português («pembuat keju dari Azeitão»). Os vizinhos falam ao jogador por «kamu»; quando o chamam, é «tetangga», que não tem género. O Sr. Valentim, o Dr. Henrique e os vizinhos mais velhos dizem «saya»; a Marisa e os Fygmos (no Caderno) dizem «aku».

## Dados (níveis, capítulos, palavras, Enciclopédia, histórias)
| Português | Indonésio |
|---|---|
| Moscatel de X / do X (nomes dos níveis) | Moscatel dari X («Moscatel Sang Penyair», «Moscatel Rabelo») |
| Enciclopédia / Descobre as 3 histórias de X na Enciclopédia. | Ensiklopedia / Temukan 3 kisah tentang X di Ensiklopedia. |
| sobreiro / cortiça / tirada da cortiça | pohon ek gabus / gabus / pengupasan gabus |
| lagar de azeite / azeitona / azeite | penggilingan zaitun / buah zaitun / minyak zaitun |
| salina / salineiro | tambak garam / petani garam |
| colmeia / apicultor | sarang lebah / peternak lebah |
| golfinho-roaz | lumba-lumba hidung botol |
| estuário | muara |
| arrozal / arroz | sawah / padi (na planta), beras (o grão), nasi (cozinhado) |
| pinha / pinhão / pinheiro-manso | buah pinus / kacang pinus / pinus payung |
| castanheiro / ouriço | pohon kastanye / kulit berduri |
| coalho / soro / flor de cardo | pengental susu / cairan yang keluar dari keju / bunga thistle |
| feira / feirante | pekan raya / orang yang berjualan di pekan raya |
| alvará régio, marnoto, redura, desbóia, entrecasco, maquia, pousada, Assobiador | ficam em português (onde o pt os usa) |
| peixe-espada preto / espinhel | ikan layur hitam / rawai |
| castelo / forte / convento | kastel / benteng / biara |
| Ordem de Santiago / mouros | Ordo Santiago / bangsa Moor |
| Reserva da Biosfera / Reserva Natural / zona húmida | Cagar Biosfer / Cagar Alam / lahan basah |
| Património Mundial | Warisan Dunia |
| barco rabelo / pipa (de vinho) / caves de Gaia | perahu rabelo / tong anggur / gudang anggur Gaia |
| miradouro | tempat pandang |
| casa (de vinhos) | rumah anggur |
| século XVII | abad XVII (em romano, como em pt; nunca «abad ke-17») |
| Provas: figo / noz / frutos secos / laranja cristalizada / passas | buah ara / kenari / buah kering / jeruk manisan / kismis |
| Provas: linhas que ensinam | «Muda: …», «Keemasan: …», «Ambar: …», «Tembaga: …» |

Nas provas às cegas nenhuma descrição diz o nome da cor: nem «muda» (cuidado com «kuning muda», «merah muda», «hijau muda»: diz «kuning pucat»), nem «emas»/«keemasan» (diz «kuning berkilau», «seperti logam mulia»), nem «ambar», nem «tembaga».

Nas Palavras da Quinta a explicação não repete a palavra que o ecrã já mostra (só se o pt a disser), nem acrescenta «Dalam bahasa Indonesia: …» ou siglas entre parênteses que o pt não tem.

### Nível 25 (Minho, Vinho Verde)
Os termos do nível 25 («Moscatel do Minho»: `dados/niveis.js`, a `historia_25`, o `cap25` e as entradas `verde_1908`, `verde_ramada` e `verde_alvarinho`), tal como lá estão escritos.

| Português | Indonésio | Nota |
|---|---|---|
| Minho | Minho | «Minho yang Hijau», «Hijaunya Minho» |
| Vinho Verde / Vinhos Verdes | Vinho Verde / Vinhos Verdes | o vinho «Vinho Verde»; a região «Wilayah Vinhos Verdes», «subwilayah Vinhos Verdes» |
| Monção e Melgaço | Monção e Melgaço | uma das «sembilan subwilayah» |
| Alvarinho | Alvarinho | «tanah asal Alvarinho» |
| ramada | ramada | «di sebuah ramada», «memanjat pohon dan ramada» |
| Moscatel do Minho (nível 25) | Moscatel dari Minho | como «Moscatel dari Porto» (nível 24) |

## Ficam em português (sem tradução)
Consoada, Bolo-Rei, Folar, Manjerico, Sardinhada, Arraial, Janeiras, Jeropiga, rabanadas, filhós, água-pé.
Com a grafia de origem (maiúscula onde o português a usa; «jeropiga» em minúscula a meio da frase). Ficam também como estão as castas e vinhos: Moscatel Graúdo, Moscatel Roxo, Castelão, arroz carolino («beras carolino»). Podem levar uma explicação curta à volta («kue Bolo-Rei», «minuman jeropiga») quando a frase o pedir.

## Regras
- **Indonésio, não malaio.** A videira é «pohon anggur» («pohon-pohon anggur»), nunca «pokok anggur»: «pokok» com o sentido de planta é malaio (em indonésio «pokok» é «principal»: «hal pokok», «makanan pokok»; o teste só aceita «pokok» nesse sentido). Também são malaio e não se usam: «kerana» (→ «karena»), «sahaja» (→ «saja»), «boleh» no sentido de «poder» (→ «bisa»), «awak», «faham», «percuma», «kereta» (carro). Evita também «tak» (→ «tidak») e, pelo tom, «sangat» (→ «… sekali», «penuh …»). Nas festas, o carro do cortejo é «mobil hias» (não «kereta hias») e a feira é «pekan raya» («pasar raya» é supermercado). O teste recusa «pokok anggur», «pokok-pokok», «kerana», «sahaja», «boleh», «awak», «faham», «tak», «sangat», «kereta hias», «pasar raya», «almon» e «biji kacang».
- **Sem género.** O indonésio não marca género nem no verbo nem no adjetivo: aproveita isso. Nunca chames o jogador por uma palavra com género ou idade («Mas», «Mbak», «Bang», «Kak», «Pak», «Bu», «sobat», «bro»). Os títulos e conquistas que falam do jogador dizem a qualidade, não a pessoa: «Rasa Ingin Tahu» (Curioso), «Kebijaksanaan» (Sábio), «Penjaga Sejarah Moscatel» (Guardião), «Pemasok tepercaya» (Fornecedor de confiança).
- **Sem tempo verbal obrigatório.** «Kamu menginjak {n} buah anggur» serve para «pisaste» e «pisas»; «sudah» marca o que já está feito («Hari ini kamu sudah mencicipi»). Não é preciso inventar passado.
- **Números sem plural.** O substantivo não muda com o número: «{n} botol», «{n} buah anggur», «+{n} Tetes», «{n} pesanan». Nunca dobres a palavra depois de um número («{n} botol-botol» está errado). Sem «sebuah/seekor» antes de {n}.
- **Dinheiro e pontos.** «+{rep} Reputasi» (sem «de»), «+{n} Tetes», «+{n} Buah Anggur».
- **Os {marcadores} são os do português**, sem acrescentar nem tirar. Nas chaves de `js/i18n.js` os símbolos «—», «·», «×», «…», «+», «%», «« »» e os emojis só aparecem onde o português os tem (o teste compara-os chave a chave).
- **Horas e datas**: «pukul {hora}»; os nomes de dias e meses vêm do locale `id-ID`.
- **Provas às cegas**: sem números nem «hari», «jam», «tahun», «bulan», «minggu», «pekan» (nem «sehari», «bertahun-tahun», «bulanan»…), nem «Fygmo»; a descrição nunca diz o nome da cor («muda», «emas/keemasan», «ambar», «tembaga»); só a linha que ensina diz a sua. «jam» é também «relógio»: evita-o nas provas.
- Nos dados os números (datas, hectares, percentagens) são os do português.

## Enciclopédia e rimas (parte 4)

| pt | ind | notas |
|---|---|---|
| míldio / oídio | Embun Tepung Palsu / Embun Tepung | títulos da Enciclopédia |
| eutipiose | Eutipiosis | |
| origem do Moscatel | Asal-Usul Moscatel | |
| aguardente (vínica) | brendi / Brendi Anggur | nunca «aguardente» |
| Curtimenta, Pintor, Torna-Viagem, Magusto, marchas, aletria, Enterro do Bacalhau, careto | ficam em português | |

As rimas em `ind` (dados/rimas.js) são escritas de raiz, a rimar de verdade (hilang/datang, sudut/lembut, dibuka/suka, memandang/riang, gerbang/ladang, wadah/indah, rintihan/menakutkan, trotoar/segar, daun/kebun, Lagar/terdengar, pelan/tandan, nasihat/hebat), com o sentido do português. Cada palavra é uma só (sem espaços), e a errada do Fygmo é absurda.
