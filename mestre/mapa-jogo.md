# Mapa do jogo (para o Agente (propor nível))

Mapa curto do jogo «YoshiCat e a Quinta do Moscatel», feito a partir do código no nível 28. **Lê isto primeiro e só abre ficheiros extra quando precisares.** Se algo aqui não bater com o código, o código manda. Quando um nível novo é publicado, a PR dele atualiza este ficheiro (ver o fim).

## 1. Níveis, capítulos e histórias (1 a 28)

Limiares em `js/niveis.js` (1 a 10) e `dados/niveis.js` (11 em diante). Capítulos em `js/capitulos.js` (1 a 10) e `dados/capitulos.js`. Histórias em `js/historia.js` (2 a 10) e `dados/historias.js` (11 em diante). O nível 1 não tem história de subida (é o início do jogo).

| Nível | Nome | Reputação | Capítulo (id: título) | Critério do capítulo | Fotos da história (fala:ficheiro) |
|---|---|---|---|---|---|
| 1 | Quinta Esquecida | 0 | cap1: Devolver a vida à Vinha | `contarChaves:vinha.primeirosPassos=4` | — |
| 2 | Quinta Vigiada | 15 | cap2: Guardiões da Colheita | `booleano:vinha.primeirosPassos.colher + numero:garrafas=1` | `1:assets/ecras/chizo_porta_casa.jpg` |
| 3 | Quinta Produtora | 50 | cap3: O primeiro Moscatel | `numero:garrafas=1` | `1:assets/ecras/adega_abandonada.jpg`; `2:assets/ecras/adega_prensa.jpg` |
| 4 | Quinta Conhecida | 120 | cap4: O convite da vila | `contarLista:encyclopedia.unlocked=6` | `1:assets/ecras/varios_talhoes_da_vinha.jpg` |
| 5 | Quinta Afamada | 300 | cap5: O que descansa mais tempo | `algumaEntrada:adega.historico=3` | `1:assets/vinha/barril.jpg` |
| 6 | Casa do Moscatel | 600 | cap6: A Coleção | `coresColecao=4` | sem foto |
| 7 | Quinta de Boa Vizinhança | 1000 | cap7: Vizinhos à porta | `temChaves:despensa.recebidos` | `1:assets/mapa/mapa_quinta.jpg` |
| 8 | Quinta de Portas Abertas | 1500 | cap8: Uvas ao lagar | `numero:lagar.dias=3` | `1:assets/ecras/festa_vindima_todos_juntos.jpg` |
| 9 | Câmara de Provadores | 2100 | cap9: Vinhos à prova | `numero:camara.dias=3` | `1:assets/vinha/barril_dourado.jpg`; `2:assets/ecras/sao_martinho_prova.jpg`; `3:assets/ecras/yoshi_cat_fala_das_uvas.jpg` |
| 10 | Moscatel Roxo | 2800 | cap10: Um brinde à Quinta | `numero:roxo.dias=3` | `1:assets/ecras/cimo_da_colina_apontar.jpg`; `2:assets/mapa/mapa_quinta.jpg`; `3:assets/ecras/perfil_yoshi_cat_e_chizo.jpg` |
| 11 | Moscatel da Arrábida | 3650 | cap11: A Serra e o Mar | `temIds:encyclopedia.unlocked` | `1:assets/ecras/arrabida_colina.jpg` |
| 12 | Moscatel do Sado | 4550 | cap12: O Rio e os Golfinhos | `temIds:encyclopedia.unlocked` | `1:assets/ecras/sado_estuario.jpg` |
| 13 | Moscatel de Palmela | 5500 | cap13: Do Castelo ao Mundo | `temIds:encyclopedia.unlocked` | `1:assets/ecras/palmela_castelo.jpg` |
| 14 | Moscatel de Azeitão | 6500 | cap14: Queijo, Vinho e Palácios | `temIds:encyclopedia.unlocked` | `1:assets/ecras/azeitao_vila.jpg` |
| 15 | Moscatel de Sesimbra | 7550 | cap15: Entre o Castelo e o Mar | `temIds:encyclopedia.unlocked` | `1:assets/ecras/sesimbra_vila.jpg`; `3:assets/ecras/sesimbra_porto.jpg` |
| 16 | Moscatel de Setúbal | 8650 | cap16: A Uva que Voltou | `temIds:encyclopedia.unlocked` | `1:assets/ecras/yoshicat_sado_mirar.jpg`; `3:assets/ecras/yoshicat_binoculos_sado.jpg` |
| 17 | Moscatel de Alcácer | 9850 | cap17: O Sal que Navegou | `temIds:encyclopedia.unlocked` | `1:assets/ecras/sado_por_do_sol.jpg`; `3:assets/ecras/sado_navio.jpg` |
| 18 | Moscatel da Comporta | 11050 | cap18: O Arroz da Nossa Mesa | `temIds:encyclopedia.unlocked` | `1:assets/ecras/yoshi_nos_arrozais.jpg`; `3:assets/ecras/yoshi_a_mesa.jpg` |
| 19 | Moscatel do Montado | 12350 | cap19: A Casca que Volta | `temIds:encyclopedia.unlocked` | `1:assets/ecras/yoshi_no_montado.jpg`; `3:assets/ecras/yoshi_sobreiro.jpg` |
| 20 | Moscatel do Poeta | 13750 | cap20: O Poeta que Partiu | `temIds:encyclopedia.unlocked` | `1:assets/ecras/casa_bocage.jpg`; `3:assets/ecras/yoshicat_chizo_no_cais_de_setubal.jpg` |
| 21 | Moscatel de Favaios | 15150 | cap21: O Moscatel do Douro | `temIds:encyclopedia.unlocked` | `1:assets/ecras/paisagem_de_favaios.jpg`; `3:assets/ecras/adega_de_favaios.jpg` |
| 22 | Moscatel do Alto Douro | 16550 | cap22: O Alto Douro | `temIds:encyclopedia.unlocked` | `1:assets/ecras/vale_do_douro.jpg`; `3:assets/ecras/marco_do_douro.jpg` |
| 23 | Moscatel do Rabelo | 17950 | cap23: O Rabelo do Douro | `temIds:encyclopedia.unlocked` | `1:assets/ecras/rio_douro_margem.jpg`; `3:assets/ecras/barco_rabelo_pipas.jpg` |
| 24 | Moscatel do Porto | 19350 | cap24: O Porto à beira-rio | `temIds:encyclopedia.unlocked` | `1:assets/ecras/ribeira_do_porto.jpg`; `3:assets/ecras/ponte_luis_porto.jpg` |
| 25 | Moscatel do Minho | 20750 | cap25: O Minho Verde | `temIds:encyclopedia.unlocked` | `1:assets/ecras/minho_vinhas_verdes.jpg`; `3:assets/ecras/ramada_vinho_verde.jpg` |
| 26 | Moscatel do Alentejo | 22150 | cap26: O Alentejo das Talhas | `temIds:encyclopedia.unlocked` | `1:assets/ecras/planicie_do_alentejo.jpg`; `3:assets/ecras/adega_de_talhas.jpg` |
| 27 | Verdelho do Pico | 23550 | cap27: A Ilha das Vinhas de Pedra | `temIds:encyclopedia.unlocked` | `1:assets/ecras/ilha_do_pico.jpg`; `3:assets/ecras/curral_de_pedra_pico.jpg` |
| 28 | Moscatel da Madeira | 24950 | cap28: O Vinho que Viajou | `temIds:encyclopedia.unlocked` | `1:assets/ecras/ilha_da_madeira.jpg`; `3:assets/ecras/levada_da_madeira.jpg` |

Partes (só existem nos comentários dos `scripts/verificar-nivel-NN.js`, não no código): níveis 12 a 20 = «Parte 2, A Terra» (o 11, Arrábida, não traz etiqueta; a ordem é Arrábida, Sado, Palmela, Azeitão, Sesimbra, Setúbal, Alcácer, Comporta, Montado, Bocage); níveis 21 a 28 = «Parte 3, O País» (o Douro: Favaios, o Alto Douro, o rio com o barco rabelo e o Porto; o Minho, com os Vinhos Verdes; o Alentejo, com o vinho de talha; os Açores, com as vinhas de pedra da ilha do Pico; e a Madeira, com as levadas e o vinho que viajou). O fio: o YoshiCat, o Chizo e o Moscatel; a viagem sai de Setúbal e vai por Portugal. O poeta Bocage fecha a Parte 2 («O poeta que partiu») e o nível 21 abre a Parte 3 («outro Moscatel, muito longe, no Douro»). Os níveis 21 a 28 contam a viagem **na 1.ª pessoa** do YoshiCat com o Chizo (sem personagens novas).

## 2. O que cada nível 2 a 10 abre (ecrãs)

Fonte: `NIVEL_NECESSARIO_POR_ECRA` em `js/niveis.js`.

- Nível 2: proteger
- Nível 3: garrafa, caderno
- Nível 4: explorar, enciclopedia, festa, palavras
- Nível 6: colecao
- Nível 7: estrada, loja
- Nível 8: lagar
- Nível 9: camara
- Nível 10: roxo

Os níveis 11 a 28 **não abrem ecrãs nem mecânicas**: são só dados (nível, história, capítulo e 3 entradas da Enciclopédia). Um nível novo sem código é sempre assim.

## 3. Enciclopédia (entradas por nível mínimo)

Total hoje: 109 entradas (34 de origem em `js/explorar.js`, as 75 de `dados/enciclopedia.js`: as «soltas» dos níveis 5 a 10 e as dos pacotes dos níveis 11 a 28). `*` = leva imagem. Cada nível 11 a 28 tem exatamente 3 entradas (13, 14 e 15 têm uma 4.ª, de festa ou de cultura, nascida de outro pacote).

- origem (sem nível mínimo): origem, terroir, secagem, estagio, reconhecimento, protecao, vindima, poda*, aguardente, regiao, vindimasMaisCedo, repousoInverno, choroVideira, floracao, pintor, epocaVindima, quedaFolha, bagacoAlambique, aguardenteAdega, curtimenta, lendaSaoMartinho*, jeropiga, mildio*, oidio, eutipiose, magusto*, consoada, boloRei, entrudo, caretos, folar, ovosAmendoas, janeiras, santosPopulares
- nível 5: cave_idade_rotulo, cave_varias_colheitas, cave_estufa
- nível 6: colecao_cores_do_tempo, colecao_colheitas_antigas, colecao_cem_anos
- nível 7: salina_marnoto*, mel_arrabida*, azeitao_coalho*, feira_santiago*
- nível 8: azeite_do_olival_ao_lagar*, pinha_tres_anos*, souto*
- nível 9: pesca_choco_sado, arroz_agua*, arroz_aves*
- nível 10: tirada_da_cortica*, moinho_mare_mourisca*
- nível 11: arrabida_biosfera*, arrabida_plantas, arrabida_mar
- nível 12: sado_reserva*, sado_golfinhos*, sado_troia
- nível 13: palmela_castelo*, palmela_capelo, palmela_castelao, festa_vindimas_palmela*
- nível 14: azeitao_queijo*, azeitao_adega, azeitao_palacio, torta_azeitao_doce*
- nível 15: sesimbra_castelo, sesimbra_vila*, sesimbra_espichel, peixe_espada_preto*
- nível 16: setubal_forte, setubal_roxo*, setubal_familias
- nível 17: sal_alcacer*, sal_setubal*, sal_redura*
- nível 18: arroz_arrozais*, arroz_carolino*, arroz_consumo
- nível 19: sobreiro_cortica, sobreiro_assobiador*, sobreiro_rolha*
- nível 20: bocage_poeta, bocage_casa*, bocage_dia
- nível 21: favaios_moscatel, favaios_adega*, favaios_planalto
- nível 22: douro_1756*, douro_unesco, douro_vales
- nível 23: rabelo_barco*, rabelo_gaia, rabelo_regata
- nível 24: porto_centro, porto_ponte*, porto_aguardente
- nível 25: verde_1908, verde_ramada*, verde_alvarinho
- nível 26: talha_romana*, talha_frades, talha_cucufate
- nível 27: pico_currais*, pico_verdelho, pico_museu
- nível 28: madeira_levadas*, madeira_roda, madeira_estufa

## 4. Imagens

- Imagens dos níveis e da Enciclopédia: `assets/ecras/` (190 ficheiros hoje), em JPG **720x1280** (vertical, 9:16). As do nível N têm o nome do lugar ou do tema (ex.: `vale_do_douro.jpg`, `marco_do_douro.jpg`).
- O Yoshi_Cat gera as imagens fora do jogo e carrega-as em `imagens_JOGO_TELEGRAM/` (PNG 941x1672 ou JPG). Na PR do nível, o agente copia-as para `assets/ecras/` convertidas para **JPEG 720x1280** (os originais ficam em `imagens_JOGO_TELEGRAM/`). Estilo: pintura a óleo, com o YoshiCat (gato de chapéu de cowboy) e o Chizo (rafeiro de guarda).
- Cada imagem em `assets/` precisa de uma linha em `CREDITOS.md` (tabela «Imagens e sons que o jogo usa») e de uma entrada em `imagens` do pacote em `dados/pacotes/`.
- Cada nível usa 2 imagens: a foto da fala 1 e a foto da fala 3 da história; a foto da fala 3 é também o campo `imagem` de UMA das 3 entradas da Enciclopédia (a 1.ª no nível 22, a da adega no 21); as outras 2 entradas não levam imagem. As falas 2 e 4 não levam foto (o jogo mantém a anterior). Nenhuma fala leva som.
- Se o ficheiro JPG vier com o mesmo nome em `imagens_JOGO_TELEGRAM/` e em `assets/ecras/`, acrescenta o nome à lista `DA_LOJA` de `scripts/verificar-granizo.js` (como no nível 21); se vier em PNG, não é preciso.

## 5. Formato de cada peça de um nível (copiar de 25 e 26)

Modelo exato (já nas 11 línguas): `dados/niveis.js` (`nivel_28`), `dados/historias.js` (`historia_28`), `dados/capitulos.js` (`cap28`), `dados/enciclopedia.js` (`madeira_*`), `dados/pacotes/moscatel_madeira.json`, `scripts/verificar-nivel-28.js`.

- **Nível**: `{ id: 'nivel_N', min: <reputação>, nome: { pt, en, es, fr, de, it, uk, ru, hi, ind, ar } }`. O `min` sobe 1400 em relação ao anterior (23550 → 24950); o nível 29 fica em **26350**, salvo ordem em contrário do Yoshi_Cat. Nome «Moscatel de/do/da …».
- **História**: `{ id: 'historia_N', nivel: N, falas: [ 4 × { foto?, texto: { pt, en, es, fr, de, it, uk, ru, hi, ind, ar } } ] }`. Primeira pessoa do YoshiCat; a fala 4 convida a ir à Enciclopédia. Fotos só nas falas 1 e 3.
- **Capítulo**: `{ id: 'capN', nivel: N, criterio: [{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: [3 ids] }], titulo, objetivo, conclusao }`, cada um nas 11 línguas. A conclusão nunca soa a fim.
- **Enciclopédia**: 3 entradas `{ id, imagem? (só a 1.ª), nivelMinimo: N, titulo, texto }` nas 11 línguas, cerca de 160 caracteres em PT (as de 21 e 22 têm 140 a 210); antes de cada uma, um comentário `// Fontes: nome (url);` com as fontes reais. Facto real e com fonte, sem inventar.
- **Pacote** `dados/pacotes/<id>.json`: copia `_modelo.json` / `moscatel_alto_douro.json` (`id`, `nome` «… (nível N)», `estado: "em PR"`, `fontes`, `ids` com `enciclopedia`, `niveis`, `historias`, `capitulos` (e `palavras`, `visitas`, `provas` vazios), `imagens` com `estado: "feita"`, `sons: []`, `excecoes: []`). `scripts/verificar-pacote.js` valida-o.
- Línguas: as 11 do jogo, pt, en, es, fr, de, it, uk, ru, hi, ind e ar (o indonésio é `ind`, nunca `id`), pela ordem dos ficheiros. `ptbr` só se mudar alguma coisa em relação ao pt (logo a seguir ao fr). Regras de língua e de tom: `mestre/LIVRO.md` secção 5 e seguintes (5.1b ptbr, 5.1 fr, 5.2 de, 5.3 it, 5.4 uk, 5.5 ind, 5.6 ar, 5.7 ru, 5.8 hi; fr: apóstrofo ’ e espaço inseparável antes de `: ; ? !` e dentro de « »; de: «Du») e os glossários `mestre/GLOSSARIO-UK.md`, `-ID`, `-AR`, `-RU` e `-HI`. Os 9 `scripts/verificar-lingua-*.js` provam-nas.
- Termos fixos: «YoshiCat» sem `_` nos textos do jogador (nunca «Yoshi_Cat»), «Fygmo II» (nunca «Fygmo 2»), «Chizo», «Dr. Henrique». Nunca nomes reais de pessoas, nunca `< > &`, nunca as palavras «Mestre», «bot» nem «IA», nunca despedidas nem «fim» (o jogo nunca acaba; `scripts/verificar-textos-sem-fim.js`).

## 6. Ficheiros que um nível novo toca (lista do nível 28; o 27, o 26, o 25, o 24, o 23, o 22 e o 21 foram iguais)

1. `dados/niveis.js`, `dados/historias.js`, `dados/capitulos.js`, `dados/enciclopedia.js`: uma entrada nova de cada (as de nível: 1 nível, 1 história, 1 capítulo, 3 entradas).
2. `dados/pacotes/<id>.json`: pacote novo.
3. `dados/ids-publicados.json`: acrescentar `nivel_N`, `historia_N`, `capN` e os 3 ids da Enciclopédia (só acrescentar; `node scripts/sincronizar-dados.js --aplicar` faz isto e sobe os `?v=`).
4. `index.html`: sobe o `?v=` dos 4 `dados/*.js` mudados (só pelo `sincronizar-dados.js --aplicar`).
5. `assets/ecras/<imagem1>.jpg` e `<imagem2>.jpg` (JPEG 720x1280) e as 2 linhas em `CREDITOS.md`.
6. `scripts/verificar-nivel-N.js`: novo, copiado de `verificar-nivel-28.js` (muda `nivel`, `imagens`, `limiares` (+1 valor), `nome`, `nomeAnt`, `foto`, `fotoRaiz`, `fotosExtra`, `falas`, `ids`, `enc`, `cap` e acrescenta um grupo aos `grupos` com as 3 entradas do nível anterior). Só pt, en e es (o auxiliar `scripts/_pacote-nivel.js` só compara essas; as outras 8 línguas provam-nas os `scripts/verificar-lingua-*.js`).
7. Testes que contam níveis ou ids e têm de ser atualizados à mão, linha a linha:
   - `scripts/_ids-publicados.js`: os 3 ids novos em `PACOTES_DE_NIVEL` (e «níveis 11 a N» nos comentários);
   - `scripts/verificar-enciclopedia-dados.js`: uma linha nova `{ nome, nivel: N, ids: [...], imagens: {...} }` na lista dos pacotes;
   - `scripts/verificar-dados-carregar.js`: a linha com `NIVEIS_CONFIG[N-1].id === 'nivel_N'` e `CAPITULOS_CONFIG[N-1].id === 'capN'` (e as contagens);
   - `scripts/verificar-mestre.js`: «enc com nivelMinimo acima do último nível» sobe para N+1;
   - `scripts/verificar-granizo.js`: só se uma imagem JPG vier com o mesmo nome em `imagens_JOGO_TELEGRAM/`.
8. Documentação: `README.md` (tabela «Os N níveis», título e o texto «níveis 11 a N»), `dados/LEIAME.md` (secção nova «O nível N» e as contagens: entradas da Enciclopédia, entradas de pacotes, grupos de `nivelMinimo`) e `scripts/LEIAME.md` (linha nova do `verificar-nivel-N.js` e as contagens). Procura com `grep -n` os números do nível anterior (97 entradas, 63 de pacotes, «Catorze grupos», «11 a 24») e atualiza-os um a um.
9. `mestre/mapa-jogo.md` (este ficheiro): acrescenta a linha do nível, as entradas e as imagens.

## 7. Como se testa

- Corre `node scripts/sincronizar-dados.js --aplicar` e depois `for f in scripts/verificar-*.js; do node $f >/dev/null || echo FALHOU $f; done` (o `verificar-festas.js` demora cerca de 14 minutos e só importa se mexeres nas festas: salta-o). Têm de passar todos.
- `node scripts/verificar-lingua-fr.js`, `-ptbr`, `-de`, `-it`, `-uk`, `-ru`, `-hi`, `-id` e `-ar` (os 9 testes de línguas) provam as línguas do nível novo: se um falhar, corrige-se a entrada, nunca o teste.
- `node scripts/verificar-nivel-N.js` prova o nível novo; `node scripts/verificar-pacote.js` valida os pacotes; `node scripts/verificar-niveis.js` valida níveis e capítulos.
- A PR corre o workflow «Testes» (`.github/workflows/testes.yml`) sozinho.

## 8. Temas já usados (não repitas)

Ver `dados/ids-publicados.json` (todos os ids) e `dados/pacotes/*.json` (cada pacote tem o tema e as fontes). Temas dos níveis: Arrábida, Sado (golfinhos, Tróia), Palmela (castelo, Castelão), Azeitão (queijo, adega, palácio), Sesimbra, Setúbal (forte, Moscatel Roxo, famílias), sal de Alcácer, arroz da Comporta, sobreiro e cortiça, Bocage, Favaios (Moscatel Galego, adega cooperativa, planalto), Alto Douro (1756, UNESCO, vales e zonas), rabelo (o barco, Gaia, a regata), Porto (centro histórico, Ponte Luís I, aguardente do Porto e do Moscatel do Douro), Vinho Verde (a região de 1908 e as nove sub-regiões, a vinha em ramada e as árvores, Monção e Melgaço), Alentejo (o vinho de talha à moda romana, Vila de Frades e a Vitifrades, a villa romana de São Cucufate), Pico (os currais de basalto, o Verdelho e o Museu do Vinho da Madalena, nos Açores), Madeira (as levadas, o vinho da roda e a estufa e o canteiro). Das culturas soltas: azeitona, cortiça, sal, mel, choco, arroz, queijo, pinhão, castanhas, feira de Sant’Iago, vindimas de Palmela, moinho de maré, torta de Azeitão, peixe-espada preto.
