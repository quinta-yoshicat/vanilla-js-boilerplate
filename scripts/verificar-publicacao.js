#!/usr/bin/env node
// A publicação do site (.github/workflows/static.yml) só publica o que o jogo precisa. Este teste confere que nada do
// que o jogo pede fica de fora. Só LÊ ficheiros; não publica nada nem corre o workflow.
//
// A lista do que se publica está no próprio static.yml, nas variáveis PUBLICAR_FICHEIROS, PUBLICAR_PASTAS e
// PUBLICAR_DADOS (é a mesma lista que o passo de cópia usa), por isso o teste e a publicação nunca divergem.
//
// Prova:
//  (a) o static.yml publica na master com actions/upload-pages-artifact + actions/deploy-pages, a partir de uma pasta
//      de saída (não da raiz do repositório), e a lista é exatamente: index.html, privacidade.html, CNAME, .nojekyll,
//      Yoshi_Cat.jpg, assets/, js/ e dados/*.js; nada de scripts/, mestre/, revisao/, bot/, imagens_JOGO_TELEGRAM/,
//      .github/ nem README;
//  (b) cada caminho local que o index.html, o privacidade.html, os js/*.js e os dados/*.js pedem (src, href, url(),
//      fetch, imagens, sons, fontes, .json...) fica dentro do que se publica, e cada ficheiro completo existe;
//      os caminhos montados aos bocados ('assets/ecras/estrada_' + nome + '.jpg') são conferidos pela pasta;
//  (c) cada script e folha que o index.html carrega (<script src>, <link href>) é um ficheiro publicado;
//  (d) simula a cópia do workflow numa lista de ficheiros e confirma que nada de scripts/, mestre/, revisao/, bot/,
//      imagens_JOGO_TELEGRAM/, .github/ ou README lá entra;
//  (e) prova que a regra (b) apanha um caminho de fora (ex.: 'imagens_JOGO_TELEGRAM/x.jpg') e um ficheiro em falta.
//
// Uso: node scripts/verificar-publicacao.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const ler = function (f) { return fs.readFileSync(path.join(RAIZ, f), 'utf8'); };
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

// --- (a) a lista no static.yml ---------------------------------------------------------------------------------------
const YML = ler('.github/workflows/static.yml');
function variavel(nome) {
  const m = new RegExp('\\n\\s+' + nome + ':\\s*"([^"]*)"').exec(YML);
  return m ? m[1].trim().split(/\s+/).filter(Boolean) : null;
}
const FICHEIROS = variavel('PUBLICAR_FICHEIROS');
const PASTAS = variavel('PUBLICAR_PASTAS');
const DADOS = variavel('PUBLICAR_DADOS');
ok(FICHEIROS && PASTAS && DADOS, 'o static.yml tem PUBLICAR_FICHEIROS, PUBLICAR_PASTAS e PUBLICAR_DADOS');
const iguais = function (a, b) { return JSON.stringify((a || []).slice().sort()) === JSON.stringify(b.slice().sort()); };
ok(iguais(FICHEIROS, ['index.html', 'privacidade.html', 'CNAME', '.nojekyll', 'Yoshi_Cat.jpg']),
  'PUBLICAR_FICHEIROS é index.html, privacidade.html, CNAME, .nojekyll, Yoshi_Cat.jpg (é ' + JSON.stringify(FICHEIROS) + ')');
ok(iguais(PASTAS, ['assets', 'js']), 'PUBLICAR_PASTAS é assets e js (é ' + JSON.stringify(PASTAS) + ')');
ok(iguais(DADOS, ['dados/*.js']), 'PUBLICAR_DADOS é dados/*.js (é ' + JSON.stringify(DADOS) + ')');
ok(/\n  push:\s*\n\s+branches: \["master"\]/.test(YML), 'o static.yml publica em cada push na master');
ok(/\n  workflow_dispatch:/.test(YML), 'o static.yml também se pode correr à mão');
ok(/uses: actions\/upload-pages-artifact@v\d+/.test(YML) && /uses: actions\/deploy-pages@v\d+/.test(YML),
  'o static.yml usa actions/upload-pages-artifact e actions/deploy-pages');
const caminhoArtefacto = /upload-pages-artifact@v\d+\s*\n\s+with:\s*\n(?:\s*#[^\n]*\n)*\s+path:\s*([^\n]+)/.exec(YML);
ok(caminhoArtefacto && !/^['"]?\.\/?['"]?$/.test(caminhoArtefacto[1].trim()) && /SAIDA|runner\.temp/.test(caminhoArtefacto[1]),
  'o artefacto publicado é a pasta de saída, não a raiz do repositório (é ' + (caminhoArtefacto && caminhoArtefacto[1]) + ')');
ok(/persist-credentials: false/.test(YML), 'o checkout do static.yml não guarda credenciais');

// Um caminho (sem ?, # nem ./) fica dentro do que se publica?
function publicado(c) {
  if (FICHEIROS && FICHEIROS.indexOf(c) !== -1) return true;
  if (PASTAS && PASTAS.some(function (p) { return c === p || c.indexOf(p + '/') === 0; })) return true;
  if (DADOS && DADOS.indexOf('dados/*.js') !== -1 && /^dados\/[^/]+\.js$/.test(c)) return true;
  return false;
}

// --- (b) os caminhos que o jogo pede -----------------------------------------------------------------------------
// Tira os comentários (que falam de scripts/, mestre/, etc. sem os pedir). Um // só conta como comentário no
// início da linha ou depois de um espaço (um endereço tem ':' antes de //).
function semComentariosJs(t) {
  return t.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[\s;{}(),])\/\/[^\n]*/g, '$1');
}
function semComentariosHtml(t) {
  return t.replace(/<!--[\s\S]*?-->/g, ' ').replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/gi, function (_, a, css, b) {
    return a + css.replace(/\/\*[\s\S]*?\*\//g, ' ') + b;
  }).replace(/(<script(?![^>]*\bsrc=)[^>]*>)([\s\S]*?)(<\/script>)/gi, function (_, a, js, b) {
    return a + semComentariosJs(js) + b;
  });
}
const EXT = 'png|jpe?g|webp|gif|svg|avif|ico|mp3|ogg|wav|m4a|aac|webm|mp4|woff2?|ttf|otf|json|css|js|html|txt|xml|webmanifest';
const RE_FICHEIRO = new RegExp('^[A-Za-z0-9_.\\-/]+\\.(?:' + EXT + ')$', 'i');
// Uma pasta de topo do repositório (que exista), para apanhar caminhos montados aos bocados.
const TOPO = fs.readdirSync(RAIZ).filter(function (n) { return n !== '.git' && fs.statSync(path.join(RAIZ, n)).isDirectory(); });

// Devolve [{ caminho, completo }]: completo = um ficheiro inteiro; senão, só o início (pasta) de um caminho montado.
function caminhosPedidos(texto) {
  const achados = [];
  const re = /(['"`])((?:(?!\1)[^\\\n]|\\.)*)\1|url\(\s*([^)'"\s]+)\s*\)/g;
  let m;
  while ((m = re.exec(texto))) {
    let s = (m[2] !== undefined ? m[2] : m[3]).trim();
    if (!s || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|data:|mailto:|tel:)/i.test(s)) continue;
    if (m[1] === '`') s = s.split('${')[0];
    s = s.split(/[?#]/)[0].replace(/^\.\//, '');
    if (!s || /\s/.test(s)) continue;
    if (RE_FICHEIRO.test(s) && (s.indexOf('/') !== -1 || /^[A-Za-z0-9_.\-]+\.(?:html|jpe?g|png|webp|svg|ico|json|webmanifest)$/i.test(s) && fs.existsSync(path.join(RAIZ, s)))) {
      achados.push({ caminho: s, completo: true });
    } else if (/^[A-Za-z0-9_.\-]+\//.test(s) && TOPO.indexOf(s.split('/')[0]) !== -1) {
      achados.push({ caminho: s, completo: false });
    }
  }
  return achados;
}

function conferir(nome, texto, lista) {
  caminhosPedidos(texto).forEach(function (a) {
    const c = a.caminho;
    if (!publicado(c)) { lista.push(nome + ' pede «' + c + '», que fica FORA do que se publica'); return; }
    if (a.completo && !fs.existsSync(path.join(RAIZ, c))) { lista.push(nome + ' pede «' + c + '», que não existe'); return; }
    if (!a.completo) {
      const pasta = c.slice(0, c.lastIndexOf('/'));
      if (pasta && !fs.existsSync(path.join(RAIZ, pasta))) lista.push(nome + ' monta caminhos em «' + pasta + '/», que não existe');
    }
  });
}

const FONTES = ['index.html', 'privacidade.html']
  .concat(fs.readdirSync(path.join(RAIZ, 'js')).filter(function (f) { return /\.js$/.test(f); }).map(function (f) { return 'js/' + f; }))
  .concat(fs.readdirSync(path.join(RAIZ, 'dados')).filter(function (f) { return /\.js$/.test(f); }).map(function (f) { return 'dados/' + f; }));
const problemas = [];
let contados = 0;
FONTES.forEach(function (f) {
  const t = /\.html$/.test(f) ? semComentariosHtml(ler(f)) : semComentariosJs(ler(f));
  contados += caminhosPedidos(t).length;
  conferir(f, t, problemas);
});
problemas.forEach(function (p) { ok(false, p); });
ok(contados > 100, 'o teste encontrou os caminhos do jogo (encontrou ' + contados + ')');

// --- (c) o que o index.html carrega --------------------------------------------------------------------------------
const INDEX = semComentariosHtml(ler('index.html'));
const carregados = [];
INDEX.replace(/<script[^>]*\bsrc="([^"]+)"/gi, function (_, s) { carregados.push(s); return _; });
INDEX.replace(/<link[^>]*\bhref="([^"]+)"/gi, function (_, s) { carregados.push(s); return _; });
const locais = carregados.filter(function (s) { return !/^(?:https?:)?\/\//.test(s); }).map(function (s) { return s.split(/[?#]/)[0]; });
ok(locais.length >= 40, 'o index.html carrega os scripts do jogo (' + locais.length + ')');
locais.forEach(function (s) {
  ok(publicado(s) && fs.existsSync(path.join(RAIZ, s)), 'o index.html carrega «' + s + '», que tem de ser um ficheiro publicado');
});

// --- (d) a cópia do workflow não leva o que não é do jogo -------------------------------------------------------------
function todos(d) {
  const r = [];
  (function andar(rel) {
    fs.readdirSync(path.join(RAIZ, rel)).forEach(function (n) {
      if (rel === '' && n === '.git') return;
      const c = rel ? rel + '/' + n : n;
      if (fs.statSync(path.join(RAIZ, c)).isDirectory()) andar(c); else r.push(c);
    });
  })(d);
  return r;
}
const copiados = todos('').filter(publicado);
ok(copiados.indexOf('index.html') !== -1 && copiados.indexOf('dados/niveis.js') !== -1 && copiados.indexOf('js/main.js') !== -1,
  'a cópia leva o index.html, os js/ e os dados/*.js');
ok(copiados.some(function (c) { return /^assets\/fontes\/LICENSE-.*-OFL\.txt$/.test(c); }), 'a cópia leva as licenças das fontes (assets/fontes/)');
const proibidos = /^(?:scripts|mestre|revisao|bot|imagens_JOGO_TELEGRAM|\.github|\.claude)\/|^README|^dados\/(?:pacotes\/|.*\.(?:json|md)$)/;
const fora = copiados.filter(function (c) { return proibidos.test(c); });
ok(fora.length === 0, 'a cópia não leva scripts/, mestre/, revisao/, bot/, imagens_JOGO_TELEGRAM/, .github/, README nem dados/pacotes: ' + fora.slice(0, 5).join(', '));
// O passo de cópia usa as variáveis (e não uma lista à parte).
ok(/\$PUBLICAR_FICHEIROS/.test(YML) && /\$PUBLICAR_PASTAS/.test(YML) && /\$PUBLICAR_DADOS/.test(YML),
  'o passo de cópia do static.yml usa PUBLICAR_FICHEIROS, PUBLICAR_PASTAS e PUBLICAR_DADOS');

// --- (e) a regra apanha o que devia ----------------------------------------------------------------------------------
const falsos = [];
conferir('teste', "const a = 'imagens_JOGO_TELEGRAM/x.jpg'; const b = 'assets/ecras/nao_existe_de_certeza.jpg';" +
  " const c = 'scripts/' + n + '.js'; img.src = `revisao/${n}.png`; x = 'dados/pacotes/castanhas.json';", falsos);
ok(falsos.length === 5, 'a regra apanha caminhos de fora e ficheiros em falta (apanhou ' + falsos.length + ' de 5): ' + falsos.join(' | '));
const bons = [];
conferir('teste', semComentariosJs("a = 'assets/ecras/estrada_' + x + '.jpg'; b = 'Yoshi_Cat.jpg'; // 'scripts/x.js'\nc = 'https://yoshicat.app/x';"), bons);
ok(bons.length === 0, 'caminhos publicados e endereços de fora não dão falso alarme: ' + bons.join(' | '));
ok(semComentariosJs("// 'scripts/x.js'\n/* 'mestre/y.js' */ a = 'https://x.pt/a';").indexOf('https://x.pt/a') !== -1 &&
  semComentariosJs("// 'scripts/x.js'").indexOf('scripts') === -1, 'os comentários saem, os endereços ficam');

if (falhas) { console.log(falhas + ' verificação(ões) falharam.'); process.exit(1); }
console.log('OK: tudo o que o jogo pede (' + contados + ' caminhos) fica dentro do que o static.yml publica.');
