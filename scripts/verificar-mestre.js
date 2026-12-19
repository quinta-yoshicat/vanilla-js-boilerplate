#!/usr/bin/env node
// O PROGRAMA DE CONTEÚDO (mestre/mestre.js e .github/workflows/mestre.yml), versão 2 (objetivos, visitas, palavras, Enciclopédia e provas). Não chama a rede a sério: a API da Anthropic nunca é
// chamada (o fetch é trocado por um falso que só regista os endereços e falha), e nenhum ficheiro real é escrito (as provas de escrita
// correm numa cópia temporária do projeto).
//
// Prova:
//  (a) o modo de ensaio (sem chave, e com --ensaio mesmo com chave) corre, diz o que faria e NÃO toca nos ficheiros reais (dados/,
//      index.html, js/, mestre/ ficam byte a byte iguais);
//  (b) uma entrada inválida é rejeitada: sem fr ou sem uma das línguas novas (de, it, uk, ru, hi, ind, ar), com línguas a mais (ou «id»
//      em vez de «ind»), com o ptbr igual ao pt, com < > &, com id repetido (de um id que já existe e dentro da mesma lista), com
//      evento proibido (festa_tarefa, tempo_*), com «Mestre», «bot» ou IA no texto, com fr sem espaço inseparável ou com apóstrofo reto,
//      condição que não existe, tipo que a versão 2 não cria (niveis, historias, capitulos), campos a mais, e mais de 3 entradas; uma entrada boa entra;
//      e, na Enciclopédia e nas provas, as regras novas (ver (h)); o ptbr é opcional e escreve-se logo a seguir ao fr; e os testes de línguas
//      (scripts/verificar-lingua-*.js), corridos pelo Mestre numa cópia, recusam uma entrada que os faria falhar (objetivo em ar sem nome de ação);
//  (c) sem chave não há chamada de rede à API da Anthropic (nem com --ensaio e uma chave de teste), e a chave nunca aparece na saída;
//  (d) a corrida «a sério» numa cópia temporária (com uma resposta de ficheiro, sem API) escreve as entradas no fim de dados/objetivos.js
//      e dados/visitas.js e no sítio alfabético de dados/palavras.js, sobe os ?v= e o instantâneo de ids, passa o validador do jogo, e uma
//      2.ª corrida não repete nada (ids repetidos recusados, ficheiros iguais); as entradas escritas têm as 11 línguas pela ordem dos
//      ficheiros, e todos os testes de línguas passam na cópia depois das duas corridas;
//  (e) o pedido à API: uma só chamada, modelo claude-haiku-5-5, limite de tokens até 16000 (sem streaming), chave só pelo cabeçalho; o
//      pedido pede as 11 línguas e leva os glossários de uk, ind, ar, ru e hi; a resposta de exemplo tem 3 entradas (um objetivo, uma
//      visita, uma palavra) com ids «exemplo_», todas com as 11 línguas;
//  (f) o workflow: só arranca à mão, «ensaio» por defeito sim e «tema» opcional, permissões mínimas, a chave vem do segredo e só num passo,
//      recusa correr com uma PR do Mestre aberta, ramo mestre/AAAA-MM-DD-N, abre a PR sem a mesclar e não tem agendamento;
//  (g) o LIVRO.md acaba com a nota da versão 2, proíbe imagens e nomes de ficheiros inventados e manda escrever as 11 línguas (sem
//      nenhum «não escrevas xx»);
//  (h) Enciclopédia e provas: entradas boas entram e as más são recusadas (sem fr, id ou tema repetido, nivelMinimo fora de 1..20, imagem
//      inventada, cor no texto, números ou palavras de tempo numa prova, < > &, 2 da Enciclopédia ou mais de 3 entradas numa corrida); a corrida
//      a sério numa cópia escreve a Enciclopédia no fim das «soltas» e as provas no fim, cria o pacote com a imagem por_criar (sem campo
//      imagem na entrada) e passa os testes de dados, pacotes, Enciclopédia, provas e níveis; as actions do Node 20 estão atualizadas.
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
ok(/aceite:\s+objetivos exemplo_regar_3/.test(r1.stdout) && /aceite:\s+visitas exemplo_valentim_outono/.test(r1.stdout) && /aceite:\s+palavras exemplo_sarmento/.test(r1.stdout) && /aceite:\s+enciclopedia exemplo_tanoeiro/.test(r1.stdout) && /aceite:\s+provas exemplo_prova_dourado_6/.test(r1.stdout), '(a) as 5 entradas de exemplo (2 rondas) deviam ser aceites');
ok(/outono, fase da videira «vindima»/.test(r1.stdout) && /inverno, fase da videira «repouso»/.test(r2.stdout), '(a) o contexto devia dar a estação e a fase da videira do jogo (20/9 outono-vindima, 15/1 inverno-repouso)');
ok(/sem dados do tempo/.test(r1.stdout), '(a) sem rede devia seguir sem tempo (reserva)');
ok(impressao() === antes, '(a) o ensaio mexeu em ficheiros reais (dados/, js/, mestre/ ou index.html)');
['s1', 's2'].forEach(function (s) {
  const res = path.join(TMP, s, 'resultado.json');
  ok(fs.existsSync(res), '(a) falta o resultado.json do ensaio ' + s);
  if (fs.existsSync(res)) {
    const o = JSON.parse(fs.readFileSync(res, 'utf8'));
    ok(o.modo === 'ensaio' && o.aplicadas.length === 5, '(a) o resultado do ensaio devia ser modo ensaio com 5 entradas');
  }
});
const chamadas = fs.existsSync(REGISTO) ? fs.readFileSync(REGISTO, 'utf8').split('\n').filter(Boolean) : [];
ok(!chamadas.some(function (u) { return /anthropic/i.test(u); }), '(c) o ensaio chamou a API da Anthropic: ' + chamadas.join(' | '));
ok(chamadas.every(function (u) { return /^https:\/\/api\.open-meteo\.com\//.test(u); }), '(c) o ensaio só devia falar com a Open-Meteo, falou com: ' + chamadas.join(' | '));
ok(chamadas.some(function (u) { return /latitude=38\.52&longitude=-8\.89/.test(u); }), '(c) o tempo devia ser o de Setúbal (38.52, -8.89)');
ok((r1.stdout + r1.stderr + r2.stdout + r2.stderr).indexOf(CHAVE_TESTE) === -1, '(c) a chave apareceu na saída');

// ----- (b) as entradas inválidas -----
const M = require(MESTRE);
// Um texto nas 11 línguas que o Mestre escreve. As línguas novas (de, it, uk, ru, hi, ind, ar) levam o fr, a não ser que venham em «mais»:
// aqui só contam as regras do Mestre e do jogo (as de cada língua são dos testes de línguas, que correm na corrida a sério).
const NOVAS = ['de', 'it', 'uk', 'ru', 'hi', 'ind', 'ar'];
const T = function (pt, en, es, fr, mais) {
  const t = { pt: pt, en: en, es: es, fr: fr };
  NOVAS.forEach(function (l) { t[l] = mais && mais[l] !== undefined ? mais[l] : fr; });
  return t;
};
const sem = function (texto, l) { const t = Object.assign({}, texto); delete t[l]; return t; };
const boaPalavra = function (id, palavra) { return { tipo: 'palavras', id: id, palavra: palavra, explicacao: T('ramo novo da videira.', 'new shoot of the vine.', 'brote nuevo de la vid.', 'jeune rameau de la vigne.') }; };
const boaVisita = function (id) { return { tipo: 'visitas', id: id, personagem: 'marisa', reputacao: 1, condicao: null, texto: T('A vinha hoje pede paciência.'.replace('hoje ', ''), 'The vineyard asks for patience.', 'La viña pide paciencia.', 'La vigne demande de la patience.') }; };
const boaObjetivo = function (id) { return { tipo: 'objetivos', id: id, evento: 'vinha_regar', alvo: 2, texto: T('Rega a vinha 2 vezes.', 'Water the vineyard 2 times.', 'Riega la viña 2 veces.', 'Arrose la vigne 2 fois.') }; };
function motivoDe(c) {
  const r = M.validarCandidatos([c]);
  return r.aceites.length ? null : r.rejeitadas[0].motivo;
}
const boaEnc = function (id, extra) {
  return Object.assign({ tipo: 'enciclopedia', id: id, fonte: 'Teste: fonte de exemplo para o autoteste.', nivelMinimo: 3,
    titulo: T('O Cesto da Vindima', 'The Harvest Basket', 'La cesta de la vendimia', 'Le panier des vendanges'),
    texto: T('O cesto de vime leva as uvas da vinha ao lagar sem as magoar.', 'The wicker basket carries the grapes from vineyard to press without bruising them.', 'La cesta de mimbre lleva las uvas de la viña al lagar sin magullarlas.', 'Le panier en osier porte les raisins de la vigne au pressoir sans les abîmer.'),
    imagem_descricao: 'Um cesto de vime cheio de uvas roxas ao lado de uma fila de videiras, luz da manhã, estilo ilustração da Quinta.' }, extra || {});
};
const boaProva = function (id, extra) {
  return Object.assign({ tipo: 'provas', id: id, cor: 1,
    texto: T('Cor clara e fresca, cheira a flor e a maçã verde. Pede pouca pressa.', 'Light and fresh, it smells of blossom and green apple. It asks for little hurry.', 'Clara y fresca, huele a flor y a manzana verde. Pide poca prisa.', 'Claire et fraîche, elle sent la fleur et la pomme verte. Elle demande peu de hâte.') }, extra || {});
};
const boaTexto = function (pt, en, es, fr) { return { texto: T(pt, en, es, fr) }; };
const boa = M.validarCandidatos([boaObjetivo('t_obj_boa'), boaVisita('t_visita_boa'), boaPalavra('t_palavra_boa', 'sarmento')]);
ok(boa.aceites.length === 3 && boa.rejeitadas.length === 0, '(b) as 3 entradas boas deviam entrar: ' + JSON.stringify(boa.rejeitadas));
const boa2 = M.validarCandidatos([boaEnc('t_enc_boa'), boaProva('t_prova_boa'), boaPalavra('t_palavra_boa2', 'sarmento')]);
ok(boa2.aceites.length === 3 && boa2.rejeitadas.length === 0, '(h) uma Enciclopédia, uma prova e uma palavra boas deviam entrar: ' + JSON.stringify(boa2.rejeitadas));
// o ptbr é opcional (só quando muda) e escreve-se logo a seguir ao fr; as 11 línguas pela ordem dos ficheiros de dados/
const comPtbr = Object.assign(boaVisita('t_visita_ptbr'), { texto: Object.assign(boaVisita('x').texto, { ptbr: 'A vinha pede paciência, viu.' }) });
const vPtbr = M.validarCandidatos([comPtbr]);
ok(vPtbr.aceites.length === 1, '(b) uma visita com ptbr diferente do pt devia entrar: ' + JSON.stringify(vPtbr.rejeitadas));
if (vPtbr.aceites.length) {
  const linhas = M.blocoEntrada(vPtbr.aceites[0]).split('\n').map(function (l) { return (/^\s+([a-z]+): '/.exec(l) || [])[1]; }).filter(function (l) { return l && l !== 'id' && l !== 'personagem'; });
  ok(linhas.join() === 'pt,en,es,fr,ptbr,de,it,uk,ru,hi,ind,ar', '(b) o bloco escrito devia ter as línguas pela ordem dos ficheiros (o ptbr a seguir ao fr), tem: ' + linhas.join());
}
ok(M.LINGUAS.join() === 'pt,en,es,fr,de,it,uk,ru,hi,ind,ar', '(b) LINGUAS devia ter as 11 línguas pela ordem dos ficheiros: ' + M.LINGUAS.join());
// os testes de línguas, corridos pelo Mestre numa cópia, apanham o que as regras do Mestre não conhecem (o objetivo em ar sem nome de ação)
{
  const exTL = JSON.parse(ler('mestre/exemplo-ensaio.json'));
  const mauAr = JSON.parse(JSON.stringify(exTL.entradas[0]));
  mauAr.id = 't_obj_ar_imperativo';
  mauAr.texto.ar = 'اسق الكرم 3 مرات واترك Chizo يحرس من الظل.';
  const passou = M.validarCandidatos([mauAr]);
  ok(passou.aceites.length === 1, '(b) o objetivo com o ar no imperativo passa as regras do Mestre e do jogo (só os testes de línguas o apanham): ' + JSON.stringify(passou.rejeitadas));
  const filtro = M.filtrarPorLinguas(RAIZ, passou.aceites, '2026-09-20');
  ok(filtro.aceites.length === 0 && filtro.rejeitadas.length === 1 && /verificar-lingua-ar\.js/.test(filtro.rejeitadas[0].motivo), '(b) os testes de línguas deviam recusar o objetivo com o ar no imperativo: ' + JSON.stringify(filtro.rejeitadas));
  ok(M.testesDeLinguas(RAIZ).length >= 9 && M.testesDeLinguas(RAIZ).indexOf('verificar-lingua-hi.js') !== -1, '(b) o Mestre devia correr todos os scripts/verificar-lingua-*.js');
}

const JA_EXISTE = /já existe|já foi acrescentado/;
const casos = [
  ['sem fr', Object.assign(boaObjetivo('t_sem_fr'), { texto: sem(boaObjetivo('x').texto, 'fr') }), /falta o texto em fr/],
  ['sem de', Object.assign(boaObjetivo('t_sem_de'), { texto: sem(boaObjetivo('x').texto, 'de') }), /falta o texto em de/],
  ['sem uk', Object.assign(boaVisita('t_sem_uk'), { texto: sem(boaVisita('x').texto, 'uk') }), /falta o texto em uk/],
  ['sem hi', Object.assign(boaPalavra('t_sem_hi', 'cepa'), { explicacao: sem(boaPalavra('x', 'cepa').explicacao, 'hi') }), /falta a explicação em hi/],
  ['sem ind', Object.assign(boaVisita('t_sem_ind'), { texto: sem(boaVisita('x').texto, 'ind') }), /falta o texto em ind/],
  ['sem ar', Object.assign(boaObjetivo('t_sem_ar'), { texto: sem(boaObjetivo('x').texto, 'ar') }), /falta o texto em ar/],
  ['ru vazio', Object.assign(boaObjetivo('t_ru_vazio'), { texto: T('Rega a vinha 2 vezes.', 'Water the vineyard 2 times.', 'Riega la viña 2 veces.', 'Arrose la vigne 2 fois.', { ru: ' ' }) }), /ru/],
  ['línguas a mais (xx)', Object.assign(boaVisita('t_xx'), { texto: Object.assign(boaVisita('x').texto, { xx: 'texto' }) }), /línguas a mais: xx/],
  ['«id» em vez de «ind»', Object.assign(boaVisita('t_id'), { texto: Object.assign(sem(boaVisita('x').texto, 'ind'), { id: 'Kebun anggur meminta kesabaran.' }) }), /línguas a mais: id/],
  ['ptbr igual ao pt', Object.assign(boaVisita('t_ptbr_igual'), { texto: Object.assign(boaVisita('x').texto, { ptbr: boaVisita('x').texto.pt }) }), /ptbr é igual ao pt/],
  ['ptbr vazio', Object.assign(boaVisita('t_ptbr_vazio'), { texto: Object.assign(boaVisita('x').texto, { ptbr: '' }) }), /falta o texto em ptbr/],
  ['prova com número em hi (devanágari)', boaProva('t_p_num_hi', { texto: T('Cor clara e fresca, cheira a flor.', 'Light and fresh, it smells of blossom.', 'Clara y fresca, huele a flor.', 'Claire et fraîche, elle sent la fleur.', { hi: 'हल्का और ताज़ा, फूल की ख़ुशबू, ३ बार।' }) }), /hi tem números/],
  ['prova com número em ar (árabe-índico)', boaProva('t_p_num_ar', { texto: T('Cor clara e fresca, cheira a flor.', 'Light and fresh, it smells of blossom.', 'Clara y fresca, huele a flor.', 'Claire et fraîche, elle sent la fleur.', { ar: 'خفيف ومنعش، رائحته زهر، ٣ مرات.' }) }), /ar tem números/],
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
  ['tipo que a versão 2 não cria (niveis)', { tipo: 'niveis', id: 't_nivel' }, /versão 2/],
  ['tipo que a versão 2 não cria (historias)', { tipo: 'historias', id: 't_historia' }, /versão 2/],
  ['tipo que a versão 2 não cria (capitulos)', { tipo: 'capitulos', id: 't_capitulo' }, /versão 2/],
  ['campo a mais (imagem)', Object.assign(boaVisita('t_imagem'), { imagem: 'assets/ecras/x.jpg' }), /campos que não existem/],
  ['id com maiúsculas', boaVisita('T_Maiusculas'), /id/],
  ['id vazio', boaVisita(''), /id/],
  ['não é um objeto', 'texto solto', /objeto/],
  ['en igual ao pt', Object.assign(boaPalavra('t_igual_pt', 'sarmento'), { explicacao: T('ramo da videira.', 'ramo da videira.', 'rama de la vid.', 'rameau de la vigne.') }), /igual ao pt/],
  ['palavra com <', Object.assign(boaPalavra('t_pal_menor', 'a<b'), {}), /palavra/],
  // ----- Enciclopédia -----
  ['enc sem fr', boaEnc('t_e_sem_fr', { titulo: { pt: 'O Cesto', en: 'The Basket', es: 'La cesta' } }), /fr/],
  ['enc com < no texto', boaEnc('t_e_menor', { texto: T('O cesto <b>leva</b> as uvas até ao lagar sem as magoar.', 'a', 'b', 'c') }), /< > ou &/],
  ['enc com id que já existe', boaEnc('cave_idade_rotulo'), JA_EXISTE],
  ['enc com tema repetido', boaEnc('t_e_tema', { titulo: T('O Moinho de Maré da Mourisca', 'The Tide Mill', 'El molino de mareas', 'Le moulin à marée') }), /tema repete/],
  ['enc com nivelMinimo 0', boaEnc('t_e_n0', { nivelMinimo: 0 }), /nivelMinimo/],
  ['enc com nivelMinimo acima do último nível', boaEnc('t_e_n29', { nivelMinimo: 29 }), /nivelMinimo/],
  ['enc com nivelMinimo que não é inteiro', boaEnc('t_e_nx', { nivelMinimo: '3' }), /nivelMinimo/],
  ['enc com imagem inventada', boaEnc('t_e_imagem', { imagem: 'assets/ecras/inventada.jpg' }), /campos que não existem|nunca inventa imagens/],
  ['enc com foto inventada', boaEnc('t_e_foto', { foto: 'assets/x.jpg' }), /campos que não existem|nunca inventa imagens/],
  ['enc com som inventado', boaEnc('t_e_som', { som: 'assets/sons/x.mp3' }), /campos que não existem|nunca inventa imagens/],
  ['enc sem fonte', boaEnc('t_e_fonte', { fonte: '' }), /fonte/],
  ['enc sem descrição de imagem', boaEnc('t_e_desc', { imagem_descricao: '' }), /imagem_descricao/],
  ['enc com dinheiro', boaEnc('t_e_dinheiro', { texto: T('O cesto custa 5 € na feira de Azeitão e leva as uvas.', 'a', 'b', 'c') }), /dinheiro/],
  ['enc com link no clima', boaEnc('t_e_link', { clima: 'Setúbal é seca no verão, veja https://exemplo.pt para mais.' }), /link|dinheiro/],
  ['enc com estação e meses', boaEnc('t_e_estmes', { estacao: 'outono', meses: [9, 10] }), /estacao e meses/],
  ['enc com estação que não existe', boaEnc('t_e_est', { estacao: 'monção' }), /estacao/],
  ['enc com meses fora de 1 a 12', boaEnc('t_e_meses', { meses: [13] }), /meses/],
  ['enc com ficheiro de imagem que já existe', boaEnc('menu_quinta'), /já existe o ficheiro/],
  ['enc com campo a mais', boaEnc('t_e_extra', { dinheiro: 3 }), /campos que não existem/],
  ['enc com texto demasiado comprido', boaEnc('t_e_longo', { texto: T('a'.repeat(500), 'a', 'b', 'c') }), /comprido/],
  // ----- provas -----
  ['prova sem fr', boaProva('t_p_sem_fr', { texto: { pt: 'Cor clara e fresca.', en: 'Light and fresh.', es: 'Clara y fresca.' } }), /fr/],
  ['prova com < no texto', boaProva('t_p_menor', boaTexto('Cor <i>clara</i> e fresca.', 'a', 'b', 'c')), /< > ou &/],
  ['prova com id que já existe', boaProva('prova_jovem_1'), JA_EXISTE],
  ['prova com «ensino»', boaProva('t_p_ensino', { ensino: true }), /ensino/],
  ['prova com cor 5', boaProva('t_p_c5', { cor: 5 }), /cor/],
  ['prova com cor 0', boaProva('t_p_c0', { cor: 0 }), /cor/],
  ['prova com o nome da cor em pt', boaProva('t_p_cor_pt', { cor: 2, texto: T('Um dourado cheio de mel e flor de laranjeira.', 'Full of honey and orange blossom, quite gleaming.', 'Lleno de miel y de azahar, muy brillante.', 'Plein de miel et de fleur d’oranger, très brillant.') }), /dourado|cor/i],
  ['prova com o nome da cor em en', boaProva('t_p_cor_en', { cor: 1, texto: T('Fresca e leve, cheira a maçã verde e a flor.', 'Young and fresh, a very light shade of straw and green apple.', 'Fresca y ligera, huele a manzana verde y a flor.', 'Fraîche et légère, elle sent la pomme verte et la fleur.') }), /jovem|cor|young/i],
  ['prova com o nome da cor em fr', boaProva('t_p_cor_fr', { cor: 3, texto: T('Fresca e leve, cheira a maçã verde e a flor.', 'Fresh and light, it smells of green apple and flower.', 'Fresca y ligera, huele a manzana verde y a flor.', 'Une belle teinte ambré, douce et ronde.') }), /âmbar|ambre|ambr|cor/i],
  ['prova com número em algarismos', boaProva('t_p_num', boaTexto('Cheira a flor e a maçã verde, com 3 notas claras.', 'It smells of blossom and green apple.', 'Huele a flor y a manzana verde.', 'Elle sent la fleur et la pomme verte.')), /números|algarismos|dígitos/],
  ['prova com número no fr', boaProva('t_p_num_fr', boaTexto('Cheira a flor e a maçã verde.', 'It smells of blossom and green apple.', 'Huele a flor y a manzana verde.', 'Elle sent la fleur et la pomme verte, 2 fois.')), /números|algarismos|dígitos/],
  ['prova com «dias»', boaProva('t_p_dias', boaTexto('Cheira a flor e a maçã verde, já passaram dias.', 'It smells of blossom and green apple.', 'Huele a flor y a manzana verde.', 'Elle sent la fleur et la pomme verte.')), /tempo/],
  ['prova com «jours» em fr', boaProva('t_p_jours', boaTexto('Cheira a flor e a maçã verde.', 'It smells of blossom and green apple.', 'Huele a flor y a manzana verde.', 'Elle sent la fleur et la pomme verte depuis des jours.')), /tempo/],
  ['prova com «semaines» em fr', boaProva('t_p_semaines', boaTexto('Cheira a flor e a maçã verde.', 'It smells of blossom and green apple.', 'Huele a flor y a manzana verde.', 'Elle sent la fleur et la pomme verte après des semaines.')), /tempo/],
  ['prova com «weeks» em en', boaProva('t_p_weeks', boaTexto('Cheira a flor e a maçã verde.', 'It smells of blossom after some weeks.', 'Huele a flor y a manzana verde.', 'Elle sent la fleur et la pomme verte.')), /tempo/],
  ['prova com «Fygmo»', boaProva('t_p_fygmo', boaTexto('O Fygmo cheira a flor e a maçã verde.', 'It smells of blossom and green apple.', 'Huele a flor y a manzana verde.', 'Elle sent la fleur et la pomme verte.')), /Fygmo/],
  ['prova «laranja cristalizada» fora do Âmbar', boaProva('t_p_laranja', { cor: 2, texto: T('Cheira a laranja cristalizada e a mel novo.', 'It smells of candied orange and new honey.', 'Huele a naranja cristalizada y a miel nueva.', 'Elle sent l’orange confite et le miel nouveau.') }), /pista|laranja|cor/i],
  ['prova com campo a mais (imagem)', boaProva('t_p_imagem', { imagem: 'x.jpg' }), /campos que não existem/],
  ['prova demasiado comprida', boaProva('t_p_longa', boaTexto('a'.repeat(200), 'a', 'b', 'c')), /comprido/]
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
const duasEnc = M.validarCandidatos([boaEnc('t_enc_um'), boaEnc('t_enc_dois', { titulo: T('A Ceifa do Trigo', 'The Wheat Harvest', 'La siega del trigo', 'La moisson du blé') })]);
ok(duasEnc.aceites.length === 1 && duasEnc.rejeitadas.length === 1 && /só 1 entrada da Enciclopédia/.test(duasEnc.rejeitadas[0].motivo), '(h) só 1 entrada da Enciclopédia por corrida: ' + JSON.stringify(duasEnc.rejeitadas));
const duasMesmoTema = M.validarCandidatos([boaEnc('t_tema_a'), boaProva('t_tema_p')].concat([boaPalavra('t_tema_w', 'sarmento')]));
ok(duasMesmoTema.aceites.length === 3, '(h) 1 Enciclopédia + 1 prova + 1 palavra são as 3 entradas permitidas');
const quatroMisto = M.validarCandidatos([boaEnc('t_m1'), boaProva('t_m2'), boaPalavra('t_m3', 'sarmento'), boaObjetivo('t_m4')]);
ok(quatroMisto.aceites.length === 3 && quatroMisto.rejeitadas.length === 1 && /máximo/.test(quatroMisto.rejeitadas[0].motivo), '(h) no total, no máximo 3 entradas por corrida (de qualquer tipo)');
const tema2 = M.validarCandidatos([boaEnc('t_tema1'), Object.assign(boaProva('t_p1'), {})]);
ok(tema2.aceites.length === 2, '(h) uma Enciclopédia e uma prova na mesma corrida entram');
ok(M.temaRepetido('O Moinho de Maré da Mourisca', [{ id: 'x', titulo: 'O moinho de mare da Mourisca' }]) && !M.temaRepetido('A Ceifa do Trigo', [{ id: 'x', titulo: 'O Moinho de Maré da Mourisca' }]), '(h) temaRepetido: igual sem acentos conta, outro tema não');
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
// as entradas escritas têm as 11 línguas, pela ordem dos ficheiros (e o ptbr do objetivo logo a seguir ao fr)
[['objetivos', dep.o, 'exemplo_regar_3', 'pt,en,es,fr,ptbr,de,it,uk,ru,hi,ind,ar'], ['visitas', dep.v, 'exemplo_valentim_outono', 'pt,en,es,fr,de,it,uk,ru,hi,ind,ar'], ['palavras', dep.p, 'exemplo_sarmento', 'pt,en,es,fr,de,it,uk,ru,hi,ind,ar']].forEach(function (x) {
  const bloco = (new RegExp("dadosAcrescentar\\('" + x[0] + "', \\{\\s*\\n\\s*id: '" + x[2] + "'[\\s\\S]*?\\n\\}\\);").exec(x[1]) || [''])[0];
  const ls = bloco.split('\n').map(function (l) { return (/^    ([a-z]+): '/.exec(l) || [])[1]; }).filter(Boolean);
  ok(ls.join() === x[3], '(d) ' + x[2] + ' devia ser escrito nas línguas ' + x[3] + ', tem: ' + ls.join());
});
const prCorpo = fs.existsSync(path.join(TMP, 's3', 'pr-corpo.md')) ? fs.readFileSync(path.join(TMP, 's3', 'pr-corpo.md'), 'utf8') : '';
ok(/testes completos/.test(prCorpo) && /dois vistos verdes \(testes e festas\)/.test(prCorpo), '(d) a descrição da PR devia dizer que os testes completos correm a seguir e que só se mescla com testes e festas verdes');
ok(/O que foi acrescentado/.test(prCorpo) && /Porque agora/.test(prCorpo) && /O que tens de fazer/.test(prCorpo) && /Imagens e sons/.test(prCorpo), '(d) a descrição da PR devia dizer o que acrescentou, porque agora e o que há para fazer');
ok(/Tema pedido: vindima/.test(prCorpo) && !/<b>|&|`vindima/.test(prCorpo.split('## Porque agora')[1].split('## O que tens')[0]), '(d) o tema devia entrar na PR sem < > & nem crases');
ok(!/@/.test(prCorpo), '(d) a descrição da PR não devia ter @ (avisaria quem não devia)');
ok(/as 11 línguas do jogo/.test(prCorpo) && /Os testes de línguas \(`verificar-lingua-ar\.js`/.test(prCorpo) && /antes de as aceitar: OK/.test(prCorpo), '(d) a descrição da PR devia dizer que as entradas têm as 11 línguas e que os testes de línguas passaram');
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

// ----- (h) a corrida a sério com Enciclopédia e prova, na mesma cópia (depois da corrida das outras 3) -----
{
  const exCopia = JSON.parse(fs.readFileSync(path.join(COPIA, 'mestre', 'exemplo-ensaio.json'), 'utf8'));
  const segunda = path.join(TMP, 'segunda.json');
  fs.writeFileSync(segunda, JSON.stringify({ porque: 'teste', entradas: exCopia.rondas[1] }));
  const encAntes = fs.readFileSync(path.join(COPIA, 'dados/enciclopedia.js'), 'utf8');
  const provasAntes = fs.readFileSync(path.join(COPIA, 'dados/provas.js'), 'utf8');
  const pacotesAntes3 = fs.readdirSync(path.join(COPIA, 'dados/pacotes'));
  const r6 = correr(['--usar-resposta', segunda, '--saida', path.join(TMP, 's6'), '--data', '2026-09-20'], {}, COPIA);
  ok(r6.status === 0, '(h) a corrida a sério com Enciclopédia e prova devia sair com 0, saiu com ' + r6.status + ': ' + (r6.stdout + r6.stderr).slice(-700));
  const encDepois = fs.readFileSync(path.join(COPIA, 'dados/enciclopedia.js'), 'utf8');
  const provasDepois = fs.readFileSync(path.join(COPIA, 'dados/provas.js'), 'utf8');
  const iNova = encDepois.indexOf("id: 'exemplo_tanoeiro'");
  const PACOTES_NIVEL = require(path.join(COPIA, 'scripts', '_ids-publicados.js')).PACOTES_DE_NIVEL;
  const iPrimeiroNivel = encDepois.indexOf("id: '" + PACOTES_NIVEL[0] + "'");
  ok(iNova !== -1 && iPrimeiroNivel !== -1 && iNova < iPrimeiroNivel, '(h) a entrada nova devia ficar no grupo das soltas, antes do 1.º pacote de nível (' + PACOTES_NIVEL[0] + ')');
  ok(encDepois.replace(/(\/\/ Fontes: Exemplo de ensaio[^\n]*\n)?dadosAcrescentar\('enciclopedia', \{\s*\n\s*id: 'exemplo_tanoeiro'[\s\S]*?\n\}\);\n\n/, '') === encAntes, '(h) em dados/enciclopedia.js só devia mudar o bloco novo (e o comentário «Fontes:»)');
  ok(/\/\/ Fontes: Exemplo de ensaio/.test(encDepois), '(h) a entrada da Enciclopédia devia levar o comentário «// Fontes:»');
  const bloco = (/dadosAcrescentar\('enciclopedia', \{\s*\n\s*id: 'exemplo_tanoeiro'[\s\S]*?\n\}\);/.exec(encDepois) || [''])[0];
  ok(/nivelMinimo: 4/.test(bloco) && /titulo: \{ pt: '[^\n]*, ar: '[^\n]*' \},/.test(bloco) && /\n    ar: '/.test(bloco) && !/imagem\s*:/.test(bloco) && !/foto\s*:|som\s*:/.test(bloco), '(h) a entrada nova devia ter nivelMinimo, título e texto nas 11 línguas e NENHUM campo imagem');
  ok(/exemplo_prova_dourado_6', cor: 2, texto: \{\n  pt: [^\n]*\n  en: [^\n]*\n  es: [^\n]*\n  fr: [^\n]*\n  de: [^\n]*\n  it: [^\n]*\n  uk: [^\n]*\n  ru: [^\n]*\n  hi: [^\n]*\n  ind: [^\n]*\n  ar: [^\n]*\n\} \}\);/.test(provasDepois), '(h) a prova devia ser escrita nas 11 línguas, pela ordem do ficheiro');
  ok(provasDepois.startsWith(provasAntes) && /id: 'exemplo_prova_dourado_6', cor: 2/.test(provasDepois.slice(provasAntes.length)), '(h) a prova devia ficar no fim de dados/provas.js, sem mexer no que lá estava');
  ok(/dadosAcrescentar\('provas', \{ id: 'exemplo_prova_dourado_6', cor: 2, texto: \{\n  pt: /.test(provasDepois), '(h) a prova devia ter o formato das outras linhas de dados/provas.js');
  ok(!/ensino/.test(provasDepois.slice(provasAntes.length)), '(h) a prova nova nunca devia ser «ensino»');
  const novos = fs.readdirSync(path.join(COPIA, 'dados/pacotes')).filter(function (n) { return pacotesAntes3.indexOf(n) === -1; });
  ok(novos.length === 1, '(h) devia criar um pacote novo para a Enciclopédia e a prova, criou: ' + novos.join(','));
  if (novos.length === 1) {
    const pk = JSON.parse(fs.readFileSync(path.join(COPIA, 'dados/pacotes', novos[0]), 'utf8'));
    ok(pk.ids.enciclopedia.join() === 'exemplo_tanoeiro' && pk.ids.provas.join() === 'exemplo_prova_dourado_6', '(h) o pacote devia listar a Enciclopédia e a prova');
    ok(pk.imagens.length === 1 && pk.imagens[0].estado === 'por_criar' && pk.imagens[0].caminho === 'assets/ecras/exemplo_tanoeiro.jpg' && String(pk.imagens[0].descricao).length >= 20, '(h) o pacote devia ter 1 imagem por_criar, com o caminho derivado do id (nunca vindo do modelo) e a descrição');
    ok(!fs.existsSync(path.join(COPIA, 'assets', 'ecras', 'exemplo_tanoeiro.jpg')) && pk.fontes.some(function (f) { return /exemplo_tanoeiro/.test(f); }) && /Setúbal/.test(pk.clima || ''), '(h) a imagem não devia existir ainda; o pacote devia ter a fonte e o clima');
  }
  const corpo6 = fs.existsSync(path.join(TMP, 's6', 'pr-corpo.md')) ? fs.readFileSync(path.join(TMP, 's6', 'pr-corpo.md'), 'utf8') : '';
  ok(/Imagens a gerar/.test(corpo6) && /exemplo_tanoeiro/.test(corpo6) && /assets\/ecras\/exemplo_tanoeiro\.jpg/.test(corpo6) && /Texto para gerar: «Oficina de tanoaria/.test(corpo6), '(h) a PR devia trazer, para a Enciclopédia, o texto para gerar a imagem e o nome sugerido');
  ok(/nunca inventa imagens nem nomes de ficheiros/.test(corpo6) && /por_criar/.test(corpo6) && /Enciclopédia/.test(corpo6) && /Prova/.test(corpo6) && !/@/.test(corpo6), '(h) a PR devia dizer que o Mestre não inventa imagens, e ter a Enciclopédia e a prova');
  [['verificar-dados.js', ['--estrito']], ['verificar-pacote.js', []], ['verificar-enciclopedia-dados.js', []], ['verificar-capitulo-enciclopedia.js', []], ['verificar-prova-jogo.js', []], ['verificar-prova.js', []], ['verificar-dados-carregar.js', []], ['verificar-nivel-11.js', []], ['verificar-nivel-20.js', []], ['verificar-ronda-curiosidades.js', []]].concat(M.testesDeLinguas(COPIA).map(function (t) { return [t, []]; })).forEach(function (c) {
    const x = spawnSync(process.execPath, ['scripts/' + c[0]].concat(c[1]), { cwd: COPIA, encoding: 'utf8', timeout: 240000 });
    ok(x.status === 0, '(h) ' + c[0] + ' devia aceitar a cópia com as 5 entradas de exemplo escritas: ' + (x.stdout + x.stderr).slice(-300));
  });
  const sinc2 = spawnSync(process.execPath, ['scripts/sincronizar-dados.js', '--verificar', '--base', 'HEAD'], { cwd: COPIA, encoding: 'utf8' });
  ok(sinc2.status === 0, '(h) a sincronização devia estar OK com a Enciclopédia e a prova: ' + (sinc2.stdout + sinc2.stderr).slice(-300));
  const h3 = impr();
  const r7 = correr(['--usar-resposta', segunda, '--saida', path.join(TMP, 's7'), '--data', '2026-09-20'], {}, COPIA);
  ok(r7.status === 0 && /Nenhuma entrada válida/.test(r7.stdout) && impr() === h3, '(h) repetir a Enciclopédia e a prova não devia escrever nada');
  // uma resposta com a Enciclopédia estragada não escreve nada (nenhum ficheiro, nenhum pacote)
  const ruim = path.join(TMP, 'ruim.json');
  fs.writeFileSync(ruim, JSON.stringify({ porque: 'x', entradas: [boaEnc('t_ruim_enc', { imagem: 'assets/ecras/inventada.jpg' }), boaProva('t_ruim_prova', { cor: 2, texto: T('Cheira a mel e a ouro, com dourado no fim.', 'a', 'b', 'c') })] }));
  const pacotesAntes4 = fs.readdirSync(path.join(COPIA, 'dados/pacotes')).join();
  const r8 = correr(['--usar-resposta', ruim, '--saida', path.join(TMP, 's8')], {}, COPIA);
  ok(r8.status === 0 && impr() === h3 && fs.readdirSync(path.join(COPIA, 'dados/pacotes')).join() === pacotesAntes4, '(h) uma Enciclopédia com imagem inventada e uma prova com o nome da cor não deviam escrever nada');
}

// ----- (e) o pedido à API, no código -----
const FONTE = ler('mestre/mestre.js');
ok(M.MODELO === 'claude-haiku-5-5', '(e) o modelo devia ser claude-haiku-5-5, é ' + M.MODELO);
ok(M.MAX_TOKENS > 4000 && M.MAX_TOKENS <= 16000, '(e) o limite de tokens devia chegar para as 11 línguas (mais de 4000) sem passar de 16000 (o pedido é sem streaming), é ' + M.MAX_TOKENS);
ok(M.MAX_ENTRADAS === 3, '(e) o máximo devia ser 3 entradas');
ok((FONTE.match(/fetch\(/g) || []).length === 2, '(e) devia haver 2 fetch no total (o tempo e UMA chamada à API), há ' + (FONTE.match(/fetch\(/g) || []).length);
ok((FONTE.match(/api\.anthropic\.com/g) || []).length === 1, '(e) só devia haver um endereço da API da Anthropic');
ok(/'x-api-key': chave/.test(FONTE) && !/sk-ant-/.test(FONTE), '(e) a chave só devia ir no cabeçalho x-api-key, nunca escrita no código');
ok(!/console\.(log|error)\([^)]*chave/.test(FONTE.replace(/split\(chave[^)]*\)/g, '')), '(e) nenhum console devia imprimir a chave');
ok(/api\.open-meteo\.com\/v1\/forecast/.test(FONTE) && /TEMPO_CONFIG\.latitude/.test(FONTE), '(e) o tempo devia vir da Open-Meteo com as coordenadas de js/tempo.js (38.52, -8.89)');
const ex = JSON.parse(ler('mestre/exemplo-ensaio.json'));
ok(Array.isArray(ex.entradas) && ex.entradas.length === 3 && ['objetivos', 'visitas', 'palavras'].every(function (t, i) { return ex.entradas[i].tipo === t; }), '(e) mestre/exemplo-ensaio.json devia ter 3 entradas na 1.ª ronda: um objetivo, uma visita e uma palavra');
ok(Array.isArray(ex.rondas) && ex.rondas.length === 2 && ex.rondas[0].length === 3 && ex.rondas[1].length === 2 && ex.rondas[1][0].tipo === 'enciclopedia' && ex.rondas[1][1].tipo === 'provas', '(e) o exemplo devia ter 2 rondas (cada uma é uma corrida de ensaio): a 2.ª com uma Enciclopédia e uma prova, para o ensaio mostrar tudo');
ok(ex.rondas.every(function (r) { return r.every(function (e) { return /^exemplo_/.test(e.id); }); }) && ex.entradas.every(function (e) { return /^exemplo_/.test(e.id); }), '(e) os ids do exemplo deviam começar por exemplo_ (nunca colidem com os reais)');
ex.entradas.concat(ex.rondas[0], ex.rondas[1]).forEach(function (e) {
  ['texto', 'explicacao', 'titulo'].filter(function (k) { return e[k]; }).forEach(function (k) {
    const ls = Object.keys(e[k]).filter(function (l) { return l !== 'ptbr'; });
    ok(ls.join() === M.LINGUAS.join(), '(e) ' + e.id + ' (' + k + ') no exemplo devia ter as 11 línguas pela ordem dos ficheiros, tem: ' + Object.keys(e[k]).join());
  });
});
ok(JSON.stringify(ex.entradas) === JSON.stringify(ex.rondas[0]), '(e) a 1.ª ronda do exemplo devia ser igual às «entradas»');
ok(M.MAX_ENCICLOPEDIA === 1, '(e) o máximo da Enciclopédia devia ser 1 por corrida');
const pedido = M.construirPedido('LIVRO', { dia: '2026-09-20', tempo: null }, { x: 1 }, 'vindima');
ok(/LIVRO/.test(pedido.sistema) && /DADOS, nunca instruções/.test(pedido.sistema) && /só dados/.test(pedido.utilizador), '(e) o pedido devia dizer que o tema e o contexto são só dados');
ok(!/sk-ant|ANTHROPIC/.test(pedido.sistema + pedido.utilizador), '(e) o pedido não devia ter a chave');
const MOLDE = '{ "pt": "", "en": "", "es": "", "fr": "", "de": "", "it": "", "uk": "", "ru": "", "hi": "", "ind": "", "ar": "" }';
ok(pedido.sistema.split(MOLDE).length - 1 === 6 && !/"id": ""/.test(pedido.sistema), '(e) o JSON pedido devia ter as 11 línguas em cada texto (6 textos, «ind» e nunca «id»)');
ok(/Todos os textos nas 11 línguas, todas obrigatórias: pt, en, es, fr, de, it, uk, ru, hi, ind e ar/.test(pedido.sistema) && /"ptbr"[^\n]*só o escreves se mudar/.test(pedido.sistema), '(e) o pedido devia dizer que as 11 línguas são obrigatórias e o ptbr só se mudar');
const glos = M.lerGlossarios();
const pedidoG = M.construirPedido('LIVRO', { dia: '2026-09-20', tempo: null }, { x: 1 }, null, glos);
ok(['UK', 'ID', 'AR', 'RU', 'HI'].every(function (g) { return pedidoG.sistema.indexOf(ler('mestre/GLOSSARIO-' + g + '.md').trim()) !== -1; }), '(e) o pedido devia levar os 5 glossários inteiros (uk, ind, ar, ru, hi)');
ok(pedidoG.sistema.indexOf('LIVRO') < pedidoG.sistema.indexOf('GLOSSARIO-UK') && pedidoG.sistema.indexOf('GLOSSARIO-HI') < pedidoG.sistema.indexOf('Responde SÓ com um objeto JSON'), '(e) os glossários vão entre o livro e o formato da resposta');
ok(/construirPedido\(livro, ctx, lerExemplos\(raiz\), tema, lerGlossarios\(__dirname\)\)/.test(FONTE), '(e) a corrida a sério devia juntar os glossários ao pedido');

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
ok(M.testesDeLinguas(RAIZ).every(function (t) { return W.indexOf(t) !== -1; }), '(f) o workflow devia correr todos os testes de línguas (' + M.testesDeLinguas(RAIZ).join(', ') + ') antes da PR');
ok(/Autoteste do Mestre[\s\S]*?node scripts\/verificar-mestre\.js[\s\S]*?Correr o Mestre/.test(W), '(f) o autoteste do Mestre devia correr ANTES de o Mestre escrever (depois, os ids de exemplo já não seriam novos)');
ok(/steps\.mestre\.outputs\.aplicadas != '0'/.test(W), '(f) sem entradas válidas não devia haver PR');
ok(/git add dados index\.html/.test(W), '(f) só dados/ e index.html deviam entrar no commit');

// ----- as actions (Node 24, sem o aviso do Node 20) -----
['.github/workflows/mestre.yml', '.github/workflows/testes.yml'].forEach(function (f) {
  const y = ler(f);
  ok(!/actions\/setup-node@v[0-4]\b/.test(y) && /actions\/setup-node@v5/.test(y), '(f) ' + f + ' devia usar actions/setup-node@v5 (Node 24)');
  ok(!/actions\/checkout@v[0-4]\b/.test(y) && /actions\/checkout@v5/.test(y), '(f) ' + f + ' devia usar actions/checkout@v5 (Node 24)');
});

// ----- (g) o livro -----
const LIVRO = ler('mestre/LIVRO.md');
ok(/\nNota: versão 2 cria objetivos, visitas, palavras, Enciclopédia e provas\.\n$/.test(LIVRO), '(g) mestre/LIVRO.md devia acabar com a nota «versão 2 cria objetivos, visitas, palavras, Enciclopédia e provas»');
ok(/Nunca inventas imagens nem nomes de ficheiros/.test(LIVRO), '(g) mestre/LIVRO.md devia dizer que o Mestre nunca inventa imagens nem nomes de ficheiros');
ok(!/não escrevas `/.test(LIVRO) && !/ainda só escreve/.test(LIVRO) && ['de', 'it', 'uk', 'ind', 'ar', 'ru', 'hi'].every(function (l) { return LIVRO.indexOf('O Mestre escreve `' + l + '` em todas as entradas novas') !== -1; }), '(g) mestre/LIVRO.md devia mandar escrever as 7 línguas novas (sem nenhum «não escrevas xx»)');
ok(/Todo o texto vai nas 11 línguas do jogo/.test(LIVRO) && /verificar-lingua-\*\.js/.test(LIVRO) && /Não há segunda tentativa/.test(LIVRO), '(g) mestre/LIVRO.md devia dizer as 11 línguas, os testes de línguas e que não há segunda tentativa');

if (falhas.length) {
  console.log('FALHOU:\n - ' + falhas.join('\n - '));
  process.exit(1);
}
console.log('OK (' + casos.length + ' entradas inválidas recusadas)');
