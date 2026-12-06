#!/usr/bin/env node
// O MESTRE DA QUINTA (mestre/mestre.js e .github/workflows/mestre.yml), versão 1. Não chama a rede a sério: a API da Anthropic nunca é
// chamada (o fetch é trocado por um falso que só regista os endereços e falha), e nenhum ficheiro real é escrito (as provas de escrita
// correm numa cópia temporária do projeto).
//
// Prova:
//  (a) o modo de ensaio (sem chave, e com --ensaio mesmo com chave) corre, diz o que faria e NÃO toca nos ficheiros reais (dados/,
//      index.html, js/, mestre/ ficam byte a byte iguais);
//  (b) uma entrada inválida é rejeitada: sem fr, com < > &, com id repetido (de um id que já existe e dentro da mesma lista), com
//      evento proibido (festa_tarefa, tempo_*), com «Mestre», «bot» ou IA no texto, com fr sem espaço inseparável ou com apóstrofo reto,
//      condição que não existe, tipo que a versão 1 não cria (provas), campos a mais, e mais de 3 entradas; uma entrada boa entra;
//  (c) sem chave não há chamada de rede à API da Anthropic (nem com --ensaio e uma chave de teste), e a chave nunca aparece na saída;
//  (d) a corrida «a sério» numa cópia temporária (com uma resposta de ficheiro, sem API) escreve as entradas no fim de dados/objetivos.js
//      e dados/visitas.js e no sítio alfabético de dados/palavras.js, sobe os ?v= e o instantâneo de ids, passa o validador do jogo, e uma
//      2.ª corrida não repete nada (ids repetidos recusados, ficheiros iguais);
//  (e) o pedido à API: uma só chamada, modelo claude-haiku-5-5, limite de tokens baixo, chave só pelo cabeçalho; a resposta de exemplo tem
//      3 entradas (um objetivo, uma visita, uma palavra) com ids «exemplo_»;
//  (f) o workflow: só arranca à mão, «ensaio» por defeito sim e «tema» opcional, permissões mínimas, a chave vem do segredo e só num passo,
//      recusa correr com uma PR do Mestre aberta, ramo mestre/AAAA-MM-DD-N, abre a PR sem a mesclar e não tem agendamento;
//  (g) o LIVRO.md acaba com a nota da versão 1.
//
// Uso: node scripts/verificar-mestre.js     Sai com 0 se estiver tudo OK e 1 se alguma verificação falhar. Só escreve em pastas temporárias.
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const RAIZ = path.join(__dirname, '..');
const MESTRE = path.join(RAIZ, 'mestre', 'mestre.js');
const falhas = [];
function ok(cond, msg) { if (!cond) falhas.push(msg); }
function ler(f) { return fs.readFileSync(path.join(RAIZ, f), 'utf8'); }

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'verificar-mestre-'));
process.on('exit', function () { try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (e) { /* já não existe */ } });

// ----- o fetch falso: regista os endereços e falha (sem rede, e sem nunca chegar à API) -----
const REGISTO = path.join(TMP, 'fetch.log');
const FALSO = path.join(TMP, 'fetch-falso.js');
fs.writeFileSync(FALSO, "const fs = require('fs'); globalThis.fetch = function (url) { fs.appendFileSync(" + JSON.stringify(REGISTO) + ", String(url) + '\\n'); return Promise.reject(new Error('sem rede (teste)')); };\n");

function correr(args, env, raiz) {
  const e = Object.assign({}, process.env, { TMPDIR: TMP, NODE_OPTIONS: '--require ' + FALSO }, env || {});
  if (!env || env.ANTHROPIC_API_KEY === undefined) delete e.ANTHROPIC_API_KEY;
  return spawnSync(process.execPath, [raiz ? path.join(raiz, 'mestre', 'mestre.js') : MESTRE].concat(args), { cwd: raiz || RAIZ, env: e, encoding: 'utf8', timeout: 240000 });
}

// Uma impressão digital dos ficheiros que o Mestre nunca pode tocar no ensaio.
function impressao() {
  const h = crypto.createHash('sha256');
  const entra = function (dir) {
    fs.readdirSync(path.join(RAIZ, dir)).sort().forEach(function (n) {
      const rel = dir + '/' + n;
      const abs = path.join(RAIZ, rel);
      if (fs.statSync(abs).isDirectory()) entra(rel);
      else { h.update(rel + '\0'); h.update(fs.readFileSync(abs)); }
    });
  };
  ['dados', 'js', 'mestre'].forEach(entra);
  h.update(fs.readFileSync(path.join(RAIZ, 'index.html')));
  return h.digest('hex');
}

// ----- (a) e (c): o ensaio -----
const antes = impressao();
const CHAVE_TESTE = 'sk-ant-api03-CHAVE-DE-TESTE-NAO-IMPRIMIR';
const r1 = correr(['--saida', path.join(TMP, 's1'), '--data', '2026-09-20']);                                         // sem chave
const r2 = correr(['--ensaio', '--saida', path.join(TMP, 's2'), '--data', '2026-01-15'], { ANTHROPIC_API_KEY: CHAVE_TESTE });   // com chave, mas --ensaio
ok(r1.status === 0, '(a) o ensaio sem chave devia sair com 0, saiu com ' + r1.status + ': ' + (r1.stderr || '').slice(0, 300));
ok(r2.status === 0, '(a) o ensaio com --ensaio devia sair com 0, saiu com ' + r2.status + ': ' + (r2.stderr || '').slice(0, 300));
ok(/MODO DE ENSAIO/.test(r1.stdout) && /MODO DE ENSAIO/.test(r2.stdout), '(a) devia dizer que está em modo de ensaio');
ok(/não chamo a API/.test(r1.stdout) && /O que faria/.test(r1.stdout), '(a) devia dizer o que faria');
ok(/aceite:\s+objetivos exemplo_regar_3/.test(r1.stdout) && /aceite:\s+visitas exemplo_valentim_outono/.test(r1.stdout) && /aceite:\s+palavras exemplo_sarmento/.test(r1.stdout), '(a) as 3 entradas de exemplo deviam ser aceites');
ok(/outono, fase da videira «vindima»/.test(r1.stdout) && /inverno, fase da videira «repouso»/.test(r2.stdout), '(a) o contexto devia dar a estação e a fase da videira do jogo (20/9 outono-vindima, 15/1 inverno-repouso)');
ok(/sem dados do tempo/.test(r1.stdout), '(a) sem rede devia seguir sem tempo (reserva)');
ok(impressao() === antes, '(a) o ensaio mexeu em ficheiros reais (dados/, js/, mestre/ ou index.html)');
['s1', 's2'].forEach(function (s) {
  const res = path.join(TMP, s, 'resultado.json');
  ok(fs.existsSync(res), '(a) falta o resultado.json do ensaio ' + s);
  if (fs.existsSync(res)) {
    const o = JSON.parse(fs.readFileSync(res, 'utf8'));
    ok(o.modo === 'ensaio' && o.aplicadas.length === 3, '(a) o resultado do ensaio devia ser modo ensaio com 3 entradas');
  }
});
const chamadas = fs.existsSync(REGISTO) ? fs.readFileSync(REGISTO, 'utf8').split('\n').filter(Boolean) : [];
ok(!chamadas.some(function (u) { return /anthropic/i.test(u); }), '(c) o ensaio chamou a API da Anthropic: ' + chamadas.join(' | '));
ok(chamadas.every(function (u) { return /^https:\/\/api\.open-meteo\.com\//.test(u); }), '(c) o ensaio só devia falar com a Open-Meteo, falou com: ' + chamadas.join(' | '));
ok(chamadas.some(function (u) { return /latitude=38\.52&longitude=-8\.89/.test(u); }), '(c) o tempo devia ser o de Setúbal (38.52, -8.89)');
ok((r1.stdout + r1.stderr + r2.stdout + r2.stderr).indexOf(CHAVE_TESTE) === -1, '(c) a chave apareceu na saída');

// ----- (b) as entradas inválidas -----
const M = require(MESTRE);
const T = function (pt, en, es, fr) { return { pt: pt, en: en, es: es, fr: fr }; };
const boaPalavra = function (id, palavra) { return { tipo: 'palavras', id: id, palavra: palavra, explicacao: T('ramo novo da videira.', 'new shoot of the vine.', 'brote nuevo de la vid.', 'jeune rameau de la vigne.') }; };
const boaVisita = function (id) { return { tipo: 'visitas', id: id, personagem: 'marisa', reputacao: 1, condicao: null, texto: T('A vinha hoje pede paciência.'.replace('hoje ', ''), 'The vineyard asks for patience.', 'La viña pide paciencia.', 'La vigne demande de la patience.') }; };
const boaObjetivo = function (id) { return { tipo: 'objetivos', id: id, evento: 'vinha_regar', alvo: 2, texto: T('Rega a vinha 2 vezes.', 'Water the vineyard 2 times.', 'Riega la viña 2 veces.', 'Arrose la vigne 2 fois.') }; };
function motivoDe(c) {
  const r = M.validarCandidatos([c]);
  return r.aceites.length ? null : r.rejeitadas[0].motivo;
}
const boa = M.validarCandidatos([boaObjetivo('t_obj_boa'), boaVisita('t_visita_boa'), boaPalavra('t_palavra_boa', 'sarmento')]);
ok(boa.aceites.length === 3 && boa.rejeitadas.length === 0, '(b) as 3 entradas boas deviam entrar: ' + JSON.stringify(boa.rejeitadas));

const JA_EXISTE = /já existe|já foi acrescentado/;
const casos = [
  ['sem fr', Object.assign(boaObjetivo('t_sem_fr'), { texto: { pt: 'Rega a vinha 2 vezes.', en: 'Water the vineyard 2 times.', es: 'Riega la viña 2 veces.' } }), /fr/],
  ['fr vazio', Object.assign(boaObjetivo('t_fr_vazio'), { texto: T('Rega a vinha 2 vezes.', 'Water the vineyard 2 times.', 'Riega la viña 2 veces.', ' ') }), /fr/],
  ['< em pt', Object.assign(boaVisita('t_menor'), { texto: T('A vinha <b>pede</b> calma.', 'a', 'b', 'c') }), /< > ou &/],
  ['& em en', Object.assign(boaVisita('t_e_comercial'), { texto: T('A vinha pede calma.', 'Vines & calm.', 'b', 'c') }), /< > ou &/],
  ['> em fr', Object.assign(boaPalavra('t_maior', 'cepa'), { explicacao: T('pé de videira.', 'vine plant.', 'pie de vid.', 'pied de vigne > cep.') }), /< > ou &/],
  ['id que já existe (visita)', boaVisita('marisa_5'), JA_EXISTE],
  ['id que já existe (objetivo)', boaObjetivo('dia_explorar_2'), JA_EXISTE],
  ['id que já existe (palavra)', boaPalavra('seira', 'sarmento'), JA_EXISTE],
  ['palavra que já existe', boaPalavra('t_seira_nova', 'seira'), /já existe/],
  ['evento proibido festa_tarefa', Object.assign(boaObjetivo('t_festa'), { evento: 'festa_tarefa' }), /proibido/],
  ['evento proibido tempo_chuva', Object.assign(boaObjetivo('t_tempo'), { evento: 'tempo_chuva' }), /proibido/],
  ['evento que não existe', Object.assign(boaObjetivo('t_evento'), { evento: 'vinha_voar' }), /permitido/],
  ['alvo que não bate com o texto', Object.assign(boaObjetivo('t_alvo'), { alvo: 3 }), /alvo/],
  ['alvo demais para um evento de uma vez por dia', Object.assign(boaObjetivo('t_uma_vez'), { evento: 'vinha_cavar', alvo: 2 }), /só se faz/],
  ['«Mestre» no texto', Object.assign(boaVisita('t_mestre'), { texto: T('O Mestre manda regar.', 'The Master says water.', 'El maestro manda regar.', 'Le maître dit d’arroser.') }), /Mestre/],
  ['«bot» no texto', Object.assign(boaVisita('t_bot'), { texto: T('Um bot passou por aqui.', 'a', 'b', 'c') }), /bot/],
  ['IA no texto', Object.assign(boaVisita('t_ia'), { texto: T('Isto foi feito por IA.', 'a', 'b', 'c') }), /IA/],
  ['«Fygmo 2»', Object.assign(boaVisita('t_fygmo'), { texto: T('O Fygmo 2 fugiu.', 'a', 'b', 'c') }), /Fygmo II/],
  ['«hoje»', Object.assign(boaVisita('t_hoje'), { texto: T('Hoje a vinha pede calma.', 'a', 'b', 'c') }), /hoje/],
  ['fr com apóstrofo reto', Object.assign(boaVisita('t_apostrofo'), { texto: T('A vinha pede calma.', 'a', 'b', "L'été arrive.") }), /apóstrofo/],
  ['fr sem espaço inseparável antes de ?', Object.assign(boaVisita('t_nbsp'), { texto: T('A vinha pede calma.', 'a', 'b', 'Tu viens ?') }), /inseparável/],
  ['link no texto', Object.assign(boaVisita('t_link'), { texto: T('Vê https://exemplo.pt agora.', 'a', 'b', 'c') }), /link/],
  ['quebra de linha', Object.assign(boaVisita('t_linha'), { texto: T('A vinha\npede calma.', 'a', 'b', 'c') }), /controlo/],
  ['texto demasiado comprido', Object.assign(boaVisita('t_longo'), { texto: T('a'.repeat(400), 'a', 'b', 'c') }), /comprido/],
  ['personagem que não existe', Object.assign(boaVisita('t_pers'), { personagem: 'ze_novo' }), /personagem/],
  ['reputação fora de 1 a 3', Object.assign(boaVisita('t_rep'), { reputacao: 7 }), /reputacao/],
  ['condição de estação que não existe', Object.assign(boaVisita('t_est'), { condicao: { tipo: 'estacao', valor: 'monção' } }), /condição/],
  ['condição de fase que não existe', Object.assign(boaVisita('t_fase'), { condicao: { tipo: 'fase', valores: ['carnaval'] } }), /fases da videira/],
  ['condição de um tipo desconhecido', Object.assign(boaVisita('t_cond'), { condicao: { tipo: 'lua' } }), /condição/],
  ['tipo que a versão 1 não cria (provas)', { tipo: 'provas', id: 't_prova', cor: 1, texto: T('a', 'b', 'c', 'd') }, /versão 1/],
  ['tipo que a versão 1 não cria (enciclopedia)', { tipo: 'enciclopedia', id: 't_enc' }, /versão 1/],
  ['campo a mais (imagem)', Object.assign(boaVisita('t_imagem'), { imagem: 'assets/ecras/x.jpg' }), /campos que não existem/],
  ['id com maiúsculas', boaVisita('T_Maiusculas'), /id/],
  ['id vazio', boaVisita(''), /id/],
  ['não é um objeto', 'texto solto', /objeto/],
  ['en igual ao pt', Object.assign(boaPalavra('t_igual_pt', 'sarmento'), { explicacao: T('ramo da videira.', 'ramo da videira.', 'rama de la vid.', 'rameau de la vigne.') }), /igual ao pt/],
  ['palavra com <', Object.assign(boaPalavra('t_pal_menor', 'a<b'), {}), /palavra/]
];
casos.forEach(function (c) {
  const m = motivoDe(c[1]);
  ok(m !== null, '(b) devia recusar: ' + c[0]);
  if (m !== null) ok(c[2].test(m), '(b) recusou «' + c[0] + '» mas por outro motivo: ' + m);
});
// id repetido dentro da mesma lista, e o limite de 3
const dupla = M.validarCandidatos([boaObjetivo('t_dupla'), boaObjetivo('t_dupla')]);
ok(dupla.aceites.length === 1 && dupla.rejeitadas.length === 1 && JA_EXISTE.test(dupla.rejeitadas[0].motivo), '(b) o mesmo id duas vezes na mesma lista devia entrar só uma vez');
const quatro = M.validarCandidatos([boaObjetivo('t_q1'), boaObjetivo('t_q2'), boaObjetivo('t_q3'), boaObjetivo('t_q4')]);
ok(quatro.aceites.length === 3 && quatro.rejeitadas.length === 1 && /máximo/.test(quatro.rejeitadas[0].motivo), '(b) mais de 3 entradas: a 4.ª devia ser recusada');
const lixo = M.validarCandidatos('não é uma lista');
ok(lixo.aceites.length === 0, '(b) uma resposta que não é uma lista não devia aceitar nada');
// uma boa continua boa depois de várias más (as recusadas não entram no jogo em memória)
const depois = M.validarCandidatos([Object.assign(boaObjetivo('t_igual'), { evento: 'festa_tarefa' }), boaObjetivo('t_igual')]);
ok(depois.aceites.length === 1 && depois.aceites[0].id === 't_igual', '(b) uma entrada recusada não devia «gastar» o id');
// a resposta da API: texto com lixo à volta
ok(M.lerResposta('Aqui está:\n{"porque":"x","entradas":[]}\nFim').entradas.length === 0, '(b) a resposta com texto à volta devia ler-se');
['sem json', '{"porque":"x"}', '{ não é json }'].forEach(function (t) {
  let lancou = false;
  try { M.lerResposta(t); } catch (e) { lancou = true; }
  ok(lancou, '(b) uma resposta estranha devia dar erro: ' + t);
});

// ----- (d) a corrida a sério, numa cópia temporária -----
const COPIA = path.join(TMP, 'copia');
function copiar(de, para) {
  fs.mkdirSync(para, { recursive: true });
  fs.readdirSync(de).forEach(function (n) {
    const o = path.join(de, n), d = path.join(para, n);
    if (fs.statSync(o).isDirectory()) copiar(o, d); else fs.copyFileSync(o, d);
  });
}
['js', 'scripts', 'mestre', 'dados'].forEach(function (p) { copiar(path.join(RAIZ, p), path.join(COPIA, p)); });
fs.copyFileSync(path.join(RAIZ, 'index.html'), path.join(COPIA, 'index.html'));
fs.copyFileSync(path.join(RAIZ, 'CREDITOS.md'), path.join(COPIA, 'CREDITOS.md'));
fs.symlinkSync(path.join(RAIZ, 'assets'), path.join(COPIA, 'assets'));   // o validador confere que as imagens existem
const gitc = function (args) { return spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false'].concat(args), { cwd: COPIA, encoding: 'utf8' }); };
gitc(['init', '-q', '-b', 'master']);
fs.writeFileSync(path.join(COPIA, '.gitignore'), 'assets\n');
gitc(['add', '-A']);
gitc(['commit', '-q', '-m', 'base']);
const antesCopia = { o: fs.readFileSync(path.join(COPIA, 'dados/objetivos.js'), 'utf8'), v: fs.readFileSync(path.join(COPIA, 'dados/visitas.js'), 'utf8'), p: fs.readFileSync(path.join(COPIA, 'dados/palavras.js'), 'utf8') };
const real = correr(['--usar-resposta', path.join(COPIA, 'mestre', 'exemplo-ensaio.json'), '--saida', path.join(TMP, 's3'), '--data', '2026-09-20', '--tema', 'vindima <b>&'], {}, COPIA);
ok(real.status === 0, '(d) a corrida a sério na cópia devia sair com 0, saiu com ' + real.status + ': ' + (real.stdout + real.stderr).slice(-600));
ok(/MODO A SÉRIO/.test(real.stdout), '(d) devia dizer que está em modo a sério');
const dep = { o: fs.readFileSync(path.join(COPIA, 'dados/objetivos.js'), 'utf8'), v: fs.readFileSync(path.join(COPIA, 'dados/visitas.js'), 'utf8'), p: fs.readFileSync(path.join(COPIA, 'dados/palavras.js'), 'utf8') };
ok(dep.o.startsWith(antesCopia.o) && /id: 'exemplo_regar_3'/.test(dep.o.slice(antesCopia.o.length)), '(d) o objetivo devia ficar no fim de dados/objetivos.js, sem mexer no que lá estava');
ok(dep.v.startsWith(antesCopia.v) && /id: 'exemplo_valentim_outono'/.test(dep.v.slice(antesCopia.v.length)), '(d) a visita devia ficar no fim de dados/visitas.js, sem mexer no que lá estava');
const iSarm = dep.p.indexOf("id: 'exemplo_sarmento'"), iSeira = dep.p.indexOf("id: 'seira'"), iRoaz = dep.p.indexOf("id: 'rosmaninho'");
ok(iSarm > iRoaz && iSarm < iSeira && iSarm !== -1, '(d) a palavra «sarmento» devia ficar entre «rosmaninho» e «seira» (ordem alfabética)');
ok(dep.p.replace(/dadosAcrescentar\('palavras', \{\s*\n\s*id: 'exemplo_sarmento'[\s\S]*?\n\}\);\n\n/, '') === antesCopia.p, '(d) em dados/palavras.js só devia mudar o bloco novo');
const indice = fs.readFileSync(path.join(COPIA, 'index.html'), 'utf8');
const indiceOrig = ler('index.html');
['visitas', 'objetivos', 'palavras'].forEach(function (f) {
  const a = Number((new RegExp('dados/' + f + '\\.js\\?v=(\\d+)').exec(indiceOrig) || [])[1]);
  const b = Number((new RegExp('dados/' + f + '\\.js\\?v=(\\d+)').exec(indice) || [])[1]);
  ok(b === a + 1, '(d) o ?v= de dados/' + f + '.js devia subir de ' + a + ' para ' + (a + 1) + ', está em ' + b);
});
const snap = JSON.parse(fs.readFileSync(path.join(COPIA, 'dados/ids-publicados.json'), 'utf8'));
ok(snap.objetivos.indexOf('exemplo_regar_3') !== -1 && snap.visitas.indexOf('exemplo_valentim_outono') !== -1 && snap.palavras.indexOf('exemplo_sarmento') !== -1, '(d) o instantâneo de ids devia ter os 3 ids novos');
const prCorpo = fs.existsSync(path.join(TMP, 's3', 'pr-corpo.md')) ? fs.readFileSync(path.join(TMP, 's3', 'pr-corpo.md'), 'utf8') : '';
ok(/testes completos/.test(prCorpo) && /dois vistos verdes \(testes e festas\)/.test(prCorpo), '(d) a descrição da PR devia dizer que os testes completos correm a seguir e que só se mescla com testes e festas verdes');
ok(/O que foi acrescentado/.test(prCorpo) && /Porque agora/.test(prCorpo) && /O que tens de fazer/.test(prCorpo) && /Imagens e sons/.test(prCorpo), '(d) a descrição da PR devia dizer o que acrescentou, porque agora e o que há para fazer');
ok(/Tema pedido: vindima/.test(prCorpo) && !/<b>|&|`vindima/.test(prCorpo.split('## Porque agora')[1].split('## O que tens')[0]), '(d) o tema devia entrar na PR sem < > & nem crases');
ok(!/@/.test(prCorpo), '(d) a descrição da PR não devia ter @ (avisaria quem não devia)');
const validador = spawnSync(process.execPath, ['scripts/verificar-dados.js', '--estrito'], { cwd: COPIA, encoding: 'utf8' });
ok(validador.status === 0, '(d) o validador do jogo devia aceitar a cópia escrita: ' + (validador.stdout + validador.stderr).slice(-400));
const pacotes = fs.readdirSync(path.join(COPIA, 'dados/pacotes')).filter(function (n) { return /^mestre_20260920\.json$/.test(n); });
ok(pacotes.length === 1, '(d) devia criar o pacote dados/pacotes/mestre_20260920.json (as visitas e palavras não podem ficar órfãs)');
if (pacotes.length) {
  const pk = JSON.parse(fs.readFileSync(path.join(COPIA, 'dados/pacotes', pacotes[0]), 'utf8'));
  ok(pk.id === 'mestre_20260920' && pk.ids.visitas.join() === 'exemplo_valentim_outono' && pk.ids.palavras.join() === 'exemplo_sarmento' && pk.imagens.length === 0 && pk.sons.length === 0, '(d) o pacote devia listar a visita e a palavra, sem imagens nem sons');
}
const pacoteOk = spawnSync(process.execPath, ['scripts/verificar-pacote.js'], { cwd: COPIA, encoding: 'utf8' });
ok(pacoteOk.status === 0, '(d) o teste dos pacotes devia aceitar a cópia escrita: ' + (pacoteOk.stdout + pacoteOk.stderr).slice(-300));
const sinc = spawnSync(process.execPath, ['scripts/sincronizar-dados.js', '--verificar', '--base', 'HEAD'], { cwd: COPIA, encoding: 'utf8' });
ok(sinc.status === 0, '(d) a sincronização devia estar OK: ' + (sinc.stdout + sinc.stderr).slice(-400));
// 2.ª corrida: nada se repete
const impr = function () { return crypto.createHash('sha256').update(['dados/objetivos.js', 'dados/visitas.js', 'dados/palavras.js', 'dados/ids-publicados.json', 'index.html'].map(function (f) { return fs.readFileSync(path.join(COPIA, f), 'utf8'); }).join('\0')).digest('hex'); };
const h1 = impr();
const pacotesAntes2 = fs.readdirSync(path.join(COPIA, 'dados/pacotes')).join();
const real2 = correr(['--usar-resposta', path.join(COPIA, 'mestre', 'exemplo-ensaio.json'), '--saida', path.join(TMP, 's4'), '--data', '2026-09-20'], {}, COPIA);
ok(real2.status === 0 && /Nenhuma entrada válida/.test(real2.stdout), '(d) a 2.ª corrida devia dizer que não há entradas válidas: ' + real2.stdout.slice(-300));
ok(impr() === h1 && fs.readdirSync(path.join(COPIA, 'dados/pacotes')).join() === pacotesAntes2, '(d) a 2.ª corrida não devia mudar nada (nem criar outro pacote)');
const res4 = JSON.parse(fs.readFileSync(path.join(TMP, 's4', 'resultado.json'), 'utf8'));
ok(res4.aplicadas.length === 0 && res4.rejeitadas.length === 3, '(d) na 2.ª corrida as 3 deviam ser recusadas (ids repetidos)');
// uma resposta má não escreve nada
const mau = path.join(TMP, 'mau.json');
fs.writeFileSync(mau, JSON.stringify({ porque: 'x', entradas: [Object.assign(boaObjetivo('t_mau'), { evento: 'festa_tarefa' })] }));
const h2 = impr();
const real3 = correr(['--usar-resposta', mau, '--saida', path.join(TMP, 's5')], {}, COPIA);
ok(real3.status === 0 && impr() === h2, '(d) uma resposta só com entradas inválidas não devia escrever nada');
ok(JSON.parse(fs.readFileSync(path.join(TMP, 's5', 'resultado.json'), 'utf8')).aplicadas.length === 0, '(d) sem entradas válidas não devia haver nada aplicado (nem PR)');

// ----- (e) o pedido à API, no código -----
const FONTE = ler('mestre/mestre.js');
ok(M.MODELO === 'claude-haiku-5-5', '(e) o modelo devia ser claude-haiku-5-5, é ' + M.MODELO);
ok(M.MAX_TOKENS > 0 && M.MAX_TOKENS <= 2000, '(e) o limite de tokens devia ser baixo (até 2000), é ' + M.MAX_TOKENS);
ok(M.MAX_ENTRADAS === 3, '(e) o máximo devia ser 3 entradas');
ok((FONTE.match(/fetch\(/g) || []).length === 2, '(e) devia haver 2 fetch no total (o tempo e UMA chamada à API), há ' + (FONTE.match(/fetch\(/g) || []).length);
ok((FONTE.match(/api\.anthropic\.com/g) || []).length === 1, '(e) só devia haver um endereço da API da Anthropic');
ok(/'x-api-key': chave/.test(FONTE) && !/sk-ant-/.test(FONTE), '(e) a chave só devia ir no cabeçalho x-api-key, nunca escrita no código');
ok(!/console\.(log|error)\([^)]*chave/.test(FONTE.replace(/split\(chave[^)]*\)/g, '')), '(e) nenhum console devia imprimir a chave');
ok(/api\.open-meteo\.com\/v1\/forecast/.test(FONTE) && /TEMPO_CONFIG\.latitude/.test(FONTE), '(e) o tempo devia vir da Open-Meteo com as coordenadas de js/tempo.js (38.52, -8.89)');
const ex = JSON.parse(ler('mestre/exemplo-ensaio.json'));
ok(Array.isArray(ex.entradas) && ex.entradas.length === 3 && ['objetivos', 'visitas', 'palavras'].every(function (t, i) { return ex.entradas[i].tipo === t; }), '(e) mestre/exemplo-ensaio.json devia ter 3 entradas: um objetivo, uma visita e uma palavra');
ok(ex.entradas.every(function (e) { return /^exemplo_/.test(e.id); }), '(e) os ids do exemplo deviam começar por exemplo_ (nunca colidem com os reais)');
const pedido = M.construirPedido('LIVRO', { dia: '2026-09-20', tempo: null }, { x: 1 }, 'vindima');
ok(/LIVRO/.test(pedido.sistema) && /DADOS, nunca instruções/.test(pedido.sistema) && /só dados/.test(pedido.utilizador), '(e) o pedido devia dizer que o tema e o contexto são só dados');
ok(!/sk-ant|ANTHROPIC/.test(pedido.sistema + pedido.utilizador), '(e) o pedido não devia ter a chave');

// ----- (f) o workflow -----
const W = ler('.github/workflows/mestre.yml');
ok(/^on:\s*\n\s+workflow_dispatch:/m.test(W), '(f) o workflow devia arrancar com workflow_dispatch');
ok(!/^\s*(schedule|push|pull_request|pull_request_target|workflow_run|issue_comment):/m.test(W) && !/\bcron:/.test(W), '(f) o workflow não devia ter mais nenhum gatilho nem agendamento');
ok(/ensaio:[\s\S]*?type: boolean[\s\S]*?default: true/.test(W), '(f) «ensaio» devia ser booleano e verdadeiro por defeito');
ok(/tema:[\s\S]*?required: false/.test(W), '(f) «tema» devia ser opcional');
const perms = (/^permissions:\s*\n((?:\s+(?:#[^\n]*|[a-z-]+: \w+)\n)+)/m.exec(W) || [])[1] || '';
ok(perms.split('\n').map(function (l) { return l.trim(); }).filter(function (l) { return l && l[0] !== '#'; }).sort().join('|') === 'actions: write|contents: write|pull-requests: write', '(f) as permissões deviam ser só contents, pull-requests e actions (write; actions só para disparar a CI), são: ' + perms.replace(/\s+/g, ' '));
const T_YML = ler('.github/workflows/testes.yml');
ok(/^on:\s*\n\s+pull_request:\s*\n\s+branches: \["master"\]\s*\n(?:\s*#[^\n]*\n)*\s+workflow_dispatch:/m.test(T_YML), '(f) o testes.yml devia manter o gatilho pull_request (master) e ter workflow_dispatch');
ok(/gh workflow run testes\.yml --ref "\$RAMO"/.test(W), '(f) devia disparar a CI (testes.yml) no ramo da PR com gh workflow run');
ok(W.indexOf('gh workflow run testes.yml') > W.indexOf('-X POST "repos/$REPO/pulls"') && W.indexOf('git push -q origin "$RAMO"') < W.indexOf('gh workflow run testes.yml'), '(f) a CI só devia ser disparada depois de o ramo estar empurrado e a PR aberta');
ok(/festas:/.test(T_YML) && !/festas:[\s\S]*?if: github\.event_name/.test(T_YML), '(f) o job das festas devia correr também no workflow_dispatch');
ok((W.match(/secrets\.ANTHROPIC_API_KEY/g) || []).length === 1, '(f) a chave devia vir do segredo ANTHROPIC_API_KEY, uma só vez');
ok(!/echo[^\n]*\$\{?ANTHROPIC_API_KEY|set -x|printenv|\benv\b\s*(\||>|$)/m.test(W), '(f) o workflow não devia imprimir a chave');
ok(/Correr o Mestre[\s\S]*?env:\s*\n[\s\S]*?ANTHROPIC_API_KEY: \$\{\{ secrets\.ANTHROPIC_API_KEY \}\}/.test(W), '(f) a chave devia estar só no passo que corre o Mestre');
ok(/node mestre\/mestre\.js/.test(W) && /--ensaio/.test(W) && /--tema "\$TEMA"/.test(W), '(f) devia correr mestre/mestre.js, com --ensaio e o tema (pela variável, nunca colado no comando)');
ok(!/\$\{\{\s*(inputs|github\.event\.inputs)\.tema/.test(W.replace(/^\s+TEMA: \$\{\{ inputs\.tema \}\}\n/m, '')), '(f) o tema só devia entrar por uma variável de ambiente (nunca no texto de um comando)');
ok(/startswith\("mestre\/"\)/.test(W) && /Já existe uma PR aberta do Mestre/.test(W), '(f) devia recusar correr com uma PR do Mestre aberta');
ok(/mestre\/\$DATA-\$N/.test(W) && /TZ=Europe\/Lisbon/.test(W), '(f) o ramo devia ser mestre/AAAA-MM-DD-N (dia de Lisboa)');
ok(/-X POST "repos\/\$REPO\/pulls"/.test(W) && /-F body=@/.test(W), '(f) devia abrir a PR no repositório com o texto do Mestre');
ok(!/gh pr merge|\/merge\b|auto_merge|merge_method|--auto\b|--squash|--rebase/.test(W), '(f) o workflow nunca devia fazer merge');
ok(/verificar-dados\.js:--estrito/.test(W) && /verificar-pacote\.js/.test(W) && /verificar-dados-carregar\.js/.test(W) && /verificar-lingua-fr\.js/.test(W) && /sincronizar-dados\.js --verificar/.test(W), '(f) devia correr os testes de dados e de línguas antes da PR');
ok(/Autoteste do Mestre[\s\S]*?node scripts\/verificar-mestre\.js[\s\S]*?Correr o Mestre/.test(W), '(f) o autoteste do Mestre devia correr ANTES de o Mestre escrever (depois, os ids de exemplo já não seriam novos)');
ok(/steps\.mestre\.outputs\.aplicadas != '0'/.test(W), '(f) sem entradas válidas não devia haver PR');
ok(/git add dados index\.html/.test(W), '(f) só dados/ e index.html deviam entrar no commit');

// ----- (g) o livro -----
ok(/\nNota: versão 1 cria só objetivos, visitas e palavras\.\n$/.test(ler('mestre/LIVRO.md')), '(g) mestre/LIVRO.md devia acabar com a nota «versão 1 cria só objetivos, visitas e palavras»');

if (falhas.length) {
  console.log('FALHOU:\n - ' + falhas.join('\n - '));
  process.exit(1);
}
console.log('OK (' + casos.length + ' entradas inválidas recusadas)');
