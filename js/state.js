// ---------------------------------------------------------------------
// ESTADO DO JOGO (persistido em localStorage; uma chave por utilizador do Telegram, ver STORAGE_KEY)
//
// NOTA / FUTURO: neste momento todo o progresso (Uvas, Gotas, Reputação,
// Garrafas, Conhecimento, estado da Vinha, Enciclopédia, etc.) é
// guardado no localStorage do browser do jogador e, dentro do Telegram,
// também numa segunda cópia na nuvem do Telegram (js/nuvem.js). Se um dia existir
// um backend/API próprio, as funções loadState() e saveState() abaixo
// devem passar a fazer GET/POST a essa API (ex.: fetch('/api/estado'))
// em vez de ler/escrever no localStorage, para que o progresso fique
// guardado no servidor e seja possível mostrar um ranking partilhado
// entre todos os jogadores.
// ---------------------------------------------------------------------

// Ligação ao Telegram — criada aqui (o primeiro ficheiro a carregar)
// para que js/nuvem.js a possa usar já. tg.ready()/tg.expand() continuam
// a ser chamados em js/main.js, como antes.
// Se o script do Telegram não carregar (sem rede, bloqueado, aberto fora do
// Telegram sem ele), ou se existir window.Telegram sem WebApp, usa-se um
// objeto de reserva com tudo o que o jogo chama, que não faz nada e nunca
// rebenta: o jogo abre na mesma, só com o localStorage. Não tem CloudStorage
// nem initDataUnsafe.user, por isso a nuvem fica «sem nuvem» (nuvemStorage()
// em js/nuvem.js) e a chave do save é a de sempre (chaveDoSaveLocal() abaixo).
function tgDeReserva() {
  const nada = function () {};
  return {
    initData: '',
    initDataUnsafe: {},
    platform: 'unknown',
    version: '0',
    colorScheme: 'light',
    themeParams: {},
    isVersionAtLeast: function () { return false; },
    ready: nada,
    expand: nada,
    close: nada,
    disableVerticalSwipes: nada,
    openTelegramLink: nada,
    showAlert: function (mensagem, callback) {
      try { window.alert(String(mensagem)); } catch (e) { /* sem alert: não mostra nada */ }
      if (typeof callback === 'function') callback();
    },
    showConfirm: function (mensagem, callback) {
      let resposta = false;
      try { resposta = !!window.confirm(String(mensagem)); } catch (e) { resposta = false; }
      if (typeof callback === 'function') callback(resposta);
    },
    onEvent: nada,
    offEvent: nada,
    HapticFeedback: { impactOccurred: nada, notificationOccurred: nada, selectionChanged: nada },
    BackButton: { isVisible: false, show: nada, hide: nada, onClick: nada, offClick: nada }
  };
}
const tg = (window.Telegram && window.Telegram.WebApp) || tgDeReserva();

// Parâmetros de TESTE no endereço (?dias=, ?festa=, ?tempo=, ?visita=, ?estacao=, ?nuvem=, ...): só valem a correr em
// localhost / 127.0.0.1 (o servidor de testes). No site real (yoshicat.app) são ignorados: quem lá abrir um endereço
// com eles joga como se não estivessem lá. Nos testes em Node (vm) o "location" falso não tem hostname (um browser tem
// sempre um texto, mesmo vazio): conta como ambiente de teste.
function enderecoDeTeste() {
  try {
    const h = location.hostname;
    if (typeof h !== 'string') return true;
    return h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || h === '::1';
  } catch (e) { return false; }
}

// Os parâmetros de teste do endereço (URLSearchParams), ou nenhum fora de localhost (ver enderecoDeTeste()).
function parametrosDeTeste() {
  try { return new URLSearchParams(enderecoDeTeste() ? location.search : ''); } catch (e) { return new URLSearchParams(''); }
}

// Chave do save local. No Telegram, o localStorage é do telemóvel e não da conta:
// duas contas no mesmo aparelho partilhavam o mesmo save (e a conta nova copiava-o
// para a nuvem dela). Por isso, quando há o id do utilizador do Telegram (inteiro
// maior que 0), cada conta tem a sua chave: 'yoshicat_quinta_state_v2_u<ID>'.
// Sem id (fora do Telegram, ou sem "user") fica a chave de sempre. O save da chave
// de sempre nunca é apagado nem reescrito, e só é copiado para a chave de uma conta
// nas condições de saveAntigoParaEstaConta() (abaixo): fora disso, uma conta com chave
// própria vazia arranca do estado por omissão e quem decide o resto é a sincronização
// com a nuvem dessa conta (nuvemSincronizarAoAbrir() em js/nuvem.js).
// Escolhe-se aqui, antes de loadState(); o script do Telegram carrega antes deste.
const STORAGE_KEY_BASE = 'yoshicat_quinta_state_v2';
function chaveDoSaveLocal() {
  const utilizador = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
  const id = utilizador && utilizador.id;
  return (typeof id === 'number' && Number.isSafeInteger(id) && id > 0) ? STORAGE_KEY_BASE + '_u' + id : STORAGE_KEY_BASE;
}
const STORAGE_KEY = chaveDoSaveLocal();

// SAVE ANTIGO (chave de sempre, sem id de conta). Quem jogava antes de haver uma chave por conta tem o
// progresso na chave de sempre; ao passar a ter id, a conta abria com a chave nova vazia e, se a nuvem dela
// também estivesse vazia, parecia ter perdido tudo. Para não perder sem misturar contas, o save antigo só é
// ADOTADO (copiado para a chave desta conta; o original fica como está) quando não há dúvida razoável:
//   - esta conta ainda não tem save neste aparelho e nenhuma outra conta jogou aqui (nenhuma chave _u<ID>);
//   - ninguém o adotou antes (marca SAVE_ANTIGO_DONO_KEY: só uma conta, uma vez);
//   - a nuvem desta conta está vazia (ou não há nuvem) e o save antigo tem progresso a sério.
// A decisão final (com a nuvem) é em js/nuvem.js; aqui só se vê, ANTES de qualquer gravação, se há candidato.
const SAVE_ANTIGO_DONO_KEY = STORAGE_KEY_BASE + '_dono';
function saveAntigoParaEstaConta() {
  if (STORAGE_KEY === STORAGE_KEY_BASE) return null;
  try {
    if (localStorage.getItem(STORAGE_KEY) !== null || localStorage.getItem(SAVE_ANTIGO_DONO_KEY) !== null) return null;
    const texto = localStorage.getItem(STORAGE_KEY_BASE);
    if (!texto) return null;
    // Sem forma de ver as outras chaves, não se arrisca.
    if (typeof localStorage.key !== 'function' || typeof localStorage.length !== 'number') return null;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (typeof k === 'string' && k.indexOf(STORAGE_KEY_BASE + '_u') === 0) return null; // outra conta já jogou aqui
    }
    const antigo = JSON.parse(texto);
    return (antigo && typeof antigo === 'object' && !Array.isArray(antigo)) ? antigo : null;
  } catch (e) {
    return null;
  }
}
let saveAntigoCandidato = saveAntigoParaEstaConta();

// Ligada enquanto o Perfil está a apagar o progresso (ver perfilApagarTudo()
// em js/perfil.js): com isto a true, saveState() e a nuvem não gravam nada.
let apagando = false;

function defaultState() {
  return {
    uvas: 0,
    gotas: 0,
    reputacao: 0,
    garrafas: 0,
    conhecimento: 0,
    lang: 'pt',
    // Interruptor "Vibração" no Perfil (ver js/perfil.js) — ligado por
    // omissão. Só controla se vibrar() (js/main.js) chega a chamar o
    // HapticFeedback do Telegram; fora do Telegram não tem efeito nenhum.
    vibracao: true,
    // Interruptor "Som" no Perfil (ver js/perfil.js e js/som.js) — ligado
    // por omissão, tal como a Vibração. Só controla os efeitos sonoros
    // (nunca música); se estiver desligado, js/som.js não toca nada.
    som: true,
    ultimaGarrafaData: null,
    // Data/hora (Date.now()) da última vez que o progresso foi gravado
    // neste aparelho — usada por js/nuvem.js para saber se o localStorage
    // ou o CloudStorage do Telegram têm a versão mais recente.
    ultimaGravacaoEm: 0,
    // Conquistas (e a medalha «Guardião», id 'guardiao') já ganhas: id -> true.
    // Depois de ganha, uma conquista nunca desaparece, mesmo que se acrescente
    // conteúdo que a faça deixar de estar cumprida (ver conquistasRegistarGanhas()
    // em js/conquistas.js). Junta-se entre aparelhos por união (js/nuvem.js).
    conquistasGanhas: {},
    encyclopedia: {
      unlocked: []
    },
    vinha: {
      fase: 'preparar', // preparar -> preparada -> crescendo -> pronta -> (colher) -> preparar
      pontosCuidado: 0,
      residuos: 0,
      adubo: 0,
      cooldowns: {},
      // Poda (ver REGRAS_PODA em js/vinha.js): invernoPodado guarda o
      // id do último inverno em que já se podou (ex: "2026-2027"), e
      // bonusPoda fica true até ser gasto na próxima vindima.
      invernoPodado: null,
      bonusPoda: false,
      // "Primeiros passos" (ver premiarPrimeiroPasso() em js/vinha.js):
      // cada ação da Vinha só dá o prémio de estreia uma vez, para
      // sempre — ex.: { cavar: true, regar: true, ... }.
      primeirosPassos: {}
    },
    // Capítulo da Adega (ver js/garrafa.js). Tudo novo, só acrescentado
    // ao estado — nenhum campo antigo (uvas, gotas, garrafas,
    // reputacao, ultimaGarrafaData, ...) foi tocado ou renomeado.
    adega: {
      bagaco: 0,
      aguardente: 0,      // aguardente VÍNICA (a do Fortificar e da jeropiga); "Destilar vinho" em js/alambique.js
      bagaceira: 0,       // aguardente de bagaço; "Destilar bagaço" em js/alambique.js (reparada em memória, não se junta na nuvem)
      cooldowns: {},
      lote: null,       // { iniciadoEm: <timestamp> } enquanto um lote descansa na Cave, ou null
      historico: []     // uma entrada por garrafa: { data, estacao, diasDescanso }
    },
    // Tempo real de Setúbal (ver js/tempo.js). Guarda só o dia local
    // (ex: "2026-01-15") em que cada tarefa/efeito ligado ao tempo já
    // aconteceu, para as tarefas extra ficarem "uma vez por dia".
    tempo: {
      chuvaRegouDia: null,
      estacasDia: null,
      frioDia: null,
      // Arco-íris na Quinta (sol depois de chuva): dia local da última vez. null = nunca.
      arcoirisDia: null,
      // Vigiar a vinha (ver js/vigiar.js): dia local da última vigia e quantos dias diferentes já vigiou (só sobe).
      // NÃO se juntam na nuvem: como o resto de state.tempo, seguem o estado inteiro que ganhar.
      vigiarDia: null,
      vigiarDias: 0
    },
    // Festas (ver js/festas.js). tarefasDia guarda, por "idDaFesta_tarefa"
    // (ex: "saomartinho_castanhas"), o dia local em que essa tarefa já foi
    // feita — assim uma festa nova só precisa de ser acrescentada à lista
    // FESTAS_CONFIG, sem mexer aqui.
    festas: {
      tarefasDia: {}
    },
    // Limite diário de vitórias com prémio no Proteger (ver js/proteger.js
    // e diaLisboaDeHoje() em js/tempo.js — usa sempre o dia em Lisboa,
    // independente do fuso do jogador).
    proteger: {
      diaVitoriasLisboa: null,
      vitoriasComPremioHoje: 0,
      // Isco do Proteger (ver js/proteger.js e iscoDoDia() em js/assaltos.js): null
      // ou { dia: 'AAAA-MM-DD' de Lisboa, indice: 0 ou 1 (índice da pista), alvo: o
      // alvo fixado, ou null se o jogador recusou o isco }.
      isco: null
    },
    // Níveis da Quinta (ver js/niveis.js), calculados a partir da
    // Reputação total. nivelMostrado: null significa "ainda por decidir" —
    // a primeira vez que o jogo corre (mesmo para quem já tinha
    // progresso), calcula-se o nível real e guarda-se aqui sem mostrar
    // nenhum balão, para nunca "spammar" subidas de nível antigas.
    // garrafasAoNivel6: nota invisível — quantas garrafas já havia em
    // state.adega.historico quando se chegou ao nível 6 (null até lá; escreve-se
    // uma só vez, ver carimbarGarrafasAoNivel6() em js/niveis.js). Fica aqui e
    // não em state.capitulos (a nuvem reescreve essa parte com chaves fixas).
    niveis: {
      nivelMostrado: null,
      garrafasAoNivel6: null
    },
    // Objetivos diários "Hoje na Quinta" (ver js/objetivos.js). dia usa
    // sempre o dia em Lisboa. selosTotal nunca desce, mesmo que um dia
    // fique incompleto.
    objetivos: {
      dia: null,
      lista: [],
      bonusDiaDado: false,
      selosTotal: 0,
      // Ronda do Chizo (ver js/ronda.js): faz parte do estado do dia, por isso
      // é reposta com os objetivos à meia-noite de Lisboa. feitas: rondas já
      // concluídas hoje (0 a 2); saidaEm/fimEm: timestamps enquanto o Chizo
      // está em ronda, senão null; ultimoFimEm: fim da última ronda concluída.
      ronda: { feitas: 0, saidaEm: null, fimEm: null, ultimoFimEm: null }
    },
    // Áreas por nível (ver js/niveis.js). jogadorAntigo: null = ainda por
    // decidir; vira true/false na primeira vez que corre este código (ver
    // avaliarJogadorAntigo() abaixo) e, uma vez true, nunca mais volta a
    // false — um jogador antigo nunca perde acesso ao que já tinha.
    // introMostrada impede repetir a história de abertura (só jogador novo).
    acesso: {
      jogadorAntigo: null,
      introMostrada: false
    },
    // Capítulos da Quinta (ver js/capitulos.js). concluidos: { idDoCapitulo:
    // true } — só sobe, nunca desce. iniciado: false até à primeira
    // avaliação (ver capitulosAvaliarEmSilencio()), que marca em silêncio o
    // que já estiver cumprido. celebrados: { idDoCapitulo: true } — capítulos
    // cujo balão de conclusão já foi mostrado (ou que já estavam cumpridos
    // na migração); só sobe, nunca desce. celebradosMigrado: true depois de
    // a migração única ter marcado o que já estava cumprido como celebrado.
    capitulos: {
      iniciado: false,
      concluidos: {},
      celebrados: {},
      celebradosMigrado: false
    },
    // Caderno dos Fygmos (ver js/caderno.js): páginas ganhas, idPagina ->
    // 'AAAA-MM-DD' (dia em Lisboa em que se ganhou). A nuvem junta-as por união. premioCompleto: só existe (true)
    // depois de dado o prémio único das 15 páginas; sem o campo conta como "ainda não dado" (a nuvem também o junta).
    caderno: {
      paginas: {}
    },
    // Visitas à Quinta (ver js/visitas.js). feitas: { idVisita: 'AAAA-MM-DD' } (dia em
    // Lisboa da última vez que se fez); hoje: { dia, id, feita } com a visita escolhida
    // para o dia, ou null. NÃO se junta na nuvem: segue o estado inteiro que ganhar,
    // junto da Reputação (ver nuvemTratarLeitura() em js/nuvem.js).
    visitas: {
      feitas: {},
      hoje: null
    },
    // Despensa da Estrada (Nível 7, ver js/despensa.js; usada pela Estrada, pelo Lagar, pela oferta às visitas e pelo capítulo 7). recebidos:
    // quantas unidades de cada bem já recebeu (só sobe). entregues: quantas unidades de cada
    // bem já entregou (só sobe; o que tem agora é recebidos menos entregues). primeiraTroca: para cada bem, o dia
    // (Lisboa, 'AAAA-MM-DD') da 1.ª troca. hoje: o dia (Lisboa) e os vizinhos com quem já
    // trocou nesse dia, { dia, feitas: { idVizinho: true } }. NÃO se junta na nuvem: segue o
    // estado inteiro que ganhar, como state.visitas.
    despensa: {
      recebidos: {},
      entregues: {},
      primeiraTroca: {},
      hoje: { dia: null, feitas: {} }
    },
    // O Lagar (Nível 8, ver js/lagar.js). ultimoDia: último dia (Lisboa, 'AAAA-MM-DD') em que
    // pisou as uvas (null = nunca). dias: em quantos dias diferentes já pisou (só sobe; o capítulo 8
    // lê-o). mesaDia: último dia (Lisboa) em que pôs a "mesa da vindima" (null = nunca; ver despensaMesaVindima
    // em js/despensa.js), independente do ultimoDia. mesaSadoDia: último dia (Lisboa) em que pôs a "Mesa do Sado" (nível 16, bloco da
    // oferta da Estrada, js/estrada.js; null = nunca; é a mesma regra, com outro campo), independente da mesa da vindima. mesaAzeitaoDia: o mesmo para a "Mesa de Azeitão" (nível 14, também na Estrada). mesaSesimbraDia: o mesmo para a "Mesa de Sesimbra" (nível 15, também na Estrada). mesaPalmelaDia: o mesmo para a "Mesa de Palmela" (nível 13, também na Estrada). mesaAlcacerDia: o mesmo para a "Mesa de Alcácer" (nível 18, também na Estrada). mesaMontadoDia: o mesmo para a "Mesa do Montado" (nível 19, também na Estrada). assaltoDia: último dia (Lisboa) em que defendeu a mesa do assalto dos
    // porcos (null = nunca; ver lagarAssaltoResolver em js/lagar.js). NÃO se junta na nuvem: segue o estado inteiro que ganhar, como state.despensa.
    lagar: {
      ultimoDia: null,
      dias: 0,
      mesaDia: null,
      mesaSadoDia: null,
      mesaAzeitaoDia: null,
      mesaSesimbraDia: null,
      mesaPalmelaDia: null,
      mesaAlcacerDia: null,
      mesaMontadoDia: null,
      assaltoDia: null
    },
    // A Câmara (Nível 9, ver js/camara.js). provaDia: último dia (Lisboa, 'AAAA-MM-DD') em que provou
    // com o Dr. Henrique (null = nunca). dias: em quantos dias diferentes já provou (só sobe; o capítulo 9 lê-o).
    // NÃO se junta na nuvem: segue o estado inteiro que ganhar, como state.lagar e state.despensa.
    camara: {
      provaDia: null,
      dias: 0
    },
    // A Loja da Quinta (Nível 7, ver js/loja.js). dia: 'AAAA-MM-DD' (Lisboa) a que se referem as vendas de hoje (null = nunca vendeu);
    // vendasHoje: quantas bagaceiras já vendeu nesse dia (repõe-se pelas regras do relógio, diaLisboaMudou em js/tempo.js).
    // NÃO se junta na nuvem: segue o estado inteiro que ganhar, como state.camara, state.lagar, state.reserva e state.despensa.
    loja: {
      dia: null,
      vendasHoje: 0
    },
    // A Cepa Roxa (Nível 10, ver js/roxo.js). brindeDia: último dia (Lisboa, 'AAAA-MM-DD') em que
    // brindou com o Moscatel Roxo (null = nunca). dias: em quantos dias diferentes já brindou (só sobe; o
    // capítulo 10 lê-o). NÃO se junta na nuvem: segue o estado inteiro que ganhar, como state.camara, state.lagar e state.despensa.
    roxo: {
      brindeDia: null,
      dias: 0
    },
    // Pequenas tarefas diárias dos níveis 5 e 6 (ver js/reserva.js). reserva.visitaDia: último dia (Lisboa, 'AAAA-MM-DD')
    // em que visitou a Reserva (null = nunca). colecao.arrumouDia: último dia em que arrumou a Coleção (null = nunca).
    // NÃO se juntam na nuvem: seguem o estado inteiro que ganhar, como state.camara, state.lagar e state.despensa.
    reserva: {
      visitaDia: null
    },
    colecao: {
      arrumouDia: null
    },
    // Encomendas das visitas (nível 5+, ver js/encomendas.js; ainda invisíveis no jogo). atual: a encomenda aceite, ou
    // null: { personagem, escalao (1 a 4, o da Cave), aceiteDia e prazoDia ('AAAA-MM-DD', Lisboa), historicoInicio (quantas
    // entradas tinha state.adega.historico ao aceitar: só contam as garrafas feitas depois) }. ultimoDia: o dia (Lisboa) da
    // última encomenda nova (no máximo uma por dia). cumpridas: quantas já foram entregues (só sobe). Junta-se na nuvem como
    // as áreas leves (nuvemJuntarLeves, js/nuvem.js); reparação em memória em encomendasEstado() abaixo.
    encomendas: {
      atual: null,
      ultimoDia: null,
      cumpridas: 0
    },
    // Prova às cegas (nível 6+, ver js/prova.js; ainda invisível no jogo). ultimoDia: o dia (Lisboa, 'AAAA-MM-DD') da última
    // prova começada (uma por dia; grava-se logo ao começar). dias: quantas provas já terminou (só sobe). acertos: quantas
    // rondas já acertou, no total (só sobe). Junta-se na nuvem como as áreas leves (nuvemJuntarLeves, js/nuvem.js).
    prova: {
      ultimoDia: null,
      dias: 0,
      acertos: 0
    },
    // Rima do dia (nível 20+, ver js/rima.js e js/rima-jogo.js). ultimoDia: o dia (Lisboa, 'AAAA-MM-DD') da última ronda começada (uma por dia;
    // grava-se logo ao começar). dias: quantas rondas já terminou (só sobe). acertos: quantas respostas certas já deu, no total (só sobe; não dá
    // prémio). apresentado: já viu o texto da primeira abertura. Junta-se na nuvem como as áreas leves (nuvemJuntarLeves, js/nuvem.js).
    rima: {
      ultimoDia: null,
      dias: 0,
      acertos: 0,
      apresentado: false
    },
    // O Moinho de Maré da Mourisca (nível 10, ação no bloco da oferta da Estrada, js/estrada.js). fechadoEm: o carimbo (Date.now(), em
    // milissegundos) do momento em que fechou a comporta; null = não há comporta fechada à espera. A água só se solta 6 horas depois.
    // dia: o último dia (Lisboa, 'AAAA-MM-DD') em que soltou a água e ganhou a Reputação (null = nunca; 1 recompensa por dia).
    // Junta-se na nuvem como as áreas leves (nuvemJuntarLeves, js/nuvem.js); reparação em memória em moinhoEstado() abaixo.
    moinho: {
      fechadoEm: null,
      dia: null
    }
  };
}

// ---------------------------------------------------------------------
// MOINHO DE MARÉ: a forma certa de state.moinho (uma nuvem, um save antigo ou um estranho podem trazer null, outro tipo, um carimbo que
// não é um inteiro positivo ou um dia mal escrito). Puras: recebem o valor por argumento. moinhoNormalizar() devolve um objeto NOVO (a
// nuvem usa-a); moinhoEstado() repara em memória o estado que recebe e devolve state.moinho.
// ---------------------------------------------------------------------
function moinhoNormalizar(x) {
  const m = x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const carimbo = typeof m.fechadoEm === 'number' && Number.isSafeInteger(m.fechadoEm) && m.fechadoEm > 0 ? m.fechadoEm : null;
  const dia = typeof m.dia === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(m.dia) ? m.dia : null;
  return { fechadoEm: carimbo, dia: dia };
}

function moinhoEstado(estado) {
  if (!estado || typeof estado !== 'object') return moinhoNormalizar(null);
  const atual = estado.moinho;
  const certo = moinhoNormalizar(atual);
  if (JSON.stringify(atual) !== JSON.stringify(certo)) estado.moinho = certo;
  return estado.moinho;
}

// ---------------------------------------------------------------------
// ENCOMENDAS: a forma certa de state.encomendas (uma nuvem, um save antigo ou um estranho podem
// trazer null, outro tipo, um escalão fora de 1 a 4 ou datas mal escritas). Puras: recebem o valor
// por argumento. encomendasNormalizar() devolve um objeto NOVO (a nuvem usa-a); encomendasEstado()
// repara em memória o estado que recebe (grava-se com o próximo saveState) e devolve state.encomendas.
// ---------------------------------------------------------------------
function encomendasDataValida(x) {
  if (typeof x !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(x)) return null;
  const ano = Number(x.slice(0, 4)), mes = Number(x.slice(5, 7)) - 1, dia = Number(x.slice(8, 10));
  const d = new Date(Date.UTC(ano, mes, dia));
  return d.getUTCFullYear() === ano && d.getUTCMonth() === mes && d.getUTCDate() === dia ? x : null;
}

function encomendasAtualNormalizar(a) {
  if (!a || typeof a !== 'object' || Array.isArray(a)) return null;
  const escalao = a.escalao;
  if (typeof escalao !== 'number' || !Number.isInteger(escalao) || escalao < 1 || escalao > 4) return null;
  if (typeof a.personagem !== 'string' || !/^[a-z0-9_]{1,40}$/.test(a.personagem)) return null;
  const aceite = encomendasDataValida(a.aceiteDia), prazo = encomendasDataValida(a.prazoDia);
  if (aceite === null || prazo === null || prazo < aceite) return null;
  const inicio = a.historicoInicio;
  if (typeof inicio !== 'number' || !Number.isInteger(inicio) || inicio < 0) return null;
  return { personagem: a.personagem, escalao: escalao, aceiteDia: aceite, prazoDia: prazo, historicoInicio: inicio };
}

function encomendasNormalizar(x) {
  const e = x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const c = e.cumpridas;
  return {
    atual: encomendasAtualNormalizar(e.atual),
    ultimoDia: encomendasDataValida(e.ultimoDia),
    cumpridas: typeof c === 'number' && Number.isInteger(c) && c >= 0 ? c : 0
  };
}

// PROVA ÀS CEGAS: a forma certa de state.prova (as mesmas regras das encomendas). provaNormalizar() devolve um objeto
// NOVO (a nuvem usa-a); provaEstado() repara em memória o estado que recebe e devolve state.prova.
function provaNormalizar(x) {
  const p = x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const inteiro = function (n) { return typeof n === 'number' && Number.isInteger(n) && n >= 0 ? n : 0; };
  return { ultimoDia: encomendasDataValida(p.ultimoDia), dias: inteiro(p.dias), acertos: inteiro(p.acertos) };
}

function provaEstado(estado) {
  if (!estado || typeof estado !== 'object') return provaNormalizar(null);
  const atual = estado.prova;
  const certo = provaNormalizar(atual);
  if (JSON.stringify(atual) !== JSON.stringify(certo)) estado.prova = certo;
  return estado.prova;
}

// RIMA DO DIA: a forma certa de state.rima (como a da Prova). rimaNormalizar() devolve um objeto NOVO (a nuvem usa-a); rimaEstado() repara
// em memória o estado que recebe e devolve state.rima. Um save antigo, sem rima, lê-se como «nunca jogou».
function rimaNormalizar(x) {
  const p = x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const inteiro = function (n) { return typeof n === 'number' && Number.isInteger(n) && n >= 0 ? n : 0; };
  return { ultimoDia: encomendasDataValida(p.ultimoDia), dias: inteiro(p.dias), acertos: inteiro(p.acertos), apresentado: p.apresentado === true };
}

function rimaEstado(estado) {
  if (!estado || typeof estado !== 'object') return rimaNormalizar(null);
  const atual = estado.rima;
  const certo = rimaNormalizar(atual);
  if (JSON.stringify(atual) !== JSON.stringify(certo)) estado.rima = certo;
  return estado.rima;
}

function encomendasEstado(estado) {
  if (!estado || typeof estado !== 'object') return encomendasNormalizar(null);
  const atual = estado.encomendas;
  const certo = encomendasNormalizar(atual);
  if (JSON.stringify(atual) !== JSON.stringify(certo)) estado.encomendas = certo;
  return estado.encomendas;
}

// Combina o estado guardado com o estado por omissão, campo a campo,
// para que novos campos introduzidos no jogo não se percam nem quebrem
// saves antigos.
// Junta um save (local ou da nuvem) ao estado por omissão. Valida os tipos contra o estado por omissão: um valor do
// save só entra se for do mesmo tipo que o de omissão (número com número, texto com texto, sim/não com sim/não, lista
// com lista, objeto com objeto) ou null (que o jogo já usava para "nada"). Com outro tipo (ex.: um texto onde devia
// estar um objeto, vindo de um save estragado) fica o valor de omissão, em vez de o jogo rebentar mais à frente.
// Chaves que o estado por omissão não tem (ou em que tem null) entram como vêm: são de versões mais novas ou mais
// antigas, e os saves antigos continuam a abrir como antes. As chaves '__proto__', 'constructor' e 'prototype' ignoram-se.
// Data de hoje neutra, 'AAAA-MM-DD' (dia de Lisboa, diaLisboaDeHoje() em js/tempo.js; sem ele, o dia do aparelho),
// para guardar no save. Mostra-se formatada na língua do momento (ex.: dataGarrafaTexto() em js/perfil.js).
function dataNeutraDeHoje() {
  if (typeof diaLisboaDeHoje === 'function') { try { return diaLisboaDeHoje(); } catch (e) { /* segue */ } }
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function mergeDeepTipoDe(v) {
  if (v === null) return 'null';
  if (Array.isArray(v)) return 'lista';
  return typeof v;
}

function mergeDeep(base, saved) {
  const result = Array.isArray(base) ? base.slice() : Object.assign({}, base);
  if (!saved || typeof saved !== 'object' || Array.isArray(saved) !== Array.isArray(base)) return result;
  for (const key in saved) {
    if (!Object.prototype.hasOwnProperty.call(saved, key)) continue;
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
    const baseVal = base[key];
    const savedVal = saved[key];
    const tipoBase = mergeDeepTipoDe(baseVal);
    const tipoSave = mergeDeepTipoDe(savedVal);
    if (tipoBase === 'object' && tipoSave === 'object') {
      result[key] = mergeDeep(baseVal, savedVal);
    } else if (baseVal === undefined || tipoBase === 'null' || tipoSave === 'null' || tipoBase === tipoSave) {
      result[key] = savedVal;
    }
    // senão: tipo errado, fica o valor de omissão
  }
  return result;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return mergeDeep(defaultState(), JSON.parse(raw));
  } catch (e) {
    return defaultState();
  }
}

// Grava no localStorage sem nunca rebentar: com o armazenamento cheio, em modo privado ou bloqueado,
// setItem lança erro. Se falhar, o jogo continua com o estado em memória (e a nuvem, se houver), sem
// mensagens ao jogador. Devolve true se gravou.
function localGravarSemRebentar(chave, texto) {
  try {
    localStorage.setItem(chave, texto);
    return true;
  } catch (e) {
    return false;
  }
}

function saveState(s) {
  if (apagando) return;
  // O carimbo só muda por ação do jogador (arranque.jogadorTocou) ou se ainda
  // não existe (0: jogador antigo sem carimbo). As gravações de arranque (ver
  // objetivos.js e niveis.js) guardam o conteúdo SEM o mudar, para um estado
  // antigo não parecer o mais recente a js/nuvem.js (nuvemSincronizarAoAbrir).
  if (arranque.jogadorTocou || !s.ultimaGravacaoEm) s.ultimaGravacaoEm = Date.now();
  // FUTURO: substituir esta linha por uma chamada à API (ver nota acima).
  localGravarSemRebentar(STORAGE_KEY, JSON.stringify(s));
  // Guarda também na nuvem do Telegram (js/nuvem.js) — nunca substitui o
  // localStorage acima, só acrescenta uma segunda cópia de segurança.
  // Enquanto a cópia da nuvem não foi lida (ver "arranque" abaixo), NÃO se
  // envia nada: um estado antigo, carimbado "agora", podia sobrepor-se à
  // cópia boa. Uma gravação feita depois de o jogador ter tocado no ecrã
  // conta como ação real (marca arranque.acaoReal).
  if (arranque.jogadorTocou) arranque.acaoReal = true;
  if (!nuvemPodeEnviar()) { arranque.adiada = true; return; }
  nuvemGuardarEstadoComAtraso(s);
}

let state = loadState();

// SINCRONIZAÇÃO SEGURA AO ABRIR — só em memória (nunca no state). Guarda o
// carimbo e a Reputação do local ANTES de qualquer gravação de arranque (ver
// objetivos.js e niveis.js, que gravam logo ao abrir e carimbam "agora").
// js/nuvem.js usa isto em nuvemSincronizarAoAbrir() para comparar com a nuvem.
const arranque = {
  localEm: state.ultimaGravacaoEm || 0,
  localRep: typeof state.reputacao === 'number' ? state.reputacao : 0,
  jogadorTocou: false, // true a partir do 1.º toque no ecrã
  acaoReal: false,     // true se se gravou depois de um toque (não é gravação de arranque)
  respondeu: false,    // a leitura da nuvem respondeu (ou não há nuvem)
  passou8s: false,     // passaram 8 s sem resposta (conta como erro de leitura)
  nuvemErro: false,    // a última leitura da nuvem falhou (nada é enviado nem trocado; ver nuvemTratarLeitura())
  nuvemEstatus: null,  // estatuto da última leitura: 'ok', 'vazio' ou 'erro' (não decide nada; os scripts de verificação lêem-no)
  adiada: false,       // houve gravações que não foram enviadas à nuvem
  ganhou: null         // que cópia ganhou na sincronização ao abrir ('local', 'nuvem', ...; não decide nada; os scripts de verificação lêem-no)
};
if (typeof document.addEventListener === 'function') document.addEventListener('pointerdown', function () { arranque.jogadorTocou = true; }, true);

// Pode enviar-se à nuvem? Só depois de uma leitura bem-sucedida (ou de não haver
// nuvem / ser uma conta nova): nunca "às cegas", nem passados 8 s sem resposta.
function nuvemPodeEnviar() {
  return arranque.respondeu;
}

// ---------------------------------------------------------------------
// JOGADOR ANTIGO vs JOGADOR NOVO (ver Áreas por Nível em js/niveis.js)
//
// Um jogador antigo (já jogava antes desta atualização) fica com tudo
// aberto, para nunca perder acesso ao que já tinha; as trancas por nível
// só valem para quem começa do zero a partir de agora.
//
// Não basta olhar para o campo "acesso" existir ou não — ele É novo,
// por isso um jogador antigo (que ainda não tem esse campo) e alguém
// mesmo a abrir o jogo por instantes antes da 1ª gravação ficam com o
// mesmo aspeto depois de mergeDeep() preencher os valores por omissão.
// Por isso decide-se pelo PROGRESSO em si: se já existir qualquer sinal
// de jogo (Reputação, Uvas, Gotas, Garrafas, alguma entrada da
// Enciclopédia, ou a Vinha fora da fase inicial), é um jogador antigo.
//
// Isto corre logo aqui (cobre quem não usa CloudStorage) E outra vez
// depois de js/nuvem.js juntar o progresso da nuvem do Telegram (ver
// nuvemSincronizarAoAbrir() em js/nuvem.js) — um veterano num aparelho
// novo, ou com a memória do telemóvel limpa, só tem o progresso dele de
// volta depois dessa sincronização, por isso não pode ficar decidido
// "novo" para sempre antes disso acontecer.
// ---------------------------------------------------------------------
function temProgressoExistente() {
  return temProgressoEm(state);
}
function temProgressoEm(s) {
  return s.reputacao > 0 || s.uvas > 0 || s.gotas > 0 || s.garrafas > 0 ||
    s.encyclopedia.unlocked.length > 0 || s.vinha.fase !== 'preparar';
}

// Adota o save antigo (ver saveAntigoParaEstaConta() acima) para esta conta: copia-o para a chave dela e deixa a
// marca de dono (nunca mais é adotado). O save antigo fica intacto. Não adota se tiver sido gravado antes de o
// progresso ter sido apagado noutro aparelho (apagadoEm, marca da nuvem; ver js/nuvem.js). Devolve true se adotou.
function adotarSaveAntigo(apagadoEm) {
  if (!saveAntigoCandidato) return false;
  const antigo = mergeDeep(defaultState(), saveAntigoCandidato);
  saveAntigoCandidato = null;
  if (!temProgressoEm(antigo)) return false;
  if (apagadoEm > 0 && (antigo.ultimaGravacaoEm || 0) < apagadoEm) return false;
  state = antigo;
  localGravarSemRebentar(STORAGE_KEY, JSON.stringify(state));
  localGravarSemRebentar(SAVE_ANTIGO_DONO_KEY, STORAGE_KEY.slice((STORAGE_KEY_BASE + '_u').length));
  return true;
}

function avaliarJogadorAntigo() {
  if (state.acesso.jogadorAntigo !== null) return; // já decidido (antigo ou novo): não se reavalia
  const antigo = temProgressoExistente();
  if (antigo !== state.acesso.jogadorAntigo) {
    state.acesso.jogadorAntigo = antigo;
    // "Novo" (false) não se grava: reavalia-se a cada abertura, e assim abrir
    // o jogo sem progresso não cria estado no localStorage.
    if (!antigo) return;
    // Grava só no localStorage (não saveState()): esta primeira chamada
    // corre ainda dentro deste ficheiro, antes de js/nuvem.js carregar —
    // nuvemGuardarEstadoComAtraso() ainda não existe. A 2ª chamada (ver
    // nuvemSincronizarAoAbrir() em js/nuvem.js) já corre depois de tudo
    // carregado e usa saveState() normalmente.
    localGravarSemRebentar(STORAGE_KEY, JSON.stringify(state));
  }
}
avaliarJogadorAntigo();

function updateStatsDisplays() {
  document.querySelectorAll('.val-uvas').forEach(function (el) { el.textContent = state.uvas; });
  document.querySelectorAll('.val-gotas').forEach(function (el) { el.textContent = state.gotas; });
  document.querySelectorAll('.val-reputacao').forEach(function (el) { el.textContent = state.reputacao; });
  document.querySelectorAll('.val-garrafas').forEach(function (el) { el.textContent = state.garrafas; });
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
