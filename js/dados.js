// ---------------------------------------------------------------------
// DADOS NOVOS — a "caixa de correio" do jogo para conteúdo escrito só
// como dados (ver dados/LEIAME.md). Os ficheiros de dados/ chamam
// dadosAcrescentar(tipo, entrada); a entrada é conferida e, se estiver
// bem, entra no fim da lista certa (VISITAS, NIVEIS_CONFIG,
// HISTORIA_NIVEIS, CAPITULOS_CONFIG, ENCYCLOPEDIA_ENTRIES, PALAVRAS_DA_QUINTA, PROVA_DESCRICOES / PROVA_ENSINO, RIMAS).
//
// Regras:
//   - Nunca lança erro nem parte o arranque: uma entrada má é IGNORADA e
//     avisa na consola (console.warn) com o motivo.
//   - Nunca substitui nem muda uma entrada que já existe: só acrescenta.
//   - Carrega DEPOIS dos ficheiros que definem as listas (niveis.js,
//     historia.js, capitulos.js, visitas.js, explorar.js, palavras.js, prova.js, rima.js) e ANTES de js/main.js.
//
// Tipos: 'visitas', 'niveis', 'historias', 'capitulos', 'enciclopedia', 'palavras', 'provas', 'objetivos' e 'rimas'. Um objetivo
// de dados liga-se a um objetivo que já existe (o seu «evento»): a regra de «posso cumprir hoje» e o que o faz avançar
// são os desse objetivo (js/objetivos.js); a entrada só traz o id, o evento, o alvo e o texto.
//
// Entradas (todos os textos são { pt, en, es }, as 3 línguas escritas):
//   visitas:   { id, personagem, reputacao (1 a 3), condicao (ou null), texto }
//   niveis:    { id, min (maior que o do último nível), nome  OU  nomeKey }
//   historias: { id, nivel (a partir do 2, ainda sem história),
//                falas: [ { texto  OU  chave, foto, som, pos } ] }
//   capitulos: { id, nivel, criterio: [ ... ], titulo, objetivo, conclusao, falante }
//   enciclopedia: { id, titulo, texto, nivelMinimo (inteiro >= 1), imagem (caminho em assets/, opcional),
//                   meses (lista de 1 a 12, opcional), estacao (opcional), manual (true, opcional) }
//                 entra nas 3 línguas de ENCYCLOPEDIA_ENTRIES (js/explorar.js); só existe para o jogador
//                 a partir do nível "nivelMinimo" (ver encyclopediaEntries em js/explorar.js).
//   palavras:  { id, palavra, explicacao: { pt, en, es }, nivel (inteiro >= 1, opcional) }
//                 entra em PALAVRAS_DA_QUINTA (js/palavras.js, o glossário «Palavras da Quinta»); a palavra é o termo em português,
//                 igual nas 3 línguas, e não pode repetir outra (sem contar acentos nem maiúsculas). Só leitura: não guarda nada.
//   objetivos: { id, evento, alvo (inteiro de 1 a 10), texto: { pt, en, es } }
//                 um objetivo do dia (js/objetivos.js, «Hoje na Quinta»): «evento» é o id de um objetivo de código do grupo A ou B
//                 (vinha_*, adega_*, proteger_vencer, explorar_descobrir, reserva_visitar, colecao_arrumar, prova_jogar; nunca
//                 festa_tarefa, tempo_* nem as mesas); cumpre-se quando o evento acontece «alvo» vezes no dia. O texto leva o número
//                 do alvo em algarismos (e só esse número) nas 3 línguas. O id não pode ser de um objetivo que já exista.
//   provas:    { id, cor (1 a 4: Jovem, Dourado, Âmbar, Cobre), texto: { pt, en, es }, ensino (true, opcional) }
//                 a descrição de um vinho da Prova às cegas (js/prova.js, PROVA_DESCRICOES); com ensino: true é a linha
//                 que ensina essa cor (PROVA_ENSINO, uma por cor). Os textos não podem ter números, nem «dias», «horas» ou
//                 «anos» (nas 3 línguas), nem «Fygmo»; uma descrição não diz o nome de nenhuma cor (seria dar a
//                 resposta); a linha que ensina diz o nome da SUA cor e de nenhuma outra.
//   rimas:     { id, pt: R, en: R, es: R [, fr: R] }   com R = { linha1, linha2, certa, erradas: [do Fygmo, normal] }
//                 um verso da «Rima do dia» (js/rima.js, RIMAS). linha1: a primeira linha; linha2: a segunda, com UM só «___» (o espaço
//                 em branco); certa: a palavra que rima; erradas: duas palavras que NÃO rimam, a 1.ª a «do Fygmo II» (absurda e cómica) e a
//                 2.ª uma errada normal. As 3 palavras são diferentes entre si e sem espaços. Sem < > &. pt, en e es obrigatórias; fr
//                 opcional (onde falte, o jogo usa o português). O jogo NÃO verifica se rima: isso confere quem escreve e quem revê.
// ---------------------------------------------------------------------

const DADOS_TIPOS = ['visitas', 'niveis', 'historias', 'capitulos', 'enciclopedia', 'palavras', 'provas', 'objetivos', 'rimas'];
// pt, en e es são obrigatórias em toda a entrada nova. O francês (fr) é OPCIONAL até estar completo:
// se a entrada o trouxer aceita-se (texto não vazio), mas nunca se exige; onde falte, cai para o português.
const DADOS_LINGUAS = ['pt', 'en', 'es'];
const DADOS_LINGUA_OPCIONAL = 'fr';
// As línguas opcionais: fr (francês), ptbr (português do Brasil, só o que muda em relação ao de Portugal) de (alemão), it (italiano), uk (ucraniano)
// ind (indonésio; o código é 'ind' e não 'id', que é o campo de identificação das entradas) e ar (árabe, escrito da direita para a esquerda;
// os nomes latinos isolam-se ao mostrar, nunca à mão nos dados), ru (russo) e hi (hindi, Devanagari). Se a entrada as trouxer
// aceitam-se (texto não vazio, sem < > &), mas nunca se exigem.
const DADOS_LINGUAS_OPCIONAIS = ['fr', 'ptbr', 'de', 'it', 'uk', 'ind', 'ar', 'ru', 'hi'];
// pt, en e es, mais as opcionais que o objeto traga.
function dadosLinguasDe(obj) {
  return DADOS_LINGUAS.concat(DADOS_LINGUAS_OPCIONAIS.filter(function (l) { return obj[l] !== undefined; }));
}
const DADOS_FORMATO_ID = /^[a-z0-9_]+$/;
const DADOS_CONDICOES_VISITA = ['estacao', 'fase', 'festa', 'garrafa', 'cave'];
const DADOS_ESTACOES = ['inverno', 'primavera', 'verao', 'outono'];
// A imagem de uma entrada da enciclopédia: um ficheiro de assets/ (sem "..", sem aspas, sem http:// nem javascript:).
const DADOS_FORMATO_IMAGEM = /^assets\/[A-Za-z0-9_\-\/.]+\.(jpg|jpeg|png|webp|gif)$/;
const DADOS_CRITERIOS = ['numero', 'booleano', 'contarChaves', 'temChaves', 'temIds', 'contarLista', 'coresColecao', 'algumaEntrada'];
// Um id de uma lista de ids de um critério (temIds): letras, números e _ (os ids da Enciclopédia de hoje têm maiúsculas).
const DADOS_FORMATO_ID_CRITERIO = /^[A-Za-z0-9_]+$/;

// O que já entrou por aqui: { id } por tipo (e { id, nivel } nas histórias). Serve para os
// testes e para o validador (scripts/verificar-dados.js) saberem o que veio de dados/.
const DADOS_ACRESCENTADOS = { visitas: [], niveis: [], historias: [], capitulos: [], enciclopedia: [], palavras: [], provas: [], objetivos: [], rimas: [] };

function dadosAvisar(tipo, entrada, motivo) {
  let nome = '?';
  let id = '?';
  try { nome = String(tipo); } catch (e) { /* tipo ilegível */ }
  try { if (entrada && typeof entrada === 'object' && typeof entrada.id === 'string') id = entrada.id; } catch (e) { /* entrada ilegível */ }
  try { console.warn('[dados] ' + nome + ' "' + id + '" ignorada: ' + motivo); } catch (e) { /* sem consola */ }
}

function dadosTemTexto(v) { return typeof v === 'string' && v.trim() !== ''; }
function dadosEObjeto(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }

// Texto { pt, en, es }: as 3 línguas, não vazias. Devolve o motivo, ou null se está bem.
function dadosMotivoTexto3(texto, rotulo) {
  if (!dadosEObjeto(texto)) return 'falta ' + rotulo + ' ({ pt, en, es })';
  for (let i = 0; i < DADOS_LINGUAS.length; i++) {
    if (!dadosTemTexto(texto[DADOS_LINGUAS[i]])) return 'falta ' + rotulo + ' em ' + DADOS_LINGUAS[i];
  }
  for (let i = 0; i < DADOS_LINGUAS_OPCIONAIS.length; i++) {
    const l = DADOS_LINGUAS_OPCIONAIS[i], opc = texto[l];
    if (opc !== undefined) {
      if (!dadosTemTexto(opc)) return rotulo + ' em ' + l + ' (opcional) devia ser um texto não vazio';
      if (/[<>&]/.test(opc)) return rotulo + ' em ' + l + ' tem < > ou & (podem partir os cartões)';
    }
  }
  return null;
}

// Chave de js/i18n.js escrita nas 3 línguas.
function dadosChaveExiste(chave) {
  if (!dadosTemTexto(chave) || typeof TRANSLATIONS === 'undefined') return false;
  for (let i = 0; i < DADOS_LINGUAS.length; i++) {
    const dict = TRANSLATIONS[DADOS_LINGUAS[i]];
    if (!dict || !dadosTemTexto(dict[chave])) return false;
  }
  return true;
}

function dadosJaTemId(lista, id) {
  return lista.some(function (x) { return x && x.id === id; });
}

// --- Um conferidor por tipo: devolve o motivo para ignorar, ou null se a entrada está boa. ---

function dadosMotivoVisita(e) {
  if (typeof VISITAS === 'undefined' || typeof VISITAS_PERSONAGENS === 'undefined') return 'o jogo ainda não tem a lista VISITAS (ordem dos scripts)';
  if (dadosJaTemId(VISITAS, e.id)) return 'já existe uma visita com este id';
  if (!VISITAS_PERSONAGENS.some(function (p) { return p.id === e.personagem; })) return 'a personagem "' + e.personagem + '" não existe';
  if (!Number.isInteger(e.reputacao) || e.reputacao < 1 || e.reputacao > 3) return 'a reputacao devia ser um inteiro de 1 a 3';
  const m = dadosMotivoTexto3(e.texto, 'o texto');
  if (m) return m;
  const c = e.condicao;
  if (c === undefined || c === null) return null;
  if (!dadosEObjeto(c) || DADOS_CONDICOES_VISITA.indexOf(c.tipo) === -1) return 'a condição não é de um tipo conhecido (' + DADOS_CONDICOES_VISITA.join(', ') + ')';
  if (c.tipo === 'estacao' && !dadosTemTexto(c.valor)) return 'a condição estacao precisa de "valor"';
  if (c.tipo === 'fase' && (!Array.isArray(c.valores) || c.valores.length === 0 || !c.valores.every(dadosTemTexto))) return 'a condição fase precisa de uma lista "valores"';
  return null;
}

function dadosMotivoNivel(e) {
  if (typeof NIVEIS_CONFIG === 'undefined') return 'o jogo ainda não tem a lista NIVEIS_CONFIG (ordem dos scripts)';
  if (dadosJaTemId(NIVEIS_CONFIG, e.id)) return 'já existe um nível com este id';
  const ultimo = NIVEIS_CONFIG[NIVEIS_CONFIG.length - 1];
  if (!Number.isInteger(e.min) || (ultimo && e.min <= ultimo.min)) return 'o limiar (min) devia ser um inteiro maior que o do último nível (' + (ultimo ? ultimo.min : 0) + ')';
  if (e.nome !== undefined) return dadosMotivoTexto3(e.nome, 'o nome');
  if (!dadosChaveExiste(e.nomeKey)) return 'falta o nome ({ pt, en, es }) ou uma nomeKey que exista no i18n.js nas 3 línguas';
  return null;
}

function dadosMotivoFala(f) {
  if (!dadosEObjeto(f)) return 'uma fala não é um objeto';
  if (f.texto !== undefined) {
    const m = dadosMotivoTexto3(f.texto, 'o texto da fala');
    if (m) return m;
  } else if (!dadosChaveExiste(f.chave)) {
    return 'uma fala precisa de texto ({ pt, en, es }) ou de uma chave que exista no i18n.js nas 3 línguas';
  }
  if (f.foto !== undefined && !dadosTemTexto(f.foto)) return 'a foto de uma fala devia ser um caminho';
  if (f.som !== undefined && !dadosTemTexto(f.som)) return 'o som de uma fala devia ser um caminho';
  return null;
}

function dadosMotivoHistoria(e) {
  if (typeof HISTORIA_NIVEIS === 'undefined') return 'o jogo ainda não tem a lista HISTORIA_NIVEIS (ordem dos scripts)';
  if (!Number.isInteger(e.nivel) || e.nivel < 2) return 'o nível devia ser um inteiro a partir do 2';
  if (Object.prototype.hasOwnProperty.call(HISTORIA_NIVEIS, e.nivel)) return 'o nível ' + e.nivel + ' já tem história';
  if (!Array.isArray(e.falas) || e.falas.length === 0) return 'falta a lista de falas';
  for (let i = 0; i < e.falas.length; i++) {
    const m = dadosMotivoFala(e.falas[i]);
    if (m) return m;
  }
  return null;
}

function dadosMotivoCriterio(a) {
  if (!dadosEObjeto(a) || DADOS_CRITERIOS.indexOf(a.tipo) === -1) return 'um critério não é de um tipo conhecido (' + DADOS_CRITERIOS.join(', ') + ')';
  if (a.tipo !== 'coresColecao' && !dadosTemTexto(a.caminho)) return 'um critério precisa do "caminho" no estado';
  if (a.tipo === 'temChaves') {
    if (!Array.isArray(a.chaves) || a.chaves.length === 0 || !a.chaves.every(dadosTemTexto)) return 'temChaves precisa de uma lista "chaves" de textos';
  } else if (a.tipo === 'temIds') {
    if (!Array.isArray(a.ids) || a.ids.length === 0 || !a.ids.every(function (id) { return typeof id === 'string' && DADOS_FORMATO_ID_CRITERIO.test(id); })) return 'temIds precisa de uma lista "ids" de textos (letras, números e _)';
    if (a.ids.some(function (id, i) { return a.ids.indexOf(id) !== i; })) return 'temIds tem ids repetidos';
  } else if (a.tipo !== 'booleano' && !(typeof a.alvo === 'number' && a.alvo > 0) && a.alvo !== 'totalEnciclopedia') {
    return 'um critério precisa do "alvo" (número maior que 0)';
  }
  if (a.tipo === 'algumaEntrada' && !dadosTemTexto(a.campo)) return 'algumaEntrada precisa do "campo"';
  return null;
}

function dadosMotivoCapitulo(e) {
  if (typeof CAPITULOS_CONFIG === 'undefined') return 'o jogo ainda não tem a lista CAPITULOS_CONFIG (ordem dos scripts)';
  if (dadosJaTemId(CAPITULOS_CONFIG, e.id)) return 'já existe um capítulo com este id';
  if (!Number.isInteger(e.nivel) || e.nivel < 1) return 'o nível devia ser um inteiro a partir do 1';
  if (!Array.isArray(e.criterio) || e.criterio.length === 0) return 'falta o critério (lista de alternativas)';
  for (let i = 0; i < e.criterio.length; i++) {
    const m = dadosMotivoCriterio(e.criterio[i]);
    if (m) return m;
  }
  const textos = ['titulo', 'objetivo', 'conclusao'];
  for (let i = 0; i < textos.length; i++) {
    const m = dadosMotivoTexto3(e[textos[i]], textos[i]);
    if (m) return m;
  }
  if (e.falante !== undefined && (typeof PERSONAGENS_CARAS === 'undefined' || !Object.prototype.hasOwnProperty.call(PERSONAGENS_CARAS, e.falante))) return 'o falante "' + e.falante + '" não existe em PERSONAGENS_CARAS';
  return null;
}

function dadosMotivoEnciclopedia(e) {
  if (typeof ENCYCLOPEDIA_ENTRIES === 'undefined' || !DADOS_LINGUAS.every(function (l) { return Array.isArray(ENCYCLOPEDIA_ENTRIES[l]); })) return 'o jogo ainda não tem a lista ENCYCLOPEDIA_ENTRIES (ordem dos scripts)';
  // O id novo não pode repetir nenhum id que exista, em NENHUMA das línguas.
  if (DADOS_LINGUAS.some(function (l) { return dadosJaTemId(ENCYCLOPEDIA_ENTRIES[l], e.id); })) return 'já existe uma entrada da enciclopédia com este id';
  let m = dadosMotivoTexto3(e.titulo, 'o título');
  if (m) return m;
  m = dadosMotivoTexto3(e.texto, 'o texto');
  if (m) return m;
  for (let i = 0; i < DADOS_LINGUAS_OPCIONAIS.length; i++) {
    const l = DADOS_LINGUAS_OPCIONAIS[i];
    if ((e.titulo[l] === undefined) !== (e.texto[l] === undefined)) return 'o ' + l + ' da enciclopédia (opcional) vem com título e texto juntos, ou nenhum';
  }
  if (!Number.isInteger(e.nivelMinimo) || e.nivelMinimo < 1) return 'o nivelMinimo devia ser um inteiro a partir do 1';
  if (e.imagem !== undefined && !(typeof e.imagem === 'string' && DADOS_FORMATO_IMAGEM.test(e.imagem) && e.imagem.indexOf('..') === -1)) return 'a imagem devia ser um caminho de assets/ (ex.: assets/ecras/ficheiro.jpg)';
  if (e.meses !== undefined && (!Array.isArray(e.meses) || e.meses.length === 0 || !e.meses.every(function (n) { return Number.isInteger(n) && n >= 1 && n <= 12; }))) return 'os meses deviam ser uma lista de números de 1 a 12';
  if (e.estacao !== undefined && DADOS_ESTACOES.indexOf(e.estacao) === -1) return 'a estacao devia ser uma de ' + DADOS_ESTACOES.join(', ');
  if (e.manual !== undefined && e.manual !== true) return 'manual, se existir, devia ser true';
  return null;
}

// A palavra do glossário sem acentos nem maiúsculas (para não deixar entrar duas iguais, como «mildio» e «míldio»).
function dadosChavePalavra(palavra) {
  return String(palavra).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function dadosMotivoPalavra(e) {
  if (typeof PALAVRAS_DA_QUINTA === 'undefined') return 'o jogo ainda não tem a lista PALAVRAS_DA_QUINTA (ordem dos scripts)';
  if (dadosJaTemId(PALAVRAS_DA_QUINTA, e.id)) return 'já existe uma palavra com este id';
  if (!dadosTemTexto(e.palavra)) return 'falta a palavra';
  const chave = dadosChavePalavra(e.palavra);
  if (PALAVRAS_DA_QUINTA.some(function (x) { return dadosChavePalavra(x.palavra) === chave; })) return 'já existe esta palavra («' + e.palavra + '»)';
  const m = dadosMotivoTexto3(e.explicacao, 'a explicacao');
  if (m) return m;
  if (e.nivel !== undefined && (!Number.isInteger(e.nivel) || e.nivel < 1)) return 'o nivel, se existir, devia ser um inteiro a partir do 1';
  return null;
}

// --- Cada tipo copia só os campos que conhece (o resto da entrada fica de fora). ---

function dadosInserirVisita(e) {
  VISITAS.push({ id: e.id, personagem: e.personagem, reputacao: e.reputacao, condicao: e.condicao || null, texto: e.texto });
}

function dadosInserirNivel(e) {
  const nivel = { id: e.id, min: e.min };
  if (e.nome !== undefined) nivel.nome = e.nome; else nivel.nomeKey = e.nomeKey;
  NIVEIS_CONFIG.push(nivel);
}

function dadosInserirHistoria(e) {
  HISTORIA_NIVEIS[e.nivel] = e.falas.map(function (f) {
    const fala = {};
    if (f.texto !== undefined) fala.texto = f.texto; else fala.chave = f.chave;
    if (f.foto !== undefined) fala.foto = f.foto;
    if (f.som !== undefined) fala.som = f.som;
    if (f.pos !== undefined) fala.pos = f.pos;
    return fala;
  });
}

function dadosInserirCapitulo(e) {
  const c = { id: e.id, nivel: e.nivel, criterio: e.criterio, titulo: e.titulo, objetivo: e.objetivo, conclusao: e.conclusao };
  if (e.falante !== undefined) c.falante = e.falante;
  CAPITULOS_CONFIG.push(c);
}

// A entrada entra nas 3 línguas, com o mesmo id e os mesmos campos opcionais (cada língua com o seu título e texto).
function dadosInserirEnciclopedia(e) {
  DADOS_LINGUAS.forEach(function (l) {
    const nova = { id: e.id };
    if (e.meses !== undefined) nova.meses = e.meses.slice();
    if (e.estacao !== undefined) nova.estacao = e.estacao;
    if (e.manual !== undefined) nova.manual = true;
    if (e.imagem !== undefined) nova.imagem = e.imagem;
    nova.titulo = e.titulo[l];
    nova.texto = e.texto[l];
    nova.nivelMinimo = e.nivelMinimo;
    ENCYCLOPEDIA_ENTRIES[l].push(nova);
  });
  // Opcionais (fr, ptbr, de): só entram se a entrada trouxer título e texto nessa língua e o jogo já tiver a lista dela.
  DADOS_LINGUAS_OPCIONAIS.forEach(function (l) {
    // O ptbr só leva as entradas que mudam: a lista cria-se aqui, na primeira que a trouxer (juntarListaComReserva completa o resto com o pt).
    if (l === 'ptbr' && !Array.isArray(ENCYCLOPEDIA_ENTRIES.ptbr) && dadosTemTexto(e.titulo.ptbr) && dadosTemTexto(e.texto.ptbr)) ENCYCLOPEDIA_ENTRIES.ptbr = [];
    if (Array.isArray(ENCYCLOPEDIA_ENTRIES[l]) && dadosTemTexto(e.titulo[l]) && dadosTemTexto(e.texto[l])) {
      const nova = { id: e.id };
      if (e.meses !== undefined) nova.meses = e.meses.slice();
      if (e.estacao !== undefined) nova.estacao = e.estacao;
      if (e.manual !== undefined) nova.manual = true;
      if (e.imagem !== undefined) nova.imagem = e.imagem;
      nova.titulo = e.titulo[l];
      nova.texto = e.texto[l];
      nova.nivelMinimo = e.nivelMinimo;
      ENCYCLOPEDIA_ENTRIES[l].push(nova);
    }
  });
}

// A palavra entra uma vez, com as 3 explicações (a palavra é igual nas 3 línguas) e o nivel só se vier.
function dadosInserirPalavra(e) {
  const p = { id: e.id, palavra: e.palavra, explicacao: { pt: e.explicacao.pt, en: e.explicacao.en, es: e.explicacao.es } };
  if (e.explicacao.fr !== undefined) p.explicacao.fr = e.explicacao.fr;
  if (e.explicacao.ptbr !== undefined) p.explicacao.ptbr = e.explicacao.ptbr;
  if (e.explicacao.de !== undefined) p.explicacao.de = e.explicacao.de;
  if (e.explicacao.it !== undefined) p.explicacao.it = e.explicacao.it;
  if (e.explicacao.uk !== undefined) p.explicacao.uk = e.explicacao.uk;
  if (e.explicacao.ru !== undefined) p.explicacao.ru = e.explicacao.ru;
  if (e.explicacao.hi !== undefined) p.explicacao.hi = e.explicacao.hi;
  if (e.explicacao.ind !== undefined) p.explicacao.ind = e.explicacao.ind;
  if (e.explicacao.ar !== undefined) p.explicacao.ar = e.explicacao.ar;
  if (e.nivel !== undefined) p.nivel = e.nivel;
  PALAVRAS_DA_QUINTA.push(p);
}

// Prova às cegas: palavras proibidas nos textos (números, durações) e os nomes das cores em cada língua.
const DADOS_PROVA_PROIBIDO = /\d|\b(dias?|days?|d[ií]as?|horas?|hours?|anos?|years?|a[ñn]os?|jours?|journ[ée]es?|heures?|ans?|ann[ée]es?|mois|semaines?|tage?n?|stunden?|jahre?n?|monate?n?|wochen?|giorn[oi]|or[ae]|ann[oi]|mes[ei]|settiman[ae])\b|fygmo|(?:^|[^а-яіїєґ])(?:день|дні|днів|дня|годин[аиуі]?|рік|роки|років|року|місяць|місяці|місяців|місяця|тиждень|тижні|тижнів|тижня)(?![а-яіїєґ])/i;
// Palavras de tempo proibidas só numa língua: em indonésio «jam» é «hora» (e «relógio»), mas em inglês é «compota»; «hari», «tahun», «bulan»
// e «minggu» também valem com se-/ber- e -an (sehari, bertahun-tahun, bulanan).
// Em árabe (\b não serve: só conhece letras latinas) a palavra é limitada por não-letras árabes; vale com os prefixos و ف ب ل ك ال لل
// e os sufixos pronominais (ه ها هم هما هن نا ك كم ي), no singular, dual e plural (dia يوم, hora ساعة, ano سنة/عام, mês شهر, semana أسبوع).
// Em russo (\b também não serve: é cirílico) a palavra inteira, limitada por não-letras russas: dia (день), hora (час), ano (год, лет),
// mês (месяц), semana (неделя) e «сутки», em todos os casos, singular e plural, e os compostos com пол-, полу-, еже- ou um número
// (полдня, ежедневно, двухлетний, многолетний, шестимесячный). Não contam «сейчас», «сегодня», «летний» (de verão) nem «годный».
const DADOS_PROVA_PROIBIDO_RU = /(?:^|[^а-яё])(?:день|дн(?:я|ю|ём|ем|е|и|ей|ям|ями|ях)|час(?:а|у|ом|е|ы|ов|ам|ами|ах)?|часов[а-яё]+|год(?:а|у|ом|е|ы|ов|ам|ами|ах)?|годов[а-яё]+|лет|месяц(?:а|у|ем|е|ы|ев|ам|ами|ах)?|недел(?:я|и|е|ю|ей|ею|ь|ям|ями|ях)|сут(?:ки|ок|кам|ками|ках)|(?:пол-?|полу|еже|одно|двух|трёх|трех|четырёх|четырех|пяти|шести|семи|восьми|девяти|десяти|много|несколько|сто)(?:дн|час|год|лет|месяц|месяч|недел|сут)[а-яё]*)(?![а-яё])/i;
// Em hindi (\b também não serve: é Devanagari) a palavra inteira, limitada por não-letras Devanagari (o danda «।» conta como pontuação):
// dia (दिन, दिनों, दिनभर, दैनिक, रोज़ाना), hora (घंटा/घण्टा, घंटे, घंटों), ano (साल, सालों, सालाना, वर्ष, वर्षों, वार्षिक, बरस, बरसों),
// mês (महीना, महीने, महीनों, माह, मासिक) e semana (सप्ताह, साप्ताहिक, हफ़्ता/हफ्ता, हफ़्ते, हफ़्तों), com e sem nukta. Não contam
// «वर्षा» (chuva), «मसाला», «समय», «शाम», «सुबह» nem «देर». As cores em hindi: युवा, सुनहरा, एंबर (também «अंबर», que é «céu»,
// e por isso a cor se escreve «एंबर»), ताँबई (e o metal «ताँबा»).
const DADOS_PROVA_PROIBIDO_HI = /(?:^|[^\u0900-\u0963\u0966-\u097F])(?:दिन|दिनों|दिनभर|दिन-भर|दैनिक|रोज़ाना|घंटा|घंटे|घंटों|घण्टा|घण्टे|घण्टों|साल|सालों|सालाना|सालभर|साल-भर|वर्ष|वर्षों|वार्षिक|बरस|बरसों|महीना|महीने|महीनों|माह|मासिक|सप्ताह|सप्ताहों|साप्ताहिक|हफ़्ता|हफ़्ते|हफ़्तों|हफ्ता|हफ्ते|हफ्तों)(?![\u0900-\u0963\u0966-\u097F])/;
const DADOS_PROVA_PROIBIDO_POR_LINGUA = {
  ind: /\b(?:se|ber)?(?:hari|jam|tahun|bulan|minggu|pekan)(?:an)?\b/i,
  ru: DADOS_PROVA_PROIBIDO_RU,
  hi: DADOS_PROVA_PROIBIDO_HI,
  ar: /(?:^|[^\u0621-\u064A])[وف]?(?:لل|[بلك]?(?:ال)?)(?:(?:يوم|يوما|يومي|يومية|يوميا|[أا]يام|[أا]ياما|يومين|يومان|ساعة|ساعات|ساعتين|ساعتان|سنة|سنوات|سنين|سنتين|سنتان|سنوي|سنوية|سنويا|عام|عاما|[أا]عوام|[أا]عواما|عامين|عامان|شهر|شهرا|[أا]شهر|[أا]شهرا|شهور|شهورا|شهرين|شهران|شهري|شهرية|شهريا|[أا]سبوع|[أا]سبوعا|[أا]سابيع|[أا]سبوعين|[أا]سبوعان|[أا]سبوعي|[أا]سبوعية|[أا]سبوعيا)(?:ه|ها|هم|هما|هن|نا|ك|كم|ي)?|(?:ساعت|سنت)(?:ه|ها|هم|هما|هن|نا|ك|كم|ي))(?![\u0621-\u064A])/
};
const DADOS_PROVA_CORES = {
  1: { pt: /jove(m|ns)/i, ptbr: /jove(m|ns)/i, en: /young/i, es: /joven/i, fr: /jeunes?\b/i, de: /jung/i, it: /giovan/i, uk: /молод/i, ind: /\b(?:ter)?muda\b/i, ar: /(?:^|[^\u0621-\u064A])[وف]?(?:لل|[بلك]?(?:ال)?)فتي(?:ة|ا)?(?![\u0621-\u064A])/, ru: /молод/i, hi: /(?:^|[^\u0900-\u0963\u0966-\u097F])युवा(?![\u0900-\u0963\u0966-\u097F])/ },
  2: { pt: /dourad/i, ptbr: /dourad/i, en: /golden/i, es: /dorad/i, fr: /dor[ée]e?s?(?![a-zà-ÿ])/i, de: /gold/i, it: /dorat[oaie]/i, uk: /золот/i, ind: /\b(?:ke)?emas(?:an)?\b/i, ar: /ذهب/, ru: /золот/i, hi: /सुनहर/ },
  3: { pt: /[âa]mbar/i, ptbr: /[âa]mbar/i, en: /amber/i, es: /[áa]mbar/i, fr: /ambr[ée]e?s?(?![a-zà-ÿ])/i, de: /bernstein/i, it: /\bambr(a|ato|ata|ati|ate)\b/i, uk: /бурштин/i, ind: /\bambar\b/i, ar: /كهرمان/, ru: /янтар/i, hi: /एंबर|एम्बर|अंबर|अम्बर/ },
  4: { pt: /cobre|acobread/i, ptbr: /cobre|acobread/i, en: /copper/i, es: /cobr[ei]/i, fr: /cuivr/i, de: /kupfer/i, it: /\bram(e|ato|ata|ati|ate)\b/i, uk: /мідн|(?:^|[^а-яіїєґ])мід(?:ь|і|дю)(?![а-яіїєґ])/i, ind: /\btembaga\b/i, ar: /نحاس/, ru: /медн|(?:^|[^а-яё])мед(?:ь|и|ью)(?![а-яё])/i, hi: /ताँब|तांब|ताम्ब/ }
};

function dadosMotivoProva(e) {
  if (typeof PROVA_DESCRICOES === 'undefined' || typeof PROVA_ENSINO === 'undefined') return 'o jogo ainda não tem as listas da Prova às cegas (js/prova.js; ordem dos scripts)';
  if (dadosJaTemId(PROVA_DESCRICOES, e.id) || Object.keys(PROVA_ENSINO).some(function (k) { return PROVA_ENSINO[k].id === e.id; })) return 'já existe uma entrada da prova com este id';
  if (!Number.isInteger(e.cor) || e.cor < 1 || e.cor > 4) return 'a cor devia ser um inteiro de 1 a 4 (Jovem, Dourado, Âmbar, Cobre)';
  if (e.ensino !== undefined && e.ensino !== true) return 'ensino, se existir, devia ser true';
  const m = dadosMotivoTexto3(e.texto, 'o texto');
  if (m) return m;
  const linguas = dadosLinguasDe(e.texto);
  for (let i = 0; i < linguas.length; i++) {
    const l = linguas[i], txt = e.texto[l];
    if (DADOS_PROVA_PROIBIDO.test(txt) || (DADOS_PROVA_PROIBIDO_POR_LINGUA[l] && DADOS_PROVA_PROIBIDO_POR_LINGUA[l].test(txt))) return 'o texto em ' + l + ' tem números, «dias», «horas», «anos» ou «Fygmo»';
    for (let c = 1; c <= 4; c++) {
      const tem = DADOS_PROVA_CORES[c][l].test(txt);
      if (e.ensino === true && c === e.cor && !tem) return 'a linha que ensina devia dizer o nome da sua cor (em ' + l + ')';
      if (tem && (e.ensino !== true || c !== e.cor)) return 'o texto em ' + l + ' diz o nome de uma cor (' + c + '): ' + (e.ensino ? 'a linha que ensina só diz a sua' : 'uma descrição não pode dar a resposta');
    }
  }
  if (e.ensino === true && PROVA_ENSINO[e.cor]) return 'já existe a linha que ensina esta cor';
  return null;
}

function dadosInserirProva(e) {
  const texto = { pt: e.texto.pt, en: e.texto.en, es: e.texto.es };
  if (e.texto.fr !== undefined) texto.fr = e.texto.fr;
  if (e.texto.ptbr !== undefined) texto.ptbr = e.texto.ptbr;
  if (e.texto.de !== undefined) texto.de = e.texto.de;
  if (e.texto.it !== undefined) texto.it = e.texto.it;
  if (e.texto.uk !== undefined) texto.uk = e.texto.uk;
  if (e.texto.ru !== undefined) texto.ru = e.texto.ru;
  if (e.texto.hi !== undefined) texto.hi = e.texto.hi;
  if (e.texto.ind !== undefined) texto.ind = e.texto.ind;
  if (e.texto.ar !== undefined) texto.ar = e.texto.ar;
  if (e.ensino === true) PROVA_ENSINO[e.cor] = { id: e.id, texto: texto };
  else PROVA_DESCRICOES.push({ id: e.id, cor: e.cor, texto: texto });
}

// Objetivo de dados: o id não colide com nenhum objetivo (de código ou de dados), o evento é dos permitidos, o alvo é um inteiro de 1 a 10
// (menos nos eventos de uma vez por dia) e o texto, nas 3 línguas, traz o número do alvo em algarismos (e só esse).
function dadosMotivoObjetivo(e) {
  if (typeof objetivoEntrada !== 'function' || typeof objetivoRegistarDeDados !== 'function' || typeof OBJETIVOS_EVENTOS_DADOS === 'undefined') return 'o jogo ainda não tem js/objetivos.js (ordem dos scripts)';
  if (objetivoEntrada(e.id) !== null) return 'já existe um objetivo com este id';
  if (!dadosTemTexto(e.evento) || OBJETIVOS_EVENTOS_DADOS.indexOf(e.evento) === -1) return 'o evento "' + e.evento + '" não é de um objetivo permitido (' + OBJETIVOS_EVENTOS_DADOS.join(', ') + ')';
  if (!Number.isInteger(e.alvo) || e.alvo < 1 || e.alvo > OBJETIVOS_ALVO_MAXIMO) return 'o alvo devia ser um inteiro de 1 a ' + OBJETIVOS_ALVO_MAXIMO;
  if (e.alvo > objetivoAlvoMaximo(e.evento)) return 'o evento ' + e.evento + ' só se faz ' + objetivoAlvoMaximo(e.evento) + ' vez por dia: o alvo não pode ser ' + e.alvo;
  const m = dadosMotivoTexto3(e.texto, 'o texto');
  if (m) return m;
  const linguasObj = dadosLinguasDe(e.texto);
  for (let i = 0; i < linguasObj.length; i++) {
    const l = linguasObj[i];
    const numeros = e.texto[l].match(/\d+/g) || [];
    if (numeros.length === 0) return 'o texto em ' + l + ' devia trazer o número do alvo (' + e.alvo + ') em algarismos';
    if (numeros.length > 1) return 'o texto em ' + l + ' tem mais de um número: só deve trazer o do alvo (' + e.alvo + ')';
    if (numeros[0] !== String(e.alvo)) return 'o número do texto em ' + l + ' (' + numeros[0] + ') não bate com o alvo (' + e.alvo + ')';
  }
  return null;
}

function dadosInserirObjetivo(e) {
  objetivoRegistarDeDados(e);
}

// Rima do dia: um verso por entrada, em cada língua { linha1, linha2 (com UM «___»), certa, erradas: [do Fygmo, normal] }. Só confere a forma:
// não consegue (nem tenta) saber se as palavras rimam.
const DADOS_RIMA_BRANCO = '___';
function dadosMotivoRimaLingua(r, l) {
  if (!dadosEObjeto(r)) return 'falta o verso em ' + l + ' ({ linha1, linha2, certa, erradas })';
  if (!dadosTemTexto(r.linha1)) return 'falta a linha1 em ' + l;
  if (!dadosTemTexto(r.linha2)) return 'falta a linha2 em ' + l;
  if (r.linha1.indexOf(DADOS_RIMA_BRANCO) !== -1) return 'a linha1 em ' + l + ' não devia ter «___» (só a linha2 tem o espaço em branco)';
  if (r.linha2.split(DADOS_RIMA_BRANCO).length !== 2) return 'a linha2 em ' + l + ' devia ter exatamente um «___»';
  if (!Array.isArray(r.erradas) || r.erradas.length !== 2) return 'as erradas em ' + l + ' deviam ser uma lista de 2 palavras (a do Fygmo e a normal)';
  const palavras = [r.certa, r.erradas[0], r.erradas[1]];
  const nomes = ['a certa', 'a errada do Fygmo', 'a errada normal'];
  for (let i = 0; i < palavras.length; i++) {
    if (!dadosTemTexto(palavras[i])) return 'falta ' + nomes[i] + ' em ' + l;
    if (palavras[i] !== palavras[i].trim() || /\s/.test(palavras[i])) return nomes[i] + ' em ' + l + ' devia ser uma só palavra, sem espaços';
  }
  const chaves = palavras.map(function (p) { return p.toLowerCase(); });
  if (new Set(chaves).size !== 3) return 'as 3 palavras em ' + l + ' devem ser diferentes entre si';
  const todos = [r.linha1, r.linha2].concat(palavras).join(' ');
  if (/[<>&]/.test(todos)) return 'o texto em ' + l + ' tem < > ou & (podem partir os cartões)';
  return null;
}

function dadosMotivoRima(e) {
  if (typeof RIMAS === 'undefined') return 'o jogo ainda não tem a lista RIMAS (js/rima.js; ordem dos scripts)';
  if (dadosJaTemId(RIMAS, e.id)) return 'já existe uma rima com este id';
  const linguas = dadosLinguasDe(e);
  for (let i = 0; i < linguas.length; i++) {
    const m = dadosMotivoRimaLingua(e[linguas[i]], linguas[i]);
    if (m) return m;
  }
  return null;
}

function dadosInserirRima(e) {
  const rima = { id: e.id };
  const linguas = dadosLinguasDe(e);
  linguas.forEach(function (l) {
    const r = e[l];
    rima[l] = { linha1: r.linha1, linha2: r.linha2, certa: r.certa, erradas: [r.erradas[0], r.erradas[1]] };
  });
  RIMAS.push(rima);
}

const DADOS_CONFERIDORES = { visitas: dadosMotivoVisita, niveis: dadosMotivoNivel, historias: dadosMotivoHistoria, capitulos: dadosMotivoCapitulo, enciclopedia: dadosMotivoEnciclopedia, palavras: dadosMotivoPalavra, provas: dadosMotivoProva, objetivos: dadosMotivoObjetivo, rimas: dadosMotivoRima };
const DADOS_INSERTORES = { visitas: dadosInserirVisita, niveis: dadosInserirNivel, historias: dadosInserirHistoria, capitulos: dadosInserirCapitulo, enciclopedia: dadosInserirEnciclopedia, palavras: dadosInserirPalavra, provas: dadosInserirProva, objetivos: dadosInserirObjetivo, rimas: dadosInserirRima };

// Acrescenta UMA entrada. Devolve true se entrou, false se foi ignorada (com um console.warn
// a dizer porquê). Nunca lança erro.
function dadosAcrescentar(tipo, entrada) {
  try {
    if (DADOS_TIPOS.indexOf(tipo) === -1) { dadosAvisar(tipo, entrada, 'tipo desconhecido (' + DADOS_TIPOS.join(', ') + ')'); return false; }
    if (!dadosEObjeto(entrada)) { dadosAvisar(tipo, entrada, 'a entrada não é um objeto'); return false; }
    if (!dadosTemTexto(entrada.id)) { dadosAvisar(tipo, entrada, 'falta o id'); return false; }
    if (!DADOS_FORMATO_ID.test(entrada.id)) { dadosAvisar(tipo, entrada, 'o id devia ter só a-z, 0-9 e _'); return false; }
    if (DADOS_ACRESCENTADOS[tipo].some(function (x) { return x.id === entrada.id; })) { dadosAvisar(tipo, entrada, 'este id já foi acrescentado'); return false; }
    const motivo = DADOS_CONFERIDORES[tipo](entrada);
    if (motivo) { dadosAvisar(tipo, entrada, motivo); return false; }
    DADOS_INSERTORES[tipo](entrada);
    DADOS_ACRESCENTADOS[tipo].push(tipo === 'historias' ? { id: entrada.id, nivel: entrada.nivel } : { id: entrada.id });
    return true;
  } catch (e) {
    dadosAvisar(tipo, entrada, 'erro inesperado');
    return false;
  }
}
