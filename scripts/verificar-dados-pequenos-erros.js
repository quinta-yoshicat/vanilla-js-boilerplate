#!/usr/bin/env node
// Pequenos erros certos nos dados que não podem voltar. Só LÊ ficheiros; não abre o jogo.
//
// Prova:
//  (a) nenhum texto em inglês (en) de dados/*.js nem de js/*.js usa «sierra»: a Serra da Arrábida diz-se
//      «mountains» / «mountain range» em inglês («sierra» fica só no espanhol);
//  (b) os títulos e frases do nível 11 que tinham «sierra» em inglês têm o texto novo;
//  (c) os 9 pacotes que já estão na master (moscatel_alentejo_talha, moscatel_alto_douro, moscatel_favaios,
//      moscatel_madeira, moscatel_pico, moscatel_porto, moscatel_rabelo, moscatel_vinho_verde e mestre_20261206)
//      têm "estado": "feita" (o «em PR» é só enquanto a PR está aberta);
//  (d) prova que a regra (a) apanha o texto antigo.
//
// Uso: node scripts/verificar-dados-pequenos-erros.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const ler = function (f) { return fs.readFileSync(path.join(RAIZ, f), 'utf8'); };
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

// Os textos «en: '...'» / «en: "..."» de um ficheiro.
function textosIngles(t) {
  const r = [];
  const re = /\ben:\s*(['"])((?:\\.|(?!\1)[^\\\n])*)\1/g;
  let m;
  while ((m = re.exec(t))) r.push(m[2]);
  return r;
}
function comSierra(t) { return textosIngles(t).filter(function (s) { return /sierra/i.test(s); }); }

// --- (a) ---
const ficheiros = fs.readdirSync(path.join(RAIZ, 'dados')).filter(function (f) { return /\.js$/.test(f); }).map(function (f) { return 'dados/' + f; })
  .concat(fs.readdirSync(path.join(RAIZ, 'js')).filter(function (f) { return /\.js$/.test(f); }).map(function (f) { return 'js/' + f; }));
let totalIngles = 0;
ficheiros.forEach(function (f) {
  const t = ler(f);
  totalIngles += textosIngles(t).length;
  comSierra(t).forEach(function (s) { ok(false, f + ': texto em inglês com «sierra»: «' + s.slice(0, 90) + '»'); });
});
ok(totalIngles > 500, 'o teste leu os textos em inglês (' + totalIngles + ')');

// --- (b) ---
const cap = ler('dados/capitulos.js'), enc = ler('dados/enciclopedia.js'), his = ler('dados/historias.js');
ok(cap.indexOf("en: 'The Mountains and the Sea'") !== -1, 'o capítulo 11 chama-se «The Mountains and the Sea» em inglês');
ok(cap.indexOf("'Mountains, sea and vineyard in the same landscape.") !== -1, 'a conclusão do capítulo 11 diz «Mountains, sea and vineyard»');
ok(enc.indexOf("en: 'From the Mountains to the Sea'") !== -1, 'a entrada arrabida_mar chama-se «From the Mountains to the Sea»');
ok(enc.indexOf('Biosphere Reserve brings together mountains and sea:') !== -1, 'a entrada arrabida_mar diz «brings together mountains and sea»');
ok(his.indexOf('"The mountain range holds Mediterranean scrubland') !== -1, 'a história do nível 11 diz «The mountain range holds»');
ok(his.indexOf('between the mountains and the sea, that Moscatel') !== -1, 'a história do nível 11 diz «between the mountains and the sea»');
// O espanhol continua com «sierra» (é a palavra certa em espanhol).
ok(/es: 'La Sierra y el Mar'/.test(cap), 'o espanhol do capítulo 11 continua «La Sierra y el Mar»');

// --- (c) ---
['moscatel_alentejo_talha', 'moscatel_alto_douro', 'moscatel_favaios', 'moscatel_madeira', 'moscatel_pico', 'moscatel_porto',
  'moscatel_rabelo', 'moscatel_vinho_verde', 'mestre_20261206'].forEach(function (id) {
  const p = JSON.parse(ler('dados/pacotes/' + id + '.json'));
  ok(p.estado === 'feita', 'o pacote ' + id + ' já está na master: o estado devia ser «feita» (é «' + p.estado + '»)');
});

// --- (d) ---
const antigo = "titulo: { pt: 'A Serra e o Mar', en: 'The Sierra and the Sea', es: 'La Sierra y el Mar' },\n" +
  "en: 'The Arrábida Biosphere Reserve joins sierra and sea: about 200 vertebrate species.',\n" +
  'en: "The sierra holds Mediterranean scrubland, pine forests, caves and a sea full of life.",';
ok(comSierra(antigo).length === 3, 'a regra (a) apanha os 3 textos antigos (apanhou ' + comSierra(antigo).length + ')');
ok(comSierra("es: 'La sierra guarda matorral', pt: 'A serra'").length === 0, 'a regra (a) não apanha o espanhol nem o português');

if (falhas) { console.log(falhas + ' verificação(ões) falharam.'); process.exit(1); }
console.log('OK: sem «sierra» no inglês e os 9 pacotes da master com o estado «feita».');
