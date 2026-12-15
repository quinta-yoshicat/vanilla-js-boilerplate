#!/usr/bin/env node
// Exporta, para revisão por falantes nativos, TODOS os textos que o jogador lê numa língua, ao lado do original em português.
// Não é um teste e não muda nada do jogo: só lê os js/ e os dados/ (abre o jogo real num ambiente simulado, como os
// verificar-*.js, com scripts/_jogo-vm.js) e escreve revisao/<lingua>.json, uma pasta que o jogo não carrega.
//
// Uso: node scripts/exportar-revisao.js <lingua>
//   <lingua>: it, uk, ru, hi, ind, ar, fr, de, ptbr, en ou es.
//
// O ficheiro tem { lingua, textos: [ { grupo, id, pt, texto } ], resumo }:
//   grupo  de onde é o texto, pela ordem do jogo: menus e mensagens, Proteger, capítulos, visitas, encomendas, festas, Estrada,
//          Caderno, e os de dados/: níveis, histórias, capítulos (dados), objetivos, palavras, provas, Enciclopédia, rimas.
//   id     o ficheiro e o sítio de onde vem (ex.: «js/i18n.js › menu.vinha», «dados/enciclopedia.js › verde_1908 › texto»).
//   pt     o original em português.
//   texto  o texto na língua pedida, tal como está no jogo (null se essa língua ainda não o tiver: o jogo mostra o pt).
// Os {marcadores} e as tags ficam como estão. Os textos que no jogo são funções (ex.: as falas do Proteger que dizem o nome do
// porco) saem com o marcador do argumento ({porco}); se a função tiver outra forma sem o argumento, sai também essa (id «… (sem porco)»).
// No fim, «resumo» conta os textos por grupo (e quantos não têm texto na língua pedida).
// Se aparecer no jogo uma lista nova com textos { pt, … } que nenhum grupo cobre, o script pára com erro (para não faltar nada).
'use strict';
const fs = require('fs');
const path = require('path');
const { abrirJogo } = require('./_jogo-vm');

const RAIZ = path.join(__dirname, '..');
const LINGUAS = ['it', 'uk', 'ru', 'hi', 'ind', 'ar', 'fr', 'de', 'ptbr', 'en', 'es'];

// Listas que têm textos { pt, … } mas que o jogador não lê como texto (não entram na revisão).
const NAO_SAO_TEXTO = {
  LOCALE_DO_IDIOMA: 'o formato das datas de cada língua',
  DADOS_PROVA_CORES: 'as palavras que o validador das provas recusa',
  VISITAS_TEXTO_POR_ESCREVER: 'o marcador «[por escrever]» das visitas ainda sem texto'
};

// Os grupos, pela ordem do jogo. Cada fonte: [constante, ficheiro, tipo de dados/ que também a enche (ou null), rótulo no id (ou
// nada)]. O rótulo distingue as listas de um mesmo grupo que usam as mesmas chaves (ex.: a fala do pedido e a do obrigado).
const GRUPOS = [
  ['menus e mensagens', [['TRANSLATIONS', 'js/i18n.js', null]]],
  ['Proteger', [['PROTEGER_STRINGS', 'js/proteger.js', null]]],
  ['capítulos', [['CAPITULOS_STRINGS', 'js/capitulos.js', null]]],
  ['visitas', [['VISITAS_PERSONAGENS', 'js/visitas.js', null, 'personagens'], ['VISITAS', 'js/visitas.js', 'visitas', 'visitas'], ['VISITAS_BAGACEIRA_FALAS', 'js/visitas.js', null, 'bagaceira']]],
  ['encomendas', [['ENCOMENDAS_FALAS_PEDIDO', 'js/encomendas.js', null, 'pedido'], ['ENCOMENDAS_FALAS_OBRIGADO', 'js/encomendas.js', null, 'obrigado']]],
  ['festas', [['FESTAS_STRINGS', 'js/festas.js', null]]],
  ['Estrada', [['ESTRADA_VIZINHOS', 'js/estrada-dados.js', null, 'vizinhos'], ['ESTRADA_BENS', 'js/estrada-dados.js', null, 'bens'], ['ESTRADA_PEDIDO_FALAS', 'js/estrada-dados.js', null, 'falas do pedido'], ['ESTRADA_OFERTA_FALAS', 'js/estrada-dados.js', null, 'falas da oferta']]],
  ['Caderno', [['CADERNO_PAGINAS', 'js/caderno.js', null]]],
  ['níveis', [['NIVEIS_CONFIG', 'js/niveis.js', 'niveis']]],
  ['histórias', [['HISTORIA_NIVEIS', 'js/historia.js', 'historias']]],
  ['capítulos (dados)', [['CAPITULOS_CONFIG', 'js/capitulos.js', 'capitulos']]],
  ['objetivos', [['OBJETIVOS_POOL_A', 'js/objetivos.js', 'objetivos'], ['OBJETIVOS_POOL_B', 'js/objetivos.js', 'objetivos']]],
  ['palavras', [['PALAVRAS_DA_QUINTA', 'js/palavras.js', 'palavras']]],
  ['provas', [['PROVA_ENSINO', 'js/prova.js', 'provas'], ['PROVA_DESCRICOES', 'js/prova.js', 'provas']]],
  ['Enciclopédia', [['ENCYCLOPEDIA_ENTRIES', 'js/explorar.js', 'enciclopedia']]],
  ['rimas', [['RIMAS', 'js/rima.js', 'rimas']]]
];
// Na Enciclopédia só o título e o texto são para ler (imagem, meses, nível… não).
const CAMPOS_ENCICLOPEDIA = ['titulo', 'texto'];

function abrir() {
  const g = abrirJogo({ explorar: true });
  ['proteger.js', 'encomendas.js', 'festas.js', 'estrada-dados.js', 'caderno.js'].forEach(function (f) {
    g.ev(fs.readFileSync(path.join(RAIZ, 'js', f), 'utf8'));
  });
  return g;
}

// Os nomes das constantes (MAIÚSCULAS) de todos os js/, como nos verificar-lingua-*.js.
function nomesDasConstantes() {
  const nomes = [];
  fs.readdirSync(path.join(RAIZ, 'js')).forEach(function (f) {
    if (!/\.js$/.test(f)) return;
    (fs.readFileSync(path.join(RAIZ, 'js', f), 'utf8').match(/^(?:const|let|var) [A-Z][A-Z0-9_]+(?= =)/gm) || []).forEach(function (m) { nomes.push(m.split(' ')[1]); });
  });
  return nomes;
}

function nomesDosParametros(fn) {
  const m = /^[^(]*\(([^)]*)\)/.exec(Function.prototype.toString.call(fn));
  return m ? m[1].split(',').map(function (s) { return s.trim(); }).filter(Boolean) : [];
}

// Uma folha (texto ou função) em variantes { sufixo, texto }. Uma função dá o texto com {argumento}; se, sem argumentos,
// der outro texto (outra forma da frase), dá também essa variante.
function variantes(v) {
  if (typeof v === 'string') return [{ sufixo: '', texto: v }];
  if (typeof v !== 'function') return [];
  const params = nomesDosParametros(v);
  const r = [];
  let com = null;
  try { com = v.apply(null, params.map(function (p) { return '{' + p + '}'; })); } catch (e) { com = null; }
  if (typeof com === 'string') r.push({ sufixo: '', texto: com });
  if (params.length) {
    let sem = null;
    try { sem = v.apply(null, params.map(function () { return undefined; })); } catch (e) { sem = null; }
    if (typeof sem === 'string' && sem !== com && !/undefined|NaN/.test(sem)) r.push({ sufixo: ' (sem ' + params.join(', ') + ')', texto: sem });
  }
  return r;
}

// As folhas de uma subárvore de textos: [{ caminho: [...], valor }]. Nas listas usa-se o id do elemento, se o tiver.
function folhas(o, caminho, r) {
  if (typeof o === 'string' || typeof o === 'function') { r.push({ caminho: caminho, valor: o }); return r; }
  if (!o || typeof o !== 'object') return r;
  if (Array.isArray(o)) o.forEach(function (x, i) { folhas(x, caminho.concat([x && typeof x === 'object' && typeof x.id === 'string' ? x.id : String(i + 1)]), r); });
  else Object.keys(o).forEach(function (k) { folhas(o[k], caminho.concat([k]), r); });
  return r;
}

// O valor no mesmo caminho, mas noutra subárvore (a da língua pedida). Nas listas procura pelo id, depois pela posição.
function noCaminho(o, caminho) {
  let x = o;
  for (let i = 0; i < caminho.length; i++) {
    if (x === null || x === undefined) return undefined;
    const k = caminho[i];
    if (Array.isArray(x)) {
      const porId = x.filter(function (e) { return e && typeof e === 'object' && e.id === k; })[0];
      x = porId !== undefined ? porId : (/^\d+$/.test(k) ? x[Number(k) - 1] : undefined);
    } else if (typeof x === 'object') x = Object.prototype.hasOwnProperty.call(x, k) ? x[k] : undefined;
    else return undefined;
  }
  return x;
}

function exportar(lingua) {
  if (LINGUAS.indexOf(lingua) === -1) throw new Error('língua desconhecida: «' + lingua + '» (usa uma de: ' + LINGUAS.join(', ') + ')');
  const g = abrir();
  const acrescentados = g.ev('DADOS_ACRESCENTADOS');
  const textos = [];
  const cobertos = new Set(); // os objetos { pt, … } já exportados (para a verificação de cobertura)

  function origem(ficheiro, tipo, chave) {
    if (!tipo || !acrescentados[tipo]) return ficheiro;
    const deDados = acrescentados[tipo].some(function (x) { return tipo === 'historias' ? String(x.nivel) === String(chave) : x.id === chave; });
    return deDados ? 'dados/' + (tipo === 'niveis' ? 'niveis' : tipo) + '.js' : ficheiro;
  }

  function emitir(grupo, idBase, pt, alvo) {
    folhas(pt, [], []).forEach(function (f) {
      const outro = noCaminho(alvo, f.caminho);
      const vsPt = variantes(f.valor);
      const vsLingua = variantes(outro);
      vsPt.forEach(function (v) {
        const par = vsLingua.filter(function (w) { return w.sufixo === v.sufixo; })[0];
        const id = idBase.concat(f.caminho).join(' › ') + v.sufixo;
        textos.push({ grupo: grupo, id: id, pt: v.texto, texto: par ? par.texto : null });
      });
    });
  }

  // HISTORIA_NIVEIS é { nível: [falas] }: no id diz-se «nível N › fala M».
  let historias = null;
  function eListaDeHistorias(o, idBase) { return o === historias && idBase.length === 0; }

  // Anda por uma estrutura e exporta cada objeto { pt, … } (o pt e a língua pedida, folha a folha).
  function andar(grupo, o, idBase, ficheiro, tipo, chaveTopo, vistos) {
    if (!o || typeof o !== 'object' || vistos.has(o)) return;
    vistos.add(o);
    if (Object.prototype.hasOwnProperty.call(o, 'pt') && (typeof o.pt === 'string' || typeof o.pt === 'function' || (o.pt && typeof o.pt === 'object'))) {
      cobertos.add(o);
      emitir(grupo, [origem(ficheiro, tipo, chaveTopo)].concat(idBase), o.pt, o[lingua]);
      return;
    }
    const chaves = Array.isArray(o) ? o.map(function (x, i) { return i; }) : Object.keys(o);
    chaves.forEach(function (k) {
      const x = o[k];
      const temId = x && typeof x === 'object' && typeof x.id === 'string';
      let nome = Array.isArray(o) ? (temId ? x.id : String(k + 1)) : k;
      // A chave de topo (para saber se veio de dados/): o id da entrada, se o tiver; nas histórias, o número do nível.
      const topo = chaveTopo !== undefined ? chaveTopo : (temId ? x.id : nome);
      if (eListaDeHistorias(o, idBase)) nome = 'nível ' + k;
      else if (Array.isArray(o) && idBase.length === 1 && /^nível /.test(idBase[0])) nome = 'fala ' + (k + 1);
      else if (!Array.isArray(o) && temId && x.id !== k) nome = k + ' (' + x.id + ')';
      andar(grupo, x, idBase.concat([nome]), ficheiro, tipo, topo, vistos);
    });
  }

  GRUPOS.forEach(function (gr) {
    const grupo = gr[0];
    gr[1].forEach(function (fonte) {
      const nome = fonte[0], ficheiro = fonte[1], tipo = fonte[2], rotulo = fonte[3] ? [fonte[3]] : [];
      const valor = g.ev('typeof ' + nome + ' === "undefined" ? undefined : ' + nome);
      if (valor === undefined) throw new Error('o jogo não tem a lista ' + nome + ' (' + ficheiro + ')');
      if (nome === 'ENCYCLOPEDIA_ENTRIES') {
        cobertos.add(valor);
        const alvo = valor[lingua] || [];
        valor.pt.forEach(function (e) {
          const outra = alvo.filter(function (x) { return x.id === e.id; })[0];
          const so = function (x) { const r = {}; if (x) CAMPOS_ENCICLOPEDIA.forEach(function (c) { if (x[c] !== undefined) r[c] = x[c]; }); return r; };
          emitir(grupo, [origem(ficheiro, tipo, e.id), e.id], so(e), outra ? so(outra) : undefined);
        });
        return;
      }
      if (nome === 'TRANSLATIONS' || nome === 'PROTEGER_STRINGS' || nome === 'CAPITULOS_STRINGS') {
        cobertos.add(valor);
        emitir(grupo, [ficheiro], valor.pt, valor[lingua]);
        return;
      }
      if (nome === 'HISTORIA_NIVEIS') historias = valor;
      andar(grupo, valor, rotulo, ficheiro, tipo, undefined, new Set());
    });
  });

  // Cobertura: cada objeto { pt, … } das constantes do jogo tem de estar num grupo (ou ser uma das que não são texto).
  const vistos = new Set();
  const faltas = [];
  function procurar(o, onde, d) {
    if (!o || typeof o !== 'object' || vistos.has(o) || d > 12) return;
    vistos.add(o);
    if (cobertos.has(o)) return;
    if (Object.prototype.hasOwnProperty.call(o, 'pt') && (typeof o.pt === 'string' || typeof o.pt === 'function' || (o.pt && typeof o.pt === 'object'))) { faltas.push(onde); return; }
    Object.keys(o).forEach(function (k) { procurar(o[k], onde + '.' + k, d + 1); });
  }
  nomesDasConstantes().forEach(function (n) {
    if (NAO_SAO_TEXTO[n]) return;
    let v;
    try { v = g.ev(n); } catch (e) { return; }
    procurar(v, n, 0);
  });
  if (faltas.length) throw new Error('há textos do jogo fora dos grupos (acrescenta-os a GRUPOS em scripts/exportar-revisao.js): ' + faltas.slice(0, 10).join(', ') + (faltas.length > 10 ? ' … (' + faltas.length + ')' : ''));

  const repetidos = textos.map(function (x) { return x.id; }).filter(function (id, i, a) { return a.indexOf(id) !== i; });
  if (repetidos.length) throw new Error('ids repetidos (cada texto precisa de um id só seu): ' + repetidos.slice(0, 5).join(', '));

  const porGrupo = {};
  GRUPOS.forEach(function (gr) { porGrupo[gr[0]] = { textos: 0, semTexto: 0 }; });
  textos.forEach(function (t) { porGrupo[t.grupo].textos++; if (t.texto === null) porGrupo[t.grupo].semTexto++; });
  const resumo = {
    grupos: GRUPOS.map(function (gr) { return { grupo: gr[0], textos: porGrupo[gr[0]].textos, semTexto: porGrupo[gr[0]].semTexto }; }),
    total: textos.length,
    semTexto: textos.filter(function (t) { return t.texto === null; }).length
  };
  return { lingua: lingua, textos: textos, resumo: resumo };
}

if (require.main === module) {
  const lingua = process.argv[2];
  if (!lingua) { console.log('Uso: node scripts/exportar-revisao.js <lingua>   (' + LINGUAS.join(', ') + ')'); process.exit(1); }
  let r;
  try { r = exportar(lingua); } catch (e) { console.log('ERRO: ' + e.message); process.exit(1); }
  const pasta = path.join(RAIZ, 'revisao');
  fs.mkdirSync(pasta, { recursive: true });
  const ficheiro = path.join(pasta, lingua + '.json');
  fs.writeFileSync(ficheiro, JSON.stringify(r, null, 2) + '\n');
  console.log('Escrito ' + path.relative(RAIZ, ficheiro) + ': ' + r.resumo.total + ' textos (' + r.resumo.semTexto + ' sem texto em ' + lingua + ').');
  r.resumo.grupos.forEach(function (x) { console.log('  ' + x.grupo + ': ' + x.textos + (x.semTexto ? ' (' + x.semTexto + ' sem texto)' : '')); });
}

module.exports = { exportar, LINGUAS, GRUPOS };
