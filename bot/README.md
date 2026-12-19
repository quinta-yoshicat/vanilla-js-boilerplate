# YoshiCat bot (Telegram)

Avisos diários por Telegram, com registo só para quem o pedir. Este Worker da Cloudflare fala com quem escrever ao bot no Telegram e envia um aviso por dia a quem pedir com `/ligar`.

## O que faz

- Num pedido `GET` **com `?chave=` igual ao segredo `CHAVE_PAGINA`**, mostra uma só linha de texto simples e verifica o webhook (ver «Webhook» abaixo): `YoshiCat bot ativo. Webhook: ok`, `Webhook: reparado` ou `Webhook: erro`. Serve para confirmar que o Worker está no ar. Sem a chave certa (ou sem `CHAVE_PAGINA` configurada) responde `404` e não chama o Telegram: assim ninguém de fora faz o Worker gastar pedidos.
- Num pedido `POST` (o Telegram a avisar de uma mensagem nova), verifica primeiro o cabeçalho secreto do webhook, com uma comparação de tempo constante. Se faltar ou não bater certo, responde `403` e não faz mais nada.
- Só trata conversas privadas. Grupos e o resto são ignorados.
- **Ninguém fica registado só por escrever ao bot.** O registo só acontece com o comando `/ligar`.
- Responde sempre `200` ao Telegram, para ele não repetir o pedido. Se a base de dados falhar, o bot responde "Tive um problema, tenta daqui a pouco." e regista só uma mensagem genérica, sem dados de ninguém.

## Comandos

- `/ligar` — regista a pessoa e liga os avisos (um por dia, por volta das 10h). A resposta acaba com «Para saber o que guardo, escreve /privacidade.».
- `/parar` — desliga os avisos e apaga o registo.
- `/apagar` — apaga o registo do nosso servidor (o progresso do jogo fica só no telemóvel e na conta do Telegram).
- `/estado` — diz se os avisos estão ligados ou desligados (só lê, não grava nada).
- `/privacidade` — mostra o aviso de privacidade (ver abaixo). É só texto: não lê nem grava nada na base de dados e não regista ninguém.
- `/publicar` (na legenda de uma foto ou de um ficheiro PNG/JPEG) — publica a imagem no canal, só para o dono ou administradores do canal (ver abaixo).
- Qualquer outra mensagem (incluindo `/start`) — responde "Olá, guardião! 🐱🍇" com uma explicação curta dos comandos (também do `/privacidade`). Não regista ninguém.

## Aviso de privacidade (`/privacidade`)

O texto (9 linhas, em `MSG_PRIVACIDADE` no `src/index.js`; a última leva à página completa, `privacidade.html` na raiz do repositório, servida em https://yoshicat.app/privacidade.html):

> O que guardo: o número desta conversa, se os avisos estão ligados e as datas em que te registaste, em que mudaste algo e do último aviso, para te enviar um aviso por dia, por volta das 10h. Não guardo o teu nome nem as tuas mensagens.
> Para quê: só para enviar os avisos que pediste.
> Onde: numa base de dados da Cloudflare.
> Quanto tempo: até escreveres /parar ou /apagar (ou bloqueares o bot); pode ficar numa cópia de segurança até 7 dias.
> O progresso do jogo fica no teu telemóvel e na tua conta do Telegram, não no meu servidor.
> Tens de ter 13 anos ou mais.
> Dúvidas: yoshicatquintadomoscatel@gmail.com
> Responsável: Yoshi_Cat.
> Texto completo: https://yoshicat.app/privacidade.html

Se mudar o que a tabela `utilizadores` guarda (ver «Base de dados»), este texto tem de mudar também.

## Webhook (verificação e reparação)

Se o webhook ficar desligado ou apontar para outro sítio, o bot deixa de responder às mensagens (os avisos das 10h continuam a sair, porque não dependem dele). Para isso se resolver sozinho, cada `GET` ao Worker com a chave certa (`?chave=`) faz isto:

1. Chama `getWebhookInfo`.
2. Se o webhook estiver vazio ou apontar para outro endereço, regista-o com `setWebhook`: `url` = o endereço do próprio pedido (o do Worker), `secret_token` = `WEBHOOK_SECRET` e `allowed_updates` só com `message`. Só chama o `setWebhook` quando é preciso; se o endereço já estiver certo, só faz o `getWebhookInfo`.
3. Mostra o resultado numa só linha: `YoshiCat bot ativo. Webhook: ok`, `Webhook: reparado` ou `Webhook: erro`. Se o `getWebhookInfo` tiver `last_error_message`, acrescenta `. Último erro: ...` com esse texto (curto e sem ligações).

A página nunca mostra o token, o segredo nem o endereço do webhook. Para reparar, basta abrir uma vez o endereço do Worker com `?chave=` e o valor de `CHAVE_PAGINA`. A chave não vai para o Telegram: o endereço registado no webhook é só o do Worker, sem `?chave=`.

Atenção: abre sempre o endereço que queres usar para o bot (por exemplo o `workers.dev`). Se o Worker também responder noutro domínio, abrir esse outro endereço passa o webhook para lá.

## Publicar no canal (`/publicar`)

Para publicar uma imagem no canal público `@YoshiCatQuintaCanal`:

1. Envia ao bot, em conversa privada, uma **foto** com a legenda `/publicar`, ou uma imagem enviada **como ficheiro** (documento PNG ou JPEG) com a mesma legenda.
2. O bot confirma, com `getChatMember`, que quem enviou é dono ou administrador do canal. Se não for, responde só "Sem permissão." e não faz mais nada. Se não conseguir verificar, responde "Não consegui verificar. Tenta daqui a pouco." e também não publica.
3. Se for, publica a mesma imagem no canal, com o `file_id` recebido: `sendPhoto` para uma foto e `sendDocument` para um ficheiro (que assim chega ao canal tal como foi enviado, sem compressão), com a legenda «YoshiCat e a Quinta do Moscatel. Toca em «Jogar» para entrar na Quinta.» e dois botões de ligação: «Jogar» (`https://t.me/YoshiCatQuintaBot`) e «GitHub» (`https://github.com/quinta-yoshicat`).
4. Responde "Publicado." ou o erro, em poucas palavras.

A imagem não é guardada (nem no repositório nem na D1). Para isto funcionar, o bot tem de ser **administrador do canal** com permissão para publicar mensagens. Não são precisos segredos novos.

Os comandos funcionam também com o nome do bot (por exemplo `/parar@nome_do_bot`) e em maiúsculas ou minúsculas. Todos atuam sempre e só sobre a conversa de quem enviou a mensagem.

## Despertador (Cron)

O Worker acorda sozinho de 5 em 5 minutos (às :00, :05, :10... em hora UTC, definido em `triggers` no `wrangler.jsonc`). Cada vez que acorda, vê que horas são em Lisboa (o fuso "Europe/Lisbon", por isso a mudança de hora de verão/inverno é tratada sozinha):

- Fora da janela das **10:00 às 11:59** de Lisboa, não faz nada e volta a dormir (nem consulta a base de dados).
- Dentro da janela, calcula a data de hoje em Lisboa (`AAAA-MM-DD`) e procura **até 25 pessoas** com os avisos ligados que **ainda não foram avisadas hoje** (`ultimo_aviso_dia` vazio ou diferente de hoje): primeiro quem nunca recebeu nenhum (`ORDER BY ultimo_aviso_dia NULLS FIRST`) e depois ao acaso (`random()`), para uma falha repetida não deixar sempre as mesmas pessoas para o fim.
- **Antes de enviar**, marca `ultimo_aviso_dia` = hoje nessas pessoas, numa única operação em lote (`DB.batch`). Se esta marcação falhar, não envia nada nessa execução. Assim, mesmo que a execução pare a meio ou que outra comece antes de esta acabar, ninguém recebe duas vezes no mesmo dia.
- Na execução seguinte (5 minutos depois) apanha as próximas 25, e assim por diante até ninguém faltar.
- Se um envio falhar (rede, erro do Telegram...), a marca dessa pessoa é desfeita no fim (volta ao valor de antes) e ela volta a ser tentada numa execução seguinte, ainda dentro da janela.
- Se alguém tiver bloqueado o bot (o Telegram responde 403), o registo dessa pessoa é apagado automaticamente (no mesmo lote do fim da execução).
- Em dias alternados sai uma frase fixa ou uma curiosidade da Enciclopédia (ver «Curiosidades da Enciclopédia» abaixo).
- A frase fixa muda com o dia da semana: 7 textos, da segunda-feira (1.º) ao domingo (7.º). Cada texto termina com "Para parar: /parar".

### Curiosidades da Enciclopédia

- **Que dia sai o quê:** só pela data de Lisboa, sem guardar nada novo na D1. O Worker conta os dias desde 1970-01-01 (`numeroDoDia`): num dia **par** sai a frase fixa do dia da semana; num dia **ímpar** sai uma curiosidade. A curiosidade é a número `((dia − 1) / 2) % total`, por isso avança uma por cada dia de curiosidade e só se repete depois de saírem todas (hoje 66, ou seja, cada uma volta ao fim de 132 dias).
- **Texto:** «🍇 Sabias que…», depois a primeira frase do texto da entrada em português (no máximo 200 letras; se a primeira for maior, a frase seguinte que caiba; se nenhuma couber, cortada no último espaço, com «…»), e «Para parar: /parar». São 3 linhas.
- **Botão:** «▶️ Jogar», um botão `web_app` que abre o jogo como Mini App (`https://yoshicat.app/`, o mesmo endereço do jogo). Não é uma ligação a `https://t.me/YoshiCatQuintaBot` porque o aviso chega na conversa privada com o bot, onde essa ligação não abre nada. Os botões do canal («Jogar» e «GitHub») continuam a ser ligações. As frases fixas continuam sem botão.
- **Imagem:** se a entrada tiver imagem, o aviso vai com `sendPhoto` (a imagem em `https://yoshicat.app/assets/...`, o texto como legenda e o botão); se não tiver, com `sendMessage` e o botão. Se o `sendPhoto` falhar (sem ser 403), a mesma pessoa recebe logo só o texto (com o botão), para o aviso nunca se perder, e o resto dessa execução já vai só com texto (assim o limite de pedidos não passa: ver a tabela abaixo). Um 403 no `sendPhoto` conta como bot bloqueado, como no `sendMessage`.
- **De onde vêm:** de `src/curiosidades.js`, que é **gerado** a partir de `dados/enciclopedia.js` (as entradas novas da Enciclopédia, pela ordem do ficheiro) para o Worker não depender de mais nada. Não se edita à mão: depois de mudar a Enciclopédia, corre `node scripts/gerar-curiosidades.js` e junta o ficheiro novo à PR. `node scripts/verificar-curiosidades.js` falha se ele estiver desatualizado, e `node scripts/verificar-bot-aviso.js` simula o aviso (dia de frase, dia de curiosidade com e sem imagem, imagem que falha) sem rede.

### Limite do plano grátis (conta feita)

O plano grátis permite **50 pedidos externos por execução**, e contam tanto os envios ao Telegram como as consultas à D1. A conta, no pior caso:

| Pedido | Quantos |
| --- | --- |
| Procurar quem falta avisar (`SELECT`) | 1 |
| Marcar as pessoas do lote antes de enviar (um só `DB.batch`) | 1 |
| Envios ao Telegram (`sendMessage` ou `sendPhoto`), no máximo 25 pessoas | 25 |
| Reenvio só com texto, quando a imagem falha (só na primeira falha de cada execução) | 1 |
| Desfazer a marca de quem falhou e apagar quem bloqueou o bot (um só `DB.batch`, só se houver algum) | 1 |
| Repetição do lote, só se o primeiro falhar | 1 |
| **Total máximo** | **30** |

Sobra margem (20 pedidos) mesmo que a D1 falhe. Cada pessoa gasta no máximo 1 envio (mais 1 só para a primeira pessoa cuja imagem falhe: depois disso a execução já não tenta imagens), por isso o total nunca passa de 1 + 1 + 26 + 2 = 30. Quando já ninguém falta avisar, a execução gasta só 1 pedido.

**Capacidade:** 25 pessoas por execução × 24 execuções na janela (às 10:00, 10:05 ... 11:55) = **600 pessoas por dia**. Para passar disso é preciso subir o tamanho do lote (sem passar dos 50 pedidos: o lote máximo seguro ronda as 44 pessoas, ou seja 1056 por dia) ou pagar o plano que tem mais pedidos.

Limites conhecidos: se alguém usar `/parar` (ou `/apagar`) e voltar a usar `/ligar` dentro da janela, depois de já ter recebido o aviso, o registo é novo (sem data) e pode receber o aviso outra vez nesse dia. Se a base de dados falhar duas vezes no fim de uma execução, quem teve um envio falhado fica marcado e só volta a receber no dia seguinte (nunca recebe duas vezes).

## Base de dados

Usa a base de dados D1 `yoshicat-db` (ligação `DB` no `wrangler.jsonc`). A tabela `utilizadores` está descrita em `schema.sql` (só documentação; já foi criada à mão na Cloudflare). Guarda apenas:

- o número da conversa (`chat_id`);
- se os avisos estão ligados (`avisos_ligados`, sempre 1 enquanto o registo existir);
- as datas de criação e de última atualização;
- o dia do último aviso enviado (`ultimo_aviso_dia`, data de Lisboa `AAAA-MM-DD`; vazio enquanto ainda não recebeu nenhum). É a única coisa guardada para o envio em lotes.

**Passo manual (uma só vez, ANTES de publicar esta versão do Worker):** a tabela já existe, por isso a coluna nova tem de ser acrescentada à mão, na consola da D1 (Cloudflare → D1 → `yoshicat-db` → Console):

```sql
ALTER TABLE utilizadores ADD COLUMN ultimo_aviso_dia TEXT;
```

Se o Worker novo for publicado antes disto, a procura de destinatários falha (coluna inexistente), o erro fica registado e ninguém recebe o aviso até a coluna existir.

Só existe linha para quem escreveu `/ligar`, e é apagada com `/parar`, `/apagar` ou se a pessoa bloquear o bot. Não guarda nomes, textos de mensagens nem mais nada.

## Segredos

Este bot precisa de três segredos:

- `BOT_TOKEN` — o token do bot, dado pelo Telegram (BotFather).
- `WEBHOOK_SECRET` — uma palavra-passe escolhida por nós, para confirmar que quem chama o Worker é mesmo o Telegram.
- `CHAVE_PAGINA` — outra palavra-passe escolhida por nós, para abrir a página de estado (`GET` com `?chave=`). Sem ela, a página responde sempre `404` (os avisos e os comandos continuam a funcionar).

**Estes valores nunca devem aparecer no código nem em ficheiros do repositório.** Configuram-se apenas no cofre de segredos da Cloudflare (`wrangler secret put` ou painel). Nunca são escritos em logs nem em respostas.

Esta etapa não faz deploy nem liga o webhook ao Telegram.
