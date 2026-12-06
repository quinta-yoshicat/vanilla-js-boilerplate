#!/usr/bin/env node
// scripts/sincronizar-dados.js (o ?v= do index.html e os ids de dados/): corre o script REAL em repositórios git temporários
// (um ramo «master» e um ramo «pr» a partir dele) e confere cada regra:
//   - nada mudado: OK; ficheiro de dados/ mudado sem subir o ?v= (no commit ou só na árvore de trabalho): falha e diz o comando;
//     ?v= subido à mão: OK; ?v= igual ou mais baixo que o da base: falha; ficheiro mudado sem ?v= (nem na base): falha;
//   - --aplicar: sobe só o ?v= do ficheiro mudado (para base + 1), deixa o resto do index.html igual, não mexe se já está acima,
//     e uma segunda corrida não muda nada; não resolve o que não é dele (ficheiro sem linha no index.html);
//   - ficheiro novo sem linha no index.html, ficheiro apagado, id apagado, id com outro nome, ficheiro que não se lê: falham;
//   - objetivos: o alvo ou o texto de um id publicado mudar falha; um id novo não;
//   - só js/*.js, dados/pacotes/*.json e dados/LEIAME.md mudados: não contam;
//   - o que entrou entretanto no ramo da base não conta como mudança da PR (git merge-base);
//   - base que não existe e argumentos errados: código 2;
//   - o instantâneo de ids (dados/ids-publicados.json): um id novo que o jogo carrega e não está lá falha (e o --aplicar acrescenta-o, no fim, sem
//     mexer nos outros); um id do instantâneo que o jogo já não carrega falha (e o --aplicar nunca o tira); o instantâneo não pode encolher em
//     relação ao da base; em falta, mal formado ou com um tipo desconhecido falha (o --aplicar cria o que falta, mas não repara um ficheiro mal formado);
//   - o passo da CI (.github/workflows/testes.yml) corre o --verificar com a base da PR, antes do ciclo dos testes.
// Depois de passar, o script ESTRAGA as regras do sincronizar-dados.js de propósito (mutantes) e confirma que cada estrago faz
// falhar pelo menos um cenário: se um mutante passar, este teste falha.
//
// Uso: node scripts/verificar-sincronizar-dados.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar. Não toca no repositório do projeto (só em pastas temporárias).
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');

const RAIZ = path.join(__dirname, '..');
const SCRIPT = path.join(__dirname, 'sincronizar-dados.js');
const COMANDO = 'node scripts/sincronizar-dados.js --aplicar';
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

// ----- O repositório de partida (copiado para cada cenário) -----
const INDEX = [
  '<html><body>',
  '  <script src="js/dados.js?v=5"></script>',
  '  <script src="dados/visitas.js?v=4"></script>',
  '  <script src="dados/palavras.js?v=11"></script>',
  '  <script src="dados/objetivos.js?v=1"></script>',
  '  <script src="js/main.js?v=3"></script>',
  '</body></html>',
  ''
].join('\n');
// O instantâneo de ids, escrito como o script o escreve (um id por linha). Os objetivos ficam vazios: o jogo ainda não os carrega.
function snapshot(ids) {
  const o = {};
  ['visitas', 'niveis', 'historias', 'capitulos', 'enciclopedia', 'palavras', 'provas', 'objetivos', 'rimas'].forEach(function (t) { o[t] = (ids && ids[t]) || []; });
  return JSON.stringify(o, null, 2) + '\n';
}
function palavra(id) { return "dadosAcrescentar('palavras', { id: '" + id + "', palavra: '" + id + "', explicacao: { pt: 'a', en: 'b', es: 'c' } });\n"; }
const FICHEIROS = {
  'index.html': INDEX,
  'js/dados.js': '// o jogo\n',
  'dados/visitas.js': "// visitas\ndadosAcrescentar('visitas', { id: 'v_um', personagem: 'marisa', reputacao: 1, texto: { pt: 'a', en: 'b', es: 'c' } });\n",
  'dados/palavras.js': '// palavras\n' + palavra('p_um') + palavra('p_dois'),
  'dados/objetivos.js': "// objetivos\ndadosAcrescentar('objetivos', { id: 'obj_tres', tipo: 'colher', alvo: 3, texto: { pt: 'Colhe 3 vezes', en: 'Harvest 3 times', es: 'Cosecha 3 veces' } });\n",
  'dados/ids-publicados.json': snapshot({ visitas: ['v_um'], palavras: ['p_um', 'p_dois'] }),
  'dados/pacotes/x.json': '{ "id": "x" }\n',
  'dados/LEIAME.md': '# dados\n'
};
function git(cwd, args) {
  return execFileSync('git', ['-c', 'user.name=Teste', '-c', 'user.email=teste@example.invalid', '-c', 'commit.gpgsign=false'].concat(args), { cwd: cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}
function escrever(dir, rel, texto) { fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true }); fs.writeFileSync(path.join(dir, rel), texto); }
function ler(dir, rel) { return fs.readFileSync(path.join(dir, rel), 'utf8'); }
function commit(dir, msg) { git(dir, ['add', '-A']); git(dir, ['commit', '-q', '-m', msg]); }

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'sincronizar-dados-'));
const MODELO = path.join(TMP, 'modelo');
fs.mkdirSync(MODELO);
git(MODELO, ['init', '-q']);
git(MODELO, ['symbolic-ref', 'HEAD', 'refs/heads/master']);
Object.keys(FICHEIROS).forEach(function (f) { escrever(MODELO, f, FICHEIROS[f]); });
commit(MODELO, 'base');
git(MODELO, ['checkout', '-q', '-b', 'pr']);
let contador = 0;
function novoRepo() {
  const dir = path.join(TMP, 'r' + (++contador));
  fs.cpSync(MODELO, dir, { recursive: true });
  return dir;
}
// Corre o script (o real ou um mutante) sobre o repositório dir.
function correr(script, dir, args) {
  const r = spawnSync(process.execPath, [script, '--raiz', dir].concat(args || ['--verificar']).concat(args && args.indexOf('--base') !== -1 ? [] : ['--base', 'master']), { encoding: 'utf8', timeout: 60000 });
  return { codigo: r.status, saida: (r.stdout || '') + (r.stderr || '') };
}
// Acrescenta uma palavra a dados/palavras.js e, como faria o --aplicar, ao instantâneo (no fim).
function acrescentarPalavra(dir, id, comInstantaneo) {
  escrever(dir, 'dados/palavras.js', ler(dir, 'dados/palavras.js') + palavra(id));
  if (comInstantaneo === false) return;
  const o = JSON.parse(ler(dir, 'dados/ids-publicados.json'));
  o.palavras.push(id);
  escrever(dir, 'dados/ids-publicados.json', JSON.stringify(o, null, 2) + '\n');
}
function subirV(dir, ficheiro, v) {
  const t = ler(dir, 'index.html');
  escrever(dir, 'index.html', t.replace(new RegExp('(dados/' + ficheiro.replace('.', '\\.') + ')\\?v=\\d+'), '$1?v=' + v));
}

// ----- Os cenários: cada um recebe o script a provar e devolve, em «f», o que falhou -----
const CENARIOS = [
  ['nada mudado', function (S, ok) {
    const r = correr(S, novoRepo());
    ok(r.codigo === 0 && /OK/.test(r.saida), 'nada mudado devia dar OK: ' + r.codigo + ' ' + r.saida);
  }],
  ['ficheiro mudado sem subir o ?v= (commit)', function (S, ok) {
    const dir = novoRepo();
    acrescentarPalavra(dir, 'p_tres');
    commit(dir, 'palavra');
    const r = correr(S, dir);
    ok(r.codigo === 1, 'sem subir o ?v= devia falhar (1): ' + r.codigo);
    ok(r.saida.indexOf('dados/palavras.js') !== -1 && r.saida.indexOf(COMANDO) !== -1, 'a mensagem devia dizer o ficheiro e o comando ' + COMANDO + ': ' + r.saida);
  }],
  ['ficheiro mudado sem subir o ?v= (só na árvore de trabalho)', function (S, ok) {
    const dir = novoRepo();
    escrever(dir, 'dados/visitas.js', ler(dir, 'dados/visitas.js') + '// mais um comentário\n');
    const r = correr(S, dir);
    ok(r.codigo === 1 && r.saida.indexOf('dados/visitas.js') !== -1, 'uma mudança por commitar também conta: ' + r.codigo + ' ' + r.saida);
  }],
  ['?v= subido à mão', function (S, ok) {
    const dir = novoRepo();
    acrescentarPalavra(dir, 'p_tres');
    subirV(dir, 'palavras.js', 12);
    commit(dir, 'palavra');
    const r = correr(S, dir);
    ok(r.codigo === 0, '?v= subido devia dar OK: ' + r.codigo + ' ' + r.saida);
  }],
  ['?v= mais baixo que o da base', function (S, ok) {
    const dir = novoRepo();
    acrescentarPalavra(dir, 'p_tres');
    subirV(dir, 'palavras.js', 10);
    commit(dir, 'palavra');
    const r = correr(S, dir);
    ok(r.codigo === 1 && r.saida.indexOf('dados/palavras.js') !== -1, '?v= mais baixo devia falhar: ' + r.codigo + ' ' + r.saida);
  }],
  ['--aplicar sobe só o que mudou e a segunda corrida não muda nada', function (S, ok) {
    const dir = novoRepo();
    acrescentarPalavra(dir, 'p_tres', false);
    commit(dir, 'palavra');
    const r1 = correr(S, dir, ['--aplicar']);
    ok(r1.codigo === 0, '--aplicar devia acabar em OK: ' + r1.codigo + ' ' + r1.saida);
    ok(ler(dir, 'index.html') === INDEX.replace('dados/palavras.js?v=11', 'dados/palavras.js?v=12'), '--aplicar devia subir só o ?v= de palavras.js (11 para 12) e deixar o resto igual: ' + ler(dir, 'index.html'));
    ok(ler(dir, 'dados/palavras.js').indexOf('p_tres') !== -1, '--aplicar não devia mexer nos ficheiros de dados/');
    const depois = ler(dir, 'index.html');
    const r2 = correr(S, dir, ['--aplicar']);
    ok(r2.codigo === 0 && ler(dir, 'index.html') === depois && /Nada para subir/.test(r2.saida), 'a segunda corrida não devia mudar nada: ' + r2.saida);
    const r3 = correr(S, dir, ['--verificar']);
    ok(r3.codigo === 0, 'depois do --aplicar o --verificar devia dar OK (sem commitar): ' + r3.saida);
    // O instantâneo: o id novo vai para o fim, os outros ficam como estavam.
    ok(ler(dir, 'dados/ids-publicados.json') === snapshot({ visitas: ['v_um'], palavras: ['p_um', 'p_dois', 'p_tres'] }), '--aplicar devia acrescentar p_tres ao fim do instantâneo e não mexer nos outros: ' + ler(dir, 'dados/ids-publicados.json'));
    ok(/instantâneo atualizado/.test(r1.saida) && !/instantâneo atualizado/.test(r2.saida), 'o --aplicar diz que atualizou o instantâneo, e a segunda corrida não');
  }],
  ['--aplicar não mexe no ?v= que já está acima', function (S, ok) {
    const dir = novoRepo();
    acrescentarPalavra(dir, 'p_tres');
    subirV(dir, 'palavras.js', 15);
    commit(dir, 'palavra');
    const r = correr(S, dir, ['--aplicar']);
    ok(r.codigo === 0 && /\?v=15"/.test(ler(dir, 'index.html')) && !/palavras\.js\?v=16/.test(ler(dir, 'index.html')), '--aplicar não devia mexer num ?v= já acima da base: ' + r.saida);
  }],
  ['ficheiro sem ?v= na base e agora', function (S, ok) {
    const dir = novoRepo();
    escrever(dir, 'index.html', INDEX.replace('dados/objetivos.js?v=1', 'dados/objetivos.js'));
    commit(dir, 'sem ?v=');
    git(dir, ['branch', '-f', 'master', 'HEAD']);
    escrever(dir, 'dados/objetivos.js', ler(dir, 'dados/objetivos.js') + "dadosAcrescentar('objetivos', { id: 'obj_dois', tipo: 'colher', alvo: 2, texto: { pt: 'Colhe 2 vezes', en: 'Harvest 2 times', es: 'Cosecha 2 veces' } });\n");
    commit(dir, 'objetivo');
    const r = correr(S, dir);
    ok(r.codigo === 1 && r.saida.indexOf('dados/objetivos.js') !== -1, 'sem ?v= devia falhar: ' + r.codigo + ' ' + r.saida);
    const a = correr(S, dir, ['--aplicar']);
    ok(a.codigo === 0 && ler(dir, 'index.html').indexOf('dados/objetivos.js?v=1"') !== -1, '--aplicar devia pôr ?v=1: ' + a.saida);
  }],
  ['id apagado', function (S, ok) {
    const dir = novoRepo();
    escrever(dir, 'dados/palavras.js', '// palavras\n' + palavra('p_um'));
    subirV(dir, 'palavras.js', 12);
    commit(dir, 'apagar');
    const r = correr(S, dir);
    ok(r.codigo === 1 && r.saida.indexOf('p_dois') !== -1 && /já não existe/.test(r.saida), 'um id apagado devia falhar e dizer qual: ' + r.codigo + ' ' + r.saida);
  }],
  ['id com outro nome', function (S, ok) {
    const dir = novoRepo();
    escrever(dir, 'dados/palavras.js', '// palavras\n' + palavra('p_um') + palavra('p_dois_novo'));
    subirV(dir, 'palavras.js', 12);
    commit(dir, 'renomear');
    const r = correr(S, dir);
    ok(r.codigo === 1 && r.saida.indexOf('p_dois') !== -1 && /já não existe/.test(r.saida), 'um id renomeado devia falhar: ' + r.codigo + ' ' + r.saida);
  }],
  ['ficheiro novo sem linha no index.html', function (S, ok) {
    const dir = novoRepo();
    escrever(dir, 'dados/extra.js', palavra('p_extra'));
    commit(dir, 'extra');
    const r = correr(S, dir);
    ok(r.codigo === 1 && /dados\/extra\.js: mudou, mas o index\.html não o carrega/.test(r.saida), 'ficheiro novo sem <script> devia falhar: ' + r.codigo + ' ' + r.saida);
    const antes = ler(dir, 'index.html');
    const a = correr(S, dir, ['--aplicar']);
    ok(a.codigo === 1 && ler(dir, 'index.html') === antes, '--aplicar não devia inventar a linha do <script> (decide quem escreve a PR): ' + a.codigo);
  }],
  ['ficheiro novo com a linha no index.html', function (S, ok) {
    const dir = novoRepo();
    escrever(dir, 'dados/extra.js', palavra('p_extra'));
    escrever(dir, 'index.html', INDEX.replace('  <script src="js/main.js', '  <script src="dados/extra.js?v=1"></script>\n  <script src="js/main.js'));
    commit(dir, 'extra');
    const r = correr(S, dir);
    ok(r.codigo === 0, 'ficheiro novo com ?v=1 devia dar OK: ' + r.codigo + ' ' + r.saida);
  }],
  ['ficheiro apagado', function (S, ok) {
    const dir = novoRepo();
    fs.rmSync(path.join(dir, 'dados/visitas.js'));
    commit(dir, 'apagar ficheiro');
    const r = correr(S, dir);
    ok(r.codigo === 1 && /foi apagado/.test(r.saida), 'um ficheiro de dados/ apagado devia falhar: ' + r.codigo + ' ' + r.saida);
  }],
  ['ficheiro que não se lê', function (S, ok) {
    const dir = novoRepo();
    escrever(dir, 'dados/palavras.js', ler(dir, 'dados/palavras.js') + 'dadosAcrescentar(\n');
    subirV(dir, 'palavras.js', 12);
    commit(dir, 'estragar');
    const r = correr(S, dir);
    ok(r.codigo === 1 && /não consegui ler o ficheiro/.test(r.saida), 'um ficheiro com erro de sintaxe devia falhar: ' + r.codigo + ' ' + r.saida);
  }],
  ['objetivos: alvo de um id publicado mudou', function (S, ok) {
    const dir = novoRepo();
    escrever(dir, 'dados/objetivos.js', ler(dir, 'dados/objetivos.js').replace('alvo: 3', 'alvo: 4'));
    subirV(dir, 'objetivos.js', 2);
    commit(dir, 'alvo');
    const r = correr(S, dir);
    ok(r.codigo === 1 && /o alvo do objetivo «obj_tres» mudou/.test(r.saida), 'mudar o alvo devia falhar: ' + r.codigo + ' ' + r.saida);
  }],
  ['objetivos: texto de um id publicado mudou', function (S, ok) {
    const dir = novoRepo();
    escrever(dir, 'dados/objetivos.js', ler(dir, 'dados/objetivos.js').replace('Colhe 3 vezes', 'Colhe três vezes'));
    subirV(dir, 'objetivos.js', 2);
    commit(dir, 'texto');
    const r = correr(S, dir);
    ok(r.codigo === 1 && /o texto do objetivo «obj_tres» mudou/.test(r.saida), 'mudar o texto devia falhar: ' + r.codigo + ' ' + r.saida);
  }],
  ['objetivos: acrescentar o ptbr (ou o fr) a um id publicado não é mudar o texto', function (S, ok) {
    const dir = novoRepo();
    escrever(dir, 'dados/objetivos.js', ler(dir, 'dados/objetivos.js').replace("es: 'Cosecha 3 veces' }", "es: 'Cosecha 3 veces', fr: 'Récolte 3 fois', ptbr: 'Colha 3 vezes' }"));
    subirV(dir, 'objetivos.js', 2);
    commit(dir, 'ptbr');
    const r = correr(S, dir);
    ok(r.codigo === 0, 'acrescentar o ptbr/fr (opcionais) não devia contar como mudar o texto: ' + r.codigo + ' ' + r.saida);
  }],
  ['objetivos: id novo ao lado de um publicado', function (S, ok) {
    const dir = novoRepo();
    escrever(dir, 'dados/objetivos.js', ler(dir, 'dados/objetivos.js') + "dadosAcrescentar('objetivos', { id: 'obj_cinco', tipo: 'colher', alvo: 5, texto: { pt: 'Colhe 5 vezes', en: 'Harvest 5 times', es: 'Cosecha 5 veces' } });\n");
    subirV(dir, 'objetivos.js', 2);
    commit(dir, 'novo objetivo');
    const r = correr(S, dir);
    ok(r.codigo === 0, 'um objetivo novo (outro id) devia dar OK: ' + r.codigo + ' ' + r.saida);
  }],
  ['id novo que o jogo carrega e não está no instantâneo', function (S, ok) {
    const dir = novoRepo();
    acrescentarPalavra(dir, 'p_tres', false);
    subirV(dir, 'palavras.js', 12);
    commit(dir, 'palavra sem instantâneo');
    const r = correr(S, dir);
    ok(r.codigo === 1 && /o id novo «p_tres» \(palavras\) não está no instantâneo/.test(r.saida) && r.saida.indexOf(COMANDO) !== -1, 'um id novo fora do instantâneo devia falhar e dizer o comando: ' + r.codigo + ' ' + r.saida);
  }],
  ['id do instantâneo que o jogo já não carrega', function (S, ok) {
    const dir = novoRepo();
    const o = JSON.parse(ler(dir, 'dados/ids-publicados.json'));
    o.palavras.push('p_fantasma');
    escrever(dir, 'dados/ids-publicados.json', JSON.stringify(o, null, 2) + '\n');
    commit(dir, 'id a mais no instantâneo');
    const r = correr(S, dir);
    ok(r.codigo === 1 && /o id «p_fantasma» \(palavras\) está no instantâneo, mas o jogo já não o carrega/.test(r.saida), 'um id do instantâneo que o jogo não carrega devia falhar: ' + r.codigo + ' ' + r.saida);
    const antes = ler(dir, 'dados/ids-publicados.json');
    const a = correr(S, dir, ['--aplicar']);
    ok(a.codigo === 1 && ler(dir, 'dados/ids-publicados.json') === antes, '--aplicar nunca tira um id do instantâneo: ' + a.codigo);
  }],
  ['o instantâneo encolheu em relação ao da base', function (S, ok) {
    const dir = novoRepo();
    // O id sai do ficheiro e do instantâneo ao mesmo tempo: o jogo e o instantâneo concordam, mas o da base tinha-o.
    escrever(dir, 'dados/palavras.js', '// palavras\n' + palavra('p_um'));
    subirV(dir, 'palavras.js', 12);
    escrever(dir, 'dados/ids-publicados.json', snapshot({ visitas: ['v_um'], palavras: ['p_um'] }));
    commit(dir, 'encolher');
    const r = correr(S, dir);
    ok(r.codigo === 1 && /o id «p_dois» \(palavras\) estava no instantâneo da base e já não está\. O instantâneo só cresce/.test(r.saida), 'um instantâneo mais pequeno que o da base devia falhar: ' + r.codigo + ' ' + r.saida);
  }],
  ['instantâneo em falta: o --aplicar cria-o com o que o jogo carrega', function (S, ok) {
    const dir = novoRepo();
    fs.rmSync(path.join(dir, 'dados/ids-publicados.json'));
    const r = correr(S, dir);
    ok(r.codigo === 1 && /ids-publicados\.json: não existe/.test(r.saida), 'sem instantâneo devia falhar: ' + r.codigo + ' ' + r.saida);
    const a = correr(S, dir, ['--aplicar']);
    ok(a.codigo === 0 && ler(dir, 'dados/ids-publicados.json') === snapshot({ visitas: ['v_um'], palavras: ['p_um', 'p_dois'] }), '--aplicar devia criar o instantâneo com os ids que o jogo carrega: ' + a.codigo + ' ' + a.saida);
  }],
  ['instantâneo mal formado: o --aplicar não o repara', function (S, ok) {
    ['isto não é json', '{"palavras":["p_um","p_dois"]}', JSON.stringify({ visitas: ['v_um'], palavras: ['p_um', 'p_dois'], niveis: [], historias: [], capitulos: [], enciclopedia: [], provas: [], objetivos: [], extra: [] }), JSON.stringify({ visitas: ['v_um'], palavras: ['p_um', 'p_um'], niveis: [], historias: [], capitulos: [], enciclopedia: [], provas: [], objetivos: [] })].forEach(function (texto, i) {
      const dir = novoRepo();
      escrever(dir, 'dados/ids-publicados.json', texto);
      const r = correr(S, dir);
      ok(r.codigo === 1 && /ids-publicados\.json: /.test(r.saida), 'o instantâneo mal formado (' + i + ') devia falhar: ' + r.codigo + ' ' + r.saida);
      const a = correr(S, dir, ['--aplicar']);
      ok(a.codigo === 1 && ler(dir, 'dados/ids-publicados.json') === texto, 'o --aplicar não devia reescrever um instantâneo mal formado (' + i + ')');
    });
  }],
  ['só js/, pacotes e LEIAME mudados', function (S, ok) {
    const dir = novoRepo();
    escrever(dir, 'js/dados.js', '// o jogo mudou\n');
    escrever(dir, 'dados/pacotes/x.json', '{ "id": "x", "nome": "mudou" }\n');
    escrever(dir, 'dados/LEIAME.md', '# dados mudou\n');
    commit(dir, 'outros ficheiros');
    const r = correr(S, dir);
    ok(r.codigo === 0, 'js/*.js, dados/pacotes/*.json e dados/LEIAME.md não contam: ' + r.codigo + ' ' + r.saida);
  }],
  ['o que entrou entretanto no ramo da base não conta', function (S, ok) {
    const dir = novoRepo();
    git(dir, ['checkout', '-q', 'master']);
    escrever(dir, 'dados/visitas.js', ler(dir, 'dados/visitas.js') + '// outra PR\n');
    subirV(dir, 'visitas.js', 5);
    commit(dir, 'outra PR');
    git(dir, ['checkout', '-q', 'pr']);
    const r = correr(S, dir);
    ok(r.codigo === 0, 'uma mudança que só está no ramo da base não é da PR: ' + r.codigo + ' ' + r.saida);
  }],
  ['base que não existe', function (S, ok) {
    const r = correr(S, novoRepo(), ['--verificar', '--base', 'origin/nao_existe']);
    ok(r.codigo === 2 && /base/i.test(r.saida), 'sem base devia sair com 2 e dizê-lo: ' + r.codigo + ' ' + r.saida);
  }],
  ['argumentos errados', function (S, ok) {
    const dir = novoRepo();
    ok(spawnSync(process.execPath, [S, '--raiz', dir], { encoding: 'utf8' }).status === 2, 'sem modo devia sair com 2');
    ok(spawnSync(process.execPath, [S, '--raiz', dir, '--verificar', '--aplicar'], { encoding: 'utf8' }).status === 2, 'dois modos devia sair com 2');
    ok(spawnSync(process.execPath, [S, '--raiz', dir, '--verificar', '--foo'], { encoding: 'utf8' }).status === 2, 'argumento desconhecido devia sair com 2');
  }]
];

function correrCenarios(script, parar) {
  const lista = [];
  for (let i = 0; i < CENARIOS.length; i++) {
    const nome = CENARIOS[i][0];
    try { CENARIOS[i][1](script, function (cond, msg) { if (!cond) lista.push(nome + ': ' + msg); }); } catch (e) { lista.push(nome + ': lançou erro (' + e.message + ')'); }
    if (parar && lista.length) break;
  }
  return lista;
}

try {
  // ----- 1. O script real passa todos os cenários -----
  const reais = correrCenarios(SCRIPT, false);
  reais.forEach(function (m) { ok(false, m); });

  // ----- 2. O passo da CI -----
  const yml = fs.readFileSync(path.join(RAIZ, '.github', 'workflows', 'testes.yml'), 'utf8');
  const iPasso = yml.indexOf('sincronizar-dados.js --verificar');
  const iCiclo = yml.indexOf('Correr os testes (menos o das festas)');
  ok(iPasso !== -1, 'o testes.yml devia correr scripts/sincronizar-dados.js --verificar');
  ok(iPasso !== -1 && iCiclo !== -1 && iPasso < iCiclo, 'o passo da sincronização devia vir antes do ciclo dos testes');
  ok(/--base "origin\/\$BASE"/.test(yml) && /BASE: \$\{\{ github\.base_ref \}\}/.test(yml), 'o passo devia usar o ramo de destino da PR (github.base_ref, passado por variável de ambiente) como base');
  ok(/if \[ -z "\$BASE" \]; then\n[^\n]*::warning::[^\n]*\n\s*exit 0/.test(yml), 'sem ramo de base (corrida à mão) o passo só avisa e não falha');
  ok(!/sincronizar-dados\.js --aplicar/.test(yml.split('\n').filter(function (l) { return !/^\s*#/.test(l); }).join('\n')), 'a CI nunca corre o --aplicar (só lê)');
  ok(/permissions:\s*\n\s*contents: read/.test(yml), 'as permissões da CI continuam só de leitura');

  // ----- 3. Mutantes: cada estrago tem de ser apanhado por pelo menos um cenário -----
  const original = fs.readFileSync(SCRIPT, 'utf8');
  const MUTANTES = [
    ['o ?v= igual ao da base passa', 'vAgora <= vBase', 'vAgora < vBase'],
    ['a regra do ?v= desligada', 'if (vAgora === null || (vBase !== null && vAgora <= vBase)) {', 'if (false) {'],
    ['ficheiro sem ?v= passa', 'if (vAgora === null || (vBase !== null', 'if ((vBase !== null'],
    ['a regra do <script> no index.html desligada', 'if (!Object.prototype.hasOwnProperty.call(indexAgora, nome)) {', 'if (false) {'],
    ['o ficheiro sem mudanças também conta', 'if (naBase !== null && agora === naBase) return;', 'if (false) return;'],
    ['o ficheiro apagado passa', 'if (agora === null) {', 'if (false) {'],
    ['o ficheiro que não se lê passa', 'if (lidoAgora.erro) falhas.push(', 'if (false) falhas.push('],
    ['o id apagado passa', 'if (!atual) {', 'if (false) {'],
    ['o alvo mudado passa', 'JSON.stringify(antes.alvo) !== JSON.stringify(atual.alvo)', 'false'],
    ['o ptbr/fr contam como texto publicado', 'const textoObrigatorio = function (t) { return t && typeof t === \'object\' ? { pt: t.pt, en: t.en, es: t.es } : t; };', 'const textoObrigatorio = function (t) { return t; };'],
    ['o texto mudado passa', 'JSON.stringify(textoObrigatorio(antes.texto)) !== JSON.stringify(textoObrigatorio(atual.texto))', 'false'],
    ['a base é o ramo e não o ponto comum', "const comum = gitOk(raiz, ['merge-base', commit, 'HEAD']);", 'const comum = null;'],
    ['lê o último commit em vez da árvore de trabalho', "return fs.existsSync(c) ? fs.readFileSync(c, 'utf8') : null;", "return lerNaBase(raiz, 'HEAD', ficheiro);"],
    ['qualquer ficheiro de dados/ conta como dados', '/\\.js$/.test(n) && fs.statSync', 'true && fs.statSync'],
    ['o --aplicar sobe dois', 'const preciso = vBase === null ? 1 : vBase + 1;', 'const preciso = vBase === null ? 1 : vBase + 2;'],
    ['o --aplicar não escreve', 'if (feitas.length) fs.writeFileSync(caminho, html);', 'void 0;'],
    ['as falhas saem com 0', "' falha.' : ' falhas.'));\n    return 1;", "' falha.' : ' falhas.'));\n    return 0;"],
    ['a base em falta sai com 0', "console.error('Erro: ' + base.erro); return 2; }", "console.error('Erro: ' + base.erro); return 0; }"],
    ['o id do instantâneo que o jogo já não carrega passa', "if (!noJogo.has(id)) falhas.push(", 'if (false) falhas.push('],
    ['o id novo fora do instantâneo passa', "if (!noSnap.has(id)) falhas.push(", 'if (false) falhas.push('],
    ['o instantâneo pode encolher', 'if (baseSnap.ids) TIPOS.forEach(', 'if (false) TIPOS.forEach('],
    ['o --aplicar não escreve o instantâneo', 'fs.writeFileSync(path.join(a.raiz, INSTANTANEO), r.instantaneoNovo);', 'void 0;'],
    ['o --aplicar tira ids do instantâneo', 'snap.ids[t].concat(doJogo[t].filter(function (id) { return snap.ids[t].indexOf(id) === -1; }))', 'doJogo[t]'],
    ['o instantâneo em falta passa', "if (snap.erro) {\n    falhas.push(", "if (false) {\n    falhas.push("],
    ['o instantâneo com tipos a mais passa', "if (TIPOS.indexOf(k) === -1) return { erro:", "if (false) return { erro:"],
    ['os ids repetidos no instantâneo passam', "if (new Set(l).size !== l.length) return", "if (false) return"],
    ['os argumentos errados saem com 0', "console.error('Erro: ' + a.erro + '\\nUso: node scripts/sincronizar-dados.js --verificar|--aplicar [--base <ramo>]');\n    return 2;", "console.error('Erro: ' + a.erro + '\\nUso: node scripts/sincronizar-dados.js --verificar|--aplicar [--base <ramo>]');\n    return 0;"]
  ];
  MUTANTES.forEach(function (m, i) {
    const nome = m[0];
    const partes = original.split(m[1]);
    ok(partes.length === 2, 'mutante «' + nome + '»: o texto a estragar tem de aparecer uma só vez em sincronizar-dados.js (apareceu ' + (partes.length - 1) + ')');
    if (partes.length !== 2) return;
    const ficheiro = path.join(TMP, 'mutante_' + i + '.js');
    fs.writeFileSync(ficheiro, partes.join(m[2]));
    const apanhado = correrCenarios(ficheiro, true).length > 0;
    ok(apanhado, 'mutante «' + nome + '»: nenhum cenário o apanhou');
  });
  console.log('Mutantes: ' + MUTANTES.length + '. Cenários: ' + CENARIOS.length + '.');
} finally {
  fs.rmSync(TMP, { recursive: true, force: true });
}

if (falhas) { console.log(falhas + ' falha(s).'); process.exit(1); }
console.log('OK');
