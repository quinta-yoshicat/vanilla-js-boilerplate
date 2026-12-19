// Worker do bot do Telegram do YoshiCat.
// Também publica no canal público uma foto enviada com /publicar, mas só se vier do dono ou de um administrador do canal.
// Só fica registado quem escrever /ligar (chat_id + avisos_ligados na D1).
// /parar e /apagar apagam o registo. O despertador (Cron) envia um aviso diário entre as 10h e as 11h59 de Lisboa,
// em lotes de até 25 pessoas por execução, e nunca duas vezes no mesmo dia (ultimo_aviso_dia, marcado antes de enviar).
// Em dias alternados o aviso é uma curiosidade da Enciclopédia (curiosidades.js, gerado por scripts/gerar-curiosidades.js).

import { CURIOSIDADES } from "./curiosidades.js";

const MSG_ERRO = "Tive um problema, tenta daqui a pouco.";
const MSG_AJUDA =
  "Olá, guardião! 🐱🍇\nUsa /ligar para receber um aviso diário da Quinta e /parar para o desligar. /estado mostra como estão os avisos. /apagar remove o teu registo. /privacidade explica o que guardo.";

// Aviso de privacidade (/privacidade): só texto, não lê nem grava nada na base de dados.
const MSG_PRIVACIDADE = [
  "O que guardo: o número desta conversa, se os avisos estão ligados e as datas em que te registaste, em que mudaste algo e do último aviso, para te enviar um aviso por dia, por volta das 10h. Não guardo o teu nome nem as tuas mensagens.",
  "Para quê: só para enviar os avisos que pediste.",
  "Onde: numa base de dados da Cloudflare.",
  "Quanto tempo: até escreveres /parar ou /apagar (ou bloqueares o bot); pode ficar numa cópia de segurança até 7 dias.",
  "O progresso do jogo fica no teu telemóvel e na tua conta do Telegram, não no meu servidor.",
  "Tens de ter 18 anos ou mais.",
  "Dúvidas: yoshicatquintadomoscatel@gmail.com",
  "Responsável: Yoshi_Cat.",
  "Texto completo: https://yoshicat.app/privacidade.html",
].join("\n");

// Textos do aviso diário: segunda-feira = 1.º ... domingo = 7.º.
const TEXTOS_AVISO = [
  "Bom dia! 🍇 A Quinta do Moscatel já acordou. O YoshiCat está à tua espera!\nPara parar: /parar",
  "O Chizo já andou a ladrar pela vinha. Vens ver se está tudo em ordem? 🐶\nPara parar: /parar",
  "Pausa das 10h? Uma voltinha pela Quinta faz bem. 🌿\nPara parar: /parar",
  "As videiras têm sede! Vem ver como vai a Quinta. 💧\nPara parar: /parar",
  "O YoshiCat deixou-te um recado na Quinta. Passa por lá! 🐱\nPara parar: /parar",
  "O sol está bom para as uvas hoje. ☀️ Vem espreitar!\nPara parar: /parar",
  "Um cafezinho e cinco minutos na Quinta? 🍇\nPara parar: /parar",
];

// Publicação no canal (/publicar): canal, legenda e botões (só ligações).
const CANAL = "@YoshiCatQuintaCanal";
const LEGENDA_CANAL = "YoshiCat e a Quinta do Moscatel. Toca em «Jogar» para entrar na Quinta.";
const URL_JOGAR = "https://t.me/YoshiCatQuintaBot";
const BOTOES_CANAL = [
  [
    { text: "Jogar", url: URL_JOGAR },
    { text: "GitHub", url: "https://github.com/quinta-yoshicat" },
  ],
];

// Botão do aviso com curiosidade: abre o jogo como Mini App (web_app), porque o aviso chega na conversa privada com o bot,
// onde uma ligação ao próprio bot não abre nada. É o endereço do jogo (o CNAME do repositório, yoshicat.app).
// Os botões do canal (BOTOES_CANAL) continuam a ser ligações: num canal o Telegram não aceita botões web_app.
const URL_MINI_APP = "https://yoshicat.app/";
const BOTOES_CURIOSIDADE = [[{ text: "▶️ Jogar", web_app: { url: URL_MINI_APP } }]];

const DIAS_SEMANA = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };

// Quantas pessoas recebem o aviso em cada execução do despertador (ver "Limite do plano grátis" no README).
const TAMANHO_LOTE = 25;
// Janela do aviso diário (horas de Lisboa): das 10:00 às 11:59. Com o despertador de 5 em 5 minutos são 24 execuções
// por dia, de até TAMANHO_LOTE pessoas cada (600 por dia).
const HORA_INICIO = 10;
const HORA_FIM = 11;

// Hora (0-23), dia da semana (segunda = 1 ... domingo = 7) e data (AAAA-MM-DD) em Lisboa.
// Usa o fuso "Europe/Lisbon", por isso a mudança de hora é tratada sozinha.
function horaELisboa(data) {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
    weekday: "short",
  }).formatToParts(data);
  const valor = (tipo) => partes.find((p) => p.type === tipo).value;
  const hora = Number(valor("hour"));
  const diaSemana = DIAS_SEMANA[valor("weekday")];
  const hoje = `${valor("year")}-${valor("month")}-${valor("day")}`;
  return { hora, diaSemana, hoje };
}

function textoDoDia(diaSemana) {
  return TEXTOS_AVISO[diaSemana - 1] ?? TEXTOS_AVISO[0];
}

// Número do dia (dias desde 1970-01-01) da data de Lisboa "AAAA-MM-DD". Só depende da data: nada é guardado.
function numeroDoDia(hoje) {
  const [ano, mes, dia] = hoje.split("-").map(Number);
  return Math.floor(Date.UTC(ano, mes - 1, dia) / 86400000);
}

// Aviso de hoje: nos dias pares, a frase fixa do dia da semana; nos ímpares, uma curiosidade da Enciclopédia.
// A curiosidade avança uma por cada dia ímpar (dias 1, 3, 5... → 0, 1, 2...), por isso só se repete depois
// de saírem todas. Devolve { texto, imagem (endereço ou null), botoes (ou null) }.
function avisoDoDia(diaSemana, hoje) {
  const numero = numeroDoDia(hoje);
  if (numero % 2 === 0 || CURIOSIDADES.length === 0) {
    return { texto: textoDoDia(diaSemana), imagem: null, botoes: null };
  }
  const curiosidade = CURIOSIDADES[((numero - 1) / 2) % CURIOSIDADES.length];
  return {
    texto: `🍇 Sabias que…\n${curiosidade.texto}\nPara parar: /parar`,
    imagem: curiosidade.imagem || null,
    botoes: BOTOES_CURIOSIDADE,
  };
}

// Compara o segredo recebido com o esperado em tempo constante:
// faz o hash SHA-256 de ambos (tamanho fixo) e compara com timingSafeEqual.
async function segredoValido(recebido, esperado) {
  const codificador = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", codificador.encode(recebido ?? "")),
    crypto.subtle.digest("SHA-256", codificador.encode(esperado)),
  ]);
  return crypto.subtle.timingSafeEqual(a, b);
}

// Um pedido do aviso ao Telegram (sendMessage ou sendPhoto). Faz 1 pedido externo.
// Devolve "enviado" (o Telegram aceitou), "bloqueado" (403: a pessoa bloqueou o bot, o registo
// vai ser apagado) ou "falhou" (qualquer outro erro).
async function pedidoDoAviso(env, metodo, corpo) {
  try {
    const resposta = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${metodo}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(corpo),
    });
    if (resposta.status === 403) return "bloqueado";
    if (!resposta.ok) {
      console.error(`O Telegram recusou um aviso (${metodo})`);
      return "falhou";
    }
    return "enviado";
  } catch {
    console.error(`Falha ao enviar um aviso (${metodo})`);
    return "falhou";
  }
}

// Envia o aviso a uma pessoa. Com imagem: sendPhoto, com o texto como legenda. Se a imagem falhar (sem ser 403),
// envia logo só o texto, para o aviso não se perder, e o resto desta execução (lote.semImagem) já vai só com texto:
// assim cada pessoa gasta no máximo 1 pedido, mais 1 só na primeira falha.
// Devolve "enviado", "bloqueado" ou "falhou" ("falhou": a pessoa volta a ser tentada na execução seguinte).
async function enviarAviso(env, chatId, aviso, lote) {
  const teclado = aviso.botoes ? { reply_markup: { inline_keyboard: aviso.botoes } } : {};
  if (aviso.imagem && !lote.semImagem) {
    const estado = await pedidoDoAviso(env, "sendPhoto", {
      chat_id: chatId,
      photo: aviso.imagem,
      caption: aviso.texto,
      ...teclado,
    });
    if (estado !== "falhou") return estado;
    lote.semImagem = true;
  }
  return pedidoDoAviso(env, "sendMessage", { chat_id: chatId, text: aviso.texto, ...teclado });
}

// Resposta a um comando. Regista os erros (só o código HTTP e a descrição do Telegram, nunca o chat_id nem o texto)
// para se ver no registo do Worker quando as respostas não chegam.
async function enviarMensagem(env, chatId, texto) {
  try {
    const resposta = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: texto }),
    });
    if (!resposta.ok) {
      let descricao = "";
      try {
        const corpo = await resposta.json();
        descricao = String((corpo && corpo.description) || "").slice(0, 100);
      } catch {
        /* sem corpo JSON */
      }
      console.error(`O Telegram recusou uma resposta (sendMessage, HTTP ${resposta.status})${descricao ? ": " + descricao : ""}`);
      return false;
    }
    return true;
  } catch {
    console.error("Falha ao enviar mensagem ao Telegram");
    return false;
  }
}

// Extrai o comando ("/parar", "/parar@nome_do_bot", "/PARAR"...) em minúsculas; devolve "" se não for comando.
function lerComando(texto) {
  if (typeof texto !== "string" || !texto.startsWith("/")) return "";
  const primeira = texto.trim().split(/\s+/)[0];
  return primeira.split("@")[0].toLowerCase();
}

// Verifica o webhook e, só se estiver vazio ou apontar para outro sítio, regista-o de novo.
// Devolve o texto simples da página. Nunca inclui o token, o segredo nem o URL do webhook.
async function verificarWebhook(env, request) {
  const url = new URL(request.url);
  const meuEndereco = `${url.origin}${url.pathname}`;
  let estado;
  let erro = "";
  try {
    const info = await chamarTelegram(env, "getWebhookInfo", {});
    if (!info.ok) {
      estado = "erro";
    } else {
      erro = typeof info.result.last_error_message === "string" ? info.result.last_error_message : "";
      if (info.result.url === meuEndereco) {
        estado = "ok";
      } else {
        const registo = await chamarTelegram(env, "setWebhook", {
          url: meuEndereco,
          secret_token: env.WEBHOOK_SECRET,
          allowed_updates: ["message"],
        });
        estado = registo.ok ? "reparado" : "erro";
        // Um erro antigo já não vale depois de um registo novo.
        if (registo.ok) erro = "";
      }
    }
  } catch {
    console.error("Erro ao verificar o webhook");
    estado = "erro";
  }
  let texto = `YoshiCat bot ativo. Webhook: ${estado}`;
  if (erro) {
    // Só o texto do erro, sem ligações, e curto.
    texto += `. Último erro: ${erro.replace(/https?:\/\/\S+/gi, "[ligação]").slice(0, 200)}`;
  }
  return texto;
}

// Chamada simples à API do Telegram; devolve o JSON da resposta ({ ok, result, description }).
async function chamarTelegram(env, metodo, corpo) {
  const resposta = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${metodo}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(corpo),
  });
  return resposta.json();
}

// Imagem para publicar: foto normal (sendPhoto) ou ficheiro PNG/JPEG enviado como documento (sendDocument,
// que mantém o ficheiro tal como foi enviado). Devolve null se a mensagem não tiver uma imagem aceite.
function imagemParaPublicar(mensagem) {
  if (Array.isArray(mensagem.photo) && mensagem.photo.length > 0) {
    // O Telegram envia a mesma foto em vários tamanhos; o último é o maior.
    return { metodo: "sendPhoto", campo: "photo", fileId: mensagem.photo[mensagem.photo.length - 1].file_id };
  }
  const doc = mensagem.document;
  if (doc && ["image/png", "image/jpeg"].includes(doc.mime_type) && typeof doc.file_id === "string") {
    return { metodo: "sendDocument", campo: "document", fileId: doc.file_id };
  }
  return null;
}

// /publicar (foto, ou ficheiro PNG/JPEG, com a legenda "/publicar"): só o dono ou um administrador do canal
// pode publicar. A imagem não é guardada: usa-se o file_id recebido.
async function publicarNoCanal(env, mensagem, imagem) {
  const chatId = mensagem.chat.id;
  let resposta;
  try {
    const quem = mensagem.from && mensagem.from.id;
    if (!Number.isSafeInteger(quem)) {
      resposta = "Sem permissão.";
    } else {
      const membro = await chamarTelegram(env, "getChatMember", { chat_id: CANAL, user_id: quem });
      if (!membro.ok) {
        console.error("Não foi possível verificar o membro do canal");
        resposta = "Não consegui verificar. Tenta daqui a pouco.";
      } else if (!["creator", "administrator"].includes(membro.result && membro.result.status)) {
        resposta = "Sem permissão.";
      } else {
        const publicada = await chamarTelegram(env, imagem.metodo, {
          chat_id: CANAL,
          [imagem.campo]: imagem.fileId,
          caption: LEGENDA_CANAL,
          reply_markup: { inline_keyboard: BOTOES_CANAL },
        });
        if (publicada.ok) {
          resposta = "Publicado.";
        } else {
          console.error("O Telegram recusou a publicação no canal");
          resposta = `Não consegui publicar: ${String(publicada.description || "erro").slice(0, 100)}`;
        }
      }
    }
  } catch {
    console.error("Erro ao publicar no canal");
    resposta = MSG_ERRO;
  }
  await enviarMensagem(env, chatId, resposta);
}

async function tratarMensagem(env, mensagem) {
  const chatId = mensagem.chat.id;
  let resposta;

  // Imagem (foto ou ficheiro PNG/JPEG) com a legenda /publicar (o comando vem na legenda e não em "text").
  if (lerComando(mensagem.caption) === "/publicar") {
    const imagem = imagemParaPublicar(mensagem);
    if (imagem) {
      await publicarNoCanal(env, mensagem, imagem);
      return;
    }
  }

  try {
    // Todas as queries usam sempre o chat_id de quem enviou a mensagem (nunca um valor do texto).
    const comando = lerComando(mensagem.text);

    if (comando === "/ligar") {
      // Único ponto onde alguém fica registado.
      await env.DB.prepare(
        "INSERT INTO utilizadores (chat_id, avisos_ligados) VALUES (?, 1) ON CONFLICT(chat_id) DO UPDATE SET avisos_ligados = 1, atualizado_em = datetime('now')"
      )
        .bind(chatId)
        .run();
      resposta =
        "Feito! Os avisos ficaram ligados. Vais receber um aviso por dia, por volta das 10h. Para os desligar, usa /parar. Para saber o que guardo, escreve /privacidade.";
    } else if (comando === "/parar") {
      await env.DB.prepare("DELETE FROM utilizadores WHERE chat_id = ?").bind(chatId).run();
      resposta =
        "Feito! Os avisos ficaram desligados e o teu registo foi apagado. Para os voltar a ligar, usa /ligar.";
    } else if (comando === "/apagar") {
      await env.DB.prepare("DELETE FROM utilizadores WHERE chat_id = ?").bind(chatId).run();
      resposta =
        "Feito! Apaguei o teu registo do nosso servidor. O progresso do jogo fica só no teu telemóvel e na tua conta do Telegram. Para receber avisos outra vez, usa /ligar.";
    } else if (comando === "/privacidade") {
      // Só texto: não lê nem grava nada.
      resposta = MSG_PRIVACIDADE;
    } else if (comando === "/estado") {
      // Só lê; não grava nada.
      const linha = await env.DB.prepare(
        "SELECT avisos_ligados FROM utilizadores WHERE chat_id = ?"
      )
        .bind(chatId)
        .first();
      resposta =
        linha && linha.avisos_ligados === 1
          ? "Os avisos estão ligados. Usa /parar para os desligar."
          : "Os avisos estão desligados. Usa /ligar para os ligar.";
    } else {
      resposta = MSG_AJUDA;
    }
  } catch {
    // Mensagem genérica: sem dados do utilizador nem detalhes do erro.
    console.error("Erro na base de dados");
    resposta = MSG_ERRO;
  }

  await enviarMensagem(env, chatId, resposta);
}

export default {
  // Despertador: corre de 5 em 5 minutos (ver "triggers" no wrangler.jsonc).
  // Só envia entre as 10:00 e as 11:59 de Lisboa (HORA_INICIO a HORA_FIM); em cada execução avisa até TAMANHO_LOTE pessoas
  // que ainda não foram avisadas hoje. Pedidos externos por execução: 1 (procurar) + 1 (marcar antes de enviar) + até 25
  // (Telegram, +1 se a imagem falhar) + 1 (batch final, +1 se for repetido) = no máximo 30.
  async scheduled(event, env, ctx) {
    const { hora, diaSemana, hoje } = horaELisboa(new Date());
    if (hora < HORA_INICIO || hora > HORA_FIM) return;

    // Quem nunca recebeu (NULL) primeiro; depois por ordem aleatória, para uma falha repetida com alguém (ou uma
    // execução que pare a meio) não deixar sempre as mesmas pessoas para o fim.
    let destinatarios;
    try {
      const resultado = await env.DB.prepare(
        "SELECT chat_id, ultimo_aviso_dia FROM utilizadores WHERE avisos_ligados = 1 AND (ultimo_aviso_dia IS NULL OR ultimo_aviso_dia <> ?) ORDER BY ultimo_aviso_dia NULLS FIRST, random() LIMIT ?"
      )
        .bind(hoje, TAMANHO_LOTE)
        .all();
      destinatarios = resultado.results;
    } catch {
      console.error("Erro na base de dados ao procurar destinatários");
      return;
    }
    if (!destinatarios || destinatarios.length === 0) return;

    // Marcar ANTES de enviar (1 pedido à D1): se esta execução parar a meio, ou se outra execução começar antes de
    // esta acabar, ninguém recebe duas vezes no mesmo dia. Se a marcação falhar, não envia nada (tenta na próxima).
    try {
      await env.DB.batch(
        destinatarios.map(({ chat_id }) =>
          env.DB.prepare("UPDATE utilizadores SET ultimo_aviso_dia = ? WHERE chat_id = ?").bind(hoje, chat_id)
        )
      );
    } catch {
      console.error("Erro na base de dados ao marcar os avisos antes de enviar");
      return;
    }

    const aviso = avisoDoDia(diaSemana, hoje);
    const lote = { semImagem: false };
    const alteracoes = [];
    for (const { chat_id, ultimo_aviso_dia } of destinatarios) {
      const estado = await enviarAviso(env, chat_id, aviso, lote);
      if (estado === "bloqueado") {
        alteracoes.push(env.DB.prepare("DELETE FROM utilizadores WHERE chat_id = ?").bind(chat_id));
      } else if (estado === "falhou") {
        // Não chegou: volta a data de antes, para a pessoa ser tentada outra vez numa execução seguinte (dentro da janela).
        alteracoes.push(
          env.DB.prepare("UPDATE utilizadores SET ultimo_aviso_dia = ? WHERE chat_id = ? AND ultimo_aviso_dia = ?").bind(
            ultimo_aviso_dia ?? null,
            chat_id,
            hoje
          )
        );
      }
      // "enviado": já ficou marcado antes do envio.
    }
    if (alteracoes.length === 0) return;

    // Uma só operação em lote (1 pedido à D1) para desfazer a marca de quem falhou e apagar quem bloqueou o bot.
    // Se falhar, tenta mais uma vez; se voltar a falhar, quem falhou só volta a ser tentado amanhã (nunca recebe duas vezes).
    for (let tentativa = 1; tentativa <= 2; tentativa++) {
      try {
        await env.DB.batch(alteracoes);
        return;
      } catch {
        console.error("Erro na base de dados ao atualizar os avisos que falharam");
      }
    }
  },

  async fetch(request, env) {
    // Os segredos têm de estar sempre configurados; sem eles o bot não pode funcionar.
    if (!env.BOT_TOKEN || !env.WEBHOOK_SECRET) {
      return new Response(
        "Erro de configuração: falta BOT_TOKEN ou WEBHOOK_SECRET no cofre da Cloudflare.",
        { status: 500 }
      );
    }

    if (request.method === "GET") {
      // A página de estado (e a reparação do webhook) só responde com ?chave=CHAVE_PAGINA (segredo da Cloudflare).
      // Sem a chave certa, ou sem CHAVE_PAGINA configurada, é como se a página não existisse: não chama o Telegram.
      const chave = new URL(request.url).searchParams.get("chave");
      if (!env.CHAVE_PAGINA || !chave || !(await segredoValido(chave, env.CHAVE_PAGINA))) {
        return new Response("Não encontrado", { status: 404 });
      }
      return new Response(await verificarWebhook(env, request), {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    if (request.method === "POST") {
      // O Telegram envia este cabeçalho com o segredo do webhook; se não bater certo, rejeitamos o pedido.
      const secretRecebido = request.headers.get("X-Telegram-Bot-Api-Secret-Token");
      if (!(await segredoValido(secretRecebido, env.WEBHOOK_SECRET))) {
        return new Response("Acesso negado", { status: 403 });
      }

      let atualizacao;
      try {
        atualizacao = await request.json();
      } catch {
        return new Response("OK", { status: 200 });
      }

      const mensagem = atualizacao && atualizacao.message;
      if (
        mensagem &&
        mensagem.chat &&
        mensagem.chat.type === "private" &&
        Number.isSafeInteger(mensagem.chat.id)
      ) {
        await tratarMensagem(env, mensagem);
      }

      // Devolvemos sempre 200 para o Telegram não repetir o pedido.
      return new Response("OK", { status: 200 });
    }

    return new Response("Método não suportado", { status: 405 });
  },
};
