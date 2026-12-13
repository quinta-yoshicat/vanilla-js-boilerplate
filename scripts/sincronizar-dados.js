#!/usr/bin/env node
// Sincroniza o que depende dos ficheiros de dados/ (ver dados/LEIAME.md). Só trata os ficheiros dados/*.js e o index.html
// (nunca os js/*.js): não muda nada no jogo.
//
// Compara a pasta dados/ de agora (a árvore de trabalho) com a de uma «base» (o ramo para onde a PR vai, por omissão
// origin/master) e confere oito regras:
//   1. todo o ficheiro dados/*.js mudado (ou novo) está carregado no index.html por um <script src="dados/ficheiro.js?v=N">;
//   2. o ?v=N desse ficheiro subiu em relação ao da base (sem isso, quem já abriu o jogo continua a ver a versão antiga em cache);
//   3. nenhum id publicado desapareceu: os ids que a base tinha em cada tipo (visitas, níveis, histórias, ...) continuam todos lá
//      (apagar ou mudar o nome de um id publicado parte os saves de quem já o tem);
//   4. nos objetivos, o alvo e o texto de um id publicado nunca mudam (o número do alvo está escrito no texto: quem quiser outro
//      alvo cria outro id).
//
// Uso:
//   node scripts/sincronizar-dados.js --verificar [--base <ramo>]   só lê (é o que a CI corre); sai com 1 se alguma regra falhar
//   node scripts/sincronizar-dados.js --aplicar [--base <ramo>]     sobe o ?v= que falta no index.html, acrescenta ao instantâneo os ids
//                                                                   novos (nunca tira nenhum) e volta a verificar; não faz commit
//   --raiz <pasta>   corre sobre outro repositório (é o que o teste usa); por omissão, o deste projeto
//
// O --aplicar só sabe resolver a regra 2 (só mexe no número do ?v= que já existe) e a 7 (só acrescenta ids ao instantâneo). As outras
// (ficheiro sem linha no index.html, id apagado, alvo ou texto mudados) são decisões de quem escreve a PR: o script diz o que está mal
// e sai com 1.
// A base é o ponto onde a branch se separou do ramo (git merge-base), por isso o que entrou entretanto no ramo não conta como mudança.
// Códigos de saída: 0 = tudo certo, 1 = alguma regra falha, 2 = não foi possível ler a base (sem git, sem o ramo, sem rede).
// Sem dependências: só Node e git.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const COMANDO_APLICAR = 'node scripts/sincronizar-dados.js --aplicar';
const INSTANTANEO = 'dados/ids-publicados.json';
// Os tipos de dados/ (a ordem em que ficam escritos no instantâneo).
const TIPOS = ['visitas', 'niveis', 'historias', 'capitulos', 'enciclopedia', 'palavras', 'provas', 'objetivos', 'rimas'];

function lerArgumentos(argv) {
  const r = { modo: null, base: null, raiz: path.join(__dirname, '..'), erro: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--verificar' || a === '--aplicar') {
      if (r.modo && r.modo !== a) r.erro = 'use só um dos modos: --verificar ou --aplicar';
      r.modo = a;
    } else if (a === '--base' || a === '--raiz') {
      if (i + 1 >= argv.length) { r.erro = a + ' precisa de um valor'; break; }
      if (a === '--base') r.base = argv[++i]; else r.raiz = path.resolve(argv[++i]);
    } else {
      r.erro = 'argumento desconhecido: ' + a;
    }
  }
  if (!r.modo && !r.erro) r.erro = 'falta o modo: --verificar ou --aplicar';
  return r;
}

function git(raiz, args, opcoes) {
  return execFileSync('git', args, Object.assign({ cwd: raiz, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 * 1024 * 1024 }, opcoes || {}));
}
function gitOk(raiz, args) {
  try { return git(raiz, args).trim(); } catch (e) { return null; }
}

// Resolve a base: o commit onde a branch atual se separou do ramo (ou o próprio ramo, se não houver ponto comum).
// Devolve { commit, nome } ou { erro }.
function resolverBase(raiz, pedida) {
  const ramo = pedida || (gitOk(raiz, ['rev-parse', '--verify', '--quiet', 'origin/master^{commit}']) ? 'origin/master' : 'master');
  let commit = gitOk(raiz, ['rev-parse', '--verify', '--quiet', ramo + '^{commit}']);
  if (!commit) {
    // Um clone sem o ramo (ex.: origin/master): tenta ir buscá-lo uma vez.
    const m = /^origin\/(.+)$/.exec(ramo);
    if (m) {
      try { git(raiz, ['fetch', '--no-tags', 'origin', m[1] + ':refs/remotes/origin/' + m[1]]); } catch (e) { /* sem rede ou sem origin */ }
      commit = gitOk(raiz, ['rev-parse', '--verify', '--quiet', ramo + '^{commit}']);
    }
  }
  if (!commit) return { erro: 'Não consegui ler a base «' + ramo + '» (não existe neste clone e não a consegui ir buscar). Indica outra com --base <ramo>.' };
  const comum = gitOk(raiz, ['merge-base', commit, 'HEAD']);
  return { commit: comum || commit, nome: ramo };
}

function lerNaBase(raiz, commit, ficheiro) {
  try { return git(raiz, ['show', commit + ':' + ficheiro]); } catch (e) { return null; }
}
function lerAgora(raiz, ficheiro) {
  const c = path.join(raiz, ficheiro);
  return fs.existsSync(c) ? fs.readFileSync(c, 'utf8') : null;
}

// Os nomes dos ficheiros dados/*.js (só a pasta, sem subpastas) na base e agora.
function ficheirosDeDados(raiz, commit) {
  const nomes = new Set();
  const naBase = gitOk(raiz, ['ls-tree', '--name-only', commit, 'dados/']);
  (naBase || '').split('\n').forEach(function (l) { if (/^dados\/[^/]+\.js$/.test(l)) nomes.add(l.slice('dados/'.length)); });
  const dir = path.join(raiz, 'dados');
  if (fs.existsSync(dir)) fs.readdirSync(dir).forEach(function (n) {
    if (/\.js$/.test(n) && fs.statSync(path.join(dir, n)).isFile()) nomes.add(n);
  });
  return Array.from(nomes).sort();
}

// As linhas <script src="dados/x.js?v=N"> do index.html: { ficheiro: N (ou null se não tem ?v=) }.
function versoesNoIndex(html) {
  const r = {};
  if (html === null) return r;
  const re = /<script\s+src="dados\/([A-Za-z0-9_.\-]+\.js)(?:\?v=(\d+))?"/g;
  let m;
  while ((m = re.exec(html)) !== null) r[m[1]] = m[2] === undefined ? null : parseInt(m[2], 10);
  return r;
}

// Corre um ficheiro de dados/ num ambiente vazio onde só existe dadosAcrescentar() e guarda as entradas tal como estão escritas
// (sem as validar: isso é o js/dados.js e o scripts/verificar-dados.js). Devolve { tipo: { id: entrada } }.
function lerEntradas(texto, nome) {
  const r = {};
  if (texto === null) return { entradas: r };
  const cx = vm.createContext({
    dadosAcrescentar: function (tipo, entrada) {
      if (typeof tipo !== 'string' || !entrada || typeof entrada !== 'object' || typeof entrada.id !== 'string') return false;
      if (!r[tipo]) r[tipo] = {};
      r[tipo][entrada.id] = JSON.parse(JSON.stringify(entrada));
      return true;
    }
  });
  try { vm.runInContext(texto, cx, { filename: 'dados/' + nome, timeout: 5000 }); } catch (e) { return { entradas: r, erro: e.message }; }
  return { entradas: r };
}

function juntarEntradas(lista) {
  const r = {};
  lista.forEach(function (e) {
    Object.keys(e).forEach(function (tipo) {
      if (!r[tipo]) r[tipo] = {};
      Object.assign(r[tipo], e[tipo]);
    });
  });
  return r;
}

// Os ids que o jogo REAL carrega de dados/ (por tipo, pela ordem de carga): js/ deste projeto, dados/ do repositório indicado.
function idsDoJogo(raiz) {
  const { abrirJogo } = require('./_jogo-vm');
  const jogo = abrirJogo({ jsDir: path.join(__dirname, '..', 'js'), dadosDir: path.join(raiz, 'dados'), explorar: true });
  const lido = JSON.parse(jogo.ev('JSON.stringify(DADOS_ACRESCENTADOS)'));
  const r = {};
  TIPOS.forEach(function (t) { r[t] = (lido[t] || []).map(function (e) { return e.id; }); });
  return r;
}

// Lê um instantâneo (texto). Devolve { ids } (por tipo) ou { erro }.
function lerInstantaneo(texto) {
  if (texto === null) return { erro: 'não existe' };
  let o;
  try { o = JSON.parse(texto); } catch (e) { return { erro: 'não é JSON válido (' + e.message + ')' }; }
  if (o === null || typeof o !== 'object' || Array.isArray(o)) return { erro: 'devia ser um objeto com uma lista de ids por tipo' };
  const ids = {};
  for (const k of Object.keys(o)) if (TIPOS.indexOf(k) === -1) return { erro: 'tipo desconhecido «' + k + '» (os tipos são ' + TIPOS.join(', ') + ')' };
  for (const t of TIPOS) {
    const l = o[t];
    if (!Array.isArray(l) || !l.every(function (x) { return typeof x === 'string' && x !== ''; })) return { erro: 'falta a lista de ids de «' + t + '» (uma lista de textos)' };
    if (new Set(l).size !== l.length) return { erro: 'há ids repetidos em «' + t + '»' };
    ids[t] = l.slice();
  }
  return { ids: ids };
}

function textoInstantaneo(ids) {
  const o = {};
  TIPOS.forEach(function (t) { o[t] = ids[t]; });
  return JSON.stringify(o, null, 2) + '\n';
}

// Faz as verificações. Devolve { falhas: [texto], porAplicar: [{ ficheiro, de, para }], instantaneoNovo: texto ou null }.
// porAplicar: o que o --aplicar consegue resolver (subir o número do ?v= que já está no index.html).
// instantaneoNovo: o texto que o instantâneo devia ter (o de agora mais os ids novos), se for diferente do que lá está.
function verificar(raiz, commit) {
  const falhas = [];
  const porAplicar = [];
  const indexBase = versoesNoIndex(lerNaBase(raiz, commit, 'index.html'));
  const indexAgora = versoesNoIndex(lerAgora(raiz, 'index.html'));
  const entradasBase = [];
  const entradasAgora = [];

  ficheirosDeDados(raiz, commit).forEach(function (nome) {
    const caminho = 'dados/' + nome;
    const naBase = lerNaBase(raiz, commit, caminho);
    const agora = lerAgora(raiz, caminho);

    const lidoBase = lerEntradas(naBase, nome);
    const lidoAgora = lerEntradas(agora, nome);
    if (lidoBase.erro) falhas.push(caminho + ': não consegui ler a versão da base (' + lidoBase.erro + ').');
    if (lidoAgora.erro) falhas.push(caminho + ': não consegui ler o ficheiro (' + lidoAgora.erro + ').');
    entradasBase.push(lidoBase.entradas);
    entradasAgora.push(lidoAgora.entradas);

    if (agora === null) {
      falhas.push(caminho + ': o ficheiro foi apagado. Os ficheiros de dados/ não se apagam (os ids publicados ficavam sem entrada).');
      return;
    }
    if (naBase !== null && agora === naBase) return;   // não mudou: nada a conferir no ?v=

    // Regra 1: o ficheiro mudado tem de estar carregado no index.html.
    if (!Object.prototype.hasOwnProperty.call(indexAgora, nome)) {
      falhas.push(caminho + ': mudou, mas o index.html não o carrega (falta a linha <script src="' + caminho + '?v=1"></script>, pela ordem certa, depois do js/dados.js e antes do js/main.js).');
      return;
    }
    // Regra 2: o ?v= tem de ser maior que o da base.
    const vBase = Object.prototype.hasOwnProperty.call(indexBase, nome) ? indexBase[nome] : null;
    const vAgora = indexAgora[nome];
    const preciso = vBase === null ? 1 : vBase + 1;
    if (vAgora === null || (vBase !== null && vAgora <= vBase)) {
      falhas.push(caminho + ': mudou, mas o ?v= no index.html ' + (vAgora === null ? 'não existe' : 'continua em ' + vAgora + ' (a base tem ' + vBase + ')') + '. Tem de ser ' + preciso + ' ou mais. Corre: ' + COMANDO_APLICAR);
      porAplicar.push({ ficheiro: nome, de: vAgora, para: preciso });
    }
  });

  // Regras 3 e 4: ids publicados.
  // O fr, o ptbr, o de, o it, o uk, o ind, o ar, o ru e o hi são opcionais e acrescentam-se depois: só pt, en e es contam como «o texto publicado».
  const textoObrigatorio = function (t) { return t && typeof t === 'object' ? { pt: t.pt, en: t.en, es: t.es } : t; };
  const base = juntarEntradas(entradasBase);
  const agora = juntarEntradas(entradasAgora);
  Object.keys(base).sort().forEach(function (tipo) {
    Object.keys(base[tipo]).sort().forEach(function (id) {
      const atual = agora[tipo] && agora[tipo][id];
      if (!atual) {
        falhas.push('dados/' + tipo + '.js: o id «' + id + '» (' + tipo + ') existia na base e já não existe. Os ids publicados nunca se apagam nem se renomeiam.');
        return;
      }
      if (tipo === 'objetivos') {
        const antes = base[tipo][id];
        if (JSON.stringify(antes.alvo) !== JSON.stringify(atual.alvo)) falhas.push('dados/objetivos.js: o alvo do objetivo «' + id + '» mudou (de ' + JSON.stringify(antes.alvo) + ' para ' + JSON.stringify(atual.alvo) + '). O alvo de um id publicado nunca muda: cria outro id.');
        if (JSON.stringify(textoObrigatorio(antes.texto)) !== JSON.stringify(textoObrigatorio(atual.texto))) falhas.push('dados/objetivos.js: o texto do objetivo «' + id + '» mudou. O texto de um id publicado nunca muda (leva o número do alvo): cria outro id.');
      }
    });
  });

  // Regras 5 a 8: o instantâneo de ids.
  let instantaneoNovo = null;
  const textoAgora = lerAgora(raiz, INSTANTANEO);
  const snap = lerInstantaneo(textoAgora);
  let doJogo = null;
  try { doJogo = idsDoJogo(raiz); } catch (e) { falhas.push('não consegui abrir o jogo para ler os ids de dados/ (' + e.message + ').'); }
  if (snap.erro) {
    falhas.push(INSTANTANEO + ': ' + snap.erro + '. Corre: ' + COMANDO_APLICAR + (textoAgora === null ? '' : ' (não repara um ficheiro mal formado: corrige-o à mão)'));
  } else if (doJogo) {
    TIPOS.forEach(function (t) {
      const noJogo = new Set(doJogo[t]);
      const noSnap = new Set(snap.ids[t]);
      snap.ids[t].forEach(function (id) {
        if (!noJogo.has(id)) falhas.push(INSTANTANEO + ': o id «' + id + '» (' + t + ') está no instantâneo, mas o jogo já não o carrega de dados/. Um id publicado não se tira.');
      });
      doJogo[t].forEach(function (id) {
        if (!noSnap.has(id)) falhas.push(INSTANTANEO + ': o id novo «' + id + '» (' + t + ') não está no instantâneo. Corre: ' + COMANDO_APLICAR);
      });
    });
    // O que o instantâneo devia ter: o que tem, mais os ids novos (pela ordem de carga). Nunca tira nenhum.
    const novo = {};
    TIPOS.forEach(function (t) { novo[t] = snap.ids[t].concat(doJogo[t].filter(function (id) { return snap.ids[t].indexOf(id) === -1; })); });
    const t = textoInstantaneo(novo);
    if (t !== textoAgora) instantaneoNovo = t;
  } else if (textoAgora === null) {
    falhas.push(INSTANTANEO + ': não existe.');
  }
  if (!snap.erro) {
    // O instantâneo só cresce: o da base não pode ter ids que o de agora não tem.
    const baseSnap = lerInstantaneo(lerNaBase(raiz, commit, INSTANTANEO));
    if (baseSnap.ids) TIPOS.forEach(function (t) {
      baseSnap.ids[t].forEach(function (id) {
        if (snap.ids[t].indexOf(id) === -1) falhas.push(INSTANTANEO + ': o id «' + id + '» (' + t + ') estava no instantâneo da base e já não está. O instantâneo só cresce.');
      });
    });
  } else if (textoAgora === null && doJogo) {
    instantaneoNovo = textoInstantaneo(doJogo);   // ainda não existe: o --aplicar cria-o com o que o jogo carrega
  }
  return { falhas: falhas, porAplicar: porAplicar, instantaneoNovo: instantaneoNovo };
}

// Sobe os ?v= no index.html (só o número; o resto do ficheiro fica byte a byte igual). Devolve a lista do que mudou.
function aplicar(raiz, porAplicar) {
  const caminho = path.join(raiz, 'index.html');
  let html = fs.readFileSync(caminho, 'utf8');
  const feitas = [];
  porAplicar.forEach(function (p) {
    const re = new RegExp('(<script\\s+src="dados/' + p.ficheiro.replace(/[.]/g, '\\.') + ')(?:\\?v=\\d+)?(")');
    if (!re.test(html)) return;
    html = html.replace(re, '$1?v=' + p.para + '$2');
    feitas.push(p);
  });
  if (feitas.length) fs.writeFileSync(caminho, html);
  return feitas;
}

function principal(argv) {
  const a = lerArgumentos(argv);
  if (a.erro) {
    console.error('Erro: ' + a.erro + '\nUso: node scripts/sincronizar-dados.js --verificar|--aplicar [--base <ramo>]');
    return 2;
  }
  if (gitOk(a.raiz, ['rev-parse', '--git-dir']) === null) { console.error('Erro: «' + a.raiz + '» não é um repositório git.'); return 2; }
  const base = resolverBase(a.raiz, a.base);
  if (base.erro) { console.error('Erro: ' + base.erro); return 2; }
  console.log('Base: ' + base.nome + ' (' + base.commit.slice(0, 7) + ')');

  let r = verificar(a.raiz, base.commit);
  if (a.modo === '--aplicar') {
    const feitas = aplicar(a.raiz, r.porAplicar);
    if (r.instantaneoNovo !== null) {
      fs.writeFileSync(path.join(a.raiz, INSTANTANEO), r.instantaneoNovo);
      console.log(INSTANTANEO + ': instantâneo atualizado (só se acrescentam ids).');
    }
    feitas.forEach(function (p) { console.log('index.html: dados/' + p.ficheiro + ' passou de ?v=' + (p.de === null ? '(nada)' : p.de) + ' para ?v=' + p.para); });
    if (!feitas.length) console.log('Nada para subir no index.html.');
    r = verificar(a.raiz, base.commit);
  }
  if (r.falhas.length) {
    r.falhas.forEach(function (f) { console.log('FALHA: ' + f); });
    console.log(r.falhas.length + (r.falhas.length === 1 ? ' falha.' : ' falhas.'));
    return 1;
  }
  console.log('OK: os ficheiros de dados/ estão sincronizados com o index.html, com o instantâneo de ids e com a base.');
  return 0;
}

process.exitCode = principal(process.argv.slice(2));
