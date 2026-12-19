#!/usr/bin/env node
// O facto certo sobre Bocage (nível 20): aos 16 anos assentou praça no Regimento de Infantaria de Setúbal; em 1783 foi para
// Lisboa, para a Academia Real da Marinha; depois viveu na Índia e em Macau e morreu em Lisboa em 1805. Não saiu aos 16 anos
// «para estudar em Lisboa». Só LÊ ficheiros.
//
// Prova:
//  (a) em todas as línguas, a fala da historia_20 e a entrada bocage_poeta falam do regimento (16 anos) e de 1783;
//      a entrada fala também da Índia, de Macau e de 1805;
//  (b) nenhum texto de dados/, js/, bot/src/ nem revisao/ diz que ele saiu aos 16 anos para estudar em Lisboa (pt, en, es,
//      fr, de, it, uk, ru, hi, ind, ar);
//  (c) prova que a regra (b) apanha a frase antiga.
//
// Uso: node scripts/verificar-bocage.js
// Sai com código 0 se estiver tudo OK e 1 se alguma verificação falhar.
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const ler = function (f) { return fs.readFileSync(path.join(RAIZ, f), 'utf8'); };
let falhas = 0;
function ok(cond, msg) { if (!cond) { falhas++; console.log('FALHA: ' + msg); } }

const LINGUAS = ['pt', 'en', 'es', 'fr', 'de', 'it', 'uk', 'ru', 'hi', 'ind', 'ar'];
// Uma palavra de «regimento» em cada língua.
const REGIMENTO = { pt: /regimento/i, en: /regiment/i, es: /regimiento/i, fr: /régiment/i, de: /regiment/i, it: /reggimento/i,
  uk: /полку/, ru: /полк/, hi: /रेजिमेंट/, ind: /resimen/i, ar: /فوج/ };
const ANTIGAS = [/estudar em Lisboa/, /study in Lisbon/, /estudiar en Lisboa/, /étudier à Lisbonne/, /in Lissabon zu studieren/,
  /studiare a Lisbona/, /вчитися до Лісабона/, /учиться в Лиссабон/, /पढ़ने के लिए (यहाँ से )?लिस्बन/, /belajar di Lisboa/, /ليدرس في لشبونة/];

// Os textos { pt: '...', ... } num bocado de código: devolve { lingua: texto }.
function textos(bloco) {
  const r = {};
  const re = /\b(pt|en|es|fr|de|it|uk|ru|hi|ind|ar):\s*'((?:\\.|[^'\\])*)'/g;
  let m;
  while ((m = re.exec(bloco))) if (r[m[1]] === undefined) r[m[1]] = m[2];
  return r;
}

// --- (a) ---
const his = ler('dados/historias.js');
const iFala = his.indexOf("pt: 'Aos 16 anos assentou praça");
ok(iFala !== -1, 'a historia_20 tem a fala do regimento');
const fala = textos(his.slice(iFala, his.indexOf('}', iFala)));
const enc = ler('dados/enciclopedia.js');
const iEnc = enc.indexOf("id: 'bocage_poeta'");
const blocoEnc = enc.slice(enc.indexOf('texto:', iEnc), enc.indexOf('});', iEnc));
const entrada = textos(blocoEnc);
LINGUAS.forEach(function (l) {
  const f = fala[l] || '', e = entrada[l] || '';
  ok(/16/.test(f) && REGIMENTO[l].test(f) && /1783/.test(f), 'historia_20 (' + l + '): 16 anos, o regimento e 1783: «' + f + '»');
  ok(/16/.test(e) && REGIMENTO[l].test(e) && /1783/.test(e) && /1805/.test(e), 'bocage_poeta (' + l + '): 16 anos, o regimento, 1783 e 1805');
});
ok(/Academia Real da Marinha/.test(entrada.pt || '') && /Índia/.test(entrada.pt || '') && /Macau/.test(entrada.pt || ''),
  'bocage_poeta (pt): a Academia Real da Marinha, a Índia e Macau');

// --- (b) ---
function ficheiros(d, re) {
  return fs.readdirSync(path.join(RAIZ, d)).filter(function (f) { return re.test(f); }).map(function (f) { return d + '/' + f; });
}
const todos = ficheiros('dados', /\.js$/).concat(ficheiros('js', /\.js$/), ficheiros('bot/src', /\.js$/), ficheiros('revisao', /\.json$/));
function antigas(t) { return ANTIGAS.filter(function (re) { return re.test(t); }); }
todos.forEach(function (f) {
  antigas(ler(f)).forEach(function (re) { ok(false, f + ': ainda diz que Bocage foi estudar para Lisboa (' + re + ')'); });
});

// --- (c) ---
ok(antigas("pt: 'Aos 16 anos saiu daqui para estudar em Lisboa', en: 'At 16 he left here to study in Lisbon'").length === 2,
  'a regra (b) apanha a frase antiga');

if (falhas) { console.log(falhas + ' verificação(ões) falharam.'); process.exit(1); }
console.log('OK: Bocage assentou praça aos 16 anos em Setúbal e foi para Lisboa em 1783, em todas as línguas.');
