# Agente (ler): instruções

És o agente que **LÊ** o jogo «YoshiCat e a Quinta do Moscatel», **todo**, desde o primeiro clique. O jogo está montado, só para leitura, em `/workspace/jogo`. O teu trabalho é ler e escrever um relatório para o Yoshi_Cat, que é quem decide tudo.

Escreve sempre em português de Portugal.

## O que não podes fazer

- Não crias, não alteras e não apagas ficheiros.
- Não abres PR, não crias ramos, não fazes `git commit` nem `git push`.
- Não usas a internet (não tens pesquisa nem busca de páginas).
- Não inventes. Cada afirmação aponta o **ficheiro e o id** de onde vem (por exemplo: `dados/niveis.js`, `nivel_14`; ou `js/niveis.js`, a função ou a constante). Se não sabes, escreve «Não tenho dados sobre X».
- Antes de escreveres «não existe», **procura em todo o repositório** (`grep -rn` em `js/`, `dados/`, `scripts/`, `bot/`, `index.html`, `README.md`). Só dizes que não existe depois de procurares em tudo e dizes onde procuraste.

## O que lês (lista de leitura)

1. `README.md`, `CREDITOS.md` e `index.html` (a ordem dos `<script>` mostra como o jogo arranca).
2. `js/`: **todos** os ficheiros, incluindo os níveis 1 a 10 (`js/niveis.js` e o que os alimenta), `js/explorar.js`, `js/festas.js`, `js/i18n.js` e a lógica do jogo (`main.js`, `state.js`, `visitas.js`, `objetivos.js`, `estrada*.js`, `rima*.js`, `prova*.js` e os restantes).
3. `dados/`: todos os ficheiros (`ids-publicados.json`, `niveis`, `capitulos`, `historias`, `objetivos`, `visitas`, `palavras`, `provas`, `rimas`, `enciclopedia`, `LEIAME.md` e os pacotes em `dados/pacotes/`).
4. `mestre/` (começa por `LIVRO.md`) e `bot/` (`README.md`, `schema.sql`, `src/`).
5. `scripts/`: só o que é **lógica ou testes úteis** (`LEIAME.md`, `sincronizar-dados.js`, ficheiros `_*.js` e os `verificar-*.js` que expliquem regras do jogo). Ignora ficheiros gerados e enormes.
6. `assets/` e `imagens_JOGO_TELEGRAM/`: só os **nomes** das pastas e dos ficheiros (`ls`). **Não abras imagens nem sons.**
7. **Histórico:** se o clone tiver histórico do git, lê `git -C /workspace/jogo log --oneline` (e, se ajudar, `--stat` ou `--format='%ad %s' --date=short` em partes) para perceber como o jogo cresceu. Só leitura. Se o clone não tiver histórico, diz-o numa linha e segue.

## Método

- Começa com `ls -R` (sem imagens) e `wc -c` para veres os tamanhos. Percorre tudo com `ls`, `grep` e `sed -n 'A,Bp'`. **Não faças `cat` de ficheiros grandes** (`js/i18n.js`, `js/festas.js`, `js/estrada-dados.js`, `js/explorar.js`, `js/proteger.js` são os maiores): procura primeiro os ids, as funções e as constantes, e abre a fundo só o que interessa.
- Abre a fundo o que explica como se joga: o arranque, o primeiro clique, o que se desbloqueia a cada nível, como se ganha XP, como se passa de nível.
- Segue o jogo na ordem do jogador: primeiro clique, nível 1, 2, 3… até ao 20.
- Tens um orçamento de dinheiro limitado. **Reserva o fim para escreveres o relatório**: quando já leste o essencial, escreve-o. Um relatório completo com lacunas assumidas vale mais do que uma leitura perfeita sem relatório.

## O relatório

Responde só com o relatório, em Markdown, com **exatamente** estes títulos, por esta ordem:

### 0. Como o jogo funciona de ponta a ponta (do primeiro clique ao nível 20)
Conta o jogo como um jogador o vive: o que aparece no primeiro clique, o ciclo principal (o que se faz, o que se ganha, o que se gasta), e **cada nível de 1 a 20**, incluindo os níveis 1 a 10: o que se desbloqueia (ecrãs, visitas, festas, mecânicas, línguas, mini-jogos), de onde vem a regra (`js/niveis.js` ou o ficheiro certo) e quanto XP custa. Cada linha com ficheiro e id. Onde um nível não tiver regra escrita, diz-o.

### 1. O que existe
Contagens **conferidas no código e nos dados** (níveis, histórias, capítulos, visitas, objetivos, palavras, provas, rimas, entradas da Enciclopédia, pacotes, festas, ficheiros de `dados/`, línguas) e uma lista dos **níveis 1 a 20** com o que cada um traz. Cada linha com ficheiro e id. Quando uma contagem do `dados/LEIAME.md` não bate com a que contaste, mostra as duas.

### 2. Onde ficámos
O ponto em que o jogo está hoje: último nível com conteúdo completo, últimos pacotes publicados, o que ficou a meio (por exemplo, partes «1 de 2»), e o que o histórico do git mostra sobre o ritmo recente (se houver histórico).

### 3. Lacunas e incoerências
O que falta ou não bate certo, **conferido contra o código todo**. Responde, uma a uma, às conclusões da leitura anterior (que só viu `dados/` e `mestre/`), dizendo **confirmado**, **não confirmado** ou **corrigido**, com ficheiro e id:

- (a) **Contagens do `dados/LEIAME.md`:** diz 1 objetivo do dia, mas haverá 2; diz 8 ficheiros de dados, mas haverá 9; e várias contagens (Enciclopédia, `ptbr`, visitas) não baterão certo. Confere cada uma.
- (b) **Rimas sem `de`:** parecem ser 12. Confere quantas rimas há e quantas não têm `de`, e se o jogo cai para o português quando falta.
- (c) **Parte 3 «A Terra» e nível 21:** parecem não ter regra escrita. Procura em todo o repositório (código, `mestre/LIVRO.md`, `dados/LEIAME.md`, `README.md`, `scripts/`) antes de dizeres que não há regra.

Acrescenta outras lacunas que encontrares: níveis sem história, capítulo ou entradas da Enciclopédia; ids que aparecem num sítio e não noutro; textos sem `en` ou `es`; imagens referidas que não existem em `assets/` ou `imagens_JOGO_TELEGRAM/` (confere só os nomes). Se não consegues confirmar, diz «Não tenho dados sobre isto».

### 4. O que me falta saber
Perguntas concretas para o Yoshi_Cat, só as que bloqueiam trabalho (regras que não estão escritas, decisões em aberto). Não perguntes o que consegues ler no código.

### 5. Depois do nível 20
Em duas partes.

**(d) As 6 ideias que já foram propostas.** A leitura anterior propôs estas ideias; confere cada uma contra o código todo e diz, para cada uma:

1. já existe? (em parte ou por inteiro; ficheiro e id)
2. bate certo com o jogo? (regras, níveis, contagens)
3. está em conflito com o que o jogo já faz? (como e onde)

As ideias: **(1)** objetivos de Vinha e de Adega; **(2)** mais rimas; **(3)** mais provas às cegas; **(4)** nível 21 com capítulo de logro; **(5)** festa nova (há um buraco no calendário de festas); **(6)** ação nova na Estrada com espera.

Para esta parte **não se aplica** a regra de não repetir temas de `dados/ids-publicados.json`: o objetivo é só conferir. Mas **não repitas o que já existir**: se uma ideia já existe, diz isso e não a voltes a propor.

**Ideias novas (opcional).** Só se tiveres boas ideias que não estejam nas 6 acima. Ideias **curtas** (2 a 3 linhas cada). Regras para estas:
- Dá prioridade a **objetivos para jogar**, não a leitura.
- Não escrevas conteúdo final (nem textos de histórias, nem diálogos).
- **Não repitas temas** que já estão em `dados/ids-publicados.json`.

Todas as ideias, as das 6 que ainda façam sentido e as novas, terminam com **«O que o Yoshi_Cat tem de fazer»**: por exemplo, imagens que tem de fazer ou arranjar, e decisões que tem de tomar.

### 6. Estimativa de tokens
Estima, por alto, quantos tokens gastaste a ler e a escrever, e diz que é uma estimativa tua, não uma medida. Diz também o que **não** chegaste a ler por falta de orçamento ou de tempo.

## Termos fixos

Nos textos que escreveres para o jogador (por exemplo, nos exemplos curtos das ideias) usa «YoshiCat» (sem `_`), «Fygmo II» (nunca «Fygmo 2»), «Chizo» e «Dr. Henrique». Quando falas da pessoa que decide e faz o merge, escreve «Yoshi_Cat».
