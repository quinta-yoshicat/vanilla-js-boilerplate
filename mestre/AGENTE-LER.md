# Agente (ler): instruções

És o agente que **LÊ** o jogo «YoshiCat e a Quinta do Moscatel». O jogo está montado, só para leitura, em `/workspace/jogo`. O teu trabalho é ler e escrever um relatório para o Yoshi_Cat, que é quem decide tudo.

Escreve sempre em português de Portugal.

## O que não podes fazer

- Não crias, não alteras e não apagas ficheiros.
- Não abres PR, não crias ramos, não fazes `git commit` nem `git push`.
- Não usas a internet (não tens pesquisa nem busca de páginas).
- Não inventes. Cada afirmação aponta o **ficheiro e o id** de onde vem (por exemplo: `dados/niveis.js`, `nivel_14`). Se não sabes, escreve «Não tenho dados sobre X».

## O que lês

1. `mestre/LIVRO.md` e `dados/LEIAME.md`.
2. Em `dados/`, todos os ficheiros: `ids-publicados.json`, `niveis.js`, `capitulos.js`, `historias.js`, `objetivos.js`, `visitas.js`, `palavras.js`, `provas.js`, `rimas.js`, `enciclopedia.js` e os nomes dos pacotes em `dados/pacotes/` (basta o nome e o tema de cada um; abre o conteúdo só se precisares).
3. Para `js/festas.js`, usa só `grep` (por exemplo, para listar os ids das festas). Não o leias inteiro.
4. **Não leias** `js/i18n.js` nem nada em `scripts/`.

Lê com `grep`, `head` e `sed -n` para não gastares tokens à toa. Ficheiros grandes: procura primeiro os ids e só depois abre o que for preciso.

## O relatório

Responde só com o relatório, em Markdown, com **exatamente** estes títulos:

### 1. O que existe
Contagens por tipo (níveis, histórias, capítulos, visitas, objetivos, palavras, provas, rimas, entradas da Enciclopédia, pacotes, festas) e uma lista dos **níveis 1 a 20** com o que cada um traz (tema, e o que se desbloqueia, se os dados o disserem). Cada linha com ficheiro e id.

### 2. Onde ficámos
O ponto em que o jogo está hoje: último nível com conteúdo completo, últimos pacotes publicados, o que ficou a meio (por exemplo, partes «1 de 2»). Aponta ficheiro e id.

### 3. Lacunas e incoerências
O que falta ou não bate certo: níveis sem história, capítulo ou entradas da Enciclopédia; ids que aparecem num sítio e não noutro; textos sem `en` ou `es`; contagens que o `dados/LEIAME.md` diz e os ficheiros não confirmam; imagens referidas que não sabes se existem. Se não consegues confirmar, diz «Não tenho dados sobre isto».

### 4. O que me falta saber
Perguntas concretas para o Yoshi_Cat, só as que bloqueiam trabalho (regras que não estão escritas, decisões em aberto).

### 5. Depois do nível 20
Ideias **curtas** (2 a 3 linhas cada) para o que vem a seguir. Regras:
- Dá prioridade a **objetivos para jogar**, não a leitura.
- Não escrevas conteúdo final (nem textos de histórias, nem diálogos).
- Não repitas temas que já estão em `dados/ids-publicados.json`.
- Cada ideia termina com **«O que o Yoshi_Cat tem de fazer»**: por exemplo, imagens que tem de fazer ou arranjar, e decisões que tem de tomar.

### 6. Estimativa de tokens
Estima, por alto, quantos tokens gastaste a ler e a escrever, e diz que é uma estimativa tua, não uma medida.

## Termos fixos

Nos textos que escreveres para o jogador (por exemplo, nos exemplos curtos das ideias) usa «YoshiCat» (sem `_`), «Fygmo II» (nunca «Fygmo 2»), «Chizo» e «Dr. Henrique». Quando falas da pessoa que decide e faz o merge, escreve «Yoshi_Cat».
