// ---------------------------------------------------------------------
// GUARDAR O PROGRESSO NA CONTA DO TELEGRAM (CloudStorage)
//
// Até agora o progresso vivia só no localStorage do telemóvel: se o
// jogador trocasse de aparelho, perdia tudo. Este ficheiro acrescenta
// uma segunda cópia na nuvem do Telegram (tg.CloudStorage), sem nunca
// deixar de escrever no localStorage:
//
//   - saveState() (js/state.js) continua a escrever sempre no
//     localStorage, e agora também pede a este ficheiro para escrever
//     na nuvem.
//   - Ao abrir o jogo, nuvemSincronizarAoAbrir() (chamada no fim deste
//     ficheiro) compara a data/hora da última gravação local com a da
//     nuvem e fica com a mais recente. Se a nuvem estiver vazia mas o
//     aparelho já tiver progresso, copia-o para a nuvem.
//   - Se o CloudStorage não existir (jogo aberto num navegador normal,
//     fora do Telegram) ou falhar por qualquer razão, o jogo continua a
//     funcionar só com o localStorage, sem mostrar erros ao jogador.
//
// O CloudStorage do Telegram só guarda até 4096 caracteres por chave e
// até 1024 chaves (ver documentação oficial do Telegram Web Apps) — por
// isso o progresso é partido em pedaços mais pequenos (ver
// NUVEM_TAMANHO_PARTE), com uma chave extra a dizer quantos pedaços há.
//
// PARA TESTAR EM LOCALHOST (onde não há Telegram a sério): acrescenta
// ?nuvem=teste ao endereço. Isto troca o CloudStorage verdadeiro por uma
// cópia de teste guardada num canto à parte do localStorage — nunca se
// mistura com o progresso real nem com a nuvem verdadeira. Com
// ?nuvem=teste dá para: jogar um pouco, fechar a aba, voltar a abrir com
// o mesmo ?nuvem=teste, e confirmar que o progresso volta tal como
// ficou (inclui apagar o localStorage a seguir a gravar, só para provar
// que veio da "nuvem" de teste e não do localStorage).
// ---------------------------------------------------------------------

const NUVEM_CHAVE_META = 'yc_state_meta';
const NUVEM_CHAVE_PREFIXO_PARTE = 'yc_state_parte_';
// Marca deixada pelo «Apagar» (perfilApagarTudo, js/definicoes.js): a hora (ms) a que o progresso desta conta foi
// apagado. Um aparelho com um save MAIS ANTIGO do que isto não o devolve à nuvem (ver nuvemSaveAntesDoApagar()).
// Não começa por 'yc_state_', para não ser apagada pelo próprio «Apagar».
const NUVEM_CHAVE_APAGADO = 'yc_apagado_em';
const NUVEM_TAMANHO_PARTE = 3000; // margem de segurança abaixo do limite de 4096 do CloudStorage
const NUVEM_MAX_PARTES = 60;      // até 180 000 caracteres de progresso (60 × 3000); o CloudStorage aguenta 1024 chaves por utilizador
const NUVEM_ATRASO_GRAVACAO_MS = 800; // agrupa gravações seguidas (ex: vários toques rápidos) numa só
const NUVEM_ESPERA_LEITURA_MS = 8000;  // sem resposta da nuvem ao abrir passados 8 s: conta como erro de leitura
const NUVEM_RELEITURAS_ERRO_MS = [15000, 60000, 300000]; // depois de um erro: nova leitura aos 15 s, 60 s e 5 min (máximo 3)
const NUVEM_CONFIRMAR_VAZIO_MS = 10000; // nuvem vazia e progresso no aparelho: 2.ª leitura 10 s depois, antes de copiar
const NUVEM_REGRAVAR_ESPERA_MS = 15000; // regravação depois das 3 releituras em erro: se o jogo não estiver seguro, tenta outra vez 15 s depois

function nuvemModoTeste() {
  return new URLSearchParams(location.search).get('nuvem') === 'teste';
}

// CloudStorage "de mentira" para testar em localhost: mesma forma do
// CloudStorage verdadeiro (setItem/getItem/getItems/getKeys/removeItem/
// removeItems, todos com callback(erro, resultado)), mas guardada à
// parte no localStorage, com um prefixo próprio.
const NUVEM_FAKE_PREFIXO = 'yc_cloud_teste_';

const nuvemFalsa = {
  setItem: function (chave, valor, cb) {
    try { localStorage.setItem(NUVEM_FAKE_PREFIXO + chave, valor); if (cb) cb(null, true); }
    catch (e) { if (cb) cb(e); }
  },
  getItem: function (chave, cb) {
    try { const v = localStorage.getItem(NUVEM_FAKE_PREFIXO + chave); if (cb) cb(null, v === null ? '' : v); }
    catch (e) { if (cb) cb(e); }
  },
  getItems: function (chaves, cb) {
    try {
      const valores = {};
      chaves.forEach(function (c) {
        const v = localStorage.getItem(NUVEM_FAKE_PREFIXO + c);
        valores[c] = v === null ? '' : v;
      });
      if (cb) cb(null, valores);
    } catch (e) { if (cb) cb(e); }
  },
  getKeys: function (cb) {
    try {
      const chaves = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.indexOf(NUVEM_FAKE_PREFIXO) === 0) chaves.push(k.slice(NUVEM_FAKE_PREFIXO.length));
      }
      if (cb) cb(null, chaves);
    } catch (e) { if (cb) cb(e); }
  },
  removeItem: function (chave, cb) {
    try { localStorage.removeItem(NUVEM_FAKE_PREFIXO + chave); if (cb) cb(null, true); }
    catch (e) { if (cb) cb(e); }
  },
  removeItems: function (chaves, cb) {
    try { chaves.forEach(function (c) { localStorage.removeItem(NUVEM_FAKE_PREFIXO + c); }); if (cb) cb(null, true); }
    catch (e) { if (cb) cb(e); }
  }
};

// Nuvem "avariada", só com ?nuvem=erro: tudo devolve erro. Com
// &demora=1 os callbacks nunca respondem (para provar o tempo limite).
// Serve para testar o "Apagar o meu progresso" quando a nuvem falha.
function nuvemModoErro() {
  return new URLSearchParams(location.search).get('nuvem') === 'erro';
}

function nuvemFazerAvariada() {
  const semResposta = new URLSearchParams(location.search).get('demora') === '1';
  function avaria() {
    const cb = arguments[arguments.length - 1];
    if (semResposta || typeof cb !== 'function') return;
    cb(new Error('nuvem de teste avariada'));
  }
  return { setItem: avaria, getItem: avaria, getItems: avaria, getKeys: avaria, removeItem: avaria, removeItems: avaria };
}

const nuvemAvariada = nuvemFazerAvariada();

// Devolve o CloudStorage a usar, ou null se não houver nenhum disponível
// (fora do Telegram e sem ?nuvem=teste) — nesse caso o jogo fica só com
// o localStorage, tal como acontecia antes deste ficheiro existir.
function nuvemStorage() {
  if (nuvemModoErro()) return nuvemAvariada;
  if (nuvemModoTeste()) return nuvemFalsa;
  const dentroDoTelegram = tg && tg.initDataUnsafe && Object.keys(tg.initDataUnsafe).length > 0;
  if (dentroDoTelegram && tg.CloudStorage) return tg.CloudStorage;
  return null;
}

function nuvemPartirEmPedacos(texto) {
  const pedacos = [];
  for (let i = 0; i < texto.length; i += NUVEM_TAMANHO_PARTE) pedacos.push(texto.slice(i, i + NUVEM_TAMANHO_PARTE));
  return pedacos.length ? pedacos : [''];
}

// ESTADO DA GRAVAÇÃO — só mostra e verifica, nunca decide qual cópia
// ganha. ok: null antes da 1.ª gravação desta sessão, true/false depois;
// em: hora (ms) da última gravação CONFIRMADA; erro: null, 'gravacao',
// 'verificacao' ou 'tamanho'. Sem dados do jogador. Mostrado no Perfil
// (ver nuvemTextoEstado() e renderPerfil() em js/perfil.js).
const nuvemEstado = { ok: null, em: 0, erro: null };
let _nuvemSeqGravacao = 0; // só a gravação mais recente atualiza nuvemEstado

// DIAGNÓSTICO DO ARRANQUE — só em memória, só para o bloco escondido do Perfil
// (perfilAtualizarDiagnostico() em js/perfil.js). Nunca decide nada, nunca vai para o
// state, localStorage nem nuvem, e não pede leituras extra: aproveita as que já se fazem.
//   origem    de onde veio o save ao abrir: 'nuvem', 'local', 'novo', 'sem nuvem' ou 'erro' (null: ainda a ler)
//   estatus   estatuto da última leitura ('ok', 'vazio' ou 'erro')
//   lidaEm    hora (ms) da última leitura da nuvem tratada em nuvemTratarLeitura()
//   metaEm    'atualizadoEm' do meta da nuvem na 1.ª resposta (0 se vazia): quando alguém gravou lá pela última vez
//   partesMeta  partes que o meta da nuvem diz ter na 1.ª resposta (0 se vazia); as chaves yc_state_* são 1 + isto
const nuvemDiag = { origem: null, estatus: null, lidaEm: 0, metaEm: null, partesMeta: null };
function nuvemDiagRegistar(origem, estatus, metaEm) {
  nuvemDiag.origem = origem;
  nuvemDiag.estatus = estatus;
  nuvemDiag.lidaEm = Date.now();
  if (metaEm !== undefined && nuvemDiag.metaEm === null) nuvemDiag.metaEm = metaEm;
  if (typeof perfilAtualizarDiagnostico === 'function') perfilAtualizarDiagnostico();
}
// Nuvem vazia: «local» se o aparelho tem progresso a sério (vai copiar-se para a nuvem), «novo» se não
// (o estado por omissão também leva um carimbo ao abrir, mas isso não é progresso).
function nuvemDiagOrigemDeVazio() {
  return (typeof temProgressoExistente === 'function' && temProgressoExistente()) ? 'local' : 'novo';
}

function nuvemTextoEstado() {
  if (!nuvemStorage()) return t('perfil.nuvemIndisponivel');
  if (nuvemEstado.ok === true) {
    const d = new Date(nuvemEstado.em);
    const hora = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
    return t('perfil.nuvemOk').replace('{hora}', hora);
  }
  if (nuvemEstado.ok === false) return t('perfil.nuvemFalhou');
  return t('perfil.nuvemSemGravacao');
}

function nuvemAtualizarLinhaPerfil() {
  const el = document.getElementById('perfil-nuvem-estado');
  if (el) el.textContent = nuvemTextoEstado();
  if (typeof perfilAtualizarDiagnostico === 'function') perfilAtualizarDiagnostico();
}

// Lê de volta o meta e as partes UMA vez e compara o carimbo, o número de
// partes e o tamanho total com o que se gravou. callback(true/false).
function nuvemVerificarGravacao(storage, meta, tamanhoTotal, chaves, callback) {
  storage.getItem(NUVEM_CHAVE_META, function (erro, metaTexto) {
    if (erro || !metaTexto) { callback(false); return; }
    let lido;
    try { lido = JSON.parse(metaTexto); } catch (e) { callback(false); return; }
    if (!lido || lido.atualizadoEm !== meta.atualizadoEm || lido.partes !== meta.partes) { callback(false); return; }
    storage.getItems(chaves, function (erroPartes, valores) {
      if (erroPartes || !valores) { callback(false); return; }
      const total = chaves.reduce(function (soma, c) { return soma + (valores[c] || '').length; }, 0);
      callback(total === tamanhoTotal);
    });
  });
}

// Guarda o estado completo na nuvem, partido em pedaços. Nunca lança
// erro para fora: se a nuvem falhar ou não existir, callback(false) —
// o localStorage já foi gravado à parte, em saveState() (js/state.js).
// O resultado (e a verificação) fica em nuvemEstado.
function nuvemGuardarEstado(s, callback) {
  if (apagando) { if (callback) callback(false); return; }
  const storage = nuvemStorage();
  if (!storage) { if (callback) callback(false); return; }

  const seq = ++_nuvemSeqGravacao;
  function concluir(ok, erro) {
    if (seq === _nuvemSeqGravacao) {
      nuvemEstado.ok = ok;
      nuvemEstado.erro = ok ? null : erro;
      if (ok) nuvemEstado.em = Date.now();
      if (!ok && typeof console !== 'undefined' && console.warn) {
        console.warn(erro === 'verificacao' ? 'Nuvem: a gravação não coincide com a leitura de volta.'
          : erro === 'tamanho' ? 'Nuvem: estado demasiado grande para gravar.'
          : 'Nuvem: a gravação falhou.');
      }
      nuvemAtualizarLinhaPerfil();
    }
    if (callback) callback(ok);
  }

  const texto = JSON.stringify(s);
  const pedacos = nuvemPartirEmPedacos(texto);

  if (pedacos.length > NUVEM_MAX_PARTES) {
    // Progresso ficou grande demais para a nuvem — não arrisca gravar
    // só metade; o localStorage continua a funcionar normalmente.
    concluir(false, 'tamanho');
    return;
  }

  const meta = { partes: pedacos.length, atualizadoEm: s.ultimaGravacaoEm || Date.now() };

  // Primeiro TODAS as partes e só no fim o meta: enquanto as partes se gravam,
  // o meta antigo continua a apontar para um save completo. Se alguma parte
  // falhar, o meta não é gravado (a nuvem nunca fica a apontar para partes
  // que não chegaram).
  let restantes = pedacos.length;
  let falhou = false;
  pedacos.forEach(function (pedaco, i) {
    storage.setItem(NUVEM_CHAVE_PREFIXO_PARTE + i, pedaco, function (erroParte) {
      if (erroParte) falhou = true;
      restantes -= 1;
      if (restantes !== 0) return;
      if (apagando) { if (callback) callback(false); return; }
      if (falhou) { concluir(false, 'gravacao'); return; }
      storage.setItem(NUVEM_CHAVE_META, JSON.stringify(meta), function (erroMeta) {
        if (apagando) { if (callback) callback(false); return; }
        if (erroMeta) { concluir(false, 'gravacao'); return; }
        const chaves = pedacos.map(function (_, j) { return NUVEM_CHAVE_PREFIXO_PARTE + j; });
        nuvemVerificarGravacao(storage, meta, texto.length, chaves, function (coincide) {
          concluir(coincide, 'verificacao');
        });
      });
    });
  });
}

// Agrupa várias chamadas seguidas (ex: o jogador toca em vários botões
// num segundo) numa só gravação na nuvem, para não pedir demasiadas
// vezes seguidas ao CloudStorage do Telegram.
let _nuvemTimerGravacao = null;
let _nuvemEstadoPendente = null;
function nuvemGuardarEstadoComAtraso(s) {
  if (apagando) return;
  if (_nuvemTimerGravacao) clearTimeout(_nuvemTimerGravacao);
  _nuvemEstadoPendente = s;
  _nuvemTimerGravacao = setTimeout(function () {
    _nuvemTimerGravacao = null;
    _nuvemEstadoPendente = null;
    nuvemGuardarEstado(s);
  }, NUVEM_ATRASO_GRAVACAO_MS);
}

// Grava já, sem esperar pelos 800 ms, quando a página fica escondida ou
// fecha. Só se houver alteração por gravar (temporizador pendente); cancela
// esse temporizador para não gravar duas vezes.
function nuvemGravarJa() {
  if (!_nuvemTimerGravacao || !_nuvemEstadoPendente) return;
  clearTimeout(_nuvemTimerGravacao);
  _nuvemTimerGravacao = null;
  const s = _nuvemEstadoPendente;
  _nuvemEstadoPendente = null;
  nuvemGuardarEstado(s);
}

document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === 'hidden') nuvemGravarJa();
});
window.addEventListener('pagehide', nuvemGravarJa);

// Lê o estado guardado na nuvem. Chama callback(estado, estatus):
//   'ok'    -> estado lido (com ultimaGravacaoEm vindo da chave de metadados,
//              não do próprio JSON do estado);
//   'vazio' -> o getItem do meta respondeu SEM erro e veio vazio: não há nada guardado;
//   'erro'  -> qualquer outra coisa (erro do CloudStorage, JSON mau, meta sem
//              partes, parte em falta ou truncada, sem CloudStorage). Nunca é
//              "vazio": quem chama não pode gravar por cima por causa de um erro.
function nuvemLerEstado(callback) {
  const storage = nuvemStorage();
  if (!storage) { callback(null, 'erro'); return; }

  storage.getItem(NUVEM_CHAVE_META, function (erro, metaTexto) {
    if (erro) { callback(null, 'erro'); return; }
    // A marca do «Apagar» (3.º argumento do callback: { apagadoEm }); sem ela, 0.
    storage.getItem(NUVEM_CHAVE_APAGADO, function (erroMarca, marcaTexto) {
      if (erroMarca) { callback(null, 'erro'); return; }
      const marca = Number(marcaTexto);
      nuvemLerEstadoComMarca(storage, metaTexto, { apagadoEm: Number.isFinite(marca) && marca > 0 ? marca : 0 }, callback);
    });
  });
}

function nuvemLerEstadoComMarca(storage, metaTexto, info, callback) {
  if (metaTexto === '' || metaTexto === null || metaTexto === undefined) { if (nuvemDiag.partesMeta === null) nuvemDiag.partesMeta = 0; callback(null, 'vazio', info); return; }
  if (typeof metaTexto !== 'string') { callback(null, 'erro'); return; }

  let meta;
  try { meta = JSON.parse(metaTexto); } catch (e) { callback(null, 'erro'); return; }
  if (!meta || !Number.isInteger(meta.partes) || meta.partes < 1 || meta.partes > NUVEM_MAX_PARTES) { callback(null, 'erro'); return; }
  if (nuvemDiag.partesMeta === null) nuvemDiag.partesMeta = meta.partes;

  const chaves = [];
  for (let i = 0; i < meta.partes; i++) chaves.push(NUVEM_CHAVE_PREFIXO_PARTE + i);

  storage.getItems(chaves, function (erroPartes, valores) {
    if (erroPartes || !valores) { callback(null, 'erro'); return; }
    try {
      const partes = chaves.map(function (c) { return valores[c]; });
      // Uma parte em falta ou vazia nunca é válida (cada parte tem pelo menos 1 carácter).
      if (partes.some(function (x) { return typeof x !== 'string' || x === ''; })) { callback(null, 'erro'); return; }
      const estado = JSON.parse(partes.join(''));
      if (!estado || typeof estado !== 'object' || Array.isArray(estado)) { callback(null, 'erro'); return; }
      estado.ultimaGravacaoEm = meta.atualizadoEm;
      callback(estado, 'ok', info);
    } catch (e) {
      callback(null, 'erro');
    }
  });
}

// -----------------------------------------------------------------
// SINCRONIZAÇÃO AO ABRIR O JOGO
// -----------------------------------------------------------------

// Refresca só o que pode ter mudado com a sincronização (pontos,
// textos, faixas). Nunca chama goTo() nem funções "entrar no ecrã X",
// para não reiniciar minijogos ou temporizadores que já estivessem a
// decorrer no ecrã atual.
function nuvemAtualizarEcraAposSync() {
  updateStatsDisplays();
  applyTranslations();
  if (typeof atualizarLinhaEstacaoQuinta === 'function') atualizarLinhaEstacaoQuinta();
  if (typeof atualizarLinhaTempoQuinta === 'function') atualizarLinhaTempoQuinta();
  if (typeof atualizarFaixaFesta === 'function') atualizarFaixaFesta();
  const ativo = document.querySelector('.screen.active');
  if (!ativo) return;
  if (ativo.id === 'screen-perfil' && typeof renderPerfil === 'function') renderPerfil();
  if (ativo.id === 'screen-enciclopedia' && typeof renderEnciclopedia === 'function') renderEnciclopedia();
  if (ativo.id === 'screen-caderno' && typeof renderCaderno === 'function') renderCaderno();
}

// Junta state.capitulos de dois estados por UNIÃO: concluidos e celebrados
// só sobem (chave a chave); iniciado e celebradosMigrado ficam true se
// algum dos lados for true. Devolve um objeto novo.
function nuvemJuntarCapitulos(a, b) {
  const x = (a && typeof a === 'object') ? a : {};
  const y = (b && typeof b === 'object') ? b : {};
  return {
    iniciado: x.iniciado === true || y.iniciado === true,
    concluidos: Object.assign({}, x.concluidos, y.concluidos),
    celebrados: Object.assign({}, x.celebrados, y.celebrados),
    celebradosMigrado: x.celebradosMigrado === true || y.celebradosMigrado === true
  };
}

// Junta state.caderno de dois estados por UNIÃO das páginas (e do "prémio já dado", se algum lado o tiver) (nunca se perde
// nenhuma): idPagina -> 'AAAA-MM-DD'; se a mesma página tem 2 datas fica a mais
// antiga. Entradas com tipo errado (não objeto, chave estranha, data que não
// seja AAAA-MM-DD) ignoram-se. Ids desconhecidos mantêm-se (podem vir de uma
// versão mais nova). A ordem das chaves segue a do 1.º estado, para uma junção
// sem novidades dar o mesmo JSON (ver o teste "mudou" em nuvemTratarLeitura).
// Devolve um objeto novo.
function nuvemJuntarCaderno(a, b) {
  const paginas = {};
  [a, b].forEach(function (c) {
    const mapa = (c && typeof c === 'object' && c.paginas && typeof c.paginas === 'object' && !Array.isArray(c.paginas)) ? c.paginas : {};
    Object.keys(mapa).forEach(function (id) {
      const dia = mapa[id];
      if (id === '__proto__' || typeof dia !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dia)) return;
      if (!Object.prototype.hasOwnProperty.call(paginas, id) || dia < paginas[id]) paginas[id] = dia;
    });
  });
  const junto = { paginas: paginas };
  // O prémio de completar o Caderno (ver cadernoPremioCompleto() em js/caderno.js) só se dá uma vez: o "já dado" não se perde.
  [a, b].forEach(function (c) { if (c && typeof c === 'object' && c.premioCompleto === true) junto.premioCompleto = true; });
  return junto;
}

// Junta as áreas "leves" de dois estados (state.despensa, state.visitas, state.lagar, state.camara, state.roxo,
// state.loja, state.reserva e state.colecao) por regras que NUNCA fazem nada descer. Antes só seguiam o estado inteiro
// que ganhava (e os comentários "NÃO se junta na nuvem" em js/state.js ficam desatualizados com isto: aquelas áreas
// juntam-se aqui). Pura: sem relógio nem sorteio; devolve objetos novos, com a mesma forma que defaultState() (a ordem
// das chaves também, para uma junção sem novidades dar o mesmo JSON: ver o teste "mudou" em nuvemTratarLeitura).
// Tipos errados, chaves estranhas e '__proto__' ignoram-se; uma data só vale com o formato AAAA-MM-DD.
//   datas simples (ultimoDia, mesaDia, mesaSadoDia, mesaAzeitaoDia, mesaSesimbraDia, mesaPalmelaDia, mesaAlcacerDia, mesaMontadoDia, assaltoDia, provaDia, brindeDia, visitaDia, arrumouDia): a MAIS RECENTE (null se nenhuma válida)
//   contadores (dias): o MAIOR (inteiro finito >= 0)
//   loja {dia, vendasHoje}: o par do dia mais recente; no mesmo dia, o MAIOR vendasHoje; com um dia null, fica o outro
//   despensa.recebidos e .entregues: por bem, o MAIOR (recebidos menos entregues nunca fica negativo: se cada lado tem
//     entregues <= recebidos, o maior dos recebidos é >= o maior dos entregues); .primeiraTroca: por bem, a data MAIS ANTIGA
//   despensa.hoje {dia, feitas}: o dia mais recente; no mesmo dia, feitas = união (só os true); com um dia null, fica o outro
//   visitas.feitas: por id, a data MAIS RECENTE
//   visitas.hoje {dia, id, feita, bagaceiraDia}: com um null fica o outro; senão o dia mais recente; no mesmo dia e com o mesmo id,
//     feita = true se algum for true e bagaceiraDia = a data mais recente (o copo oferecido à visita, 1 por dia, js/visitas.js,
//     nunca se "desoferece"); no mesmo dia com ids diferentes fica o do "base".
//   encomendas {atual, ultimoDia, cumpridas} (js/encomendas.js): cumpridas = o MAIOR; ultimoDia = o mais recente;
//     atual: se um lado tem mais cumpridas, fica o desse lado (pode ser null: já entregue); com o mesmo número, uma
//     encomenda aceite nunca é apagada (com um null fica a outra) e, com as duas, fica a aceite mais recente (no mesmo dia,
//     a de escalão maior, depois por personagem e historicoInicio: o resultado não depende da ordem dos dois lados).
//     Cada lado passa antes por encomendasNormalizar() (js/state.js): o mal formado conta como null/0.
//   prova {ultimoDia, dias, acertos} (js/prova.js): ultimoDia = o mais recente (uma prova por dia nos dois aparelhos);
//     dias e acertos = o MAIOR. Cada lado passa antes por provaNormalizar() (js/state.js).
//   rima {ultimoDia, dias, acertos, apresentado} (js/rima.js): ultimoDia = o mais recente (uma ronda por dia nos dois aparelhos); dias e acertos =
//     o MAIOR; apresentado = true se algum for true. Cada lado passa antes por rimaNormalizar() (js/state.js).
//   moinho {fechadoEm, dia} (o Moinho de Maré da Mourisca, js/estrada.js): dia = o mais recente (uma recompensa por dia nos dois aparelhos);
//     fechadoEm = o carimbo MAIS ANTIGO que ainda não foi gasto (null se nenhum): um carimbo já gasto numa recompensa não ressuscita. Gasto
//     = anterior às 20:00 UTC do dia da recompensa (a água só se solta 6 horas depois de fechar, por isso o carimbo de uma recompensa
//     do dia D é sempre anterior às 18:00 de Lisboa desse dia; uma comporta fechada depois, num dia seguinte, tem sempre um carimbo
//     posterior às 20:00 UTC do dia D). Cada lado passa antes por moinhoNormalizar() (js/state.js).
const NUVEM_LEVES_AREAS = ['despensa', 'visitas', 'lagar', 'camara', 'roxo', 'loja', 'reserva', 'colecao', 'encomendas', 'prova', 'rima', 'moinho'];

function nuvemLevesData(x) {
  return (typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x)) ? x : null;
}

function nuvemLevesMaisRecente(a, b) {
  const x = nuvemLevesData(a), y = nuvemLevesData(b);
  if (x === null) return y;
  if (y === null) return x;
  return y > x ? y : x;
}

function nuvemLevesMaisAntiga(a, b) {
  const x = nuvemLevesData(a), y = nuvemLevesData(b);
  if (x === null) return y;
  if (y === null) return x;
  return y < x ? y : x;
}

function nuvemLevesInteiro(x) {
  return (typeof x === 'number' && Number.isFinite(x) && Number.isInteger(x) && x >= 0) ? x : 0;
}

function nuvemLevesObjeto(x) {
  return (x && typeof x === 'object' && !Array.isArray(x)) ? x : {};
}

// Junta dois mapas chave -> valor com uma regra por chave; as chaves do 1.º primeiro. Valores inválidos (a regra devolve
// undefined) deixam a chave de fora.
function nuvemLevesMapa(a, b, regra) {
  const x = nuvemLevesObjeto(a), y = nuvemLevesObjeto(b);
  const r = {};
  [x, y].forEach(function (m) {
    Object.keys(m).forEach(function (k) {
      if (k === '__proto__' || Object.prototype.hasOwnProperty.call(r, k)) return;
      const v = regra(Object.prototype.hasOwnProperty.call(x, k) ? x[k] : undefined, Object.prototype.hasOwnProperty.call(y, k) ? y[k] : undefined);
      if (v !== undefined) r[k] = v;
    });
  });
  return r;
}

function nuvemLevesMapaMaior(a, b) {
  return nuvemLevesMapa(a, b, function (p, q) {
    const ok1 = typeof p === 'number' && Number.isFinite(p) && Number.isInteger(p) && p >= 0;
    const ok2 = typeof q === 'number' && Number.isFinite(q) && Number.isInteger(q) && q >= 0;
    if (!ok1 && !ok2) return undefined;
    return Math.max(ok1 ? p : 0, ok2 ? q : 0);
  });
}

function nuvemLevesMapaData(a, b, regraData) {
  return nuvemLevesMapa(a, b, function (p, q) {
    const d = regraData(p, q);
    return d === null ? undefined : d;
  });
}

// Só os true, chaves sem '__proto__'.
function nuvemLevesFeitas(x) {
  const m = nuvemLevesObjeto(x), r = {};
  Object.keys(m).forEach(function (k) { if (k !== '__proto__' && m[k] === true) r[k] = true; });
  return r;
}

function nuvemLevesDespensaHoje(a, b) {
  const x = nuvemLevesObjeto(a), y = nuvemLevesObjeto(b);
  const dx = nuvemLevesData(x.dia), dy = nuvemLevesData(y.dia);
  if (dx === null && dy === null) return { dia: null, feitas: {} };
  if (dy === null) return { dia: dx, feitas: nuvemLevesFeitas(x.feitas) };
  if (dx === null) return { dia: dy, feitas: nuvemLevesFeitas(y.feitas) };
  if (dx > dy) return { dia: dx, feitas: nuvemLevesFeitas(x.feitas) };
  if (dy > dx) return { dia: dy, feitas: nuvemLevesFeitas(y.feitas) };
  return { dia: dx, feitas: nuvemLevesMapa(nuvemLevesFeitas(x.feitas), nuvemLevesFeitas(y.feitas), function () { return true; }) };
}

// Uma visita de hoje válida (dia AAAA-MM-DD e id texto) ou null.
function nuvemLevesVisitaHoje(x) {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return null;
  const dia = nuvemLevesData(x.dia);
  if (dia === null || typeof x.id !== 'string' || x.id === '' || x.id === '__proto__') return null;
  const h = { dia: dia, id: x.id, feita: x.feita === true };
  const b = nuvemLevesData(x.bagaceiraDia);
  if (b !== null) h.bagaceiraDia = b;
  return h;
}

function nuvemLevesVisitasHoje(a, b) {
  const x = nuvemLevesVisitaHoje(a), y = nuvemLevesVisitaHoje(b);
  if (x === null) return y;
  if (y === null) return x;
  if (y.dia > x.dia) return y;
  if (x.dia > y.dia) return x;
  if (x.id !== y.id) return x; // mesmo dia, visitas diferentes: fica a do "base"
  const h = { dia: x.dia, id: x.id, feita: x.feita || y.feita };
  const bag = nuvemLevesMaisRecente(x.bagaceiraDia, y.bagaceiraDia);
  if (bag !== null) h.bagaceiraDia = bag;
  return h;
}

// As encomendas de dois lados (ver as regras acima). Pura; devolve um objeto novo com a forma de defaultState().
function nuvemLevesEncomendas(a, b) {
  const norm = typeof encomendasNormalizar === 'function' ? encomendasNormalizar : function () { return { atual: null, ultimoDia: null, cumpridas: 0 }; };
  const x = norm(a), y = norm(b);
  let atual;
  if (x.cumpridas > y.cumpridas) atual = x.atual;
  else if (y.cumpridas > x.cumpridas) atual = y.atual;
  else if (x.atual === null) atual = y.atual;
  else if (y.atual === null) atual = x.atual;
  else {
    const chave = function (e) { return e.aceiteDia + '|' + e.escalao + '|' + e.personagem + '|' + ('000000000' + e.historicoInicio).slice(-9) + '|' + e.prazoDia; };
    atual = chave(y.atual) > chave(x.atual) ? y.atual : x.atual;
  }
  return {
    atual: atual ? Object.assign({}, atual) : null,
    ultimoDia: nuvemLevesMaisRecente(x.ultimoDia, y.ultimoDia),
    cumpridas: Math.max(x.cumpridas, y.cumpridas)
  };
}

// A prova às cegas de dois lados. Pura; devolve um objeto novo com a forma de defaultState().
function nuvemLevesProva(a, b) {
  const norm = typeof provaNormalizar === 'function' ? provaNormalizar : function () { return { ultimoDia: null, dias: 0, acertos: 0 }; };
  const x = norm(a), y = norm(b);
  return { ultimoDia: nuvemLevesMaisRecente(x.ultimoDia, y.ultimoDia), dias: Math.max(x.dias, y.dias), acertos: Math.max(x.acertos, y.acertos) };
}

// A rima do dia de dois lados (ver as regras acima). Pura; devolve um objeto novo com a forma de defaultState().
function nuvemLevesRima(a, b) {
  const norm = typeof rimaNormalizar === 'function' ? rimaNormalizar : function () { return { ultimoDia: null, dias: 0, acertos: 0, apresentado: false }; };
  const x = norm(a), y = norm(b);
  return { ultimoDia: nuvemLevesMaisRecente(x.ultimoDia, y.ultimoDia), dias: Math.max(x.dias, y.dias), acertos: Math.max(x.acertos, y.acertos), apresentado: x.apresentado || y.apresentado };
}

// O moinho de maré de dois lados (ver as regras acima). Pura; devolve um objeto novo com a forma de defaultState().
function nuvemLevesMoinho(a, b) {
  const norm = typeof moinhoNormalizar === 'function' ? moinhoNormalizar : function () { return { fechadoEm: null, dia: null }; };
  const x = norm(a), y = norm(b);
  const dia = nuvemLevesMaisRecente(x.dia, y.dia);
  let gastoAte = 0;
  if (dia !== null) gastoAte = Date.UTC(Number(dia.slice(0, 4)), Number(dia.slice(5, 7)) - 1, Number(dia.slice(8, 10))) + 20 * 3600000;
  const vivos = [x.fechadoEm, y.fechadoEm].filter(function (c) { return c !== null && c >= gastoAte; });
  return { fechadoEm: vivos.length > 0 ? Math.min.apply(null, vivos) : null, dia: dia };
}

function nuvemJuntarLeves(base, outro) {
  const a = nuvemLevesObjeto(base), b = nuvemLevesObjeto(outro);
  const da = nuvemLevesObjeto(a.despensa), db = nuvemLevesObjeto(b.despensa);
  const va = nuvemLevesObjeto(a.visitas), vb = nuvemLevesObjeto(b.visitas);
  const la = nuvemLevesObjeto(a.lagar), lb = nuvemLevesObjeto(b.lagar);
  const ca = nuvemLevesObjeto(a.camara), cb = nuvemLevesObjeto(b.camara);
  const ra = nuvemLevesObjeto(a.roxo), rb = nuvemLevesObjeto(b.roxo);
  const oa = nuvemLevesObjeto(a.loja), ob = nuvemLevesObjeto(b.loja);
  const sa = nuvemLevesObjeto(a.reserva), sb = nuvemLevesObjeto(b.reserva);
  const ka = nuvemLevesObjeto(a.colecao), kb = nuvemLevesObjeto(b.colecao);

  // Loja: o par do dia mais recente; no mesmo dia, o maior vendasHoje; com um dia null, fica o outro.
  const lojaDa = nuvemLevesData(oa.dia), lojaDb = nuvemLevesData(ob.dia);
  let loja;
  if (lojaDa === null && lojaDb === null) loja = { dia: null, vendasHoje: Math.max(nuvemLevesInteiro(oa.vendasHoje), nuvemLevesInteiro(ob.vendasHoje)) };
  else if (lojaDb === null) loja = { dia: lojaDa, vendasHoje: nuvemLevesInteiro(oa.vendasHoje) };
  else if (lojaDa === null) loja = { dia: lojaDb, vendasHoje: nuvemLevesInteiro(ob.vendasHoje) };
  else if (lojaDa > lojaDb) loja = { dia: lojaDa, vendasHoje: nuvemLevesInteiro(oa.vendasHoje) };
  else if (lojaDb > lojaDa) loja = { dia: lojaDb, vendasHoje: nuvemLevesInteiro(ob.vendasHoje) };
  else loja = { dia: lojaDa, vendasHoje: Math.max(nuvemLevesInteiro(oa.vendasHoje), nuvemLevesInteiro(ob.vendasHoje)) };

  return {
    despensa: {
      recebidos: nuvemLevesMapaMaior(da.recebidos, db.recebidos),
      entregues: nuvemLevesMapaMaior(da.entregues, db.entregues),
      primeiraTroca: nuvemLevesMapaData(da.primeiraTroca, db.primeiraTroca, nuvemLevesMaisAntiga),
      hoje: nuvemLevesDespensaHoje(da.hoje, db.hoje)
    },
    visitas: {
      feitas: nuvemLevesMapaData(va.feitas, vb.feitas, nuvemLevesMaisRecente),
      hoje: nuvemLevesVisitasHoje(va.hoje, vb.hoje)
    },
    lagar: {
      ultimoDia: nuvemLevesMaisRecente(la.ultimoDia, lb.ultimoDia),
      dias: Math.max(nuvemLevesInteiro(la.dias), nuvemLevesInteiro(lb.dias)),
      mesaDia: nuvemLevesMaisRecente(la.mesaDia, lb.mesaDia),
      mesaSadoDia: nuvemLevesMaisRecente(la.mesaSadoDia, lb.mesaSadoDia),
      mesaAzeitaoDia: nuvemLevesMaisRecente(la.mesaAzeitaoDia, lb.mesaAzeitaoDia),
      mesaSesimbraDia: nuvemLevesMaisRecente(la.mesaSesimbraDia, lb.mesaSesimbraDia),
      mesaPalmelaDia: nuvemLevesMaisRecente(la.mesaPalmelaDia, lb.mesaPalmelaDia),
      mesaAlcacerDia: nuvemLevesMaisRecente(la.mesaAlcacerDia, lb.mesaAlcacerDia),
      mesaMontadoDia: nuvemLevesMaisRecente(la.mesaMontadoDia, lb.mesaMontadoDia),
      assaltoDia: nuvemLevesMaisRecente(la.assaltoDia, lb.assaltoDia)
    },
    camara: {
      provaDia: nuvemLevesMaisRecente(ca.provaDia, cb.provaDia),
      dias: Math.max(nuvemLevesInteiro(ca.dias), nuvemLevesInteiro(cb.dias))
    },
    loja: loja,
    roxo: {
      brindeDia: nuvemLevesMaisRecente(ra.brindeDia, rb.brindeDia),
      dias: Math.max(nuvemLevesInteiro(ra.dias), nuvemLevesInteiro(rb.dias))
    },
    reserva: { visitaDia: nuvemLevesMaisRecente(sa.visitaDia, sb.visitaDia) },
    colecao: { arrumouDia: nuvemLevesMaisRecente(ka.arrumouDia, kb.arrumouDia) },
    encomendas: nuvemLevesEncomendas(a.encomendas, b.encomendas),
    prova: nuvemLevesProva(a.prova, b.prova),
    rima: nuvemLevesRima(a.rima, b.rima),
    moinho: nuvemLevesMoinho(a.moinho, b.moinho)
  };
}

// Conquistas ganhas (state.conquistasGanhas, id -> true): junção por UNIÃO. Só contam chaves de texto
// (1 a 64 caracteres, nunca '__proto__') com o valor exatamente true; o resto ignora-se. Devolve sempre
// um objeto novo, com as chaves por ordem (o resultado não depende da ordem dos argumentos).
function nuvemJuntarConquistas(a, b) {
  const ids = {};
  [a, b].forEach(function (m) {
    if (!m || typeof m !== 'object' || Array.isArray(m)) return;
    Object.keys(m).forEach(function (k) {
      if (k.length >= 1 && k.length <= 64 && k !== '__proto__' && m[k] === true) ids[k] = true;
    });
  });
  const r = {};
  Object.keys(ids).sort().forEach(function (k) { r[k] = true; });
  return r;
}

// Leitura da nuvem ao abrir (ver nuvemTratarLeitura() para o que se faz com
// cada estatuto). Só enquanto arranque.respondeu for false: uma leitura bem
// sucedida (ou conta nova sem progresso) é que liberta o envio (nuvemPodeEnviar()).
let _nuvemALer = false;
let _nuvemTimerReleitura = null;
let _nuvemReleiturasFeitas = 0;

function nuvemLerParaSincronizar(confirmandoVazio) {
  if (apagando || arranque.respondeu || _nuvemALer || _nuvemRegravando) return;
  _nuvemALer = true;
  let respondida = false;
  // Sem resposta passados 8 s conta como erro (uma resposta tardia é ignorada:
  // a releitura trata disso).
  const limite = setTimeout(function () {
    if (respondida) return;
    respondida = true;
    _nuvemALer = false;
    arranque.passou8s = true;
    nuvemTratarLeitura(null, 'erro', confirmandoVazio);
  }, NUVEM_ESPERA_LEITURA_MS);

  nuvemLerEstado(function (estadoNuvem, estatus, info) {
    if (respondida) return;
    respondida = true;
    clearTimeout(limite);
    _nuvemALer = false;
    nuvemTratarLeitura(estadoNuvem, estatus, confirmandoVazio, info);
  });
}

// Há progresso a sério guardado NO APARELHO (localStorage)? Só nesse caso se pode
// regravar a nuvem depois das releituras em erro. Não basta o carimbo
// (ultimaGravacaoEm): as gravações de arranque também o põem numa conta nova, e
// um aparelho novo nunca pode regravar um estado vazio por cima da nuvem.
function nuvemTemProgressoNoAparelho() {
  let guardado = null;
  try { guardado = localStorage.getItem(STORAGE_KEY); } catch (e) { guardado = null; }
  if (!guardado) return false;
  return typeof temProgressoExistente === 'function' && temProgressoExistente();
}

// Depois de esgotadas as releituras com a nuvem sempre em 'erro' (nunca 'ok' nem
// 'vazio'): se houver progresso no aparelho, regrava a nuvem a partir dele, com a
// gravação normal (partes primeiro, meta no fim, verificação). Assim uma nuvem
// estragada (ex.: meta a apontar para uma parte que nunca chegou) deixa de ficar
// presa para sempre. Só quando o jogo está seguro (nuvemRelerPodeAplicar());
// senão tenta outra vez daqui a NUVEM_REGRAVAR_ESPERA_MS. Se a gravação for
// confirmada, liberta o envio normal (arranque.respondeu).
let _nuvemRegravando = false;
let _nuvemTimerRegravar = null;
function nuvemRegravarAposErros() {
  if (apagando || arranque.respondeu || arranque.nuvemEstatus !== 'erro' || _nuvemALer || _nuvemTimerLerSeguro || _nuvemRegravando || _nuvemTimerRegravar) return;
  if (_nuvemTimerReleitura || _nuvemReleiturasFeitas < NUVEM_RELEITURAS_ERRO_MS.length) return; // ainda há releituras por fazer
  if (!nuvemTemProgressoNoAparelho()) return; // nada no aparelho: não grava nada
  if (!nuvemRelerPodeAplicar()) {
    _nuvemTimerRegravar = setTimeout(function () {
      _nuvemTimerRegravar = null;
      nuvemRegravarAposErros();
    }, NUVEM_REGRAVAR_ESPERA_MS);
    return;
  }
  _nuvemRegravando = true;
  arranque.adiada = false; // o que estava por enviar vai nesta gravação
  nuvemGuardarEstado(state, function (ok) {
    _nuvemRegravando = false;
    if (!ok) { arranque.adiada = true; return; }
    if (apagando || arranque.respondeu) return;
    arranque.respondeu = true;
    arranque.nuvemErro = false;
    arranque.ganhou = 'local (nuvem regravada)';
    // Uma ação feita durante a regravação ficou por enviar: segue agora, pelo caminho normal.
    if (arranque.adiada) { arranque.adiada = false; nuvemGuardarEstadoComAtraso(state); }
  });
}

function nuvemAgendarReleitura() {
  if (_nuvemTimerReleitura || _nuvemReleiturasFeitas >= NUVEM_RELEITURAS_ERRO_MS.length) return;
  const espera = NUVEM_RELEITURAS_ERRO_MS[_nuvemReleiturasFeitas++];
  _nuvemTimerReleitura = setTimeout(function () {
    _nuvemTimerReleitura = null;
    nuvemLerParaSincronizarQuandoSeguro(false);
  }, espera);
}

// As leituras do arranque DEPOIS da primeira (releituras depois de um erro, a confirmação do vazio e a leitura ao
// voltar a ficar visível) podem trocar o estado do jogo: só correm com o jogo seguro (nuvemRelerPodeAplicar(): sem
// gravação por enviar e num ecrã sem ação a meio). Senão esperam NUVEM_REGRAVAR_ESPERA_MS e tentam outra vez.
let _nuvemTimerLerSeguro = null;
function nuvemLerParaSincronizarQuandoSeguro(confirmandoVazio) {
  if (apagando || arranque.respondeu) return;
  if (_nuvemTimerLerSeguro) { clearTimeout(_nuvemTimerLerSeguro); _nuvemTimerLerSeguro = null; }
  if (nuvemRelerPodeAplicar()) { nuvemLerParaSincronizar(confirmandoVazio); return; }
  _nuvemTimerLerSeguro = setTimeout(function () {
    _nuvemTimerLerSeguro = null;
    nuvemLerParaSincronizarQuandoSeguro(confirmandoVazio);
  }, NUVEM_REGRAVAR_ESPERA_MS);
}

function nuvemTratarLeitura(estadoNuvem, estatus, confirmandoVazio, info) {
  if (apagando) return; // a apagar o progresso: não repor nada
  const apagadoEm = (info && info.apagadoEm) || 0;
  arranque.nuvemEstatus = estatus;

  if (estatus === 'erro') {
    // Erro NÃO é "nuvem vazia": não grava nada, não troca o estado, não liberta
    // o envio. O jogo segue com o local (já gravado no aparelho) e tenta ler outra vez.
    // Só depois de esgotadas as releituras (todas em erro) é que a nuvem pode ser
    // regravada a partir do aparelho (nuvemRegravarAposErros()).
    arranque.nuvemErro = true;
    arranque.ganhou = 'erro (fica o local)';
    nuvemDiagRegistar('erro', estatus);
    nuvemAgendarReleitura();
    nuvemRegravarAposErros();
    return;
  }

  arranque.nuvemErro = false;

  if (estatus === 'vazio') {
    const temProgresso = !!state.ultimaGravacaoEm || (typeof temProgressoExistente === 'function' && temProgressoExistente()) ||
      (typeof saveAntigoCandidato !== 'undefined' && !!saveAntigoCandidato);
    if (!temProgresso) { // conta nova: nada a copiar, sem esperas
      nuvemDiagRegistar('novo', estatus, 0);
      arranque.respondeu = true;
      arranque.ganhou = 'sem nuvem';
      arranque.adiada = false;
      return;
    }
    if (!confirmandoVazio) {
      // Pode ser uma resposta vazia passageira: só copia o local depois de uma
      // 2.ª leitura, uns 10 s depois, a confirmar que continua vazio.
      arranque.nuvemEstatus = 'vazio (a confirmar)';
      arranque.ganhou = 'a confirmar vazio';
      nuvemDiagRegistar(nuvemDiagOrigemDeVazio(), estatus, 0);
      setTimeout(function () { nuvemLerParaSincronizarQuandoSeguro(true); }, NUVEM_CONFIRMAR_VAZIO_MS);
      return;
    }
    arranque.respondeu = true;
    arranque.adiada = false;
    // Save antigo (sem id de conta) desta conta: adota-o e copia-o para a nuvem (ver adotarSaveAntigo(), js/state.js).
    if (!temProgressoExistente() && typeof adotarSaveAntigo === 'function' && adotarSaveAntigo(apagadoEm)) {
      arranque.ganhou = 'save antigo';
      nuvemDiagRegistar('local', estatus, 0);
      nuvemDepoisDeTrocarEstado();
      nuvemGuardarEstado(state);
      return;
    }
    // O save deste aparelho é de antes de o progresso ter sido apagado noutro aparelho: não volta à nuvem.
    if (temProgressoExistente() && nuvemSaveAntesDoApagar(apagadoEm, arranque.localEm)) {
      arranque.ganhou = 'apagado noutro aparelho';
      nuvemDiagRegistar('novo', estatus, 0);
      nuvemDescartarSaveApagado();
      return;
    }
    nuvemDiagRegistar(nuvemDiagOrigemDeVazio(), estatus, 0);
    arranque.ganhou = 'sem nuvem';
    nuvemGuardarEstado(state); // vazio confirmado: copia o local para a nuvem
    return;
  }

  // estatus === 'ok'
  arranque.respondeu = true;

  // O save deste aparelho é de antes de o progresso ter sido apagado noutro aparelho: a nuvem (o que se jogou
  // depois de apagar) fica tal como está, sem lhe juntar nada do save antigo.
  if (nuvemSaveAntesDoApagar(apagadoEm, arranque.localEm)) {
    arranque.ganhou = 'nuvem (local apagado noutro aparelho)';
    nuvemDiagRegistar('nuvem', estatus, estadoNuvem.ultimaGravacaoEm || 0);
    arranque.adiada = false;
    nuvemAdotarSemJuntar(estadoNuvem);
    return;
  }

  // O local conta com o carimbo de ANTES das gravações de arranque, a não ser
  // que o jogador tenha feito uma ação real antes de a nuvem responder: aí o
  // local é mesmo o mais recente.
  const localEm = arranque.acaoReal ? (state.ultimaGravacaoEm || 0) : arranque.localEm;
  const nuvemEm = estadoNuvem.ultimaGravacaoEm || 0;

  // Rede de segurança: a Reputação só sobe (nada a subtrai), por isso uma nuvem
  // com mais Reputação do que o local tem mais progresso, mesmo que o carimbo
  // local seja mais recente.
  const repLocal = Number.isFinite(state.reputacao) ? state.reputacao : 0;
  const repNuvem = Number.isFinite(estadoNuvem.reputacao) ? estadoNuvem.reputacao : 0;
  const nuvemTemMaisReputacao = repNuvem > repLocal;

  if (localEm >= nuvemEm && !nuvemTemMaisReputacao) {
    arranque.ganhou = 'local';
    nuvemDiagRegistar('local', estatus, nuvemEm);
    // Capítulos: o que a nuvem tiver a mais (outro aparelho) entra por união.
    const juntos = nuvemJuntarCapitulos(state.capitulos, estadoNuvem.capitulos);
    const juntoCaderno = nuvemJuntarCaderno(state.caderno, estadoNuvem.caderno);
    // Áreas leves (ver NUVEM_LEVES_AREAS): base = local, outro = nuvem.
    const leves = nuvemJuntarLeves(state, estadoNuvem);
    const conquistasJuntas = nuvemJuntarConquistas(state.conquistasGanhas, estadoNuvem.conquistasGanhas);
    const mudou = JSON.stringify(juntos) !== JSON.stringify(state.capitulos) ||
      JSON.stringify(juntoCaderno) !== JSON.stringify(state.caderno) ||
      NUVEM_LEVES_AREAS.some(function (k) { return JSON.stringify(leves[k]) !== JSON.stringify(state[k]); }) ||
      JSON.stringify(conquistasJuntas) !== JSON.stringify(nuvemJuntarConquistas(state.conquistasGanhas, null));
    if (mudou) {
      state.conquistasGanhas = conquistasJuntas;
      state.capitulos = juntos;
      state.caderno = juntoCaderno;
      NUVEM_LEVES_AREAS.forEach(function (k) { state[k] = leves[k]; });
    }
    const havia = arranque.adiada;
    arranque.adiada = false;
    if (localEm > nuvemEm || mudou || havia) nuvemGuardarEstado(state); // UMA só gravação: alinha a nuvem com o local, que é mais recente
    return;
  }

  // A nuvem tem progresso mais recente (ex: o jogador jogou noutro
  // aparelho) ou mais Reputação: usa-a, guarda-a também no localStorage deste
  // aparelho, e refresca o ecrã atual com os novos valores. O que ficou retido
  // (estado antigo de arranque) nunca é enviado.
  arranque.ganhou = (localEm >= nuvemEm) ? 'nuvem (mais reputação)' : 'nuvem';
  nuvemDiagRegistar('nuvem', estatus, nuvemEm);
  arranque.adiada = false;
  const capitulosLocais = state.capitulos;
  const cadernoLocal = state.caderno;
  const estadoLocalAntes = state;
  state = mergeDeep(defaultState(), estadoNuvem);
  state.conquistasGanhas = nuvemJuntarConquistas(state.conquistasGanhas, estadoLocalAntes.conquistasGanhas);
  state.capitulos = nuvemJuntarCapitulos(capitulosLocais, state.capitulos);
  state.caderno = nuvemJuntarCaderno(cadernoLocal, state.caderno);
  // Áreas leves: base = a nuvem (que acabou de ganhar), outro = o local de antes de a substituir.
  const levesJuntas = nuvemJuntarLeves(state, estadoLocalAntes);
  NUVEM_LEVES_AREAS.forEach(function (k) { state[k] = levesJuntas[k]; });
  localGravarSemRebentar(STORAGE_KEY, JSON.stringify(state));
  // Só agora (progresso local + nuvem já juntos) é que se pode
  // confirmar com segurança se é um jogador antigo — ver
  // avaliarJogadorAntigo() em js/state.js. Sem isto, um veterano num
  // aparelho novo (ou com a memória limpa) só teria o seu progresso de
  // volta neste momento, e sem este novo despiste ficaria trancado como
  // se fosse um jogador novo.
  if (typeof avaliarJogadorAntigo === 'function') avaliarJogadorAntigo();
  if (typeof capitulosAvaliarEmSilencio === 'function') capitulosAvaliarEmSilencio();
  // O que é do dia (objetivos e Ronda do Chizo) volta a ser decidido sobre o
  // estado adotado: se o "dia" dele for de ontem, gera objetivos novos e repõe a ronda.
  if (typeof garantirObjetivosDoDia === 'function') garantirObjetivosDoDia();
  nuvemAtualizarEcraAposSync();
  nuvemRefazerQuinta();
}

// «APAGAR» NOUTRO APARELHO. O «Apagar» deixa na nuvem a marca NUVEM_CHAVE_APAGADO (hora do apagar). Um save
// local gravado ANTES dessa hora é progresso que o jogador mandou apagar: não volta à nuvem nem se junta ao que
// lá está. Um save gravado DEPOIS (progresso novo) conta como sempre.
function nuvemSaveAntesDoApagar(apagadoEm, localEm) {
  return apagadoEm > 0 && (localEm || 0) < apagadoEm;
}

// Depois de trocar o estado do jogo: refaz o que depende dele (como quando a nuvem ganha).
function nuvemDepoisDeTrocarEstado() {
  if (typeof avaliarJogadorAntigo === 'function') avaliarJogadorAntigo();
  if (typeof capitulosAvaliarEmSilencio === 'function') capitulosAvaliarEmSilencio();
  if (typeof garantirObjetivosDoDia === 'function') garantirObjetivosDoDia();
  nuvemAtualizarEcraAposSync();
  nuvemRefazerQuinta();
}

// O save local é de antes do «Apagar» e a nuvem está vazia: o aparelho fica como depois de apagar.
function nuvemDescartarSaveApagado() {
  state = defaultState();
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* sem acesso: fica só em memória */ }
  nuvemDepoisDeTrocarEstado();
}

// O save local é de antes do «Apagar» e a nuvem tem progresso novo: fica o da nuvem, sem juntar nada do local.
function nuvemAdotarSemJuntar(estadoNuvem) {
  state = mergeDeep(defaultState(), estadoNuvem);
  localGravarSemRebentar(STORAGE_KEY, JSON.stringify(state));
  nuvemDepoisDeTrocarEstado();
}

function nuvemSincronizarAoAbrir() {
  if (!nuvemStorage()) { // fora do Telegram (e sem ?nuvem=teste): só localStorage, como já era
    nuvemDiagRegistar('sem nuvem', null);
    arranque.respondeu = true;
    arranque.ganhou = 'sem nuvem';
    // Sem nuvem (ex.: Telegram antigo) com o save antigo desta conta: adota-o (ver adotarSaveAntigo(), js/state.js).
    if (!temProgressoExistente() && typeof adotarSaveAntigo === 'function' && adotarSaveAntigo(0)) arranque.ganhou = 'save antigo';
    return;
  }

  // Ao voltar a ficar visível, se a leitura falhou, tenta outra vez já.
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'visible' || arranque.respondeu || !arranque.nuvemErro) return;
    if (_nuvemTimerReleitura) { clearTimeout(_nuvemTimerReleitura); _nuvemTimerReleitura = null; }
    nuvemLerParaSincronizarQuandoSeguro(false);
  });

  nuvemLerParaSincronizar(false);
}

// Se o ecrã ativo for a Quinta, refaz os cartões que dependem do estado
// (nível, capítulo, objetivos, resumo) e o pedido da Ronda do Chizo, que
// pode ter sido mostrado com o estado antigo.
function nuvemRefazerQuinta() {
  const ativo = document.querySelector('.screen.active');
  if (!ativo || ativo.id !== 'screen-quinta') return;
  if (typeof atualizarCartaoNivelQuinta === 'function') atualizarCartaoNivelQuinta();
  if (typeof atualizarCapituloQuinta === 'function') atualizarCapituloQuinta();
  if (typeof atualizarCartaoObjetivosQuinta === 'function') atualizarCartaoObjetivosQuinta();
  if (typeof atualizarResumoQuinta === 'function') atualizarResumoQuinta();
  if (typeof rondaChizoEsconderCartao === 'function') {
    const cartao = document.getElementById('app-pedido');
    if (cartao && !cartao.hidden) {
      rondaChizoEsconderCartao();
      if (typeof mostrarFalas === 'function') mostrarFalas([]); // tira o balão do pedido velho
    }
    const balao = document.getElementById('app-dialogue');
    if (balao && balao.hidden && typeof rondaChizoAvaliar === 'function') rondaChizoAvaliar();
  }
}

// -----------------------------------------------------------------
// APAGAR O PROGRESSO (botão do Perfil, ver js/perfil.js)
// -----------------------------------------------------------------

const NUVEM_LIMITE_APAGAR_MS = 8000; // tempo máximo de cada chamada à nuvem ao apagar
const NUVEM_PREFIXO_APAGAR = 'yc_state_'; // apanha o meta e todas as partes (também as órfãs)

// Cancela a gravação na nuvem que estiver agendada (o temporizador de
// 800 ms). A bandeira "apagando" é ligada por quem chama.
function nuvemCancelarGravacaoPendente() {
  if (_nuvemTimerGravacao) clearTimeout(_nuvemTimerGravacao);
  _nuvemTimerGravacao = null;
  _nuvemEstadoPendente = null;
}

// Nuvem a usar ao apagar: a de teste/erro (se pedido no endereço), ou a
// do Telegram se existir e for da versão 6.9 ou mais recente (a primeira
// com getKeys/removeItems). Sem nuvem devolve null.
function nuvemStorageParaApagar() {
  const s = nuvemStorage();
  if (!s) return null;
  if (nuvemModoTeste() || nuvemModoErro()) return s;
  if (typeof tg.isVersionAtLeast === 'function' && tg.isVersionAtLeast('6.9')) return s;
  return null;
}

// Chama fn(cb) e garante UMA só resposta a cb(erro, resultado): se o
// Telegram não responder dentro do limite, responde com erro.
function nuvemComLimite(fn, cb) {
  let respondeu = false;
  const timer = setTimeout(function () {
    if (respondeu) return;
    respondeu = true;
    cb(new Error('tempo esgotado'));
  }, NUVEM_LIMITE_APAGAR_MS);
  try {
    fn(function (erro, resultado) {
      if (respondeu) return;
      respondeu = true;
      clearTimeout(timer);
      cb(erro, resultado);
    });
  } catch (e) {
    if (respondeu) return;
    respondeu = true;
    clearTimeout(timer);
    cb(e);
  }
}

// Apaga da nuvem todas as chaves "yc_state_*". callback(true) se correu
// bem (ou se não há nuvem); callback(false) se deu erro ou não respondeu.
function nuvemApagarTudo(callback) {
  const storage = nuvemStorageParaApagar();
  if (!storage) { callback(true); return; }

  // Depois de apagar, deixa a marca com a hora (ver NUVEM_CHAVE_APAGADO): outro aparelho com um save mais antigo
  // não o devolve à nuvem. Se a marca não ficar gravada, conta como falha (o jogador pode tentar outra vez).
  function marcar() {
    nuvemComLimite(function (cb) { storage.setItem(NUVEM_CHAVE_APAGADO, String(Date.now()), cb); }, function (erroMarca) {
      callback(!erroMarca);
    });
  }
  nuvemComLimite(function (cb) { storage.getKeys(cb); }, function (erroChaves, chaves) {
    if (erroChaves || !Array.isArray(chaves)) { callback(false); return; }
    const aApagar = chaves.filter(function (c) { return String(c).indexOf(NUVEM_PREFIXO_APAGAR) === 0; });
    if (aApagar.length === 0) { marcar(); return; }

    nuvemComLimite(function (cb) { storage.removeItems(aApagar, cb); }, function (erroApagar) {
      if (erroApagar) { callback(false); return; }
      marcar();
    });
  });
}

// -----------------------------------------------------------------
// RELER A NUVEM AO VOLTAR À APP (passo B de "progresso entre aparelhos")
//
// Quem joga em dois aparelhos pode deixar a app aberta e escondida num deles
// durante horas: o progresso feito no outro só aparecia ao reabrir de raiz.
// Agora, quando a app volta a ficar visível depois de pelo menos 2 min
// escondida (e a última releitura foi há pelo menos 2 min), lê-se a nuvem
// outra vez e decide-se com as MESMAS regras da abertura (nuvemTratarLeitura).
// Só acrescenta código: o fluxo de abertura acima não foi tocado.
//
// Só age com a leitura 'ok'. Com 'erro' ou 'vazio' não faz nada (não grava,
// não marca erro, não agenda nada). Nunca troca o estado a meio de uma
// ação: com um minijogo/ecrã com estado em memória ativo, ou com uma
// gravação por enviar/a decorrer, adia-se para a volta seguinte.
// -----------------------------------------------------------------

const NUVEM_RELER_ESCONDIDA_MS = 120000; // a app tem de ter estado escondida pelo menos 2 min
const NUVEM_RELER_ENTRE_MS = 120000;     // e a última releitura tem de ter sido há pelo menos 2 min
const NUVEM_GRAVACAO_MAX_MS = 30000;     // uma gravação sem resposta há mais de 30 s deixa de contar como "a decorrer"
// Ecrãs em que trocar o estado é seguro: não guardam estado de uma ação em
// variáveis (nuvemAtualizarEcraAposSync() refresca-os, ou lêem sempre do
// estado). Todos os outros (vinha, proteger, garrafa, engarrafar, lagar,
// camara, roxo, estrada, colecao, explorar, festa, garrafas,
// conquistas, lingua) guardam resultados/relógios/rondas em memória e adiam.
const NUVEM_RELER_ECRAS_SEGUROS = ['home', 'quinta', 'perfil', 'enciclopedia', 'caderno'];

// Gravações em curso: mede-se por fora, sem mexer em nuvemGuardarEstado()
// (a original corre inteira por dentro deste invólucro, com os mesmos argumentos).
let _nuvemGravacoesEmCurso = 0;
let _nuvemGravacaoDesde = 0;
const _nuvemGuardarEstadoOriginal = nuvemGuardarEstado;
nuvemGuardarEstado = function (s, callback) {
  _nuvemGravacoesEmCurso += 1;
  _nuvemGravacaoDesde = Date.now();
  let contada = true;
  function fim() { if (contada) { contada = false; _nuvemGravacoesEmCurso = Math.max(0, _nuvemGravacoesEmCurso - 1); } }
  try {
    return _nuvemGuardarEstadoOriginal(s, function (ok) {
      fim();
      if (callback) callback(ok);
    });
  } catch (e) {
    fim();
    throw e;
  }
};

function nuvemGravacaoEmCurso() {
  if (_nuvemGravacoesEmCurso <= 0) return false;
  const dt = Date.now() - _nuvemGravacaoDesde;
  return !(dt >= NUVEM_GRAVACAO_MAX_MS); // sem resposta há muito: não bloqueia para sempre
}

let _nuvemEscondidaDesde = null;
let _nuvemUltimaReleitura = Date.now(); // a leitura da abertura conta como a última
let _nuvemRelerEmCurso = false;
let _nuvemRelerAdiada = false; // a última volta não pôde ler/aplicar: a próxima dispensa os 2 min escondida
let _nuvemRelerVoltas = 0;     // sobe de cada vez que a app esconde: uma resposta de uma volta anterior ignora-se

function nuvemEcraSeguroParaReler() {
  const ativo = document.querySelector('.screen.active');
  if (!ativo) return true;
  return NUVEM_RELER_ECRAS_SEGUROS.indexOf(String(ativo.id).replace(/^screen-/, '')) !== -1;
}

function nuvemRelerPodeAplicar() {
  return !_nuvemTimerGravacao && !_nuvemEstadoPendente && !nuvemGravacaoEmCurso() && nuvemEcraSeguroParaReler();
}

function nuvemRelerAoVoltar() {
  const desde = _nuvemEscondidaDesde;
  _nuvemEscondidaDesde = null;
  if (apagando || !arranque.respondeu || _nuvemALer || _nuvemRelerEmCurso || !nuvemStorage()) return;
  const agora = Date.now();
  const escondidaChega = _nuvemRelerAdiada || (desde !== null && agora - desde >= NUVEM_RELER_ESCONDIDA_MS);
  if (!escondidaChega) return;
  const desdeUltima = agora - _nuvemUltimaReleitura;
  if (desdeUltima >= 0 && desdeUltima < NUVEM_RELER_ENTRE_MS) return;
  if (_nuvemTimerGravacao || _nuvemEstadoPendente || nuvemGravacaoEmCurso()) {
    nuvemGravarJa(); // o que estiver por enviar vai primeiro; lê-se na volta seguinte
    _nuvemRelerAdiada = true;
    return;
  }
  nuvemReler();
}

function nuvemReler() {
  if (apagando || !arranque.respondeu || _nuvemALer || _nuvemRelerEmCurso) return;
  const volta = _nuvemRelerVoltas;
  _nuvemRelerEmCurso = true;
  let respondida = false;
  const limite = setTimeout(function () { // sem resposta: desiste (uma resposta tardia ignora-se)
    if (respondida) return;
    respondida = true;
    _nuvemRelerEmCurso = false;
    _nuvemUltimaReleitura = Date.now();
  }, NUVEM_ESPERA_LEITURA_MS);

  nuvemLerEstado(function (estadoNuvem, estatus, info) {
    if (respondida) return;
    respondida = true;
    clearTimeout(limite);
    _nuvemRelerEmCurso = false;
    if (apagando || volta !== _nuvemRelerVoltas || document.visibilityState === 'hidden') return;
    const apagadoEm = (info && info.apagadoEm) || 0;
    // Nuvem vazia porque o progresso foi apagado noutro aparelho DEPOIS da última gravação deste: este aparelho
    // fica também apagado (senão a próxima gravação devolvia o progresso apagado à nuvem).
    if (estatus === 'vazio' && temProgressoExistente() && nuvemSaveAntesDoApagar(apagadoEm, state.ultimaGravacaoEm)) {
      if (!nuvemRelerPodeAplicar()) { _nuvemRelerAdiada = true; return; }
      nuvemDescartarSaveApagado();
      _nuvemUltimaReleitura = Date.now();
      _nuvemRelerAdiada = false;
      return;
    }
    if (estatus !== 'ok' || !estadoNuvem || typeof estadoNuvem !== 'object') {
      _nuvemUltimaReleitura = Date.now(); // 'erro' ou 'vazio': nada muda, nada se grava; só não repete já
      return;
    }
    if (!nuvemRelerPodeAplicar()) { _nuvemRelerAdiada = true; return; } // gravação por enviar ou ecrã a meio de uma ação
    try {
      if (nuvemSaveAntesDoApagar(apagadoEm, state.ultimaGravacaoEm)) nuvemAdotarSemJuntar(estadoNuvem);
      else nuvemAplicarReleitura(estadoNuvem);
    } catch (e) {
      if (typeof console !== 'undefined' && console.warn) console.warn('Nuvem: a releitura falhou.');
    }
    _nuvemUltimaReleitura = Date.now();
    _nuvemRelerAdiada = false;
  });
}

// Mesmas regras de nuvemTratarLeitura() para um estatuto 'ok' (sem o
// arranque: o local conta com o carimbo atual).
function nuvemAplicarReleitura(estadoNuvem) {
  const localEm = state.ultimaGravacaoEm || 0;
  const nuvemEm = estadoNuvem.ultimaGravacaoEm || 0;
  const repLocal = Number.isFinite(state.reputacao) ? state.reputacao : 0;
  const repNuvem = Number.isFinite(estadoNuvem.reputacao) ? estadoNuvem.reputacao : 0;
  const nuvemTemMaisReputacao = repNuvem > repLocal;

  if (localEm >= nuvemEm && !nuvemTemMaisReputacao) {
    const juntos = nuvemJuntarCapitulos(state.capitulos, estadoNuvem.capitulos);
    const juntoCaderno = nuvemJuntarCaderno(state.caderno, estadoNuvem.caderno);
    const leves = nuvemJuntarLeves(state, estadoNuvem);
    const conquistasJuntas = nuvemJuntarConquistas(state.conquistasGanhas, estadoNuvem.conquistasGanhas);
    const mudou = JSON.stringify(juntos) !== JSON.stringify(state.capitulos) ||
      JSON.stringify(juntoCaderno) !== JSON.stringify(state.caderno) ||
      NUVEM_LEVES_AREAS.some(function (k) { return JSON.stringify(leves[k]) !== JSON.stringify(state[k]); }) ||
      JSON.stringify(conquistasJuntas) !== JSON.stringify(nuvemJuntarConquistas(state.conquistasGanhas, null));
    if (mudou) {
      state.conquistasGanhas = conquistasJuntas;
      state.capitulos = juntos;
      state.caderno = juntoCaderno;
      NUVEM_LEVES_AREAS.forEach(function (k) { state[k] = leves[k]; });
    }
    if (localEm > nuvemEm || mudou) nuvemGuardarEstado(state); // alinha a nuvem com o local
    return;
  }

  // A nuvem tem progresso mais recente (ou mais Reputação): adota-a, junta o que
  // o local tinha a mais, guarda no localStorage e refresca o ecrã.
  const capitulosLocais = state.capitulos;
  const cadernoLocal = state.caderno;
  const estadoLocalAntes = state;
  state = mergeDeep(defaultState(), estadoNuvem);
  state.conquistasGanhas = nuvemJuntarConquistas(state.conquistasGanhas, estadoLocalAntes.conquistasGanhas);
  state.capitulos = nuvemJuntarCapitulos(capitulosLocais, state.capitulos);
  state.caderno = nuvemJuntarCaderno(cadernoLocal, state.caderno);
  const levesJuntas = nuvemJuntarLeves(state, estadoLocalAntes);
  NUVEM_LEVES_AREAS.forEach(function (k) { state[k] = levesJuntas[k]; });
  localGravarSemRebentar(STORAGE_KEY, JSON.stringify(state));
  if (typeof avaliarJogadorAntigo === 'function') avaliarJogadorAntigo();
  if (typeof capitulosAvaliarEmSilencio === 'function') capitulosAvaliarEmSilencio();
  if (typeof garantirObjetivosDoDia === 'function') garantirObjetivosDoDia();
  nuvemAtualizarEcraAposSync();
  nuvemRefazerQuinta();
}

document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === 'hidden') {
    _nuvemEscondidaDesde = Date.now();
    _nuvemRelerVoltas += 1;
  } else if (document.visibilityState === 'visible') {
    nuvemRelerAoVoltar();
  }
});

nuvemSincronizarAoAbrir();
