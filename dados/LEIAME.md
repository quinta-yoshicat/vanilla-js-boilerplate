# Pasta de dados

Esta pasta é para juntar conteúdo novo ao jogo (visitas, níveis, histórias, capítulos, histórias da Enciclopédia e objetivos) escrito **só como dados**, sem mexer no código. Quem escreve é o Yoshi_Cat, com o Claude.ai.

**O jogo lê esta pasta.** Carrega os 9 ficheiros pela ordem do `index.html`, a seguir às listas que alimentam (incluindo o `js/explorar.js`, da Enciclopédia, e o `js/palavras.js`, do glossário, e o `js/prova.js`, da Prova às cegas) e antes do `main.js`, e cada entrada entra na lista certa através de `dadosAcrescentar` (`js/dados.js`). **Hoje `dados/` traz as visitas `marisa_5`, `henrique_5`, `valentim_5`, `henrique_6` e `valentim_6` e os pacotes dos níveis 11, «Moscatel da Arrábida», 12, «Moscatel do Sado», 13, «Moscatel de Palmela», 14, «Moscatel de Azeitão», 15, «Moscatel de Sesimbra», 16, «Moscatel de Setúbal», 17, «Moscatel de Alcácer», 18, «Moscatel da Comporta», 19, «Moscatel do Montado», 20, «Moscatel do Poeta», 21, «Moscatel de Favaios», 22, «Moscatel do Alto Douro», 23, «Moscatel do Rabelo», 24, «Moscatel do Porto», 25, «Moscatel do Minho», e 26, «Moscatel do Alentejo», e 27, «Verdelho do Pico», e 28, «Moscatel da Madeira» (cada um com nível, história, 3 histórias da Enciclopédia e capítulo), mais as 54 palavras do glossário «Palavras da Quinta» (`dados/palavras.js`, que se vê no Perfil a partir do nível 4); e 2 objetivos do dia (`dados/objetivos.js`: `dia_explorar_2` e `inverno_compostagem_3`).** Contas de hoje: 17 visitas (12 em `js/visitas.js` e 5 em `dados/visitas.js`) e 109 entradas na Enciclopédia (34 de origem em `js/explorar.js` e 75 em `dados/enciclopedia.js`).

| Ficheiro | O que lá vai | Estado |
|---|---|---|
| `dados/visitas.js` | visitas novas | suportado (já tem `marisa_5`, `henrique_5`, `valentim_5`, `henrique_6` e `valentim_6`; com as 12 de `js/visitas.js` são 17) |
| `dados/niveis.js` | níveis novos | suportado (já tem `nivel_11`, 3650, `nivel_12`, 4550, `nivel_13`, 5500, `nivel_14`, 6500, `nivel_15`, 7550, `nivel_16`, 8650, `nivel_17`, 9850, `nivel_18`, 11050, `nivel_19`, 12350, e `nivel_20`, 13750) |
| `dados/historias.js` | histórias de nível novas | suportado (já tem `historia_11`, `historia_12`, `historia_13`, `historia_14`, `historia_15`, `historia_16`, `historia_17`, `historia_18`, `historia_19` e `historia_20`) |
| `dados/capitulos.js` | capítulos novos | suportado (já tem `cap11`, `cap12`, `cap13`, `cap14`, `cap15`, `cap16`, `cap17`, `cap18`, `cap19` e `cap20`) |
| `dados/enciclopedia.js` | histórias novas da Enciclopédia, com nível mínimo | suportado (já tem `cave_idade_rotulo`, `cave_varias_colheitas`, `cave_estufa`, `colecao_cores_do_tempo`, `colecao_colheitas_antigas`, `colecao_cem_anos`, `arrabida_biosfera`, `arrabida_plantas`, `arrabida_mar`, `sado_reserva`, `sado_golfinhos`, `sado_troia`, `palmela_castelo`, `palmela_capelo`, `palmela_castelao`, `azeitao_queijo`, `azeitao_adega`, `azeitao_palacio`, `sesimbra_castelo`, `sesimbra_vila`, `sesimbra_espichel`, `setubal_forte`, `setubal_roxo`, `setubal_familias`, `sal_alcacer`, `sal_setubal`, `sal_redura`, `arroz_arrozais`, `arroz_carolino`, `arroz_consumo`, `sobreiro_cortica`, `sobreiro_assobiador`, `sobreiro_rolha`, `bocage_poeta`, `bocage_casa`, `bocage_dia`, `favaios_moscatel`, `favaios_adega`, `favaios_planalto`, `douro_1756`, `douro_unesco`, `douro_vales` e `azeite_do_olival_ao_lagar`, nível mínimo 8, do pacote «Cultura da Azeitona», `tirada_da_cortica`, nível mínimo 10, do pacote «Cultura da Cortiça», e `salina_marnoto`, nível mínimo 7, do pacote «Cultura do Sal», `mel_arrabida` (com a imagem `mel_arrabida.jpg`), nível mínimo 7, do pacote «Cultura do Mel (Arrábida)», `pesca_choco_sado`, nível mínimo 9, do pacote «Pesca do choco e golfinhos», ainda sem imagem, e `arroz_agua` (com a imagem `yoshi_nos_arrozais.jpg`) e `arroz_aves` (com a imagem `aves_arrozais_sado.jpg`), nível mínimo 9, do pacote «Cultura do Arroz», e `azeitao_coalho` (com a imagem `estrada_amelia.jpg`), nível mínimo 7, do pacote «Cultura do Queijo de Azeitão», e `pinha_tres_anos` (com a imagem `estrada_sr_albano.jpg`), nível mínimo 8, do pacote «Cultura das Pinhas e do Pinhão», e `souto` (com a imagem `souto_castanheiros.jpg`), nível mínimo 8, do pacote «Castanhas», e `feira_santiago` (com a imagem `santiago_festa.jpg`, a mesma da festa), nível mínimo 7, do pacote «Feira de Sant'Iago»; as 3 do sal (`sal_alcacer`, `sal_setubal` e `sal_redura`) já levam imagem, e `moinho_mare_mourisca` (com a imagem `moinho_mare_a.jpg`), nível mínimo 10, do pacote «Moinho de Maré da Mourisca»; o nível 10 passa a ter 2 entradas, e `torta_azeitao_doce` (com a imagem `mesa_azeitao.jpg`), nível mínimo 14, do pacote «Torta de Azeitão»; o nível 14 passa a ter 4 entradas, o máximo, e `peixe_espada_preto` (com a imagem `mesa_sesimbra.jpg`), nível mínimo 15, do pacote «Peixe-espada preto»; o nível 15 passa a ter 4 entradas, o máximo, e `festa_vindimas_palmela` (com a imagem `vindimas_palmela_festa.jpg`), nível mínimo 13, do pacote «Festa das Vindimas de Palmela»; o nível 13 passa a ter 4 entradas, o máximo) |
| `dados/objetivos.js` | objetivos do dia: `dadosAcrescentar('objetivos', { id, evento, alvo, texto: { pt, en, es } })` | suportado (ver «Objetivos do dia» mais abaixo); já tem `dia_explorar_2` (descobrir 2 entradas em Explorar) e `inverno_compostagem_3` (fazer 3 montes de compostagem na vinha, evento `vinha_compostagem`) |
| `dados/palavras.js` | as «Palavras da Quinta» (glossário): palavras difíceis com uma explicação simples, `dadosAcrescentar('palavras', { id, palavra, explicacao: { pt, en, es }, nivel? })`, por ordem alfabética | suportado (já tem 54: as 20 primeiras, `aguardente_vinica` a `vinho_generoso`, as 5 do pacote «Cultura da Azeitona»: `agua_ruca`, `caldeacao`, `galga`, `maquia` e `seira`, as 4 do pacote «Cultura da Cortiça»: `desboia`, `entrecasco`, `molheiro` e `tiradia`, as 3 do pacote «Cultura do Sal»: `cristalizador`, `flor_de_sal` e `marnoto`, as 4 do pacote «Cultura do Mel (Arrábida)»: `apicultor`, `colmeia`, `nectar` e `rosmaninho`, as 3 do pacote «Pesca do choco e golfinhos»: `choco`, `covo` e `roaz`, as 3 do pacote «Cultura do Arroz»: `arrozal`, `colhereiro` e `regadio`, e as 3 do pacote «Cultura do Queijo de Azeitão»: `cardo`, `coalho` e `soro`, e as 3 do pacote «Cultura das Pinhas e do Pinhão»: `miolo`, `pinha` e `pinhal`, e as 3 do pacote «Castanhas»: `magusto`, `ourico` e `souto`, as 3 do pacote «Feira de Sant'Iago»: `alvara`, `feirante` e `manteigadas`), em `PALAVRAS_DA_QUINTA` (`js/palavras.js`); **vê-se no Perfil**, a partir do nível 4, num cartão «Palavras» que abre o ecrã «Palavras da Quinta» (todas as palavras sempre visíveis, por ordem alfabética; o campo `nivel` ainda não é usado); só lê, não guarda nada. O EN e o ES não foram revistos por um nativo |
| `dados/provas.js` | a «Prova às cegas»: as descrições de um vinho para adivinhar a cor da Cave e, por cor, a linha que a ensina, `dadosAcrescentar('provas', { id, cor (1 a 4), ensino?, texto: { pt, en, es } })` | suportado (já tem 5 descrições por cor, `prova_jovem_1` a `prova_cobre_5`, e as 4 linhas `prova_ensino_*`), em `PROVA_DESCRICOES` e `PROVA_ENSINO` (`js/prova.js`); **vê-se no ecrã da Coleção** a partir do nível 6 (`PROVA_NIVEL_MINIMO = 6`, em `js/prova.js`; PR 2 de 3: o botão «Prova às cegas com o Dr. Henrique», `js/prova-jogo.js`), uma vez por dia; cada cor tem pistas que as outras não têm («laranja cristalizada» e «frutos secos» só no Âmbar, «figo» e «noz» só no Cobre, testado em `scripts/verificar-prova-jogo.js`). O EN e o ES não foram revistos por um nativo |
| `dados/rimas.js` | a «Rima do dia»: versos de 2 linhas com um espaço em branco e 3 palavras, `dadosAcrescentar('rimas', { id, pt, en, es, fr? })` (formato abaixo, em «Rimas») | suportado, com **12 rimas originais** (o código não confere a rima, quem escreve confere): entram em `RIMAS` (`js/rima.js`); o mini-jogo (`js/rima-jogo.js`) aparece com o nível 20+ e pelo menos 3 rimas |

**Imagens da Enciclopédia, hoje:** das 75 entradas de `dados/enciclopedia.js`, 37 levam o campo `imagem` (sempre um ficheiro de `assets/ecras/` que existe) e 38 não levam: `cave_idade_rotulo`, `cave_varias_colheitas`, `cave_estufa`, `colecao_cores_do_tempo`, `colecao_colheitas_antigas`, `colecao_cem_anos`, `pesca_choco_sado`, `arrabida_plantas`, `arrabida_mar`, `sado_troia`, `palmela_capelo`, `palmela_castelao`, `azeitao_adega`, `azeitao_palacio`, `sesimbra_castelo`, `sesimbra_espichel`, `setubal_forte`, `setubal_familias`, `arroz_consumo`, `sobreiro_cortica`, `bocage_poeta`, `bocage_dia`, `favaios_moscatel`, `favaios_planalto`, `douro_unesco`, `douro_vales`, `rabelo_gaia`, `rabelo_regata`, `porto_centro`, `porto_aguardente`, `verde_1908`, `verde_alvarinho`, `talha_frades`, `talha_cucufate`, `pico_verdelho`, `pico_museu`, `madeira_roda` e `madeira_estufa`.

**fr é opcional até estar completo.** O francês (`fr`) pode vir numa entrada (`{ pt, en, es, fr }`) e aceita-se se for um texto não vazio, mas nunca se exige: as 3 línguas obrigatórias continuam a ser `pt`, `en` e `es`, e onde falte `fr` o jogo cai para o português. Já está traduzido em todos os ficheiros de `dados/` (`niveis`, `objetivos`, `capitulos`, `visitas`, `palavras`, `enciclopedia`, `historias`, `provas`), mas continua opcional por entrada: uma entrada nova pode vir sem `fr` e o jogo cai para o português. As entradas de `enciclopedia.js` com `fr` só entram numa lista `ENCYCLOPEDIA_ENTRIES.fr` quando o jogo a tiver. Nas provas, o `fr` segue a regra das cores como as outras línguas (a descrição não diz a cor, a linha de ensino diz só a sua; sem números, «jour(s)», «heure(s)», «an(s)», «année(s)», «mois», «semaine(s)» nem Fygmo), e num objetivo o `fr` leva o número do alvo em algarismos. O texto publicado de um objetivo (`pt`, `en`, `es`) nunca muda, mas acrescentar-lhe `fr` não conta como mudança. **A língua está ligada** (`LINGUA_FR_ATIVA = true` em `js/i18n.js`: o botão «Français» aparece no ecrã de escolha da língua), à espera de revisão por uma pessoa que fale francês; para a desligar outra vez basta pôr a constante a `false`.

**ptbr (português do Brasil) é opcional e está LIGADO** (`LINGUA_PTBR_ATIVA = true` em `js/i18n.js`; o botão «Português (Brasil)» aparece na escolha da língua), à espera de revisão por uma pessoa do Brasil. Como o `fr`, pode vir numa entrada (`{ pt, en, es, ptbr }`) e aceita-se se for um texto não vazio, sem `<`, `>` nem `&` (e, nos objetivos, nas provas e nas rimas, com as mesmas regras das outras línguas); nunca se exige. Traz **só o que muda** em relação ao português de Portugal: onde falte `ptbr` o jogo usa o `pt` (nunca o inglês). O `ptbr` não conta como mudança do texto publicado (`scripts/sincronizar-dados.js`). Os dicionários inteiros juntam `ptbr` com `pt` chave a chave (`juntarComReserva` em `js/i18n.js`). Hoje há `ptbr` em 6 entradas de `dados/` (3 da Enciclopédia: `pesca_choco_sado`, `azeitao_coalho` e `pinha_tres_anos`; 1 fala da `historia_18`; 2 palavras: `curtimenta` e `mosto`) e em 9 chaves de `TRANSLATIONS.ptbr` em `js/i18n.js` (`lagar.assalto.cena2.op1`, `estrada.moinhoEspera`, `quinta.sinal.aria`, `vigiar.aviso.mildio`, `vigiar.aviso.oidio`, `vinha.dica.regar`, `adega.paginaAindaDescansa`, `perfil.apagarAviso` e `prova.fala1`). O vocabulário que muda nas entradas de `dados/`: «pesca-se», «estão aumentando», «se colhe», «para ficar pronta», «pedacinho», «contato», «suco»). Numa entrada da Enciclopédia o `ptbr` vem em título **e** texto (o título pode ser igual ao `pt`); o `js/dados.js` cria a lista `ENCYCLOPEDIA_ENTRIES.ptbr` na primeira que o trouxer.

**de (alemão) é opcional e está LIGADO** (`LINGUA_DE_ATIVA = true` em `js/i18n.js`; o botão «Deutsch» aparece na escolha da língua), à espera de revisão por uma pessoa que fale alemão. Como o `fr`, pode vir numa entrada (`{ pt, en, es, de }`) e aceita-se se for um texto não vazio, sem `<`, `>` nem `&`, mas nunca se exige: as 3 línguas obrigatórias continuam a ser `pt`, `en` e `es`, e onde falte `de` o jogo usa o português (`pt`), chave a chave, nunca o inglês. Com a constante `LINGUA_DE_ATIVA` a `false` a língua volta a esconder-se: sem botão, e o jogo não aceita `de` (nem por parâmetro de endereço; um save com `de` lê-se como português). Já está traduzido em todos os ficheiros de `dados/` (`niveis`, `objetivos`, `capitulos`, `visitas`, `palavras`, `enciclopedia`, `historias`, `provas`), mas continua opcional por entrada: uma entrada nova pode vir sem `de` e o jogo usa o português. As entradas de `enciclopedia.js` com `de` entram em `ENCYCLOPEDIA_ENTRIES.de` (`js/explorar.js`); uma entrada sem `de` aparece na Enciclopédia em português. Nas provas, o `de` segue a regra das cores como as outras línguas (a descrição não diz a cor, a linha de ensino diz só a sua; sem números, «Tag(e)», «Stunde(n)», «Jahr(e)», «Monat(e)», «Woche(n)» nem Fygmo), e num objetivo o `de` leva o número do alvo em algarismos. O texto publicado de um objetivo (`pt`, `en`, `es`) nunca muda, mas acrescentar-lhe `de` não conta como mudança.

**it (italiano) é opcional e está LIGADO** (`LINGUA_IT_ATIVA = true` em `js/i18n.js`; o botão «Italiano» aparece na escolha da língua), à espera de revisão por uma pessoa que fale italiano. Como o `fr` e o `de`, pode vir numa entrada (`{ pt, en, es, it }`) e aceita-se se for um texto não vazio, sem `<`, `>` nem `&`, mas nunca se exige: as 3 línguas obrigatórias continuam a ser `pt`, `en` e `es`, e onde falte `it` o jogo usa o português (`pt`), chave a chave, nunca o inglês. Com a constante `LINGUA_IT_ATIVA` a `false` a língua volta a esconder-se: sem botão, e o jogo não aceita `it` (nem por parâmetro de endereço; um save com `it` lê-se como português). Já está traduzido em todos os ficheiros de `dados/` (`niveis`, `objetivos`, `capitulos`, `visitas`, `palavras`, `enciclopedia`, `historias`, `provas`), mas continua opcional por entrada: uma entrada nova pode vir sem `it` e o jogo usa o português. As entradas de `enciclopedia.js` com `it` só entram numa lista `ENCYCLOPEDIA_ENTRIES.it` quando o jogo a tiver. Nas provas, o `it` segue a regra das cores como as outras línguas (a descrição não diz a cor, a linha de ensino diz só a sua; sem números, «giorno/giorni», «ora/ore», «anno/anni», «mese/mesi», «settimana/settimane» nem Fygmo).

**uk (ucraniano) é opcional e está LIGADO** (`LINGUA_UK_ATIVA = true` em `js/i18n.js`; o botão «🇺🇦 Українська» aparece na escolha da língua), à espera de revisão por uma pessoa que fale ucraniano. Como o `fr`, o `de` e o `it`, pode vir numa entrada (`{ pt, en, es, uk }`) e aceita-se se for um texto não vazio, sem `<`, `>` nem `&`, mas nunca se exige: as 3 línguas obrigatórias continuam a ser `pt`, `en` e `es`, e onde falte `uk` o jogo usa o português (`pt`), chave a chave, nunca o inglês. Com a constante `LINGUA_UK_ATIVA` a `false` a língua volta a esconder-se: sem botão, e o jogo não aceita `uk` (nem por parâmetro de endereço; um save com `uk` lê-se como português). Os termos fixos em ucraniano estão em `mestre/GLOSSARIO-UK.md`. Já está traduzido em todos os ficheiros de `dados/` (`niveis`, `objetivos`, `capitulos`, `visitas`, `palavras`, `enciclopedia`, `historias`, `provas`), mas continua opcional por entrada: uma entrada nova pode vir sem `uk` e o jogo usa o português. As entradas de `enciclopedia.js` com `uk` entram em `ENCYCLOPEDIA_ENTRIES.uk` (`js/explorar.js`); uma entrada sem `uk` aparece na Enciclopédia em português. As rimas do dia (`rimas.js`) também têm `uk`: 12 rimas escritas de raiz em ucraniano. Os números (datas, hectares, percentagens) são os do `pt`, e marnoto, redura, desbóia, entrecasco, maquia, alvará régio, pousada e Assobiador ficam em português onde o `pt` os usa; numa explicação das Palavras da Quinta não se repete no fim a palavra que o ecrã já mostra. Nas provas, o `uk` segue a regra das cores como as outras línguas (a descrição não diz a cor: «молодий», «золотистий», «бурштиновий», «мідний»; a linha de ensino diz só a sua; sem números, «день/дні», «година», «рік/роки», «місяць», «тиждень» nem Fygmo; a cor de cobre também se reconhece em «мідь/міді/міддю»).

**ind (indonésio, bahasa Indonesia) é opcional e está LIGADO** (`LINGUA_ID_ATIVA = true` em `js/i18n.js`; o botão «🇮🇩 Bahasa Indonesia» aparece na escolha da língua), à espera de revisão por uma pessoa que fale indonésio. O código da língua é **`ind`**, nunca `id`: `id` já é o campo de identificação das entradas, e um texto `{ pt, ..., id }` confundia-se com ele (o jogo, com a língua `id`, devolvia o identificador da rima ou da página em vez do texto). Só o `<html lang>` (`id`) e as datas (`id-ID`) usam `id`. Como o `fr`, o `de`, o `it` e o `uk`, pode vir numa entrada (`{ pt, en, es, ind }`) e aceita-se se for um texto não vazio, sem `<`, `>` nem `&`, mas nunca se exige: as 3 línguas obrigatórias continuam a ser `pt`, `en` e `es`, e onde falte `ind` o jogo usa o português (`pt`), chave a chave, nunca o inglês. Com a constante `LINGUA_ID_ATIVA` (`js/i18n.js`) a `false` a língua volta a ficar escondida: sem botão, e o jogo não aceita `ind` (nem por parâmetro de endereço; um save com `ind` lê-se como português). Os termos fixos em indonésio estão em `mestre/GLOSSARIO-ID.md`. Já está traduzido em todos os ficheiros de `dados/` (`niveis`, `objetivos`, `capitulos`, `visitas`, `palavras`, `enciclopedia`, `historias`, `provas`), mas continua opcional por entrada: uma entrada nova pode vir sem `ind` e o jogo usa o português. As entradas de `enciclopedia.js` com `ind` entram na lista `ENCYCLOPEDIA_ENTRIES.ind` (`js/explorar.js`, com as 34 entradas do jogo), e as 12 rimas de `rimas.js` têm verso em `ind`. Os números (datas, hectares, percentagens) são os do `pt` (os séculos ficam em romano: «abad XVII»), e marnoto, redura, desbóia, entrecasco, maquia, alvará régio, pousada e Assobiador ficam em português onde o `pt` os usa; numa explicação das Palavras da Quinta não se repete a palavra que o ecrã já mostra. Nas provas, o `ind` segue a regra das cores como as outras línguas (a descrição não diz a cor: «muda», «keemasan»/«emas», «ambar», «tembaga»; a linha de ensino diz só a sua; cuidado com «kuning muda» e «merah muda», que dizem «muda») e, só em `ind`, recusa as palavras de tempo «hari», «jam», «tahun», «bulan», «minggu» e «pekan» (também com se-/ber- e -an: «sehari», «bertahun-tahun», «bulanan»); em inglês «jam» (compota) continua a poder aparecer.

**ar (árabe) é opcional e está LIGADO** (`LINGUA_AR_ATIVA = true` em `js/i18n.js`; o botão «العربية» aparece na escolha da língua), à espera de revisão por uma pessoa que fale árabe. O código da língua é **`ar`**. Escreve-se da direita para a esquerda: com o árabe o jogo põe `<html lang="ar" dir="rtl">` (está em `RTL_LINGUAS`) e volta a `dir="ltr"` ao trocar de língua; as datas e os números saem em `ar-u-nu-latn` (algarismos ocidentais 0-9, calendário gregoriano; nunca `ar-SA`). Como o `fr`, o `de`, o `it`, o `uk` e o `ind`, pode vir numa entrada (`{ pt, en, es, ar }`) e aceita-se se for um texto não vazio, sem `<`, `>` nem `&`, mas nunca se exige: as 3 línguas obrigatórias continuam a ser `pt`, `en` e `es`, e onde falte `ar` o jogo usa o português (`pt`), chave a chave, nunca o inglês. Com a constante `LINGUA_AR_ATIVA` a `false` a língua volta a esconder-se: sem botão, e o jogo não aceita `ar` (um save com `ar` lê-se como português). Os termos fixos e as transcrições estão em `mestre/GLOSSARIO-AR.md`. Já está traduzido em todos os ficheiros de `dados/` (`niveis`, `objetivos`, `capitulos`, `visitas`, `palavras`, `enciclopedia`, `historias`, `provas`), mas continua opcional por entrada. As entradas de `enciclopedia.js` com `ar` entram em `ENCYCLOPEDIA_ENTRIES.ar` (`js/explorar.js`, com as 34 entradas do jogo), e as 12 rimas de `rimas.js` têm verso em `ar`, escrito de raiz em árabe (a palavra certa acaba na mesma letra que a linha1; uma só palavra cada). Os nomes latinos (YoshiCat, Fygmo, Fygmo II, Fygmos, Chizo) ficam em letras latinas e o jogo isola-os ao mostrar: nunca se escrevem FSI/PDI nos dados; os nomes portugueses (lugares, pessoas, castas, e marnoto, redura, desbóia, entrecasco, maquia, alvará régio, pousada, Assobiador…) transcrevem-se em letras árabes com a grafia do glossário. Os números (datas, hectares, percentagens) são os do `pt`, e os séculos ficam em romano («القرن XVII»); numa explicação das Palavras da Quinta não se repete a palavra que o ecrã já mostra. Nas provas, o `ar` segue a regra das cores (a descrição não diz a cor: «فتي», «ذهب…», «كهرمان», «نحاس»; a linha de ensino diz só a sua e começa por ela) e, só em `ar`, recusa as palavras de tempo يوم، ساعة، سنة/عام، شهر، أسبوع (com os prefixos و ف ب ل ك ال لل, os sufixos pronominais, dual e plural).

**ru (russo) é opcional e está LIGADO** (`LINGUA_RU_ATIVA = true` em `js/i18n.js`; o botão «🇷🇺 Русский» aparece na escolha da língua), à espera de revisão por uma pessoa que fale russo. Escreve-se da esquerda para a direita (`<html lang="ru" dir="ltr">`), com datas em `ru-RU`. Como o `uk`, pode vir numa entrada (`{ pt, en, es, ru }`, com o `ru` logo a seguir ao `uk`) e aceita-se se for um texto não vazio, sem `<`, `>` nem `&`, mas nunca se exige: as 3 línguas obrigatórias continuam a ser `pt`, `en` e `es`, e onde falte `ru` o jogo usa o português (`pt`), chave a chave, nunca o inglês. Com a constante `LINGUA_RU_ATIVA` a `false` a língua volta a esconder-se: sem botão, e o jogo não aceita `ru` (um save com `ru` lê-se como português). Os termos fixos e a transcrição cirílica estão em `mestre/GLOSSARIO-RU.md`. Já está traduzido em todos os ficheiros de `dados/` (`niveis`, `objetivos`, `capitulos`, `visitas`, `palavras`, `enciclopedia`, `historias`, `provas`), mas continua opcional por entrada. As entradas de `enciclopedia.js` com `ru` entram em `ENCYCLOPEDIA_ENTRIES.ru` (`js/explorar.js`, com as 34 entradas do jogo), e as 12 rimas de `rimas.js` têm verso em `ru`, escrito de raiz em russo (a certa rima ao ouvido com o fim da linha1, com o acento na mesma sílaba). Russo simples com «ты», «ё» sempre, aspas «», algarismos ocidentais e os números do `pt` (os séculos em romano: «в XVII веке»); YoshiCat, Fygmo, Fygmo II e Chizo em letras latinas e sem declinar; marnoto, redura, desbóia, entrecasco, maquia, alvará régio, pousada e Assobiador transcrevem-se em cirílico com a grafia do glossário (марноту, редура, дежбойя, энтрекашку, макия, алвара режиу, поузада, Ассобиадор). Num objetivo o `ru` leva o número do alvo em algarismos; numa explicação das Palavras da Quinta não se repete a palavra que o ecrã já mostra. Nas provas, o `ru` segue a regra das cores (a descrição não diz a cor: «молод…», «золот…», «янтар…», «медн…»/«медь»; a linha de ensino diz só a sua e começa por ela: «Молодое:», «Золотистое:», «Янтарное:», «Медное:»; o «ё» separa «мёд» de «медь») e, só em `ru`, recusa as palavras de tempo день, час, год/лет, месяц, неделя e сутки, em todos os casos e no plural, e com os prefixos comuns (пол-, полу-, еже-, много-, одно-, двух-…: «полгода», «ежедневно», «многолетний»); «летний» e «сегодня» continuam a poder aparecer.

**hi (hindi) é opcional e está LIGADO** (`LINGUA_HI_ATIVA = true` em `js/i18n.js`; o botão «🇮🇳 हिन्दी» aparece na escolha da língua), à espera de revisão por uma pessoa que fale hindi. Com a constante a `false` a língua volta a esconder-se: sem botão, e o jogo não aceita `hi` (um save com `hi` lê-se como português). Escreve-se em Devanagari, da esquerda para a direita (`<html lang="hi" dir="ltr">`), com datas em `hi-IN-u-nu-latn`. Como o `ru`, pode vir numa entrada (`{ pt, en, es, hi }`, com o `hi` logo a seguir ao `ru`) e aceita-se se for um texto não vazio, sem `<`, `>` nem `&`, mas nunca se exige: as 3 línguas obrigatórias continuam a ser `pt`, `en` e `es`. Os termos fixos e a transcrição Devanagari estão em `mestre/GLOSSARIO-HI.md`. Já está traduzido em todos os ficheiros de `dados/` (`niveis`, `objetivos`, `capitulos`, `visitas`, `palavras`, `enciclopedia`, `historias`, `provas`), mas continua opcional por entrada; onde falte `hi` o jogo usa o português (`pt`), chave a chave, nunca o inglês. As entradas de `enciclopedia.js` com `hi` entram em `ENCYCLOPEDIA_ENTRIES.hi` (`js/explorar.js`, com as 34 entradas do jogo), e as 12 rimas de `rimas.js` têm verso em `hi`, escrito de raiz em hindi (a certa rima com o fim da linha1 pela última sílaba e a vogal antes dela). Hindi simples com «आप» e o imperativo «-इए» («खोजिए», «बनाइए»), sem género dirigido a quem joga; danda «।» no fim das frases, aspas «», nukta sempre, algarismos ocidentais e os números do `pt` (os séculos em romano: «XII सदी»); YoshiCat, Fygmo, Fygmo II e Chizo em letras latinas e sem declinar; os nomes portugueses transcrevem-se em Devanagari pela pronúncia de Portugal (सादु, अराबिदा, बुकाज़, दोरु, फ़ावाइउश, राबेलु; marnoto, redura, desbóia, entrecasco, maquia, alvará régio, pousada e Assobiador: मार्नोतु, रेदुरा, देज़बोया, एंत्रेकाश्कु, माकिया, आलवारा रेज़िउ, पोज़ादा, असुबियादोर). Os níveis chamam-se «X का मुश्कातेल». Num objetivo o `hi` leva o número do alvo em algarismos; numa explicação das Palavras da Quinta não se repete a palavra que o ecrã já mostra. Nas provas, o `hi` segue a regra das cores (a descrição não diz a cor: «युवा», «सुनहर…», «एंबर», «ताँबई»/«ताँबा»; a linha de ensino diz só a sua e começa por ela: «युवा:», «सुनहरा:», «एंबर:», «ताँबई:») e, só em `hi`, recusa as palavras de tempo दिन, घंटा/घण्टा, साल/वर्ष/बरस, महीना/माह e सप्ताह/हफ़्ता (com e sem nukta), no singular, no plural e no oblíquo, e as derivadas comuns (दिनभर, दैनिक, रोज़ाना, सालाना, वार्षिक, मासिक, साप्ताहिक); «वर्षा» (chuva), «समय», «शाम» e «सुबह» continuam a poder aparecer.

Cada entrada acrescenta-se com `dadosAcrescentar('visitas', { ... })` (`js/dados.js`). Uma entrada **mal escrita é ignorada** e o jogo avisa na consola (`[dados] ... ignorada: motivo`); nunca parte o arranque e nunca substitui uma entrada que já existe.

Forma de cada tipo (os textos são sempre `{ pt, en, es }`):

- visita: `{ id, personagem, reputacao (1 a 3), condicao (ou null), texto }`
- nível: `{ id, min, nome }` (o `min` tem de ser maior que o do último nível)
- história: `{ id, nivel (a partir do 2), falas: [ { texto, foto, som } ] }`
- capítulo: `{ id, nivel, criterio: [ ... ], titulo, objetivo, conclusao, falante }` (`falante` é o nome interno de `PERSONAGENS_CARAS`, em `js/personagens.js`: `'Fygmo2'` continua a ser o id, mas no balão aparece «Fygmo II»; nos textos escreve-se sempre «Fygmo II»)
- enciclopédia: `{ id, titulo, texto, nivelMinimo (inteiro a partir do 1), imagem (opcional), meses (opcional), estacao (opcional), manual (opcional, true) }`: entra nas 3 línguas de `ENCYCLOPEDIA_ENTRIES` (`js/explorar.js`)
- objetivo do dia: `{ id, evento, alvo (inteiro de 1 a 10), texto: { pt, en, es } }` (o texto traz o número do alvo em algarismos; ver «Objetivos do dia» mais abaixo)
- palavra: `{ id, palavra, explicacao: { pt, en, es }, nivel (inteiro a partir do 1, opcional) }`: entra em `PALAVRAS_DA_QUINTA` (`js/palavras.js`), uma vez, com as 3 explicações; a palavra é o termo em português, igual nas 3 línguas, e não pode repetir outra (sem contar acentos nem maiúsculas). O texto entra tal e qual: quem o desenhar passa-o por `escaparHtml`.
- prova: `{ id, cor (1 Jovem, 2 Dourado, 3 Âmbar, 4 Cobre), ensino (opcional, true), texto: { pt, en, es } }`: sem `ensino` entra em `PROVA_DESCRICOES` (`js/prova.js`); com `ensino: true` é a linha que ensina a cor e entra em `PROVA_ENSINO[cor]` (só uma por cor). O id é único entre as duas. Os textos são em PT de Portugal e só falam de cor, aroma e de «pouco» ou «muito» descanso, com as palavras do jogo («mel e frutos secos», «figo e noz»): **nunca números, «dias», «horas» nem «anos»** (nem «days», «hours», «years», «días», «años») **e nunca «Fygmo»** — o validador recusa-os. Uma descrição **nunca diz o nome de uma cor** (Jovem, Dourado, Âmbar, Cobre, nas 3 línguas: seria dar a resposta); a linha que ensina diz o nome da sua cor e de mais nenhuma. Exemplo: `dadosAcrescentar('provas', { id: 'prova_dourado_6', cor: 2, texto: { pt: 'Brilho de ouro, mel novo e casca de laranja.', en: '...', es: '...' } })`.

## Rimas (`dados/rimas.js`)

A «Rima do dia» (nível 20+, Casa Bocage): uma ronda por dia com 3 versos. Cada verso mostra 2 linhas; a segunda acaba num espaço em branco e o jogador escolhe uma de 3 palavras. **12 rimas originais** (`rima_ronda_vinha` a `rima_valentim_poda`, em `pt`, `en`, `es`, `fr`, `de`, `it`, `uk`, `ind`, `ar`, `ru` e `hi`); o código não confere a rima, quem escreve confere. Com menos de 3 rimas o mini-jogo ficava escondido e o objetivo `rima_jogar` não entrava no sorteio; com as 12, aparece a partir do nível 20.

```js
dadosAcrescentar('rimas', {
  id: 'rima_exemplo',                       // único, só a-z, 0-9 e _; nunca se tira nem se muda
  pt: { linha1: '...', linha2: 'texto ___ texto', certa: 'palavra', erradas: ['do_fygmo', 'normal'] },
  en: { ... }, es: { ... },                 // pt, en e es são obrigatórias
  fr: { ... }                               // opcional (mas se vier, tem de estar certa)
});
```

- `linha2` tem **exatamente um** `___` (o espaço em branco); a `linha1` não tem nenhum.
- `certa` é a que rima; `erradas[0]` é a «do Fygmo» (absurda e cómica) e `erradas[1]` é a errada normal.
- As 3 palavras de cada língua são **diferentes** entre si (sem contar maiúsculas) e são **uma só palavra**, sem espaços.
- Nenhum texto tem `<`, `>` nem `&`. Texto vazio é recusado.
- **O código NÃO confere se a palavra rima** (não consegue): quem escreve a rima confere-a. As rimas são originais (nada de versos de outros).
- O jogo escolhe 3 rimas diferentes por dia (pelo dia de Lisboa) e baralha as 3 palavras de cada verso, sempre da mesma maneira nesse dia.
- Acertar só conta num contador do save (`state.rima.acertos`); jogar a ronda até ao fim marca o objetivo do dia `rima_jogar` (grupo B, +2 de Reputação, alvo 1, uma vez por dia).

## Objetivos do dia (`dados/objetivos.js`)

Um objetivo escrito só em dados liga-se a um objetivo que o jogo já conta (o seu **evento**) e ganha um contador: «faz isto N vezes hoje». Não leva código novo.

```js
dadosAcrescentar('objetivos', {
  id: 'regar_tres_vezes',
  evento: 'vinha_regar',
  alvo: 3,
  texto: { pt: 'Rega as videiras 3 vezes.', en: 'Water the vines 3 times.', es: 'Riega las vides 3 veces.' }
});
```

- **id**: como os outros (minúsculas, algarismos e `_`), único entre TODOS os objetivos (os de código também, ex.: `vinha_regar`, e os do grupo «do dia», ex.: `tempo_chuva`).
- **evento**: um destes (os da Vinha e da Adega e os de Ação): `vinha_cavar`, `vinha_plantar`, `vinha_ervas`, `vinha_regar`, `vinha_adubar`, `vinha_compostagem`, `vinha_colher`, `adega_prensar`, `adega_alambique`, `adega_fortificar`, `adega_engarrafar`, `adega_rodar`, `proteger_vencer`, `explorar_descobrir`, `reserva_visitar`, `colecao_arrumar`, `prova_jogar`, `rima_jogar`. **Nunca** `festa_tarefa`, `tempo_*` nem mesas. O grupo (Vinha/Adega ou Ação) herda-se do evento.
- **alvo**: inteiro de 1 a 10. Os eventos que só se fazem uma vez por dia (`vinha_cavar`, `vinha_plantar`, `vinha_colher`, `adega_fortificar`, `adega_engarrafar`, `reserva_visitar`, `colecao_arrumar`, `prova_jogar`, `rima_jogar`) só aceitam alvo 1. `proteger_vencer` e `explorar_descobrir` só entram no sorteio do dia se ainda couberem tantas vezes hoje.
- **texto**: nas 3 línguas, com **o número do alvo em algarismos** e mais nenhum número. Se não bater com o `alvo`, a entrada é recusada.
- **Sorteio**: entra na lista do grupo do evento com o MESMO peso que os objetivos de código (um bilhete cada) e só se o evento for possível hoje, pela mesma regra do objetivo original.
- **Contagem**: cada vez que o evento acontece, o objetivo sobe um passo (`n` em `state.objetivos.lista`); ao chegar ao alvo fica cumprido, com a recompensa de sempre (+2 Reputação; +5 e o selo do dia pelos três). Os objetivos de código não mudam. Um save sem `n` lê-se como 0; um id que o jogo já não conhece fica escondido, mas nunca se apaga do save.
- **O alvo e o texto de um id publicado nunca mudam** (quem quiser outro alvo cria outro id); o instantâneo de ids (`dados/ids-publicados.json`) acrescenta-se com `--aplicar`.
- **Primeiro dia aberto**: a lista do dia gera-se ao carregar, antes de `dados/` entrar; se ainda estiver intacta (nada cumprido nem avançado, e não foi trocada pela nuvem) refaz-se **uma só vez** quando os dados já estão lá, para os objetivos de dados poderem sair logo nesse dia. Sem objetivos de dados não se sorteia de novo. Não há avisos nem esperas novas para o jogador.
- O cartão mostra o texto como os outros; o progresso (`n/alvo`) ainda não se mostra no ecrã.

## Como se acrescenta uma entrada

1. **Escrever** a entrada no ficheiro certo de `dados/` com `dadosAcrescentar`, a seguir ao que já lá está. Exemplo (a visita `marisa_5`, em `dados/visitas.js`):

   ```js
   dadosAcrescentar('visitas', {
     id: 'marisa_5',
     personagem: 'marisa',
     reputacao: 1,
     condicao: { tipo: 'fase', valores: ['quedaFolha'] },
     texto: { pt: '...', en: '...', es: '...' }
   });
   ```

2. **Conferir**: `node scripts/verificar-dados.js --estrito` tem de dar `OK`.
3. **Sincronizar**: `node scripts/sincronizar-dados.js --aplicar`. Faz duas coisas, nenhuma no jogo. (a) Sobe sozinho o `?v=` (a linha `<script src="dados/xxx.js?v=N">` do `index.html`, que passa a `?v=N+1`; ex.: `dados/visitas.js?v=2` passa a `?v=3`) de CADA ficheiro de `dados/` que a PR mudou em relação ao `master`, para os aparelhos não ficarem com a versão antiga em cache e verem a entrada nova. Só mexe nessas linhas: nunca nas dos ficheiros que não mudaram, nem nas dos `js/`. (b) Acrescenta ao instantâneo `dados/ids-publicados.json` os ids novos que o jogo passa a carregar (ver «Instantâneo de ids» mais abaixo): é isso que faz os testes de `dados/` aceitarem a entrada nova sem lhes mexer. Não faz commit: confere com `git diff index.html dados/ids-publicados.json` e inclui os dois no teu commit. Se um ficheiro de `dados/` é novo, a linha `<script>` tem de ser juntada à mão, pela ordem certa (o script não a inventa). A CI corre o mesmo script em modo `--verificar` (só lê) em cada PR e falha com o comando que resolve, por isso um esquecimento já não passa em silêncio. Ver «Sincronização de `dados/`» mais abaixo.
4. **Abrir a PR.**

## O que já está testado

- Um ensaio geral (`scripts/verificar-piloto-nivel.js`) mete um pacote de teste completo (nível 11 + história + capítulo) por `dadosAcrescentar`, só no ambiente simulado, e vê o jogo inteiro a funcionar com ele nas 3 línguas.
- Os textos com `<b>`, `&`, aspas e plicas saem escapados nos cartões (nível e capítulo).
- O estado guardado só tem ids, e carrega bem se o pacote deixar de existir.
- `scripts/verificar-nivel-20.js` prova o nível 20 real da mesma maneira (pelo auxiliar `scripts/_pacote-nivel.js`), com os dez grupos de `nivelMinimo` no Explorar, e que o jogo até ao nível 19 fica igual.
- `scripts/verificar-nivel-19.js` prova o nível 19 real da mesma maneira (pelo auxiliar `scripts/_pacote-nivel.js`), com os nove grupos de `nivelMinimo` no Explorar, e que o jogo até ao nível 18 fica igual.
- `scripts/verificar-nivel-18.js` prova o nível 18 real da mesma maneira (pelo auxiliar `scripts/_pacote-nivel.js`), com os oito grupos de `nivelMinimo` no Explorar, e que o jogo até ao nível 17 fica igual.
- `scripts/verificar-nivel-17.js` prova o nível 17 real da mesma maneira (pelo auxiliar `scripts/_pacote-nivel.js`), com os sete grupos de `nivelMinimo` no Explorar, e que o jogo até ao nível 16 fica igual.
- `scripts/verificar-nivel-16.js` prova o nível 16 real da mesma maneira (pelo auxiliar `scripts/_pacote-nivel.js`), com os seis grupos de `nivelMinimo` no Explorar, e que o jogo até ao nível 15 fica igual.
- `scripts/verificar-nivel-15.js` prova o nível 15 real da mesma maneira (pelo auxiliar `scripts/_pacote-nivel.js`), com os cinco grupos de `nivelMinimo` no Explorar, e que o jogo até ao nível 14 fica igual.
- `scripts/verificar-nivel-14.js` prova o nível 14 real da mesma maneira (pelo auxiliar `scripts/_pacote-nivel.js`), com os quatro grupos de `nivelMinimo` no Explorar, e que o jogo até ao nível 13 fica igual.
- `scripts/verificar-nivel-13.js` prova o nível 13 real da mesma maneira, com os três grupos de `nivelMinimo` no Explorar (11, 12 e 13), e que o jogo até ao nível 12 fica igual.
- `scripts/verificar-nivel-12.js` prova o nível 12 real da mesma maneira (4550 dá o nível 12, a história de 4 falas com a foto que existe e sem som, as 3 entradas só no nível 12, os dois grupos de `nivelMinimo` no Explorar, o capítulo 12, estado só com ids e o jogo a carregar se o pacote do 12 deixasse de existir) e que o jogo até ao nível 11 fica igual.
- `scripts/verificar-nivel-11.js` prova o nível 11 real de ponta a ponta, em pt, en e es (3650 dá o nível 11, a história de 4 falas com a foto que existe, as 3 entradas só no nível 11 e primeiro no Explorar, o capítulo 11, ecrãs trancados, estado só com ids e jogo a carregar se o pacote deixasse de existir) e que o jogo de origem fica igual.
- `scripts/verificar-capitulo-enciclopedia.js` prova o critério `temIds` (só cumpre com todos os ids, progresso «x / n», defensivo, celebra uma só vez), a prioridade das histórias com `nivelMinimo` no Explorar (e que sem elas o sorteio é igual ao de sempre) e a validação do `temIds` no jogo e em `verificar-dados.js`.
- `scripts/verificar-enciclopedia-dados.js` prova as histórias novas da Enciclopédia com nível mínimo (uma de nível 11 não aparece nem se desbloqueia no nível 4, os totais não a contam, o texto sai escapado, o estado só guarda ids e as entradas de hoje ficam idênticas).
- `scripts/verificar-dados-carregar.js` prova que entradas mal escritas são ignoradas, que uma entrada existente nunca é substituída e que as 12 visitas de origem ficam iguais.

### A ter em conta quando houver um nível 11 a sério

Observações do ensaio (não falham; o jogo não foi alterado por causa delas):

- **Nível sem história não mostra mensagem de subida.** Só o cartão muda. Por isso um nível novo traz sempre a sua história (o validador já o exige).
- **`?capitulo=N`** (resolvido) aceita agora qualquer capítulo que exista (`?capitulo=11` ou `?capitulo=cap11` mostra a celebração do capítulo 11); 1 a 10 ficam como estavam.
- **A celebração de um capítulo não olha ao nível.** Se o critério já estiver cumprido, celebra-o mesmo num nível mais baixo (só o cartão respeita o nível).
- **`nivelMostrado` pode ficar a 11 sem o pacote.** Se o pacote deixar de existir, o estado guardado fica com um nível que o jogo já não tem; se mais tarde entrar OUTRO nível 11, a sua história não aparece a quem já o «viu».

## O nível 11, «Moscatel da Arrábida» (o primeiro nível vindo de dados/)

- `dados/niveis.js`: `nivel_11`, a partir de **3650** de Reputação (o 10 acaba em 2800).
- `dados/historias.js`: `historia_11`, 4 falas. A 1.ª leva a foto `assets/ecras/arrabida_colina.jpg`. **Nenhuma leva som**: o som pensado (`vento_arvores_passaros.mp3`) é um ambiente de cerca de 112 s que, numa fala, tocaria a volume 1 (as falas não têm volume) e sem parar com a história. Para ter som numa fala é preciso primeiro um campo de volume (e uma forma de o parar) em `js/main.js`.
- `dados/enciclopedia.js`: `arrabida_biosfera`, `arrabida_plantas` e `arrabida_mar` (nível mínimo 11; só a `arrabida_biosfera` leva imagem, `arrabida_colina.jpg`, a mesma da fala 1 da história).
- `dados/capitulos.js`: `cap11` «A Serra e o Mar», critério `temIds` nessas 3 entradas (cumpre-se ao abri-las pelo Explorar, que as entrega primeiro).
- Quem está abaixo do nível 11 não vê nada disto (nem as entradas, nem o capítulo); o modo de teste `?capitulo=11` mostra a celebração do capítulo.

## O nível 12, «Moscatel do Sado» (Parte 2, A Terra)

Mesmo molde do nível 11:

- `dados/niveis.js`: `nivel_12`, a partir de **4550** de Reputação.
- `dados/historias.js`: `historia_12`, 4 falas. A 1.ª leva a foto `assets/ecras/sado_estuario.jpg`; nenhuma leva som.
- `dados/enciclopedia.js`: `sado_reserva`, `sado_golfinhos` e `sado_troia` (nível mínimo 12; `sado_reserva` leva `sado_estuario.jpg` e `sado_golfinhos` leva `golfinhos_sado.jpg`; `sado_troia`, sem imagem).
- `dados/capitulos.js`: `cap12` «O Rio e os Golfinhos», critério `temIds` nessas 3 entradas.
- **Dois grupos de `nivelMinimo` (11 e 12).** A prioridade do Explorar junta num só grupo todas as entradas com `nivelMinimo` que já estão disponíveis e por abrir: no nível 12, as da Arrábida ainda por abrir e as do Sado saem **todas** (as 6, por ordem aleatória) antes de qualquer entrada de hoje. Uma entrada de um nível mais baixo não passa à frente de uma de um nível mais alto. Abaixo do nível 12 o jogador não vê as do Sado.

## O nível 13, «Moscatel de Palmela» (Parte 2, A Terra)

Mesmo molde dos níveis 11 e 12:

- `dados/niveis.js`: `nivel_13`, a partir de **5500** de Reputação.
- `dados/historias.js`: `historia_13`, 4 falas. A 1.ª leva a foto `assets/ecras/palmela_castelo.jpg`; nenhuma leva som.
- `dados/enciclopedia.js`: `palmela_castelo`, `palmela_capelo` e `palmela_castelao` (nível mínimo 13; `palmela_castelo` leva `palmela_castelo.jpg`; `palmela_capelo` e `palmela_castelao`, sem imagem) e, a seguir, `festa_vindimas_palmela` (nível mínimo 13, imagem `vindimas_palmela_festa.jpg`): a 4.ª entrada de nível 13, aberta ao entrar na festa «vindimas» (`js/festas.js`) ou pelo Explorar; o capítulo 13 não a pede.
- `dados/capitulos.js`: `cap13` «Do Castelo ao Mundo», critério `temIds` nessas 3 entradas.
- **Três grupos de `nivelMinimo` (11, 12 e 13).** Continua a ser um só grupo de prioridade: no nível 13, as da Arrábida e do Sado ainda por abrir e as de Palmela saem **todas** (as 10, por ordem aleatória) antes de qualquer entrada de hoje. Quem tem os grupos anteriores abertos recebe primeiro só os que faltam. Abaixo do nível 13 o jogador não vê as de Palmela. O cartão do capítulo mostra sempre o primeiro capítulo por cumprir, por isso um capítulo antigo em atraso (ex.: o 11) aparece antes do 13.

## O nível 14, «Moscatel de Azeitão» (Parte 2, A Terra)

Mesmo molde dos níveis 11, 12 e 13:

- `dados/niveis.js`: `nivel_14`, a partir de **6500** de Reputação.
- `dados/historias.js`: `historia_14`, 4 falas. A 1.ª leva a foto `assets/ecras/azeitao_vila.jpg`; nenhuma leva som.
- `dados/enciclopedia.js`: `azeitao_queijo` (com a imagem `azeitao_vila.jpg`), `azeitao_adega` e `azeitao_palacio` (nível mínimo 14) e, a seguir, `torta_azeitao_doce` (nível mínimo 14, imagem `mesa_azeitao.jpg`, a mesma da ação «Mesa de Azeitão» da Estrada; pacote `dados/pacotes/torta_azeitao.json`): a 4.ª entrada do nível 14, o máximo por nível. O capítulo 14 não a pede.
- `dados/capitulos.js`: `cap14` «Queijo, Vinho e Palácios», critério `temIds` nessas 3 entradas.
- **Quatro grupos de `nivelMinimo` (11, 12, 13 e 14).** Continua a ser um só grupo de prioridade: no nível 14, os 3 grupos anteriores ainda por abrir e o de Azeitão saem **todos** (até 14 entradas, por ordem aleatória: 3 da Arrábida, 3 do Sado, 4 de Palmela e 4 de Azeitão) antes de qualquer entrada de hoje; quem já tem os grupos anteriores abertos recebe só os que faltam. Abaixo do nível 14 o jogador não vê as de Azeitão.
- O teste deste nível (`scripts/verificar-nivel-14.js`) é só os textos e números do nível: a prova em si está em `scripts/_pacote-nivel.js`, que serve também aos níveis seguintes.

## O nível 15, «Moscatel de Sesimbra» (Parte 2, A Terra)

Mesmo molde dos níveis 11 a 14:

- `dados/niveis.js`: `nivel_15`, a partir de **7550** de Reputação.
- `dados/historias.js`: `historia_15`, 4 falas. A 1.ª leva a foto `assets/ecras/sesimbra_vila.jpg` e a 3.ª a foto `assets/ecras/sesimbra_porto.jpg` (as falas 2 e 4 não levam foto: o jogo mantém a anterior); nenhuma leva som.
- `dados/enciclopedia.js`: `sesimbra_castelo`, `sesimbra_vila` (com a imagem `sesimbra_vila.jpg`) e `sesimbra_espichel` (nível mínimo 15) e, a seguir, `peixe_espada_preto` (nível mínimo 15, imagem `mesa_sesimbra.jpg`, a mesma da ação «Mesa de Sesimbra» da Estrada; pacote `dados/pacotes/peixe_espada_preto.json`): a 4.ª entrada do nível 15, o máximo por nível. O capítulo 15 não a pede.
- `dados/capitulos.js`: `cap15` «Entre o Castelo e o Mar», critério `temIds` nessas 3 entradas. A conclusão deixa a porta aberta (não é uma despedida).
- **Cinco grupos de `nivelMinimo` (11 a 15).** Continua a ser um só grupo de prioridade: no nível 15, os grupos anteriores ainda por abrir e o de Sesimbra (4 entradas, com o peixe-espada preto) saem **todos** (até 18: 3 da Arrábida, 3 do Sado, 4 de Palmela, 4 de Azeitão e 4 de Sesimbra) antes de qualquer entrada de hoje; quem já tem os anteriores abertos recebe só os que faltam. Abaixo do nível 15 o jogador não vê as de Sesimbra.
- O teste deste nível é `scripts/verificar-nivel-15.js` (só os textos e números; a prova está em `scripts/_pacote-nivel.js`).

## A visita `henrique_5` (nível 5, Cave de Reserva)

- `dados/visitas.js`: `henrique_5`, do Dr. Henrique (`henrique`), Reputação 2, condição `{ tipo: 'cave' }`. Fala da idade no rótulo do Moscatel («10 anos» só se tiver mesmo 10 anos); as fontes estão em comentário antes da entrada. Sem imagem: a cara vem da personagem.
- A condição `cave` é a Cave de Reserva aberta (nível 5 ou mais, ou jogador antigo), e a visita só existe a partir do nível 4, por isso só aparece a quem já tem a Cave.
- Convive com a `henrique_4` (também `cave`): entram as duas no sorteio do dia, com prioridade sobre as visitas sem condição, e nenhuma sai duas vezes antes das restantes. Quem já tem a visita de hoje guardada não muda; a nova só entra a partir do dia seguinte.
- Teste: `scripts/verificar-visita-henrique-5.js`; `scripts/verificar-dados-carregar.js` fixa os ids de `dados/visitas.js` (`marisa_5`, `henrique_5`, `valentim_5`, `henrique_6`, `valentim_6`) e as 17 visitas (12 de origem e 5 de `dados/`).

## As visitas `valentim_5` (verão), `henrique_6` e `valentim_6` (inverno)

- `dados/visitas.js`: `valentim_5`, do Sr. Valentim (`valentim`), Reputação 1, condição `{ tipo: 'estacao', valor: 'verao' }` (o valor que o jogo usa, sem acento): a tirada da cortiça, de maio a agosto, de nove em nove anos, e a casca que fecha as garrafas. `henrique_6`, do Dr. Henrique (`henrique`), Reputação 1, condição `{ tipo: 'estacao', valor: 'inverno' }`: a maquia, o pagamento em azeite ao lagar, e os «copos» dele. Só factos que a Enciclopédia e o glossário já dizem; sem imagem: a cara vem da personagem.
- `dados/visitas.js`: `valentim_6`, do Sr. Valentim (`valentim`), Reputação 1, condição `{ tipo: 'estacao', valor: 'inverno' }`: no inverno a videira dorme e ele aproveita para limpar os barris. Sem imagem: a cara vem da personagem.
- Teste: `scripts/verificar-visitas-cortica-azeite.js`. Com `valentim_5` o verão deixa de ficar sem visitas. Hoje, por estação: inverno 3 (`valentim_1`, `henrique_6` e `valentim_6`), primavera 2 (`valentim_2` e `marisa_3`) e verão 1 (`valentim_5`).

## Histórias dos níveis 5 e 6 (só dados, sem nível nem capítulo novos)

Seis histórias da Enciclopédia sobre a idade e o envelhecimento do Moscatel de Setúbal, só em `dados/enciclopedia.js` (sem imagem, meses, estação nem `manual`; as fontes de cada uma estão no comentário que a antecede). Ficam logo a seguir às 34 de origem e antes das da Arrábida:

- Nível mínimo **5**: `cave_idade_rotulo` («Quantos anos tem o Moscatel?»), `cave_varias_colheitas` («Muitas colheitas na mesma garrafa») e `cave_estufa` (a «estufa» dos Moscatéis).
- Nível mínimo **6**: `colecao_cores_do_tempo` («As cores do tempo»), `colecao_colheitas_antigas` («A coleção de colheitas») e `colecao_cem_anos` («Garrafas com mais de cem anos»).
- **Prioridade no Explorar.** Como têm `nivelMinimo`, entram no grupo prioritário (ver «Prioridade no Explorar» abaixo): quem chega ao nível 5 (ou 6) tem estas entradas a sair antes de todas as de hoje, misturadas ao acaso com as de outros níveis que ainda estejam por abrir. Quem já passou por estes níveis tem-nas por abrir assim que o jogo as traz, e o total da Enciclopédia (o «x / y» e o «Sábio») sobe 6.
- Não há capítulo nem nível novo: o `temIds` dos capítulos 11 a 28 não as pede.
- Testes: `scripts/verificar-enciclopedia-dados.js` (textos exatos nas 3 línguas, só os campos combinados), `scripts/verificar-dados-carregar.js` (os ids por ordem, 109 entradas: 34 de origem e 75 de `dados/`) e os `verificar-nivel-11/12/13.js` e `_pacote-nivel.js` (14 a 28), que contam estas 6 como entradas anteriores.

## Histórias da Enciclopédia (`dados/enciclopedia.js`)

```js
dadosAcrescentar('enciclopedia', {
  id: 'cultura_exemplo',
  titulo: { pt: '...', en: '...', es: '...' },
  texto: { pt: '...', en: '...', es: '...' },
  nivelMinimo: 11,
  imagem: 'assets/ecras/enciclopedia_exemplo.jpg'   // opcional, tem de existir
});
```

- **Nível mínimo.** Até o jogador chegar a esse nível (o da Reputação) a entrada **não existe** para ele: não sai no sorteio do Explorar, não se desbloqueia (nem por uma ação do jogo), não aparece na Enciclopédia (nem como cartão «???»), não conta nos totais («3 / 32»), nos capítulos, na medalha Guardião nem na conquista Sábio, e não sai na curiosidade da Ronda do Chizo. A mensagem «já desbloqueaste todo o conhecimento» só conta as entradas disponíveis para o nível dele. Um jogador antigo **não** ultrapassa o nível mínimo (é conteúdo, não um ecrã trancado).
- **Ids.** `a-z`, `0-9` e `_`. O id novo não pode repetir nenhum id da Enciclopédia, em nenhuma língua. As entradas de hoje (`vindimasMaisCedo`, `boloRei`, ...) têm maiúsculas e continuam como estão.
- **Imagem.** Um caminho `assets/...` (jpg, jpeg, png, webp ou gif) que exista; o ficheiro é enviado ao repositório à parte.
- **Texto.** Título e texto são sempre escapados no ecrã (um `<b>` aparece como texto), mas o validador continua a recusar `< > &` nas entradas novas.
- **Prioridade no Explorar.** As entradas com `nivelMinimo` que já estão disponíveis, por abrir e da época (estação) saem **primeiro**: o Explorar sorteia só entre elas até estarem todas abertas, e só depois entre as restantes. As entradas de hoje não têm `nivelMinimo`, por isso sem entradas novas o sorteio é exatamente o de sempre.
- **Ligar um capítulo às histórias.** O critério `temIds` de um capítulo (`{ tipo: 'temIds', caminho: 'encyclopedia.unlocked', ids: ['...', '...', '...'] }`) cumpre-se quando **todos** os ids estão na lista e mostra o progresso «x / n» no cartão. Num caminho da Enciclopédia, cada id tem de ser uma entrada que exista (o validador confere). Um capítulo com `ids` em falta, vazios ou mal escritos é ignorado pelo jogo. Cuidado: se houver mais entradas com `nivelMinimo` do que as do capítulo, o Explorar entrega-as por ordem aleatória, por isso o capítulo pode demorar mais cliques.
- **Os outros campos** (`meses`, `estacao`, `manual`) fazem o mesmo que nas entradas de hoje: `estacao` limita o Explorar a essa estação, `manual` tira a entrada do sorteio (só se desbloqueia por uma ação), `meses` só serve à Ronda do Chizo.
- **Estado do jogador.** Só guarda o id. Se uma entrada deixar de existir o jogo carrega na mesma e o id solto não conta nos totais. **Nunca apagar um id publicado** (regra de ouro abaixo).

## O pacote «Moinho de Maré da Mourisca» (`moinho_mare_mourisca`)

- `dados/enciclopedia.js`: `moinho_mare_mourisca`, nível mínimo **10** (o nível 10 passa a ter 2 entradas, com `tirada_da_cortica`), com a imagem `assets/ecras/moinho_mare_a.jpg` (em cima do título, a 100% da largura, como nas outras). Um só parágrafo, sem quebras de linha, só com os factos do pacote.
- `dados/pacotes/moinho_mare_mourisca.json`: o pacote, com as **5 fontes** (só aqui e no corpo da PR, nunca no jogo) e as 2 imagens, `feita`. A linha `ideia_12` de `IDEIAS.md`.
- **Fora de `dados/`:** a mesma PR traz uma ação nova na Estrada, o «Moinho de Maré da Mourisca» (nível 10, `ESTRADA_MOINHO_MARE` em `js/estrada-dados.js` e `estradaMoinhoHtml()` em `js/estrada.js`): «Fechar a comporta», 6 horas de espera e «Soltar a água», +10 de Reputação, 1 vez por dia, sem custo. Usa as imagens `moinho_mare_a.jpg` (antes de soltar) e `moinho_mare_b.jpg` (depois). O estado novo é `state.moinho { fechadoEm, dia }` (`js/state.js`), que se junta na nuvem como as áreas leves (`nuvemLevesMoinho`, `js/nuvem.js`). Teste: `scripts/verificar-moinho-mare.js`.

## Pacotes de conteúdo (`dados/pacotes/`)

Um pacote é o que uma PR acrescenta a `dados/` (ex.: «Cultura da Azeitona»), mais as imagens e os sons que ainda é preciso criar. A pasta tem **ficheiros que não são `.js`**, por isso o jogo, o `index.html` e o teste das pastas de `dados/` (que só olha para `.js`) não os veem.

| Ficheiro | O que é |
|---|---|
| `dados/pacotes/IDEIAS.md` | a lista de ideias (id, ideia, tipo, pacote, estado `ideia`/`aprovada`/`em PR`/`feita`, PR). Cada PR de um pacote atualiza a sua linha |
| `dados/pacotes/_modelo.json` | o modelo de um pacote: `id`, `nome`, `estado`, `clima` (o fio condutor, uma frase; opcional), `terras` (objeto `{nome: [concelhos]}`; opcional, só no pacote, nunca no jogo), `fontes` (lista de textos; opcional, só no pacote e na PR, nunca no jogo), `ids` por tipo, `imagens` e `sons` (cada um com `caminho`, `uso`, `descricao`, `estado` `por_criar`/`feita`) e `excecoes` |
| `dados/pacotes/_base.json` | os ids que já existiam antes dos pacotes (só serve para o validador saber o que não é «órfão») |
| `dados/pacotes/<id>.json` | um pacote real: o nome do ficheiro é o `id` do pacote |

Cada PR de um pacote: (1) cria `dados/pacotes/<id>.json` a partir do modelo; (2) acrescenta as entradas aos ficheiros de `dados/`; (3) atualiza `IDEIAS.md`; (4) corre `node scripts/sincronizar-dados.js --aplicar` (sobe o `?v=` de cada ficheiro de `dados/` mudado e acrescenta os ids novos ao instantâneo `dados/ids-publicados.json`); os testes de `dados/` já não têm totais escritos à mão: leem o instantâneo (ver «Instantâneo de ids»); (5) corre `node scripts/verificar-pacote.js`.

Efeito no jogo de uma entrada com `nivelMinimo` baixo (ex.: `azeite_do_olival_ao_lagar`, 8): o Explorar entrega-a primeiro a todos os jogadores desse nível ou superior, e por isso os capítulos `temIds` dos níveis seguintes podem pedir mais um clique. Os testes dos níveis 11 a 28 já a contam (`GRUPOS_NIVEIS_5_6` em `scripts/_pacote-nivel.js` e a lista `IDS_5_6` de `verificar-nivel-11/12/13.js`); as entradas ficam no ficheiro logo a seguir às da Coleção, pela ordem em que entraram (não pela ordem dos níveis: desde a PR 255 estão repartidas pelos níveis 7 a 10, só no `nivelMinimo`).

Imagens e sons: enquanto não existem, ficam `por_criar` no pacote e a entrada **não** leva o campo `imagem` (nem `foto` ou `som`); quando o ficheiro entra em `assets/` e em `CREDITOS.md`, passam a `feita` e o campo acrescenta-se. Um som novo em `assets/sons` obriga a atualizar a contagem (hoje 22 ficheiros) de `verificar-ambiente-vento.js`, `verificar-barril.js`, `verificar-sons-acoes.js` e `verificar-sons-animais.js`. Esta pasta é **pública** (o `static.yml` publica o repositório todo): só ideias e listas, nada de dados pessoais.

## Sincronização de `dados/` (`scripts/sincronizar-dados.js`)

O script só trata dos ficheiros `dados/*.js` e do `index.html`; nunca dos `js/*.js`, e não muda nada no jogo. Compara a pasta `dados/` de agora com a do ramo para onde a PR vai (por omissão `origin/master`, no ponto onde a tua branch se separou dele; o que entrou entretanto no `master` não conta como mudança tua) e confere oito regras:

1. cada ficheiro de `dados/*.js` mudado (ou novo) está carregado no `index.html` por uma linha `<script src="dados/xxx.js?v=N">`;
2. o `?v=N` dessa linha subiu em relação ao do `master`;
3. nenhum id publicado desapareceu: os ids que o `master` tinha em cada tipo (visitas, níveis, histórias, capítulos, Enciclopédia, palavras, provas, rimas, objetivos) continuam todos lá. Um id publicado não se apaga nem se renomeia (partia os saves de quem já o tem);
4. nos objetivos, o alvo e o texto de um id publicado nunca mudam. O número do alvo está escrito no próprio texto; quem quiser outro alvo cria outro id;
5. o instantâneo `dados/ids-publicados.json` existe e está bem formado;
6. todos os ids do instantâneo ainda existem (o jogo real continua a carregá-los);
7. todos os ids que o jogo carrega de `dados/` estão no instantâneo;
8. o instantâneo só cresce em relação ao do `master`.

```
node scripts/sincronizar-dados.js --verificar      # só lê (é o que a CI corre); sai com 1 se alguma regra falhar
node scripts/sincronizar-dados.js --aplicar        # sobe o ?v= que falta no index.html, acrescenta os ids novos ao instantâneo e volta a verificar; não faz commit
node scripts/sincronizar-dados.js --verificar --base origin/outro_ramo   # outra base
```

O `--aplicar` só resolve a regra 2 (só muda o número do `?v=`) e a 7 (só acrescenta ids ao instantâneo, e cria o ficheiro se faltar). Se correr duas vezes seguidas, a segunda não muda nada, e não toca num `?v=` que já esteja acima do do `master`. As outras regras são decisões de quem escreve a PR: o script diz o que está mal (ficheiro e id) e sai com 1. Sem o `origin/master` no clone, tenta ir buscá-lo; se não conseguir, sai com 2 e pede uma base com `--base`. Se duas PRs mexerem no mesmo ficheiro de `dados/`, o `?v=` dá conflito ao juntar: quem vem depois resolve o conflito e volta a correr o `--aplicar`.

Na CI é o passo «Sincronização dos dados (?v= e ids)» de `.github/workflows/testes.yml`, antes do ciclo dos testes. Em corridas à mão (sem ramo de base) só avisa. O teste do próprio script é `scripts/verificar-sincronizar-dados.js`.

## Instantâneo de ids (`dados/ids-publicados.json`)

É a lista, por tipo (`visitas`, `niveis`, `historias`, `capitulos`, `enciclopedia`, `palavras`, `provas`, `rimas`, `objetivos`), dos ids que o jogo REAL carrega de `dados/` (o que o `js/dados.js` aceita, sem os que ignora com aviso). **Só cresce: nunca se tira um id** (um id publicado pode estar guardado no save de um jogador). Não é lido pelo jogo (é um `.json`, que o `index.html` não carrega); serve o `scripts/sincronizar-dados.js` e os testes.

- **Quem o mantém:** `node scripts/sincronizar-dados.js --aplicar`, que acrescenta ao FIM da lista de cada tipo os ids novos e não mexe nos outros. Nunca se escreve à mão (se se escrever, o `--verificar` confere-o contra o jogo).
- **O que o `--verificar` (e a CI) confere:** todos os ids do instantâneo ainda existem; todos os ids novos de `dados/` estão no instantâneo; o instantâneo da base (o `master`) está contido no de agora (só cresce); e o ficheiro existe e está bem formado (um objeto com uma lista de textos por tipo, sem ids repetidos nem tipos desconhecidos). O `--aplicar` cria o ficheiro se faltar, mas não repara um mal formado.
- **O que isto resolve:** os testes de `dados/` já não têm totais nem listas de ids escritos à mão. Leem o instantâneo, por `scripts/_ids-publicados.js` (`ids(tipo)`, `total(tipo)`, `ficheiro(f)`, `soltas()`, `soltasAteNivel(n)`). Uma PR que só acrescenta entradas em `dados/` corre `--aplicar` e nenhum teste falha por causa dos totais. Ficaram a ler dele: `verificar-dados-carregar.js` (o que cada ficheiro traz e os totais das listas), `verificar-palavras.js` e `verificar-palavras-ecra.js` (o total de palavras), `verificar-visitas-cortica-azeite.js` (o total de visitas), `verificar-capitulo-enciclopedia.js` (o total do pacote de teste), `verificar-enciclopedia-dados.js` (as entradas novas só têm de cumprir a forma de uma entrada) e os dos níveis, `verificar-nivel-11/12/13.js` e `scripts/_pacote-nivel.js` (os testes dos níveis 14 a 21), que contam as histórias «soltas» (as que não são de um pacote de nível 11 a 21) a partir dele.
- **O que continua escrito à mão, de propósito** (conteúdo já publicado, que não muda): o texto exato das palavras já aprovadas (`ESPERADAS` em `verificar-palavras.js`), o conteúdo e a ordem das entradas da Enciclopédia já publicadas (`GRUPOS` em `verificar-enciclopedia-dados.js`), os ids dos pacotes dos níveis 11 a 28 (`PACOTES_DE_NIVEL` em `scripts/_ids-publicados.js`) e o que depende do código (mesas, festas e mecânicas do jogo, e o número de entradas de origem: 12 visitas, 10 níveis, 10 capítulos, 34 entradas da Enciclopédia).
- **Uma história solta nova** (`nivelMinimo` abaixo de 11) tem de ficar no ficheiro `dados/enciclopedia.js` dentro do grupo das soltas (a seguir às da Coleção, antes das da Arrábida): os testes dos níveis comparam posições. As palavras novas ficam por ordem alfabética em `dados/palavras.js`.
- **Conflitos:** duas PRs que acrescentam ids ao mesmo tipo dão conflito no fim da mesma lista. Quem vem depois resolve o conflito (fica com os ids dos dois) e volta a correr `--aplicar`.

## Como se confere

```
node scripts/verificar-dados.js
```

Dá `OK` ou lista o que está mal. Nas entradas que vêm desta pasta, `< > &`, dados pessoais e afins são **falhas**; no conteúdo que já existia são só avisos (e com `--estrito` também falham):

```
node scripts/verificar-dados.js --estrito
```

E para provar que o jogo carrega e ignora bem as entradas:

```
node scripts/verificar-dados-carregar.js
```

## Regras de uma entrada

1. **Id**: só letras minúsculas `a-z`, números `0-9` e `_` (ex.: `valentim_5`). Tem de ser único dentro do seu tipo.
2. **Texto nas 3 línguas**: `{ pt: '...', en: '...', es: '...' }`, nenhuma vazia. Pode também vir de uma chave do `js/i18n.js`, mas nas 3 línguas.
3. **Sem `<`, `>` nem `&`** nos textos. Os cartões do jogo (objetivos, capítulos, nome do nível) já escapam o texto antes de o meter no ecrã, por isso um destes caracteres não o parte, mas o validador continua a recusá-los nas entradas novas: escreve «e» em vez de «&». As aspas são normais.
4. **Sem dados pessoais nem segredos** nos textos: nada de emails, links, endereços, `chat_id`, nome real ou morada.
5. **Imagens e sons**: os ficheiros têm de existir em `assets/` (e ser enviados ao repositório à parte). O caminho tem de estar certo.
6. **Visitas**: a personagem tem de existir, `reputacao` é um número de 1 a 3, e a condição é de um tipo que o jogo conhece (`estacao`, `fase`, `festa`, `garrafa`, `cave`) com um valor válido (as 4 estações; as fases da videira).
7. **Níveis**: o limiar (`min`) tem de ser maior que o do nível anterior. Um nível novo traz sempre o pacote completo: **nome, história e capítulo**.
8. **Capítulos**: o critério é de um tipo conhecido (`numero`, `booleano`, `contarChaves`, `temChaves`, `temIds`, `contarLista`, `coresColecao`, `algumaEntrada`) e lê um caminho que **já existe** no estado do jogo.

## Duas regras de ouro

- **Nunca apagar nem renomear um id já publicado. Só acrescentar.** O progresso dos jogadores (e a nuvem) guarda ids; mudar um deixa o progresso solto.
- **Dados só depois de o código que os lê estar mesclado e publicado.** Um aparelho com o código antigo não sabe ler campos novos.

## O que NÃO dá só com dados

Continua a precisar de código (e de uma PR com testes):

- uma **ação nova** no jogo;
- um **som ou animação novos**;
- uma **personagem nova com cara** (as caras estão em `js/personagens.js`);
- um **ecrã novo**;
- uma **festa nova** (têm cenas e regras);
- um **campo novo no estado** do jogo (contadores, registos do dia, etc.).

## O nível 16, «Moscatel de Setúbal» (Parte 2, A Terra)

Mesmo molde dos níveis 11 a 15:

- `dados/niveis.js`: `nivel_16`, a partir de **8650** de Reputação.
- `dados/historias.js`: `historia_16`, 4 falas. A 1.ª leva a foto `assets/ecras/yoshicat_sado_mirar.jpg` e a 3.ª a foto `assets/ecras/yoshicat_binoculos_sado.jpg` (as falas 2 e 4 não levam foto: o jogo mantém a anterior); nenhuma leva som.
- `dados/enciclopedia.js`: `setubal_forte`, `setubal_roxo` e `setubal_familias` (nível mínimo 16; `setubal_roxo` leva `moscatel_roxo_com_uvas.jpg`; `setubal_forte` e `setubal_familias`, sem imagem).
- `dados/capitulos.js`: `cap16` «A Uva que Voltou», critério `temIds` nessas 3 entradas. A conclusão deixa a porta aberta (não é uma despedida).
- **Seis grupos de `nivelMinimo` (11 a 16).** Continua a ser um só grupo de prioridade: no nível 16, os grupos anteriores ainda por abrir e o de Setúbal saem **todos** antes de qualquer entrada de hoje; quem já tem os anteriores abertos recebe só os que faltam. Abaixo do nível 16 o jogador não vê as de Setúbal.
- O teste deste nível é `scripts/verificar-nivel-16.js` (só os textos e números; a prova está em `scripts/_pacote-nivel.js`).

## O nível 17, «Moscatel de Alcácer» (Parte 2, A Terra, o sal do Sado)

Mesmo molde dos níveis 11 a 16:

- `dados/niveis.js`: `nivel_17`, a partir de **9850** de Reputação.
- `dados/historias.js`: `historia_17`, 4 falas. A 1.ª leva a foto `assets/ecras/sado_por_do_sol.jpg` e a 3.ª a foto `assets/ecras/sado_navio.jpg` (ambas JPG) (as falas 2 e 4 não levam foto: o jogo mantém a anterior); nenhuma leva som.
- `dados/enciclopedia.js`: `sal_alcacer`, `sal_setubal` e `sal_redura` (nível mínimo 17; as três levam imagem: `sal_alcacer.jpg`, `sal_setubal.jpg` e `sal_redura.jpg`).
- `dados/capitulos.js`: `cap17` «O Sal que Navegou», critério `temIds` nessas 3 entradas. A conclusão deixa a porta aberta (não é uma despedida).
- **Sete grupos de `nivelMinimo` (11 a 17).** Continua a ser um só grupo de prioridade: no nível 17, os grupos anteriores ainda por abrir e o de Alcácer saem **todos** antes de qualquer entrada de hoje; quem já tem os anteriores abertos recebe só os que faltam. Abaixo do nível 17 o jogador não vê as do sal.
- O teste deste nível é `scripts/verificar-nivel-17.js` (só os textos e números; a prova está em `scripts/_pacote-nivel.js`).

## O nível 18, «Moscatel da Comporta» (Parte 2, A Terra, o arroz do Sado)

Mesmo molde dos níveis 11 a 17:

- `dados/niveis.js`: `nivel_18`, a partir de **11050** de Reputação.
- `dados/historias.js`: `historia_18`, 4 falas. A 1.ª leva a foto `assets/ecras/yoshi_nos_arrozais.jpg` e a 3.ª a foto `assets/ecras/yoshi_a_mesa.jpg` (as falas 2 e 4 não levam foto: o jogo mantém a anterior); nenhuma leva som.
- `dados/enciclopedia.js`: `arroz_arrozais`, `arroz_carolino` e `arroz_consumo` (nível mínimo 18; `arroz_arrozais` leva `arrozal_personagens.jpg` e `arroz_carolino` leva `arrozal_2.jpg`; `arroz_consumo`, sem imagem).
- `dados/capitulos.js`: `cap18` «O Arroz da Nossa Mesa», critério `temIds` nessas 3 entradas. A conclusão deixa a porta aberta (não é uma despedida).
- **Oito grupos de `nivelMinimo` (11 a 18).** Continua a ser um só grupo de prioridade: no nível 18, os grupos anteriores ainda por abrir e o da Comporta saem **todos** antes de qualquer entrada de hoje; quem já tem os anteriores abertos recebe só os que faltam. Abaixo do nível 18 o jogador não vê as do arroz.
- O teste deste nível é `scripts/verificar-nivel-18.js` (só os textos e números; a prova está em `scripts/_pacote-nivel.js`).

## O nível 19, «Moscatel do Montado» (Parte 2, A Terra, o sobreiro e a cortiça)

Mesmo molde dos níveis 11 a 18:

- `dados/niveis.js`: `nivel_19`, a partir de **12350** de Reputação.
- `dados/historias.js`: `historia_19`, 4 falas. A 1.ª leva a foto `assets/ecras/yoshi_no_montado.jpg` e a 3.ª a foto `assets/ecras/yoshi_sobreiro.jpg` (as falas 2 e 4 não levam foto: o jogo mantém a anterior); nenhuma leva som.
- `dados/enciclopedia.js`: `sobreiro_cortica`, `sobreiro_assobiador` e `sobreiro_rolha` (nível mínimo 19; `sobreiro_assobiador` leva `sobreiro_assobiador.jpg` e `sobreiro_rolha` leva `cortica.jpg`; `sobreiro_cortica`, sem imagem).
- `dados/capitulos.js`: `cap19` «A Casca que Volta», critério `temIds` nessas 3 entradas. A conclusão deixa a porta aberta (não é uma despedida).
- **Nove grupos de `nivelMinimo` (11 a 19).** Continua a ser um só grupo de prioridade: no nível 19, os grupos anteriores ainda por abrir e o do Montado saem **todos** antes de qualquer entrada de hoje; quem já tem os anteriores abertos recebe só os que faltam. Abaixo do nível 19 o jogador não vê as do sobreiro.
- O teste deste nível é `scripts/verificar-nivel-19.js` (só os textos e números; a prova está em `scripts/_pacote-nivel.js`).

## O nível 20, «Moscatel do Poeta» (Parte 2, A Terra, Bocage, o poeta de Setúbal)

Mesmo molde dos níveis 11 a 19:

- `dados/niveis.js`: `nivel_20`, a partir de **13750** de Reputação.
- `dados/historias.js`: `historia_20`, 4 falas. A 1.ª leva a foto `assets/ecras/casa_bocage.jpg` e a 3.ª a foto `assets/ecras/yoshicat_chizo_no_cais_de_setubal.jpg` (as falas 2 e 4 não levam foto: o jogo mantém a anterior); nenhuma leva som.
- `dados/enciclopedia.js`: `bocage_poeta`, `bocage_casa` e `bocage_dia` (nível mínimo 20; `bocage_casa` leva `casa_bocage.jpg`; `bocage_poeta` e `bocage_dia`, sem imagem).
- `dados/capitulos.js`: `cap20` «O Poeta que Partiu», critério `temIds` nessas 3 entradas. A conclusão deixa a porta aberta (não é uma despedida).
- **Dez grupos de `nivelMinimo` (11 a 20).** Continua a ser um só grupo de prioridade: no nível 20, os grupos anteriores ainda por abrir e o de Bocage saem **todos** antes de qualquer entrada de hoje; quem já tem os anteriores abertos recebe só os que faltam. Abaixo do nível 20 o jogador não vê as de Bocage.
- O nível 20 já tem nível seguinte (o 21).
- O teste deste nível é `scripts/verificar-nivel-20.js` (só os textos e números; a prova está em `scripts/_pacote-nivel.js`).

## O nível 21, «Moscatel de Favaios» (Parte 3, O País, o Douro)

Mesmo molde dos níveis 11 a 20 (primeiro nível da Parte 3, sem mecânicas novas):

- `dados/niveis.js`: `nivel_21`, a partir de **15150** de Reputação (13750 + 1400, o mesmo passo do 19 para o 20).
- `dados/historias.js`: `historia_21`, 4 falas. A 1.ª leva a foto `assets/ecras/paisagem_de_favaios.jpg` e a 3.ª a foto `assets/ecras/adega_de_favaios.jpg` (as falas 2 e 4 não levam foto: o jogo mantém a anterior); nenhuma leva som. O poeta partiu de Setúbal e o Yoshi_Cat vê que há outro Moscatel, muito longe, no Douro, de outra casta; vai com o Chizo ver as vinhas e a adega de Favaios. Sem personagens novas.
- `dados/enciclopedia.js`: `favaios_moscatel`, `favaios_adega` e `favaios_planalto` (nível mínimo 21; `favaios_adega` leva `adega_de_favaios.jpg`; `favaios_moscatel` e `favaios_planalto`, sem imagem). Cada entrada tem as fontes em comentário.
- `dados/capitulos.js`: `cap21` «O Moscatel do Douro», critério `temIds` nessas 3 entradas, objetivo «Descobre as 3 histórias de Favaios na Enciclopédia.».
- **Onze grupos de `nivelMinimo` (11 a 21).** Continua a ser um só grupo de prioridade: no nível 21, os grupos anteriores ainda por abrir e o de Favaios saem **todos** antes de qualquer entrada de hoje; quem já tem os anteriores abertos recebe só os que faltam. Abaixo do nível 21 o jogador não vê as de Favaios.
- Pacote `dados/pacotes/moscatel_favaios.json` (fontes, ids, 2 imagens, com as linhas no `CREDITOS.md`).
- O teste deste nível é `scripts/verificar-nivel-21.js` (só os textos e números; a prova está em `scripts/_pacote-nivel.js`).
- O nível 21 já tem nível seguinte (o 22).

## O nível 22, «Moscatel do Alto Douro» (Parte 3, O País, continua o Douro)

Mesmo molde dos níveis 11 a 21:

- `dados/niveis.js`: `nivel_22`, a partir de **16550** de Reputação (15150 + 1400, o mesmo passo do 20 para o 21).
- `dados/historias.js`: `historia_22`, 4 falas, a continuar a última do nível 21. A 1.ª leva a foto `assets/ecras/vale_do_douro.jpg` (o miradouro, o vale e o rio Douro) e a 3.ª a foto `assets/ecras/marco_do_douro.jpg` (o marco de pedra numa vinha); as falas 2 e 4 não levam foto (o jogo mantém a anterior); nenhuma leva som. Sem personagens novas.
- `dados/enciclopedia.js`: `douro_1756`, `douro_unesco` e `douro_vales` (nível mínimo 22; `douro_1756` leva `marco_do_douro.jpg`; as outras duas, sem imagem). Cada entrada tem as fontes em comentário.
- `dados/capitulos.js`: `cap22` «O Alto Douro», critério `temIds` nessas 3 entradas, objetivo «Descobre as 3 histórias do Alto Douro na Enciclopédia.».
- **Doze grupos de `nivelMinimo` (11 a 22).** Continua a ser um só grupo de prioridade: no nível 22, os grupos anteriores ainda por abrir e o do Alto Douro saem **todos** antes de qualquer entrada de hoje; quem já tem os anteriores abertos recebe só os que faltam. Abaixo do nível 22 o jogador não vê as do Alto Douro.
- Pacote `dados/pacotes/moscatel_alto_douro.json` (fontes, ids, 2 imagens, com as linhas no `CREDITOS.md`). As imagens vieram de `imagens_JOGO_TELEGRAM/` em PNG (941x1672) e foram convertidas para JPEG 720x1280; os PNG ficaram onde estavam.
- O nível 22 já tem nível seguinte (o 23).
- O teste deste nível é `scripts/verificar-nivel-22.js` (só os textos e números; a prova está em `scripts/_pacote-nivel.js`).

## O nível 23, «Moscatel do Rabelo» (Parte 3, O País, continua o Douro: do miradouro ao rio)

Mesmo molde dos níveis 11 a 22:

- `dados/niveis.js`: `nivel_23`, a partir de **17950** de Reputação (16550 + 1400, o mesmo passo do 21 para o 22).
- `dados/historias.js`: `historia_23`, 4 falas, a continuar a última do nível 22 (do miradouro desce-se ao rio). A 1.ª leva a foto `assets/ecras/rio_douro_margem.jpg` (a margem do Douro com os barcos rabelos amarrados) e a 3.ª a foto `assets/ecras/barco_rabelo_pipas.jpg` (um rabelo com pipas e o remo na popa); as falas 2 e 4 não levam foto (o jogo mantém a anterior); nenhuma leva som. Sem personagens novas.
- `dados/enciclopedia.js`: `rabelo_barco`, `rabelo_gaia` e `rabelo_regata` (nível mínimo 23; `rabelo_barco` leva `barco_rabelo_pipas.jpg`; as outras duas, sem imagem). Cada entrada tem as fontes em comentário.
- `dados/capitulos.js`: `cap23` «O Rabelo do Douro», critério `temIds` nessas 3 entradas, objetivo «Descobre as 3 histórias do rabelo na Enciclopédia.».
- **Treze grupos de `nivelMinimo` (11 a 23).** Continua a ser um só grupo de prioridade: no nível 23, os grupos anteriores ainda por abrir e o do Rabelo saem **todos** antes de qualquer entrada de hoje; quem já tem os anteriores abertos recebe só os que faltam. Abaixo do nível 23 o jogador não vê as do Rabelo.
- Pacote `dados/pacotes/moscatel_rabelo.json` (fontes, ids, 2 imagens, com as linhas no `CREDITOS.md`). As imagens vieram de `imagens_JOGO_TELEGRAM/` em PNG (941x1672) e foram convertidas para JPEG 720x1280; os PNG ficaram onde estavam.
- O nível 23 já tem nível seguinte (o 24).
- O teste deste nível é `scripts/verificar-nivel-23.js` (só os textos e números; a prova está em `scripts/_pacote-nivel.js`).

## O nível 24, «Moscatel do Porto» (Parte 3, O País, continua o rio: do rabelo à Ribeira do Porto)

Mesmo molde dos níveis 11 a 23:

- `dados/niveis.js`: `nivel_24`, a partir de **19350** de Reputação (17950 + 1400, o mesmo passo do 23 para o 24).
- `dados/historias.js`: `historia_24`, 4 falas, a continuar a última do nível 23 (os rabelos levam o vinho «até ao Porto»). A 1.ª leva a foto `assets/ecras/ribeira_do_porto.jpg` (o cais da Ribeira ao pôr do sol, com um rabelo amarrado) e a 3.ª a foto `assets/ecras/ponte_luis_porto.jpg` (a ponte de ferro de dois andares sobre o Douro); as falas 2 e 4 não levam foto (o jogo mantém a anterior); nenhuma leva som. Sem personagens novas.
- `dados/enciclopedia.js`: `porto_centro`, `porto_ponte` e `porto_aguardente` (nível mínimo 24; `porto_ponte` leva `ponte_luis_porto.jpg`; as outras duas, sem imagem). Cada entrada tem as fontes em comentário. Ficaram de fora, de propósito, os factos que as fontes contam de maneira diferente (a abertura do tabuleiro de baixo e o teor alcoólico).
- `dados/capitulos.js`: `cap24` «O Porto à beira-rio», critério `temIds` nessas 3 entradas, objetivo «Descobre as 3 histórias do Porto na Enciclopédia.».
- **Catorze grupos de `nivelMinimo` (11 a 24).** Continua a ser um só grupo de prioridade: no nível 24, os grupos anteriores ainda por abrir e o do Porto saem **todos** antes de qualquer entrada de hoje; quem já tem os anteriores abertos recebe só os que faltam. Abaixo do nível 24 o jogador não vê as do Porto.
- Pacote `dados/pacotes/moscatel_porto.json` (fontes, ids, 2 imagens, com as linhas no `CREDITOS.md`). As imagens vieram de `imagens_JOGO_TELEGRAM/` em PNG (941x1672) e foram convertidas para JPEG 720x1280; os PNG ficaram onde estavam.
- Textos nas 11 línguas do jogo (pt, en, es, fr, de, it, uk, ru, hi, ind, ar): o Agente escreveu pt, en, es, fr e de a partir da Issue e acrescentou as outras seis (sem revisão de falantes), porque os testes `verificar-lingua-*.js` pedem todas as línguas ligadas em cada entrada.
- O nível 24 já tem nível seguinte (o 25).
- O teste deste nível é `scripts/verificar-nivel-24.js` (só os textos e números; a prova está em `scripts/_pacote-nivel.js`).

## O nível 25, «Moscatel do Minho» (Parte 3, O País, deixa o rio e segue para o Minho: os Vinhos Verdes)

Mesmo molde dos níveis 11 a 24:

- `dados/niveis.js`: `nivel_25`, a partir de **20750** de Reputação (19350 + 1400, o mesmo passo do 24 para o 25).
- `dados/historias.js`: `historia_25`, 4 falas, a continuar a última do nível 24 (o Porto e a Ponte Luís I lá em baixo): o YoshiCat e o Chizo deixam a cidade e seguem para norte. A 1.ª leva a foto `assets/ecras/minho_vinhas_verdes.jpg` (campos pequenos, muros de granito e videiras a trepar pelas árvores) e a 3.ª a foto `assets/ecras/ramada_vinho_verde.jpg` (a ramada sobre pilares de granito); as falas 2 e 4 não levam foto (o jogo mantém a anterior); nenhuma leva som. Sem personagens novas.
- `dados/enciclopedia.js`: `verde_1908`, `verde_ramada` e `verde_alvarinho` (nível mínimo 25; `verde_ramada` leva `ramada_vinho_verde.jpg`; as outras duas, sem imagem). Cada entrada tem as fontes em comentário (CVRVV e a Wikipédia, para o Alvarinho).
- `dados/capitulos.js`: `cap25` «O Minho Verde», critério `temIds` nessas 3 entradas, objetivo «Descobre as 3 histórias do Vinho Verde na Enciclopédia.».
- **Quinze grupos de `nivelMinimo` (11 a 25).** Continua a ser um só grupo de prioridade: no nível 25, os grupos anteriores ainda por abrir e o do Vinho Verde saem **todos** antes de qualquer entrada de hoje; quem já tem os anteriores abertos recebe só os que faltam. Abaixo do nível 25 o jogador não vê as do Vinho Verde.
- Pacote `dados/pacotes/moscatel_vinho_verde.json` (fontes, ids, 2 imagens, com as linhas no `CREDITOS.md`). As imagens vieram de `imagens_JOGO_TELEGRAM/` em PNG (941x1672) e foram convertidas para JPEG 720x1280; os PNG ficaram onde estavam.
- Textos em pt, en, es, fr e de, a partir da Issue 352 (a Issue só pede estas 5 línguas); ver a PR para o que fica por fazer nas outras línguas do jogo.
- O nível 25 já tem nível seguinte (o 26).
- O teste deste nível é `scripts/verificar-nivel-25.js` (só os textos e números; a prova está em `scripts/_pacote-nivel.js`).

## O nível 26, «Moscatel do Alentejo» (Parte 3, O País, desce do Minho para a planície do Alentejo: o vinho de talha)

Mesmo molde dos níveis 11 a 25:

- `dados/niveis.js`: `nivel_26`, a partir de **22150** de Reputação (20750 + 1400, o mesmo passo do 25 para o 26).
- `dados/historias.js`: `historia_26`, 4 falas, a continuar a última do nível 25 (o Minho verde e as ramadas): o YoshiCat e o Chizo descem para sul, até ao Alentejo. A 1.ª leva a foto `assets/ecras/planicie_do_alentejo.jpg` (a planície com vinhas e uma casa caiada ao longe) e a 3.ª a foto `assets/ecras/adega_de_talhas.jpg` (a adega com as talhas de barro alinhadas ao longo da parede); as falas 2 e 4 não levam foto (o jogo mantém a anterior); nenhuma leva som. Sem personagens novas.
- `dados/enciclopedia.js`: `talha_romana`, `talha_frades` e `talha_cucufate` (nível mínimo 26; `talha_romana` leva `adega_de_talhas.jpg`; as outras duas, sem imagem). Cada entrada tem as fontes em comentário (páginas da Wikipédia: os sites oficiais permitidos não têm páginas sobre este tema). Dois factos da Issue ficaram de fora, por confirmar em fonte oficial: a inscrição do vinho de talha no inventário do património imaterial e o centro interpretativo do vinho de talha.
- `dados/capitulos.js`: `cap26` «O Alentejo das Talhas», critério `temIds` nessas 3 entradas, objetivo «Descobre as 3 histórias do vinho de talha na Enciclopédia.».
- **Dezasseis grupos de `nivelMinimo` (11 a 26).** Continua a ser um só grupo de prioridade: no nível 26, os grupos anteriores ainda por abrir e o do vinho de talha saem **todos** antes de qualquer entrada de hoje; quem já tem os anteriores abertos recebe só os que faltam. Abaixo do nível 26 o jogador não vê as do vinho de talha.
- Pacote `dados/pacotes/moscatel_alentejo_talha.json` (fontes, ids, 2 imagens, com as linhas no `CREDITOS.md`). As imagens vieram de `imagens_JOGO_TELEGRAM/` em PNG (941x1672) e foram convertidas para JPEG 720x1280; os PNG ficaram onde estavam.
- Textos nas 11 línguas do jogo (pt, en, es, fr, de, it, uk, ru, hi, ind, ar), a partir da Issue 369 (em pt): o Agente escreveu as outras 10, sem revisão de falantes. O ptbr não se escreveu (não muda nada em relação ao pt).
- O nível 26 já tem nível seguinte (o 27).
- O teste deste nível é `scripts/verificar-nivel-26.js` (só os textos e números; a prova está em `scripts/_pacote-nivel.js`).

## O nível 27, «Verdelho do Pico» (Parte 3, O País, atravessa o mar até à ilha do Pico, nos Açores: as vinhas de pedra)

Mesmo molde dos níveis 11 a 26:

- `dados/niveis.js`: `nivel_27`, a partir de **23550** de Reputação (22150 + 1400, o mesmo passo do 26 para o 27). Nome «Verdelho do Pico», como pedia a Issue 372: o Verdelho é a casta do Pico. É o primeiro nível cujo nome não começa por «Moscatel»; os testes de línguas que fixam a forma dos nomes (`verificar-lingua-it`, `-uk`, `-id`, `-ru`, `-hi` e `-ar`) aceitam «Moscatel …» ou «Verdelho …» (ru «Верделью …», hi «… का वेर्देल्यु», ar «فيرديليو …»).
- `dados/historias.js`: `historia_27`, 4 falas, a continuar a última do nível 26 (o Alentejo e as talhas): o YoshiCat e o Chizo atravessam o mar até à ilha do Pico. A 1.ª leva a foto `assets/ecras/ilha_do_pico.jpg` (o caminho de terra negra, a montanha vulcânica ao fundo e o Atlântico) e a 3.ª a foto `assets/ecras/curral_de_pedra_pico.jpg` (um curral de muros de basalto com videiras e o mar ao pôr do sol); as falas 2 e 4 não levam foto (o jogo mantém a anterior); nenhuma leva som. Sem personagens novas.
- `dados/enciclopedia.js`: `pico_currais`, `pico_verdelho` e `pico_museu` (nível mínimo 27; `pico_currais` leva `curral_de_pedra_pico.jpg`; as outras duas, sem imagem). Cada entrada tem as fontes em comentário (UNESCO e Wikipédia). «Julga-se que os frades trouxeram o Verdelho» fica cautelosa porque a fonte só diz que se presume.
- `dados/capitulos.js`: `cap27` «A Ilha das Vinhas de Pedra», critério `temIds` nessas 3 entradas, objetivo «Descobre as 3 histórias da vinha do Pico na Enciclopédia.».
- **Dezassete grupos de `nivelMinimo` (11 a 27).** Continua a ser um só grupo de prioridade: no nível 27, os grupos anteriores ainda por abrir e o das vinhas do Pico saem **todos** antes de qualquer entrada de hoje; quem já tem os anteriores abertos recebe só os que faltam. Abaixo do nível 27 o jogador não vê as do Pico.
- Pacote `dados/pacotes/moscatel_pico.json` (fontes, ids, 2 imagens, com as linhas no `CREDITOS.md`). As imagens vieram de `imagens_JOGO_TELEGRAM/` em PNG (941x1672) e foram convertidas para JPEG 720x1280; os PNG ficaram onde estavam.
- Textos nas 11 línguas do jogo (pt, en, es, fr, de, it, uk, ru, hi, ind, ar), a partir da Issue 372 (em pt): o Agente escreveu as outras 10, sem revisão de falantes. O ptbr não se escreveu (não muda nada em relação ao pt).
- O nível 27 já tem nível seguinte (o 28).
- O teste deste nível é `scripts/verificar-nivel-27.js` (só os textos e números; a prova está em `scripts/_pacote-nivel.js`).

## O nível 28, «Moscatel da Madeira» (Parte 3, O País, atravessa o mar dos Açores até à ilha da Madeira: as levadas e o vinho que viajou)

Mesmo molde dos níveis 11 a 27:

- `dados/niveis.js`: `nivel_28`, a partir de **24950** de Reputação (23550 + 1400, o mesmo passo do 27 para o 28). Nome «Moscatel da Madeira», como pedia a Issue 375 (o vinho da Madeira é primo do Moscatel, outro vinho generoso).
- `dados/historias.js`: `historia_28`, 4 falas, a continuar a última do nível 27 (os Açores): o YoshiCat e o Chizo voltam a atravessar o mar, agora até à ilha da Madeira. A 1.ª leva a foto `assets/ecras/ilha_da_madeira.jpg` (o caminho nas vinhas sobre a baía, com as montanhas a descerem ao Atlântico) e a 3.ª a foto `assets/ecras/levada_da_madeira.jpg` (uma levada na floresta); as falas 2 e 4 não levam foto (o jogo mantém a anterior); nenhuma leva som. Sem personagens novas.
- `dados/enciclopedia.js`: `madeira_levadas`, `madeira_roda` e `madeira_estufa` (nível mínimo 28; `madeira_levadas` leva `levada_da_madeira.jpg`; as outras duas, sem imagem). Cada entrada tem as fontes em comentário (UNESCO e Wikipédia; os factos do vinho assentam só na Wikipédia, porque o site do instituto do vinho da Madeira não está entre os sites consultáveis).
- `dados/capitulos.js`: `cap28` «O Vinho que Viajou», critério `temIds` nessas 3 entradas, objetivo «Descobre as 3 histórias da Madeira na Enciclopédia.».
- **Dezoito grupos de `nivelMinimo` (11 a 28).** Continua a ser um só grupo de prioridade: no nível 28, os grupos anteriores ainda por abrir e o das histórias da Madeira saem **todos** antes de qualquer entrada de hoje; quem já tem os anteriores abertos recebe só os que faltam. Abaixo do nível 28 o jogador não vê as da Madeira.
- Pacote `dados/pacotes/moscatel_madeira.json` (fontes, ids, 2 imagens, com as linhas no `CREDITOS.md`). As imagens vieram de `imagens_JOGO_TELEGRAM/` já em JPEG 720x1280 e foram copiadas (re-codificadas) para `assets/ecras/` com o mesmo nome; os originais ficaram onde estavam (por isso entram na lista `DA_LOJA` de `scripts/verificar-granizo.js`).
- Textos nas 11 línguas do jogo (pt, en, es, fr, de, it, uk, ru, hi, ind, ar), a partir da Issue 375 (em pt): o Agente escreveu as outras 10, sem revisão de falantes. O ptbr não se escreveu (como nos níveis anteriores). Nas línguas que só aceitam «» onde o pt os tem (ru, hi, ar), o título e o texto de `madeira_roda` e `madeira_estufa` levam os termos do vinho sem aspas.
- Sem nível seguinte: o cartão do Nível mostra a barra cheia e «Há mais níveis a caminho!» (ramo que já existia em `js/niveis.js`) e, cumpridos todos os capítulos, o cartão do capítulo mostra «Todos os capítulos de agora cumpridos. Vêm aí mais!». O jogo nunca acaba: nenhum texto soa a despedida (ver `scripts/verificar-textos-sem-fim.js`).
- O teste deste nível é `scripts/verificar-nivel-28.js` (só os textos e números; a prova está em `scripts/_pacote-nivel.js`).
