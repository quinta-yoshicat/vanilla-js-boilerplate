#!/usr/bin/env node
// Nome do programa e idade mínima. Só LÊ ficheiros.
//
// Prova:
//  (a) a expressão «Mestre da Quinta» já não aparece nos ficheiros públicos de texto (mestre/LIVRO.md, mestre/mestre.js,
//      .github/workflows/mestre.yml, scripts/LEIAME.md, scripts/verificar-mestre.js, README.md, dados/pacotes/*.json):
//      diz-se «programa de conteúdo»; e os nomes de código ficam como estavam (a pasta mestre/, o mestre/mestre.js, o
//      workflow «Mestre» e o segredo ANTHROPIC_API_KEY);
//  (b) a página privacidade.html pede 18 anos ou mais (e não 13) e diz que o jogo trata de vinho e aguardente;
//  (c) prova que as regras apanham o texto antigo.
//
// Uso: node scripts/verificar-nomes-idade.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const ler = function (f) { return fs.readFileSync(path.join(RAIZ, f), 'utf8'); };
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

const temNomeAntigo = function (t) { return /mestre da quinta/i.test(t); };

// --- (a) ---
const ficheiros = ['mestre/LIVRO.md', 'mestre/mestre.js', '.github/workflows/mestre.yml', 'scripts/LEIAME.md', 'scripts/verificar-mestre.js', 'README.md']
  .concat(fs.readdirSync(path.join(RAIZ, 'dados', 'pacotes')).filter(function (f) { return /\.json$/.test(f); }).map(function (f) { return 'dados/pacotes/' + f; }));
ficheiros.forEach(function (f) { ok(!temNomeAntigo(ler(f)), f + ' ainda diz «Mestre da Quinta»'); });
ok(/^LIVRO DE REGRAS DO PROGRAMA DE CONTEÚDO$/m.test(ler('mestre/LIVRO.md')), 'o título do mestre/LIVRO.md fala do programa de conteúdo');
const yml = ler('.github/workflows/mestre.yml');
ok(/^# O programa de conteúdo \(versão 1\)/.test(yml), 'o comentário do mestre.yml fala do programa de conteúdo');
ok(/^name: Mestre$/m.test(yml) && /secrets\.ANTHROPIC_API_KEY/.test(yml) && /node mestre\/mestre\.js/.test(yml),
  'o workflow continua «Mestre», com o segredo ANTHROPIC_API_KEY e a correr mestre/mestre.js');
ok(fs.existsSync(path.join(RAIZ, 'mestre', 'mestre.js')), 'o ficheiro mestre/mestre.js continua com o mesmo nome');

// --- (b) ---
const priv = ler('privacidade.html');
ok(priv.indexOf('<p>Tens de ter 18 anos ou mais.</p>') !== -1, 'a privacidade.html pede 18 anos ou mais');
ok(!/13 anos/.test(priv), 'a privacidade.html já não fala de 13 anos');
ok(priv.indexOf('O jogo trata de vinho e aguardente, por isso é destinado a maiores de 18 anos.') !== -1,
  'a privacidade.html diz que o jogo trata de vinho e aguardente');

// --- (c) ---
ok(temNomeAntigo('# O Mestre da Quinta (versão 1)') && temNomeAntigo('O MESTRE DA QUINTA'), 'a regra (a) apanha o nome antigo');
ok(/13 anos/.test('<p>Tens de ter 13 anos ou mais.</p>'), 'a regra (b) apanha a idade antiga');

if (falhas) { console.log(falhas + ' verificação(ões) falharam.'); process.exit(1); }
console.log('OK: «programa de conteúdo» nos textos e 18 anos na privacidade.html.');
